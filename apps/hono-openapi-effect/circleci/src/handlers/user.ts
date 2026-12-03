import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const userHandler = new Hono().get(
  '/user/:id',
  describeRoute({
    summary: 'User Information',
    description: 'Provides information about the user with the given ID.',
    tags: ['User'],
    operationId: 'getUser',
    responses: {
      '200': {
        description: 'User login information.',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  avatar_url: Schema.String.annotate({
                    description: "URL to the user's avatar on the VCS",
                  }),
                  id: Schema.String.check(Schema.isUUID()).annotate({
                    description: 'The unique ID of the user.',
                  }),
                  login: Schema.String.annotate({
                    description: 'The login information for the user on the VCS.',
                  }),
                  name: Schema.String.annotate({ description: 'The name of the user.' }),
                }),
              ),
            ),
          },
        },
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
              ),
            ),
          },
        },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
