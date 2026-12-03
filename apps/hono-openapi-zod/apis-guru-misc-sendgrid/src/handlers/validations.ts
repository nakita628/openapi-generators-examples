import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({
                  checks: z
                    .object({
                      additional: z
                        .object({
                          has_known_bounces: z
                            .boolean()
                            .meta({
                              description:
                                'WHether email sent to this address from your account has bounced.',
                            }),
                          has_suspected_bounces: z
                            .boolean()
                            .meta({
                              description:
                                'Whether our model predicts that the email address might bounce.',
                            }),
                        })
                        .meta({ description: 'Additional checks on the email address.' }),
                      domain: z
                        .object({
                          has_mx_or_a_record: z
                            .boolean()
                            .meta({
                              description:
                                'Whether the email has appropriate DNS records to deliver a message. ',
                            }),
                          has_valid_address_syntax: z
                            .boolean()
                            .meta({ description: 'Whether the email address syntax is valid.' }),
                          is_suspected_disposable_address: z
                            .boolean()
                            .meta({
                              description:
                                'Whether the domain appears to be from a disposable email address service.',
                            }),
                        })
                        .meta({
                          description: 'Checks on the domain portion of the email address.',
                        }),
                      local_part: z
                        .object({
                          is_suspected_role_address: z
                            .boolean()
                            .meta({
                              description:
                                'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                            }),
                        })
                        .meta({ description: 'Checks on the local part of the email address.' }),
                    })
                    .meta({ description: 'Granular checks for email address validity.' }),
                  email: z.email().meta({ description: 'The email being validated' }),
                  host: z.hostname().meta({ description: 'The domain of the email address.' }),
                  ip_address: z
                    .string()
                    .meta({ description: 'The IP address associated with this email.' }),
                  local: z.string().meta({ description: 'The local part of the email address.' }),
                  score: z
                    .number()
                    .meta({ description: 'A numeric representation of the email validity.' }),
                  source: z
                    .string()
                    .meta({ description: 'The source of the validation, as per the API request.' })
                    .exactOptional(),
                  suggestion: z
                    .string()
                    .meta({
                      description:
                        'A suggested correction in the event of domain name typos (e.g., gmial.com)',
                    })
                    .exactOptional(),
                  verdict: z
                    .enum(['Valid', 'Risky', 'Invalid'])
                    .meta({
                      description:
                        'A generic classification of whether or not the email address is valid.',
                    }),
                }),
              }),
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
    z
      .object({
        email: z.string().meta({ description: 'The email address that you want to validate.' }),
        source: z
          .string()
          .meta({ description: 'A one-word classifier for where this validation originated.' })
          .exactOptional(),
      })
      .meta({ examples: [{ email: 'example@example.com', source: 'signup' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
