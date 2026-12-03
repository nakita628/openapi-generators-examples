import { Hono } from 'hono'
import { deleteSessionItemIdHandler } from '../routes'

export const sessionHandler = new Hono().delete(
  '/session/:itemId',
  deleteSessionItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
