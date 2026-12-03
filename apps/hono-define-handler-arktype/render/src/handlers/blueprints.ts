import { Hono } from 'hono'
import {
  getBlueprintsHandler,
  postBlueprintsValidateHandler,
  getBlueprintsBlueprintIdHandler,
  deleteBlueprintsBlueprintIdHandler,
  patchBlueprintsBlueprintIdHandler,
  getBlueprintsBlueprintIdSyncsHandler,
} from '../routes'

export const blueprintsHandler = new Hono()
  .get(
    '/blueprints',
    getBlueprintsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/blueprints/validate',
    postBlueprintsValidateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blueprints/:blueprintId',
    getBlueprintsBlueprintIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/blueprints/:blueprintId',
    deleteBlueprintsBlueprintIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/blueprints/:blueprintId',
    patchBlueprintsBlueprintIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blueprints/:blueprintId/syncs',
    getBlueprintsBlueprintIdSyncsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
