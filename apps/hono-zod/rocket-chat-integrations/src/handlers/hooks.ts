import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hooksHandler = new Hono()
  .get(
    '/hooks/:integrationId/:token',
    sValidator('param', z.object({ integrationId: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:integrationId/:token',
    sValidator('param', z.object({ integrationId: z.string(), token: z.string() })),
    sValidator(
      'json',
      z.object({ text: z.string().meta({ description: 'The message text to post.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
