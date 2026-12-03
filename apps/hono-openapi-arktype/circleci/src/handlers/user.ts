import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
                id: type('string.uuid').describe('The unique ID of the user.'),
                login: type('string').describe('The login information for the user on the VCS.'),
                name: type('string').describe('The name of the user.'),
              }),
            ),
          },
        },
      },
      default: {
        content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        description: 'Error response.',
      },
    },
  }),
  validator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
