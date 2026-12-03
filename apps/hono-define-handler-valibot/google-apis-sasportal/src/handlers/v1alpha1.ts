import { Hono } from 'hono'
import {
  getV1alpha1CustomersHandler,
  postV1alpha1CustomersProvisionDeploymentHandler,
  postV1alpha1InstallerGenerateSecretHandler,
  postV1alpha1InstallerValidateHandler,
  postV1alpha1PoliciesGetHandler,
  postV1alpha1PoliciesSetHandler,
  postV1alpha1PoliciesTestHandler,
  getV1alpha1NameHandler,
  deleteV1alpha1NameHandler,
  patchV1alpha1NameHandler,
  postV1alpha1NameMoveHandler,
  postV1alpha1NameSignDeviceHandler,
  patchV1alpha1NameUpdateSignedHandler,
  getV1alpha1ParentDeploymentsHandler,
  postV1alpha1ParentDeploymentsHandler,
  getV1alpha1ParentDevicesHandler,
  postV1alpha1ParentDevicesHandler,
  postV1alpha1ParentDevicesCreateSignedHandler,
  getV1alpha1ParentNodesHandler,
  postV1alpha1ParentNodesHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .get(
    '/v1alpha1/customers',
    getV1alpha1CustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/customers:provisionDeployment',
    postV1alpha1CustomersProvisionDeploymentHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/installer:generateSecret',
    postV1alpha1InstallerGenerateSecretHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/installer:validate',
    postV1alpha1InstallerValidateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/policies:get',
    postV1alpha1PoliciesGetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/policies:set',
    postV1alpha1PoliciesSetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/policies:test',
    postV1alpha1PoliciesTestHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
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
  .post(
    '/v1alpha1/:name:move',
    postV1alpha1NameMoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:signDevice',
    postV1alpha1NameSignDeviceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha1/:name:updateSigned',
    patchV1alpha1NameUpdateSignedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/deployments',
    getV1alpha1ParentDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/deployments',
    postV1alpha1ParentDeploymentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/devices',
    getV1alpha1ParentDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/devices',
    postV1alpha1ParentDevicesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/devices:createSigned',
    postV1alpha1ParentDevicesCreateSignedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/nodes',
    getV1alpha1ParentNodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/nodes',
    postV1alpha1ParentNodesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
