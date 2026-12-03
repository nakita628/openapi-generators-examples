import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputStringComparisonSchema } from '../components'

export const compareStringsHandler = new Hono().post(
  '/CompareStrings',
  sValidator('json', Schema.toStandardSchemaV1(InputStringComparisonSchema)),
  (c) => { throw new Error('Not implemented') },
)
