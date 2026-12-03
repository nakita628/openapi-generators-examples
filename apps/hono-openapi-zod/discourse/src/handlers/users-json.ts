import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    summary: 'Creates a user',
    tags: ['Users'],
    operationId: 'createUser',
    responses: {
      '200': {
        description: 'user created',
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                success: z.boolean(),
                active: z.boolean(),
                message: z.string(),
                user_id: z.int().exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  validator(
    'json',
    z.strictObject({
      name: z.string(),
      email: z.string(),
      password: z.string(),
      username: z.string(),
      active: z
        .boolean()
        .meta({
          description:
            'This param requires an admin api key in the request\nheader or it will be ignored',
        })
        .exactOptional(),
      approved: z.boolean().exactOptional(),
      user_fields: z.looseObject({ '1': z.boolean().exactOptional() }).exactOptional(),
      external_ids: z.object({}).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
