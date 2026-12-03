import { Hono } from 'hono'
import { getTypeaheadHandler } from '../routes'

export const typeaheadHandler = new Hono().get(
  '/typeahead',
  getTypeaheadHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
