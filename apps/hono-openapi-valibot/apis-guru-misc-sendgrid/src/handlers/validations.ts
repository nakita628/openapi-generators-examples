import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                result: v.object({
                  checks: v.pipe(
                    v.object({
                      additional: v.pipe(
                        v.object({
                          has_known_bounces: v.pipe(
                            v.boolean(),
                            v.description(
                              'WHether email sent to this address from your account has bounced.',
                            ),
                          ),
                          has_suspected_bounces: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether our model predicts that the email address might bounce.',
                            ),
                          ),
                        }),
                        v.description('Additional checks on the email address.'),
                      ),
                      domain: v.pipe(
                        v.object({
                          has_mx_or_a_record: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the email has appropriate DNS records to deliver a message. ',
                            ),
                          ),
                          has_valid_address_syntax: v.pipe(
                            v.boolean(),
                            v.description('Whether the email address syntax is valid.'),
                          ),
                          is_suspected_disposable_address: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the domain appears to be from a disposable email address service.',
                            ),
                          ),
                        }),
                        v.description('Checks on the domain portion of the email address.'),
                      ),
                      local_part: v.pipe(
                        v.object({
                          is_suspected_role_address: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                            ),
                          ),
                        }),
                        v.description('Checks on the local part of the email address.'),
                      ),
                    }),
                    v.description('Granular checks for email address validity.'),
                  ),
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description('The email being validated'),
                  ),
                  host: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                      ),
                    ),
                    v.description('The domain of the email address.'),
                  ),
                  ip_address: v.pipe(
                    v.string(),
                    v.description('The IP address associated with this email.'),
                  ),
                  local: v.pipe(v.string(), v.description('The local part of the email address.')),
                  score: v.pipe(
                    v.number(),
                    v.description('A numeric representation of the email validity.'),
                  ),
                  source: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The source of the validation, as per the API request.'),
                    ),
                  ),
                  suggestion: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'A suggested correction in the event of domain name typos (e.g., gmial.com)',
                      ),
                    ),
                  ),
                  verdict: v.pipe(
                    v.picklist(['Valid', 'Risky', 'Invalid']),
                    v.description(
                      'A generic classification of whether or not the email address is valid.',
                    ),
                  ),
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
    v.pipe(
      v.object({
        email: v.pipe(v.string(), v.description('The email address that you want to validate.')),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description('A one-word classifier for where this validation originated.'),
          ),
        ),
      }),
      v.metadata({ examples: [{ email: 'example@example.com', source: 'signup' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
