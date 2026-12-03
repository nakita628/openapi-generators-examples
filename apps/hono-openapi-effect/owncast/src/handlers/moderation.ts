import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ModerationUserDetailsSchema,
  _401Response,
  _404Response,
  DefaultResponse,
} from '../components'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  describeRoute({
    summary: "Get a user's details",
    operationId: 'GetUserDetails',
    tags: ['Chat'],
    responses: {
      '200': {
        description: 'User information',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ModerationUserDetailsSchema)),
          },
        },
      },
      '401': _401Response,
      '404': _404Response,
      default: DefaultResponse,
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
