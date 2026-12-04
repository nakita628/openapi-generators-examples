import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(TokenSchema) } },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  validator('header', z.object({ 'x-sftpgo-otp': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
