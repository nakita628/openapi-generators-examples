import { Hono } from 'hono'
import { getRemoveOntologyTagHandler } from '../routes'

export const removeOntologyTagHandler = new Hono().get(
  '/removeOntologyTag',
  getRemoveOntologyTagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
