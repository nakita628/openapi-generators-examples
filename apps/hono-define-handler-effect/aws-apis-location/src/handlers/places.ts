import { Hono } from 'hono'
import {
  postPlacesV0IndexesHandler,
  getPlacesV0IndexesIndexNameHandler,
  deletePlacesV0IndexesIndexNameHandler,
  patchPlacesV0IndexesIndexNameHandler,
  getPlacesV0IndexesIndexNamePlacesPlaceIdHandler,
  postPlacesV0ListIndexesHandler,
  postPlacesV0IndexesIndexNameSearchPositionHandler,
  postPlacesV0IndexesIndexNameSearchSuggestionsHandler,
  postPlacesV0IndexesIndexNameSearchTextHandler,
} from '../routes'

export const placesHandler = new Hono()
  .post(
    '/places/v0/indexes',
    postPlacesV0IndexesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/places/v0/indexes/:IndexName',
    getPlacesV0IndexesIndexNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/places/v0/indexes/:IndexName',
    deletePlacesV0IndexesIndexNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/places/v0/indexes/:IndexName',
    patchPlacesV0IndexesIndexNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/places/v0/indexes/:IndexName/places/:PlaceId',
    getPlacesV0IndexesIndexNamePlacesPlaceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/places/v0/list-indexes',
    postPlacesV0ListIndexesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/places/v0/indexes/:IndexName/search/position',
    postPlacesV0IndexesIndexNameSearchPositionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/places/v0/indexes/:IndexName/search/suggestions',
    postPlacesV0IndexesIndexNameSearchSuggestionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/places/v0/indexes/:IndexName/search/text',
    postPlacesV0IndexesIndexNameSearchTextHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
