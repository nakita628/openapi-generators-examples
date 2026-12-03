import { Elysia, t } from 'elysia'
import {
  AccessTypeSchema,
  AddOrUpdateIntegrationLinkModelSchema,
  AddOrUpdateJiraIntegrationLinkModelSchema,
  AddUserToGroupRequestSchema,
  AuditLogItemModelSchema,
  AuditLogTypeSchema,
  CodeReferenceRequestSchema,
  ConfigModelSchema,
  ConfigSettingValueModelSchema,
  ConfigSettingValuesModelSchema,
  ConnectRequestSchema,
  CreateConfigRequestSchema,
  CreateEnvironmentModelSchema,
  CreateOrUpdateEnvironmentAccessModelSchema,
  CreatePermissionGroupRequestSchema,
  CreateProductRequestSchema,
  CreateSegmentModelSchema,
  CreateSettingInitialValuesSchema,
  CreateTagModelSchema,
  DeleteIntegrationLinkModelSchema,
  DeleteRepositoryReportsRequestSchema,
  EnvironmentAccessModelSchema,
  EnvironmentAccessTypeSchema,
  EnvironmentModelSchema,
  FlagReferenceSchema,
  InitialValueSchema,
  IntegrationLinkDetailSchema,
  IntegrationLinkDetailsModelSchema,
  IntegrationLinkModelSchema,
  IntegrationLinkTypeSchema,
  InviteMembersRequestSchema,
  JsonNodeSchema,
  JsonNodeOptionsSchema,
  JsonPatchSchema,
  JsonPointerSchema,
  JsonPointerKindSchema,
  MeModelSchema,
  MemberModelSchema,
  OperationTypeSchema,
  OrganizationModelSchema,
  PatchOperationSchema,
  PermissionGroupModelSchema,
  PointerSegmentSchema,
  ProductModelSchema,
  ReferenceLineSchema,
  ReferenceLinesSchema,
  RolloutPercentageItemModelSchema,
  RolloutRuleComparatorSchema,
  RolloutRuleModelSchema,
  SdkKeysModelSchema,
  SegmentComparatorSchema,
  SegmentListModelSchema,
  SegmentModelSchema,
  SettingDataModelSchema,
  SettingModelSchema,
  SettingTagModelSchema,
  SettingTypeSchema,
  SettingValueModelSchema,
  TagModelSchema,
  UpdateConfigRequestSchema,
  UpdateEnvironmentModelSchema,
  UpdatePermissionGroupRequestSchema,
  UpdateProductRequestSchema,
  UpdateSegmentModelSchema,
  UpdateSettingValueModelSchema,
  UpdateTagModelSchema,
  UserModelSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccessType: AccessTypeSchema,
    AddOrUpdateIntegrationLinkModel: AddOrUpdateIntegrationLinkModelSchema,
    AddOrUpdateJiraIntegrationLinkModel: AddOrUpdateJiraIntegrationLinkModelSchema,
    AddUserToGroupRequest: AddUserToGroupRequestSchema,
    AuditLogItemModel: AuditLogItemModelSchema,
    AuditLogType: AuditLogTypeSchema,
    CodeReferenceRequest: CodeReferenceRequestSchema,
    ConfigModel: ConfigModelSchema,
    ConfigSettingValueModel: ConfigSettingValueModelSchema,
    ConfigSettingValuesModel: ConfigSettingValuesModelSchema,
    ConnectRequest: ConnectRequestSchema,
    CreateConfigRequest: CreateConfigRequestSchema,
    CreateEnvironmentModel: CreateEnvironmentModelSchema,
    CreateOrUpdateEnvironmentAccessModel: CreateOrUpdateEnvironmentAccessModelSchema,
    CreatePermissionGroupRequest: CreatePermissionGroupRequestSchema,
    CreateProductRequest: CreateProductRequestSchema,
    CreateSegmentModel: CreateSegmentModelSchema,
    CreateSettingInitialValues: CreateSettingInitialValuesSchema,
    CreateTagModel: CreateTagModelSchema,
    DeleteIntegrationLinkModel: DeleteIntegrationLinkModelSchema,
    DeleteRepositoryReportsRequest: DeleteRepositoryReportsRequestSchema,
    EnvironmentAccessModel: EnvironmentAccessModelSchema,
    EnvironmentAccessType: EnvironmentAccessTypeSchema,
    EnvironmentModel: EnvironmentModelSchema,
    FlagReference: FlagReferenceSchema,
    InitialValue: InitialValueSchema,
    IntegrationLinkDetail: IntegrationLinkDetailSchema,
    IntegrationLinkDetailsModel: IntegrationLinkDetailsModelSchema,
    IntegrationLinkModel: IntegrationLinkModelSchema,
    IntegrationLinkType: IntegrationLinkTypeSchema,
    InviteMembersRequest: InviteMembersRequestSchema,
    JsonNode: JsonNodeSchema,
    JsonNodeOptions: JsonNodeOptionsSchema,
    JsonPatch: JsonPatchSchema,
    JsonPointer: JsonPointerSchema,
    JsonPointerKind: JsonPointerKindSchema,
    MeModel: MeModelSchema,
    MemberModel: MemberModelSchema,
    OperationType: OperationTypeSchema,
    OrganizationModel: OrganizationModelSchema,
    PatchOperation: PatchOperationSchema,
    PermissionGroupModel: PermissionGroupModelSchema,
    PointerSegment: PointerSegmentSchema,
    ProductModel: ProductModelSchema,
    ReferenceLine: ReferenceLineSchema,
    ReferenceLines: ReferenceLinesSchema,
    RolloutPercentageItemModel: RolloutPercentageItemModelSchema,
    RolloutRuleComparator: RolloutRuleComparatorSchema,
    RolloutRuleModel: RolloutRuleModelSchema,
    SdkKeysModel: SdkKeysModelSchema,
    SegmentComparator: SegmentComparatorSchema,
    SegmentListModel: SegmentListModelSchema,
    SegmentModel: SegmentModelSchema,
    SettingDataModel: SettingDataModelSchema,
    SettingModel: SettingModelSchema,
    SettingTagModel: SettingTagModelSchema,
    SettingType: SettingTypeSchema,
    SettingValueModel: SettingValueModelSchema,
    TagModel: TagModelSchema,
    UpdateConfigRequest: UpdateConfigRequestSchema,
    UpdateEnvironmentModel: UpdateEnvironmentModelSchema,
    UpdatePermissionGroupRequest: UpdatePermissionGroupRequestSchema,
    UpdateProductRequest: UpdateProductRequestSchema,
    UpdateSegmentModel: UpdateSegmentModelSchema,
    UpdateSettingValueModel: UpdateSettingValueModelSchema,
    UpdateTagModel: UpdateTagModelSchema,
    UserModel: UserModelSchema,
  })
  .post('/v1/code-references', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CodeReferenceRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: { tags: ['Code References'], operationId: 'postV1CodeReferences' },
  })
  .post('/v1/code-references/delete-reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteRepositoryReportsRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: { tags: ['Code References'], operationId: 'postV1CodeReferencesDeleteReports' },
  })
  .get('/v1/configs/:configId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigParams,
    response: { 200: 'ConfigModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Configs'],
      summary: 'Get Config',
      description: 'This endpoint returns the metadata of a Config\nidentified by the `configId`.',
      operationId: 'get-config',
    },
  })
  .put('/v1/configs/:configId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateConfigParams,
    body: 'UpdateConfigRequest',
    response: { 200: 'ConfigModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Configs'],
      summary: 'Update Config',
      description: 'This endpoint updates a Config identified by the `configId` parameter.',
      operationId: 'update-config',
    },
  })
  .delete('/v1/configs/:configId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteConfigParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Configs'],
      summary: 'Delete Config',
      description: 'This endpoint removes a Config identified by the `configId` parameter.',
      operationId: 'delete-config',
    },
  })
  .get('/v1/configs/:configId/deleted-settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDeletedSettingsParams,
    response: {
      200: V1Model.getDeletedSettingsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Audit logs'],
      summary: 'List Deleted Settings',
      description:
        'This endpoint returns the list of Feature Flags and Settings that were deleted from the given Config.',
      operationId: 'get-deleted-settings',
    },
  })
  .get('/v1/configs/:configId/environments/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSdkKeysParams,
    response: { 200: 'SdkKeysModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['SDK Keys'],
      summary: 'Get SDK Key',
      description: 'This endpoint returns the SDK Key for your Config in a specified Environment.',
      operationId: 'get-sdk-keys',
    },
  })
  .get('/v1/configs/:configId/environments/:environmentId/values', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSettingValuesParams,
    response: {
      200: 'ConfigSettingValuesModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Feature Flag & Setting values'],
      summary: 'Get values',
      description:
        "This endpoint returns the value of a specified Config's Feature Flags or Settings identified by the `configId` parameter\nin a specified Environment identified by the `environmentId` parameter.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).",
      operationId: 'get-setting-values',
    },
  })
  .get('/v1/configs/:configId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSettingsParams,
    response: {
      200: V1Model.getSettingsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Feature Flags & Settings'],
      summary: 'List Flags',
      description:
        'This endpoint returns the list of the Feature Flags and Settings defined in a \nspecified Config, identified by the `configId` parameter.',
      operationId: 'get-settings',
    },
  })
  .post('/v1/configs/:configId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createSettingParams,
    body: 'CreateSettingInitialValues',
    response: { 201: 'SettingModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Feature Flags & Settings'],
      summary: 'Create Flag',
      description:
        'This endpoint creates a new Feature Flag or Setting in a specified Config\nidentified by the `configId` parameter.\n\n**Important:** The `key` attribute must be unique within the given Config.',
      operationId: 'create-setting',
    },
  })
  .get('/v1/environments/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEnvironmentParams,
    response: {
      200: 'EnvironmentModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get Environment',
      description:
        'This endpoint returns the metadata of an Environment \nidentified by the `environmentId`.',
      operationId: 'get-environment',
    },
  })
  .put('/v1/environments/:environmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateEnvironmentParams,
    body: 'UpdateEnvironmentModel',
    response: {
      200: 'EnvironmentModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Update Environment',
      description:
        'This endpoint updates an Environment identified by the `environmentId` parameter.',
      operationId: 'update-environment',
    },
  })
  .delete('/v1/environments/:environmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteEnvironmentParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Environments'],
      summary: 'Delete Environment',
      description:
        'This endpoint removes an Environment identified by the `environmentId` parameter.',
      operationId: 'delete-environment',
    },
  })
  .post(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.addOrUpdateIntegrationLinkParams,
      body: 'AddOrUpdateIntegrationLinkModel',
      response: {
        200: 'IntegrationLinkModel',
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Integration links'],
        summary: 'Add or update Integration link',
        operationId: 'add-or-update-integration-link',
      },
    },
  )
  .delete(
    '/v1/environments/:environmentId/settings/:settingId/integrationLinks/:integrationLinkType/:key',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: V1Model.deleteIntegrationLinkParams,
      response: {
        200: 'DeleteIntegrationLinkModel',
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Integration links'],
        summary: 'Delete Integration link',
        operationId: 'delete-integration-link',
      },
    },
  )
  .get('/v1/environments/:environmentId/settings/:settingId/value', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSettingValueParams,
    response: {
      200: 'SettingValueModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Feature Flag & Setting values'],
      summary: 'Get value',
      description:
        'This endpoint returns the value of a Feature Flag or Setting \nin a specified Environment identified by the `environmentId` parameter.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).',
      operationId: 'get-setting-value',
    },
  })
  .put(
    '/v1/environments/:environmentId/settings/:settingId/value',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.replaceSettingValueParams,
      query: V1Model.replaceSettingValueQuery,
      body: 'UpdateSettingValueModel',
      response: {
        200: 'SettingValueModel',
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Feature Flag & Setting values'],
        summary: 'Replace value',
        description:
          'This endpoint replaces the whole value of a Feature Flag or Setting in a specified Environment.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\n**Important:** As this endpoint is doing a complete replace, it\'s important to set every other attribute that you don\'t \nwant to change in its original state. Not listing one means that it will reset.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send a replace request body as below:\n```\n{\n\t"value": true\n}\n```\nThen besides that the default value is set to `true`, all the Percentage Rules are deleted. \nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [],\n\t"rolloutRules": [],\n\t"value": true\n}\n```\n\nThe `rolloutRules` property describes two types of rules:\n\n- **Targeting rules**: When you want to add or update a targenting rule, the `comparator`, `comparisonAttribute`, and `comparisonValue` members are required.\n- **Segment rules**: When you want to add add or update a segment rule, the `segmentId` which identifies the desired segment and the `segmentComparator` members are required.',
        operationId: 'replace-setting-value',
      },
    },
  )
  .patch(
    '/v1/environments/:environmentId/settings/:settingId/value',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.updateSettingValueParams,
      query: V1Model.updateSettingValueQuery,
      body: 'JsonPatch',
      response: {
        200: 'SettingValueModel',
        204: t.Void(),
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['Feature Flag & Setting values'],
        summary: 'Update value',
        description:
          'This endpoint updates the value of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Environment.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change. It supports collection reordering, so it also \ncan be used for reordering the targeting rules of a Feature Flag or Setting.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send an update request body as below:\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/value",\n\t\t"value": true\n\t}\n]\n```\nOnly the default value is going to be set to `true` and all the Percentage Rules are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": true\n}\n```\n\nThe `rolloutRules` property describes two types of rules:\n\n- **Targeting rules**: When you want to add or update a targenting rule, the `comparator`, `comparisonAttribute`, and `comparisonValue` members are required.\n- **Segment rules**: When you want to add add or update a segment rule, the `segmentId` which identifies the desired segment and the `segmentComparator` members are required.',
        operationId: 'update-setting-value',
      },
    },
  )
  .get('/v1/integrationLink/:integrationLinkType/:key/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getIntegrationLinkDetailsParams,
    response: {
      200: 'IntegrationLinkDetailsModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Integration links'],
      summary: 'Get Integration link',
      operationId: 'get-integration-link-details',
    },
  })
  .post('/v1/jira/Connect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConnectRequest',
    response: { 200: t.Void(), 401: t.Void(), 429: t.Void() },
    detail: { tags: ['Integration links'], operationId: 'postV1JiraConnect' },
  })
  .post(
    '/v1/jira/environments/:environmentId/settings/:settingId/integrationLinks/:key',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.jiraAddOrUpdateIntegrationLinkParams,
      body: 'AddOrUpdateJiraIntegrationLinkModel',
      response: {
        200: 'IntegrationLinkModel',
        400: t.Void(),
        401: t.Void(),
        404: t.Void(),
        429: t.Void(),
      },
      detail: { tags: ['Integration links'], operationId: 'jira-add-or-update-integration-link' },
    },
  )
  .get('/v1/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MeModel', 401: t.Void(), 429: t.Void() },
    detail: { tags: ['Me'], summary: 'Get authenticated user details', operationId: 'get-me' },
  })
  .get('/v1/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getOrganizationsResponse200, 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'List Organizations',
      description: 'This endpoint returns the list of the Organizations that belongs to the user.',
      operationId: 'get-organizations',
    },
  })
  .get('/v1/organizations/:organizationId/auditlogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrganizationAuditlogsParams,
    query: V1Model.getOrganizationAuditlogsQuery,
    response: {
      200: V1Model.getOrganizationAuditlogsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Audit logs'],
      summary: 'List Audit log items for Organization',
      description:
        'This endpoint returns the list of Audit log items for a given Organization \nand the result can be optionally filtered by Product and/or Config and/or Environment.',
      operationId: 'get-organization-auditlogs',
    },
  })
  .get('/v1/organizations/:organizationId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getOrganizationMembersParams,
    response: {
      200: V1Model.getOrganizationMembersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Members'],
      summary: 'List Organization Members',
      description:
        'This endpoint returns the list of Members that belongs \nto the given Organization, identified by the `organizationId` parameter.',
      operationId: 'get-organization-members',
    },
  })
  .post('/v1/organizations/:organizationId/members/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addMemberToGroupParams,
    body: 'AddUserToGroupRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Update Member Permissions',
      description:
        'This endpoint adds a Member identified by the `userId` to one or more Permission Groups. \nThis endpoint can also be used to move a Member between Permission Groups within a Product.\nOnly a single Permission Group can be set per Product.',
      operationId: 'add-member-to-group',
    },
  })
  .delete('/v1/organizations/:organizationId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteOrganizationMemberParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Delete Member from Organization',
      description:
        'This endpoint removes a Member identified by the `userId` from the \ngiven Organization identified by the `organizationId` parameter.',
      operationId: 'delete-organization-member',
    },
  })
  .post('/v1/organizations/:organizationId/products', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createProductParams,
    body: 'CreateProductRequest',
    response: { 201: 'ProductModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Create Product',
      description:
        'This endpoint creates a new Product in a specified Organization \nidentified by the `organizationId` parameter, which can be obtained from the [List Organizations](#operation/get-organizations) endpoint.',
      operationId: 'create-product',
    },
  })
  .get('/v1/permissions/:permissionGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPermissionGroupParams,
    response: {
      200: 'PermissionGroupModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Permission Groups'],
      summary: 'Get Permission Group',
      description:
        'This endpoint returns the metadata of a Permission Group \nidentified by the `permissionGroupId`.',
      operationId: 'get-permission-group',
    },
  })
  .put('/v1/permissions/:permissionGroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updatePermissionGroupParams,
    body: 'UpdatePermissionGroupRequest',
    response: {
      200: 'PermissionGroupModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Permission Groups'],
      summary: 'Update Permission Group',
      description:
        'This endpoint updates a Permission Group identified by the `permissionGroupId` parameter.',
      operationId: 'update-permission-group',
    },
  })
  .delete('/v1/permissions/:permissionGroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deletePermissionGroupParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Permission Groups'],
      summary: 'Delete Permission Group',
      description:
        'This endpoint removes a Permission Group identified by the `permissionGroupId` parameter.',
      operationId: 'delete-permission-group',
    },
  })
  .get('/v1/products', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getProductsResponse200, 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'List Products',
      description: 'This endpoint returns the list of the Products that belongs to the user.',
      operationId: 'get-products',
    },
  })
  .get('/v1/products/:productId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProductParams,
    response: { 200: 'ProductModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Get Product',
      description:
        'This endpoint returns the metadata of a Product \nidentified by the `productId`.',
      operationId: 'get-product',
    },
  })
  .put('/v1/products/:productId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateProductParams,
    body: 'UpdateProductRequest',
    response: { 200: 'ProductModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Update Product',
      description: 'This endpoint updates a Product identified by the `productId` parameter.',
      operationId: 'update-product',
    },
  })
  .delete('/v1/products/:productId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProductParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'Delete Product',
      description: 'This endpoint removes a Product identified by the `productId` parameter.',
      operationId: 'delete-product',
    },
  })
  .get('/v1/products/:productId/auditlogs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAuditlogsParams,
    query: V1Model.getAuditlogsQuery,
    response: {
      200: V1Model.getAuditlogsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Audit logs'],
      summary: 'List Audit log items for Product',
      description:
        'This endpoint returns the list of Audit log items for a given Product \nand the result can be optionally filtered by Config and/or Environment.',
      operationId: 'get-auditlogs',
    },
  })
  .get('/v1/products/:productId/configs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getConfigsParams,
    response: {
      200: V1Model.getConfigsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Configs'],
      summary: 'List Configs',
      description:
        'This endpoint returns the list of the Configs that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-configs',
    },
  })
  .post('/v1/products/:productId/configs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createConfigParams,
    body: 'CreateConfigRequest',
    response: { 201: 'ConfigModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Configs'],
      summary: 'Create Config',
      description:
        'This endpoint creates a new Config in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-config',
    },
  })
  .get('/v1/products/:productId/environments', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getEnvironmentsParams,
    response: {
      200: V1Model.getEnvironmentsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'List Environments',
      description:
        'This endpoint returns the list of the Environments that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-environments',
    },
  })
  .post('/v1/products/:productId/environments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createEnvironmentParams,
    body: 'CreateEnvironmentModel',
    response: {
      201: 'EnvironmentModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Create Environment',
      description:
        'This endpoint creates a new Environment in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-environment',
    },
  })
  .get('/v1/products/:productId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getProductMembersParams,
    response: {
      200: V1Model.getProductMembersResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Members'],
      summary: 'List Product Members',
      description:
        'This endpoint returns the list of Members that belongs \nto the given Product, identified by the `productId` parameter.',
      operationId: 'get-product-members',
    },
  })
  .post('/v1/products/:productId/members/invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.inviteMemberParams,
    body: 'InviteMembersRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Invite Member',
      description:
        'This endpoint invites a Member into the given Product identified by the `productId` parameter.',
      operationId: 'invite-member',
    },
  })
  .delete('/v1/products/:productId/members/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteProductMemberParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Delete Member from Product',
      description:
        'This endpoint removes a Member identified by the `userId` from the \ngiven Product identified by the `productId` parameter.',
      operationId: 'delete-product-member',
    },
  })
  .get('/v1/products/:productId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPermissionGroupsParams,
    response: {
      200: V1Model.getPermissionGroupsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Permission Groups'],
      summary: 'List Permission Groups',
      description:
        'This endpoint returns the list of the Permission Groups that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-permission-groups',
    },
  })
  .post('/v1/products/:productId/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createPermissionGroupParams,
    body: 'CreatePermissionGroupRequest',
    response: {
      201: 'PermissionGroupModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Permission Groups'],
      summary: 'Create Permission Group',
      description:
        'This endpoint creates a new Permission Group in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-permission-group',
    },
  })
  .get('/v1/products/:productId/segments', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSegmentsParams,
    response: {
      200: V1Model.getSegmentsResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Segments'],
      summary: 'List Segments',
      description:
        'This endpoint returns the list of the Segments that belongs to the given Product identified by the\n`productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'get-segments',
    },
  })
  .post('/v1/products/:productId/segments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createSegmentParams,
    body: 'CreateSegmentModel',
    response: { 201: 'SegmentModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Segments'],
      summary: 'Create Segment',
      description:
        'This endpoint creates a new Segment in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-segment',
    },
  })
  .get('/v1/products/:productId/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTagsParams,
    response: { 200: V1Model.getTagsResponse200, 401: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'List Tags',
      description:
        'This endpoint returns the list of the Tags in a \nspecified Product, identified by the `productId` parameter.',
      operationId: 'get-tags',
    },
  })
  .post('/v1/products/:productId/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.createTagParams,
    body: 'CreateTagModel',
    response: { 201: 'TagModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Create Tag',
      description:
        'This endpoint creates a new Tag in a specified Product \nidentified by the `productId` parameter, which can be obtained from the [List Products](#operation/get-products) endpoint.',
      operationId: 'create-tag',
    },
  })
  .get('/v1/segments/:segmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSegmentParams,
    response: { 200: 'SegmentModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Segments'],
      summary: 'Get Segment',
      description:
        'This endpoint returns the metadata of a Segment\nidentified by the `segmentId`.',
      operationId: 'get-segment',
    },
  })
  .put('/v1/segments/:segmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateSegmentParams,
    body: 'UpdateSegmentModel',
    response: { 200: 'SegmentModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Segments'],
      summary: 'Update Segment',
      description: 'This endpoint updates a Segment identified by the `segmentId` parameter.',
      operationId: 'update-segment',
    },
  })
  .delete('/v1/segments/:segmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSegmentParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Segments'],
      summary: 'Delete Segment',
      description: 'This endpoint removes a Segment identified by the `segmentId` parameter.',
      operationId: 'delete-segment',
    },
  })
  .get('/v1/settings/:settingKeyOrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSettingParams,
    response: { 200: 'SettingModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Feature Flags & Settings'],
      summary: 'Get Flag',
      description:
        'This endpoint returns the metadata attributes of a Feature Flag or Setting \nidentified by the `settingId` parameter.',
      operationId: 'get-setting',
    },
  })
  .delete('/v1/settings/:settingKeyOrId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteSettingParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Feature Flags & Settings'],
      summary: 'Delete Flag',
      description:
        'This endpoint removes a Feature Flag or Setting from a specified Config, \nidentified by the `configId` parameter.',
      operationId: 'delete-setting',
    },
  })
  .patch('/v1/settings/:settingKeyOrId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateSettingParams,
    body: 'JsonPatch',
    response: { 200: 'SettingModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Feature Flags & Settings'],
      summary: 'Update Flag',
      description:
        'This endpoint updates the metadata of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Config.\n\nOnly the `name`, `hint` and `tags` attributes are modifiable by this endpoint.\nThe `tags` attribute is a simple collection of the [tag IDs](#operation/get-tags) attached to the given setting.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change.\n\nFor example: We have the following resource.\n```\n{\n\t"settingId": 5345,\n\t"key": "myGrandFeature",\n\t"name": "Tihs is a naem with soem typos.",\n\t"hint": "This flag controls my grandioso feature.",\n\t"settingType": "boolean",\n\t"tags": [\n\t\t{\n\t\t\t"tagId": 0,\n\t\t\t"name": "sample tag",\n\t\t\t"color": "whale"\n\t\t}\n\t]\n}\n```\nIf we send an update request body as below (it changes the name and adds the already existing tag with the id 2):\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/name",\n\t\t"value": "This is the name without typos."\n\t},\n\t{\n\t\t"op": "add",\n\t\t"path": "/tags/-",\n\t\t"value": 2\n\t}\n]\n```\nOnly the `name` and `tags` are going to be updated and all the other attributes are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"settingId": 5345,\n\t"key": "myGrandFeature",\n\t"name": "This is the name without typos.",\n\t"hint": "This flag controls my grandioso feature.",\n\t"settingType": "boolean",\n\t"tags": [\n\t\t{\n\t\t\t"tagId": 0,\n\t\t\t"name": "sample tag",\n\t\t\t"color": "whale"\n\t\t},\n\t\t{\n\t\t\t"tagId": 2,\n\t\t\t"name": "another tag",\n\t\t\t"color": "koala"\n\t\t}\n\t]\n}\n```',
      operationId: 'update-setting',
    },
  })
  .get('/v1/settings/:settingKeyOrId/value', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSettingValueBySdkkeyParams,
    headers: V1Model.getSettingValueBySdkkeyHeaders,
    response: {
      200: 'SettingValueModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Feature Flag & Setting values using SDK Key'],
      summary: 'Get value',
      description:
        'This endpoint returns the value of a Feature Flag or Setting \nin a specified Environment identified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nThe most important attributes in the response are the `value`, `rolloutRules` and `percentageRules`.\nThe `value` represents what the clients will get when the evaluation requests of our SDKs \nare not matching to any of the defined Targeting or Percentage Rules, or when there are no additional rules to evaluate.\n\nThe `rolloutRules` and `percentageRules` attributes are representing the current \nTargeting and Percentage Rules configuration of the actual Feature Flag or Setting \nin an **ordered** collection, which means the order of the returned rules is matching to the\nevaluation order. You can read more about these rules [here](https://configcat.com/docs/advanced/targeting/).',
      operationId: 'get-setting-value-by-sdkkey',
    },
  })
  .put('/v1/settings/:settingKeyOrId/value', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.replaceSettingValueBySdkkeyParams,
    query: V1Model.replaceSettingValueBySdkkeyQuery,
    headers: V1Model.replaceSettingValueBySdkkeyHeaders,
    body: 'UpdateSettingValueModel',
    response: {
      200: 'SettingValueModel',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Feature Flag & Setting values using SDK Key'],
      summary: 'Replace value',
      description:
        'This endpoint replaces the value of a Feature Flag or Setting \nin a specified Environment identified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\n**Important:** As this endpoint is doing a complete replace, it\'s important to set every other attribute that you don\'t \nwant to change to its original state. Not listing one means that it will reset.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send a replace request body as below:\n```\n{\n\t"value": true\n}\n```\nThen besides that the default served value is set to `true`, all the Percentage Rules are deleted. \nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [],\n\t"rolloutRules": [],\n\t"value": true\n}\n```',
      operationId: 'replace-setting-value-by-sdkkey',
    },
  })
  .patch('/v1/settings/:settingKeyOrId/value', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateSettingValueBySdkkeyParams,
    query: V1Model.updateSettingValueBySdkkeyQuery,
    headers: V1Model.updateSettingValueBySdkkeyHeaders,
    body: 'JsonPatch',
    response: {
      200: 'SettingValueModel',
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Feature Flag & Setting values using SDK Key'],
      summary: 'Update value',
      description:
        'This endpoint updates the value of a Feature Flag or Setting \nwith a collection of [JSON Patch](http://jsonpatch.com) operations in a specified Environment\nidentified by the <a target="_blank" rel="noopener noreferrer" href="https://app.configcat.com/sdkkey">SDK key</a> passed in the `X-CONFIGCAT-SDKKEY` header.\n\nOnly the `value`, `rolloutRules` and `percentageRules` attributes are modifiable by this endpoint.\n\nThe advantage of using JSON Patch is that you can describe individual update operations on a resource\nwithout touching attributes that you don\'t want to change. It supports collection reordering, so it also \ncan be used for reordering the targeting rules of a Feature Flag or Setting.\n\nFor example: We have the following resource.\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": false\n}\n```\nIf we send an update request body as below:\n```\n[\n\t{\n\t\t"op": "replace",\n\t\t"path": "/value",\n\t\t"value": true\n\t}\n]\n```\nOnly the default served value is going to be set to `true` and all the Percentage Rules are remaining unchanged.\nSo we get a response like this:\n```\n{\n\t"rolloutPercentageItems": [\n\t\t{\n\t\t\t"percentage": 30,\n\t\t\t"value": true\n\t\t},\n\t\t{\n\t\t\t"percentage": 70,\n\t\t\t"value": false\n\t\t}\n\t],\n\t"rolloutRules": [],\n\t"value": true\n}\n```',
      operationId: 'update-setting-value-by-sdkkey',
    },
  })
  .get('/v1/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTagParams,
    response: { 200: 'TagModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Get Tag',
      description: 'This endpoint returns the metadata of a Tag \nidentified by the `tagId`.',
      operationId: 'get-tag',
    },
  })
  .put('/v1/tags/:tagId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTagParams,
    body: 'UpdateTagModel',
    response: { 200: 'TagModel', 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Update Tag',
      description: 'This endpoint updates a Tag identified by the `tagId` parameter.',
      operationId: 'update-tag',
    },
  })
  .delete('/v1/tags/:tagId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTagParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Delete Tag',
      description:
        'This endpoint deletes a Tag identified by the `tagId` parameter. To remove a Tag from a Feature Flag or Setting use the [Update Flag](#operation/update-setting) endpoint.',
      operationId: 'delete-tag',
    },
  })
  .get('/v1/tags/:tagId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getSettingsByTagParams,
    response: {
      200: V1Model.getSettingsByTagResponse200,
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Tags'],
      summary: 'List Settings by Tag',
      description:
        'This endpoint returns the list of the Settings that \nhas the specified Tag, identified by the `tagId` parameter.',
      operationId: 'get-settings-by-tag',
    },
  })
