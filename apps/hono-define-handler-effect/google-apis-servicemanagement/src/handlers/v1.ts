import { Hono } from 'hono'
import {
  getV1OperationsHandler,
  getV1ServicesHandler,
  postV1ServicesHandler,
  getV1ServicesServiceNameHandler,
  deleteV1ServicesServiceNameHandler,
  getV1ServicesServiceNameConfigHandler,
  getV1ServicesServiceNameConfigsHandler,
  postV1ServicesServiceNameConfigsHandler,
  getV1ServicesServiceNameConfigsConfigIdHandler,
  postV1ServicesServiceNameConfigsSubmitHandler,
  getV1ServicesServiceNameRolloutsHandler,
  postV1ServicesServiceNameRolloutsHandler,
  getV1ServicesServiceNameRolloutsRolloutIdHandler,
  postV1ServicesServiceNameUndeleteHandler,
  postV1ServicesGenerateConfigReportHandler,
  getV1NameHandler,
  postV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/operations',
    getV1OperationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/services',
    getV1ServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/services',
    postV1ServicesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/services/:serviceName',
    getV1ServicesServiceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/services/:serviceName',
    deleteV1ServicesServiceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/services/:serviceName/config',
    getV1ServicesServiceNameConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/services/:serviceName/configs',
    getV1ServicesServiceNameConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/services/:serviceName/configs',
    postV1ServicesServiceNameConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/services/:serviceName/configs/:configId',
    getV1ServicesServiceNameConfigsConfigIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/services/:serviceName/configs:submit',
    postV1ServicesServiceNameConfigsSubmitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/services/:serviceName/rollouts',
    getV1ServicesServiceNameRolloutsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/services/:serviceName/rollouts',
    postV1ServicesServiceNameRolloutsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/services/:serviceName/rollouts/:rolloutId',
    getV1ServicesServiceNameRolloutsRolloutIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/services/:serviceName:undelete',
    postV1ServicesServiceNameUndeleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/services:generateConfigReport',
    postV1ServicesGenerateConfigReportHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
