import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  putV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1ParentChannelsHandler,
  postV1beta1ParentChannelsHandler,
  getV1beta1ParentDomainsHandler,
  postV1beta1ParentDomainsHandler,
  getV1beta1ParentFilesHandler,
  getV1beta1ParentReleasesHandler,
  postV1beta1ParentReleasesHandler,
  getV1beta1ParentSitesHandler,
  postV1beta1ParentSitesHandler,
  getV1beta1ParentVersionsHandler,
  postV1beta1ParentVersionsHandler,
  postV1beta1ParentVersionsCloneHandler,
  postV1beta1ParentPopulateFilesHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:name',
    putV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/channels',
    getV1beta1ParentChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/channels',
    postV1beta1ParentChannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/domains',
    getV1beta1ParentDomainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/domains',
    postV1beta1ParentDomainsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/files',
    getV1beta1ParentFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/releases',
    getV1beta1ParentReleasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/releases',
    postV1beta1ParentReleasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/sites',
    getV1beta1ParentSitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/sites',
    postV1beta1ParentSitesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/versions',
    getV1beta1ParentVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/versions',
    postV1beta1ParentVersionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/versions:clone',
    postV1beta1ParentVersionsCloneHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent:populateFiles',
    postV1beta1ParentPopulateFilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
