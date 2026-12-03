import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedErrorResponse } from '../components'

export const whoamiHandler = new Hono().get(
  '/whoami',
  describeRoute({
    description:
      'WhoAmI provides information about the client making an API request.\nIt can be used to help troubleshoot configuration by verifying authentication\nand the client IP address for audit and network access restrictions.\nFor more information, see Host Attributes.\n',
    operationId: 'whoAmI',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  account: z
                    .string()
                    .meta({
                      description: 'The account attribute of the client provided access token.',
                      examples: ['dev'],
                    })
                    .exactOptional(),
                  client_ip: z
                    .string()
                    .meta({
                      description:
                        'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
                      examples: ['127.0.0.1'],
                    })
                    .exactOptional(),
                  token_issued_at: z
                    .string()
                    .meta({
                      description:
                        'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
                      examples: ['2017-08-04T22:27:20+00:00'],
                    })
                    .exactOptional(),
                  user_agent: z
                    .string()
                    .meta({
                      description: 'The incoming request HTTP user agent header.',
                      examples: [
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
                      ],
                    })
                    .exactOptional(),
                  username: z
                    .string()
                    .meta({
                      description: 'The username attribute of the provided access token.',
                      examples: ['admin'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Information about the client making a request' }),
            ),
          },
        },
        description: 'Details about the client making the request',
      },
      '401': UnauthorizedErrorResponse,
    },
    security: [{ conjurAuth: [] }],
    summary: 'Provides information about the client making an API request.',
    tags: ['status'],
  }),
  validator(
    'header',
    z.object({
      'x-request-id': z
        .string()
        .regex(/^[a-zA-Z\d-]{1,255}$/)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
