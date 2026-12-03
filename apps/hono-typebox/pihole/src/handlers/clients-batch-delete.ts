import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  tbValidator(
    'json',
    Type.Array(
      Type.Object({ item: Type.String({ description: 'client IP / MAC / hostname / interface' }) }),
      {
        examples: [
          [
            { item: '192.168.2.5' },
            { item: '::1' },
            { item: '12:34:56:78:9A:BC' },
            { item: 'localhost' },
            { item: ':eth0' },
          ],
        ],
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
