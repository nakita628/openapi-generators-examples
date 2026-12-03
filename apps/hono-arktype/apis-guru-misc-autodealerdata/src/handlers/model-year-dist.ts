import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const modelYearDistHandler = new Hono().get(
  '/modelYearDist',
  sValidator(
    'query',
    type({ jwt: 'string', modelName: 'string', brandName: 'string', 'regionName?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
