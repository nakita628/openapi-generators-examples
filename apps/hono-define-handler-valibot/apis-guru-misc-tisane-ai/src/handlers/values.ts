import { Hono } from 'hono'
import { getValuesHandler } from '../routes'

export const valuesHandler = new Hono().get(
  '/values',
  getValuesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
