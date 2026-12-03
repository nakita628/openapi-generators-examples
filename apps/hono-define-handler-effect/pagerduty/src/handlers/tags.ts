import { Hono } from 'hono'
import {
  getTagsHandler,
  postTagsHandler,
  getTagsIdHandler,
  deleteTagsIdHandler,
  getTagsIdEntityTypeHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:id',
    getTagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:id',
    deleteTagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:id/:entity_type',
    getTagsIdEntityTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
