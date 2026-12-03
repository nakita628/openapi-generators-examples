import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  describeRoute({
    operationId: 'refreshGravatar',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                gravatar_avatar_template: v.nullable(v.string()),
                gravatar_upload_id: v.nullable(v.pipe(v.number(), v.integer())),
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
  validator('param', v.object({ username: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
