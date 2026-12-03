import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.Struct({
                    checks: Schema.Struct({
                      additional: Schema.Struct({
                        has_known_bounces: Schema.Boolean.annotate({
                          description:
                            'WHether email sent to this address from your account has bounced.',
                        }),
                        has_suspected_bounces: Schema.Boolean.annotate({
                          description:
                            'Whether our model predicts that the email address might bounce.',
                        }),
                      }).annotate({ description: 'Additional checks on the email address.' }),
                      domain: Schema.Struct({
                        has_mx_or_a_record: Schema.Boolean.annotate({
                          description:
                            'Whether the email has appropriate DNS records to deliver a message. ',
                        }),
                        has_valid_address_syntax: Schema.Boolean.annotate({
                          description: 'Whether the email address syntax is valid.',
                        }),
                        is_suspected_disposable_address: Schema.Boolean.annotate({
                          description:
                            'Whether the domain appears to be from a disposable email address service.',
                        }),
                      }).annotate({
                        description: 'Checks on the domain portion of the email address.',
                      }),
                      local_part: Schema.Struct({
                        is_suspected_role_address: Schema.Boolean.annotate({
                          description:
                            'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                        }),
                      }).annotate({
                        description: 'Checks on the local part of the email address.',
                      }),
                    }).annotate({ description: 'Granular checks for email address validity.' }),
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({ description: 'The email being validated' }),
                    host: Schema.String.check(
                      Schema.isPattern(
                        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                      ),
                    ).annotate({ description: 'The domain of the email address.' }),
                    ip_address: Schema.String.annotate({
                      description: 'The IP address associated with this email.',
                    }),
                    local: Schema.String.annotate({
                      description: 'The local part of the email address.',
                    }),
                    score: Schema.Number.annotate({
                      description: 'A numeric representation of the email validity.',
                    }),
                    source: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The source of the validation, as per the API request.',
                      }),
                    ),
                    suggestion: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A suggested correction in the event of domain name typos (e.g., gmial.com)',
                      }),
                    ),
                    verdict: Schema.Literals(['Valid', 'Risky', 'Invalid']).annotate({
                      description:
                        'A generic classification of whether or not the email address is valid.',
                    }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.annotate({
          description: 'The email address that you want to validate.',
        }),
        source: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A one-word classifier for where this validation originated.',
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ email: 'example@example.com', source: 'signup' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
