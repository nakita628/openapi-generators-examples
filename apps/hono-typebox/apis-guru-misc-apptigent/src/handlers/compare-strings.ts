import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputStringComparisonSchema } from '../components'

export const compareStringsHandler = new Hono().post(
  '/CompareStrings',
  tbValidator('json', InputStringComparisonSchema),
  (c) => { throw new Error('Not implemented') },
)
