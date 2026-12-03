import { Elysia, t } from 'elysia'
import {
  DeviceMembershipCriteriaSchema,
  PaginationMetadataSchema,
  PoolMemberSchema,
  PoolMemberListResponseSchema,
  PoolMemberPatchRequestSchema,
  PoolMemberPutRequestSchema,
  PoolMemberResponseSchema,
  ResourceSchema,
  ResourceCreateRequestSchema,
  ResourceFilterSchema,
  ResourceListResponseSchema,
  ResourceResponseSchema,
  ResourceUpdateRequestSchema,
} from '../../components/schemas'
import { ResourcesModel } from './model'

export const resources = new Elysia()
  .model({
    DeviceMembershipCriteria: DeviceMembershipCriteriaSchema,
    PaginationMetadata: PaginationMetadataSchema,
    PoolMember: PoolMemberSchema,
    PoolMemberListResponse: PoolMemberListResponseSchema,
    PoolMemberPatchRequest: PoolMemberPatchRequestSchema,
    PoolMemberPutRequest: PoolMemberPutRequestSchema,
    PoolMemberResponse: PoolMemberResponseSchema,
    Resource: ResourceSchema,
    ResourceCreateRequest: ResourceCreateRequestSchema,
    ResourceFilter: ResourceFilterSchema,
    ResourceListResponse: ResourceListResponseSchema,
    ResourceResponse: ResourceResponseSchema,
    ResourceUpdateRequest: ResourceUpdateRequestSchema,
  })
  .get('/resources', ({ query }) => { throw new Error('Not implemented') }, {
    query: ResourcesModel.PortalAPIResourceControllerIndexQuery,
    response: {
      200: 'ResourceListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Resources'],
      summary: 'List Resources',
      operationId: 'PortalAPI.ResourceController.index',
    },
  })
  .post('/resources', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResourceCreateRequest',
    response: {
      201: 'ResourceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Resources'],
      summary: 'Create Resource',
      operationId: 'PortalAPI.ResourceController.create',
    },
  })
  .get('/resources/:resource_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.PortalAPIResourceControllerShowParams,
    response: {
      200: 'ResourceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Resources'],
      summary: 'Show Resource',
      operationId: 'PortalAPI.ResourceController.show',
    },
  })
  .put('/resources/:resource_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.PortalAPIResourceControllerUpdateParams,
    body: 'ResourceUpdateRequest',
    response: {
      200: 'ResourceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Resources'],
      summary: 'Update Resource',
      operationId: 'PortalAPI.ResourceController.update',
    },
  })
  .delete('/resources/:resource_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.PortalAPIResourceControllerDeleteParams,
    response: {
      200: 'ResourceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Resources'],
      summary: 'Delete Resource',
      description:
        'Deletes a Resource. Deleting is not blocked when Policies still use the Resource.\n\nEvery Policy for the Resource is deleted with it, and Clients lose access to the Resource right away. Use `GET /policies?resource_id=...` first to see which Policies will be deleted. The Internet Resource cannot be deleted.\n',
      operationId: 'PortalAPI.ResourceController.delete',
    },
  })
  .patch('/resources/:resource_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.PortalAPIResourceControllerUpdate2Params,
    body: 'ResourceUpdateRequest',
    response: {
      200: 'ResourceResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Resources'],
      summary: 'Update Resource',
      operationId: 'PortalAPI.ResourceController.update (2)',
    },
  })
  .get('/resources/:resource_id/pool_members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.PortalAPIPoolMemberControllerIndexParams,
    query: ResourcesModel.PortalAPIPoolMemberControllerIndexQuery,
    response: {
      200: 'PoolMemberListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Pool Members'],
      summary: 'List Pool Members',
      description:
        'Deprecated. Read `device_membership_criteria` on the Resource instead, which\nalso describes the pools that pick their members by a rule.\n\nLists the Clients a `device_pool` Resource names as its members.\n\nReturns 400 for any other Resource type, and for a device pool whose members are\npicked by a rule rather than named.\n',
      operationId: 'PortalAPI.PoolMemberController.index',
    },
  })
  .put('/resources/:resource_id/pool_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.PortalAPIPoolMemberControllerUpdatePutParams,
    body: 'PoolMemberPutRequest',
    response: {
      200: 'PoolMemberResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Pool Members'],
      summary: 'Replace Pool Members',
      description:
        "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nReplaces the Resource's entire membership list with the given Clients.\n\nAny Client not named in the request is removed from the pool. To add or\nremove individual Clients without disturbing the rest, use `PATCH`.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
      operationId: 'PortalAPI.PoolMemberController.update_put',
    },
  })
  .patch('/resources/:resource_id/pool_members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ResourcesModel.PortalAPIPoolMemberControllerUpdatePatchParams,
    body: 'PoolMemberPatchRequest',
    response: {
      200: 'PoolMemberResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Pool Members'],
      summary: 'Add or Remove Pool Members',
      description:
        "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nAdds and/or removes individual Clients, leaving every other member of the\npool untouched.\n\nBoth operations are idempotent: adding a Client already in the pool and\nremoving one that isn't are both no-ops. `remove` is applied before `add`,\nso a Client named in both ends up in the pool.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
      operationId: 'PortalAPI.PoolMemberController.update_patch',
    },
  })
