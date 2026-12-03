import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameConfigVersionsHandler,
  getV1NameStatesHandler,
  postV1NameModifyCloudToDeviceConfigHandler,
  postV1NameSendCommandToDeviceHandler,
  getV1ParentDevicesHandler,
  postV1ParentDevicesHandler,
  getV1ParentRegistriesHandler,
  postV1ParentRegistriesHandler,
  postV1ParentBindDeviceToGatewayHandler,
  postV1ParentUnbindDeviceFromGatewayHandler,
  postV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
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
    '/v1/:name/configVersions',
    getV1NameConfigVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/states',
    getV1NameStatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:modifyCloudToDeviceConfig',
    postV1NameModifyCloudToDeviceConfigHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:sendCommandToDevice',
    postV1NameSendCommandToDeviceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/devices',
    getV1ParentDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/devices',
    postV1ParentDevicesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/registries',
    getV1ParentRegistriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/registries',
    postV1ParentRegistriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:bindDeviceToGateway',
    postV1ParentBindDeviceToGatewayHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent:unbindDeviceFromGateway',
    postV1ParentUnbindDeviceFromGatewayHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:getIamPolicy',
    postV1ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
