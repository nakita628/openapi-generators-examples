import { Elysia, t } from 'elysia'
import {
  GroupSchema,
  GroupCreateRequestSchema,
  GroupListResponseSchema,
  GroupResponseSchema,
  GroupUpdateRequestSchema,
  MembershipSchema,
  MembershipListResponseSchema,
  MembershipPatchRequestSchema,
  MembershipPutRequestSchema,
  MembershipResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    Group: GroupSchema,
    GroupCreateRequest: GroupCreateRequestSchema,
    GroupListResponse: GroupListResponseSchema,
    GroupResponse: GroupResponseSchema,
    GroupUpdateRequest: GroupUpdateRequestSchema,
    Membership: MembershipSchema,
    MembershipListResponse: MembershipListResponseSchema,
    MembershipPatchRequest: MembershipPatchRequestSchema,
    MembershipPutRequest: MembershipPutRequestSchema,
    MembershipResponse: MembershipResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.PortalAPIGroupControllerIndexQuery,
    response: {
      200: 'GroupListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'List Groups',
      operationId: 'PortalAPI.GroupController.index',
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupCreateRequest',
    response: {
      201: 'GroupResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create Group',
      operationId: 'PortalAPI.GroupController.create',
    },
  })
  .get('/groups/:group_id/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PortalAPIMembershipControllerIndexParams,
    query: GroupsModel.PortalAPIMembershipControllerIndexQuery,
    response: {
      200: 'MembershipListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Memberships'],
      summary: 'List Memberships',
      description:
        'Lists the Actors in a Group.\n\nThe built-in Everyone Group has no explicit memberships. For it, this lists every user and admin Actor in the account, which is who the Group grants access to. Service accounts and API clients are never members of the Everyone Group.\n',
      operationId: 'PortalAPI.MembershipController.index',
    },
  })
  .put('/groups/:group_id/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PortalAPIMembershipControllerUpdatePutParams,
    body: 'MembershipPutRequest',
    response: {
      200: 'MembershipResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Memberships'],
      summary: 'Update Memberships',
      description:
        "Replaces the Group's entire membership list with the given Actors.\n\nAny Actor not named in the request is removed from the Group. To add or\nremove individual Actors without disturbing the rest, use `PATCH`.\n\nMembers that are not changing keep their membership rows, so a replace that\nleaves the list untouched is a no-op rather than a full rewrite.\n\nRepeating an Actor in the request body is not an error; the list is\ndeduplicated. `actor_ids` in the response is sorted, not returned in\nrequest order.\n",
      operationId: 'PortalAPI.MembershipController.update_put',
    },
  })
  .patch('/groups/:group_id/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PortalAPIMembershipControllerUpdatePatchParams,
    body: 'MembershipPatchRequest',
    response: {
      200: 'MembershipResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Memberships'],
      summary: 'Update an Membership',
      description:
        "Adds and/or removes individual Actors, leaving every other member of the\nGroup untouched.\n\nBoth operations are idempotent: adding an Actor already in the Group and\nremoving one that isn't are both no-ops. `remove` is applied before `add`,\nso an Actor named in both ends up in the Group. Retrying a request that may\nalready have been applied is therefore safe.\n\nRepeating an Actor within `add` or `remove` is not an error; both lists are\ndeduplicated. `actor_ids` in the response is sorted.\n",
      operationId: 'PortalAPI.MembershipController.update_patch',
    },
  })
  .get('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PortalAPIGroupControllerShowParams,
    response: {
      200: 'GroupResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Show Group',
      operationId: 'PortalAPI.GroupController.show',
    },
  })
  .put('/groups/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PortalAPIGroupControllerUpdateParams,
    body: 'GroupUpdateRequest',
    response: {
      200: 'GroupResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Update a Group',
      operationId: 'PortalAPI.GroupController.update',
    },
  })
  .delete('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PortalAPIGroupControllerDeleteParams,
    response: {
      200: 'GroupResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Delete a Group',
      description:
        'Deletes a Group and its memberships.\n\nPolicies that grant the Group are kept, but their `group_id` becomes null and they grant no access. A Policy for a synced Group is linked again automatically if the Group reappears on a later directory sync. The built-in Everyone Group cannot be deleted.\n',
      operationId: 'PortalAPI.GroupController.delete',
    },
  })
  .patch('/groups/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PortalAPIGroupControllerUpdate2Params,
    body: 'GroupUpdateRequest',
    response: {
      200: 'GroupResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Update a Group',
      operationId: 'PortalAPI.GroupController.update (2)',
    },
  })
