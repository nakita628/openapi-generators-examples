import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const clientsBatchDeleteHandler = new Hono().post(
  '/clients:batchDelete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({
          item: Schema.String.annotate({ description: 'client IP / MAC / hostname / interface' }),
        }),
      ).annotate({
        jsonSchemaExamples: [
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
