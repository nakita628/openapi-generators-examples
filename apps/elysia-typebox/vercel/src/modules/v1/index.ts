import { Elysia, t } from 'elysia'
import {
  ACLActionSchema,
  AdditionalContactInfoRequiredSchema,
  AiGatewayEvaluationFallbackConditionSchema,
  AiGatewayProviderOptionBagSchema,
  AiGatewayRouterListSchema,
  AiGatewayRouterSelectorOptionBagSchema,
  AiGatewayVirtualModelConfigSchema,
  BadRequestSchema,
  BoughtTooRecentlySchema,
  ConnectConnectorSchema,
  ConnectConnectorCreateDataSchema,
  ConnectConnectorCreateResultSchema,
  ConnectCreateConnectorRequestSchema,
  ConnectErrorSchema,
  ConnectProjectConnectionSchema,
  ConnectReplaceTriggerDestinationsRequestSchema,
  ConnectTriggerConfigurationSchema,
  ConnectTriggerDestinationSchema,
  ConnectTriggerDestinationInputSchema,
  ConnectUpsertProjectConnectionRequestSchema,
  ContactPendingVerificationSchema,
  ContactVerifiedSchema,
  CountryCodeSchema,
  DNSSECEnabledSchema,
  DateFromStringSchema,
  DomainAlreadyOwnedSchema,
  DomainAlreadyRenewingSchema,
  DomainCannotBeTransferedOutUntilSchema,
  DomainNameSchema,
  DomainNotAvailableSchema,
  DomainNotFoundSchema,
  DomainNotRegisteredSchema,
  DomainNotRenewableSchema,
  DomainTooShortSchema,
  DriveSchema,
  DuplicateDomainsSchema,
  E164PhoneNumberSchema,
  EmailAddressSchema,
  EmojiTldNotSupportedSchema,
  ExpectedPriceMismatchSchema,
  FlagSchema,
  FlagsSdkKeyWithSecretsSchema,
  ForbiddenSchema,
  GlobalConfigItemSchema,
  GlobalConfigItemValueSchema,
  GlobalConfigTokenSchema,
  GlobalConfigTokenMetadataSchema,
  HttpApiDecodeErrorSchema,
  InternalServerErrorSchema,
  InvalidAdditionalContactInfoSchema,
  IssueSchema,
  LanguageCodeRequiredSchema,
  ListEventTypeSchema,
  ListEventTypesResponseSchema,
  NameserverSchema,
  NetworkSchema,
  NonEmptyTrimmedStringSchema,
  NotAuthorizedForScopeSchema,
  NotFoundSchema,
  OrderIdSchema,
  OrderTooExpensiveSchema,
  OrganizationSchema,
  OrganizationDirectorySyncGroupSchema,
  OrganizationTeamSchema,
  OrganizationTeamListItemSchema,
  PaginationSchema,
  PrivateLinkEndpointSchema,
  PropertyKeySchema,
  SegmentSchema,
  TldNameSchema,
  TldNotSupportedSchema,
  TooManyDomainsSchema,
  TooManyRequestsSchema,
  UnauthorizedSchema,
  VcrImageDetailSchema,
  VcrImageLayerSchema,
  VcrImageListSchema,
  VcrImageListItemSchema,
  VcrRepositorySchema,
  VcrRepositoryListSchema,
  VcrRepositoryPermissionSchema,
  VcrRepositoryPermissionListSchema,
  VcrTagSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ACLAction: ACLActionSchema,
    AdditionalContactInfoRequired: AdditionalContactInfoRequiredSchema,
    AiGatewayEvaluationFallbackCondition: AiGatewayEvaluationFallbackConditionSchema,
    AiGatewayProviderOptionBag: AiGatewayProviderOptionBagSchema,
    AiGatewayRouterList: AiGatewayRouterListSchema,
    AiGatewayRouterSelectorOptionBag: AiGatewayRouterSelectorOptionBagSchema,
    AiGatewayVirtualModelConfig: AiGatewayVirtualModelConfigSchema,
    BadRequest: BadRequestSchema,
    BoughtTooRecently: BoughtTooRecentlySchema,
    ConnectConnector: ConnectConnectorSchema,
    ConnectConnectorCreateData: ConnectConnectorCreateDataSchema,
    ConnectConnectorCreateResult: ConnectConnectorCreateResultSchema,
    ConnectCreateConnectorRequest: ConnectCreateConnectorRequestSchema,
    ConnectError: ConnectErrorSchema,
    ConnectProjectConnection: ConnectProjectConnectionSchema,
    ConnectReplaceTriggerDestinationsRequest: ConnectReplaceTriggerDestinationsRequestSchema,
    ConnectTriggerConfiguration: ConnectTriggerConfigurationSchema,
    ConnectTriggerDestination: ConnectTriggerDestinationSchema,
    ConnectTriggerDestinationInput: ConnectTriggerDestinationInputSchema,
    ConnectUpsertProjectConnectionRequest: ConnectUpsertProjectConnectionRequestSchema,
    ContactPendingVerification: ContactPendingVerificationSchema,
    ContactVerified: ContactVerifiedSchema,
    CountryCode: CountryCodeSchema,
    DNSSECEnabled: DNSSECEnabledSchema,
    DateFromString: DateFromStringSchema,
    DomainAlreadyOwned: DomainAlreadyOwnedSchema,
    DomainAlreadyRenewing: DomainAlreadyRenewingSchema,
    DomainCannotBeTransferedOutUntil: DomainCannotBeTransferedOutUntilSchema,
    DomainName: DomainNameSchema,
    DomainNotAvailable: DomainNotAvailableSchema,
    DomainNotFound: DomainNotFoundSchema,
    DomainNotRegistered: DomainNotRegisteredSchema,
    DomainNotRenewable: DomainNotRenewableSchema,
    DomainTooShort: DomainTooShortSchema,
    Drive: DriveSchema,
    DuplicateDomains: DuplicateDomainsSchema,
    E164PhoneNumber: E164PhoneNumberSchema,
    EmailAddress: EmailAddressSchema,
    EmojiTldNotSupported: EmojiTldNotSupportedSchema,
    ExpectedPriceMismatch: ExpectedPriceMismatchSchema,
    Flag: FlagSchema,
    FlagsSdkKeyWithSecrets: FlagsSdkKeyWithSecretsSchema,
    Forbidden: ForbiddenSchema,
    GlobalConfigItem: GlobalConfigItemSchema,
    GlobalConfigItemValue: GlobalConfigItemValueSchema,
    GlobalConfigToken: GlobalConfigTokenSchema,
    GlobalConfigTokenMetadata: GlobalConfigTokenMetadataSchema,
    HttpApiDecodeError: HttpApiDecodeErrorSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidAdditionalContactInfo: InvalidAdditionalContactInfoSchema,
    Issue: IssueSchema,
    LanguageCodeRequired: LanguageCodeRequiredSchema,
    ListEventType: ListEventTypeSchema,
    ListEventTypesResponse: ListEventTypesResponseSchema,
    Nameserver: NameserverSchema,
    Network: NetworkSchema,
    NonEmptyTrimmedString: NonEmptyTrimmedStringSchema,
    NotAuthorizedForScope: NotAuthorizedForScopeSchema,
    NotFound: NotFoundSchema,
    OrderId: OrderIdSchema,
    OrderTooExpensive: OrderTooExpensiveSchema,
    Organization: OrganizationSchema,
    OrganizationDirectorySyncGroup: OrganizationDirectorySyncGroupSchema,
    OrganizationTeam: OrganizationTeamSchema,
    OrganizationTeamListItem: OrganizationTeamListItemSchema,
    Pagination: PaginationSchema,
    PrivateLinkEndpoint: PrivateLinkEndpointSchema,
    PropertyKey: PropertyKeySchema,
    Segment: SegmentSchema,
    TldName: TldNameSchema,
    TldNotSupported: TldNotSupportedSchema,
    TooManyDomains: TooManyDomainsSchema,
    TooManyRequests: TooManyRequestsSchema,
    Unauthorized: UnauthorizedSchema,
    VcrImageDetail: VcrImageDetailSchema,
    VcrImageLayer: VcrImageLayerSchema,
    VcrImageList: VcrImageListSchema,
    VcrImageListItem: VcrImageListItemSchema,
    VcrRepository: VcrRepositorySchema,
    VcrRepositoryList: VcrRepositoryListSchema,
    VcrRepositoryPermission: VcrRepositoryPermissionSchema,
    VcrRepositoryPermissionList: VcrRepositoryPermissionListSchema,
    VcrTag: VcrTagSchema,
  })
  .get('/v1/access-groups/:accessGroupIdOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.readAccessGroupParams,
    query: V1Model.readAccessGroupQuery,
    response: {
      200: V1Model.readAccessGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'Reads an access group',
      description: 'Allows to read an access group',
      operationId: 'readAccessGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/access-groups/:accessGroupIdOrName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateAccessGroupParams,
    query: V1Model.updateAccessGroupQuery,
    body: V1Model.updateAccessGroupBody,
    response: {
      200: V1Model.updateAccessGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'Update an access group',
      description: 'Allows to update an access group metadata',
      operationId: 'updateAccessGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/access-groups/:accessGroupIdOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAccessGroupParams,
    query: V1Model.deleteAccessGroupQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'Deletes an access group',
      description: 'Allows to delete an access group',
      operationId: 'deleteAccessGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/access-groups/:accessGroupIdOrName/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listAccessGroupMembersParams,
    query: V1Model.listAccessGroupMembersQuery,
    response: {
      200: V1Model.listAccessGroupMembersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'List members of an access group',
      description: 'List members of an access group',
      operationId: 'listAccessGroupMembers',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/access-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAccessGroupsQuery,
    response: {
      200: V1Model.listAccessGroupsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'List access groups for a team, project or member',
      description: 'List access groups',
      operationId: 'listAccessGroups',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/access-groups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createAccessGroupQuery,
    body: V1Model.createAccessGroupBody,
    response: {
      200: V1Model.createAccessGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'Creates an access group',
      description: 'Allows to create an access group',
      operationId: 'createAccessGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/access-groups/:accessGroupIdOrName/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listAccessGroupProjectsParams,
    query: V1Model.listAccessGroupProjectsQuery,
    response: {
      200: V1Model.listAccessGroupProjectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'List projects of an access group',
      description: 'List projects of an access group',
      operationId: 'listAccessGroupProjects',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/access-groups/:accessGroupIdOrName/projects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createAccessGroupProjectParams,
    query: V1Model.createAccessGroupProjectQuery,
    body: V1Model.createAccessGroupProjectBody,
    response: {
      200: V1Model.createAccessGroupProjectResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'Create an access group project',
      description: 'Allows creation of an access group project',
      operationId: 'createAccessGroupProject',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/access-groups/:accessGroupIdOrName/projects/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.readAccessGroupProjectParams,
    query: V1Model.readAccessGroupProjectQuery,
    response: {
      200: V1Model.readAccessGroupProjectResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'Reads an access group project',
      description: 'Allows reading an access group project',
      operationId: 'readAccessGroupProject',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/access-groups/:accessGroupIdOrName/projects/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteAccessGroupProjectParams,
    query: V1Model.deleteAccessGroupProjectQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['access-groups'],
      summary: 'Delete an access group project',
      description: 'Allows deletion of an access group project',
      operationId: 'deleteAccessGroupProject',
      security: [{ bearerToken: [] }],
    },
  })
  .patch(
    '/v1/access-groups/:accessGroupIdOrName/projects/:projectId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateAccessGroupProjectParams,
      query: V1Model.updateAccessGroupProjectQuery,
      body: V1Model.updateAccessGroupProjectBody,
      response: {
        200: V1Model.updateAccessGroupProjectResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['access-groups'],
        summary: 'Update an access group project',
        description: 'Allows update of an access group project',
        operationId: 'updateAccessGroupProject',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/ai-gateway/routers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listAiGatewayRoutersQuery,
    response: {
      200: 'AiGatewayRouterList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ai-gateway'],
      summary: 'List AI Gateway routers',
      description: "List the authenticated team's active and archived custom routers.",
      operationId: 'listAiGatewayRouters',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/billing/charges', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listBillingChargesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['billing'],
      summary: 'List FOCUS billing charges',
      description:
        'Returns the billing charge data in FOCUS v1.3 JSONL format for a specified Vercel team, within a date range specified by `from` and `to` query parameters. Supports 1-day granularity with a maximum date range of 1 year. Each charge covers one day starting at midnight in America/Los_Angeles, so `ChargePeriodStart` is 08:00 UTC in winter and 07:00 UTC in summer. The response is streamed as newline-delimited JSON (JSONL) and can be optionally compressed with gzip if the `Accept-Encoding: gzip` header is provided. `SkuId` is the stable product ID. For unmapped items, it is derived from the item identifier. Days with no cost and no usage for a product are omitted. `ServiceCategory` is the closest FOCUS service category, and `x_ServiceCategory` is the Vercel product category. `BillingAccountId` and `BillingAccountName` are the account that is invoiced: the organization for a team in an organization with Enterprise teams, otherwise the team. `SubAccountId` and `SubAccountName` are the team. With `orgId` instead of a team, returns a row per team and product in an organization with Enterprise teams, plus Organization (unallocated) rows for spend no single team used; this requires the OrgAdmin or OrgViewer role. A team in such an organization, including the one that holds its subscription, gets only its own rows. Those rows are not split by region or project, and `x_CostAttribution` marks how cost was split between teams. This is only available for Owner, Member, Developer, Security, Billing, and Enterprise Viewer roles for the supplied team. Requests are rate limited per team; the `X-RateLimit-Limit`, `X-RateLimit-Remaining`, and `X-RateLimit-Reset` response headers report the current limit. Returns a 503 with a `Retry-After` header, in seconds, when billing data is temporarily unavailable. The error code is `billing_data_rate_limited` when the billing provider is rate limiting requests and `billing_data_unavailable` when it is unreachable or failing. Retry after the given delay.',
      operationId: 'listBillingCharges',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/billing/buy', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.buyCreditsQuery,
    body: V1Model.buyCreditsBody,
    response: {
      200: V1Model.buyCreditsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['billing'],
      summary: 'Purchase credits',
      description:
        "Purchases credits for a Vercel team using the default payment method on file. The purchase is charged immediately via Stripe invoice. Supported credit types are `v0`, `gateway`, and `agent`. The `amount` field specifies the number of credits to purchase and must be a positive integer. An optional `source` query parameter can be provided to identify the caller. Defaults to `api` if not specified. This is only available for Owner, Member, Developer, Security, and Billing roles for the supplied team. Pro subscription purchases additionally require permission to update the team's plan, and AI Gateway credit purchases require permission to create AI Gateway credits.",
      operationId: 'buyCredits',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/bulk-redirects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getRedirectsQuery,
    response: {
      200: V1Model.getRedirectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['bulk-redirects'],
      summary: 'Gets project-level redirects.',
      description: "Get the version history for a project's bulk redirects",
      operationId: 'getRedirects',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v1/bulk-redirects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.stageRedirectsQuery,
    body: V1Model.stageRedirectsBody,
    response: {
      200: V1Model.stageRedirectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['bulk-redirects'],
      summary: 'Stages new redirects for a project.',
      description: 'Stages new redirects for a project and returns the new version.',
      operationId: 'stageRedirects',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/bulk-redirects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.deleteRedirectsQuery,
    body: V1Model.deleteRedirectsBody,
    response: {
      200: V1Model.deleteRedirectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['bulk-redirects'],
      summary: 'Delete project-level redirects.',
      description:
        "Deletes the provided redirects from the latest version of the projects' bulk redirects. Stages a new change with the new redirects and returns the alias for the new version in the response.",
      operationId: 'deleteRedirects',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/bulk-redirects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.editRedirectQuery,
    body: V1Model.editRedirectBody,
    response: {
      200: V1Model.editRedirectResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['bulk-redirects'],
      summary: 'Edit a project-level redirect.',
      description:
        'Edits a single redirect identified by its source path. Stages a new change with the modified redirect and returns the alias for the new version in the response.',
      operationId: 'editRedirect',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/bulk-redirects/restore', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.restoreRedirectsQuery,
    body: V1Model.restoreRedirectsBody,
    response: {
      200: V1Model.restoreRedirectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['bulk-redirects'],
      summary: 'Restore staged project-level redirects to their production version.',
      description:
        'Restores the provided redirects in the staging version to the value in the production version. If no production version exists, removes the redirects from staging.',
      operationId: 'restoreRedirects',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/bulk-redirects/versions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getVersionsQuery,
    response: {
      200: V1Model.getVersionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['bulk-redirects'],
      summary: "Get the version history for a project's redirects.",
      description: "Get the version history for a project's bulk redirects",
      operationId: 'getVersions',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/bulk-redirects/versions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.updateVersionQuery,
    body: V1Model.updateVersionBody,
    response: {
      200: V1Model.updateVersionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['bulk-redirects'],
      summary: 'Promote a staging version to production or restore a previous production version.',
      description:
        'Update a version by promoting staging to production or restoring a previous production version',
      operationId: 'updateVersion',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/deployments/:deploymentId/checks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAllChecksParams,
    query: V1Model.getAllChecksQuery,
    response: {
      200: V1Model.getAllChecksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['checks'],
      summary: 'Retrieve a list of all checks',
      description: 'List all of the checks created for a deployment.',
      operationId: 'getAllChecks',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/deployments/:deploymentId/checks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createCheckParams,
    query: V1Model.createCheckQuery,
    body: V1Model.createCheckBody,
    response: {
      200: V1Model.createCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['checks'],
      summary: 'Creates a new Check',
      description:
        'Creates a new check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
      operationId: 'createCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/deployments/:deploymentId/checks/:checkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getCheckParams,
    query: V1Model.getCheckQuery,
    response: {
      200: V1Model.getCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['checks'],
      summary: 'Get a single check',
      description: 'Return a detailed response for a single check.',
      operationId: 'getCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/deployments/:deploymentId/checks/:checkId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateCheckParams,
    query: V1Model.updateCheckQuery,
    body: V1Model.updateCheckBody,
    response: {
      200: V1Model.updateCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['checks'],
      summary: 'Update a check',
      description:
        'Update an existing check. This endpoint must be called with an OAuth2 or it will produce a 400 error.',
      operationId: 'updateCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/deployments/:deploymentId/checks/:checkId/rerequest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.rerequestCheckParams,
    query: V1Model.rerequestCheckQuery,
    response: {
      200: V1Model.rerequestCheckResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['checks'],
      summary: 'Rerequest a check',
      description: 'Rerequest a selected check that has failed.',
      operationId: 'rerequestCheck',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/connect/networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listNetworksQuery,
    response: {
      200: V1Model.listNetworksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'List Secure Compute networks',
      description: 'Allows to list Secure Compute networks.',
      operationId: 'listNetworks',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/connect/networks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createNetworkQuery,
    body: V1Model.createNetworkBody,
    response: {
      201: 'Network',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Create a Secure Compute network',
      description: 'Allows to create a Secure Compute network.',
      operationId: 'createNetwork',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/connect/networks/:networkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.readNetworkParams,
    query: V1Model.readNetworkQuery,
    response: {
      200: 'Network',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Read a Secure Compute network',
      description: 'Allows to read a Secure Compute network.',
      operationId: 'readNetwork',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/connect/networks/:networkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteNetworkParams,
    query: V1Model.deleteNetworkQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Delete a Secure Compute network',
      description: 'Allows to delete a Secure Compute network.',
      operationId: 'deleteNetwork',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/connect/networks/:networkId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateNetworkParams,
    query: V1Model.updateNetworkQuery,
    body: V1Model.updateNetworkBody,
    response: {
      200: 'Network',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Update a Secure Compute network',
      description: 'Allows to update a Secure Compute network.',
      operationId: 'updateNetwork',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/networking/privatelink/endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listPrivateLinkEndpointsQuery,
    response: {
      200: V1Model.listPrivateLinkEndpointsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'List PrivateLink endpoints',
      description: 'Lists all PrivateLink endpoints for a project.',
      operationId: 'listPrivateLinkEndpoints',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/networking/privatelink/endpoints', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createPrivateLinkEndpointQuery,
    body: V1Model.createPrivateLinkEndpointBody,
    response: {
      201: 'PrivateLinkEndpoint',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Create a PrivateLink endpoint',
      description:
        'Creates a PrivateLink endpoint for a project. Changes to endpoints of the same project are serialized. If another change holds them for too long, the request fails with `503 service_unavailable` and can be retried. If the change may have completed but the outcome is unknown, it fails with `409 uncertain_outcome`; read the endpoint before retrying.',
      operationId: 'createPrivateLinkEndpoint',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/networking/privatelink/endpoints/:endpointId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.readPrivateLinkEndpointParams,
    query: V1Model.readPrivateLinkEndpointQuery,
    response: {
      200: 'PrivateLinkEndpoint',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Read a PrivateLink endpoint',
      description: 'Reads a single PrivateLink endpoint.',
      operationId: 'readPrivateLinkEndpoint',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/networking/privatelink/endpoints/:endpointId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePrivateLinkEndpointParams,
    query: V1Model.deletePrivateLinkEndpointQuery,
    response: {
      204: V1Model.deletePrivateLinkEndpointResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Delete a PrivateLink endpoint',
      description:
        'Deletes a PrivateLink endpoint. The endpoint is removed asynchronously. Repeating the request for an endpoint that is already being deleted retries its cleanup and also returns `204`. Changes to endpoints of the same project are serialized. If another change holds them for too long, the request fails with `503 service_unavailable` and can be retried. If the change may have completed but the outcome is unknown, it fails with `409 uncertain_outcome`; read the endpoint before retrying.',
      operationId: 'deletePrivateLinkEndpoint',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/networking/privatelink/endpoints/:endpointId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updatePrivateLinkEndpointParams,
    query: V1Model.updatePrivateLinkEndpointQuery,
    body: V1Model.updatePrivateLinkEndpointBody,
    response: {
      200: 'PrivateLinkEndpoint',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['networking'],
      summary: 'Update a PrivateLink endpoint',
      description:
        'Updates a PrivateLink endpoint (name, privateDns). Changes to endpoints of the same project are serialized. If another change holds them for too long, the request fails with `503 service_unavailable` and can be retried. If the change may have completed but the outcome is unknown, it fails with `409 uncertain_outcome`; read the endpoint before retrying.',
      operationId: 'updatePrivateLinkEndpoint',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/connect/connectors/:connector', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConnectorParams,
    query: V1Model.getConnectorQuery,
    response: {
      200: 'ConnectConnector',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      422: 'ConnectError',
      500: 'ConnectError',
      501: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Get a connector',
      description:
        "Get the connector by ID. Accepts a dashboard/team requester or a deployment's project OIDC token; project requesters may only read connectors linked to their project and environment.",
      operationId: 'getConnector',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/connect/connectors/:connector', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConnectorParams,
    query: V1Model.deleteConnectorQuery,
    response: {
      204: t.Void(),
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      422: 'ConnectError',
      500: 'ConnectError',
      501: t.Void(),
      502: 'ConnectError',
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Delete a connector',
      description: 'Delete a connector, its project connections, and its installation records.',
      operationId: 'deleteConnector',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/connect/connectors', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createConnectorQuery,
    body: 'ConnectCreateConnectorRequest',
    response: {
      201: 'ConnectConnectorCreateResult',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      422: 'ConnectError',
      500: 'ConnectError',
      501: t.Void(),
      502: 'ConnectError',
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Create a connector',
      description:
        'Create a connector and optionally link it to a project. Use `type` with complete provider data, or use `service` with `connectionMethod` so Connect can supply the type, endpoints, templates, and defaults.',
      operationId: 'createConnector',
      security: [{ bearerToken: [] }],
    },
  })
  .patch(
    '/v1/connect/connectors/:connector/trigger-destinations',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.replaceConnectorTriggerDestinationsParams,
      query: V1Model.replaceConnectorTriggerDestinationsQuery,
      body: 'ConnectReplaceTriggerDestinationsRequest',
      response: {
        200: 'ConnectConnector',
        400: 'ConnectError',
        401: 'ConnectError',
        403: 'ConnectError',
        404: 'ConnectError',
        409: 'ConnectError',
        410: 'ConnectError',
        422: 'ConnectError',
        500: 'ConnectError',
        501: t.Void(),
        503: t.Void(),
        504: t.Void(),
      },
      detail: {
        tags: ['connect'],
        summary: 'Update connector trigger destinations',
        description:
          'Replace the full set of destinations that receive trigger requests for a connector.',
        operationId: 'replaceConnectorTriggerDestinations',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/connect/connectors/:connector/managed/eject', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ejectManagedConnectorParams,
    query: V1Model.ejectManagedConnectorQuery,
    response: {
      200: 'ConnectConnector',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      500: t.Void(),
      501: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Eject a managed connector',
      description: 'Disconnect a managed connector from its provider-side manager.',
      operationId: 'ejectManagedConnector',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/connect/connectors/:connector/projects/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConnectorProjectConnectionParams,
    query: V1Model.getConnectorProjectConnectionQuery,
    response: {
      200: 'ConnectProjectConnection',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      500: 'ConnectError',
    },
    detail: {
      tags: ['connect'],
      summary: 'Get a connector project connection',
      description: 'Get the configuration that connects a connector to a project.',
      operationId: 'getConnectorProjectConnection',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/connect/connectors/:connector/projects/:projectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.upsertConnectorProjectConnectionParams,
    query: V1Model.upsertConnectorProjectConnectionQuery,
    body: 'ConnectUpsertProjectConnectionRequest',
    response: {
      200: 'ConnectProjectConnection',
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      422: 'ConnectError',
      500: 'ConnectError',
      501: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Create or update a connector project connection',
      description:
        'Connect a connector to a project, or replace the environments on an existing project connection.',
      operationId: 'upsertConnectorProjectConnection',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/connect/connectors/:connector/projects/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConnectorProjectConnectionParams,
    query: V1Model.deleteConnectorProjectConnectionQuery,
    response: {
      204: t.Void(),
      400: 'ConnectError',
      401: 'ConnectError',
      403: 'ConnectError',
      404: 'ConnectError',
      409: 'ConnectError',
      410: 'ConnectError',
      422: 'ConnectError',
      500: 'ConnectError',
      501: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Disconnect a connector from a project',
      description: 'Disconnect a connector from a project.',
      operationId: 'deleteConnectorProjectConnection',
      security: [{ bearerToken: [] }],
    },
  })
  .delete(
    '/v1/connect/connectors/:connector/projects/:projectId/environments/:environment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.disconnectConnectorProjectEnvironmentParams,
      query: V1Model.disconnectConnectorProjectEnvironmentQuery,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        422: t.Void(),
        500: t.Void(),
        501: t.Void(),
        504: t.Void(),
      },
      detail: {
        tags: ['connect'],
        summary: 'Disconnect a connector from a project environment',
        description:
          "Remove a connector's access and event destinations for one project environment. Other environments, the connector, and its provider installations are preserved. Preview disconnect removes destinations for every preview branch in the project. Disconnecting the last environment also releases the project-local UID. Safe to retry.",
        operationId: 'disconnectConnectorProjectEnvironment',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/connect/token/:connector', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConnectorTokenParams,
    query: V1Model.getConnectorTokenQuery,
    body: V1Model.getConnectorTokenBody,
    response: {
      200: V1Model.getConnectorTokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Get a Connect token',
      description:
        'Get an access token for a connector identified by the path parameter and scoped to the requester.',
      operationId: 'getConnectorToken',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/connect/authorize/:connector', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createConnectorAuthorizationRequestParams,
    query: V1Model.createConnectorAuthorizationRequestQuery,
    body: V1Model.createConnectorAuthorizationRequestBody,
    response: {
      200: V1Model.createConnectorAuthorizationRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['connect'],
      summary: 'Create a Connect authorization request',
      description:
        'Create an authorization request for a connector and return the URL and verifier details needed to complete the flow.',
      operationId: 'createConnectorAuthorizationRequest',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/daemons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectBoxesParams,
    query: V1Model.getProjectBoxesQuery,
    response: {
      200: V1Model.getProjectBoxesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['daemons'],
      summary: 'Get project daemons',
      description: 'List the daemons of a project.',
      operationId: 'getProjectBoxes',
      security: [{ bearerToken: [] }],
    },
  })
  .put(
    '/v1/projects/:projectIdOrName/daemons/:daemonName/instances',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putProjectDaemonInstancesParams,
      query: V1Model.putProjectDaemonInstancesQuery,
      body: V1Model.putProjectDaemonInstancesBody,
      response: {
        200: V1Model.putProjectDaemonInstancesResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['daemons'],
        summary: "Override a project daemon's instance counts",
        description:
          'Override the instance counts of a daemon in the given regions, without changing its configuration or the overrides of other regions.',
        operationId: 'putProjectDaemonInstances',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post(
    '/v1/projects/:projectIdOrName/daemons/:daemonName/instances/:instanceId/restart',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.restartProjectDaemonInstanceParams,
      query: V1Model.restartProjectDaemonInstanceQuery,
      response: {
        202: V1Model.restartProjectDaemonInstanceResponse202,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['daemons'],
        summary: 'Force restart a project daemon instance',
        description:
          'Force restart a running daemon instance in production, or in a custom environment when `customEnvironmentId` is given. The new container starts asynchronously after the restart is accepted.',
        operationId: 'restartProjectDaemonInstance',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch(
    '/v1/deployments/:deploymentId/integrations/:integrationConfigurationId/resources/:resourceId/actions/:action',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateIntegrationDeploymentActionParams,
      body: V1Model.updateIntegrationDeploymentActionBody,
      response: {
        202: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['deployments', 'integrations'],
        summary: 'Update deployment integration action',
        description:
          'Updates the deployment integration action for the specified integration installation',
        operationId: 'update-integration-deployment-action',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch('/v1/domains/records/:recordId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRecordParams,
    query: V1Model.updateRecordQuery,
    body: V1Model.updateRecordBody,
    response: {
      200: V1Model.updateRecordResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['dns'],
      summary: 'Update an existing DNS record',
      description: 'Updates an existing DNS record for a domain name.',
      operationId: 'updateRecord',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/registrar/domains/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchDomainsQuery,
    body: V1Model.searchDomainsBody,
    response: {
      200: V1Model.searchDomainsResponse200,
      400: 'HttpApiDecodeError',
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get Domain Availability and Pricing',
      description:
        'Start domain research here. Get registration availability and pricing for 1–200 exact domain names. Returns results in input order, with registration and renewal prices in USD for available domains. No authentication required.',
      operationId: 'searchDomains',
    },
  })
  .get('/v1/registrar/tlds/supported', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getSupportedTldsQuery,
    response: {
      200: V1Model.getSupportedTldsResponse200,
      400: 'HttpApiDecodeError',
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get supported TLDs',
      description: 'Get a list of TLDs supported by Vercel',
      operationId: 'getSupportedTlds',
    },
  })
  .get('/v1/registrar/tlds/:tld', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTldParams,
    query: V1Model.getTldQuery,
    response: {
      200: V1Model.getTldResponse200,
      400: V1Model.getTldResponse400,
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get TLD',
      description: 'Get the metadata for a specific TLD.',
      operationId: 'getTld',
    },
  })
  .get('/v1/registrar/tlds/:tld/price', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTldPriceParams,
    query: V1Model.getTldPriceQuery,
    response: {
      200: V1Model.getTldPriceResponse200,
      400: V1Model.getTldPriceResponse400,
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get TLD price data',
      description:
        'Get price data for a specific TLD. This only reflects base prices for the given TLD. Premium domains may have different prices. Use the [Get price data for a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/get-price-data-for-a-domain) endpoint to get the price data for a specific domain.',
      operationId: 'getTldPrice',
    },
  })
  .get('/v1/registrar/domains/:domain/availability', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDomainAvailabilityParams,
    query: V1Model.getDomainAvailabilityQuery,
    response: {
      200: V1Model.getDomainAvailabilityResponse200,
      400: 'HttpApiDecodeError',
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      404: 'NotFound',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get availability for a domain',
      description:
        'Get availability for a specific domain. If the domain is available, it can be purchased using the [Buy a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-a-domain) endpoint or the [Buy multiple domains](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-multiple-domains) endpoint.',
      operationId: 'getDomainAvailability',
    },
  })
  .get('/v1/registrar/domains/:domain/price', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDomainPriceParams,
    query: V1Model.getDomainPriceQuery,
    response: {
      200: V1Model.getDomainPriceResponse200,
      400: V1Model.getDomainPriceResponse400,
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get price data for a domain',
      description: 'Get price data for a specific domain',
      operationId: 'getDomainPrice',
    },
  })
  .post('/v1/registrar/domains/price', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBulkPriceQuery,
    body: V1Model.getBulkPriceBody,
    response: {
      200: V1Model.getBulkPriceResponse200,
      400: V1Model.getBulkPriceResponse400,
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get price data for multiple domains',
      description: 'Get price data for multiple domains in a single request.',
      operationId: 'getBulkPrice',
    },
  })
  .post('/v1/registrar/domains/availability', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBulkAvailabilityQuery,
    body: V1Model.getBulkAvailabilityBody,
    response: {
      200: V1Model.getBulkAvailabilityResponse200,
      400: 'HttpApiDecodeError',
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get availability for multiple domains',
      description:
        'Get availability for multiple domains. If the domains are available, they can be purchased using the [Buy a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-a-domain) endpoint or the [Buy multiple domains](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/buy-multiple-domains) endpoint.',
      operationId: 'getBulkAvailability',
    },
  })
  .get('/v1/registrar/domains/:domain/contact-info/schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getContactInfoSchemaParams,
    query: V1Model.getContactInfoSchemaQuery,
    response: {
      200: V1Model.getContactInfoSchemaResponse200,
      400: V1Model.getContactInfoSchemaResponse400,
      401: 'Unauthorized',
      403: 'NotAuthorizedForScope',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get contact info schema',
      description:
        'Some TLDs require additional contact information. Use this endpoint to get the schema for the tld-specific contact information for a domain.',
      operationId: 'getContactInfoSchema',
    },
  })
  .get('/v1/registrar/domains/:domain/auth-code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDomainAuthCodeParams,
    query: V1Model.getDomainAuthCodeQuery,
    response: {
      200: V1Model.getDomainAuthCodeResponse200,
      400: V1Model.getDomainAuthCodeResponse400,
      401: 'Unauthorized',
      403: V1Model.getDomainAuthCodeResponse403,
      404: 'DomainNotFound',
      409: 'DomainCannotBeTransferedOutUntil',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get the auth code for a domain',
      description:
        'Get the auth code for a domain. This is required to transfer a domain from Vercel to another registrar.',
      operationId: 'getDomainAuthCode',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/registrar/domains/:domain/buy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.buySingleDomainParams,
    query: V1Model.buySingleDomainQuery,
    body: V1Model.buySingleDomainBody,
    response: {
      200: V1Model.buySingleDomainResponse200,
      400: V1Model.buySingleDomainResponse400,
      401: 'Unauthorized',
      403: V1Model.buySingleDomainResponse403,
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Buy a domain',
      description: 'Buy a domain',
      operationId: 'buySingleDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/registrar/domains/buy', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.buyDomainsQuery,
    body: V1Model.buyDomainsBody,
    response: {
      200: V1Model.buyDomainsResponse200,
      400: V1Model.buyDomainsResponse400,
      401: 'Unauthorized',
      403: V1Model.buyDomainsResponse403,
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Buy multiple domains',
      description: 'Buy multiple domains at once',
      operationId: 'buyDomains',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/registrar/domains/:domain/transfer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDomainTransferInParams,
    query: V1Model.getDomainTransferInQuery,
    response: {
      200: V1Model.getDomainTransferInResponse200,
      400: 'HttpApiDecodeError',
      401: 'Unauthorized',
      403: V1Model.getDomainTransferInResponse403,
      404: 'NotFound',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: "Get a domain's transfer status",
      description: 'Get the transfer status for a domain',
      operationId: 'getDomainTransferIn',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/registrar/domains/:domain/transfer', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.transferInDomainParams,
    query: V1Model.transferInDomainQuery,
    body: V1Model.transferInDomainBody,
    response: {
      200: V1Model.transferInDomainResponse200,
      400: V1Model.transferInDomainResponse400,
      401: 'Unauthorized',
      403: V1Model.transferInDomainResponse403,
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Transfer-in a domain',
      description: 'Transfer a domain in from another registrar',
      operationId: 'transferInDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/registrar/domains/:domain/renew', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.renewDomainParams,
    query: V1Model.renewDomainQuery,
    body: V1Model.renewDomainBody,
    response: {
      200: V1Model.renewDomainResponse200,
      400: V1Model.renewDomainResponse400,
      401: 'Unauthorized',
      403: V1Model.renewDomainResponse403,
      404: 'DomainNotFound',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Renew a domain',
      description: 'Renew a domain',
      operationId: 'renewDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/registrar/domains/:domain/auto-renew', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDomainAutoRenewParams,
    query: V1Model.updateDomainAutoRenewQuery,
    body: V1Model.updateDomainAutoRenewBody,
    response: {
      204: t.Void(),
      400: V1Model.updateDomainAutoRenewResponse400,
      401: 'Unauthorized',
      403: V1Model.updateDomainAutoRenewResponse403,
      404: 'DomainNotFound',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Update auto-renew for a domain',
      description: 'Update the auto-renew setting for a domain',
      operationId: 'updateDomainAutoRenew',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/registrar/domains/:domain/nameservers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDomainNameserversParams,
    query: V1Model.updateDomainNameserversQuery,
    body: V1Model.updateDomainNameserversBody,
    response: {
      204: t.Void(),
      400: V1Model.updateDomainNameserversResponse400,
      401: 'Unauthorized',
      403: V1Model.updateDomainNameserversResponse403,
      404: 'DomainNotFound',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Update nameservers for a domain',
      description:
        "Update the nameservers for a domain. Pass an empty array to use Vercel's default nameservers.",
      operationId: 'updateDomainNameservers',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/registrar/domains/:domain/contact-verification', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDomainContactVerificationParams,
    query: V1Model.getDomainContactVerificationQuery,
    response: {
      200: V1Model.getDomainContactVerificationResponse200,
      400: V1Model.getDomainContactVerificationResponse400,
      401: 'Unauthorized',
      403: V1Model.getDomainContactVerificationResponse403,
      404: 'DomainNotFound',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get contact verification status for a domain',
      description:
        'Get the registrant contact verification status for a domain. Use this after purchasing a domain to determine whether the contact has been verified. Note that a bought_too_recently error will be returned if the domain was bought less than 30 minutes before the request.',
      operationId: 'getDomainContactVerification',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/registrar/orders/:orderId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrderParams,
    query: V1Model.getOrderQuery,
    response: {
      200: V1Model.getOrderResponse200,
      400: 'HttpApiDecodeError',
      401: 'Unauthorized',
      403: V1Model.getOrderResponse403,
      404: 'NotFound',
      429: 'TooManyRequests',
      500: 'InternalServerError',
    },
    detail: {
      tags: ['domains-registrar'],
      summary: 'Get a domain order',
      description: 'Get information about a domain order by its ID',
      operationId: 'getOrder',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/domains/:domain/project-domains', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDomainProjectDomainsParams,
    query: V1Model.getDomainProjectDomainsQuery,
    response: {
      200: V1Model.getDomainProjectDomainsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'List Project Domains by Apex Domain',
      description:
        'List all project domains associated with an apex domain owned by the authenticated account.',
      operationId: 'getDomainProjectDomains',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/log-drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigurableLogDrainParams,
    query: V1Model.getConfigurableLogDrainQuery,
    response: {
      200: V1Model.getConfigurableLogDrainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Retrieves a Configurable Log Drain (deprecated)',
      description:
        'Retrieves a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be accessed.',
      operationId: 'getConfigurableLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/log-drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigurableLogDrainParams,
    query: V1Model.deleteConfigurableLogDrainQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Deletes a Configurable Log Drain (deprecated)',
      description:
        'Deletes a Configurable Log Drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated team can be deleted.',
      operationId: 'deleteConfigurableLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/log-drains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getAllLogDrainsQuery,
    response: {
      200: V1Model.getAllLogDrainsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Retrieves a list of all the Log Drains (deprecated)',
      description:
        'Retrieves a list of all the Log Drains owned by the account. This endpoint must be called with an account AccessToken (integration OAuth2 clients are not allowed). Only log drains owned by the authenticated account can be accessed.',
      operationId: 'getAllLogDrains',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/log-drains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createConfigurableLogDrainQuery,
    body: V1Model.createConfigurableLogDrainBody,
    response: {
      200: V1Model.createConfigurableLogDrainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Creates a Configurable Log Drain (deprecated)',
      description:
        'Creates a configurable log drain. This endpoint must be called with a team AccessToken (integration OAuth2 clients are not allowed)',
      operationId: 'createConfigurableLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/drains', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getDrainsQuery,
    response: {
      200: V1Model.getDrainsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['drains'],
      summary: 'Retrieve a list of all Drains',
      description:
        'Allows to retrieve the list of Drains of the authenticated team. Endpoint and header values of a drain connected to a Marketplace store are masked for every caller.',
      operationId: 'getDrains',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/drains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createDrainQuery,
    body: V1Model.createDrainBody,
    response: {
      200: V1Model.createDrainResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['drains'],
      summary: 'Create a new Drain',
      description:
        'Create a new Drain with the provided configuration. Endpoint and header values of a drain connected to a Marketplace store are masked for every caller.',
      operationId: 'createDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDrainParams,
    query: V1Model.getDrainQuery,
    response: {
      200: V1Model.getDrainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['drains'],
      summary: 'Find a Drain by id',
      description:
        'Get the information for a specific Drain by passing the drain id in the URL. Endpoint and header values of a drain connected to a Marketplace store are masked for every caller.',
      operationId: 'getDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDrainParams,
    query: V1Model.deleteDrainQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['drains'],
      summary: 'Delete a drain',
      description: 'Delete a specific Drain by passing the drain id in the URL.',
      operationId: 'deleteDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/drains/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateDrainParams,
    query: V1Model.updateDrainQuery,
    body: V1Model.updateDrainBody,
    response: {
      200: V1Model.updateDrainResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['drains'],
      summary: 'Update an existing Drain',
      description:
        'Update the configuration of an existing drain. A `delivery` with masked values is rejected, and only a drain connected to a Marketplace store can take its delivery from it. Endpoint and header values of a drain connected to a Marketplace store are masked for every caller.',
      operationId: 'updateDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/drains/test', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.testDrainQuery,
    body: V1Model.testDrainBody,
    response: {
      200: V1Model.testDrainResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['drains'],
      summary: 'Validate Drain delivery configuration',
      description: 'Validate the delivery configuration of a Drain using sample events.',
      operationId: 'testDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/drives', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listDrivesV1Query,
    response: {
      200: V1Model.listDrivesV1Response200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['drives'],
      summary: 'List drives',
      description: 'Retrieves a paginated list of drives belonging to a specific project.',
      operationId: 'listDrivesV1',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/drives/:nameOrId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDriveV1Params,
    query: V1Model.getDriveV1Query,
    response: {
      200: V1Model.getDriveV1Response200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['drives'],
      summary: 'Get a drive',
      description:
        "Gets an existing drive by project and name or drive ID. Returns 404 if doesn't exist.",
      operationId: 'getDriveV1',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/drives/:nameOrId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteDriveV1Params,
    query: V1Model.deleteDriveV1Query,
    response: {
      200: V1Model.deleteDriveV1Response200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['drives'],
      summary: 'Delete a drive',
      description:
        'Deletes a drive by project and name or drive ID. Attached drives cannot be deleted. Stop or replace the session currently using the drive before retrying deletion.',
      operationId: 'deleteDriveV1',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/drives/:nameOrId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrCreateDriveV1Params,
    query: V1Model.getOrCreateDriveV1Query,
    body: V1Model.getOrCreateDriveV1Body,
    response: {
      200: V1Model.getOrCreateDriveV1Response200,
      201: V1Model.getOrCreateDriveV1Response201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['drives'],
      summary: 'Get or create a drive',
      description:
        'Gets an existing drive by project and name, or creates it when it does not exist.',
      operationId: 'getOrCreateDriveV1',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/drives/:nameOrId/fork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.forkDriveV1Params,
    query: V1Model.forkDriveV1Query,
    body: V1Model.forkDriveV1Body,
    response: {
      201: V1Model.forkDriveV1Response201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['drives'],
      summary: 'Fork a drive',
      description:
        'Fork the provided drive into a new one with the provided name, inheriting the region and max size.',
      operationId: 'forkDriveV1',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/edge-cache/invalidate-by-tags', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.invalidateByTagsQuery,
    body: V1Model.invalidateByTagsBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['edge-cache'],
      summary: 'Invalidate by tag',
      description:
        'Marks a cache tag as stale, causing cache entries associated with that tag to be revalidated in the background on the next request.',
      operationId: 'invalidateByTags',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/edge-cache/dangerously-delete-by-tags', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.dangerouslyDeleteByTagsQuery,
    body: V1Model.dangerouslyDeleteByTagsBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['edge-cache'],
      summary: 'Dangerously delete by tag',
      description:
        'Marks a cache tag as deleted, causing cache entries associated with that tag to be revalidated in the foreground on the next request. Use this method with caution because one tag can be associated with many paths and deleting the cache can cause many concurrent requests to the origin leading to cache stampede problem. This method is for advanced use cases and is not recommended; prefer using `invalidateByTag` instead.',
      operationId: 'dangerouslyDeleteByTags',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/edge-cache/invalidate-by-src-images', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.invalidateBySrcImagesQuery,
    body: V1Model.invalidateBySrcImagesBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['edge-cache'],
      summary: 'Invalidate by source image',
      description:
        'Marks a source image as stale, causing its corresponding transformed images to be revalidated in the background on the next request.',
      operationId: 'invalidateBySrcImages',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/edge-cache/dangerously-delete-by-src-images', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.dangerouslyDeleteBySrcImagesQuery,
    body: V1Model.dangerouslyDeleteBySrcImagesBody,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['edge-cache'],
      summary: 'Dangerously delete by source image',
      description:
        'Marks a source image as deleted, causing cache entries associated with that source image to be revalidated in the foreground on the next request. Use this method with caution because one source image can be associated with many paths and deleting the cache can cause many concurrent requests to the origin leading to cache stampede problem. This method is for advanced use cases and is not recommended; prefer using `invalidateBySrcImage` instead.',
      operationId: 'dangerouslyDeleteBySrcImages',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getEdgeConfigsQuery,
    response: {
      200: V1Model.getEdgeConfigsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Get Global Configs',
      description: 'Returns all Global Configs.',
      operationId: 'getEdgeConfigs',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/global-config', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createEdgeConfigQuery,
    body: V1Model.createEdgeConfigBody,
    response: {
      201: V1Model.createEdgeConfigResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Create a Global Config',
      description: 'Creates a Global Config.',
      operationId: 'createEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config/:edgeConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEdgeConfigParams,
    query: V1Model.getEdgeConfigQuery,
    response: {
      200: V1Model.getEdgeConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Get a Global Config',
      description: 'Returns a Global Config.',
      operationId: 'getEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v1/global-config/:edgeConfigId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateEdgeConfigParams,
    query: V1Model.updateEdgeConfigQuery,
    body: V1Model.updateEdgeConfigBody,
    response: {
      200: V1Model.updateEdgeConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Update a Global Config',
      description: 'Updates a Global Config.',
      operationId: 'updateEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/global-config/:edgeConfigId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEdgeConfigParams,
    query: V1Model.deleteEdgeConfigQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Delete a Global Config',
      description: 'Delete a Global Config by id.',
      operationId: 'deleteEdgeConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config/:edgeConfigId/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEdgeConfigItemsParams,
    query: V1Model.getEdgeConfigItemsQuery,
    response: {
      200: V1Model.getEdgeConfigItemsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Get Global Config items',
      description: 'Returns all items of a Global Config.',
      operationId: 'getEdgeConfigItems',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/global-config/:edgeConfigId/items', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchEdgeConfigItemsParams,
    query: V1Model.patchEdgeConfigItemsQuery,
    body: V1Model.patchEdgeConfigItemsBody,
    response: {
      200: V1Model.patchEdgeConfigItemsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Update Global Config items in batch',
      description: 'Update multiple Global Config Items in batch.',
      operationId: 'patchEdgeConfigItems',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config/:edgeConfigId/schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEdgeConfigSchemaParams,
    query: V1Model.getEdgeConfigSchemaQuery,
    response: {
      200: V1Model.getEdgeConfigSchemaResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Get Global Config schema',
      description: 'Returns the schema of a Global Config.',
      operationId: 'getEdgeConfigSchema',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/global-config/:edgeConfigId/schema', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.patchEdgeConfigSchemaParams,
    query: V1Model.patchEdgeConfigSchemaQuery,
    body: V1Model.patchEdgeConfigSchemaBody,
    response: {
      200: V1Model.patchEdgeConfigSchemaResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Update Global Config schema',
      description: "Update a Global Config's schema.",
      operationId: 'patchEdgeConfigSchema',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/global-config/:edgeConfigId/schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEdgeConfigSchemaParams,
    query: V1Model.deleteEdgeConfigSchemaQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: "Delete a Global Config's schema",
      description: 'Deletes the schema of existing Global Config.',
      operationId: 'deleteEdgeConfigSchema',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config/:edgeConfigId/item/:edgeConfigItemKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEdgeConfigItemParams,
    query: V1Model.getEdgeConfigItemQuery,
    response: {
      200: 'GlobalConfigItem',
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Get a Global Config item',
      description: 'Returns a specific Global Config Item.',
      operationId: 'getEdgeConfigItem',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config/:edgeConfigId/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEdgeConfigTokensParams,
    query: V1Model.getEdgeConfigTokensQuery,
    response: {
      200: V1Model.getEdgeConfigTokensResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Get all tokens of a Global Config',
      description: 'Returns all tokens of a Global Config.',
      operationId: 'getEdgeConfigTokens',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/global-config/:edgeConfigId/tokens', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEdgeConfigTokensParams,
    query: V1Model.deleteEdgeConfigTokensQuery,
    body: V1Model.deleteEdgeConfigTokensBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Delete one or more Global Config tokens',
      description: 'Deletes one or more tokens of an existing Global Config.',
      operationId: 'deleteEdgeConfigTokens',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config/:edgeConfigId/token/:token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEdgeConfigTokenParams,
    query: V1Model.getEdgeConfigTokenQuery,
    response: {
      200: 'GlobalConfigToken',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary:
        'Deprecated: Use `GET /v1/global-config/:edgeConfigId/token` with the `x-vercel-global-config-token` header instead. Get Global Config token metadata',
      description: 'Return metadata about a Global Config token.',
      operationId: 'getEdgeConfigToken',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/global-config/:edgeConfigId/token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.lookupEdgeConfigTokenParams,
    query: V1Model.lookupEdgeConfigTokenQuery,
    headers: V1Model.lookupEdgeConfigTokenHeaders,
    response: {
      200: 'GlobalConfigTokenMetadata',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Look up a Global Config token',
      description:
        'Return metadata about a Global Config token, identified by the token itself. The token is sent in a header so it stays out of URLs.',
      operationId: 'lookupEdgeConfigToken',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/global-config/:edgeConfigId/token', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createEdgeConfigTokenParams,
    query: V1Model.createEdgeConfigTokenQuery,
    body: V1Model.createEdgeConfigTokenBody,
    response: {
      201: V1Model.createEdgeConfigTokenResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Create a Global Config token',
      description: 'Adds a token to an existing Global Config.',
      operationId: 'createEdgeConfigToken',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/global-config/:edgeConfigId/backups/:edgeConfigBackupVersionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getEdgeConfigBackupParams,
      query: V1Model.getEdgeConfigBackupQuery,
      response: {
        200: V1Model.getEdgeConfigBackupResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['global-config'],
        summary: 'Get Global Config backup',
        description:
          'Retrieves a specific version of a Global Config from backup storage. The `user` field is only included when the caller can list team members.',
        operationId: 'getEdgeConfigBackup',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post(
    '/v1/global-config/:edgeConfigId/backups/:edgeConfigBackupVersionId/restore',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.restoreEdgeConfigBackupParams,
      query: V1Model.restoreEdgeConfigBackupQuery,
      response: {
        200: V1Model.restoreEdgeConfigBackupResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        412: t.Void(),
      },
      detail: {
        tags: ['global-config'],
        summary: 'Restore Global Config backup',
        description: 'Restores a Global Config backup.',
        operationId: 'restoreEdgeConfigBackup',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/global-config/:edgeConfigId/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEdgeConfigBackupsParams,
    query: V1Model.getEdgeConfigBackupsQuery,
    response: {
      200: V1Model.getEdgeConfigBackupsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['global-config'],
      summary: 'Get Global Config backups',
      description: 'Returns backups of a Global Config.',
      operationId: 'getEdgeConfigBackups',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/env', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listSharedEnvVariableQuery,
    response: {
      200: V1Model.listSharedEnvVariableResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Lists all Shared Environment Variables for a team',
      description:
        'Lists all Shared Environment Variables for a team, taking into account optional filters.',
      operationId: 'listSharedEnvVariable',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/env', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createSharedEnvVariableQuery,
    body: V1Model.createSharedEnvVariableBody,
    response: {
      201: V1Model.createSharedEnvVariableResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Create one or more shared environment variables',
      description: 'Creates shared environment variable(s) for a team.',
      operationId: 'createSharedEnvVariable',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/env', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.deleteSharedEnvVariableQuery,
    body: V1Model.deleteSharedEnvVariableBody,
    response: {
      200: V1Model.deleteSharedEnvVariableResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Delete one or more Env Var',
      description: 'Deletes one or many Shared Environment Variables for a given team.',
      operationId: 'deleteSharedEnvVariable',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/env', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.updateSharedEnvVariableQuery,
    body: V1Model.updateSharedEnvVariableBody,
    response: {
      200: V1Model.updateSharedEnvVariableResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Updates one or more shared environment variables',
      description: 'Updates a given Shared Environment Variable for a Team.',
      operationId: 'updateSharedEnvVariable',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/env/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSharedEnvVarParams,
    query: V1Model.getSharedEnvVarQuery,
    response: {
      200: V1Model.getSharedEnvVarResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Retrieve the decrypted value of a Shared Environment Variable by id.',
      description: 'Retrieve the decrypted value of a Shared Environment Variable by id.',
      operationId: 'getSharedEnvVar',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/env/:id/unlink/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.unlinkSharedEnvVariableParams,
    query: V1Model.unlinkSharedEnvVariableQuery,
    response: {
      200: V1Model.unlinkSharedEnvVariableResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['environment'],
      summary: 'Disconnects a shared environment variable for a given project',
      description: 'Disconnects a shared environment variable for a given project',
      operationId: 'unlinkSharedEnvVariable',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/events/types', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listEventTypesQuery,
    response: {
      200: 'ListEventTypesResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'List Event Types',
      description: 'Returns the list of user-facing event types with descriptions.',
      operationId: 'listEventTypes',
      security: [{ bearerToken: [] }],
    },
  })
  .post(
    '/v1/projects/:projectIdOrName/feature-flags/overrides/sign',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.signFlagOverridesParams,
      query: V1Model.signFlagOverridesQuery,
      body: V1Model.signFlagOverridesBody,
      response: {
        200: V1Model.signFlagOverridesResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
        413: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Sign flag overrides',
        description:
          'Signs flag overrides for the `vercel-flag-overrides` cookie, which the Flags SDK accepts without a `FLAGS_SECRET`. The overrides apply to one environment of the project and of the projects that share its microfrontends groups. An access token requires permission to read the project and an `environment`. A Vercel OIDC token signs only for its own project and environment.',
        operationId: 'signFlagOverrides',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/projects/:projectIdOrName/feature-flags/flags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listFlagsParams,
    query: V1Model.listFlagsQuery,
    response: {
      200: V1Model.listFlagsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List flags',
      description:
        'Retrieve feature flags for a project. The list can be filtered by state and supports pagination.',
      operationId: 'listFlags',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v1/projects/:projectIdOrName/feature-flags/flags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createFlagParams,
    query: V1Model.createFlagQuery,
    body: V1Model.createFlagBody,
    response: {
      201: V1Model.createFlagResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Create a flag',
      description:
        'Create a new feature flag for a project. The flag must have a unique slug within the project and specify its kind (boolean, string, number, or json).',
      operationId: 'createFlag',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getFlagParams,
      query: V1Model.getFlagQuery,
      response: {
        200: 'Flag',
        304: t.Void(),
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Get a flag',
        description: 'Retrieve a specific feature flag by its ID or slug.',
        operationId: 'getFlag',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteFlagParams,
      query: V1Model.deleteFlagQuery,
      response: {
        204: t.Void(),
        304: t.Void(),
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Delete a flag',
        description:
          'Permanently delete a feature flag from the project. This action cannot be undone. Consider archiving the flag instead if you may need it in the future.',
        operationId: 'deleteFlag',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateFlagParams,
      query: V1Model.updateFlagQuery,
      body: V1Model.updateFlagBody,
      response: {
        200: V1Model.updateFlagResponse200,
        304: t.Void(),
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Update a flag',
        description:
          'Update an existing feature flag. This endpoint supports partial updates, allowing you to modify specific properties like variants, environments, or state without providing the full flag configuration.',
        operationId: 'updateFlag',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/flags/:flagIdOrSlug/versions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.listFlagVersionsParams,
      query: V1Model.listFlagVersionsQuery,
      response: {
        200: V1Model.listFlagVersionsResponse200,
        304: t.Void(),
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'List flag versions',
        description: 'Lists flag versions for a given flag.',
        operationId: 'listFlagVersions',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/projects/:projectIdOrName/feature-flags/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFlagSettingsParams,
    query: V1Model.getFlagSettingsQuery,
    response: {
      200: V1Model.getFlagSettingsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Get project flag settings',
      description: 'Retrieve feature flag settings for a project.',
      operationId: 'getFlagSettings',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/projects/:projectIdOrName/feature-flags/settings', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateFlagSettingsParams,
    query: V1Model.updateFlagSettingsQuery,
    body: V1Model.updateFlagSettingsBody,
    response: {
      200: V1Model.updateFlagSettingsResponse200,
      201: V1Model.updateFlagSettingsResponse201,
      304: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Update project flag settings',
      description: 'Update feature flag settings for a project.',
      operationId: 'updateFlagSettings',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/feature-flags/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listFlagLabelsParams,
    query: V1Model.listFlagLabelsQuery,
    response: {
      200: V1Model.listFlagLabelsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List attribute labels',
      description:
        'List labels for one entity attribute. Search can return a short or empty page with a continuation cursor; continue until pagination.next is null.',
      operationId: 'listFlagLabels',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/feature-flags/labels/counts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listFlagLabelCountsParams,
    query: V1Model.listFlagLabelCountsQuery,
    response: {
      200: V1Model.listFlagLabelCountsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List attribute label counts',
      description: 'List label counts for configured entity attributes, including empty ones.',
      operationId: 'listFlagLabelCounts',
      security: [{ bearerToken: [] }],
    },
  })
  .post(
    '/v1/projects/:projectIdOrName/feature-flags/labels/lookup',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.lookupFlagLabelsParams,
      query: V1Model.lookupFlagLabelsQuery,
      body: V1Model.lookupFlagLabelsBody,
      response: {
        200: V1Model.lookupFlagLabelsResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
        503: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Look up attribute labels',
        description:
          'Look up at most 100 labels by entity kind, attribute key, and value. Duplicate keys are returned once; absent values are listed in missing.',
        operationId: 'lookupFlagLabels',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/teams/:teamId/feature-flags/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTeamFlagSettingsParams,
    query: V1Model.listTeamFlagSettingsQuery,
    response: {
      200: V1Model.listTeamFlagSettingsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List team project flag settings',
      description: 'Retrieve feature flag settings for projects in a team.',
      operationId: 'listTeamFlagSettings',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/teams/:teamId/feature-flags/flags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listTeamFlagsParams,
    query: V1Model.listTeamFlagsQuery,
    response: {
      200: V1Model.listTeamFlagsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List all flags for a team',
      description:
        'Retrieve all feature flags for a team across all projects. The list can be filtered by state and supports pagination.',
      operationId: 'listTeamFlags',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/feature-flags/segments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listFlagSegmentsParams,
    query: V1Model.listFlagSegmentsQuery,
    response: {
      200: V1Model.listFlagSegmentsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List segments',
      description: 'List all feature flag segments for a project.',
      operationId: 'listFlagSegments',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v1/projects/:projectIdOrName/feature-flags/segments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createFlagSegmentParams,
    query: V1Model.createFlagSegmentQuery,
    body: V1Model.createFlagSegmentBody,
    response: {
      201: V1Model.createFlagSegmentResponse201,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Create a segment',
      description: 'Create a new feature flag segment.',
      operationId: 'createFlagSegment',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/projects/:projectIdOrName/feature-flags/segments/:segmentIdOrSlug',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getFlagSegmentParams,
      query: V1Model.getFlagSegmentQuery,
      response: {
        200: 'Segment',
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Get a segment',
        description: 'Retrieve a feature flag segment by ID or slug.',
        operationId: 'getFlagSegment',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/segments/:segmentIdOrSlug',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteFlagSegmentParams,
      query: V1Model.deleteFlagSegmentQuery,
      response: {
        204: t.Void(),
        304: t.Void(),
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Delete a segment',
        description: 'Delete a feature flag segment.',
        operationId: 'deleteFlagSegment',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch(
    '/v1/projects/:projectIdOrName/feature-flags/segments/:segmentIdOrSlug',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateFlagSegmentParams,
      query: V1Model.updateFlagSegmentQuery,
      body: V1Model.updateFlagSegmentBody,
      response: {
        200: V1Model.updateFlagSegmentResponse200,
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Update a segment',
        description: 'Update an existing feature flag segment.',
        operationId: 'updateFlagSegment',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/deployments/:deploymentId/feature-flags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDeploymentFeatureFlagsParams,
    query: V1Model.getDeploymentFeatureFlagsQuery,
    response: {
      200: V1Model.getDeploymentFeatureFlagsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Retrieve the feature flags of a deployment',
      description: 'Retrieve the feature flags of a deployment.',
      operationId: 'getDeploymentFeatureFlags',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/feature-flags/sdk-keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkKeysParams,
    query: V1Model.getSdkKeysQuery,
    response: {
      200: V1Model.getSdkKeysResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Get all SDK keys',
      description: 'Gets all SDK keys for a project.',
      operationId: 'getSdkKeys',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v1/projects/:projectIdOrName/feature-flags/sdk-keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createSdkKeyParams,
    query: V1Model.createSdkKeyQuery,
    body: V1Model.createSdkKeyBody,
    response: {
      200: 'FlagsSdkKeyWithSecrets',
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Create an SDK key',
      description: 'Creates an SDK key.',
      operationId: 'createSdkKey',
      security: [{ bearerToken: [] }],
    },
  })
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/sdk-keys/:hashKey',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteSdkKeyParams,
      query: V1Model.deleteSdkKeyQuery,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Delete an SDK key',
        description: 'Deletes an SDK key.',
        operationId: 'deleteSdkKey',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/projects/:projectIdOrName/feature-flags/connections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFlagsProjectConnectionsParams,
    query: V1Model.getFlagsProjectConnectionsQuery,
    response: {
      200: V1Model.getFlagsProjectConnectionsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'List flags project connections',
      description:
        "Lists the flags project connections of a project. By default these are the projects that may read this project's flags; with `role=consumer` these are the projects whose flags this project may read. Connections are within one team and apply across environments. Requires permission to list connections on the selected project.",
      operationId: 'getFlagsProjectConnections',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v1/projects/:projectIdOrName/feature-flags/connections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createFlagsProjectConnectionParams,
    query: V1Model.createFlagsProjectConnectionQuery,
    body: V1Model.createFlagsProjectConnectionBody,
    response: {
      200: V1Model.createFlagsProjectConnectionResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['feature-flags'],
      summary: 'Connect a project to the flags of this project',
      description:
        "Connects a project in the same team to the flags of this project. The consumer project reads this project's flags with its own deployment identity by naming this project in the Flags SDK. Connections grant read and evaluate access across environments, with the consumer deployment's environment selecting the source environment. Requires connection management permission on the source project and read access to the consumer project.",
      operationId: 'createFlagsProjectConnection',
      security: [{ bearerToken: [] }],
    },
  })
  .delete(
    '/v1/projects/:projectIdOrName/feature-flags/connections/:consumerProjectId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteFlagsProjectConnectionParams,
      query: V1Model.deleteFlagsProjectConnectionQuery,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        402: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        503: t.Void(),
      },
      detail: {
        tags: ['feature-flags'],
        summary: 'Disconnect a project from the flags of this project',
        description:
          'Disconnects a project from the flags of this project. The consumer loses access without a redeploy. Requires connection management permission on the source project; access to the consumer project is not required.',
        operationId: 'deleteFlagsProjectConnection',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/integrations/git-namespaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.gitNamespacesQuery,
    response: {
      200: V1Model.gitNamespacesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'List git namespaces by provider',
      description:
        'Lists git namespaces for a supported provider. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider is not provided, it will try to obtain it from the user that authenticated the request.',
      operationId: 'gitNamespaces',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/integrations/search-repo', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchRepoQuery,
    response: {
      200: V1Model.searchRepoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'List git repositories linked to namespace by provider',
      description:
        'Lists git repositories linked to a namespace `id` for a supported provider. A specific namespace `id` can be obtained via the `git-namespaces`  endpoint. Supported providers are `github`, `gitlab` and `bitbucket`. If the provider or namespace is not provided, it will try to obtain it from the user that authenticated the request.',
      operationId: 'searchRepo',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/integrations/integration/:integrationIdOrSlug/products/:productIdOrSlug/plans',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getBillingPlansParams,
      query: V1Model.getBillingPlansQuery,
      response: {
        200: V1Model.getBillingPlansResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['integrations'],
        summary: 'List integration billing plans',
        description: 'Get a list of billing plans for an integration and product.',
        operationId: 'getBillingPlans',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post(
    '/v1/integrations/installations/:integrationConfigurationId/resources/:resourceId/connections',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.connectIntegrationResourceToProjectParams,
      query: V1Model.connectIntegrationResourceToProjectQuery,
      body: V1Model.connectIntegrationResourceToProjectBody,
      response: {
        201: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['integrations'],
        summary: 'Connect integration resource to project',
        description:
          'Connects an integration resource to a Vercel project. This endpoint establishes a connection between a provisioned integration resource (from storage APIs like `POST /v1/storage/stores/integration/direct`) and a specific Vercel project.',
        operationId: 'connectIntegrationResourceToProject',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch('/v1/installations/:integrationConfigurationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateInstallationParams,
    body: V1Model.updateInstallationBody,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Update Installation',
      description: 'This endpoint updates an integration installation.',
      operationId: 'update-installation',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/installations/:integrationConfigurationId/account', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountInfoParams,
    response: {
      200: V1Model.getAccountInfoResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Get Account Information',
      description: 'Fetches the best account or user’s contact info',
      operationId: 'get-account-info',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/installations/:integrationConfigurationId/member/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMemberParams,
    response: {
      200: V1Model.getMemberResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Get Member Information',
      description:
        'Returns the member role and other information for a given member ID ("user_id" claim in the SSO OIDC token).',
      operationId: 'get-member',
      security: [{ bearerToken: [] }],
    },
  })
  .post(
    '/v1/installations/:integrationConfigurationId/credentials/rotate',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.rotateInstallationCredentialParams,
      body: V1Model.rotateInstallationCredentialBody,
      response: {
        200: V1Model.rotateInstallationCredentialResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Rotate Installation Credential',
        description:
          "Issues a replacement access token for an installation, so a partner can rotate a credential it believes is compromised without the customer having to reinstall. Authenticated by the credential being replaced plus the integration's client secret: a leaked access token on its own cannot rotate itself, which would otherwise let an attacker take over the installation and lock the partner out. The previous credential intentionally stays valid so in-flight requests keep working. Retiring it is a separate, explicit operation — a partner is never left mid-rotation without a working credential.",
        operationId: 'rotate-installation-credential',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/credentials/revoke',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.revokeInstallationCredentialParams,
      body: V1Model.revokeInstallationCredentialBody,
      response: {
        200: V1Model.revokeInstallationCredentialResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Revoke Installation Credential',
        description:
          "Retires a superseded installation credential, so a partner can complete a rotation it started with `POST /credentials/rotate` — the leaked credential stops working without the customer having to reinstall. Authenticated by a live installation credential plus the integration's client secret. The credential to retire is named in the body rather than being the one that authenticates, so the ordinary flow is: rotate, store the replacement, then authenticate with the replacement and revoke the old one. Refuses to retire an installation's last live credential. Rotation exists so remediation is not customer-visible; revoking the only credential would undo that and leave the install needing a reinstall.",
        operationId: 'revoke-installation-credential',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/installations/:integrationConfigurationId/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createEventParams,
    body: V1Model.createEventBody,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Create Event',
      description:
        "Partner notifies Vercel of any changes made to an Installation or a Resource. Vercel is expected to use `list-resources` and other read APIs to get the new state.<br/> <br/> `resource.updated` event should be dispatched when any state of a resource linked to Vercel is modified by the partner.<br/> `installation.updated` event should be dispatched when an installation's billing plan is changed via the provider instead of Vercel.<br/> <br/> Resource update use cases: <br/> <br/> - The user renames a database in the partner’s application. The partner should dispatch a `resource.updated` event to notify Vercel to update the resource in Vercel’s datastores.<br/> - A resource has been suspended due to a lack of use. The partner should dispatch a `resource.updated` event to notify Vercel to update the resource's status in Vercel's datastores.<br/>",
      operationId: 'create-event',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/installations/:integrationConfigurationId/resources', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getIntegrationResourcesParams,
    response: {
      200: V1Model.getIntegrationResourcesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Get Integration Resources',
      description: 'Get all resources for a given installation ID.',
      operationId: 'get-integration-resources',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/installations/:integrationConfigurationId/resources/:resourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getIntegrationResourceParams,
    response: {
      200: V1Model.getIntegrationResourceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Get Integration Resource',
      description: 'Get a resource by its partner ID.',
      operationId: 'get-integration-resource',
      security: [{ bearerToken: [] }],
    },
  })
  .put(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.importResourceParams,
      body: V1Model.importResourceBody,
      response: {
        200: V1Model.importResourceResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Import Resource',
        description:
          "This endpoint imports (upserts) a resource to Vercel's installation. This may be needed if resources can be independently created on the partner's side and need to be synchronized to Vercel. When importing as part of the user-initiated import flow, call this endpoint before redirecting the user back to Vercel. See the [Import existing resources flow](https://vercel.com/docs/integrations/create-integration/marketplace-flows#import-existing-resources-flow) for the full contract.",
        operationId: 'import-resource',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .delete(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteIntegrationResourceParams,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Delete Integration Resource',
        description: 'Delete a resource owned by the selected installation ID.',
        operationId: 'delete-integration-resource',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateResourceParams,
      body: V1Model.updateResourceBody,
      response: {
        200: V1Model.updateResourceResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Update Resource',
        description:
          'This endpoint updates an existing resource in the installation. All parameters are optional, allowing partial updates.',
        operationId: 'update-resource',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/installations/:integrationConfigurationId/billing', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitBillingDataParams,
    body: V1Model.submitBillingDataBody,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Submit Billing Data',
      description:
        'Sends the billing and usage data. The partner should do this at least once a day and ideally once per hour.',
      operationId: 'submit-billing-data',
      security: [{ bearerToken: [] }],
    },
  })
  .post(
    '/v1/installations/:integrationConfigurationId/billing/invoices',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.submitInvoiceParams,
      body: V1Model.submitInvoiceBody,
      response: {
        200: V1Model.submitInvoiceResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Submit Invoice',
        description:
          "This endpoint allows the partner to submit an invoice to Vercel. The invoice is created in Vercel's billing system and sent to the customer. Depending on the type of billing plan, the invoice can be sent at a time of signup, at the start of the billing period, or at the end of the billing period.<br/> <br/> There are several limitations to the invoice submission:<br/> <br/> 1. A resource can only be billed once per the billing period and the billing plan.<br/> 2. The billing plan used to bill the resource must have been active for this resource during the billing period.<br/> 3. The billing plan used must be a subscription plan.<br/> 4. The interim usage data must be sent hourly for all types of subscriptions. See [Send subscription billing and usage data](#send-subscription-billing-and-usage-data) API on how to send interim billing and usage data.<br/> 5. If provided, `externalId` must be unique for the installation.<br/>",
        operationId: 'submit-invoice',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/installations/:integrationConfigurationId/billing/finalize', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.finalizeInstallationParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Finalize Installation',
      description:
        'This endpoint allows the partner to mark an installation as finalized. This means you will not send any more invoices for the installation. Use this after a customer has requested uninstall and you have sent any remaining invoices. This will allow the uninstall process to proceed immediately after all invoices have been paid.',
      operationId: 'finalize-installation',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/installations/:integrationConfigurationId/billing/invoices/:invoiceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getInvoiceParams,
      response: {
        200: V1Model.getInvoiceResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Get Invoice',
        description:
          'Get Invoice details and status for a given invoice ID.<br/> <br/> See [Billing Events with Webhooks documentation](https://vercel.com/docs/integrations/create-integration/marketplace-api#working-with-billing-events-through-webhooks) on how to receive invoice events. This endpoint is used to retrieve the invoice details.',
        operationId: 'get-invoice',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/billing/invoices/:invoiceId/actions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateInvoiceParams,
      body: V1Model.updateInvoiceBody,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Invoice Actions',
        description:
          'This endpoint allows the partner to request a refund for an invoice to Vercel. The invoice is created using the [Submit Invoice API](#submit-invoice-api).',
        operationId: 'update-invoice',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/installations/:integrationConfigurationId/billing/balance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitPrepaymentBalancesParams,
    body: V1Model.submitPrepaymentBalancesBody,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['marketplace'],
      summary: 'Submit Prepayment Balances',
      description:
        'Sends the prepayment balances. The partner should do this at least once a day and ideally once per hour.',
      operationId: 'submit-prepayment-balances',
      security: [{ bearerToken: [] }],
    },
  })
  .put(
    '/v1/installations/:integrationConfigurationId/products/:integrationProductIdOrSlug/resources/:resourceId/secrets',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateResourceSecretsParams,
      body: V1Model.updateResourceSecretsBody,
      response: {
        201: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Deprecated: true. Update Resource Secrets (Deprecated)',
        description:
          'This endpoint is deprecated and replaced with the endpoint [Update Resource Secrets](#update-resource-secrets). <br/> This endpoint updates the secrets of a resource. If a resource has projects connected, the connected secrets are updated with the new secrets. The old secrets may still be used by existing connected projects because they are not automatically redeployed. Redeployment is a manual action and must be completed by the user. All new project connections will use the new secrets.<br/> <br/> Use cases for this endpoint:<br/> <br/> - Resetting the credentials of a database in the partner. If the user requests the credentials to be updated in the partner’s application, the partner post the new set of secrets to Vercel, the user should redeploy their application and the expire the old credentials.<br/>',
        operationId: 'update-resource-secrets',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .put(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/secrets',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateResourceSecretsByIdParams,
      body: V1Model.updateResourceSecretsByIdBody,
      response: {
        201: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Update Resource Secrets',
        description:
          'This endpoint updates the secrets of a resource. If a resource has projects connected, the connected secrets are updated with the new secrets. The old secrets may still be used by existing connected projects because they are not automatically redeployed. Redeployment is a manual action and must be completed by the user. All new project connections will use the new secrets.<br/> <br/> Use cases for this endpoint:<br/> <br/> - Resetting the credentials of a database in the partner. If the user requests the credentials to be updated in the partner’s application, the partner post the new set of secrets to Vercel, the user should redeploy their application and the expire the old credentials.<br/>',
        operationId: 'update-resource-secrets-by-id',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/integrations/configurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getConfigurationsQuery,
    response: {
      200: V1Model.getConfigurationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'Get configurations for the authenticated user or team',
      description:
        'Allows to retrieve all configurations for an authenticated integration. When the `project` view is used, configurations generated for the authorization flow will be filtered out of the results.',
      operationId: 'getConfigurations',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/integrations/configuration/resolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.resolveConfigurationBody,
    response: {
      200: V1Model.resolveConfigurationResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'Resolve the installation of an access token',
      description:
        "Returns the ID of the installation that the authenticating access token belongs to, for an integration that stored a token without its installation ID. Renewing short-lived access tokens requires that ID. Authenticated by the access token plus the integration's client ID and secret, so a leaked access token on its own cannot be mapped to its installation. The installation is read from the token, never from the request.",
      operationId: 'resolveConfiguration',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/integrations/configuration/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigurationParams,
    query: V1Model.getConfigurationQuery,
    response: {
      200: V1Model.getConfigurationResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'Retrieve an integration configuration',
      description:
        'Allows to retrieve a the configuration with the provided id in case it exists. The authenticated user or team must be the owner of the config in order to access it.',
      operationId: 'getConfiguration',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/integrations/configuration/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigurationParams,
    query: V1Model.deleteConfigurationQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'Delete an integration configuration',
      description:
        'Allows to remove the configuration with the `id` provided in the parameters. The configuration and all of its resources will be removed. This includes Webhooks, LogDrains and Project Env variables.',
      operationId: 'deleteConfiguration',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/integrations/configuration/:id/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigurationProductsParams,
    query: V1Model.getConfigurationProductsQuery,
    response: {
      200: V1Model.getConfigurationProductsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'List products for integration configuration',
      description:
        'Returns products available for an integration configuration. Each product includes a `metadataSchema` field with the JSON Schema for required and optional metadata fields.',
      operationId: 'getConfigurationProducts',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/integrations/sso/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.exchangeSsoTokenBody,
    response: {
      200: V1Model.exchangeSsoTokenResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['authentication', 'marketplace'],
      summary: 'SSO Token Exchange',
      description:
        'During the autorization process, Vercel sends the user to the provider [redirectLoginUrl](https://vercel.com/docs/integrations/create-integration/submit-integration#redirect-login-url), that includes the OAuth authorization `code` parameter. The provider then calls the SSO Token Exchange endpoint with the sent code and receives the OIDC token. They log the user in based on this token and redirects the user back to the Vercel account using deep-link parameters included the redirectLoginUrl. Providers should not persist the returned `id_token` in a database since the token will expire. See [**Authentication with SSO**](https://vercel.com/docs/integrations/create-integration/marketplace-api#authentication-with-sso) for more details.',
      operationId: 'exchange-sso-token',
    },
  })
  .delete('/v1/integrations/log-drains/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteIntegrationLogDrainParams,
    query: V1Model.deleteIntegrationLogDrainQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['logDrains'],
      summary: 'Deletes the Integration log drain with the provided `id` (deprecated)',
      description:
        'Deletes the Integration log drain with the provided `id`. When using an OAuth2 Token, the log drain can be deleted only if the integration owns it.',
      operationId: 'deleteIntegrationLogDrain',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/kms/issuers/:issuerId/sign/message', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.signKmsMessageParams,
    body: V1Model.signKmsMessageBody,
    response: {
      200: V1Model.signKmsMessageResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Sign a message',
      description:
        "Sign a raw message with a KMS issuer's active signing key. Authenticate the request with a Vercel OIDC token in the `Authorization: Bearer` header; the issuer's policies decide which workloads are allowed to sign. The response `signature` is standard-base64 of the raw signature over the decoded message bytes. `keyId`, `algorithm`, and `fingerprint` identify the signing key in the issuer's JWKS.",
      operationId: 'signKmsMessage',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/kms/issuers/:issuerId/sign/token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.signKmsTokenParams,
    body: V1Model.signKmsTokenBody,
    response: {
      200: V1Model.signKmsTokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Sign a token',
      description:
        "Sign a JWT with a KMS issuer's active signing key. Authenticate the request with a Vercel OIDC token in the `Authorization: Bearer` header; the issuer's policies decide which workloads are allowed to sign. `keyId`, `algorithm`, and `fingerprint` identify the signing key in the issuer's JWKS.",
      operationId: 'signKmsToken',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/kms/issuers', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listKmsIssuersQuery,
    response: {
      200: V1Model.listKmsIssuersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'List issuers',
      description:
        'Retrieve the paginated KMS issuers that belong to the authenticated team or organization (`orgId`).',
      operationId: 'listKmsIssuers',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/kms/issuers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createKmsIssuerQuery,
    body: V1Model.createKmsIssuerBody,
    response: {
      201: V1Model.createKmsIssuerResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Create an issuer',
      description:
        'Create a new KMS issuer for the authenticated team, or for the team or organization identified by a Connect policy token. An issuer owns the asymmetric signing keys used to sign tokens and messages.',
      operationId: 'createKmsIssuer',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/kms/issuers/:issuerId/keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createKmsSigningKeyParams,
    query: V1Model.createKmsSigningKeyQuery,
    body: V1Model.createKmsSigningKeyBody,
    response: {
      200: V1Model.createKmsSigningKeyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Create a signing key',
      description:
        'Create a new signing key for a KMS issuer. Depending on the activation mode, the key is activated automatically once its public key has propagated, or manually via the activate endpoint.',
      operationId: 'createKmsSigningKey',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/kms/issuers/:issuerId/keys/:keyId/activate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.activateKmsSigningKeyParams,
    query: V1Model.activateKmsSigningKeyQuery,
    body: V1Model.activateKmsSigningKeyBody,
    response: {
      200: V1Model.activateKmsSigningKeyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Activate a signing key',
      description: 'Activate a pending signing key so the issuer starts signing with it.',
      operationId: 'activateKmsSigningKey',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/kms/issuers/:issuerId/keys/:keyId/revoke', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.revokeKmsSigningKeyParams,
    query: V1Model.revokeKmsSigningKeyQuery,
    response: {
      200: V1Model.revokeKmsSigningKeyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Revoke a signing key',
      description: 'Immediately revoke a signing key that is already scheduled for revocation.',
      operationId: 'revokeKmsSigningKey',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/kms/issuers/:issuerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getKmsIssuerParams,
    query: V1Model.getKmsIssuerQuery,
    response: {
      200: V1Model.getKmsIssuerResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Get an issuer',
      description:
        "Retrieve a single KMS issuer by its ID. Accepts a team or organization bearer token, or an OIDC token authorized by one of the issuer's policies (e.g. a connex-grant token). The OIDC path returns the issuer without policies, since a policy token only proves signing access, not management access.",
      operationId: 'getKmsIssuer',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/kms/issuers/:issuerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteKmsIssuerParams,
    query: V1Model.deleteKmsIssuerQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Delete an issuer',
      description: 'Delete a KMS issuer and its signing keys.',
      operationId: 'deleteKmsIssuer',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/kms/issuers/:issuerId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateKmsIssuerParams,
    query: V1Model.updateKmsIssuerQuery,
    body: V1Model.updateKmsIssuerBody,
    response: {
      200: V1Model.updateKmsIssuerResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Update an issuer',
      description: "Update a KMS issuer's name or claims schema.",
      operationId: 'updateKmsIssuer',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/kms/issuers/:issuerId/policies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createKmsIssuerPolicyParams,
    query: V1Model.createKmsIssuerPolicyQuery,
    body: V1Model.createKmsIssuerPolicyBody,
    response: {
      201: V1Model.createKmsIssuerPolicyResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Create an issuer policy',
      description:
        "Attach a policy to a KMS issuer that grants a project's deployments permission to sign with it.",
      operationId: 'createKmsIssuerPolicy',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/kms/issuers/:issuerId/policies/:kind/:policyKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteKmsIssuerPolicyParams,
    query: V1Model.deleteKmsIssuerPolicyQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Delete an issuer policy',
      description: 'Remove a policy from a KMS issuer.',
      operationId: 'deleteKmsIssuerPolicy',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/kms/issuers/:issuerId/policies/:kind/:policyKey', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateKmsIssuerPolicyParams,
    query: V1Model.updateKmsIssuerPolicyQuery,
    body: V1Model.updateKmsIssuerPolicyBody,
    response: {
      200: V1Model.updateKmsIssuerPolicyResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['kms'],
      summary: 'Update an issuer policy',
      description: "Update an existing KMS issuer policy's environments or token claims.",
      operationId: 'updateKmsIssuerPolicy',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/projects/:projectIdOrName/deployments/:deploymentId/runtime-logs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getRuntimeLogsParams,
      query: V1Model.getRuntimeLogsQuery,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['logs'],
        summary: 'Get logs for a deployment',
        description: 'Returns a stream of logs for a given deployment.',
        operationId: 'getRuntimeLogs',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/items',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.createInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItemsParams,
      body: V1Model.createInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItemsBody,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Create one or multiple experimentation items',
        description: 'Create one or multiple experimentation items',
        operationId:
          'createInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItems',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .delete(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/items/:itemId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.deleteInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItemsByItemIdParams,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Delete an existing experimentation item',
        description: 'Delete an existing experimentation item',
        operationId:
          'deleteInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItemsByItemId',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .patch(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/items/:itemId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.updateInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItemsByItemIdParams,
      body: V1Model.updateInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItemsByItemIdBody,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Patch an existing experimentation item',
        description: 'Patch an existing experimentation item',
        operationId:
          'updateInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationItemsByItemId',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/global-config',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.getInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfigParams,
      response: {
        200: V1Model.getInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfigResponse200,
        304: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Get the data of a user-provided Global Config',
        description:
          'When the user enabled Global Config syncing, then this endpoint can be used by the partner to fetch the contents of the Global Config.',
        operationId:
          'getInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .put(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/global-config',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.replaceInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfigParams,
      body: V1Model.replaceInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfigBody,
      response: {
        200: V1Model.replaceInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfigResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        412: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Push data into a user-provided Global Config',
        description:
          'When the user enabled Global Config syncing, then this endpoint can be used by the partner to push their configuration data into the relevant Global Config.',
        operationId:
          'replaceInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .head(
    '/v1/installations/:integrationConfigurationId/resources/:resourceId/experimentation/global-config',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.headInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfigParams,
      response: {
        200: V1Model.headInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfigResponse200,
        304: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
      },
      detail: {
        tags: ['marketplace'],
        summary: 'Get the data of a user-provided Global Config',
        description:
          'When the user enabled Global Config syncing, then this endpoint can be used by the partner to fetch the contents of the Global Config.',
        operationId:
          'headInstallationsByIntegrationConfigurationIdResourcesByResourceIdExperimentationGlobalConfig',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/microfrontends/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getMicrofrontendsGroupsQuery,
    response: {
      200: V1Model.getMicrofrontendsGroupsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['microfrontends'],
      summary: 'List microfrontends groups',
      description: 'Get the microfrontends group IDs for a team.',
      operationId: 'getMicrofrontendsGroups',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/microfrontends/groups/:groupId/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMicrofrontendsInGroupParams,
    query: V1Model.getMicrofrontendsInGroupQuery,
    response: {
      200: V1Model.getMicrofrontendsInGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['microfrontends'],
      summary: 'List projects in a microfrontends group',
      description: 'Get the microfrontends for a given group ID.',
      operationId: 'getMicrofrontendsInGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/microfrontends/:deploymentId/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMicrofrontendsConfigParams,
    query: V1Model.getMicrofrontendsConfigQuery,
    response: {
      200: V1Model.getMicrofrontendsConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['microfrontends'],
      summary: 'Get microfrontends config for a deployment',
      description: 'Get the microfrontends config for a deployment.',
      operationId: 'getMicrofrontendsConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/microfrontends/projects/:projectIdOrName/production-mfe-config',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getMicrofrontendsConfigForProjectParams,
      query: V1Model.getMicrofrontendsConfigForProjectQuery,
      response: {
        200: V1Model.getMicrofrontendsConfigForProjectResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['microfrontends'],
        summary: 'Get microfrontends config for a project',
        description: 'Get the microfrontends config for a project by ID or name.',
        operationId: 'getMicrofrontendsConfigForProject',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/microfrontends/group', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createMicrofrontendsGroupWithApplicationsQuery,
    body: V1Model.createMicrofrontendsGroupWithApplicationsBody,
    response: {
      200: V1Model.createMicrofrontendsGroupWithApplicationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['microfrontends'],
      summary: 'Create a microfrontends group with applications',
      description:
        'Creates a microfrontends group and attaches multiple projects in a single request.',
      operationId: 'createMicrofrontendsGroupWithApplications',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/observability/manage/configuration/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getObservabilityConfigurationProjectsQuery,
    response: {
      200: V1Model.getObservabilityConfigurationProjectsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['observability'],
      summary: 'Lists disabled Observability Plus projects',
      description:
        'Lists the projects that are currently configured as disabled for Observability Plus on a team.',
      operationId: 'getObservabilityConfigurationProjects',
      security: [{ bearerToken: [] }],
    },
  })
  .put(
    '/v1/observability/manage/configuration/projects/:projectIdOrName',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateObservabilityConfigurationProjectParams,
      query: V1Model.updateObservabilityConfigurationProjectQuery,
      body: V1Model.updateObservabilityConfigurationProjectBody,
      response: {
        200: V1Model.updateObservabilityConfigurationProjectResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['observability'],
        summary: 'Updates a disabled Observability Plus project setting',
        description: 'Updates whether Observability Plus is disabled for a single project.',
        operationId: 'updateObservabilityConfigurationProject',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/organizations', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.listOrganizationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'List Organizations',
      description:
        "List the organizations where the authenticated user holds the OrgAdmin or OrgViewer permission on the organization's root or backing team — the same criteria as GET /v1/organizations/:organizationId/teams. A token without user scope, such as a team SSO session, lists only the organizations where it is authenticated to at least one team of the organization: the root team, the backing team, or a child team. This endpoint is in private beta. Contact your Vercel account team for access.",
      operationId: 'listOrganizations',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/organizations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createOrganizationQuery,
    body: V1Model.createOrganizationBody,
    response: {
      202: 'Organization',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'Create an Organization',
      description:
        'Create a new Organization. This endpoint is in private beta. Contact your Vercel account team for access.',
      operationId: 'createOrganization',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/organizations/:organizationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrganizationParams,
    query: V1Model.getOrganizationQuery,
    response: {
      200: 'Organization',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'Get an Organization',
      description:
        'Get a single organization by ID or slug. This endpoint is in private beta. Contact your Vercel account team for access.',
      operationId: 'getOrganization',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/organizations/:organizationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateOrganizationParams,
    body: V1Model.updateOrganizationBody,
    response: {
      200: 'Organization',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'Update an Organization',
      description:
        "Update an organization's slug, name, or avatar. Upload avatar images through the existing files API before setting their hash. The organization avatar is independent of the root team's avatar. This endpoint is in private beta. Contact your Vercel account team for access.",
      operationId: 'updateOrganization',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/organizations/:organizationId/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listOrganizationTeamsParams,
    query: V1Model.listOrganizationTeamsQuery,
    response: {
      200: V1Model.listOrganizationTeamsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'List Organization Teams',
      description:
        "List up to 100 teams in an organization, each enriched with the team's slug, name, and avatar. Set `includeMemberCount` to include counts that include pending memberships and organization Directory Sync grants, while excluding suppressed memberships and email invitations without a membership record. Teams whose underlying record no longer exists are omitted, so a page may contain fewer teams than the page size (or be empty) while still returning a `cursor`; paginate until `cursor` is absent. This endpoint is in private beta. Contact your Vercel account team for access.",
      operationId: 'listOrganizationTeams',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/organizations/:organizationId/teams', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addOrganizationTeamParams,
    body: V1Model.addOrganizationTeamBody,
    response: {
      200: 'OrganizationTeam',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'Create or Add Team to Organization',
      description:
        'Create a new team under an organization, or add an existing team. `mode: "create"` creates a brand-new child team from `slug` + `name` — a platform child by default, or an enterprise child (billed on the organization root\'s flex subscription) when `billingPlan: "enterprise"` is supplied. `mode: "link"` links an existing team identified by `teamId` or `slug`. The request must state the child\'s billing profile in `billingPlan`: `enterprise` or `platform`. Both modes respond with the resulting organization-team link. This endpoint is in private beta. Contact your Vercel account team for access.',
      operationId: 'addOrganizationTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/organizations/:organizationId/teams/:targetTeamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeOrganizationTeamParams,
    response: {
      200: V1Model.removeOrganizationTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'Delete Team from Organization',
      description:
        'Delete a team from an organization. This endpoint is in private beta. Contact your Vercel account team for access.',
      operationId: 'removeOrganizationTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .put(
    '/v1/organizations/:organizationId/teams/:targetTeamId/dsync',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putOrganizationTeamDsyncParams,
      query: V1Model.putOrganizationTeamDsyncQuery,
      body: V1Model.putOrganizationTeamDsyncBody,
      response: {
        200: V1Model.putOrganizationTeamDsyncResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        412: t.Void(),
      },
      detail: {
        tags: ['organizations'],
        summary: 'Update Organization Team Directory Sync Mode',
        description:
          "Select whether one Organization team's memberships are governed by the Organization's Directory Sync or by the team's own directory. The team's own directory connection is kept either way. The root team can follow the Organization's Directory Sync only when no group grants OrgAdmin or at least one OrgAdmin group also grants the Owner role on it. A change of the root team that would leave it without an owner, or take the Owner role on it from the acting admin, is refused with `organization_lockout` unless `overrideLockout` is set.",
        operationId: 'putOrganizationTeamDsync',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/organizations/:organizationId/dsync/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listOrganizationDsyncGroupsParams,
    query: V1Model.listOrganizationDsyncGroupsQuery,
    response: {
      200: V1Model.listOrganizationDsyncGroupsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'List Organization Directory Sync Groups',
      description:
        "List the groups in an organization's Identity Provider directory, along with their Directory Sync group configuration when one exists.",
      operationId: 'listOrganizationDsyncGroups',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/organizations/:organizationId/dsync/groups/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrganizationDsyncGroupParams,
    query: V1Model.getOrganizationDsyncGroupQuery,
    response: {
      200: 'OrganizationDirectorySyncGroup',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['organizations'],
      summary: 'Get Organization Directory Sync Group',
      description:
        "Get one group from the organization's Identity Provider directory, joined with its Directory Sync group configuration when one exists.",
      operationId: 'getOrganizationDsyncGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .put(
    '/v1/organizations/:organizationId/dsync/groups/:groupId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.putOrganizationDsyncGroupParams,
      query: V1Model.putOrganizationDsyncGroupQuery,
      headers: V1Model.putOrganizationDsyncGroupHeaders,
      body: V1Model.putOrganizationDsyncGroupBody,
      response: {
        200: 'OrganizationDirectorySyncGroup',
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        412: t.Void(),
        428: t.Void(),
      },
      detail: {
        tags: ['organizations'],
        summary: 'Create or Replace Organization Directory Sync Group Configuration',
        description:
          "Create or replace one organization's Directory Sync group configuration. The directory starts syncing when at least one group grants OrgAdmin. A group that grants OrgAdmin must also grant the Owner role on the organization's root team, as its default role or for that team. A save that would leave the root team without an owner, or take the Owner role on it from the acting admin, is refused with `organization_lockout` unless `overrideLockout` is set.",
        operationId: 'putOrganizationDsyncGroup',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .delete(
    '/v1/organizations/:organizationId/dsync/groups/:groupId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteOrganizationDsyncGroupParams,
      query: V1Model.deleteOrganizationDsyncGroupQuery,
      headers: V1Model.deleteOrganizationDsyncGroupHeaders,
      response: {
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        412: t.Void(),
        428: t.Void(),
      },
      detail: {
        tags: ['organizations'],
        summary: 'Delete Organization Directory Sync Group Configuration',
        description:
          "Delete one organization's Directory Sync group configuration. The last group granting OrgAdmin cannot be removed. A deletion that would leave the root team without an owner, or take the Owner role on it from the acting admin, is refused with `organization_lockout` unless `overrideLockout` is set.",
        operationId: 'deleteOrganizationDsyncGroup',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/projects/:projectIdOrName/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectMembersParams,
    query: V1Model.getProjectMembersQuery,
    response: {
      200: V1Model.getProjectMembersResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projectMembers'],
      summary: 'List project members',
      description: 'Lists all members of a project.',
      operationId: 'getProjectMembers',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addProjectMemberParams,
    query: V1Model.addProjectMemberQuery,
    body: V1Model.addProjectMemberBody,
    response: {
      200: V1Model.addProjectMemberResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projectMembers'],
      summary: 'Adds a new member to a project.',
      description: 'Adds a new member to the project.',
      operationId: 'addProjectMember',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/projects/:projectIdOrName/members/:uid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeProjectMemberParams,
    query: V1Model.removeProjectMemberQuery,
    response: {
      200: V1Model.removeProjectMemberResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projectMembers'],
      summary: 'Remove a Project Member',
      description: 'Remove a member from a specific project',
      operationId: 'removeProjectMember',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/routes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRoutesParams,
    query: V1Model.getRoutesQuery,
    response: {
      200: V1Model.getRoutesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Get project routing rules',
      description:
        'Get the routing rules for a project. Supports searching by name/ID/pattern, filtering by route type, and diffing staged changes against production.',
      operationId: 'getRoutes',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/v1/projects/:projectIdOrName/routes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.stageRoutesParams,
    query: V1Model.stageRoutesQuery,
    body: V1Model.stageRoutesBody,
    response: {
      200: V1Model.stageRoutesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Stage routing rules',
      description:
        'Stage routing rules for a project. Set `overwrite` to true to replace all existing rules, or omit it to merge with existing rules by ID. Returns the new staged version.',
      operationId: 'stageRoutes',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/routes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addRouteParams,
    query: V1Model.addRouteQuery,
    body: V1Model.addRouteBody,
    response: {
      200: V1Model.addRouteResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Add a routing rule',
      description:
        'Add a single routing rule to a project at a specified position. Defaults to the end of the list if no position is provided. The route is enabled by default. Stages a new version with the added route.',
      operationId: 'addRoute',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/projects/:projectIdOrName/routes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteRoutesParams,
    query: V1Model.deleteRoutesQuery,
    body: V1Model.deleteRoutesBody,
    response: {
      200: V1Model.deleteRoutesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Delete routing rules',
      description:
        'Delete one or more routing rules from a project by ID. Stages a new version with the routes removed.',
      operationId: 'deleteRoutes',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/projects/:projectIdOrName/routes/:routeId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.editRouteParams,
    query: V1Model.editRouteQuery,
    body: V1Model.editRouteBody,
    response: {
      200: V1Model.editRouteResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Edit a routing rule',
      description:
        'Replace a routing rule identified by its ID, or restore it from the current production version. Stages a new version with the modified route.',
      operationId: 'editRoute',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/routes/generate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.generateRouteParams,
    query: V1Model.generateRouteQuery,
    body: V1Model.generateRouteBody,
    response: {
      200: V1Model.generateRouteResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Generate a routing rule from natural language',
      description:
        'Generate a routing rule configuration from a natural language description. Returns a suggested route configuration that can be reviewed and saved.',
      operationId: 'generateRoute',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/routes/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRouteVersionsParams,
    query: V1Model.getRouteVersionsQuery,
    response: {
      200: V1Model.getRouteVersionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Get routing rule version history',
      description:
        "Get the version history for a project's routing rules. Returns the staging version (if one exists) followed by production versions, most recent first. The staging version has `isStaging: true` and the current production version has `isLive: true`.",
      operationId: 'getRouteVersions',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/routes/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRouteVersionsParams,
    query: V1Model.updateRouteVersionsQuery,
    body: V1Model.updateRouteVersionsBody,
    response: {
      200: V1Model.updateRouteVersionsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['project-routes'],
      summary: 'Promote, restore, or discard a routing rule version',
      description:
        'Promote staged routing rules to production, restore a previous production version, or discard staged changes. - `promote`: Publishes the staging version to production. - `restore`: Rolls back to a previous production version. - `discard`: Removes the staging version without publishing.',
      operationId: 'updateRouteVersions',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/traces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getProjectTraceQuery,
    response: {
      200: V1Model.getProjectTraceResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Get a project trace by request ID',
      description: 'Returns the OTEL trace for a given Vercel CLI request.',
      operationId: 'getProjectTrace',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/token', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectTokenParams,
    query: V1Model.getProjectTokenQuery,
    body: V1Model.getProjectTokenBody,
    response: {
      200: V1Model.getProjectTokenResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Generate a project OIDC token',
      description: 'Generates an OIDC token for the project and returns it.',
      operationId: 'getProjectToken',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/traces/session', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createTraceSessionQuery,
    body: V1Model.createTraceSessionBody,
    response: {
      200: V1Model.createTraceSessionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create a trace session token for a deployment',
      description:
        'Mints a short-lived HS256 JWT scoped to a deployment hostname. The Vercel CLI presents this JWT to the Vercel proxy on requests it wants traced.',
      operationId: 'createTraceSession',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/avatar', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.uploadProjectAvatarParams,
    query: V1Model.uploadProjectAvatarQuery,
    body: V1Model.uploadProjectAvatarBody,
    response: {
      200: V1Model.uploadProjectAvatarResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      413: t.Void(),
      415: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Upload a project avatar',
      description:
        "Upload an image as the avatar of the project identified by `idOrName`. The request body is the raw bytes of a JPG, PNG, or SVG image; the `Content-Type` header must declare which. SVG payloads are sanitized and optimized server-side before storage. The final SHA-1 of the stored bytes becomes the project's `avatar` value. The actual upload pipeline (validation, sanitization, S3 write, conditional `updateProject`, and event emission) lives in the shared `@api/project-avatar-upload` helper so it can be reused by background workers.",
      operationId: 'uploadProjectAvatar',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/projects/:projectIdOrName/avatar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProjectAvatarParams,
    query: V1Model.deleteProjectAvatarQuery,
    response: {
      200: V1Model.deleteProjectAvatarResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Delete a project avatar',
      description:
        'Remove the avatar of the project identified by `idOrName`. Deletes the chosen avatar field so the next production deploy can run auto-detection again. Does not delete the stored image.',
      operationId: 'deleteProjectAvatar',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/projects/:projectIdOrName/shared-connect-links', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateStaticIpsParams,
    query: V1Model.updateStaticIpsQuery,
    body: V1Model.updateStaticIpsBody,
    response: {
      200: V1Model.updateStaticIpsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['networking', 'static-ips'],
      summary: 'Configures Static IPs for a project',
      description: 'Allows configuring Static IPs for a project',
      operationId: 'updateStaticIps',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/domains/:domain/move', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.moveProjectDomainParams,
    query: V1Model.moveProjectDomainQuery,
    body: V1Model.moveProjectDomainBody,
    response: {
      200: V1Model.moveProjectDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Move a project domain',
      description:
        "Move one project's domain to another project. Also allows the move of all redirects pointed to that domain in the same project.",
      operationId: 'moveProjectDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/env/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProjectEnvParams,
    query: V1Model.getProjectEnvQuery,
    response: {
      200: V1Model.getProjectEnvResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Retrieve the decrypted value of an environment variable of a project by id',
      description: 'Retrieve the environment variable for a given project.',
      operationId: 'getProjectEnv',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/projects/:projectIdOrName/env', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.batchRemoveProjectEnvParams,
    query: V1Model.batchRemoveProjectEnvQuery,
    body: V1Model.batchRemoveProjectEnvBody,
    response: {
      200: V1Model.batchRemoveProjectEnvResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Batch remove environment variables',
      description:
        'Delete multiple environment variables for a given project in a single batch operation.',
      operationId: 'batchRemoveProjectEnv',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/rolling-release/billing', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRollingReleaseBillingStatusParams,
    query: V1Model.getRollingReleaseBillingStatusQuery,
    response: {
      200: V1Model.getRollingReleaseBillingStatusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['rolling-release'],
      summary: 'Get rolling release billing status',
      description:
        'Get the Rolling Releases billing status for a project. The team level billing status is used to determine if the project can be configured for rolling releases.',
      operationId: 'getRollingReleaseBillingStatus',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/rolling-release/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRollingReleaseConfigParams,
    query: V1Model.getRollingReleaseConfigQuery,
    response: {
      200: V1Model.getRollingReleaseConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['rolling-release'],
      summary: 'Get rolling release configuration',
      description:
        'Get the Rolling Releases configuration for a project. The project-level config is simply a template that will be used for any future rolling release, and not the configuration for any active rolling release.',
      operationId: 'getRollingReleaseConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/projects/:projectIdOrName/rolling-release/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteRollingReleaseConfigParams,
    query: V1Model.deleteRollingReleaseConfigQuery,
    response: {
      200: V1Model.deleteRollingReleaseConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['rolling-release'],
      summary: 'Delete rolling release configuration',
      description:
        "Disable Rolling Releases for a project means that future deployments will not undergo a rolling release. Changing the config never alters a rollout that's already in-flight—it only affects the next production deployment. If you want to also stop the current rollout, call this endpoint to disable the feature, and then call either the /complete or /abort endpoint.",
      operationId: 'deleteRollingReleaseConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/projects/:projectIdOrName/rolling-release/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateRollingReleaseConfigParams,
    query: V1Model.updateRollingReleaseConfigQuery,
    response: {
      200: V1Model.updateRollingReleaseConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['rolling-release'],
      summary: 'Update the rolling release settings for the project',
      description:
        'Update (or disable) Rolling Releases for a project. When disabling with the resolve-on-disable feature flag enabled, any active rolling release document is resolved using the disableRolloutAction parameter: "abort" to roll back (default), or "complete" to promote the canary to production. When enabling or updating config, changes only affect the next production deployment and do not alter a rollout that\'s already in-flight. Note: Enabling Rolling Releases automatically enables skew protection on the project with the default value if it wasn\'t configured already.',
      operationId: 'updateRollingReleaseConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/rolling-release', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRollingReleaseParams,
    query: V1Model.getRollingReleaseQuery,
    response: {
      200: V1Model.getRollingReleaseResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['rolling-release'],
      summary: 'Get the active rolling release information for a project',
      description:
        'Return the Rolling Release for a project, regardless of whether the rollout is active, aborted, or completed. If the feature is enabled but no deployment has occurred yet, null will be returned.',
      operationId: 'getRollingRelease',
      security: [{ bearerToken: [] }],
    },
  })
  .post(
    '/v1/projects/:projectIdOrName/rolling-release/approve-stage',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.approveRollingReleaseStageParams,
      query: V1Model.approveRollingReleaseStageQuery,
      body: V1Model.approveRollingReleaseStageBody,
      response: {
        200: V1Model.approveRollingReleaseStageResponse200,
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        410: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['rolling-release'],
        summary: 'Update the active rolling release to the next stage for a project',
        description:
          'Advance a rollout to the next stage. This is only needed when rolling releases is configured to require manual approval.',
        operationId: 'approveRollingReleaseStage',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .post('/v1/projects/:projectIdOrName/rolling-release/start', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.startRollingReleaseParams,
    query: V1Model.startRollingReleaseQuery,
    body: V1Model.startRollingReleaseBody,
    response: {
      200: V1Model.startRollingReleaseResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['rolling-release'],
      summary: 'Start a rolling release for the project',
      description:
        'Start a rolling release for a deployment. If a rolling release is already active for the same canary deployment, returns the current state without side effects.',
      operationId: 'startRollingRelease',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/rolling-release/complete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.completeRollingReleaseParams,
    query: V1Model.completeRollingReleaseQuery,
    body: V1Model.completeRollingReleaseBody,
    response: {
      200: V1Model.completeRollingReleaseResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['rolling-release'],
      summary: 'Complete the rolling release for the project',
      description:
        'Force-complete a Rolling Release. The canary deployment will begin serving 100% of the traffic.',
      operationId: 'completeRollingRelease',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/projects/:projectIdOrName/protection-bypass', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateProjectProtectionBypassParams,
    query: V1Model.updateProjectProtectionBypassQuery,
    body: V1Model.updateProjectProtectionBypassBody,
    response: {
      200: V1Model.updateProjectProtectionBypassResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Update Protection Bypass for Automation',
      description: 'Update the deployment protection automation bypass for a project',
      operationId: 'updateProjectProtectionBypass',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/rollback/:deploymentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.requestRollbackParams,
    query: V1Model.requestRollbackQuery,
    response: {
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Point production traffic to a previous production deployment by ID',
      description: 'Allows users to rollback to a deployment.',
      operationId: 'requestRollback',
      security: [{ bearerToken: [] }],
    },
  })
  .patch(
    '/v1/projects/:projectIdOrName/rollback/:deploymentId/update-description',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateProjectsByProjectIdRollbackByDeploymentIdUpdateDescriptionParams,
      body: V1Model.updateProjectsByProjectIdRollbackByDeploymentIdUpdateDescriptionBody,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        422: t.Void(),
      },
      detail: {
        tags: ['projects'],
        summary: 'Updates the description for a rollback',
        description:
          'Updates the reason for a rollback, without changing the rollback status itself.',
        operationId: 'updateProjectsByProjectIdRollbackByDeploymentIdUpdateDescription',
      },
    },
  )
  .patch('/v1/projects/:projectIdOrName/microfrontends', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateMicrofrontendsParams,
    query: V1Model.updateMicrofrontendsQuery,
    body: V1Model.updateMicrofrontendsBody,
    response: {
      200: V1Model.updateMicrofrontendsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Update the microfrontends settings',
      description: 'Update the microfrontends settings for a project.',
      operationId: 'updateMicrofrontends',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/projects/:projectIdOrName/promote/aliases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listPromoteAliasesParams,
    query: V1Model.listPromoteAliasesQuery,
    response: {
      200: V1Model.listPromoteAliasesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Gets a list of aliases with status for the current promote',
      description:
        'Get a list of aliases related to the last promote request with their mapping status',
      operationId: 'listPromoteAliases',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/pause', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.pauseProjectParams,
    query: V1Model.pauseProjectQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Pause a project',
      description:
        'Pause a project by passing its project `id` in the URL. If the project does not exist given the id then the request will fail with 400 status code. If the project disables auto assigning custom production domains and blocks the active Production Deployment then the request will return with 200 status code.',
      operationId: 'pauseProject',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/projects/:projectIdOrName/unpause', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.unpauseProjectParams,
    query: V1Model.unpauseProjectQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Unpause a project',
      description:
        'Unpause a project by passing its project `id` in the URL. If the project does not exist given the id then the request will fail with 400 status code. If the project enables auto assigning custom production domains and unblocks the active Production Deployment then the request will return with 200 status code.',
      operationId: 'unpauseProject',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/security/attack-mode', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.updateAttackChallengeModeQuery,
    body: V1Model.updateAttackChallengeModeBody,
    response: {
      200: V1Model.updateAttackChallengeModeResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Update Attack Challenge mode',
      description:
        'Update the setting for determining if the project has Attack Challenge mode enabled.',
      operationId: 'updateAttackChallengeMode',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/security/firewall/config', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getSecurityFirewallConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Returns activated WAF config',
      description: 'Lists WAF configs for a project',
      operationId: 'getSecurityFirewallConfig',
    },
  })
  .put('/v1/security/firewall/config', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.putFirewallConfigQuery,
    body: V1Model.putFirewallConfigBody,
    response: {
      200: V1Model.putFirewallConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Put Firewall Configuration',
      description:
        'Set the firewall configuration to provided rules and settings. Creates or overwrite the existing firewall configuration.',
      operationId: 'putFirewallConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/security/firewall/config', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.updateFirewallConfigQuery,
    body: V1Model.updateFirewallConfigBody,
    response: {
      200: V1Model.updateFirewallConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Update Firewall Configuration',
      description: 'Process updates to modify the existing firewall config for a project',
      operationId: 'updateFirewallConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/security/firewall/config/:configVersion', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getFirewallConfigParams,
    query: V1Model.getFirewallConfigQuery,
    response: {
      200: V1Model.getFirewallConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Read Firewall Configuration',
      description:
        'Retrieve the specified firewall configuration for a project. The deployed configVersion will be `active`',
      operationId: 'getFirewallConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/security/firewall/config/:configVersion', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSecurityFirewallConfigByConfigVersionParams,
    response: {
      204: V1Model.deleteSecurityFirewallConfigByConfigVersionResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Returns activated WAF config',
      description: 'Promotes a draft WAF config to an active config',
      operationId: 'deleteSecurityFirewallConfigByConfigVersion',
    },
  })
  .post('/v1/security/firewall/config/:configVersion/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.createSecurityFirewallConfigByConfigVersionActivateParams,
    response: {
      200: V1Model.createSecurityFirewallConfigByConfigVersionActivateResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Returns activated WAF config',
      description: 'Promotes a draft WAF config to an active config',
      operationId: 'createSecurityFirewallConfigByConfigVersionActivate',
    },
  })
  .get('/v1/security/firewall/attack-status', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getActiveAttackStatusQuery,
    response: {
      200: V1Model.getActiveAttackStatusResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Read active attack data',
      description: 'Retrieve active attack data within the last N days (default: 1 day)',
      operationId: 'getActiveAttackStatus',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/security/firewall/bypass', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBypassIpQuery,
    response: {
      200: V1Model.getBypassIpResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Read System Bypass',
      description: 'Retrieve the system bypass rules configured for the specified project',
      operationId: 'getBypassIp',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/security/firewall/bypass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.addBypassIpQuery,
    body: V1Model.addBypassIpBody,
    response: {
      200: V1Model.addBypassIpResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Create System Bypass Rule',
      description: 'Create new system bypass rules',
      operationId: 'addBypassIp',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/security/firewall/bypass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.removeBypassIpQuery,
    body: V1Model.removeBypassIpBody,
    response: {
      200: V1Model.removeBypassIpResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Remove System Bypass Rule',
      description: 'Remove system bypass rules',
      operationId: 'removeBypassIp',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/security/firewall/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getSecurityFirewallEventsQuery,
    response: {
      200: V1Model.getSecurityFirewallEventsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Read Firewall Actions by Project',
      description:
        "Retrieve firewall actions for a project Rule names are resolved against the project's *current* active firewall configuration and the team's active rulesets, so a rule that has since been renamed reports its new name and one that has been deleted reports `null`. System rules such as `sys_dos_mitigation` and `ip_blocking` have no configured name and always report `null`. Filters (`ip`, `isActive`, `action`, `actionType`, `ruleKind`, `ruleId`, `hosts`) are ANDed across params and ORed within a repeated param. They are applied to the policies before `limit`/`cursor`, so pages only count matching policies. A policy with no matching requests yields no action row, so a page can hold fewer than `limit` actions; only `pagination.next` signals the end. A `cursor` is only valid with the filters it was issued for.",
      operationId: 'getSecurityFirewallEvents',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/security/firewall/events/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getSecurityFirewallEventsSummaryQuery,
    response: {
      200: V1Model.getSecurityFirewallEventsSummaryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Read Firewall Actions Summary by Project',
      description:
        'Aggregate counts over the firewall actions matched by the same filters as `GET /v1/security/firewall/events`, without fetching any rows. Counts are of policies (mitigations), including ones that matched no requests.',
      operationId: 'getSecurityFirewallEventsSummary',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/security/firewall/config/generate-rule', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.generateFirewallRuleQuery,
    response: {
      200: V1Model.generateFirewallRuleResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      408: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['security'],
      summary: 'Generate a firewall rule from natural language',
      description: 'Generate a firewall rule from a natural language description.',
      operationId: 'generateFirewallRule',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/storage/stores/integration/direct', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createIntegrationStoreDirectQuery,
    body: V1Model.createIntegrationStoreDirectBody,
    response: {
      200: V1Model.createIntegrationStoreDirectResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['integrations'],
      summary: 'Create integration store (free and paid plans)',
      description:
        'Creates an integration store with automatic billing plan handling. For free resources, omit `billingPlanId` to auto-discover free plans. For paid resources, provide a `billingPlanId` from the billing plans endpoint.',
      operationId: 'createIntegrationStoreDirect',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams/:teamId/request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.requestAccessToTeamParams,
    body: V1Model.requestAccessToTeamBody,
    response: {
      200: V1Model.requestAccessToTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Request access to a team',
      description:
        'Request access to a team as a member. An owner has to approve the request. Only 100 users can request access to a team at the same time. Organization-directory access must be granted through the directory administrator.',
      operationId: 'requestAccessToTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/teams/:teamId/request/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTeamAccessRequestParams,
    response: {
      200: V1Model.getTeamAccessRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Get access request status',
      description:
        "Check the status of a join request. It'll respond with a 404 if the request has been declined or enabled directory reads suppress access. If no `userId` path segment was provided, this endpoint will instead return the status of the authenticated user.",
      operationId: 'getTeamAccessRequest',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams/:teamId/members/teams/join', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.joinTeamParams,
    body: V1Model.joinTeamBody,
    response: {
      200: V1Model.joinTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Join a team',
      description: 'Join a team with a provided invite code or team ID.',
      operationId: 'joinTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/teams/:teamId/members/:uid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeTeamMemberParams,
    query: V1Model.removeTeamMemberQuery,
    response: {
      200: V1Model.removeTeamMemberResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Remove a Team Member',
      description:
        "Remove a Team Member from the Team, or dismiss a user that requested access, or leave a team. Organization-directory-managed access must be removed through the organization's identity provider; local removal returns `organization_directory_managed`. Directory Sync members can be removed when their directory email is absent or does not match the user's primary or verified secondary emails. Removing or leaving is refused when it would leave the Team's organization without an organization admin.",
      operationId: 'removeTeamMember',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/teams/:teamId/members/:uid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTeamMemberParams,
    body: V1Model.updateTeamMemberBody,
    response: {
      200: V1Model.updateTeamMemberResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Update a Team Member',
      description:
        "Update the membership of a Team Member on the Team specified by `teamId`, such as changing the _role_ of the member, or confirming a request to join the Team for an unconfirmed member. Organization-directory-managed team access and roles must be changed through the organization's identity provider. Unsupported changes return `organization_directory_managed`; supported local assignments remain editable. A pending membership superseded by Directory Sync cannot receive direct v0 roles. The authenticated user must be an `OWNER` of the Team. An update that would leave the Team's organization without an organization admin is refused.",
      operationId: 'updateTeamMember',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.createTeamBody,
    response: {
      200: V1Model.createTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Create a Team',
      description:
        'Create a new Team under your account. You need to send a POST request with the desired Team slug, and optionally the Team name.',
      operationId: 'createTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/teams/:teamId/dsync-roles', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.postTeamDsyncRolesParams,
    query: V1Model.postTeamDsyncRolesQuery,
    body: V1Model.postTeamDsyncRolesBody,
    response: {
      200: V1Model.postTeamDsyncRolesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Update Team Directory Sync Role Mappings',
      description:
        'Update the Directory Sync role mappings for a Team. This endpoint allows updating the mapping between directory groups and team roles or access groups.',
      operationId: 'postTeamDsyncRoles',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/teams/:teamId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTeamParams,
    query: V1Model.deleteTeamQuery,
    body: V1Model.deleteTeamBody,
    response: {
      200: V1Model.deleteTeamResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Delete a Team',
      description:
        'Delete a team under your account. You need to send a `DELETE` request with the desired team `id`. An optional array of reasons for deletion may also be sent. Enterprise teams can only be deleted in test billing mode and when not linked to an organization. Enterprise children of an organization cannot be deleted.',
      operationId: 'deleteTeam',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/teams/:teamId/invites/:inviteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTeamInviteCodeParams,
    response: {
      200: V1Model.deleteTeamInviteCodeResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Delete a Team invite code',
      description: 'Delete an active Team invite code.',
      operationId: 'deleteTeamInviteCode',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/teams/:teamId/microfrontends/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteMicrofrontendsGroupParams,
    query: V1Model.deleteMicrofrontendsGroupQuery,
    response: {
      200: V1Model.deleteMicrofrontendsGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Delete a microfrontends group',
      description: 'Deletes a microfrontends group from the team associated with the group ID.',
      operationId: 'deleteMicrofrontendsGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/teams/:teamId/microfrontends/:groupId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateMicrofrontendsGroupParams,
    query: V1Model.updateMicrofrontendsGroupQuery,
    body: V1Model.updateMicrofrontendsGroupBody,
    response: {
      200: V1Model.updateMicrofrontendsGroupResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['teams'],
      summary: 'Update a microfrontends group',
      description: "Updates a microfrontends group's settings.",
      operationId: 'updateMicrofrontendsGroup',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.requestDeleteBody,
    response: {
      202: V1Model.requestDeleteResponse202,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'Delete User Account',
      description:
        'Initiates the deletion process for the currently authenticated User, by sending a deletion confirmation email. The email contains a link that the user needs to visit in order to proceed with the deletion process.',
      operationId: 'requestDelete',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vcr/repository', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.listRepositoriesQuery,
    response: {
      200: 'VcrRepositoryList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'List repositories',
      description: 'List container registry repositories for a project.',
      operationId: 'listRepositories',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/vcr/repository', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createRepositoryQuery,
    body: V1Model.createRepositoryBody,
    response: {
      200: V1Model.createRepositoryResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Create a repository',
      description: 'Create a container registry repository for a project.',
      operationId: 'createRepository',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vcr/repository/:idOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRepositoryParams,
    query: V1Model.getRepositoryQuery,
    response: {
      200: V1Model.getRepositoryResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Get a repository',
      description: 'Fetch a container registry repository for a project by ID or name.',
      operationId: 'getRepository',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/vcr/repository/:idOrName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteRepositoryParams,
    query: V1Model.deleteRepositoryQuery,
    response: {
      202: V1Model.deleteRepositoryResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Delete a repository',
      description:
        'Schedule a repository for deletion. The repository is marked so it disappears from list/get immediately; subscriber-vcr reclaims every image (manifests, blobs, tags and rows) and finally deletes the repository row asynchronously via the VcrRepositoryRemoved event.',
      operationId: 'deleteRepository',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vcr/repository/:idOrName/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listRepositoryImagesParams,
    query: V1Model.listRepositoryImagesQuery,
    response: {
      200: 'VcrImageList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'List repository images',
      description: 'List images for a container registry repository, including their tags.',
      operationId: 'listRepositoryImages',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vcr/repository/:idOrName/permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listRepositoryPermissionsParams,
    query: V1Model.listRepositoryPermissionsQuery,
    response: {
      200: 'VcrRepositoryPermissionList',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'List repository permissions',
      description: 'List the teams a VCR repository is shared with.',
      operationId: 'listRepositoryPermissions',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/vcr/repository/:idOrName/permissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addRepositoryPermissionParams,
    query: V1Model.addRepositoryPermissionQuery,
    body: V1Model.addRepositoryPermissionBody,
    response: {
      200: V1Model.addRepositoryPermissionResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Add a repository permission',
      description:
        'Grant a team access to a VCR repository. Sharing applies to the whole repository.',
      operationId: 'addRepositoryPermission',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/vcr/repository/:idOrName/permissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.removeRepositoryPermissionParams,
    query: V1Model.removeRepositoryPermissionQuery,
    body: V1Model.removeRepositoryPermissionBody,
    response: {
      204: V1Model.removeRepositoryPermissionResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Remove a repository permission',
      description: "Revoke a team's access to a VCR repository.",
      operationId: 'removeRepositoryPermission',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/vcr/repository/:idOrName/permissions/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clearRepositoryPermissionsParams,
    query: V1Model.clearRepositoryPermissionsQuery,
    response: {
      204: V1Model.clearRepositoryPermissionsResponse204,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Clear all repository permissions',
      description:
        "Revoke every team's access to a VCR repository. Clearing an unshared repository is a no-op.",
      operationId: 'clearRepositoryPermissions',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vcr/repository/:idOrName/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listRepositoryTagsParams,
    query: V1Model.listRepositoryTagsQuery,
    response: {
      200: V1Model.listRepositoryTagsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'List repository tags',
      description: "List a repository's tags.",
      operationId: 'listRepositoryTags',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vcr/repository/:idOrName/tags/:tag', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRepositoryTagParams,
    query: V1Model.getRepositoryTagQuery,
    response: {
      200: V1Model.getRepositoryTagResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Get a repository tag',
      description:
        "Fetch a single tag from a repository, including the backing image's metadata and VHS-readiness status.",
      operationId: 'getRepositoryTag',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vcr/repository/:idOrName/images/:imageIdOrDigest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getRepositoryImageParams,
    query: V1Model.getRepositoryImageQuery,
    response: {
      200: V1Model.getRepositoryImageResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Get a repository image',
      description:
        'Fetch an individual image from a repository, including its tags and Dockerfile history entries with discriminated layer details for UI rendering. The image may be addressed by its internal id (`image_...`) or by its manifest digest (`sha256:...`).',
      operationId: 'getRepositoryImage',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/vcr/repository/:idOrName/images/:imageIdOrDigest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteRepositoryImageParams,
    query: V1Model.deleteRepositoryImageQuery,
    response: {
      202: V1Model.deleteRepositoryImageResponse202,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['vcr'],
      summary: 'Delete a repository image',
      description:
        'Schedule an image for deletion. The image is marked so it disappears from list/get immediately; subscriber-vcr reclaims the manifest, blobs, tags and row asynchronously via the VcrManifestRemoved event.',
      operationId: 'deleteRepositoryImage',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vercel-ci/repository-settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getVercelCiRepositorySettingsQuery,
    response: {
      200: V1Model.getVercelCiRepositorySettingsResponse200,
      400: t.Void(),
      401: V1Model.getVercelCiRepositorySettingsResponse401,
      403: V1Model.getVercelCiRepositorySettingsResponse403,
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: V1Model.getVercelCiRepositorySettingsResponse429,
      500: V1Model.getVercelCiRepositorySettingsResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Get Vercel CI settings for a connected repository',
      description: 'Get Repository Settings',
      operationId: 'getVercelCiRepositorySettings',
      security: [{ bearerToken: [] }],
    },
  })
  .patch('/v1/vercel-ci/repository-settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.updateVercelCiRepositorySettingsQuery,
    body: V1Model.updateVercelCiRepositorySettingsBody,
    response: {
      200: V1Model.updateVercelCiRepositorySettingsResponse200,
      400: t.Void(),
      401: V1Model.updateVercelCiRepositorySettingsResponse401,
      403: V1Model.updateVercelCiRepositorySettingsResponse403,
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: V1Model.updateVercelCiRepositorySettingsResponse429,
      500: V1Model.updateVercelCiRepositorySettingsResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Enable or disable Vercel CI for a connected repository',
      description: 'Update Repository Settings',
      operationId: 'updateVercelCiRepositorySettings',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/vercel-ci/task-analyses', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createVercelCiTaskAnalysisQuery,
    body: V1Model.createVercelCiTaskAnalysisBody,
    response: {
      202: V1Model.createVercelCiTaskAnalysisResponse202,
      400: t.Void(),
      401: V1Model.createVercelCiTaskAnalysisResponse401,
      403: V1Model.createVercelCiTaskAnalysisResponse403,
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: V1Model.createVercelCiTaskAnalysisResponse429,
      500: V1Model.createVercelCiTaskAnalysisResponse500,
      503: t.Void(),
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Start an asynchronous Vercel CI task analysis',
      description: 'Create task analysis',
      operationId: 'createVercelCiTaskAnalysis',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vercel-ci/task-analyses/:analysisId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVercelCiTaskAnalysisParams,
    query: V1Model.getVercelCiTaskAnalysisQuery,
    response: {
      200: V1Model.getVercelCiTaskAnalysisResponse200,
      400: t.Void(),
      401: V1Model.getVercelCiTaskAnalysisResponse401,
      403: V1Model.getVercelCiTaskAnalysisResponse403,
      404: t.Void(),
      410: t.Void(),
      429: V1Model.getVercelCiTaskAnalysisResponse429,
      500: V1Model.getVercelCiTaskAnalysisResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Get the current status of a Vercel CI task analysis',
      description: 'Get task analysis',
      operationId: 'getVercelCiTaskAnalysis',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/vercel-ci/task-analyses/:analysisId/pull-request', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createVercelCiTaskConfigurationPullRequestParams,
    query: V1Model.createVercelCiTaskConfigurationPullRequestQuery,
    body: V1Model.createVercelCiTaskConfigurationPullRequestBody,
    response: {
      201: V1Model.createVercelCiTaskConfigurationPullRequestResponse201,
      400: t.Void(),
      401: V1Model.createVercelCiTaskConfigurationPullRequestResponse401,
      403: V1Model.createVercelCiTaskConfigurationPullRequestResponse403,
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: V1Model.createVercelCiTaskConfigurationPullRequestResponse429,
      500: V1Model.createVercelCiTaskConfigurationPullRequestResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Create a GitHub pull request that adds Vercel CI tags for the completed analysis',
      description: 'Create task configuration pull request',
      operationId: 'createVercelCiTaskConfigurationPullRequest',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vercel-ci/task-analyses/:analysisId/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listVercelCiTaskAnalysisTasksParams,
    query: V1Model.listVercelCiTaskAnalysisTasksQuery,
    response: {
      200: V1Model.listVercelCiTaskAnalysisTasksResponse200,
      400: t.Void(),
      401: V1Model.listVercelCiTaskAnalysisTasksResponse401,
      403: V1Model.listVercelCiTaskAnalysisTasksResponse403,
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      429: V1Model.listVercelCiTaskAnalysisTasksResponse429,
      500: V1Model.listVercelCiTaskAnalysisTasksResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'List discovered tasks for a completed Vercel CI task analysis',
      description: 'List task analysis tasks',
      operationId: 'listVercelCiTaskAnalysisTasks',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vercel-ci/invocations/:invocationId/attempts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.listVercelCiInvocationAttemptsParams,
    query: V1Model.listVercelCiInvocationAttemptsQuery,
    response: {
      200: V1Model.listVercelCiInvocationAttemptsResponse200,
      400: t.Void(),
      401: V1Model.listVercelCiInvocationAttemptsResponse401,
      403: V1Model.listVercelCiInvocationAttemptsResponse403,
      404: t.Void(),
      410: t.Void(),
      429: V1Model.listVercelCiInvocationAttemptsResponse429,
      500: V1Model.listVercelCiInvocationAttemptsResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'List all attempts for an invocation',
      description: 'List Invocation Attempts',
      operationId: 'listVercelCiInvocationAttempts',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vercel-ci/invocations/:invocationId/tree', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVercelCiInvocationTreeParams,
    query: V1Model.getVercelCiInvocationTreeQuery,
    response: {
      200: V1Model.getVercelCiInvocationTreeResponse200,
      400: t.Void(),
      401: V1Model.getVercelCiInvocationTreeResponse401,
      403: V1Model.getVercelCiInvocationTreeResponse403,
      404: t.Void(),
      410: t.Void(),
      429: V1Model.getVercelCiInvocationTreeResponse429,
      500: V1Model.getVercelCiInvocationTreeResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Get an invocation with its jobs and tasks',
      description:
        'Returns an invocation attempt together with every job definition, its latest job run, and the task definitions and active task runs of that job run. Defaults to the latest attempt when `attempt` is omitted. With `follow=1` the response is a newline-delimited JSON stream: a `{"type":"tree", ...}` event with the full tree is sent immediately and again whenever it changes, and a final `{"type":"end","reason":...}` event is sent when the attempt finishes (`completed`) or the stream reaches its maximum duration (`timeout`), after which clients should reconnect.',
      operationId: 'getVercelCiInvocationTree',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/vercel-ci/invocations/:invocationId/attempts/:attempt', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getVercelCiInvocationParams,
    query: V1Model.getVercelCiInvocationQuery,
    response: {
      200: V1Model.getVercelCiInvocationResponse200,
      400: t.Void(),
      401: V1Model.getVercelCiInvocationResponse401,
      403: V1Model.getVercelCiInvocationResponse403,
      404: t.Void(),
      410: t.Void(),
      429: V1Model.getVercelCiInvocationResponse429,
      500: V1Model.getVercelCiInvocationResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Get a specific invocation attempt',
      description: 'Get Invocation',
      operationId: 'getVercelCiInvocation',
      security: [{ bearerToken: [] }],
    },
  })
  .post(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/retry',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.retryVercelCiInvocationParams,
      query: V1Model.retryVercelCiInvocationQuery,
      response: {
        200: V1Model.retryVercelCiInvocationResponse200,
        400: t.Void(),
        401: V1Model.retryVercelCiInvocationResponse401,
        403: V1Model.retryVercelCiInvocationResponse403,
        404: t.Void(),
        409: t.Void(),
        410: t.Void(),
        429: V1Model.retryVercelCiInvocationResponse429,
        500: V1Model.retryVercelCiInvocationResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'Retry a terminal Vercel CI invocation attempt',
        description: 'Retry Invocation',
        operationId: 'retryVercelCiInvocation',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.listVercelCiJobDefinitionsParams,
      query: V1Model.listVercelCiJobDefinitionsQuery,
      response: {
        200: V1Model.listVercelCiJobDefinitionsResponse200,
        400: t.Void(),
        401: V1Model.listVercelCiJobDefinitionsResponse401,
        403: V1Model.listVercelCiJobDefinitionsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.listVercelCiJobDefinitionsResponse429,
        500: V1Model.listVercelCiJobDefinitionsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'List job definitions for an invocation attempt',
        description: 'List Job Definitions',
        operationId: 'listVercelCiJobDefinitions',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getVercelCiJobDefinitionParams,
      query: V1Model.getVercelCiJobDefinitionQuery,
      response: {
        200: V1Model.getVercelCiJobDefinitionResponse200,
        400: t.Void(),
        401: V1Model.getVercelCiJobDefinitionResponse401,
        403: V1Model.getVercelCiJobDefinitionResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.getVercelCiJobDefinitionResponse429,
        500: V1Model.getVercelCiJobDefinitionResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'Get a specific job definition',
        description: 'Get Job Definition',
        operationId: 'getVercelCiJobDefinition',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.listVercelCiJobRunsParams,
      query: V1Model.listVercelCiJobRunsQuery,
      response: {
        200: V1Model.listVercelCiJobRunsResponse200,
        400: t.Void(),
        401: V1Model.listVercelCiJobRunsResponse401,
        403: V1Model.listVercelCiJobRunsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.listVercelCiJobRunsResponse429,
        500: V1Model.listVercelCiJobRunsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'List all runs for a job definition',
        description: 'List Job Runs',
        operationId: 'listVercelCiJobRuns',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getVercelCiJobRunParams,
      query: V1Model.getVercelCiJobRunQuery,
      response: {
        200: V1Model.getVercelCiJobRunResponse200,
        400: t.Void(),
        401: V1Model.getVercelCiJobRunResponse401,
        403: V1Model.getVercelCiJobRunResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.getVercelCiJobRunResponse429,
        500: V1Model.getVercelCiJobRunResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'Get a specific job run attempt',
        description: 'Get Job Run',
        operationId: 'getVercelCiJobRun',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/task-definitions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.listVercelCiTaskDefinitionsParams,
      query: V1Model.listVercelCiTaskDefinitionsQuery,
      response: {
        200: V1Model.listVercelCiTaskDefinitionsResponse200,
        400: t.Void(),
        401: V1Model.listVercelCiTaskDefinitionsResponse401,
        403: V1Model.listVercelCiTaskDefinitionsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.listVercelCiTaskDefinitionsResponse429,
        500: V1Model.listVercelCiTaskDefinitionsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'List all task definitions for a job run',
        description: 'List Task Definitions',
        operationId: 'listVercelCiTaskDefinitions',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/task-runs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.listVercelCiTaskRunsParams,
      query: V1Model.listVercelCiTaskRunsQuery,
      response: {
        200: V1Model.listVercelCiTaskRunsResponse200,
        400: t.Void(),
        401: V1Model.listVercelCiTaskRunsResponse401,
        403: V1Model.listVercelCiTaskRunsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.listVercelCiTaskRunsResponse429,
        500: V1Model.listVercelCiTaskRunsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'List task runs for a job run',
        description: 'List Task Runs',
        operationId: 'listVercelCiTaskRuns',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/logs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getVercelCiInvocationLogsParams,
      query: V1Model.getVercelCiInvocationLogsQuery,
      response: {
        200: V1Model.getVercelCiInvocationLogsResponse200,
        400: t.Void(),
        401: V1Model.getVercelCiInvocationLogsResponse401,
        403: V1Model.getVercelCiInvocationLogsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.getVercelCiInvocationLogsResponse429,
        500: V1Model.getVercelCiInvocationLogsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'Get log lines for an invocation attempt',
        description: 'Get Invocation Logs',
        operationId: 'getVercelCiInvocationLogs',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/task-logs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getVercelCiTaskLogsParams,
      query: V1Model.getVercelCiTaskLogsQuery,
      response: {
        200: V1Model.getVercelCiTaskLogsResponse200,
        400: t.Void(),
        401: V1Model.getVercelCiTaskLogsResponse401,
        403: V1Model.getVercelCiTaskLogsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.getVercelCiTaskLogsResponse429,
        500: V1Model.getVercelCiTaskLogsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'Get log lines for the tasks of an invocation attempt',
        description:
          'Returns log lines for the tasks of an invocation attempt in a single request, grouped by task. Tasks can be narrowed by name and by conclusion, for example `conclusion=failed` to fetch only the logs of failed tasks. With `search`, every matching task is searched at once and only tasks with matching lines are returned. Without `search`, a task restored from the remote cache returns the log of the run that produced the cache entry.',
        operationId: 'getVercelCiTaskLogs',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/vercel-ci/log-search', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.searchVercelCiLogsQuery,
    response: {
      200: V1Model.searchVercelCiLogsResponse200,
      400: t.Void(),
      401: V1Model.searchVercelCiLogsResponse401,
      403: V1Model.searchVercelCiLogsResponse403,
      404: t.Void(),
      410: t.Void(),
      429: V1Model.searchVercelCiLogsResponse429,
      500: V1Model.searchVercelCiLogsResponse500,
    },
    detail: {
      tags: ['vercel-ci'],
      summary: 'Search the setup and task logs of several invocation attempts',
      description:
        'Searches the setup and task logs of up to 50 invocation attempts at once, for example the most recent runs of a branch from `GET /v2/vercel-ci/invocations`. Only invocations and tasks with matching lines are returned, and `setup` is present only when a setup line matches. When more than 1000 lines match across setup and task logs, the newest are kept.',
      operationId: 'searchVercelCiLogs',
      security: [{ bearerToken: [] }],
    },
  })
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/logs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getVercelCiJobRunLogsParams,
      query: V1Model.getVercelCiJobRunLogsQuery,
      response: {
        200: V1Model.getVercelCiJobRunLogsResponse200,
        400: t.Void(),
        401: V1Model.getVercelCiJobRunLogsResponse401,
        403: V1Model.getVercelCiJobRunLogsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.getVercelCiJobRunLogsResponse429,
        500: V1Model.getVercelCiJobRunLogsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'Get log lines for a specific job run attempt',
        description: 'Get Job Run Logs',
        operationId: 'getVercelCiJobRunLogs',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get(
    '/v1/vercel-ci/invocations/:invocationId/attempts/:attempt/job-definitions/:jobDefinitionId/runs/:runAttempt/task-definitions/:taskDefinitionId/runs/:taskRunAttempt/logs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.getVercelCiTaskRunLogsParams,
      query: V1Model.getVercelCiTaskRunLogsQuery,
      response: {
        200: V1Model.getVercelCiTaskRunLogsResponse200,
        400: t.Void(),
        401: V1Model.getVercelCiTaskRunLogsResponse401,
        403: V1Model.getVercelCiTaskRunLogsResponse403,
        404: t.Void(),
        410: t.Void(),
        429: V1Model.getVercelCiTaskRunLogsResponse429,
        500: V1Model.getVercelCiTaskRunLogsResponse500,
      },
      detail: {
        tags: ['vercel-ci'],
        summary: 'Get log lines for a specific task run attempt',
        description:
          'Get Task Run Logs With `follow=1` the response is a newline-delimited JSON stream of log lines that ends once the task run has finished and its logs are flushed, or when the stream reaches its maximum duration. A task run restored from the remote cache returns the log of the run that produced the cache entry, timestamped when the cached run completed.',
        operationId: 'getVercelCiTaskRunLogs',
        security: [{ bearerToken: [] }],
      },
    },
  )
  .get('/v1/query/web-analytics/visits/aggregate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.aggregatePageviewsQuery,
    response: {
      200: V1Model.aggregatePageviewsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['web-analytics'],
      summary: 'Aggregates page views',
      description:
        'Counts pageviews on a project, within the requested date range. Results are either aggregated or broken down over time. Results can additionally be broken down by one dimension, and filtered by multiple dimensions.',
      operationId: 'aggregatePageviews',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/query/web-analytics/events/aggregate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.aggregateEventsQuery,
    response: {
      200: V1Model.aggregateEventsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['web-analytics'],
      summary: 'Aggregates custom events',
      description:
        'Counts custom events on a project, within the requested date range. Results are either aggregated or broken down over time. Results can additionally be broken down by one dimension, and filtered by multiple dimensions.',
      operationId: 'aggregateEvents',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/query/web-analytics/visits/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.countPageviewsQuery,
    response: {
      200: V1Model.countPageviewsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['web-analytics'],
      summary: 'Counts page views',
      description:
        'Counts the number of page views on a project (production only), since Web Analytics was enabled. Results can be filtered on supported dimensions.',
      operationId: 'countPageviews',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/query/web-analytics/events/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.countEventsQuery,
    response: {
      200: V1Model.countEventsResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['web-analytics'],
      summary: 'Counts custom events',
      description:
        'Counts the number of custom events on a project (production only), since Web Analytics was enabled. Results can be filtered on supported dimensions.',
      operationId: 'countEvents',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getWebhooksQuery,
    response: {
      200: V1Model.getWebhooksResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Get a list of webhooks',
      description: 'Get a list of webhooks',
      operationId: 'getWebhooks',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v1/webhooks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.createWebhookQuery,
    body: V1Model.createWebhookBody,
    response: {
      200: V1Model.createWebhookResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Creates a webhook',
      description: 'Creates a webhook',
      operationId: 'createWebhook',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v1/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getWebhookParams,
    query: V1Model.getWebhookQuery,
    response: {
      200: V1Model.getWebhookResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Get a webhook',
      description: 'Get a webhook',
      operationId: 'getWebhook',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v1/webhooks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteWebhookParams,
    query: V1Model.deleteWebhookQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['webhooks'],
      summary: 'Deletes a webhook',
      description: 'Deletes a webhook',
      operationId: 'deleteWebhook',
      security: [{ bearerToken: [] }],
    },
  })
