import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  action: type("'addUser'").describe('The id of the action'),
                  data: ValidatedUserSchema,
                  result: type("'success' | 'error'").describe('Result of the request'),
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
      type({ validatedUsers: type('string[]').describe('list of user to put in validated list') }),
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
                type({
                  action: type("'listUsers'").describe('The id of the action'),
                  data: type('string').describe('the user removed from validated list'),
                  result: type("'success' | 'error'").describe('Result of the request'),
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
    validator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
