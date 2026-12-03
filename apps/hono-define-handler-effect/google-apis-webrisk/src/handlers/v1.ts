import { Hono } from 'hono'
import {
  getV1HashesSearchHandler,
  getV1ThreatListsComputeDiffHandler,
  getV1UrisSearchHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  postV1ParentSubmissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/hashes:search',
    getV1HashesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/threatLists:computeDiff',
    getV1ThreatListsComputeDiffHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/uris:search',
    getV1UrisSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/submissions',
    postV1ParentSubmissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
