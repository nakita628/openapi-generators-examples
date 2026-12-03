import { Hono } from 'hono'
import {
  getV1beta1CatalogsHandler,
  postV1beta1CatalogsHandler,
  getV1beta1OperationsHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  postV1beta1NameCancelHandler,
  postV1beta1NameCopyHandler,
  postV1beta1NameUndeleteHandler,
  getV1beta1ParentAssociationsHandler,
  postV1beta1ParentAssociationsHandler,
  getV1beta1ParentProductsHandler,
  postV1beta1ParentProductsHandler,
  getV1beta1ParentVersionsHandler,
  postV1beta1ParentVersionsHandler,
  postV1beta1ProductIconsUploadHandler,
  getV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/catalogs',
    getV1beta1CatalogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/catalogs',
    postV1beta1CatalogsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/operations',
    getV1beta1OperationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:copy',
    postV1beta1NameCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:undelete',
    postV1beta1NameUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/associations',
    getV1beta1ParentAssociationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/associations',
    postV1beta1ParentAssociationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/products',
    getV1beta1ParentProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/products',
    postV1beta1ParentProductsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/v1beta1/:product/icons:upload',
    postV1beta1ProductIconsUploadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    getV1beta1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
