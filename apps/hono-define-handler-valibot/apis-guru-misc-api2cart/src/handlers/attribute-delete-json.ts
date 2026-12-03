import { Hono } from 'hono'
import { deleteAttributeDeleteJsonHandler } from '../routes'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  deleteAttributeDeleteJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
