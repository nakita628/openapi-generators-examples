import { Hono } from 'hono'
import {
  getManagedBlueprintsIndexHandler,
  postManagedBlueprintsIndexHandler,
  getManagedBlueprintsInstanceUuidIndexHandler,
  putManagedBlueprintsInstanceUuidIndexHandler,
  deleteManagedBlueprintsInstanceUuidIndexHandler,
  patchManagedBlueprintsInstanceUuidIndexHandler,
  postManagedBlueprintsInstanceUuidApplyIndexHandler,
  getManagedBlueprintsInstanceUuidUsedByIndexHandler,
  getManagedBlueprintsAvailableIndexHandler,
  postManagedBlueprintsImportIndexHandler,
  postManagedBlueprintsValidateIndexHandler,
} from '../routes'

export const managedHandler = new Hono()
  .get(
    '/managed/blueprints/',
    getManagedBlueprintsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/managed/blueprints/',
    postManagedBlueprintsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/managed/blueprints/:instance_uuid/',
    getManagedBlueprintsInstanceUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/managed/blueprints/:instance_uuid/',
    putManagedBlueprintsInstanceUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/managed/blueprints/:instance_uuid/',
    deleteManagedBlueprintsInstanceUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/managed/blueprints/:instance_uuid/',
    patchManagedBlueprintsInstanceUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/managed/blueprints/:instance_uuid/apply/',
    postManagedBlueprintsInstanceUuidApplyIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/managed/blueprints/:instance_uuid/used_by/',
    getManagedBlueprintsInstanceUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/managed/blueprints/available/',
    getManagedBlueprintsAvailableIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/managed/blueprints/import/',
    postManagedBlueprintsImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/managed/blueprints/validate/',
    postManagedBlueprintsValidateIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
