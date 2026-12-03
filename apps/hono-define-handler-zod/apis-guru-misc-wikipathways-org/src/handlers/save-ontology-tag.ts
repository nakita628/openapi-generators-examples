import { Hono } from 'hono'
import { getSaveOntologyTagHandler } from '../routes'

export const saveOntologyTagHandler = new Hono().get(
  '/saveOntologyTag',
  getSaveOntologyTagHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
