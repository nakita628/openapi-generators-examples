import { Hono } from 'hono'
import {
  getV2betaLabelsHandler,
  postV2betaLabelsHandler,
  getV2betaLimitsLabelHandler,
  getV2betaNameHandler,
  deleteV2betaNameHandler,
  postV2betaNameDeltaHandler,
  postV2betaNameDisableHandler,
  postV2betaNameEnableHandler,
  postV2betaNamePublishHandler,
  postV2betaNameUpdateLabelCopyModeHandler,
  getV2betaParentLocksHandler,
  getV2betaParentPermissionsHandler,
  postV2betaParentPermissionsHandler,
  patchV2betaParentPermissionsHandler,
  postV2betaParentPermissionsBatchDeleteHandler,
  postV2betaParentPermissionsBatchUpdateHandler,
} from '../routes'

export const v2betaHandler = new Hono()
  .get(
    '/v2beta/labels',
    getV2betaLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/labels',
    postV2betaLabelsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/limits/label',
    getV2betaLimitsLabelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:name',
    getV2betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2beta/:name',
    deleteV2betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:delta',
    postV2betaNameDeltaHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:disable',
    postV2betaNameDisableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:enable',
    postV2betaNameEnableHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:publish',
    postV2betaNamePublishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:updateLabelCopyMode',
    postV2betaNameUpdateLabelCopyModeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:parent/locks',
    getV2betaParentLocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:parent/permissions',
    getV2betaParentPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:parent/permissions',
    postV2betaParentPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2beta/:parent/permissions',
    patchV2betaParentPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:parent/permissions:batchDelete',
    postV2betaParentPermissionsBatchDeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:parent/permissions:batchUpdate',
    postV2betaParentPermissionsBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
