import { Hono } from 'hono'
import { getGetareacodefromnumberHandler } from '../routes'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  getGetareacodefromnumberHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
