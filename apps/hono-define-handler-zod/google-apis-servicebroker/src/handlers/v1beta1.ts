import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameLastOperationHandler,
  getV1beta1ParentBindingsHandler,
  getV1beta1ParentBrokersHandler,
  postV1beta1ParentBrokersHandler,
  getV1beta1ParentInstancesHandler,
  putV1beta1ParentServiceBindingsBindingIdHandler,
  getV1beta1ParentV2CatalogHandler,
  putV1beta1ParentV2ServiceInstancesInstanceIdHandler,
  getV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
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
  .get(
    '/v1beta1/:name/last_operation',
    getV1beta1NameLastOperationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/bindings',
    getV1beta1ParentBindingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/brokers',
    getV1beta1ParentBrokersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/brokers',
    postV1beta1ParentBrokersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/instances',
    getV1beta1ParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:parent/service_bindings/:binding_id',
    putV1beta1ParentServiceBindingsBindingIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/v2/catalog',
    getV1beta1ParentV2CatalogHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1beta1/:parent/v2/service_instances/:instance_id',
    putV1beta1ParentV2ServiceInstancesInstanceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
