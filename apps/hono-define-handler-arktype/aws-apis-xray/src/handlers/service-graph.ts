import { Hono } from 'hono'
import { postServiceGraphHandler } from '../routes'

export const serviceGraphHandler = new Hono().post(
  '/ServiceGraph',
  postServiceGraphHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
