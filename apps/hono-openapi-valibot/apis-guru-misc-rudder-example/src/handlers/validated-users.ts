import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(v.literal('addUser'), v.description('The id of the action')),
                  data: ValidatedUserSchema,
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        validatedUsers: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['John Do'] }))),
          v.description('list of user to put in validated list'),
        ),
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
                v.object({
                  action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
                  data: v.pipe(
                    v.string(),
                    v.description('the user removed from validated list'),
                    v.metadata({ examples: ['John Do'] }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
    validator(
      'param',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['JaneDoe'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
