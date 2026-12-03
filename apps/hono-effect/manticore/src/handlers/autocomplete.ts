import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AutocompleteRequestSchema } from '../components'

export const autocompleteHandler = new Hono().post(
  '/autocomplete',
  sValidator('json', Schema.toStandardSchemaV1(AutocompleteRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
