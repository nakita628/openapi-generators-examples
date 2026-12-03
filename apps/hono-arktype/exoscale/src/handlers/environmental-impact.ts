import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    sValidator('json', type({ sku: 'string', 'metadata?': type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    sValidator('query', type({ 'from?': 'string', 'to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
