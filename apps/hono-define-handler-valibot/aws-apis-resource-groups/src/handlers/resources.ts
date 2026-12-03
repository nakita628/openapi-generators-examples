import { Hono } from 'hono'
import {
  getResourcesArnTagsHandler,
  putResourcesArnTagsHandler,
  patchResourcesArnTagsHandler,
  postResourcesSearchHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources/:Arn/tags',
    getResourcesArnTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/resources/:Arn/tags',
    putResourcesArnTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/resources/:Arn/tags',
    patchResourcesArnTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources/search',
    postResourcesSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
