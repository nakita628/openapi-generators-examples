import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AutocompleteRequestSchema } from '../components'

export const autocompleteHandler = new Hono().post(
  '/autocomplete',
  sValidator('json', AutocompleteRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
