import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  describeRoute({
    summary: 'Refresh gravatar',
    tags: ['Users', 'Admin'],
    operationId: 'refreshGravatar',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              type({
                gravatar_upload_id: 'number.integer | null',
                gravatar_avatar_template: 'string | null',
                '+': 'reject',
              }),
            ),
          },
        },
      },
    },
  }),
  validator('param', type({ username: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
