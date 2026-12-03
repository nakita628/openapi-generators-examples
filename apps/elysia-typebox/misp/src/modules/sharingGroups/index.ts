import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  NotFoundApiErrorSchema,
  OrganisationSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationTypeSchema,
  ServerIdSchema,
  ServerNameSchema,
  SharingGroupSchema,
  SharingGroupDescriptionSchema,
  SharingGroupIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupListItemSchema,
  SharingGroupNameSchema,
  SharingGroupNoIdSchema,
  SharingGroupOrganisationSchema,
  SharingGroupOrganisationIdSchema,
  SharingGroupReleasabilitySchema,
  SharingGroupServerSchema,
  SharingGroupUuidIdSchema,
  SlimSharingGroupSchema,
  SlimSharingGroupNoIdSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
  UserIdSchema,
} from '../../components/schemas'
import { SharingGroupsModel } from './model'

export const sharingGroups = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    Organisation: OrganisationSchema,
    OrganisationId: OrganisationIdSchema,
    OrganisationName: OrganisationNameSchema,
    OrganisationNoId: OrganisationNoIdSchema,
    OrganisationType: OrganisationTypeSchema,
    ServerId: ServerIdSchema,
    ServerName: ServerNameSchema,
    SharingGroup: SharingGroupSchema,
    SharingGroupDescription: SharingGroupDescriptionSchema,
    SharingGroupId: SharingGroupIdSchema,
    SharingGroupIntId: SharingGroupIntIdSchema,
    SharingGroupListItem: SharingGroupListItemSchema,
    SharingGroupName: SharingGroupNameSchema,
    SharingGroupNoId: SharingGroupNoIdSchema,
    SharingGroupOrganisation: SharingGroupOrganisationSchema,
    SharingGroupOrganisationId: SharingGroupOrganisationIdSchema,
    SharingGroupReleasability: SharingGroupReleasabilitySchema,
    SharingGroupServer: SharingGroupServerSchema,
    SharingGroupUuidId: SharingGroupUuidIdSchema,
    SlimSharingGroup: SlimSharingGroupSchema,
    SlimSharingGroupNoId: SlimSharingGroupNoIdSchema,
    UUID: UUIDSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    UserId: UserIdSchema,
  })
  .post('/sharing_groups/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SharingGroupNoId',
    response: {
      200: SharingGroupsModel.addSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Add a sharing group',
      operationId: 'addSharingGroup',
    },
  })
  .post('/sharing_groups/edit/:sharingGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SharingGroupsModel.editSharingGroupParams,
    body: 'SharingGroup',
    response: {
      200: SharingGroupsModel.editSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Edit a sharing group',
      operationId: 'editSharingGroup',
    },
  })
  .delete('/sharing_groups/delete/:sharingGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupsModel.deleteSharingGroupParams,
    response: {
      200: SharingGroupsModel.deleteSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Delete a sharing group',
      operationId: 'deleteSharingGroup',
    },
  })
  .get('/sharing_groups', () => { throw new Error('Not implemented') }, {
    response: {
      200: SharingGroupsModel.getSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Get a list of sharing groups',
      operationId: 'getSharingGroup',
    },
  })
  .get('/sharing_groups/view/:sharingGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupsModel.getSharingGroupByIdParams,
    response: {
      200: SharingGroupsModel.getSharingGroupByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Get a sharing group by ID',
      operationId: 'getSharingGroupById',
    },
  })
  .post('/sharing_groups/addOrg/:sharingGroupId/:organisationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupsModel.addOrganisationToSharingGroupParams,
    response: {
      200: SharingGroupsModel.addOrganisationToSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Add an organisation to a sharing group',
      operationId: 'addOrganisationToSharingGroup',
    },
  })
  .post('/sharing_groups/removeOrg/:sharingGroupId/:organisationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupsModel.removeOrganisationFromSharingGroupParams,
    response: {
      200: SharingGroupsModel.removeOrganisationFromSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Remove an organisation from a sharing group',
      operationId: 'removeOrganisationFromSharingGroup',
    },
  })
  .post('/sharing_groups/addServer/:sharingGroupId/:serverId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupsModel.addServerToSharingGroupParams,
    response: {
      200: SharingGroupsModel.addServerToSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Add a server to a sharing group',
      operationId: 'addServerToSharingGroup',
    },
  })
  .post('/sharing_groups/removeServer/:sharingGroupServerId/:serverId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SharingGroupsModel.removeServerFromSharingGroupParams,
    response: {
      200: SharingGroupsModel.removeServerFromSharingGroupResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Sharing Groups'],
      summary: 'Remove a server from a sharing group',
      operationId: 'removeServerFromSharingGroup',
    },
  })
