import { Hono } from 'hono'
import { postEditsHandler } from '../routes'

export const editsHandler = new Hono().post(
  '/edits',
  postEditsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
