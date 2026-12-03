import { Hono } from 'hono'
import {
  postSharingGroupBlueprintsAddHandler,
  deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdHandler,
  postSharingGroupBlueprintsDetachSharingGroupBlueprintIdHandler,
  postSharingGroupBlueprintsEditSharingGroupBlueprintIdHandler,
  postSharingGroupBlueprintsExecuteSharingGroupBlueprintIdHandler,
  getSharingGroupBlueprintsIndexHandler,
  getSharingGroupBlueprintsViewSharingGroupBlueprintIdHandler,
  getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdHandler,
} from '../routes'

export const sharingGroupBlueprintsHandler = new Hono()
  .post(
    '/sharing_group_blueprints/add',
    postSharingGroupBlueprintsAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sharing_group_blueprints/delete/:sharingGroupBlueprintId',
    deleteSharingGroupBlueprintsDeleteSharingGroupBlueprintIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_group_blueprints/detach/:sharingGroupBlueprintId',
    postSharingGroupBlueprintsDetachSharingGroupBlueprintIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_group_blueprints/edit/:sharingGroupBlueprintId',
    postSharingGroupBlueprintsEditSharingGroupBlueprintIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sharing_group_blueprints/execute/:sharingGroupBlueprintId',
    postSharingGroupBlueprintsExecuteSharingGroupBlueprintIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sharing_group_blueprints/index',
    getSharingGroupBlueprintsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sharing_group_blueprints/view/:sharingGroupBlueprintId',
    getSharingGroupBlueprintsViewSharingGroupBlueprintIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sharing_group_blueprints/viewOrgs/:sharingGroupBlueprintId',
    getSharingGroupBlueprintsViewOrgsSharingGroupBlueprintIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
