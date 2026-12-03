import { Hono } from 'hono'
import { getSwaggerDocJsonHandler } from '../routes'

export const swaggerDocJsonHandler = new Hono().get(
  '/swagger_doc.json',
  getSwaggerDocJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
