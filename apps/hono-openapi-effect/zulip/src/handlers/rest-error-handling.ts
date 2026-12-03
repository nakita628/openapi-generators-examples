import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidApiKeyErrorSchema,
  MissingArgumentErrorSchema,
  IncompatibleParametersErrorSchema,
  UserNotAuthorizedErrorSchema,
  UserDeactivatedErrorSchema,
  RateLimitedErrorSchema,
  RealmDeactivatedErrorSchema,
} from '../components'

export const restErrorHandlingHandler = new Hono().post(
  '/rest-error-handling',
  describeRoute({
    operationId: 'rest-error-handling',
    summary: 'Error handling',
    tags: ['real_time_events'],
    description: 'Common error to many endpoints\n',
    responses: {
      '400': {
        description: 'Bad request.\n',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([
                  InvalidApiKeyErrorSchema,
                  MissingArgumentErrorSchema,
                  IncompatibleParametersErrorSchema,
                  UserNotAuthorizedErrorSchema,
                ]),
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized.\n',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([UserDeactivatedErrorSchema, RealmDeactivatedErrorSchema]),
              ),
            ),
          },
        },
      },
      '429': {
        description: 'Rate limit exceeded.\n',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Union([RateLimitedErrorSchema]))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
