import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  sValidator(
    'json',
    z
      .array(
        z.object({
          item: z.string().meta({ description: 'client IP / MAC / hostname / interface' }),
        }),
      )
      .meta({
        examples: [
          [
            { item: '192.168.2.5' },
            { item: '::1' },
            { item: '12:34:56:78:9A:BC' },
            { item: 'localhost' },
            { item: ':eth0' },
          ],
        ],
      }),
  ),
  (c) => { throw new Error('Not implemented') },
)
