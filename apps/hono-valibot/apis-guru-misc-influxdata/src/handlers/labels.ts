import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LabelCreateRequestSchema, LabelUpdateSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    sValidator('query', v.partial(v.object({ orgID: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/labels', sValidator('json', LabelCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/labels/:labelID',
    sValidator('param', v.object({ labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:labelID',
    sValidator('param', v.object({ labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:labelID',
    sValidator('param', v.object({ labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', LabelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
