import { Hono } from 'hono'
import { getSwaggerDocNameJsonHandler } from '../routes'

export const swaggerDocHandler = new Hono().get(
  '/swagger_doc/:name.json',
  getSwaggerDocNameJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
