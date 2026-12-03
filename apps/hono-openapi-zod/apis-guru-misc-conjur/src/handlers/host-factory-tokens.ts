import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestResponse,
  InadequatePrivilegesResponse,
  ResourceNotFoundResponse,
  UnauthorizedErrorResponse,
  UnprocessableEntityResponse,
} from '../components'

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    describeRoute({
      description:
        'Creates one or more tokens which can be used to bootstrap host identity. Responds with a JSON document containing the tokens and their restrictions.\n\nIf the tokens are created with a CIDR restriction, Conjur will only accept them from the whitelisted IP ranges.\n\n##### Permissions required\n#\n`execute` privilege on the Host Factory."\n',
      operationId: 'createToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      cidr: z.array(z.string()),
                      expiration: z.string(),
                      token: z.string(),
                    }),
                  )
                  .meta({
                    examples: [
                      [
                        {
                          cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                          expiration: '2017-08-04T22:27:20+00:00',
                          token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
                        },
                        {
                          cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                          expiration: '2017-08-04T22:27:20+00:00',
                          token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
                        },
                      ],
                    ],
                  }),
              ),
            },
          },
          description: 'Zero or more tokens were created and delivered in the response body',
        },
        '401': UnauthorizedErrorResponse,
        '403': InadequatePrivilegesResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Creates one or more host identity tokens.',
      tags: ['host factory'],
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
    validator(
      'form',
      z
        .object({
          cidr: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ description: 'Number of host tokens to create', examples: [['127.0.0.1/32']] })
            .exactOptional(),
          count: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Number of host tokens to create', examples: [2] })
            .exactOptional(),
          expiration: z
            .string()
            .meta({
              description: '`ISO 8601 datetime` denoting a requested expiration time.',
              examples: ['2017-08-04T22:27:20+00:00'],
            }),
          host_factory: z
            .string()
            .meta({
              description: 'Fully qualified host factory ID',
              examples: ['myorg:host_factory:hf-db'],
            }),
        })
        .meta({
          examples: [
            { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/host_factory_tokens/:token',
    describeRoute({
      description:
        'Revokes a token, immediately disabling it.\n\n##### Permissions required\n\n`update` privilege on the host factory."\n',
      operationId: 'revokeToken',
      responses: {
        '204': { description: 'Token was successfully revoked' },
        '400': BadRequestResponse,
        '401': UnauthorizedErrorResponse,
        '404': ResourceNotFoundResponse,
      },
      security: [{ conjurAuth: [] }],
      summary: 'Revokes a token, immediately disabling it.',
      tags: ['host factory'],
    }),
    validator(
      'param',
      z.object({
        token: z
          .string()
          .meta({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
      }),
    ),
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
