import { Hono } from 'hono'
import { postTableUpdateIdHandler } from '../routes'

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  postTableUpdateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
)
