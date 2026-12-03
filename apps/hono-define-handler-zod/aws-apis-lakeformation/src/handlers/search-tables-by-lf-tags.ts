import { Hono } from 'hono'
import { postSearchTablesByLFTagsHandler } from '../routes'

export const searchTablesByLfTagsHandler = new Hono().post(
  '/SearchTablesByLFTags',
  postSearchTablesByLFTagsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
