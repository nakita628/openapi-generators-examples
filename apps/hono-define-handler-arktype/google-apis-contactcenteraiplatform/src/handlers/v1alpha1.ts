import { Hono } from 'hono'
import {
  getV1alpha1NameHandler,
  deleteV1alpha1NameHandler,
  patchV1alpha1NameHandler,
  getV1alpha1NameLocationsHandler,
  getV1alpha1NameOperationsHandler,
  postV1alpha1NameCancelHandler,
  getV1alpha1ParentContactCentersHandler,
  postV1alpha1ParentContactCentersHandler,
  getV1alpha1ParentQueryContactCenterQuotaHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .get(
    '/v1alpha1/:name',
    getV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha1/:name',
    deleteV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha1/:name',
    patchV1alpha1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/locations',
    getV1alpha1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/operations',
    getV1alpha1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:cancel',
    postV1alpha1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/contactCenters',
    getV1alpha1ParentContactCentersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/contactCenters',
    postV1alpha1ParentContactCentersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent:queryContactCenterQuota',
    getV1alpha1ParentQueryContactCenterQuotaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
