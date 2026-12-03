import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  sValidator(
    'json',
    v.pipe(
      v.array(
        v.object({
          item: v.pipe(v.string(), v.description('client IP / MAC / hostname / interface')),
        }),
      ),
      v.metadata({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
