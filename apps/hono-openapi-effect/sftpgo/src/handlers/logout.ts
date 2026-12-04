import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiResponseSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const logoutHandler = new Hono().get(
  '/logout',
  describeRoute({
    security: [{ BearerAuth: [] }],
    tags: ['token'],
    summary: 'Invalidate an admin access token',
    description: 'Allows to invalidate an admin token before its expiration',
    operationId: 'logout',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '500': InternalServerErrorResponse,
      default: DefaultResponseResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
