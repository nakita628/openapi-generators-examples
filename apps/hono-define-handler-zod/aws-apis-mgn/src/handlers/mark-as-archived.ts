import { Hono } from 'hono'
import { postMarkAsArchivedHandler } from '../routes'

export const markAsArchivedHandler = new Hono().post(
  '/MarkAsArchived',
  postMarkAsArchivedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
