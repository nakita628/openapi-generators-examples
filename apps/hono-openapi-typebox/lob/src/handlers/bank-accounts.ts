import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DateFilterSchema,
  MetadataSchema,
  BankIdSchema,
  BankAccountVerifySchema,
  BankAccountBaseSchema,
  BankAccountErrorResponse,
  PostBankAccountResponse,
  BankAccountDeletedResponse,
  AllBankAccountsResponse,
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

export const bankAccountsHandler = new Hono()
  .post(
    '/bank_accounts/:bank_id/verify',
    describeRoute({
      operationId: 'bank_account_verify',
      summary: 'Verify',
      description:
        "Verify a bank account in order to create a check.\n\nCheck the `microdeposit_type` field returned by `GET /v1/bank_accounts/:id` to determine which parameter to submit:\n- `amounts` — provide the two microdeposit amounts (in cents) that appeared\n  in the bank account statement.\n\n- `descriptor_code` — provide the 6-character code (beginning with `SM`)\n  from the bank statement descriptor of the single $0.01 microdeposit.\n\n\nSubmitting the wrong parameter type for the account's `microdeposit_type` will return an error.",
      tags: ['Bank Accounts'],
      responses: { '200': PostBankAccountResponse, default: BankAccountErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bank_id: BankIdSchema }))),
    validator('json', toStandardSchemaV1(BankAccountVerifySchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              amounts: Type.Array(
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                    (value) => Number(value) <= 100,
                    () => 'must be <= 100',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                {
                  minItems: 2,
                  maxItems: 2,
                  description:
                    'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
                },
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            {
              descriptor_code: Type.String({
                pattern: '^[Ss][Mm][A-Za-z0-9]{4}$',
                minLength: 6,
                maxLength: 6,
                description:
                  'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
              }),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts/:bank_id',
    describeRoute({
      operationId: 'bank_account_retrieve',
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing bank account. You need only supply the unique bank account identifier that was returned upon bank account creation.',
      tags: ['Bank Accounts'],
      responses: {
        '200': {
          description: 'Returns a bank account object',
          content: { $ref: '#/components/mediaTypes/bank_account' },
        },
        default: BankAccountErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bank_id: BankIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bank_accounts/:bank_id',
    describeRoute({
      operationId: 'bank_account_delete',
      summary: 'Delete',
      description: 'Permanently deletes a bank account. It cannot be undone.',
      tags: ['Bank Accounts'],
      responses: { '200': BankAccountDeletedResponse, default: BankAccountErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ bank_id: BankIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bank_accounts',
    describeRoute({
      operationId: 'bank_accounts_list',
      summary: 'List',
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recently created bank accounts appearing first.',
      tags: ['Bank Accounts'],
      responses: { '200': AllBankAccountsResponse, default: BankAccountErrorResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'before/after': Type.Optional(
            Type.Intersect([
              Type.Object({
                before: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  }),
                ),
                after: Type.Optional(
                  Type.String({
                    description:
                      'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  }),
                ),
              }),
              Type.Union([Type.Any(), Type.Any()]),
            ]),
          ),
          include: Type.Optional(Type.Array(Type.String())),
          date_created: Type.Optional(DateFilterSchema),
          metadata: Type.Optional(MetadataSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bank_accounts',
    describeRoute({
      operationId: 'bank_account_create',
      summary: 'Create',
      description:
        'Creates a new bank account with the provided properties. Bank accounts created in live mode will need to be verified via micro deposits before being able to send live checks. The deposits will appear in the bank account in 2-3 business days and have the description "VERIFICATION".',
      tags: ['Bank Accounts'],
      responses: { '200': PostBankAccountResponse, default: BankAccountErrorResponse },
    }),
    validator('json', toStandardSchemaV1(BankAccountBaseSchema)),
    validator('form', toStandardSchemaV1(BankAccountBaseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
