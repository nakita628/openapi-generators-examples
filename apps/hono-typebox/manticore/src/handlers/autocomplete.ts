import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AutocompleteRequestSchema } from '../components'

export const autocompleteHandler = new Hono().post(
  '/autocomplete',
  tbValidator('json', AutocompleteRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
