import { Elysia, t } from 'elysia'
import {
  BilledUsageSchema,
  ErrorConflictSchema,
  ErrorForbiddenSchema,
  ErrorInvalidCredentialsSchema,
  ErrorNotFoundSchema,
  ErrorServiceUnavailableSchema,
  FormattedApiInstanceSchema,
  FormattedApiOrgPublicSchema,
  FormattedApiOrgPublicAllowGCloudTrialSchema,
  FormattedApiOrgSettingsSchema,
  FormattedOrgMembershipSchema,
  FormattedOrgMembershipGrafanaStaffAccessSchema,
  FormattedOrgMembershipMarketplaceSubscriptionSchema,
  OrgBilledUsageHistorySchema,
  OrgMemberListResponseSchema,
  CreditsInnerSchema,
  CurrentSchema,
  Current1Schema,
  Current2Schema,
  GetInstances200ResponseSchema,
  GetOrgBilledUsage200ResponseSchema,
  ItemsInnerSchema,
  ItemsInner1Schema,
  LinksInnerSchema,
  NextSchema,
  PayloadSchema,
  PostOrgMemberRequestSchema,
  PostOrgMembersRequestSchema,
  SubscriptionsSchema,
  SubscriptionsAnyOfSchema,
  SubscriptionsAnyOf1Schema,
  SubscriptionsAnyOf2Schema,
  UpdateOrgSettingsRequestSchema,
  UsagesInnerSchema,
} from '../../components/schemas'
import { OrgsModel } from './model'

export const orgs = new Elysia()
  .model({
    BilledUsage: BilledUsageSchema,
    ErrorConflict: ErrorConflictSchema,
    ErrorForbidden: ErrorForbiddenSchema,
    ErrorInvalidCredentials: ErrorInvalidCredentialsSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ErrorServiceUnavailable: ErrorServiceUnavailableSchema,
    FormattedApiInstance: FormattedApiInstanceSchema,
    FormattedApiOrgPublic: FormattedApiOrgPublicSchema,
    FormattedApiOrgPublicAllowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    FormattedApiOrgSettings: FormattedApiOrgSettingsSchema,
    FormattedOrgMembership: FormattedOrgMembershipSchema,
    FormattedOrgMembershipGrafanaStaffAccess: FormattedOrgMembershipGrafanaStaffAccessSchema,
    FormattedOrgMembershipMarketplaceSubscription:
      FormattedOrgMembershipMarketplaceSubscriptionSchema,
    OrgBilledUsageHistory: OrgBilledUsageHistorySchema,
    OrgMemberListResponse: OrgMemberListResponseSchema,
    CreditsInner: CreditsInnerSchema,
    Current: CurrentSchema,
    Current1: Current1Schema,
    Current2: Current2Schema,
    GetInstances200Response: GetInstances200ResponseSchema,
    GetOrgBilledUsage200Response: GetOrgBilledUsage200ResponseSchema,
    ItemsInner: ItemsInnerSchema,
    ItemsInner1: ItemsInner1Schema,
    LinksInner: LinksInnerSchema,
    Next: NextSchema,
    Payload: PayloadSchema,
    PostOrgMemberRequest: PostOrgMemberRequestSchema,
    PostOrgMembersRequest: PostOrgMembersRequestSchema,
    Subscriptions: SubscriptionsSchema,
    SubscriptionsAnyOf: SubscriptionsAnyOfSchema,
    SubscriptionsAnyOf1: SubscriptionsAnyOf1Schema,
    SubscriptionsAnyOf2: SubscriptionsAnyOf2Schema,
    UpdateOrgSettingsRequest: UpdateOrgSettingsRequestSchema,
    UsagesInner: UsagesInnerSchema,
  })
  .get('/orgs/:orgSlugOrId/billed-usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgBilledUsageParams,
    query: OrgsModel.getOrgBilledUsageQuery,
    response: {
      200: 'GetOrgBilledUsage200Response',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: {
      tags: ['orgs'],
      summary: "Retrieve an org's billed usage for a specific month",
      operationId: 'getOrgBilledUsage',
    },
  })
  .get('/orgs/:orgSlugOrId/billed-usage-history', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgBilledUsageHistoryParams,
    response: {
      200: 'OrgBilledUsageHistory',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: {
      tags: ['orgs'],
      summary: "Retrieve an org's billed usage items for the last 12 months",
      operationId: 'getOrgBilledUsageHistory',
    },
  })
  .get('/orgs/:orgSlugOrId/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgInstancesParams,
    query: OrgsModel.getOrgInstancesQuery,
    response: {
      200: 'GetInstances200Response',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: {
      tags: ['orgs'],
      summary: 'Get the list of instances belonging to the org',
      operationId: 'getOrgInstances',
    },
  })
  .get('/orgs/:orgSlugOrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgParams,
    response: { 200: 'FormattedApiOrgPublic', 404: 'ErrorNotFound', 409: 'ErrorConflict' },
    detail: { tags: ['orgs'], operationId: 'getOrg' },
  })
  .get('/orgs/:orgSlugOrId/check-visibility', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.checkOrgVisibilityParams,
    response: { 200: t.Void(), 404: 'ErrorNotFound', 409: 'ErrorConflict' },
    detail: {
      tags: ['orgs'],
      description: 'Check visibility of the org',
      operationId: 'checkOrgVisibility',
    },
  })
  .get('/orgs/:orgSlugOrId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgMembersParams,
    query: OrgsModel.getOrgMembersQuery,
    response: {
      200: 'OrgMemberListResponse',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: { tags: ['orgs'], operationId: 'getOrgMembers' },
  })
  .post('/orgs/:orgSlugOrId/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.postOrgMembersParams,
    headers: OrgsModel.postOrgMembersHeaders,
    body: 'PostOrgMembersRequest',
    response: {
      200: 'FormattedOrgMembership',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['orgs'], operationId: 'postOrgMembers' },
  })
  .get('/orgs/:orgSlugOrId/members/:usernameOrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgMemberParams,
    response: {
      200: 'FormattedOrgMembership',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: { tags: ['orgs'], operationId: 'getOrgMember' },
  })
  .post('/orgs/:orgSlugOrId/members/:usernameOrId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.postOrgMemberParams,
    headers: OrgsModel.postOrgMemberHeaders,
    body: 'PostOrgMemberRequest',
    response: {
      200: 'FormattedOrgMembership',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['orgs'], operationId: 'postOrgMember' },
  })
  .delete('/orgs/:orgSlugOrId/members/:usernameOrId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.deleteOrgMemberParams,
    headers: OrgsModel.deleteOrgMemberHeaders,
    response: {
      200: t.Void(),
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['orgs'], operationId: 'deleteOrgMember' },
  })
  .get('/orgs/:orgSlugOrId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgSettingsParams,
    response: {
      200: 'FormattedApiOrgSettings',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
    },
    detail: { tags: ['orgs'], summary: 'Get org settings', operationId: 'getOrgSettings' },
  })
  .post('/orgs/:orgSlugOrId/settings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.updateOrgSettingsParams,
    headers: OrgsModel.updateOrgSettingsHeaders,
    body: 'UpdateOrgSettingsRequest',
    response: {
      200: 'FormattedApiOrgSettings',
      401: 'ErrorInvalidCredentials',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
      409: 'ErrorConflict',
      503: 'ErrorServiceUnavailable',
    },
    detail: { tags: ['orgs'], summary: 'Update org settings', operationId: 'updateOrgSettings' },
  })
