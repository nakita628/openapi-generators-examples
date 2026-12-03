import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputStringComparisonSchema } from '../components'

export const compareStringsHandler = new Hono().post(
  '/CompareStrings',
  sValidator('json', InputStringComparisonSchema),
  (c) => { throw new Error('Not implemented') },
)
