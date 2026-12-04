import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TokenSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const tokenHandler = new Hono().get(
  '/token',
  describeRoute({
    security: [{ BasicAuth: [] }],
    tags: ['token'],
    summary: 'Get a new admin access token',
    description: 'Returns an access token and its expiration',
    operationId: 'get_token',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-sftpgo-otp': Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
