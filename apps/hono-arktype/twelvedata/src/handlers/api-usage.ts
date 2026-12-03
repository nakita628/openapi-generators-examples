import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FormatEnumSchema } from '../components'

export const apiUsageHandler = new Hono().get(
  '/api_usage',
  sValidator(
    'query',
    type({ 'format?': FormatEnumSchema, 'delimiter?': 'string', 'timezone?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
