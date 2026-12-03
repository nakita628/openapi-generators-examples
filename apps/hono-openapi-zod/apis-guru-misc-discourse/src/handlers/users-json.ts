import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const usersJsonHandler = new Hono().post(
  '/users.json',
  describeRoute({
    operationId: 'createUser',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                active: z.boolean(),
                message: z.string(),
                success: z.boolean(),
                user_id: z.int().exactOptional(),
              }),
            ),
          },
        },
        description: 'user created',
      },
    },
    summary: 'Creates a user',
    tags: ['Users'],
  }),
  validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  validator(
    'json',
    z.strictObject({
      active: z
        .boolean()
        .meta({
          description:
            'This param requires an api key in the request header\nor it will be ignored',
        })
        .exactOptional(),
      approved: z.boolean().exactOptional(),
      email: z.string(),
      external_ids: z.object({}).exactOptional(),
      name: z.string(),
      password: z.string(),
      'user_fields[1]': z.boolean().exactOptional(),
      username: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
