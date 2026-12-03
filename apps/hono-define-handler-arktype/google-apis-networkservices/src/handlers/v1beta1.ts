import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameLocationsHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NameCancelHandler,
  getV1beta1ParentEndpointPoliciesHandler,
  postV1beta1ParentEndpointPoliciesHandler,
  getV1beta1ParentGatewaysHandler,
  postV1beta1ParentGatewaysHandler,
  getV1beta1ParentGrpcRoutesHandler,
  postV1beta1ParentGrpcRoutesHandler,
  getV1beta1ParentHttpRoutesHandler,
  postV1beta1ParentHttpRoutesHandler,
  getV1beta1ParentMeshesHandler,
  postV1beta1ParentMeshesHandler,
  getV1beta1ParentServiceBindingsHandler,
  postV1beta1ParentServiceBindingsHandler,
  getV1beta1ParentTcpRoutesHandler,
  postV1beta1ParentTcpRoutesHandler,
  getV1beta1ParentTlsRoutesHandler,
  postV1beta1ParentTlsRoutesHandler,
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
    '/v1beta1/:name/locations',
    getV1beta1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/endpointPolicies',
    getV1beta1ParentEndpointPoliciesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/endpointPolicies',
    postV1beta1ParentEndpointPoliciesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/gateways',
    getV1beta1ParentGatewaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/gateways',
    postV1beta1ParentGatewaysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/grpcRoutes',
    getV1beta1ParentGrpcRoutesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/grpcRoutes',
    postV1beta1ParentGrpcRoutesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/httpRoutes',
    getV1beta1ParentHttpRoutesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/httpRoutes',
    postV1beta1ParentHttpRoutesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/meshes',
    getV1beta1ParentMeshesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/meshes',
    postV1beta1ParentMeshesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/serviceBindings',
    getV1beta1ParentServiceBindingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/serviceBindings',
    postV1beta1ParentServiceBindingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/tcpRoutes',
    getV1beta1ParentTcpRoutesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/tcpRoutes',
    postV1beta1ParentTcpRoutesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/tlsRoutes',
    getV1beta1ParentTlsRoutesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/tlsRoutes',
    postV1beta1ParentTlsRoutesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
