import { t, type UnwrapSchema } from 'elysia'
import {
  AutocompleteResultSchema,
  CollectionSchema,
  ContactsActionSchema,
  NavigationEntrySchema,
  NavigationSettingsEntrySchema,
  OCSMetaSchema,
  ProfileDataSchema,
  ReferenceSchema,
  ReferenceProviderSchema,
  TaskProcessingTaskSchema,
  TaskProcessingTaskTypeSchema,
  TeamResourceSchema,
  TeamWithResourcesSchema,
  TextProcessingTaskSchema,
  TextToImageTaskSchema,
  UnifiedSearchProviderSchema,
  UnifiedSearchResultSchema,
} from '../../components/schemas'

export const OcsModel = {
  appPasswordGetAppPasswordHeaders: t.Object({
    'user-agent': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  appPasswordGetAppPasswordResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ apppassword: t.String() }) }),
  }),
  appPasswordGetAppPasswordResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordGetAppPasswordResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordDeleteAppPasswordHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appPasswordDeleteAppPasswordResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordDeleteAppPasswordResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordDeleteAppPasswordResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordRotateAppPasswordHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  appPasswordRotateAppPasswordResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ apppassword: t.String() }) }),
  }),
  appPasswordRotateAppPasswordResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordRotateAppPasswordResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordConfirmUserPasswordHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  appPasswordConfirmUserPasswordBody: t.Object({
    password: t.String({ minLength: 1, description: 'The password of the user' }),
  }),
  appPasswordConfirmUserPasswordResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        lastLogin: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
      }),
    }),
  }),
  appPasswordConfirmUserPasswordResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordConfirmUserPasswordResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordGetAppPasswordWithOneTimePasswordHeaders: t.Object({
    'user-agent': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  appPasswordGetAppPasswordWithOneTimePasswordResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ apppassword: t.String({ minLength: 1 }) }),
    }),
  }),
  appPasswordGetAppPasswordWithOneTimePasswordResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  appPasswordGetAppPasswordWithOneTimePasswordResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  autoCompleteGetQuery: t.Object({
    search: t.String(),
    itemType: t.Optional(t.Union([t.String(), t.Null()])),
    itemId: t.Optional(t.Union([t.String(), t.Null()])),
    sorter: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
    'shareTypes[]': t.Optional(
      t.Array(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }), {
        default: [],
      }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991, default: 10 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
  }),
  autoCompleteGetHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  autoCompleteGetResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(AutocompleteResultSchema) }),
  }),
  autoCompleteGetResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesListCollectionParams: t.Object({
    collectionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  collaborationResourcesListCollectionHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  collaborationResourcesListCollectionResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
  }),
  collaborationResourcesListCollectionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesListCollectionResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesListCollectionResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesRenameCollectionParams: t.Object({
    collectionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  collaborationResourcesRenameCollectionHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  collaborationResourcesRenameCollectionBody: t.Object({
    collectionName: t.String({ description: 'New name' }),
  }),
  collaborationResourcesRenameCollectionResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
  }),
  collaborationResourcesRenameCollectionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesRenameCollectionResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesRenameCollectionResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesAddResourceParams: t.Object({
    collectionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  collaborationResourcesAddResourceHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  collaborationResourcesAddResourceBody: t.Object({
    resourceType: t.String({ description: 'Name of the resource' }),
    resourceId: t.String({ description: 'ID of the resource' }),
  }),
  collaborationResourcesAddResourceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
  }),
  collaborationResourcesAddResourceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesAddResourceResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesAddResourceResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesRemoveResourceParams: t.Object({
    collectionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  collaborationResourcesRemoveResourceQuery: t.Object({
    resourceType: t.String(),
    resourceId: t.String(),
  }),
  collaborationResourcesRemoveResourceHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  collaborationResourcesRemoveResourceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
  }),
  collaborationResourcesRemoveResourceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesRemoveResourceResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesRemoveResourceResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesSearchCollectionsParams: t.Object({ filter: t.String() }),
  collaborationResourcesSearchCollectionsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  collaborationResourcesSearchCollectionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(CollectionSchema) }),
  }),
  collaborationResourcesSearchCollectionsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesSearchCollectionsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesGetCollectionsByResourceParams: t.Object({
    baseResourceType: t.String(),
    baseResourceId: t.String(),
  }),
  collaborationResourcesGetCollectionsByResourceHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  collaborationResourcesGetCollectionsByResourceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(CollectionSchema) }),
  }),
  collaborationResourcesGetCollectionsByResourceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesGetCollectionsByResourceResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesCreateCollectionOnResourceParams: t.Object({
    baseResourceType: t.String(),
    baseResourceId: t.String(),
  }),
  collaborationResourcesCreateCollectionOnResourceHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  collaborationResourcesCreateCollectionOnResourceBody: t.Object({
    name: t.String({ description: 'Name of the collection' }),
  }),
  collaborationResourcesCreateCollectionOnResourceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
  }),
  collaborationResourcesCreateCollectionOnResourceResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesCreateCollectionOnResourceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesCreateCollectionOnResourceResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  collaborationResourcesCreateCollectionOnResourceResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  hoverCardGetUserParams: t.Object({ userId: t.String() }),
  hoverCardGetUserHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  hoverCardGetUserResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        userId: t.String(),
        displayName: t.String(),
        actions: t.Array(ContactsActionSchema),
      }),
    }),
  }),
  hoverCardGetUserResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  hoverCardGetUserResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  navigationGetAppsNavigationQuery: t.Object({
    absolute: t.Optional(t.Boolean({ default: false })),
  }),
  navigationGetAppsNavigationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  navigationGetAppsNavigationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(NavigationEntrySchema) }),
  }),
  navigationGetAppsNavigationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  navigationGetSettingsNavigationQuery: t.Object({
    absolute: t.Optional(t.Boolean({ default: false })),
  }),
  navigationGetSettingsNavigationHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  navigationGetSettingsNavigationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(NavigationSettingsEntrySchema) }),
  }),
  navigationGetSettingsNavigationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsGetCapabilitiesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  ocsGetCapabilitiesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        version: t.Object({
          major: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          minor: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          micro: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          string: t.String(),
          edition: t.String(),
          extendedSupport: t.Boolean(),
        }),
        capabilities: t.Record(t.String(), t.Object({})),
      }),
    }),
  }),
  profileApiGetProfileFieldsParams: t.Object({ targetUserId: t.String() }),
  profileApiGetProfileFieldsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  profileApiGetProfileFieldsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ProfileDataSchema }),
  }),
  profileApiGetProfileFieldsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiGetProfileFieldsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiGetProfileFieldsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiSetVisibilityParams: t.Object({ targetUserId: t.String() }),
  profileApiSetVisibilityHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  profileApiSetVisibilityBody: t.Object({
    paramId: t.String({ description: 'ID of the parameter' }),
    visibility: t.String({ description: 'New visibility' }),
  }),
  profileApiSetVisibilityResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiSetVisibilityResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiSetVisibilityResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiSetVisibilityResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  profileApiSetVisibilityResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  referenceApiExtractHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiExtractBody: t.Object({
    text: t.String({ description: 'Text to extract from' }),
    resolve: t.Optional(t.Boolean({ description: 'Resolve the references', default: false })),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum amount of references to extract',
        default: 1,
      }),
    ),
  }),
  referenceApiExtractResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ references: t.Record(t.String(), t.Union([ReferenceSchema, t.Null()])) }),
    }),
  }),
  referenceApiExtractResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  referenceApiExtractPublicHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiExtractPublicBody: t.Object({
    text: t.String({ description: 'Text to extract from' }),
    sharingToken: t.String({ description: 'Token of the public share' }),
    resolve: t.Optional(t.Boolean({ description: 'Resolve the references', default: false })),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum amount of references to extract, limited to 15',
        default: 1,
      }),
    ),
  }),
  referenceApiExtractPublicResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ references: t.Record(t.String(), t.Union([ReferenceSchema, t.Null()])) }),
    }),
  }),
  referenceApiResolveOneQuery: t.Object({ reference: t.String() }),
  referenceApiResolveOneHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiResolveOneResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ references: t.Record(t.String(), t.Union([ReferenceSchema, t.Null()])) }),
    }),
  }),
  referenceApiResolveOneResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  referenceApiResolveHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiResolveBody: t.Object({
    references: t.Array(t.String(), { description: 'References to resolve' }),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum amount of references to resolve',
        default: 1,
      }),
    ),
  }),
  referenceApiResolveResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ references: t.Record(t.String(), t.Union([ReferenceSchema, t.Null()])) }),
    }),
  }),
  referenceApiResolveResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  referenceApiResolveOnePublicQuery: t.Object({ reference: t.String(), sharingToken: t.String() }),
  referenceApiResolveOnePublicHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiResolveOnePublicResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ references: t.Record(t.String(), t.Union([ReferenceSchema, t.Null()])) }),
    }),
  }),
  referenceApiResolvePublicHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiResolvePublicBody: t.Object({
    references: t.Array(t.String(), { description: 'References to resolve' }),
    sharingToken: t.String({ description: 'Token of the public share' }),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum amount of references to resolve, limited to 15',
        default: 1,
      }),
    ),
  }),
  referenceApiResolvePublicResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ references: t.Record(t.String(), t.Union([ReferenceSchema, t.Null()])) }),
    }),
  }),
  referenceApiGetProvidersInfoHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiGetProvidersInfoResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ReferenceProviderSchema) }),
  }),
  referenceApiGetProvidersInfoResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  referenceApiTouchProviderParams: t.Object({ providerId: t.String() }),
  referenceApiTouchProviderHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  referenceApiTouchProviderBody: t.Object({
    timestamp: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Timestamp of the last usage',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  referenceApiTouchProviderResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ success: t.Boolean() }) }),
  }),
  referenceApiTouchProviderResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiTaskTypesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiTaskTypesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ types: t.Record(t.String(), TaskProcessingTaskTypeSchema) }),
    }),
  }),
  taskProcessingApiTaskTypesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiScheduleHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiScheduleBody: t.Object({
    input: t.Record(t.String(), t.Object({}), { description: "Task's input parameters" }),
    type: t.String({ description: 'Type of the task' }),
    appId: t.String({ description: 'ID of the app that will execute the task' }),
    customId: t.Optional(
      t.String({ description: 'An arbitrary identifier for the task', default: '' }),
    ),
    webhookUri: t.Optional(
      t.Union([
        t.String({ description: 'URI to be requested when the task finishes', default: null }),
        t.Null(),
      ]),
    ),
    webhookMethod: t.Optional(
      t.Union([
        t.String({
          description:
            'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    includeWatermark: t.Optional(
      t.Boolean({
        description: 'Whether to include a watermark in the output file or not',
        default: true,
      }),
    ),
    preferStreaming: t.Optional(
      t.Boolean({
        description: 'Whether to prefer getting a progressive output from the provider or not',
        default: false,
      }),
    ),
  }),
  taskProcessingApiScheduleResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiScheduleResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiScheduleResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  taskProcessingApiScheduleResponse412: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiScheduleResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetTaskParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiGetTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiGetTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiGetTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetTaskResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiDeleteTaskParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiDeleteTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiDeleteTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiDeleteTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiDeleteTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiListTasksByAppParams: t.Object({ appId: t.String() }),
  taskProcessingApiListTasksByAppQuery: t.Object({
    customId: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  taskProcessingApiListTasksByAppHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiListTasksByAppResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ tasks: t.Array(TaskProcessingTaskSchema) }),
    }),
  }),
  taskProcessingApiListTasksByAppResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiListTasksByAppResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiListTasksQuery: t.Object({
    taskType: t.Optional(t.Union([t.String(), t.Null()])),
    customId: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  taskProcessingApiListTasksHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiListTasksResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ tasks: t.Array(TaskProcessingTaskSchema) }),
    }),
  }),
  taskProcessingApiListTasksResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiListTasksResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetFileContentsParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiGetFileContentsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiGetFileContentsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetFileContentsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetFileContentsResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiCancelTaskParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiCancelTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiCancelTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiCancelTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiCancelTaskResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiCancelTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetTaskQueuePositionParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiGetTaskQueuePositionHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiGetTaskQueuePositionResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
  }),
  taskProcessingApiGetTaskQueuePositionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetTaskQueuePositionResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetTaskQueuePositionResponse412: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetTaskQueuePositionResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  teamsApiResolveOneParams: t.Object({ teamId: t.String() }),
  teamsApiResolveOneHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  teamsApiResolveOneResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ resources: t.Array(TeamResourceSchema) }),
    }),
  }),
  teamsApiResolveOneResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  teamsApiListTeamsParams: t.Object({ providerId: t.String(), resourceId: t.String() }),
  teamsApiListTeamsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  teamsApiListTeamsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ teams: t.Array(TeamWithResourcesSchema) }),
    }),
  }),
  teamsApiListTeamsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textProcessingApiTaskTypesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textProcessingApiTaskTypesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        types: t.Array(t.Object({ id: t.String(), name: t.String(), description: t.String() })),
      }),
    }),
  }),
  textProcessingApiScheduleHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textProcessingApiScheduleBody: t.Object({
    input: t.String({ description: 'Input text' }),
    type: t.String({ description: 'Type of the task' }),
    appId: t.String({ description: 'ID of the app that will execute the task' }),
    identifier: t.Optional(
      t.String({ description: 'An arbitrary identifier for the task', default: '' }),
    ),
  }),
  textProcessingApiScheduleResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TextProcessingTaskSchema }) }),
  }),
  textProcessingApiScheduleResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textProcessingApiScheduleResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textProcessingApiScheduleResponse412: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textProcessingApiScheduleResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textProcessingApiGetTaskParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  textProcessingApiGetTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textProcessingApiGetTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TextProcessingTaskSchema }) }),
  }),
  textProcessingApiGetTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textProcessingApiGetTaskResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textProcessingApiGetTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textProcessingApiDeleteTaskParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  textProcessingApiDeleteTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textProcessingApiDeleteTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TextProcessingTaskSchema }) }),
  }),
  textProcessingApiDeleteTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textProcessingApiDeleteTaskResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textProcessingApiDeleteTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textProcessingApiListTasksByAppParams: t.Object({ appId: t.String() }),
  textProcessingApiListTasksByAppQuery: t.Object({
    identifier: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  textProcessingApiListTasksByAppHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  textProcessingApiListTasksByAppResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ tasks: t.Array(TextProcessingTaskSchema) }),
    }),
  }),
  textProcessingApiListTasksByAppResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textProcessingApiListTasksByAppResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiIsAvailableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textToImageApiIsAvailableResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ isAvailable: t.Boolean() }) }),
  }),
  textToImageApiIsAvailableResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textToImageApiScheduleHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textToImageApiScheduleBody: t.Object({
    input: t.String({ description: 'Input text' }),
    appId: t.String({ description: 'ID of the app that will execute the task' }),
    identifier: t.Optional(
      t.String({ description: 'An arbitrary identifier for the task', default: '' }),
    ),
    numberOfImages: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of images to generate',
        default: 8,
      }),
    ),
  }),
  textToImageApiScheduleResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TextToImageTaskSchema }) }),
  }),
  textToImageApiScheduleResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textToImageApiScheduleResponse412: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiScheduleResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiGetTaskParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  textToImageApiGetTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textToImageApiGetTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TextToImageTaskSchema }) }),
  }),
  textToImageApiGetTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textToImageApiGetTaskResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiGetTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiDeleteTaskParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  textToImageApiDeleteTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textToImageApiDeleteTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TextToImageTaskSchema }) }),
  }),
  textToImageApiDeleteTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textToImageApiDeleteTaskResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiDeleteTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiGetImageParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    index: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  textToImageApiGetImageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textToImageApiGetImageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textToImageApiGetImageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiGetImageResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  textToImageApiListTasksByAppParams: t.Object({ appId: t.String() }),
  textToImageApiListTasksByAppQuery: t.Object({
    identifier: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  textToImageApiListTasksByAppHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  textToImageApiListTasksByAppResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ tasks: t.Array(TextToImageTaskSchema) }),
    }),
  }),
  textToImageApiListTasksByAppResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  textToImageApiListTasksByAppResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  translationApiLanguagesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  translationApiLanguagesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        languages: t.Array(
          t.Object({
            from: t.String(),
            fromLabel: t.String(),
            to: t.String(),
            toLabel: t.String(),
          }),
        ),
        languageDetection: t.Boolean(),
      }),
    }),
  }),
  translationApiTranslateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  translationApiTranslateBody: t.Object({
    text: t.String({ description: 'Text to be translated' }),
    fromLanguage: t.Optional(
      t.Union([t.String({ description: 'Language to translate from' }), t.Null()]),
    ),
    toLanguage: t.String({ description: 'Language to translate to' }),
  }),
  translationApiTranslateResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ text: t.String(), from: t.Union([t.String(), t.Null()]) }),
    }),
  }),
  translationApiTranslateResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ message: t.String(), from: t.Optional(t.Union([t.String(), t.Null()])) }),
    }),
  }),
  translationApiTranslateResponse412: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ message: t.String(), from: t.Optional(t.Union([t.String(), t.Null()])) }),
    }),
  }),
  translationApiTranslateResponse500: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ message: t.String(), from: t.Optional(t.Union([t.String(), t.Null()])) }),
    }),
  }),
  unifiedSearchGetProvidersQuery: t.Object({ from: t.Optional(t.String({ default: '' })) }),
  unifiedSearchGetProvidersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  unifiedSearchGetProvidersResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(UnifiedSearchProviderSchema) }),
  }),
  unifiedSearchGetProvidersResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  unifiedSearchSearchParams: t.Object({ providerId: t.String() }),
  unifiedSearchSearchQuery: t.Object({
    term: t.Optional(t.String({ default: '' })),
    sortOrder: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    cursor: t.Optional(
      t.Union([
        t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.String()], {
          default: null,
        }),
        t.Null(),
      ]),
    ),
    from: t.Optional(t.String({ default: '' })),
  }),
  unifiedSearchSearchHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  unifiedSearchSearchResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }),
  }),
  unifiedSearchSearchResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  unifiedSearchSearchResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiTaskTypesExAppEndpointHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiTaskTypesExAppEndpointResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ types: t.Record(t.String(), TaskProcessingTaskTypeSchema) }),
    }),
  }),
  taskProcessingApiTaskTypesExAppEndpointResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiTaskTypesExAppEndpointResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiScheduleExAppEndpointHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiScheduleExAppEndpointBody: t.Object({
    input: t.Record(t.String(), t.Object({}), { description: "Task's input parameters" }),
    type: t.String({ description: 'Type of the task' }),
    appId: t.String({ description: 'ID of the app that will execute the task' }),
    customId: t.Optional(
      t.String({ description: 'An arbitrary identifier for the task', default: '' }),
    ),
    webhookUri: t.Optional(
      t.Union([
        t.String({ description: 'URI to be requested when the task finishes', default: null }),
        t.Null(),
      ]),
    ),
    webhookMethod: t.Optional(
      t.Union([
        t.String({
          description:
            'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    includeWatermark: t.Optional(
      t.Boolean({
        description: 'Whether to include a watermark in the output file or not',
        default: true,
      }),
    ),
    preferStreaming: t.Optional(
      t.Boolean({
        description: 'Whether to prefer getting a progressive output from the provider or not',
        default: false,
      }),
    ),
  }),
  taskProcessingApiScheduleExAppEndpointResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiScheduleExAppEndpointResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiScheduleExAppEndpointResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  taskProcessingApiScheduleExAppEndpointResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiScheduleExAppEndpointResponse412: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiScheduleExAppEndpointResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetTaskExAppEndpointParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiGetTaskExAppEndpointHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiGetTaskExAppEndpointResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiGetTaskExAppEndpointResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetTaskExAppEndpointResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetTaskExAppEndpointResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetTaskExAppEndpointResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiDeleteTaskExAppEndpointParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiDeleteTaskExAppEndpointHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiDeleteTaskExAppEndpointResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiDeleteTaskExAppEndpointResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiDeleteTaskExAppEndpointResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiDeleteTaskExAppEndpointResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetFileContentsExAppParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiGetFileContentsExAppHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiGetFileContentsExAppResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetFileContentsExAppResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetFileContentsExAppResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetFileContentsExAppResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetFileContentsExAppParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiSetFileContentsExAppHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiSetFileContentsExAppResponse201: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
    }),
  }),
  taskProcessingApiSetFileContentsExAppResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetFileContentsExAppResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetFileContentsExAppResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetFileContentsExAppResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetFileContentsExAppResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetProgressParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiSetProgressHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiSetProgressBody: t.Object({
    progress: t.Number({ format: 'double', description: 'The progress' }),
  }),
  taskProcessingApiSetProgressResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiSetProgressResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetProgressResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetProgressResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetProgressResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetResultParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiSetResultHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiSetResultBody: t.Object({
    output: t.Optional(
      t.Union([
        t.Record(t.String(), t.Object({}), {
          description: 'The resulting task output, files are represented by their IDs',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    errorMessage: t.Optional(
      t.Union([
        t.String({ description: 'An error message if the task failed', default: null }),
        t.Null(),
      ]),
    ),
    userFacingErrorMessage: t.Optional(
      t.Union([
        t.String({ description: 'An error message that will be shown to the user', default: null }),
        t.Null(),
      ]),
    ),
  }),
  taskProcessingApiSetResultResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiSetResultResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetResultResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetResultResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetResultResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetIntermediateResultParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiSetIntermediateResultHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiSetIntermediateResultBody: t.Object({
    output: t.Record(t.String(), t.Object({}), {
      description: 'The intermediate task output, files are represented by their IDs',
    }),
  }),
  taskProcessingApiSetIntermediateResultResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiSetIntermediateResultResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetIntermediateResultResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiSetIntermediateResultResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiSetIntermediateResultResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiCancelTaskExAppEndpointParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  taskProcessingApiCancelTaskExAppEndpointHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiCancelTaskExAppEndpointResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ task: TaskProcessingTaskSchema }) }),
  }),
  taskProcessingApiCancelTaskExAppEndpointResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiCancelTaskExAppEndpointResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiCancelTaskExAppEndpointResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiCancelTaskExAppEndpointResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetNextScheduledTaskQuery: t.Object({
    'providerIds[]': t.Array(t.String()),
    'taskTypeIds[]': t.Array(t.String()),
  }),
  taskProcessingApiGetNextScheduledTaskHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiGetNextScheduledTaskResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ task: TaskProcessingTaskSchema, provider: t.Object({ name: t.String() }) }),
    }),
  }),
  taskProcessingApiGetNextScheduledTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetNextScheduledTaskResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetNextScheduledTaskResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiGetNextScheduledTaskBatchQuery: t.Object({
    'providerIds[]': t.Array(t.String()),
    'taskTypeIds[]': t.Array(t.String()),
    numberOfTasks: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 }),
    ),
  }),
  taskProcessingApiGetNextScheduledTaskBatchHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  taskProcessingApiGetNextScheduledTaskBatchResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        tasks: t.Array(t.Object({ task: TaskProcessingTaskSchema, provider: t.String() })),
        has_more: t.Boolean(),
      }),
    }),
  }),
  taskProcessingApiGetNextScheduledTaskBatchResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetNextScheduledTaskBatchResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiGetNextScheduledTaskBatchResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  taskProcessingApiQueueStatsQuery: t.Object({
    'taskTypeIds[]': t.Optional(t.Array(t.String(), { default: [] })),
  }),
  taskProcessingApiQueueStatsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  taskProcessingApiQueueStatsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        scheduled_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        running_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      }),
    }),
  }),
  taskProcessingApiQueueStatsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiQueueStatsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  taskProcessingApiQueueStatsResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  twoFactorApiStateQuery: t.Object({ user: t.String() }),
  twoFactorApiStateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  twoFactorApiStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Boolean()) }),
  }),
  twoFactorApiStateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiStateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiStateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiEnableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  twoFactorApiEnableBody: t.Object({
    user: t.String({ description: 'system user identifier' }),
    providers: t.Optional(
      t.Array(t.String(), { description: 'collection of TFA provider ids', default: [] }),
    ),
  }),
  twoFactorApiEnableResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Boolean()) }),
  }),
  twoFactorApiEnableResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiEnableResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiEnableResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiDisableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  twoFactorApiDisableBody: t.Object({
    user: t.String({ description: 'system user identifier' }),
    providers: t.Optional(
      t.Array(t.String(), { description: 'collection of TFA provider ids', default: [] }),
    ),
  }),
  twoFactorApiDisableResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Boolean()) }),
  }),
  twoFactorApiDisableResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiDisableResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  twoFactorApiDisableResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
