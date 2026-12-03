import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UserSchema,
  _401UnauthorizedResponse,
  _406NotAcceptableResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    summary: 'Get the authenticated user',
    description: 'Retrieve the user associated with the provided API key.\n',
    operationId: 'get-user',
    tags: ['Users'],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
        },
      },
      '401': _401UnauthorizedResponse,
      '406': _406NotAcceptableResponse,
      '429': _429RateLimitResponse,
      '500': _500InternalServerErrorResponse,
      '503': _503ServiceUnavailableResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
