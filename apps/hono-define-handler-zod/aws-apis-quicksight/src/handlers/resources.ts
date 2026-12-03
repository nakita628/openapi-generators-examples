import { Hono } from 'hono'
import {
  getResourcesResourceArnTagsHandler,
  postResourcesResourceArnTagsHandler,
  deleteResourcesResourceArnTagsKeysHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources/:ResourceArn/tags',
    getResourcesResourceArnTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources/:ResourceArn/tags',
    postResourcesResourceArnTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/resources/:ResourceArn/tags#keys',
    deleteResourcesResourceArnTagsKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
