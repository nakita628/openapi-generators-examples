import { Elysia, t } from 'elysia'
import {
  AdditionalCommentDTOSchema,
  ApprovalDTOSchema,
  ApprovalDecisionRequestDTOSchema,
  ApproverDTOSchema,
  ArticleDTOSchema,
  AssetsWorkspaceDTOSchema,
  AttachmentCreateDTOSchema,
  AttachmentCreateResultDTOSchema,
  AttachmentDTOSchema,
  AttachmentLinkDTOSchema,
  AvatarUrlsBeanSchema,
  CSATFeedbackFullDTOSchema,
  ChangeDetailsSchema,
  ChangelogSchema,
  CommentCreateDTOSchema,
  CommentDTOSchema,
  ContentDTOSchema,
  CustomerCreateDTOSchema,
  CustomerRequestActionDTOSchema,
  CustomerRequestActionsDTOSchema,
  CustomerRequestCreateMetaDTOSchema,
  CustomerRequestDTOSchema,
  CustomerRequestFieldValueDTOSchema,
  CustomerRequestLinkDTOSchema,
  CustomerRequestStatusDTOSchema,
  CustomerTransitionDTOSchema,
  CustomerTransitionExecutionDTOSchema,
  DateDTOSchema,
  DurationDTOSchema,
  EntityPropertySchema,
  ErrorResponseSchema,
  FieldMetadataSchema,
  FormSchema,
  FormAnswerSchema,
  FormValidationErrorContextDTOSchema,
  FormValidationErrorDTOSchema,
  FormValidationErrorResponseDTOSchema,
  HistoryMetadataSchema,
  HistoryMetadataParticipantSchema,
  I18nErrorMessageSchema,
  I18nErrorMessageDTOSchema,
  IncludedFieldsSchema,
  InsightWorkspaceDTOSchema,
  IssueBeanSchema,
  IssueTransitionSchema,
  IssueUpdateMetadataSchema,
  JsonNodeSchema,
  JsonTypeBeanSchema,
  LinkGroupSchema,
  MultipartFileSchema,
  OperationsSchema,
  OrganizationCreateDTOSchema,
  OrganizationDTOSchema,
  OrganizationServiceDeskUpdateDTOSchema,
  PageOfChangelogsSchema,
  PagedDTOApprovalDTOSchema,
  PagedDTOArticleDTOSchema,
  PagedDTOAssetsWorkspaceDTOSchema,
  PagedDTOAttachmentDTOSchema,
  PagedDTOCommentDTOSchema,
  PagedDTOCustomerRequestDTOSchema,
  PagedDTOCustomerRequestStatusDTOSchema,
  PagedDTOCustomerTransitionDTOSchema,
  PagedDTOInsightWorkspaceDTOSchema,
  PagedDTOIssueBeanSchema,
  PagedDTOOrganizationDTOSchema,
  PagedDTOQueueDTOSchema,
  PagedDTORequestTypeDTOSchema,
  PagedDTORequestTypeGroupDTOSchema,
  PagedDTOServiceDeskDTOSchema,
  PagedDTOSlaInformationDTOSchema,
  PagedDTOUserDTOSchema,
  PagedLinkDTOSchema,
  ProjectDetailsSchema,
  PropertyKeySchema,
  PropertyKeysSchema,
  QueueDTOSchema,
  RenderedValueDTOSchema,
  RequestCreateDTOSchema,
  RequestFieldValidationErrorDTOSchema,
  RequestNotificationSubscriptionDTOSchema,
  RequestParticipantUpdateDTOSchema,
  RequestTypeCreateDTOSchema,
  RequestTypeDTOSchema,
  RequestTypeFieldDTOSchema,
  RequestTypeFieldValueDTOSchema,
  RequestTypeGroupDTOSchema,
  RequestTypeIconDTOSchema,
  RequestTypeIconLinkDTOSchema,
  RequestTypePermissionCheckRequestDTOSchema,
  RequestTypePermissionCheckResponseSchema,
  RequestValidationResultDTOSchema,
  ResourceSchema,
  ScopeSchema,
  SelfLinkDTOSchema,
  ServiceDeskCustomerDTOSchema,
  ServiceDeskCustomerInviteDTOSchema,
  ServiceDeskDTOSchema,
  SimpleLinkSchema,
  SlaInformationCompletedCycleDTOSchema,
  SlaInformationDTOSchema,
  SlaInformationOngoingCycleDTOSchema,
  SoftwareInfoDTOSchema,
  SourceDTOSchema,
  StatusCategorySchema,
  StatusDetailsSchema,
  UpdatedProjectCategorySchema,
  UserDTOSchema,
  UserDetailsSchema,
  UserLinkDTOSchema,
  UsersOrganizationUpdateDTOSchema,
} from '../../components/schemas'
import { RestModel } from './model'

export const rest = new Elysia()
  .model({
    AdditionalCommentDTO: AdditionalCommentDTOSchema,
    ApprovalDTO: ApprovalDTOSchema,
    ApprovalDecisionRequestDTO: ApprovalDecisionRequestDTOSchema,
    ApproverDTO: ApproverDTOSchema,
    ArticleDTO: ArticleDTOSchema,
    AssetsWorkspaceDTO: AssetsWorkspaceDTOSchema,
    AttachmentCreateDTO: AttachmentCreateDTOSchema,
    AttachmentCreateResultDTO: AttachmentCreateResultDTOSchema,
    AttachmentDTO: AttachmentDTOSchema,
    AttachmentLinkDTO: AttachmentLinkDTOSchema,
    AvatarUrlsBean: AvatarUrlsBeanSchema,
    CSATFeedbackFullDTO: CSATFeedbackFullDTOSchema,
    ChangeDetails: ChangeDetailsSchema,
    Changelog: ChangelogSchema,
    CommentCreateDTO: CommentCreateDTOSchema,
    CommentDTO: CommentDTOSchema,
    ContentDTO: ContentDTOSchema,
    CustomerCreateDTO: CustomerCreateDTOSchema,
    CustomerRequestActionDTO: CustomerRequestActionDTOSchema,
    CustomerRequestActionsDTO: CustomerRequestActionsDTOSchema,
    CustomerRequestCreateMetaDTO: CustomerRequestCreateMetaDTOSchema,
    CustomerRequestDTO: CustomerRequestDTOSchema,
    CustomerRequestFieldValueDTO: CustomerRequestFieldValueDTOSchema,
    CustomerRequestLinkDTO: CustomerRequestLinkDTOSchema,
    CustomerRequestStatusDTO: CustomerRequestStatusDTOSchema,
    CustomerTransitionDTO: CustomerTransitionDTOSchema,
    CustomerTransitionExecutionDTO: CustomerTransitionExecutionDTOSchema,
    DateDTO: DateDTOSchema,
    DurationDTO: DurationDTOSchema,
    EntityProperty: EntityPropertySchema,
    ErrorResponse: ErrorResponseSchema,
    FieldMetadata: FieldMetadataSchema,
    Form: FormSchema,
    FormAnswer: FormAnswerSchema,
    FormValidationErrorContextDTO: FormValidationErrorContextDTOSchema,
    FormValidationErrorDTO: FormValidationErrorDTOSchema,
    FormValidationErrorResponseDTO: FormValidationErrorResponseDTOSchema,
    HistoryMetadata: HistoryMetadataSchema,
    HistoryMetadataParticipant: HistoryMetadataParticipantSchema,
    I18nErrorMessage: I18nErrorMessageSchema,
    I18nErrorMessageDTO: I18nErrorMessageDTOSchema,
    IncludedFields: IncludedFieldsSchema,
    InsightWorkspaceDTO: InsightWorkspaceDTOSchema,
    IssueBean: IssueBeanSchema,
    IssueTransition: IssueTransitionSchema,
    IssueUpdateMetadata: IssueUpdateMetadataSchema,
    JsonNode: JsonNodeSchema,
    JsonTypeBean: JsonTypeBeanSchema,
    LinkGroup: LinkGroupSchema,
    MultipartFile: MultipartFileSchema,
    Operations: OperationsSchema,
    OrganizationCreateDTO: OrganizationCreateDTOSchema,
    OrganizationDTO: OrganizationDTOSchema,
    OrganizationServiceDeskUpdateDTO: OrganizationServiceDeskUpdateDTOSchema,
    PageOfChangelogs: PageOfChangelogsSchema,
    PagedDTOApprovalDTO: PagedDTOApprovalDTOSchema,
    PagedDTOArticleDTO: PagedDTOArticleDTOSchema,
    PagedDTOAssetsWorkspaceDTO: PagedDTOAssetsWorkspaceDTOSchema,
    PagedDTOAttachmentDTO: PagedDTOAttachmentDTOSchema,
    PagedDTOCommentDTO: PagedDTOCommentDTOSchema,
    PagedDTOCustomerRequestDTO: PagedDTOCustomerRequestDTOSchema,
    PagedDTOCustomerRequestStatusDTO: PagedDTOCustomerRequestStatusDTOSchema,
    PagedDTOCustomerTransitionDTO: PagedDTOCustomerTransitionDTOSchema,
    PagedDTOInsightWorkspaceDTO: PagedDTOInsightWorkspaceDTOSchema,
    PagedDTOIssueBean: PagedDTOIssueBeanSchema,
    PagedDTOOrganizationDTO: PagedDTOOrganizationDTOSchema,
    PagedDTOQueueDTO: PagedDTOQueueDTOSchema,
    PagedDTORequestTypeDTO: PagedDTORequestTypeDTOSchema,
    PagedDTORequestTypeGroupDTO: PagedDTORequestTypeGroupDTOSchema,
    PagedDTOServiceDeskDTO: PagedDTOServiceDeskDTOSchema,
    PagedDTOSlaInformationDTO: PagedDTOSlaInformationDTOSchema,
    PagedDTOUserDTO: PagedDTOUserDTOSchema,
    PagedLinkDTO: PagedLinkDTOSchema,
    ProjectDetails: ProjectDetailsSchema,
    PropertyKey: PropertyKeySchema,
    PropertyKeys: PropertyKeysSchema,
    QueueDTO: QueueDTOSchema,
    RenderedValueDTO: RenderedValueDTOSchema,
    RequestCreateDTO: RequestCreateDTOSchema,
    RequestFieldValidationErrorDTO: RequestFieldValidationErrorDTOSchema,
    RequestNotificationSubscriptionDTO: RequestNotificationSubscriptionDTOSchema,
    RequestParticipantUpdateDTO: RequestParticipantUpdateDTOSchema,
    RequestTypeCreateDTO: RequestTypeCreateDTOSchema,
    RequestTypeDTO: RequestTypeDTOSchema,
    RequestTypeFieldDTO: RequestTypeFieldDTOSchema,
    RequestTypeFieldValueDTO: RequestTypeFieldValueDTOSchema,
    RequestTypeGroupDTO: RequestTypeGroupDTOSchema,
    RequestTypeIconDTO: RequestTypeIconDTOSchema,
    RequestTypeIconLinkDTO: RequestTypeIconLinkDTOSchema,
    RequestTypePermissionCheckRequestDTO: RequestTypePermissionCheckRequestDTOSchema,
    RequestTypePermissionCheckResponse: RequestTypePermissionCheckResponseSchema,
    RequestValidationResultDTO: RequestValidationResultDTOSchema,
    Resource: ResourceSchema,
    Scope: ScopeSchema,
    SelfLinkDTO: SelfLinkDTOSchema,
    ServiceDeskCustomerDTO: ServiceDeskCustomerDTOSchema,
    ServiceDeskCustomerInviteDTO: ServiceDeskCustomerInviteDTOSchema,
    ServiceDeskDTO: ServiceDeskDTOSchema,
    SimpleLink: SimpleLinkSchema,
    SlaInformationCompletedCycleDTO: SlaInformationCompletedCycleDTOSchema,
    SlaInformationDTO: SlaInformationDTOSchema,
    SlaInformationOngoingCycleDTO: SlaInformationOngoingCycleDTOSchema,
    SoftwareInfoDTO: SoftwareInfoDTOSchema,
    SourceDTO: SourceDTOSchema,
    StatusCategory: StatusCategorySchema,
    StatusDetails: StatusDetailsSchema,
    UpdatedProjectCategory: UpdatedProjectCategorySchema,
    UserDTO: UserDTOSchema,
    UserDetails: UserDetailsSchema,
    UserLinkDTO: UserLinkDTOSchema,
    UsersOrganizationUpdateDTO: UsersOrganizationUpdateDTOSchema,
  })
  .get('/rest/servicedeskapi/assets/workspace', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAssetsWorkspacesQuery,
    response: {
      200: 'PagedDTOAssetsWorkspaceDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Assets'],
      summary: 'Get assets workspaces',
      description:
        'Returns a list of Assets workspace IDs. Include a workspace ID in the path to access the [Assets REST APIs](https://developer.atlassian.com/cloud/assets/rest).\n\n**[Permissions](#permissions) required**: Any',
      operationId: 'getAssetsWorkspaces',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/customer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.createCustomerQuery,
    body: 'CustomerCreateDTO',
    response: {
      201: 'UserDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      409: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Customer'],
      summary: 'Create customer',
      description:
        "This method adds a customer to the Jira Service Management instance by passing a JSON file including an email address and display name. The display name does not need to be unique. The record's identifiers, `name` and `key`, are automatically generated from the request details.\n\n**[Permissions](#permissions) required**: Jira Administrator Global permission",
      operationId: 'createCustomer',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .post('/rest/servicedeskapi/customer/skip-permission-check', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RestModel.createCustomerQuery,
    body: 'CustomerCreateDTO',
    response: { 201: 'UserDTO' },
    detail: {
      tags: [],
      summary: 'Create customer',
      description:
        'Creates a customer account on behalf of jsd-nutmeg.\n\nThis endpoint is restricted to jsd-nutmeg via ASAP authentication. It provides the same capability as the public \\{@code POST /servicedeskapi/customer\\} endpoint, but does not require a User Context Token (UCT) or Connect app user \\\\u2014 authorization is enforced entirely via the ASAP token.\n\nNo user permission checks are performed; \\{@code null\\} is passed as the acting user to bypass the permission check in the underlying service.',
      operationId: 'createCustomer',
    },
  })
  .put(
    '/rest/servicedeskapi/customer/user/:accountId/revoke-portal-only-access',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.revokePortalOnlyAccessForUserParams,
      response: {
        204: RestModel.revokePortalOnlyAccessForUserResponse204,
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Customer'],
        summary: 'Revoke portal only access for user',
        description:
          'This method revokes portal-only access for a particular user, removing their ability to log in to the Jira Service Management customer portal as a portal-only user. After revocation, the user cannot submit or view requests through the portal.\n\n**[Permissions](#permissions) required:** Site administration (that is, member of the *site-admin* [group](https://confluence.atlassian.com/x/24xjL)).',
        operationId: 'revokePortalOnlyAccessForUser',
        security: [{ OAuth2: ['manage:servicedesk-customer'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SoftwareInfoDTO', 500: 'ErrorResponse' },
    detail: {
      tags: ['Info'],
      summary: 'Get info',
      description:
        'This method retrieves information about the Jira Service Management instance such as software version, builds, and related links.\n\n**[Permissions](#permissions) required**: None, the user does not need to be logged in.',
      operationId: 'getInfo',
      security: [{ OAuth2: [] }, {}],
    },
  })
  .get('/rest/servicedeskapi/insight/workspace', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getInsightWorkspacesQuery,
    response: { 200: 'PagedDTOInsightWorkspaceDTO', 500: 'ErrorResponse' },
    detail: {
      tags: ['Assets'],
      summary: 'Get insight workspaces',
      description: 'This endpoint is deprecated, please use /assets/workspace/.',
      operationId: 'getInsightWorkspaces',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/knowledgebase/article', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getArticlesQuery,
    response: {
      200: 'PagedDTOArticleDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Knowledgebase'],
      summary: 'Get articles',
      description:
        'Returns articles which match the given query string across all service desks.\n\n**[Permissions](#permissions) required**: Permission to access the [customer portal](https://confluence.atlassian.com/servicedeskcloud/configuring-the-customer-portal-732528918.html).',
      operationId: 'getArticles',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/knowledgebase/article/view/:pageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.viewArticleParams,
    response: { 200: RestModel.viewArticleResponse200 },
    detail: {
      tags: [],
      summary: 'View knowledge base article',
      operationId: 'viewArticle',
      security: [{ OAuth2: ['read:servicedesk-request'] }, {}],
    },
  })
  .get('/rest/servicedeskapi/organization', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getOrganizationsQuery,
    response: {
      200: 'PagedDTOOrganizationDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get organizations',
      description:
        'This method returns a list of organizations in the Jira Service Management instance. Use this method when you want to present a list of organizations or want to locate an organization by name.\n\n**[Permissions](#permissions) required**: Any. However, to fetch organizations based on `accountId` the user must have a Service Desk agent license.\n\n**Response limitations**: If the user is a customer, only those organizations of which the customer is a member are listed.',
      operationId: 'getOrganizations',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .post('/rest/servicedeskapi/organization', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrganizationCreateDTO',
    response: {
      201: 'OrganizationDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Create organization',
      description:
        'This method creates an organization by passing the name of the organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent. Note: Permission to create organizations can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
      operationId: 'createOrganization',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .get('/rest/servicedeskapi/organization/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getOrganizationParams,
    response: {
      200: 'OrganizationDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get organization',
      description:
        'This method returns details of an organization. Use this method to get organization details whenever your application component is passed an organization ID but needs to display other organization details.\n\nTo get organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Any\n\n**Response limitations**: Customers can only retrieve organization of which they are members.',
      operationId: 'getOrganization',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .delete('/rest/servicedeskapi/organization/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteOrganizationParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Delete organization',
      description:
        'This method deletes an organization. Note that the organization is deleted regardless of other associations it may have. For example, associations with service desks.\n\n**[Permissions](#permissions) required**: Jira administrator.',
      operationId: 'deleteOrganization',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .get('/rest/servicedeskapi/organization/:organizationId/property', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getPropertiesKeysParams,
    response: {
      200: 'PropertyKeys',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get properties keys',
      description:
        'Returns the keys of all organization properties. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nTo get organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Any\n\n**Response limitations**: Customers can only access properties of organizations of which they are members.',
      operationId: 'getPropertiesKeys',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .get(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getPropertyParams,
      response: {
        200: 'EntityProperty',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Organization'],
        summary: 'Get property',
        description:
          "Returns the value of an organization property. Use this method to obtain the JSON content for an organization's property. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nTo get organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Any\n\n**Response limitations**: Customers can only access properties of organizations of which they are members.",
        operationId: 'getProperty',
        security: [{ OAuth2: ['manage:servicedesk-customer'] }],
      },
    },
  )
  .put(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.setPropertyParams,
      body: RestModel.setPropertyBody,
      response: {
        200: RestModel.setPropertyResponse200,
        201: RestModel.setPropertyResponse201,
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Organization'],
        summary: 'Set property',
        description:
          'Sets the value of an organization property. Use this resource to store custom data against an organization. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nTo store organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Service Desk Administrator or Agent.\n\nNote: Permission to manage organizations can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
        operationId: 'setProperty',
        security: [{ OAuth2: ['manage:servicedesk-customer'] }],
      },
    },
  )
  .delete(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deletePropertyParams,
      response: {
        204: t.Void(),
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Organization'],
        summary: 'Delete property',
        description:
          'Removes an organization property. Organization properties are a type of entity property which are available to the API only, and not shown in Jira Service Management. [Learn more](https://developer.atlassian.com/cloud/jira/platform/jira-entity-properties/).\n\nFor operations relating to organization detail field values which are visible in Jira Service Management, see the [Customer Service Management REST API](https://developer.atlassian.com/cloud/customer-service-management/rest/v1/api-group-organization/#api-group-organization).\n\n**[Permissions](#permissions) required**: Service Desk Administrator or Agent.\n\nNote: Permission to manage organizations can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
        operationId: 'deleteProperty',
        security: [{ OAuth2: ['manage:servicedesk-customer'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/organization/:organizationId/user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getUsersInOrganizationParams,
    query: RestModel.getUsersInOrganizationQuery,
    response: {
      200: 'PagedDTOUserDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get users in organization',
      description:
        'This method returns all the users associated with an organization. Use this method where you want to provide a list of users for an organization or determine if a user is associated with an organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent.',
      operationId: 'getUsersInOrganization',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .post('/rest/servicedeskapi/organization/:organizationId/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addUsersToOrganizationParams,
    body: 'UsersOrganizationUpdateDTO',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Add users to organization',
      description:
        'This method adds users to an organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent. Note: Permission to add users to an organization can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
      operationId: 'addUsersToOrganization',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .delete('/rest/servicedeskapi/organization/:organizationId/user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeUsersFromOrganizationParams,
    body: 'UsersOrganizationUpdateDTO',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Remove users from organization',
      description:
        'This method removes users from an organization.\n\n**[Permissions](#permissions) required**: Service desk administrator or agent. Note: Permission to delete users from an organization can be switched to users with the Jira administrator permission, using the **[Organization management](https://confluence.atlassian.com/servicedeskcloud/setting-up-service-desk-users-732528877.html#Settingupservicedeskusers-manageorgsManageorganizations)** feature.',
      operationId: 'removeUsersFromOrganization',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .get('/rest/servicedeskapi/request', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getCustomerRequestsQuery,
    response: {
      200: 'PagedDTOCustomerRequestDTO',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get customer requests',
      description:
        'This method returns all customer requests for the user executing the query.\n\nThe returned customer requests are ordered chronologically by the latest activity on each request. For example, the latest status transition or comment.\n\n**[Permissions](#permissions) required**: Permission to access the specified service desk.\n\n**Response limitations**: For customers, the list returned will include request they created (or were created on their behalf) or are participating in only.',
      operationId: 'getCustomerRequests',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestCreateDTO',
    response: {
      201: 'CustomerRequestDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      422: 'FormValidationErrorResponseDTO',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Create customer request',
      description:
        "This method creates a customer request in a service desk.\n\nThe JSON request must include the service desk and customer request type, as well as any fields that are required for the request type. A list of the fields required by a customer request type can be obtained using [servicedesk/\\{serviceDeskId\\}/requesttype/\\{requestTypeId\\}/field](#api-servicedesk-serviceDeskId-requesttype-requestTypeId-field-get).\n\nThe fields required for a customer request type depend on the user's permissions:\n\n *  `raiseOnBehalfOf` is not available to Users who have the customer permission only.\n *  `requestParticipants` is not available to Users who have the customer permission only or if the feature is turned off for customers.\n\n`requestFieldValues` is a map of Jira field IDs and their values. See [Field input formats](#fieldformats), for details of each field's JSON semantics and the values they can take.\n\n**[Permissions](#permissions) required**: Permission to create requests in the specified service desk.",
      operationId: 'createCustomerRequest',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/request/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequestCreateDTO',
    response: {
      200: 'RequestValidationResultDTO',
      400: 'RequestValidationResultDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Validate customer request',
      description:
        'Validates a customer request payload without creating (persisting) a request.\n\nThis endpoint runs exactly the same structural and semantic validations as [Create customer request](#api-request-post) \\\\u2014 including ProForma form validation \\\\u2014 but performs **no mutation**: no issue is created and no side effects (attachments, comments, analytics) run.\n\nThe response is intentionally verbose and structured so that it can be consumed by automated agents (for example an LLM repairing an invalid payload): every failure carries a machine-readable location (field id / form entity) and a human-readable reason. A valid payload returns HTTP 200 with \\{@code valid: true\\}; an invalid payload returns HTTP 400 with \\{@code valid: false\\} together with the field, form and general validation errors.\n\n**[Permissions](#permissions) required**: Permission to create requests in the specified service desk.',
      operationId: 'validateCustomerRequest',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCustomerRequestByIdOrKeyParams,
    query: RestModel.getCustomerRequestByIdOrKeyQuery,
    response: {
      200: 'CustomerRequestDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get customer request by id or key',
      description:
        'This method returns a customer request.\n\n**[Permissions](#permissions) required**: Permission to access the specified service desk.\n\n**Response limitations**: For customers, only a request they created, was created on their behalf, or they are participating in will be returned.\n\n**Note:** `requestFieldValues` does not include hidden fields. To get a list of request type fields that includes hidden fields, see [/rest/servicedeskapi/servicedesk/\\{serviceDeskId\\}/requesttype/\\{requestTypeId\\}/field](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-requesttype-requesttypeid-field-get)',
      operationId: 'getCustomerRequestByIdOrKey',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/approval', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getApprovalsParams,
    query: RestModel.getApprovalsQuery,
    response: {
      200: 'PagedDTOApprovalDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get approvals',
      description:
        'This method returns all approvals on a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
      operationId: 'getApprovals',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/approval/:approvalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getApprovalByIdParams,
    response: {
      200: 'ApprovalDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get approval by id',
      description:
        'This method returns an approval. Use this method to determine the status of an approval and the list of approvers.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
      operationId: 'getApprovalById',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post(
    '/rest/servicedeskapi/request/:requestIdOrKey/approval/:approvalId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.answerApprovalParams,
      body: 'ApprovalDecisionRequestDTO',
      response: {
        200: 'ApprovalDTO',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        409: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Request'],
        summary: 'Answer approval',
        description:
          'This method enables a user to **Approve** or **Decline** an approval on a customer request. The approval is assumed to be owned by the user making the call.\n\n**[Permissions](#permissions) required**: User is assigned to the approval request.',
        operationId: 'answerApproval',
        security: [{ OAuth2: ['write:servicedesk-request'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/request/:requestIdOrKey/attachment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getAttachmentsForRequestParams,
    query: RestModel.getAttachmentsForRequestQuery,
    response: {
      200: 'PagedDTOAttachmentDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get attachments for request',
      description:
        'This method returns all the attachments for a customer requests.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers will only get a list of public attachments.',
      operationId: 'getAttachmentsForRequest',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/request/:requestIdOrKey/attachment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createCommentWithAttachmentParams,
    body: 'AttachmentCreateDTO',
    response: {
      201: 'AttachmentCreateResultDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Create comment with attachment',
      description:
        'This method creates a comment on a customer request using one or more attachment files (uploaded using [servicedeskapi/servicedesk/\\{serviceDeskId\\}/attachTemporaryFile](https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-attachtemporaryfile-post)), with the visibility set by `public`. See\n\n *  GET [servicedeskapi/request/\\{issueIdOrKey\\}/attachment](./#api-rest-servicedeskapi-request-issueidorkey-attachment-get)\n *  GET [servicedeskapi/request/\\{issueIdOrKey\\}/comment/\\{commentId\\}/attachment](./#api-rest-servicedeskapi-request-issueidorkey-comment-commentid-attachment-get)\n\n**[Permissions](#permissions) required**: Permission to add an attachment.\n\n**Request limitations**: Customers can set public visibility only.',
      operationId: 'createCommentWithAttachment',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .get(
    '/rest/servicedeskapi/request/:requestIdOrKey/attachment/:attachmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getAttachmentContentParams,
      response: {
        200: RestModel.getAttachmentContentResponse200,
        303: t.Void(),
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Request'],
        summary: 'Get attachment content',
        description:
          'Returns the contents of an attachment.\n\nTo return a thumbnail of the attachment, use [servicedeskapi/request/\\{issueIdOrKey\\}/attachment/\\{attachmentId\\}/thumbnail](./#api-rest-servicedeskapi-request-issueidorkey-attachment-attachmentid-thumbnail-get).\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
        operationId: 'getAttachmentContent',
        security: [{ OAuth2: ['read:servicedesk-request'] }],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/request/:requestIdOrKey/attachment/:attachmentId/thumbnail',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getAttachmentThumbnailParams,
      response: {
        200: RestModel.getAttachmentThumbnailResponse200,
        303: t.Void(),
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Request'],
        summary: 'Get attachment thumbnail',
        description:
          'Returns the thumbnail of an attachment.\n\nTo return the attachment contents, use [servicedeskapi/request/\\{issueIdOrKey\\}/attachment/\\{attachmentId\\}](#api-rest-servicedeskapi-request-issueidorkey-attachment-attachmentid-get).\n\n**[Permissions](#permissions) required:** For the issue containing the attachment:\n\n *  *Browse projects* [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.\n *  If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.',
        operationId: 'getAttachmentThumbnail',
        security: [{ OAuth2: ['read:servicedesk-request'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/request/:requestIdOrKey/comment', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getRequestCommentsParams,
    query: RestModel.getRequestCommentsQuery,
    response: {
      200: 'PagedDTOCommentDTO',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get request comments',
      description:
        "This method returns all comments on a customer request. No permissions error is provided if, for example, the user doesn't have access to the service desk or request, the method simply returns an empty response.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers are returned public comments only.",
      operationId: 'getRequestComments',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/request/:requestIdOrKey/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createRequestCommentParams,
    body: 'CommentCreateDTO',
    response: {
      201: 'CommentDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Create request comment',
      description:
        'This method creates a public or private (internal) comment on a customer request, with the comment visibility set by `public`. The user recorded as the author of the comment.\n\n**[Permissions](#permissions) required**: User has Add Comments permission.\n\n**Request limitations**: Customers can set comments to public visibility only.',
      operationId: 'createRequestComment',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .get(
    '/rest/servicedeskapi/request/:requestIdOrKey/comment/:commentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getRequestCommentByIdParams,
      query: RestModel.getRequestCommentByIdQuery,
      response: {
        200: 'CommentDTO',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Request'],
        summary: 'Get request comment by id',
        description:
          "This method returns details of a customer request's comment.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers can only view public comments on requests where they are the reporter or a participant whereas agents can see both internal and public comments.",
        operationId: 'getRequestCommentById',
        security: [{ OAuth2: ['read:servicedesk-request'] }],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/request/:requestIdOrKey/comment/:commentId/attachment',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getCommentAttachmentsParams,
      query: RestModel.getCommentAttachmentsQuery,
      response: {
        200: 'PagedDTOAttachmentDTO',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Request'],
        summary: 'Get comment attachments',
        description:
          'This method returns the attachments referenced in a comment.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.\n\n**Response limitations**: Customers can only view public comments, and retrieve their attachments, on requests where they are the reporter or a participant whereas agents can see both internal and public comments.',
        operationId: 'getCommentAttachments',
        security: [
          {
            OAuth2: [
              'read:request.attachment:jira-service-management',
              'read:request.comment:jira-service-management',
              'read:user:jira',
            ],
          },
        ],
      },
    },
  )
  .get('/rest/servicedeskapi/request/:requestIdOrKey/notification', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getSubscriptionStatusParams,
    response: {
      200: 'RequestNotificationSubscriptionDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get subscription status',
      description:
        "This method returns the notification subscription status of the user making the request. Use this method to determine if the user is subscribed to a customer request's notifications.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.",
      operationId: 'getSubscriptionStatus',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .put('/rest/servicedeskapi/request/:requestIdOrKey/notification', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.subscribeParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Subscribe',
      description:
        'This method subscribes the user to receiving notifications from a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
      operationId: 'subscribe',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .delete('/rest/servicedeskapi/request/:requestIdOrKey/notification', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.unsubscribeParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Unsubscribe',
      description:
        'This method unsubscribes the user from notifications from a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
      operationId: 'unsubscribe',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/participant', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getRequestParticipantsParams,
    query: RestModel.getRequestParticipantsQuery,
    response: {
      200: 'PagedDTOUserDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get request participants',
      description:
        'This method returns a list of all the participants on a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
      operationId: 'getRequestParticipants',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/request/:requestIdOrKey/participant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addRequestParticipantsParams,
    body: 'RequestParticipantUpdateDTO',
    response: {
      200: 'PagedDTOUserDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Add request participants',
      description:
        'This method adds participants to a customer request.\n\n**[Permissions](#permissions) required**: Permission to manage participants on the customer request.\n\nNote, participants can be added when creating a customer request using the [request](#api-request-post) resource, by defining the participants in the `requestParticipants` field.',
      operationId: 'addRequestParticipants',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .delete('/rest/servicedeskapi/request/:requestIdOrKey/participant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeRequestParticipantsParams,
    body: 'RequestParticipantUpdateDTO',
    response: {
      200: 'PagedDTOUserDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Remove request participants',
      description:
        'This method removes participants from a customer request.\n\n**[Permissions](#permissions) required**: Permission to manage participants on the customer request.',
      operationId: 'removeRequestParticipants',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/sla', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getSlaInformationParams,
    query: RestModel.getSlaInformationQuery,
    response: {
      200: 'PagedDTOSlaInformationDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get sla information',
      description:
        'This method returns all the SLA records on a customer request. A customer request can have zero or more SLAs. Each SLA can have recordings for zero or more "completed cycles" and zero or 1 "ongoing cycle". Each cycle includes information on when it started and stopped, and whether it breached the SLA goal.\n\n**[Permissions](#permissions) required**:\n\n *  Agent for the Service Desk containing the queried customer request, AND\n *  Browse Projects permission on the project containing the customer request, including any restrictions imposed by issue security schemes or custom permission schemes on the specific issue.',
      operationId: 'getSlaInformation',
      security: [{ OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/sla/:slaMetricId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getSlaInformationByIdParams,
    response: {
      200: 'SlaInformationDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get sla information by id',
      description:
        'This method returns the details for an SLA on a customer request.\n\n**[Permissions](#permissions) required**:\n\n *  Agent for the Service Desk containing the queried customer request, AND\n *  Browse Projects permission on the project containing the customer request, including any restrictions imposed by issue security schemes or custom permission schemes on the specific issue.',
      operationId: 'getSlaInformationById',
      security: [{ OAuth2: ['read:jira-work'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCustomerRequestStatusParams,
    query: RestModel.getCustomerRequestStatusQuery,
    response: {
      200: 'PagedDTOCustomerRequestStatusDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get customer request status',
      description:
        'This method returns a list of all the statuses a customer Request has achieved. A status represents the state of an issue in its workflow. An issue can have one active status only. The list returns the status history in chronological order, most recent (current) status first.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
      operationId: 'getCustomerRequestStatus',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/transition', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCustomerTransitionsParams,
    query: RestModel.getCustomerTransitionsQuery,
    response: {
      200: 'PagedDTOCustomerTransitionDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get customer transitions',
      description:
        'This method returns a list of transitions, the workflow processes that moves a customer request from one status to another, that the user can perform on a request. Use this method to provide a user with a list if the actions they can take on a customer request.\n\n**[Permissions](#permissions) required**: Permission to view the customer request.',
      operationId: 'getCustomerTransitions',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/request/:requestIdOrKey/transition', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.performCustomerTransitionParams,
    body: 'CustomerTransitionExecutionDTO',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Perform customer transition',
      description:
        'This method performs a customer transition for a given request and transition. An optional comment can be included to provide a reason for the transition.\n\n**[Permissions](#permissions) required**: The user must be able to view the request and have the Transition Issues permission. If a comment is passed the user must have the Add Comments permission.',
      operationId: 'performCustomerTransition',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/request/:requestIdOrKey/feedback', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getFeedbackParams,
    response: {
      200: 'CSATFeedbackFullDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Get feedback',
      description:
        "This method retrieves a feedback of a request using it's `requestKey` or `requestId`\n\n**[Permissions](#permissions) required**: User has view request permissions.",
      operationId: 'getFeedback',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/request/:requestIdOrKey/feedback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.postFeedbackParams,
    body: 'CSATFeedbackFullDTO',
    response: {
      201: 'CSATFeedbackFullDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Post feedback',
      description:
        "This method adds a feedback on an request using it's `requestKey` or `requestId`\n\n**[Permissions](#permissions) required**: User must be the reporter or an Atlassian Connect app.",
      operationId: 'postFeedback',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .delete('/rest/servicedeskapi/request/:requestIdOrKey/feedback', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.deleteFeedbackParams,
    response: {
      204: RestModel.deleteFeedbackResponse204,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Request'],
      summary: 'Delete feedback',
      description:
        "This method deletes the feedback of request using it's `requestKey` or `requestId`\n\n**[Permissions](#permissions) required**: User must be the reporter or an Atlassian Connect app.",
      operationId: 'deleteFeedback',
      security: [{ OAuth2: ['write:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/requesttype', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getAllRequestTypesQuery,
    response: { 200: 'PagedDTORequestTypeDTO', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Requesttype'],
      summary: 'Get all request types',
      description:
        'This method returns all customer request types used in the Jira Service Management instance, optionally filtered by a query string.\n\nUse [servicedeskapi/servicedesk/\\{serviceDeskId\\}/requesttype](#api-servicedesk-serviceDeskId-requesttype-get) to find the customer request types supported by a specific service desk.\n\nThe returned list of customer request types can be filtered using the `searchQuery` parameter. The parameter is matched against the customer request types\' `name` or `description`. For example, searching for "Install", "Inst", "Equi", or "Equipment" will match a customer request type with the *name* "Equipment Installation Request".\n\n**Note:** This API by default will filter out request types hidden in the portal (i.e. request types without groups and request types where a user doesn\'t have permission) when `searchQuery` is provided, unless `includeHiddenRequestTypesInSearch` is set to true. Restricted request types will not be returned for those who aren\'t admins.\n\n**[Permissions](#permissions) required**: Any',
      operationId: 'getAllRequestTypes',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/servicedesk', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestModel.getServiceDesksQuery,
    response: { 200: 'PagedDTOServiceDeskDTO', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Get service desks',
      description:
        'This method returns all the service desks in the Jira Service Management instance that the user has permission to access. Use this method where you need a list of service desks or need to locate a service desk by name or keyword.\n\n**Note:** This method will be slow if the instance has hundreds of service desks. If you want to fetch a single service desk by its ID, use [/rest/servicedeskapi/servicedesk/\\{serviceDeskId\\}](./#api-rest-servicedeskapi-servicedesk-servicedeskid-get) instead.\n\n**[Permissions](#permissions) required**: Any',
      operationId: 'getServiceDesks',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .get('/rest/servicedeskapi/servicedesk/:serviceDeskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestModel.getServiceDeskByIdParams,
    response: {
      200: 'ServiceDeskDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Get service desk by id',
      description:
        "This method returns a service desk. Use this method to get service desk details whenever your application component is passed a service desk ID but needs to display other service desk details.\n\n**[Permissions](#permissions) required**: Permission to access the Service Desk. For example, being the Service Desk's Administrator or one of its Agents or Users.",
      operationId: 'getServiceDeskById',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/attachTemporaryFile',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.attachTemporaryFileParams,
      body: RestModel.attachTemporaryFileBody,
      response: {
        201: t.Void(),
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        413: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Attach temporary file',
        description:
          'This method adds one or more temporary attachments to a service desk, which can then be permanently attached to a customer request using [servicedeskapi/request/\\{issueIdOrKey\\}/attachment](#api-request-issueIdOrKey-attachment-post).\n\n**Note**: It is possible for a service desk administrator to turn off the ability to add attachments to a service desk.\n\nThis method expects a multipart request. The media-type multipart/form-data is defined in RFC 1867. Most client libraries have classes that make dealing with multipart posts simple. For instance, in Java the Apache HTTP Components library provides [MultiPartEntity](http://hc.apache.org/httpcomponents-client-ga/httpmime/apidocs/org/apache/http/entity/mime/MultipartEntity.html).\n\nBecause this method accepts multipart/form-data, it has XSRF protection on it. This means you must submit a header of X-Atlassian-Token: no-check with the request or it will be blocked.\n\nThe name of the multipart/form-data parameter that contains the attachments must be `file`.\n\nFor example, to upload a file called `myfile.txt` in the Service Desk with ID 10001 use\n\n    curl -D- -u customer:customer -X POST -H "X-ExperimentalApi: opt-in" -H "X-Atlassian-Token: no-check" -F "file=@myfile.txt" https://your-domain.atlassian.net/rest/servicedeskapi/servicedesk/10001/attachTemporaryFile\n\n**[Permissions](#permissions) required**: Permission to add attachments in this Service Desk.',
        operationId: 'attachTemporaryFile',
        security: [{ OAuth2: ['write:servicedesk-request'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/servicedesk/:serviceDeskId/customer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getCustomersParams,
    query: RestModel.getCustomersQuery,
    response: {
      200: 'PagedDTOUserDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Get customers',
      description:
        'This method returns a list of the customers on a service desk.\n\nThe returned list of customers can be filtered using the `query` parameter. The parameter is matched against customers\' `displayName`, `name`, or `email`. For example, searching for "John", "Jo", "Smi", or "Smith" will match a user with display name "John Smith".\n\n**[Permissions](#permissions) required**: Permission to view this Service Desk\'s customers.',
      operationId: 'getCustomers',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .post('/rest/servicedeskapi/servicedesk/:serviceDeskId/customer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addCustomersParams,
    body: 'ServiceDeskCustomerDTO',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Add customers',
      description:
        'Adds one or more customers to a service desk. If any of the passed customers are associated with the service desk, no changes will be made for those customers and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Service desk administrator',
      operationId: 'addCustomers',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .delete('/rest/servicedeskapi/servicedesk/:serviceDeskId/customer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.removeCustomersParams,
    body: 'ServiceDeskCustomerDTO',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Remove customers',
      description:
        'This method removes one or more customers from a service desk. The service desk must have closed access. If any of the passed customers are not associated with the service desk, no changes will be made for those customers and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Services desk administrator',
      operationId: 'removeCustomers',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer/invite',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.inviteCustomerParams,
      query: RestModel.inviteCustomerQuery,
      body: 'ServiceDeskCustomerInviteDTO',
      response: {
        201: t.Void(),
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        409: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Invite customer',
        description:
          "This method invites a customer to a specified service desk by sending them an email invitation, creating a new customer account if one does not already exist. The display name does not need to be unique. The record's identifiers, `name` and `key`, are automatically generated from the request details.\n\n**[Permissions](#permissions) required**: Jira Administrator Global permission & Service desk administrator",
        operationId: 'inviteCustomer',
        security: [{ OAuth2: ['manage:servicedesk-customer'] }],
      },
    },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer/skip-permission-check',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.addCustomersParams,
      body: 'ServiceDeskCustomerDTO',
      response: { 204: RestModel.addCustomersResponse204 },
      detail: {
        tags: [],
        summary: 'Add customers',
        description:
          'Adds one or more customers to a service desk on behalf of jsd-nutmeg.\n\nThis endpoint is restricted to jsd-nutmeg via ASAP authentication. It provides the same capability as the public \\{@code POST /servicedeskapi/servicedesk/\\{serviceDeskId\\}/customer\\} endpoint, but does not require a User Context Token (UCT) or Connect app user \\\\u2014 authorization is enforced entirely via the ASAP token.\n\nNo user permission checks are performed; \\{@code null\\} is passed as the acting user to bypass the permission check in the underlying service.\n\nIf any of the passed customers are already associated with the service desk, no changes will be made for those customers and the resource returns a 204 success code.',
        operationId: 'addCustomers',
      },
    },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/knowledgebase/article',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getArticlesParams,
      query: RestModel.getArticlesQuery,
      response: {
        200: 'PagedDTOArticleDTO',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get articles',
        description:
          'Returns articles which match the given query and belong to the knowledge base linked to the service desk.\n\n**[Permissions](#permissions) required**: Permission to access the service desk.',
        operationId: 'getArticles',
        security: [{ OAuth2: ['read:knowledgebase:jira-service-management'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/servicedesk/:serviceDeskId/organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getOrganizationsParams,
    query: RestModel.getOrganizationsQuery,
    response: {
      200: 'PagedDTOOrganizationDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Get organizations',
      description:
        "This method returns a list of all organizations associated with a service desk.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
      operationId: 'getOrganizations',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .post('/rest/servicedeskapi/servicedesk/:serviceDeskId/organization', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.addOrganizationParams,
    body: 'OrganizationServiceDeskUpdateDTO',
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Organization'],
      summary: 'Add organization',
      description:
        "This method adds an organization to a service desk. If the organization ID is already associated with the service desk, no change is made and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
      operationId: 'addOrganization',
      security: [{ OAuth2: ['manage:servicedesk-customer'] }],
    },
  })
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/organization',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.removeOrganizationParams,
      body: 'OrganizationServiceDeskUpdateDTO',
      response: {
        204: t.Void(),
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Organization'],
        summary: 'Remove organization',
        description:
          "This method removes an organization from a service desk. If the organization ID does not match an organization associated with the service desk, no change is made and the resource returns a 204 success code.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
        operationId: 'removeOrganization',
        security: [{ OAuth2: ['manage:servicedesk-customer'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/servicedesk/:serviceDeskId/queue', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getQueuesParams,
    query: RestModel.getQueuesQuery,
    response: {
      200: 'PagedDTOQueueDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Get queues',
      description:
        "This method returns the queues in a service desk. To include a customer request count for each queue (in the `issueCount` field) in the response, set the query parameter `includeCount` to true (its default is false).\n\n**[Permissions](#permissions) required**: service desk's Agent.",
      operationId: 'getQueues',
      security: [{ OAuth2: ['read:jira-work'] }],
    },
  })
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue/:queueId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getQueueParams,
      query: RestModel.getQueueQuery,
      response: {
        200: 'QueueDTO',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get queue',
        description:
          "This method returns a specific queues in a service desk. To include a customer request count for the queue (in the `issueCount` field) in the response, set the query parameter `includeCount` to true (its default is false).\n\n**[Permissions](#permissions) required**: service desk's Agent.",
        operationId: 'getQueue',
        security: [{ OAuth2: ['read:jira-work'] }],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue/:queueId/issue',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getIssuesInQueueParams,
      query: RestModel.getIssuesInQueueQuery,
      response: {
        200: 'PagedDTOIssueBean',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get issues in queue',
        description:
          "This method returns the customer requests in a queue. Only fields that the queue is configured to show are returned. For example, if a queue is configured to show description and due date, then only those two fields are returned for each customer request in the queue.\n\n**[Permissions](#permissions) required**: Service desk's agent.",
        operationId: 'getIssuesInQueue',
        security: [{ OAuth2: ['read:jira-work'] }],
      },
    },
  )
  .get('/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RestModel.getRequestTypesParams,
    query: RestModel.getRequestTypesQuery,
    response: {
      200: 'PagedDTORequestTypeDTO',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Get request types',
      description:
        'This method returns all customer request types from a service desk. There are two parameters for filtering the returned list:\n\n *  `groupId` which filters the results to items in the customer request type group.\n *  `searchQuery` which is matched against request types\' `name` or `description`. For example, the strings "Install", "Inst", "Equi", or "Equipment" will match a request type with the *name* "Equipment Installation Request".\n\n**Note:** This API by default will filter out request types hidden in the portal (i.e. request types without groups and request types where a user doesn\'t have permission) when `searchQuery` is provided, unless `includeHiddenRequestTypesInSearch` is set to true. Restricted request types will not be returned for those who aren\'t admins.\n\n**[Permissions](#permissions) required**: Permission to access the service desk.',
      operationId: 'getRequestTypes',
      security: [{ OAuth2: ['read:servicedesk-request'] }],
    },
  })
  .post('/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RestModel.createRequestTypeParams,
    body: 'RequestTypeCreateDTO',
    response: {
      200: 'RequestTypeDTO',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Servicedesk'],
      summary: 'Create request type',
      description:
        "This method enables a customer request type to be added to a service desk based on an issue type. Note that not all customer request type fields can be specified in the request and these fields are given the following default values:\n\n *  Request type icon is given the headset icon.\n *  Request type groups is left empty, which means this customer request type will not be visible on the [customer portal](https://confluence.atlassian.com/servicedeskcloud/configuring-the-customer-portal-732528918.html).\n *  Request type status mapping is left empty, so the request type has no custom status mapping but inherits the status map from the issue type upon which it is based.\n *  Request type field mapping is set to show the required fields as specified by the issue type used to create the customer request type.\n\n  \nThese fields can be updated by a service desk administrator using the **Request types** option in **Project settings**.  \nRequest Types are created in next-gen projects by creating Issue Types. Please use the Jira Cloud Platform Create issue type endpoint instead.\n\n**[Permissions](#permissions) required**: Service desk's administrator",
      operationId: 'createRequestType',
      security: [
        {
          OAuth2: [
            'read:requesttype:jira-service-management',
            'write:requesttype:jira-service-management',
          ],
        },
      ],
    },
  })
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/permissions/check',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: RestModel.checkRequestTypePermissionsParams,
      body: 'RequestTypePermissionCheckRequestDTO',
      response: {
        200: 'RequestTypePermissionCheckResponse',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Check request type permissions',
        description:
          "Returns:\n\n *  a list of request type IDs where the given user has permission to administer.\n *  a list of request type IDs where the given user has permission to submit the request.\n\nIf no account ID is provided, the operation returns details for the logged in user.\n\nNote that:\n\n *  invalid request type IDs are ignored.\n *  a maximum of 50 request types can be checked.\n\n**[Permissions](#permissions) required:**\n\n *  *Administer Jira* or *Project Administrator* to check the permissions for other users.\n\nHowever, Connect apps can make a call from the app server to the product to obtain permission details for any user, without admin permission. This Connect app ability doesn't apply to calls made using AP.request() in a browser.",
        operationId: 'checkRequestTypePermissions',
        security: [{ OAuth2: ['read:servicedesk-request'] }, {}],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getRequestTypeByIdParams,
      query: RestModel.getRequestTypeByIdQuery,
      response: {
        200: 'RequestTypeDTO',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get request type by id',
        description:
          'This method returns a customer request type from a service desk.\n\nThis operation can be accessed anonymously.\n\n**[Permissions](#permissions) required**: Permission to access the service desk.',
        operationId: 'getRequestTypeById',
        security: [{ OAuth2: ['read:servicedesk-request'] }, {}],
      },
    },
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deleteRequestTypeParams,
      response: {
        204: t.Void(),
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Delete request type',
        description:
          'This method deletes a customer request type from a service desk, and removes it from all customer requests.  \nThis only supports classic projects.\n\n**[Permissions](#permissions) required**: Service desk administrator.',
        operationId: 'deleteRequestType',
        security: [{ OAuth2: ['manage:jira-project'] }],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/field',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getRequestTypeFieldsParams,
      query: RestModel.getRequestTypeFieldsQuery,
      response: {
        200: 'CustomerRequestCreateMetaDTO',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get request type fields',
        description:
          "This method returns the fields for a service desk's customer request type.\n\nAlso, the following information about the user's permissions for the request type is returned:\n\n *  `canRaiseOnBehalfOf` returns `true` if the user has permission to raise customer requests on behalf of other customers. Otherwise, returns `false`.\n *  `canAddRequestParticipants` returns `true` if the user can add customer request participants. Otherwise, returns `false`.\n\n**[Permissions](#permissions) required**: Permission to view the Service Desk. However, hidden fields would be visible to only Service desk's Administrator.",
        operationId: 'getRequestTypeFields',
        security: [{ OAuth2: ['read:servicedesk-request'] }],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getPropertiesKeysParams,
      response: {
        200: 'PropertyKeys',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get properties keys',
        description:
          'Returns the keys of all properties for a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore the keys of all properties for a request type are also available by calling the Jira Cloud Platform [Get issue type property keys](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-get) endpoint.\n\n**[Permissions](#permissions) required**: The user must have permission to view the request type.',
        operationId: 'getPropertiesKeys',
        security: [{ OAuth2: ['read:servicedesk-request'] }],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getPropertyParams,
      response: {
        200: 'EntityProperty',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get property',
        description:
          'Returns the value of the property from a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore also available by calling the Jira Cloud Platform [Get issue type property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-get) endpoint.\n\n**[Permissions](#permissions) required**: User must have permission to view the request type.',
        operationId: 'getProperty',
        security: [{ OAuth2: ['read:servicedesk-request'] }],
      },
    },
  )
  .put(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.setPropertyParams,
      response: {
        200: RestModel.setPropertyResponse200,
        201: RestModel.setPropertyResponse201,
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Set property',
        description:
          'Sets the value of a request type property. Use this resource to store custom data against a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore can also be set by calling the Jira Cloud Platform [Set issue type property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-put) endpoint.\n\n**[Permissions](#permissions) required**: Jira project administrator with a Jira Service Management agent license.',
        operationId: 'setProperty',
        security: [{ OAuth2: ['manage:jira-project'] }],
      },
    },
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: RestModel.deletePropertyParams,
      response: {
        204: t.Void(),
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Delete property',
        description:
          'Removes a property from a request type.\n\nProperties for a Request Type in next-gen are stored as Issue Type properties and therefore can also be deleted by calling the Jira Cloud Platform [Delete issue type property](https://developer.atlassian.com/cloud/jira/platform/rest/v3/#api-rest-api-3-issuetype-issueTypeId-properties-propertyKey-delete) endpoint.\n\n**[Permissions](#permissions) required**: Jira project administrator with a Jira Service Management agent license.',
        operationId: 'deleteProperty',
        security: [{ OAuth2: ['manage:jira-project'] }],
      },
    },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttypegroup',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: RestModel.getRequestTypeGroupsParams,
      query: RestModel.getRequestTypeGroupsQuery,
      response: {
        200: 'PagedDTORequestTypeGroupDTO',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Servicedesk'],
        summary: 'Get request type groups',
        description:
          "This method returns a service desk's customer request type groups. Jira Service Management administrators can arrange the customer request type groups in an arbitrary order for display on the customer portal; the groups are returned in this order.\n\n**[Permissions](#permissions) required**: Permission to view the service desk.",
        operationId: 'getRequestTypeGroups',
        security: [{ OAuth2: ['read:servicedesk-request'] }],
      },
    },
  )
