import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ValidatedUserSchema } from '../components'

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    describeRoute({
      description: 'Add and remove user from validated users',
      operationId: 'saveWorkflowUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('addUser').annotate({
                      description: 'The id of the action',
                    }),
                    data: ValidatedUserSchema,
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Updated',
        },
      },
      summary: 'Update validated user list',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validatedUsers: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['John Do'] }),
          ).annotate({ description: 'list of user to put in validated list' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/validatedUsers/:username',
    describeRoute({
      description: 'The user is again subject to workflow validation',
      operationId: 'removeValidatedUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('listUsers').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.String.annotate({
                      description: 'the user removed from validated list',
                      jsonSchemaExamples: ['John Do'],
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Removed user',
        },
      },
      summary: 'Remove an user from validated user list',
      tags: ['🧩 Change requests'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
