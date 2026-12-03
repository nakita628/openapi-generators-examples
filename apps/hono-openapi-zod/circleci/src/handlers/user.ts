import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
                id: z.uuid().meta({ description: 'The unique ID of the user.' }),
                login: z
                  .string()
                  .meta({ description: 'The login information for the user on the VCS.' }),
                name: z.string().meta({ description: 'The name of the user.' }),
              }),
            ),
          },
        },
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(z.object({ message: z.string().exactOptional() })),
          },
        },
        description: 'Error response.',
      },
    },
  }),
  validator('param', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
