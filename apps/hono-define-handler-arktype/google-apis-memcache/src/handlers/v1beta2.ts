import { Hono } from 'hono'
import {
  postV1beta2InstanceApplySoftwareUpdateHandler,
  postV1beta2InstanceRescheduleMaintenanceHandler,
  getV1beta2NameHandler,
  deleteV1beta2NameHandler,
  patchV1beta2NameHandler,
  getV1beta2NameLocationsHandler,
  getV1beta2NameOperationsHandler,
  postV1beta2NameApplyParametersHandler,
  postV1beta2NameCancelHandler,
  patchV1beta2NameUpdateParametersHandler,
  getV1beta2ParentInstancesHandler,
  postV1beta2ParentInstancesHandler,
} from '../routes'

export const v1beta2Handler = new Hono()
  .post(
    '/v1beta2/:instance:applySoftwareUpdate',
    postV1beta2InstanceApplySoftwareUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:instance:rescheduleMaintenance',
    postV1beta2InstanceRescheduleMaintenanceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:name',
    getV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta2/:name',
    deleteV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta2/:name',
    patchV1beta2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:name/locations',
    getV1beta2NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:name/operations',
    getV1beta2NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:name:applyParameters',
    postV1beta2NameApplyParametersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:name:cancel',
    postV1beta2NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta2/:name:updateParameters',
    patchV1beta2NameUpdateParametersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/instances',
    getV1beta2ParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/instances',
    postV1beta2ParentInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
