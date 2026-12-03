import { Hono } from 'hono'
import {
  getV4EncodedFullHashesEncodedRequestHandler,
  getV4EncodedUpdatesEncodedRequestHandler,
  postV4FullHashesFindHandler,
  postV4ThreatHitsHandler,
  postV4ThreatListUpdatesFetchHandler,
  getV4ThreatListsHandler,
  postV4ThreatMatchesFindHandler,
} from '../routes'

export const v4Handler = new Hono()
  .get(
    '/v4/encodedFullHashes/:encodedRequest',
    getV4EncodedFullHashesEncodedRequestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/encodedUpdates/:encodedRequest',
    getV4EncodedUpdatesEncodedRequestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/fullHashes:find',
    postV4FullHashesFindHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/threatHits',
    postV4ThreatHitsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/threatListUpdates:fetch',
    postV4ThreatListUpdatesFetchHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/threatLists',
    getV4ThreatListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/threatMatches:find',
    postV4ThreatMatchesFindHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
