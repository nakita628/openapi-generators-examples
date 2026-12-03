import { Hono } from 'hono'
import {
  getTagsResourceArnHandler,
  putTagsResourceArnHandler,
  deleteTagsResourceArnTagKeysHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resource_arn',
    getTagsResourceArnHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/:resource_arn',
    putTagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:resource_arn#tagKeys',
    deleteTagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
