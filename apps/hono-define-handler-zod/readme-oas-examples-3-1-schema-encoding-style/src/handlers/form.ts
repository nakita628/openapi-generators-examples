import { Hono } from 'hono'
import { putFormPrimitiveHandler } from '../routes'

export const formHandler = new Hono().put(
  '/form/primitive',
  putFormPrimitiveHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
