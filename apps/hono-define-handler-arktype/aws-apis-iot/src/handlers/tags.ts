import { Hono } from 'hono'
import { postTagsHandler } from '../routes'

export const tagsHandler = new Hono().post(
  '/tags',
  postTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
