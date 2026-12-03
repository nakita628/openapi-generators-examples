import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z.literal('addUser').meta({ description: 'The id of the action' }),
                  data: ValidatedUserSchema,
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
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
      z.object({
        validatedUsers: z
          .array(z.string().meta({ examples: ['John Do'] }))
          .meta({ description: 'list of user to put in validated list' }),
      }),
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
                z.object({
                  action: z.literal('listUsers').meta({ description: 'The id of the action' }),
                  data: z
                    .string()
                    .meta({
                      description: 'the user removed from validated list',
                      examples: ['John Do'],
                    }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
                }),
              ),
            },
          },
          description: 'Removed user',
        },
      },
      summary: 'Remove an user from validated user list',
      tags: ['🧩 Change requests'],
    }),
    validator('param', z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
