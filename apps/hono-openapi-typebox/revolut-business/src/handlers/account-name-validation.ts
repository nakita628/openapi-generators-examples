import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  ValidateAccountNameRequestSchema,
  ValidateAccountNameResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountNameValidationHandler = new Hono().post(
  '/account-name-validation',
  describeRoute({
    summary: 'Validate an account name (CoP/VoP)',
    operationId: 'validateAccountName',
    description:
      "Validate a counterparty's account name against their account details when [adding a counterparty](https://developer.revolut.com/docs/api/business#add-counterparty) or [making a transfer](https://developer.revolut.com/docs/api/business#create-payment) to a new or existing counterparty.\n\n:::warning\nThe CoP check is **not** a complete fraud-prevention tool, and it does **not** guarantee the person is who they claim to be.\nIt only confirms that the name and account details your provide match the bank's records.\n\nEven if the counterparty's details match, you should still exercise due caution when transferring funds.\n:::\n\n:::note[Availability & Sandbox behaviour]\n- This feature is only available to businesses in the [supported regions](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee#supported-regions-and-services).\n  Additionally, to get access to CoP in the UK, eligible businesses must contact [Revolut API Support](mailto:api-requests@revolut.com).\n- In Sandbox, this feature is only available for **testing**.\n  While **incomplete or invalid requests** will return production-like error responses, **complete and valid requests** in Sandbox do **not** undergo real validation and will always return `cannot_be_checked`.\n:::\n\nThe validation relies on different underlying services, depending on the recipient's payment scheme (region and currency).\nThese factors determine which fields you must provide and what response you get.\n- For examples, refer to the request body samples.\n- For more information, see the guides: [Validate an account name (CoP/VoP)](https://developer.revolut.com/docs/guides/manage-accounts/counterparties/confirmation-of-payee).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Counterparties | Write | `counterparties:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    responses: {
      '200': {
        description:
          'Account name validation result\n\n:::note\n- The actual results returned in the response come from the CoP services, not from Revolut.\n  The Business API passes them on as received.\n\n  Because of this, the descriptions below should be treated as an approximation rather than complete documentation.\n- The responses differ depending on the CoP service, even when the schema appears the same.\n  Make sure that you refer to the appropriate response variant.\n:::',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ValidateAccountNameResponseSchema)),
            examples: {
              match_individual_uk: {
                summary: '(UK) Individual account name and number match',
                value: {
                  result_code: 'matched',
                  individual_name: { first_name: 'John', last_name: 'Smith' },
                },
              },
              match_company_uk: {
                summary: '(UK) Company account name and number match',
                value: { result_code: 'matched', company_name: 'John Smith Co.' },
              },
              match_but_individual_account_type_uk: {
                summary: '(UK) Names match but counterparty is an individual, not a company',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'uk_cop', code: 'individual_account_name_matched' },
                  individual_name: { first_name: 'John', last_name: 'Smith' },
                },
              },
              match_but_company_account_type_uk: {
                summary: '(UK) Names match but counterparty is a company, not an individual',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'uk_cop', code: 'company_account_name_matched' },
                  company_name: 'John Smith Co.',
                },
              },
              close_match_individual_name_uk: {
                summary: '(UK) Individual account name is a close match',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'uk_cop', code: 'close_match' },
                  individual_name: { first_name: 'Joan', last_name: 'Smith' },
                },
              },
              close_match_company_name_uk: {
                summary: '(UK) Company account name is a close match',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'uk_cop', code: 'close_match' },
                  company_name: 'Joan Smith Co.',
                },
              },
              close_match_individual_name_and_account_type_uk: {
                summary: '(UK) Names are similar and counterparty is an individual, not a company',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'uk_cop', code: 'individual_account_close_match' },
                  individual_name: { first_name: 'Joan', last_name: 'Smith' },
                },
              },
              close_match_company_name_and_account_type_uk: {
                summary: '(UK) Names are similar and counterparty is a company, not an individual',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'uk_cop', code: 'company_account_close_match' },
                  company_name: 'Joan Smith Co.',
                },
              },
              account_does_not_match_individual_uk: {
                summary: '(UK) Provided details for individual do not match account details',
                value: {
                  result_code: 'not_matched',
                  reason: { type: 'uk_cop', code: 'not_matched' },
                  individual_name: { first_name: 'John', last_name: 'Smith' },
                },
              },
              account_does_not_match_company_uk: {
                summary: '(UK) Provided details for company do not match account details',
                value: {
                  result_code: 'not_matched',
                  reason: { type: 'uk_cop', code: 'not_matched' },
                  company_name: 'John Smith Co.',
                },
              },
              account_does_not_exist_uk: {
                summary: '(UK) Account does not exist',
                value: {
                  result_code: 'not_matched',
                  reason: { type: 'uk_cop', code: 'account_does_not_exist' },
                },
              },
              account_switched_uk: {
                summary: '(UK) Account switched',
                value: {
                  result_code: 'cannot_be_checked',
                  reason: { type: 'uk_cop', code: 'account_switched' },
                },
              },
              cannot_be_checked_uk: {
                summary: '(UK) Account cannot be checked',
                value: {
                  result_code: 'cannot_be_checked',
                  reason: { type: 'uk_cop', code: 'cannot_be_checked' },
                  individual_name: { first_name: 'Jane', last_name: 'Doe' },
                },
              },
              match_individual_au: {
                summary: '(AU) Individual account name and number match',
                value: {
                  result_code: 'matched',
                  individual_name: { first_name: 'Joseph', last_name: 'Bloggs' },
                },
              },
              match_company_au: {
                summary: '(AU) Company account name and number match',
                value: { result_code: 'matched', company_name: 'Joseph Bloggs Pty Ltd' },
              },
              match_but_individual_account_type_au: {
                summary: '(AU) Names match but counterparty is an individual, not a company',
                value: {
                  result_code: 'matched',
                  individual_name: { first_name: 'Joseph', last_name: 'Bloggs' },
                },
              },
              match_but_company_account_type_au: {
                summary: '(AU) Names match but counterparty is a company, not an individual',
                value: { result_code: 'matched', company_name: 'Joseph Bloggs Pty Ltd' },
              },
              close_match_company_name_au: {
                summary: '(AU) Company account name is a close match',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'au_cop', code: 'close_match' },
                  company_name: 'Josef Bloggs Pty Ltd',
                },
              },
              account_does_not_match_individual_au: {
                summary: '(AU) Provided details for individual do not match account details',
                value: {
                  result_code: 'not_matched',
                  reason: { type: 'au_cop', code: 'not_matched' },
                  individual_name: { first_name: 'Jane', last_name: 'Bloggs' },
                },
              },
              account_does_not_match_company_au: {
                summary: '(AU) Provided details for company do not match account details',
                value: {
                  result_code: 'not_matched',
                  reason: { type: 'uk_cop', code: 'not_matched' },
                  company_name: 'Jane Bloggs Pty Ltd',
                },
              },
              match_individual_eur: {
                summary: '(EUR) Individual account name and number match',
                value: {
                  result_code: 'matched',
                  individual_name: { first_name: 'Petras', last_name: 'Petrauskas' },
                },
              },
              match_company_eur: {
                summary: '(EUR) Company account name and number match',
                value: { result_code: 'matched', company_name: 'Petras Petrauskas UAB' },
              },
              match_but_individual_account_type_eur: {
                summary: '(EUR) Names match, though counterparty is an individual, not a company',
                value: { result_code: 'matched', company_name: 'Petras Petrauskas' },
              },
              match_but_company_account_type_eur: {
                summary: '(EUR) Names match, though counterparty is a company, not an individual',
                value: {
                  result_code: 'matched',
                  individual_name: { first_name: 'Petras', last_name: 'Petrauskas UAB' },
                },
              },
              close_match_individual_name_eur: {
                summary: '(EUR) Individual account name is a close match',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'eu_cop', code: 'close_match' },
                  individual_name: { first_name: 'Petras', last_name: 'Petrauskas' },
                },
              },
              close_match_company_name_eur: {
                summary: '(EUR) Company account name is a close match',
                value: {
                  result_code: 'close_match',
                  reason: { type: 'eu_cop', code: 'close_match' },
                  company_name: 'Petras Petrauskas UAB',
                },
              },
              account_does_not_match_individual_eur: {
                summary: '(EUR) Provided details for individual do not match account details',
                value: {
                  result_code: 'not_matched',
                  reason: { type: 'au_cop', code: 'not_matched' },
                  individual_name: { first_name: 'Piter', last_name: 'Petrauskas' },
                },
              },
              account_does_not_match_company_eur: {
                summary: '(EUR) Provided details for company do not match account details',
                value: {
                  result_code: 'not_matched',
                  reason: { type: 'uk_cop', code: 'not_matched' },
                  company_name: 'Piter Petrauskas Ltd',
                },
              },
              match_individual_ro: {
                summary: '(RO) Account found, partial name returned for individual',
                value: {
                  result_code: 'matched',
                  name_validation_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                  individual_name: { first_name: 'Alexandru', last_name: 'I.' },
                },
              },
              match_company_ro: {
                summary: '(RO) Account found, partial name returned for company',
                value: {
                  result_code: 'matched',
                  name_validation_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
                  company_name: 'Rodri**** SA',
                },
              },
              cannot_be_checked_not_supported: {
                summary:
                  'The specified currency+country combination is invalid or not supported for your region',
                value: { result_code: 'cannot_be_checked', reason: { code: 'not_supported' } },
              },
              unavailable: {
                summary: 'Temporarily unavailable',
                value: { result_code: 'temporarily_unavailable' },
              },
            },
          },
        },
      },
      '400': {
        description:
          'Bad request\n\nReturned, for example, when the data you provided is invalid or required data is missing.\n',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  code: Type.Integer({ description: 'The error code.' }),
                  message: Type.String({ description: 'The description of the error.' }),
                }),
              ),
            ),
            examples: {
              invalid_sort_code_uk: {
                summary: 'Invalid sort code (UK)',
                value: { message: 'Invalid sort code: 54-01-050', code: 3000 },
              },
              invalid_iban_ro: {
                summary: 'Invalid IBAN (RO)',
                value: { message: 'RO49AAAA1B31007593840000 is not a valid IBAN', code: 3000 },
              },
              country_missing: {
                summary: 'Country prefix is missing in IBAN',
                value: { message: "Required 'country' is missing", code: 3000 },
              },
              name_missing_eur: {
                summary: "Recipient's name is missing",
                value: {
                  message: 'company_name or individual_name should be provided',
                  code: 3000,
                },
              },
              last_name_is_empty_ro: {
                summary: 'Last name is required but was not provided',
                value: { message: 'last_name is empty', code: 3000 },
              },
            },
          },
        },
      },
      '401': {
        description:
          'Unauthorized\n\nReturned, for example, when the credentials you used to make the request are invalid.\nFor more information, see the **Authorization** section.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  message: Type.String({ description: 'The description of the error.' }),
                  status: Type.Optional(Type.String({ description: 'The HTTP error code.' })),
                }),
              ),
            ),
            example: { message: 'The request should be authorized.', status: 401 },
          },
        },
      },
      '404': {
        description:
          'Not found\n\nReturned, for example, when your account does not have access to CoP.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
            example: { message: 'Resource not found', code: 3006 },
          },
        },
      },
      '429': {
        description:
          "Too many requests\n\nReturned when you've exceeded the rate limit for CoP checks.\nIn Romania, for example, making more than 3 CoP queries without initiating a payment within a 24-hour period will temporarily restrict access to the service for 24 hours.",
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorSchema)),
            example: { message: 'Rate limit exceeded', code: 3162 },
          },
        },
      },
      default: {
        description: 'Unexpected error',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
    },
    tags: ['Counterparties'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ValidateAccountNameRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
