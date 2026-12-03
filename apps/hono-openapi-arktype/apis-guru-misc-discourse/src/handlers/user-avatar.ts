import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  describeRoute({
    operationId: 'refreshGravatar',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                gravatar_avatar_template: 'string | null',
                gravatar_upload_id: 'number.integer | null',
                '+': 'reject',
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
  validator('param', type({ username: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
