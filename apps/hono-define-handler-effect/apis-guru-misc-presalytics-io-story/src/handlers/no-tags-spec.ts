import { Hono } from 'hono'
import { getNoTagsSpecHandler } from '../routes'

export const noTagsSpecHandler = new Hono().get(
  '/no_tags_spec',
  getNoTagsSpecHandler(async (c) => { throw new Error('Not implemented') }),
)
