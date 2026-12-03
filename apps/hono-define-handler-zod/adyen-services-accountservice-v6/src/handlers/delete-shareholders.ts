import { Hono } from 'hono'
import { postDeleteShareholdersHandler } from '../routes'

export const deleteShareholdersHandler = new Hono().post(
  '/deleteShareholders',
  postDeleteShareholdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
