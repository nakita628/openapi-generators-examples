import { Hono } from 'hono'
import { postComptageHandler } from '../routes'

export const comptageHandler = new Hono().post(
  '/comptage',
  postComptageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
