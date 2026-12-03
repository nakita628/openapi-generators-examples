import { Hono } from 'hono'
import { postDeleteLFTagHandler } from '../routes'

export const deleteLfTagHandler = new Hono().post(
  '/DeleteLFTag',
  postDeleteLFTagHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
