import { Hono } from 'hono'
import {
  getTagsHandler,
  getTagsViewTagIdHandler,
  postTagsAddHandler,
  postTagsDeleteTagIdHandler,
  postTagsEditTagIdHandler,
  getTagsSearchTagSearchTermHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/view/:tagId',
    getTagsViewTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/add',
    postTagsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/delete/:tagId',
    postTagsDeleteTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/edit/:tagId',
    postTagsEditTagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/search/:tagSearchTerm',
    getTagsSearchTagSearchTermHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
