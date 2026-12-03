import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  FullSharingGroupBlueprintSchema,
  OrganisationIdSchema,
  SharingGroupBlueprintAddSchema,
  SharingGroupBlueprintEditSchema,
  SharingGroupBlueprintIdSchema,
  SharingGroupIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
  TimestampSchema,
  UUIDSchema,
  UserIdSchema,
} from '../../components/schemas'
import { SharingGroupBlueprintsModel } from './model'

export const sharingGroupBlueprints = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    FullSharingGroupBlueprint: FullSharingGroupBlueprintSchema,
    OrganisationId: OrganisationIdSchema,
    SharingGroupBlueprintAdd: SharingGroupBlueprintAddSchema,
    SharingGroupBlueprintEdit: SharingGroupBlueprintEditSchema,
    SharingGroupBlueprintId: SharingGroupBlueprintIdSchema,
    SharingGroupId: SharingGroupIdSchema,
    SharingGroupIntId: SharingGroupIntIdSchema,
    SharingGroupUuidId: SharingGroupUuidIdSchema,
    Timestamp: TimestampSchema,
    UUID: UUIDSchema,
    UserId: UserIdSchema,
  })
  .post('/sharing_group_blueprints/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SharingGroupBlueprintAdd',
    response: {
      200: SharingGroupBlueprintsModel.addSharingGroupBlueprintResponse200,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: 'Add a sharing group blueprint',
      operationId: 'addSharingGroupBlueprint',
    },
  })
  .delete('/sharing_group_blueprints/delete/:sharingGroupBlueprintId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupBlueprintsModel.deleteSharingGroupBlueprintParams,
    response: {
      200: SharingGroupBlueprintsModel.deleteSharingGroupBlueprintResponse200,
      404: SharingGroupBlueprintsModel.deleteSharingGroupBlueprintResponse404,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: 'Delete a sharing group blueprint',
      operationId: 'deleteSharingGroupBlueprint',
    },
  })
  .post('/sharing_group_blueprints/detach/:sharingGroupBlueprintId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupBlueprintsModel.detachSharingGroupBlueprintParams,
    response: {
      200: SharingGroupBlueprintsModel.detachSharingGroupBlueprintResponse200,
      404: SharingGroupBlueprintsModel.detachSharingGroupBlueprintResponse404,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: 'Detach the sharing group from a sharing group blueprint',
      operationId: 'detachSharingGroupBlueprint',
    },
  })
  .post('/sharing_group_blueprints/edit/:sharingGroupBlueprintId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SharingGroupBlueprintsModel.editSharingGroupBlueprintParams,
    body: SharingGroupBlueprintsModel.editSharingGroupBlueprintBody,
    response: {
      200: SharingGroupBlueprintsModel.editSharingGroupBlueprintResponse200,
      404: SharingGroupBlueprintsModel.editSharingGroupBlueprintResponse404,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: 'Edit a sharing group blueprint',
      operationId: 'editSharingGroupBlueprint',
    },
  })
  .post('/sharing_group_blueprints/execute/:sharingGroupBlueprintId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupBlueprintsModel.executeSharingGroupBlueprintParams,
    response: {
      200: SharingGroupBlueprintsModel.executeSharingGroupBlueprintResponse200,
      404: SharingGroupBlueprintsModel.executeSharingGroupBlueprintResponse404,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: 'Execute a sharing group blueprint, regenerating the sharing group',
      operationId: 'executeSharingGroupBlueprint',
    },
  })
  .get('/sharing_group_blueprints/index', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharingGroupBlueprintsModel.viewSharingGroupBlueprintsResponse200,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: 'View the list of sharing group blueprints',
      operationId: 'viewSharingGroupBlueprints',
    },
  })
  .get('/sharing_group_blueprints/view/:sharingGroupBlueprintId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupBlueprintsModel.viewSharingGroupBlueprintParams,
    response: {
      200: SharingGroupBlueprintsModel.viewSharingGroupBlueprintResponse200,
      404: SharingGroupBlueprintsModel.viewSharingGroupBlueprintResponse404,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: 'View a sharing group blueprint',
      operationId: 'viewSharingGroupBlueprint',
    },
  })
  .get('/sharing_group_blueprints/viewOrgs/:sharingGroupBlueprintId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupBlueprintsModel.viewOrgsSharingGroupBlueprintParams,
    response: {
      200: SharingGroupBlueprintsModel.viewOrgsSharingGroupBlueprintResponse200,
      404: SharingGroupBlueprintsModel.viewOrgsSharingGroupBlueprintResponse404,
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Group Blueprints'],
      summary: "View a sharing group blueprint's organisation filter result",
      description:
        'View the list of organisations that would become part of the sharing group, on execution of the blueprint. This allows you to check the results of the currently set filters in a blueprint.',
      operationId: 'viewOrgsSharingGroupBlueprint',
    },
  })
