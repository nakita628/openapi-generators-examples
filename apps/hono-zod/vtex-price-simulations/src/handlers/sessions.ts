import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionsHandler = new Hono().post(
  '/sessions/',
  sValidator(
    'header',
    z.object({
      'content-type': z.string().default('application/json'),
      accept: z.string().default('application/json'),
    }),
  ),
  sValidator(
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
