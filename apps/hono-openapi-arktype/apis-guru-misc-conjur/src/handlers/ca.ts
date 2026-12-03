import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AccountNameSchema, BadRequestResponse, UnauthorizedErrorResponse } from '../components'

export const caHandler = new Hono().post(
  '/ca/:account/:service_id/sign',
  describeRoute({
    description:
      'Gets a signed certificate from the configured Certificate Authority service.\n\nThe request must include a valid Certificate Signing Request, and a desired TTL in ISO 8601 format.\n\n*** IMPORTANT ***\nThis endpoint is part of an early implementation of support for using Conjur as a certificate\nauthority, and is currently available at the Community (or early alpha) level.\nThis endpoint is still subject to breaking changes in the future.\n',
    operationId: 'sign',
    responses: {
      '201': {
        content: {
          'application/json': { schema: resolver(type({ 'certificate?': 'string' })) },
          'application/x-pem-file': { schema: resolver(type('string.base64')) },
        },
        description: 'The response body is the newly signed certificate',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedErrorResponse,
      '403': {
        description:
          'Either          \n- The authenticated role is not a Host role,\n- The authenticated Host does not have `sign` privilege for the CA service, or\n- The authenticated Host ID does not match the of the CSR Common Name (CN).\n',
      },
      '404': { description: 'CA Service with the given ID does not exist' },
    },
    security: [{ conjurAuth: [] }],
    summary: 'Gets a signed certificate from the configured Certificate Authority service.',
    tags: ['certificate authority'],
  }),
  validator(
    'param',
    type({
      account: AccountNameSchema,
      service_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  ),
  validator(
    'header',
    type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  ),
  validator('form', type({ csr: 'string', ttl: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
