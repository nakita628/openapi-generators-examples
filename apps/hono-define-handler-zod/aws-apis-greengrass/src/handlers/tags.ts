import { Hono } from 'hono'
import {
  getTagsResourceArnHandler,
  postTagsResourceArnHandler,
  deleteTagsResourceArnTagKeysHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resource-arn',
    getTagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/:resource-arn',
    postTagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:resource-arn#tagKeys',
    deleteTagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
