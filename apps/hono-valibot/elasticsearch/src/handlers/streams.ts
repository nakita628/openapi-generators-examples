import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesDurationSchema, StreamsTypesStreamTypeSchema } from '../components'

export const streamsHandler = new Hono()
  .post(
    '/_streams/:name/_disable',
    sValidator('param', v.object({ name: StreamsTypesStreamTypeSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_streams/:name/_enable',
    sValidator('param', v.object({ name: StreamsTypesStreamTypeSchema })),
    sValidator(
      'query',
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_streams/status',
    sValidator('query', v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') })),
    (c) => { throw new Error('Not implemented') },
  )
