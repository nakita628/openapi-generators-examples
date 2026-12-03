import { Hono } from 'hono'
import {
  getTagsWorkloadArnHandler,
  postTagsWorkloadArnHandler,
  deleteTagsWorkloadArnTagKeysHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags/:WorkloadArn',
    getTagsWorkloadArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/:WorkloadArn',
    postTagsWorkloadArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:WorkloadArn#tagKeys',
    deleteTagsWorkloadArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
