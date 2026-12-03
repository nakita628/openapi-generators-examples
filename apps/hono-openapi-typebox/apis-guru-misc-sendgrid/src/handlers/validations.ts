import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const validationsHandler = new Hono().post(
  '/validations/email',
  describeRoute({
    description: '**This endpoint allows you to validate an email address.**',
    operationId: 'POST_validations-email',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  result: {
                    checks: {
                      additional: { has_known_bounces: false, has_suspected_bounces: false },
                      domain: {
                        has_mx_or_a_record: true,
                        has_valid_address_syntax: true,
                        is_suspected_disposable_address: false,
                      },
                      local_part: { is_suspected_role_address: false },
                    },
                    email: 'cedric@fogowl.com',
                    host: 'fogowl.com',
                    ip_address: '192.168.1.1',
                    local: 'cedric',
                    score: 0.85021,
                    verdict: 'Valid',
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Object({
                    checks: Type.Object(
                      {
                        additional: Type.Object(
                          {
                            has_known_bounces: Type.Boolean({
                              description:
                                'WHether email sent to this address from your account has bounced.',
                            }),
                            has_suspected_bounces: Type.Boolean({
                              description:
                                'Whether our model predicts that the email address might bounce.',
                            }),
                          },
                          { description: 'Additional checks on the email address.' },
                        ),
                        domain: Type.Object(
                          {
                            has_mx_or_a_record: Type.Boolean({
                              description:
                                'Whether the email has appropriate DNS records to deliver a message. ',
                            }),
                            has_valid_address_syntax: Type.Boolean({
                              description: 'Whether the email address syntax is valid.',
                            }),
                            is_suspected_disposable_address: Type.Boolean({
                              description:
                                'Whether the domain appears to be from a disposable email address service.',
                            }),
                          },
                          { description: 'Checks on the domain portion of the email address.' },
                        ),
                        local_part: Type.Object(
                          {
                            is_suspected_role_address: Type.Boolean({
                              description:
                                'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                            }),
                          },
                          { description: 'Checks on the local part of the email address.' },
                        ),
                      },
                      { description: 'Granular checks for email address validity.' },
                    ),
                    email: Type.String({
                      format: 'email',
                      description: 'The email being validated',
                    }),
                    host: Type.String({ description: 'The domain of the email address.' }),
                    ip_address: Type.String({
                      description: 'The IP address associated with this email.',
                    }),
                    local: Type.String({ description: 'The local part of the email address.' }),
                    score: Type.Number({
                      description: 'A numeric representation of the email validity.',
                    }),
                    source: Type.Optional(
                      Type.String({
                        description: 'The source of the validation, as per the API request.',
                      }),
                    ),
                    suggestion: Type.Optional(
                      Type.String({
                        description:
                          'A suggested correction in the event of domain name typos (e.g., gmial.com)',
                      }),
                    ),
                    verdict: Type.Union(
                      [Type.Literal('Valid'), Type.Literal('Risky'), Type.Literal('Invalid')],
                      {
                        description:
                          'A generic classification of whether or not the email address is valid.',
                      },
                    ),
                  }),
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ Authorization: [] }],
    summary: 'Validate an email',
    tags: ['Email Address Validation'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          email: Type.String({ description: 'The email address that you want to validate.' }),
          source: Type.Optional(
            Type.String({
              description: 'A one-word classifier for where this validation originated.',
            }),
          ),
        },
        { examples: [{ email: 'example@example.com', source: 'signup' }] },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
