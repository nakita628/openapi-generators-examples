import { Hono } from 'hono'
import {
  getV1BlocksIdHandler,
  deleteV1BlocksIdHandler,
  patchV1BlocksIdHandler,
  getV1BlocksIdChildrenHandler,
  patchV1BlocksIdChildrenHandler,
  getV1CommentsHandler,
  getV1DatabasesIdHandler,
  patchV1DatabasesIdHandler,
  postV1DatabasesIdQueryHandler,
  getV1PagesIdHandler,
  patchV1PagesIdHandler,
  getV1PagesPageIdPropertiesPropertyIdHandler,
  getV1UsersIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/blocks/:id',
    getV1BlocksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/blocks/:id',
    deleteV1BlocksIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/blocks/:id',
    patchV1BlocksIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/blocks/:id/children',
    getV1BlocksIdChildrenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/blocks/:id/children',
    patchV1BlocksIdChildrenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/comments',
    getV1CommentsHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/databases/:id',
    getV1DatabasesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/databases/:id',
    patchV1DatabasesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/databases/:id/query',
    postV1DatabasesIdQueryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/pages/:id',
    getV1PagesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/pages/:id',
    patchV1PagesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/pages/:page_id/properties/:property_id',
    getV1PagesPageIdPropertiesPropertyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:id',
    getV1UsersIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
