import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LabelCreateRequestSchema, LabelUpdateSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels',
    sValidator('query', type({ 'orgID?': 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/labels', sValidator('json', LabelCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/labels/:labelID',
    sValidator('param', type({ labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:labelID',
    sValidator('param', type({ labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:labelID',
    sValidator('param', type({ labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', LabelUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
