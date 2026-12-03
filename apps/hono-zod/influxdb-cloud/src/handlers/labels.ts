import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LabelCreateRequestSchema, LabelUpdateSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    sValidator('query', z.object({ orgID: z.string().exactOptional() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/labels', sValidator('json', LabelCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/labels/:labelID',
    sValidator('param', z.object({ labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:labelID',
    sValidator('param', z.object({ labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:labelID',
    sValidator('param', z.object({ labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', LabelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
