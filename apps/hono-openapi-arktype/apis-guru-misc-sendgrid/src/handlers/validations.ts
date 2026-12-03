import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                result: type({
                  checks: type({
                    additional: type({
                      has_known_bounces: type('boolean').describe(
                        'WHether email sent to this address from your account has bounced.',
                      ),
                      has_suspected_bounces: type('boolean').describe(
                        'Whether our model predicts that the email address might bounce.',
                      ),
                    }).describe('Additional checks on the email address.'),
                    domain: type({
                      has_mx_or_a_record: type('boolean').describe(
                        'Whether the email has appropriate DNS records to deliver a message. ',
                      ),
                      has_valid_address_syntax: type('boolean').describe(
                        'Whether the email address syntax is valid.',
                      ),
                      is_suspected_disposable_address: type('boolean').describe(
                        'Whether the domain appears to be from a disposable email address service.',
                      ),
                    }).describe('Checks on the domain portion of the email address.'),
                    local_part: type({
                      is_suspected_role_address: type('boolean').describe(
                        'Whether the local part of email appears to be a role or group (e.g., hr, admin)',
                      ),
                    }).describe('Checks on the local part of the email address.'),
                  }).describe('Granular checks for email address validity.'),
                  email: type('string.email').describe('The email being validated'),
                  host: type(
                    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                  ).describe('The domain of the email address.'),
                  ip_address: type('string').describe('The IP address associated with this email.'),
                  local: type('string').describe('The local part of the email address.'),
                  score: type('number').describe('A numeric representation of the email validity.'),
                  'source?': type('string').describe(
                    'The source of the validation, as per the API request.',
                  ),
                  'suggestion?': type('string').describe(
                    'A suggested correction in the event of domain name typos (e.g., gmial.com)',
                  ),
                  verdict: type("'Valid' | 'Risky' | 'Invalid'").describe(
                    'A generic classification of whether or not the email address is valid.',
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
    type({
      email: type('string').describe('The email address that you want to validate.'),
      'source?': type('string').describe(
        'A one-word classifier for where this validation originated.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
