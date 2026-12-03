import { Hono } from 'hono'
import { postDeleteSignatoriesHandler } from '../routes'

export const deleteSignatoriesHandler = new Hono().post(
  '/deleteSignatories',
  postDeleteSignatoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
