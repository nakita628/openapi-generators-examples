import { Hono } from 'hono'
import { postEntityTypeIdChangeTagsHandler, getEntityTypeIdTagsHandler } from '../routes'

export const entityTypeHandler = new Hono()
  .post(
    '/:entity_type/:id/change_tags',
    postEntityTypeIdChangeTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:entity_type/:id/tags',
    getEntityTypeIdTagsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
