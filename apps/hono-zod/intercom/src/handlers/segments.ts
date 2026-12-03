import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntercomVersionSchema } from '../components'

export const segmentsHandler = new Hono()
  .get(
    '/segments',
    sValidator(
      'query',
      z.object({ include_count: z.stringbool().exactOptional(), type: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/:segment_id',
    sValidator('param', z.object({ segment_id: z.string() })),
    sValidator('query', z.object({ include_count: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
