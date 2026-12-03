import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  describeRoute({
    operationId: 'refreshGravatar',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                gravatar_avatar_template: z.string().nullable(),
                gravatar_upload_id: z.int().nullable(),
              }),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'Refresh gravatar',
    tags: ['Users', 'Admin'],
  }),
  validator('param', z.object({ username: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
