import { Hono } from 'hono'
import {
  getV1PlaceActionTypeMetadataHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1ParentPlaceActionLinksHandler,
  postV1ParentPlaceActionLinksHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/placeActionTypeMetadata',
    getV1PlaceActionTypeMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/placeActionLinks',
    getV1ParentPlaceActionLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/placeActionLinks',
    postV1ParentPlaceActionLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
