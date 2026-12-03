import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': {
            schema: resolver(v.partial(v.object({ certificate: v.string() }))),
          },
          'application/x-pem-file': { schema: resolver(v.pipe(v.string(), v.base64())) },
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
    v.object({
      account: AccountNameSchema,
      service_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['ca-service'] }),
      ),
    }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
        accept: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['application/x-pem-file'] }),
        ),
      }),
    ),
  ),
  validator('form', v.object({ csr: v.string(), ttl: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
