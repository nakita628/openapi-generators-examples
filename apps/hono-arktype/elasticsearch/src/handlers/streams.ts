import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesDurationSchema, StreamsTypesStreamTypeSchema } from '../components'

export const streamsHandler = new Hono()
  .post(
    '/_streams/:name/_disable',
    sValidator('param', type({ name: StreamsTypesStreamTypeSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_streams/:name/_enable',
    sValidator('param', type({ name: StreamsTypesStreamTypeSchema })),
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_streams/status',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
