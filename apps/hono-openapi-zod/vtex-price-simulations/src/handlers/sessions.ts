import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  describeRoute({
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
    responses: { '200': { content: { 'application/json': { schema: {} } }, description: 'OK' } },
    summary: 'Update Order Configuration',
    tags: ['Session Management'],
  }),
  validator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  validator(
    'json',
    z
      .object({
        public: z
          .object({
            customSessionKeys: z
              .object({
                value: z.string().default('').meta({ description: 'Order Configuration criteria' }),
              })
              .default({ value: '{"state":"ES","orderType":"res"}' })
              .meta({
                description: 'Contains every schema criteria. This is a serialized JSON object',
              }),
          })
          .meta({ description: 'Object to register session criteria' }),
      })
      .meta({ description: '' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
