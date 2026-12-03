import { Hono } from 'hono'
import {
  postV1beta1EnvironmentCheckUpgradeHandler,
  postV1beta1EnvironmentLoadSnapshotHandler,
  postV1beta1EnvironmentSaveSnapshotHandler,
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameOperationsHandler,
  postV1beta1NameRestartWebServerHandler,
  getV1beta1ParentEnvironmentsHandler,
  postV1beta1ParentEnvironmentsHandler,
  getV1beta1ParentImageVersionsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/:environment:checkUpgrade',
    postV1beta1EnvironmentCheckUpgradeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:environment:loadSnapshot',
    postV1beta1EnvironmentLoadSnapshotHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:environment:saveSnapshot',
    postV1beta1EnvironmentSaveSnapshotHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
  .get(
    '/v1beta1/:name/operations',
    getV1beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:restartWebServer',
    postV1beta1NameRestartWebServerHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/environments',
    getV1beta1ParentEnvironmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/environments',
    postV1beta1ParentEnvironmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/imageVersions',
    getV1beta1ParentImageVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
