import { Hono } from 'hono'
import { postAutocompleteHandler } from '../routes'

export const autocompleteHandler = new Hono().post(
  '/autocomplete',
  postAutocompleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
