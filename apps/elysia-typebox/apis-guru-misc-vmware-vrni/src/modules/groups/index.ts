import { Elysia, t } from 'elysia'
import {
  AllEntityTypeSchema,
  ApiErrorSchema,
  ApplicationSchema,
  ApplicationRequestSchema,
  BaseEntitySchema,
  EntityIdSchema,
  EntityTypeSchema,
  ErrorDetailSchema,
  GroupMembershipCriteriaSchema,
  IpAddressMembershipCriteriaSchema,
  PagedListResponseSchema,
  ReferenceSchema,
  SearchMembershipCriteriaSchema,
  TierSchema,
  TierListResponseSchema,
  TierRequestSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    AllEntityType: AllEntityTypeSchema,
    ApiError: ApiErrorSchema,
    Application: ApplicationSchema,
    ApplicationRequest: ApplicationRequestSchema,
    BaseEntity: BaseEntitySchema,
    EntityId: EntityIdSchema,
    EntityType: EntityTypeSchema,
    ErrorDetail: ErrorDetailSchema,
    GroupMembershipCriteria: GroupMembershipCriteriaSchema,
    IpAddressMembershipCriteria: IpAddressMembershipCriteriaSchema,
    PagedListResponse: PagedListResponseSchema,
    Reference: ReferenceSchema,
    SearchMembershipCriteria: SearchMembershipCriteriaSchema,
    Tier: TierSchema,
    TierListResponse: TierListResponseSchema,
    TierRequest: TierRequestSchema,
  })
  .get('/groups/applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.listApplicationsQuery,
    response: { 200: 'PagedListResponse', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'List applications',
      description: 'List applications',
      operationId: 'listApplications',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/groups/applications', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApplicationRequest',
    response: { 201: 'Application', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Create an application',
      description:
        'Application is a group of tiers. A tier is a group of virtual machines based on membership criteria. Tiers are bound to single\napplication. An application name is unique and should not conflict with another application name.',
      operationId: 'addApplication',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/groups/applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getApplicationParams,
    response: { 200: 'Application', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Show application details',
      description: 'Show application details',
      operationId: 'getApplication',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/groups/applications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteApplicationParams,
    response: { 204: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Delete an application',
      description:
        'Deleting an application deletes all the tiers of the application along with the application',
      operationId: 'deleteApplication',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/groups/applications/:id/tiers', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.listApplicationTiersParams,
    response: { 200: 'TierListResponse', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'List tiers of an application',
      description: 'List tiers of an application',
      operationId: 'listApplicationTiers',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/groups/applications/:id/tiers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.addTierParams,
    body: 'TierRequest',
    response: {
      201: 'Tier',
      400: 'ApiError',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Applications'],
      summary: 'Create tier in application',
      description:
        'Create a tier of an application by with specified membership criteria. The membership criteria id defined in terms of\nvirtual machines or ip addresses/subnet. Please refer to API Guide on how to construct membership criteria.',
      operationId: 'addTier',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/groups/applications/:id/tiers/:tier-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getApplicationTierParams,
    response: { 200: 'Tier', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Show tier details',
      description: 'Show tier details',
      operationId: 'getApplicationTier',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/groups/applications/:id/tiers/:tier-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteTierParams,
    response: { 204: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Delete tier',
      description: 'Delete tier of an application',
      operationId: 'deleteTier',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/groups/tiers/:tier-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getTierParams,
    headers: GroupsModel.getTierHeaders,
    response: { 200: 'Tier', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Applications'],
      summary: 'Show tier details',
      description: 'Show tier details',
      operationId: 'getTier',
      security: [{ ApiKeyAuth: [] }],
    },
  })
