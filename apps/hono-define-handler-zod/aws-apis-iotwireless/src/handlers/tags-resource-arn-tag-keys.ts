import { Hono } from 'hono'
import { deleteTagsResourceArnTagKeysHandler } from '../routes'

export const tagsResourceArnTagKeysHandler = new Hono().delete(
  '/tags#resourceArn&tagKeys',
  deleteTagsResourceArnTagKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
