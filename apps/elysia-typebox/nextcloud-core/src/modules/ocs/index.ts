import { Elysia, t } from 'elysia'
import {
  AutocompleteResultSchema,
  CollectionSchema,
  ContactsActionSchema,
  NavigationEntrySchema,
  NavigationSettingsEntrySchema,
  OCSMetaSchema,
  OpenGraphObjectSchema,
  ProfileActionSchema,
  ProfileDataSchema,
  ProfileFieldsSchema,
  ReferenceSchema,
  ReferenceProviderSchema,
  ResourceSchema,
  TaskProcessingIOSchema,
  TaskProcessingShapeSchema,
  TaskProcessingTaskSchema,
  TaskProcessingTaskTypeSchema,
  TeamSchema,
  TeamResourceSchema,
  TeamWithResourcesSchema,
  TextProcessingTaskSchema,
  TextToImageTaskSchema,
  UnifiedSearchProviderSchema,
  UnifiedSearchResultSchema,
  UnifiedSearchResultEntrySchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    AutocompleteResult: AutocompleteResultSchema,
    Collection: CollectionSchema,
    ContactsAction: ContactsActionSchema,
    NavigationEntry: NavigationEntrySchema,
    NavigationSettingsEntry: NavigationSettingsEntrySchema,
    OCSMeta: OCSMetaSchema,
    OpenGraphObject: OpenGraphObjectSchema,
    ProfileAction: ProfileActionSchema,
    ProfileData: ProfileDataSchema,
    ProfileFields: ProfileFieldsSchema,
    Reference: ReferenceSchema,
    ReferenceProvider: ReferenceProviderSchema,
    Resource: ResourceSchema,
    TaskProcessingIO: TaskProcessingIOSchema,
    TaskProcessingShape: TaskProcessingShapeSchema,
    TaskProcessingTask: TaskProcessingTaskSchema,
    TaskProcessingTaskType: TaskProcessingTaskTypeSchema,
    Team: TeamSchema,
    TeamResource: TeamResourceSchema,
    TeamWithResources: TeamWithResourcesSchema,
    TextProcessingTask: TextProcessingTaskSchema,
    TextToImageTask: TextToImageTaskSchema,
    UnifiedSearchProvider: UnifiedSearchProviderSchema,
    UnifiedSearchResult: UnifiedSearchResultSchema,
    UnifiedSearchResultEntry: UnifiedSearchResultEntrySchema,
  })
  .get('/ocs/v2.php/core/getapppassword', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appPasswordGetAppPasswordHeaders,
    response: {
      200: OcsModel.appPasswordGetAppPasswordResponse200,
      401: OcsModel.appPasswordGetAppPasswordResponse401,
      403: OcsModel.appPasswordGetAppPasswordResponse403,
    },
    detail: {
      tags: ['app_password'],
      summary: 'Create app password',
      description: 'This endpoint requires password confirmation',
      operationId: 'app_password-get-app-password',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/core/apppassword', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appPasswordDeleteAppPasswordHeaders,
    response: {
      200: OcsModel.appPasswordDeleteAppPasswordResponse200,
      401: OcsModel.appPasswordDeleteAppPasswordResponse401,
      403: OcsModel.appPasswordDeleteAppPasswordResponse403,
    },
    detail: {
      tags: ['app_password'],
      summary: 'Delete app password',
      operationId: 'app_password-delete-app-password',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/core/apppassword/rotate', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appPasswordRotateAppPasswordHeaders,
    response: {
      200: OcsModel.appPasswordRotateAppPasswordResponse200,
      401: OcsModel.appPasswordRotateAppPasswordResponse401,
      403: OcsModel.appPasswordRotateAppPasswordResponse403,
    },
    detail: {
      tags: ['app_password'],
      summary: 'Rotate app password',
      operationId: 'app_password-rotate-app-password',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/core/apppassword/confirm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appPasswordConfirmUserPasswordHeaders,
    body: OcsModel.appPasswordConfirmUserPasswordBody,
    response: {
      200: OcsModel.appPasswordConfirmUserPasswordResponse200,
      401: OcsModel.appPasswordConfirmUserPasswordResponse401,
      403: OcsModel.appPasswordConfirmUserPasswordResponse403,
    },
    detail: {
      tags: ['app_password'],
      summary: 'Confirm the user password',
      operationId: 'app_password-confirm-user-password',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/core/getapppassword-onetime', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.appPasswordGetAppPasswordWithOneTimePasswordHeaders,
    response: {
      200: OcsModel.appPasswordGetAppPasswordWithOneTimePasswordResponse200,
      401: OcsModel.appPasswordGetAppPasswordWithOneTimePasswordResponse401,
      403: OcsModel.appPasswordGetAppPasswordWithOneTimePasswordResponse403,
    },
    detail: {
      tags: ['app_password'],
      summary: 'Get app password with one-time password',
      operationId: 'app_password-get-app-password-with-one-time-password',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/core/autocomplete/get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.autoCompleteGetQuery,
    headers: OcsModel.autoCompleteGetHeaders,
    response: {
      200: OcsModel.autoCompleteGetResponse200,
      401: OcsModel.autoCompleteGetResponse401,
    },
    detail: {
      tags: ['auto_complete'],
      summary: 'Autocomplete a query',
      operationId: 'auto_complete-get',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.collaborationResourcesListCollectionParams,
      headers: OcsModel.collaborationResourcesListCollectionHeaders,
      response: {
        200: OcsModel.collaborationResourcesListCollectionResponse200,
        401: OcsModel.collaborationResourcesListCollectionResponse401,
        404: OcsModel.collaborationResourcesListCollectionResponse404,
        500: OcsModel.collaborationResourcesListCollectionResponse500,
      },
      detail: {
        tags: ['collaboration_resources'],
        summary: 'Get a collection',
        operationId: 'collaboration_resources-list-collection',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.collaborationResourcesRenameCollectionParams,
      headers: OcsModel.collaborationResourcesRenameCollectionHeaders,
      body: OcsModel.collaborationResourcesRenameCollectionBody,
      response: {
        200: OcsModel.collaborationResourcesRenameCollectionResponse200,
        401: OcsModel.collaborationResourcesRenameCollectionResponse401,
        404: OcsModel.collaborationResourcesRenameCollectionResponse404,
        500: OcsModel.collaborationResourcesRenameCollectionResponse500,
      },
      detail: {
        tags: ['collaboration_resources'],
        summary: 'Rename a collection',
        operationId: 'collaboration_resources-rename-collection',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.collaborationResourcesAddResourceParams,
      headers: OcsModel.collaborationResourcesAddResourceHeaders,
      body: OcsModel.collaborationResourcesAddResourceBody,
      response: {
        200: OcsModel.collaborationResourcesAddResourceResponse200,
        401: OcsModel.collaborationResourcesAddResourceResponse401,
        404: OcsModel.collaborationResourcesAddResourceResponse404,
        500: OcsModel.collaborationResourcesAddResourceResponse500,
      },
      detail: {
        tags: ['collaboration_resources'],
        summary: 'Add a resource to a collection',
        operationId: 'collaboration_resources-add-resource',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.collaborationResourcesRemoveResourceParams,
      query: OcsModel.collaborationResourcesRemoveResourceQuery,
      headers: OcsModel.collaborationResourcesRemoveResourceHeaders,
      response: {
        200: OcsModel.collaborationResourcesRemoveResourceResponse200,
        401: OcsModel.collaborationResourcesRemoveResourceResponse401,
        404: OcsModel.collaborationResourcesRemoveResourceResponse404,
        500: OcsModel.collaborationResourcesRemoveResourceResponse500,
      },
      detail: {
        tags: ['collaboration_resources'],
        summary: 'Remove a resource from a collection',
        operationId: 'collaboration_resources-remove-resource',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/collections/search/:filter',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.collaborationResourcesSearchCollectionsParams,
      headers: OcsModel.collaborationResourcesSearchCollectionsHeaders,
      response: {
        200: OcsModel.collaborationResourcesSearchCollectionsResponse200,
        401: OcsModel.collaborationResourcesSearchCollectionsResponse401,
        404: OcsModel.collaborationResourcesSearchCollectionsResponse404,
      },
      detail: {
        tags: ['collaboration_resources'],
        summary: 'Search for collections',
        operationId: 'collaboration_resources-search-collections',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/:baseResourceType/:baseResourceId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.collaborationResourcesGetCollectionsByResourceParams,
      headers: OcsModel.collaborationResourcesGetCollectionsByResourceHeaders,
      response: {
        200: OcsModel.collaborationResourcesGetCollectionsByResourceResponse200,
        401: OcsModel.collaborationResourcesGetCollectionsByResourceResponse401,
        404: OcsModel.collaborationResourcesGetCollectionsByResourceResponse404,
      },
      detail: {
        tags: ['collaboration_resources'],
        summary: 'Get collections by resource',
        operationId: 'collaboration_resources-get-collections-by-resource',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/collaboration/resources/:baseResourceType/:baseResourceId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.collaborationResourcesCreateCollectionOnResourceParams,
      headers: OcsModel.collaborationResourcesCreateCollectionOnResourceHeaders,
      body: OcsModel.collaborationResourcesCreateCollectionOnResourceBody,
      response: {
        200: OcsModel.collaborationResourcesCreateCollectionOnResourceResponse200,
        400: OcsModel.collaborationResourcesCreateCollectionOnResourceResponse400,
        401: OcsModel.collaborationResourcesCreateCollectionOnResourceResponse401,
        404: OcsModel.collaborationResourcesCreateCollectionOnResourceResponse404,
        500: OcsModel.collaborationResourcesCreateCollectionOnResourceResponse500,
      },
      detail: {
        tags: ['collaboration_resources'],
        summary: 'Create a collection for a resource',
        operationId: 'collaboration_resources-create-collection-on-resource',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/hovercard/v1/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.hoverCardGetUserParams,
    headers: OcsModel.hoverCardGetUserHeaders,
    response: {
      200: OcsModel.hoverCardGetUserResponse200,
      401: OcsModel.hoverCardGetUserResponse401,
      404: OcsModel.hoverCardGetUserResponse404,
    },
    detail: {
      tags: ['hover_card'],
      summary: 'Get the account details for a hovercard',
      operationId: 'hover_card-get-user',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/core/navigation/apps', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.navigationGetAppsNavigationQuery,
    headers: OcsModel.navigationGetAppsNavigationHeaders,
    response: {
      200: OcsModel.navigationGetAppsNavigationResponse200,
      304: t.Void(),
      401: OcsModel.navigationGetAppsNavigationResponse401,
    },
    detail: {
      tags: ['navigation'],
      summary: 'Get the apps navigation',
      operationId: 'navigation-get-apps-navigation',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/core/navigation/settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.navigationGetSettingsNavigationQuery,
    headers: OcsModel.navigationGetSettingsNavigationHeaders,
    response: {
      200: OcsModel.navigationGetSettingsNavigationResponse200,
      304: t.Void(),
      401: OcsModel.navigationGetSettingsNavigationResponse401,
    },
    detail: {
      tags: ['navigation'],
      summary: 'Get the settings navigation',
      operationId: 'navigation-get-settings-navigation',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/cloud/capabilities', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.ocsGetCapabilitiesHeaders,
    response: { 200: OcsModel.ocsGetCapabilitiesResponse200 },
    detail: {
      tags: ['ocs'],
      summary: 'Get the capabilities',
      operationId: 'ocs-get-capabilities',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/profile/:targetUserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.profileApiGetProfileFieldsParams,
    headers: OcsModel.profileApiGetProfileFieldsHeaders,
    response: {
      200: OcsModel.profileApiGetProfileFieldsResponse200,
      400: OcsModel.profileApiGetProfileFieldsResponse400,
      401: OcsModel.profileApiGetProfileFieldsResponse401,
      404: OcsModel.profileApiGetProfileFieldsResponse404,
    },
    detail: {
      tags: ['profile_api'],
      summary: 'Get profile fields for another user',
      operationId: 'profile_api-get-profile-fields',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/profile/:targetUserId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.profileApiSetVisibilityParams,
    headers: OcsModel.profileApiSetVisibilityHeaders,
    body: OcsModel.profileApiSetVisibilityBody,
    response: {
      200: OcsModel.profileApiSetVisibilityResponse200,
      400: OcsModel.profileApiSetVisibilityResponse400,
      401: OcsModel.profileApiSetVisibilityResponse401,
      403: OcsModel.profileApiSetVisibilityResponse403,
      404: OcsModel.profileApiSetVisibilityResponse404,
    },
    detail: {
      tags: ['profile_api'],
      summary: 'Update the visibility of a parameter',
      description: 'This endpoint requires password confirmation',
      operationId: 'profile_api-set-visibility',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/references/extract', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.referenceApiExtractHeaders,
    body: OcsModel.referenceApiExtractBody,
    response: {
      200: OcsModel.referenceApiExtractResponse200,
      401: OcsModel.referenceApiExtractResponse401,
    },
    detail: {
      tags: ['reference_api'],
      summary: 'Extract references from a text',
      operationId: 'reference_api-extract',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/references/extractPublic', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.referenceApiExtractPublicHeaders,
    body: OcsModel.referenceApiExtractPublicBody,
    response: { 200: OcsModel.referenceApiExtractPublicResponse200 },
    detail: {
      tags: ['reference_api'],
      summary: 'Extract references from a text',
      operationId: 'reference_api-extract-public',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/references/resolve', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.referenceApiResolveOneQuery,
    headers: OcsModel.referenceApiResolveOneHeaders,
    response: {
      200: OcsModel.referenceApiResolveOneResponse200,
      401: OcsModel.referenceApiResolveOneResponse401,
    },
    detail: {
      tags: ['reference_api'],
      summary: 'Resolve a reference',
      operationId: 'reference_api-resolve-one',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/references/resolve', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.referenceApiResolveHeaders,
    body: OcsModel.referenceApiResolveBody,
    response: {
      200: OcsModel.referenceApiResolveResponse200,
      401: OcsModel.referenceApiResolveResponse401,
    },
    detail: {
      tags: ['reference_api'],
      summary: 'Resolve multiple references',
      operationId: 'reference_api-resolve',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/references/resolvePublic', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.referenceApiResolveOnePublicQuery,
    headers: OcsModel.referenceApiResolveOnePublicHeaders,
    response: { 200: OcsModel.referenceApiResolveOnePublicResponse200 },
    detail: {
      tags: ['reference_api'],
      summary: 'Resolve from a public page',
      operationId: 'reference_api-resolve-one-public',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/references/resolvePublic', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.referenceApiResolvePublicHeaders,
    body: OcsModel.referenceApiResolvePublicBody,
    response: { 200: OcsModel.referenceApiResolvePublicResponse200 },
    detail: {
      tags: ['reference_api'],
      summary: 'Resolve multiple references from a public page',
      operationId: 'reference_api-resolve-public',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/references/providers', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.referenceApiGetProvidersInfoHeaders,
    response: {
      200: OcsModel.referenceApiGetProvidersInfoResponse200,
      401: OcsModel.referenceApiGetProvidersInfoResponse401,
    },
    detail: {
      tags: ['reference_api'],
      summary: 'Get the providers',
      operationId: 'reference_api-get-providers-info',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/references/provider/:providerId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.referenceApiTouchProviderParams,
    headers: OcsModel.referenceApiTouchProviderHeaders,
    body: OcsModel.referenceApiTouchProviderBody,
    response: {
      200: OcsModel.referenceApiTouchProviderResponse200,
      401: OcsModel.referenceApiTouchProviderResponse401,
    },
    detail: {
      tags: ['reference_api'],
      summary: 'Touch a provider',
      operationId: 'reference_api-touch-provider',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasktypes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.taskProcessingApiTaskTypesHeaders,
    response: {
      200: OcsModel.taskProcessingApiTaskTypesResponse200,
      401: OcsModel.taskProcessingApiTaskTypesResponse401,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Returns all available TaskProcessing task types',
      operationId: 'task_processing_api-task-types',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/taskprocessing/schedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.taskProcessingApiScheduleHeaders,
    body: OcsModel.taskProcessingApiScheduleBody,
    response: {
      200: OcsModel.taskProcessingApiScheduleResponse200,
      400: OcsModel.taskProcessingApiScheduleResponse400,
      401: OcsModel.taskProcessingApiScheduleResponse401,
      412: OcsModel.taskProcessingApiScheduleResponse412,
      500: OcsModel.taskProcessingApiScheduleResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Schedules a task',
      operationId: 'task_processing_api-schedule',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiGetTaskParams,
    headers: OcsModel.taskProcessingApiGetTaskHeaders,
    response: {
      200: OcsModel.taskProcessingApiGetTaskResponse200,
      401: OcsModel.taskProcessingApiGetTaskResponse401,
      404: OcsModel.taskProcessingApiGetTaskResponse404,
      500: OcsModel.taskProcessingApiGetTaskResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Gets a task including status and result',
      description: 'Tasks are removed 1 week after receiving their last update',
      operationId: 'task_processing_api-get-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/taskprocessing/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiDeleteTaskParams,
    headers: OcsModel.taskProcessingApiDeleteTaskHeaders,
    response: {
      200: OcsModel.taskProcessingApiDeleteTaskResponse200,
      401: OcsModel.taskProcessingApiDeleteTaskResponse401,
      500: OcsModel.taskProcessingApiDeleteTaskResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Deletes a task',
      operationId: 'task_processing_api-delete-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasks/app/:appId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiListTasksByAppParams,
    query: OcsModel.taskProcessingApiListTasksByAppQuery,
    headers: OcsModel.taskProcessingApiListTasksByAppHeaders,
    response: {
      200: OcsModel.taskProcessingApiListTasksByAppResponse200,
      401: OcsModel.taskProcessingApiListTasksByAppResponse401,
      500: OcsModel.taskProcessingApiListTasksByAppResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Returns tasks for the current user filtered by the appId and optional customId',
      operationId: 'task_processing_api-list-tasks-by-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.taskProcessingApiListTasksQuery,
    headers: OcsModel.taskProcessingApiListTasksHeaders,
    response: {
      200: OcsModel.taskProcessingApiListTasksResponse200,
      401: OcsModel.taskProcessingApiListTasksResponse401,
      500: OcsModel.taskProcessingApiListTasksResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary:
        'Returns tasks for the current user filtered by the optional taskType and optional customId',
      operationId: 'task_processing_api-list-tasks',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasks/:taskId/file/:fileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiGetFileContentsParams,
    headers: OcsModel.taskProcessingApiGetFileContentsHeaders,
    response: {
      200: t.Void(),
      401: OcsModel.taskProcessingApiGetFileContentsResponse401,
      404: OcsModel.taskProcessingApiGetFileContentsResponse404,
      500: OcsModel.taskProcessingApiGetFileContentsResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Returns the contents of a file referenced in a task',
      operationId: 'task_processing_api-get-file-contents',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/taskprocessing/tasks/:taskId/cancel', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiCancelTaskParams,
    headers: OcsModel.taskProcessingApiCancelTaskHeaders,
    response: {
      200: OcsModel.taskProcessingApiCancelTaskResponse200,
      401: OcsModel.taskProcessingApiCancelTaskResponse401,
      404: OcsModel.taskProcessingApiCancelTaskResponse404,
      500: OcsModel.taskProcessingApiCancelTaskResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Cancels a task',
      operationId: 'task_processing_api-cancel-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasks/:taskId/queue_position', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiGetTaskQueuePositionParams,
    headers: OcsModel.taskProcessingApiGetTaskQueuePositionHeaders,
    response: {
      200: OcsModel.taskProcessingApiGetTaskQueuePositionResponse200,
      401: OcsModel.taskProcessingApiGetTaskQueuePositionResponse401,
      404: OcsModel.taskProcessingApiGetTaskQueuePositionResponse404,
      412: OcsModel.taskProcessingApiGetTaskQueuePositionResponse412,
      500: OcsModel.taskProcessingApiGetTaskQueuePositionResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: "Get a task's position in the queue",
      operationId: 'task_processing_api-get-task-queue-position',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/teams/:teamId/resources', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.teamsApiResolveOneParams,
    headers: OcsModel.teamsApiResolveOneHeaders,
    response: {
      200: OcsModel.teamsApiResolveOneResponse200,
      401: OcsModel.teamsApiResolveOneResponse401,
    },
    detail: {
      tags: ['teams_api'],
      summary: 'Get all resources of a team',
      operationId: 'teams_api-resolve-one',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/teams/resources/:providerId/:resourceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.teamsApiListTeamsParams,
    headers: OcsModel.teamsApiListTeamsHeaders,
    response: {
      200: OcsModel.teamsApiListTeamsResponse200,
      401: OcsModel.teamsApiListTeamsResponse401,
    },
    detail: {
      tags: ['teams_api'],
      summary: 'Get all teams of a resource',
      operationId: 'teams_api-list-teams',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/textprocessing/tasktypes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.textProcessingApiTaskTypesHeaders,
    response: { 200: OcsModel.textProcessingApiTaskTypesResponse200 },
    detail: {
      tags: ['text_processing_api'],
      summary: 'This endpoint returns all available LanguageModel task types',
      operationId: 'text_processing_api-task-types',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/textprocessing/schedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.textProcessingApiScheduleHeaders,
    body: OcsModel.textProcessingApiScheduleBody,
    response: {
      200: OcsModel.textProcessingApiScheduleResponse200,
      400: OcsModel.textProcessingApiScheduleResponse400,
      401: OcsModel.textProcessingApiScheduleResponse401,
      412: OcsModel.textProcessingApiScheduleResponse412,
      500: OcsModel.textProcessingApiScheduleResponse500,
    },
    detail: {
      tags: ['text_processing_api'],
      summary: 'This endpoint allows scheduling a language model task',
      operationId: 'text_processing_api-schedule',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/textprocessing/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.textProcessingApiGetTaskParams,
    headers: OcsModel.textProcessingApiGetTaskHeaders,
    response: {
      200: OcsModel.textProcessingApiGetTaskResponse200,
      401: OcsModel.textProcessingApiGetTaskResponse401,
      404: OcsModel.textProcessingApiGetTaskResponse404,
      500: OcsModel.textProcessingApiGetTaskResponse500,
    },
    detail: {
      tags: ['text_processing_api'],
      summary:
        'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
      operationId: 'text_processing_api-get-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/textprocessing/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.textProcessingApiDeleteTaskParams,
    headers: OcsModel.textProcessingApiDeleteTaskHeaders,
    response: {
      200: OcsModel.textProcessingApiDeleteTaskResponse200,
      401: OcsModel.textProcessingApiDeleteTaskResponse401,
      404: OcsModel.textProcessingApiDeleteTaskResponse404,
      500: OcsModel.textProcessingApiDeleteTaskResponse500,
    },
    detail: {
      tags: ['text_processing_api'],
      summary: 'This endpoint allows to delete a scheduled task for a user',
      operationId: 'text_processing_api-delete-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/textprocessing/tasks/app/:appId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.textProcessingApiListTasksByAppParams,
    query: OcsModel.textProcessingApiListTasksByAppQuery,
    headers: OcsModel.textProcessingApiListTasksByAppHeaders,
    response: {
      200: OcsModel.textProcessingApiListTasksByAppResponse200,
      401: OcsModel.textProcessingApiListTasksByAppResponse401,
      500: OcsModel.textProcessingApiListTasksByAppResponse500,
    },
    detail: {
      tags: ['text_processing_api'],
      summary:
        'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
      operationId: 'text_processing_api-list-tasks-by-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/text2image/is_available', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.textToImageApiIsAvailableHeaders,
    response: {
      200: OcsModel.textToImageApiIsAvailableResponse200,
      401: OcsModel.textToImageApiIsAvailableResponse401,
    },
    detail: {
      tags: ['text_to_image_api'],
      summary: 'Check whether this feature is available',
      operationId: 'text_to_image_api-is-available',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/text2image/schedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.textToImageApiScheduleHeaders,
    body: OcsModel.textToImageApiScheduleBody,
    response: {
      200: OcsModel.textToImageApiScheduleResponse200,
      401: OcsModel.textToImageApiScheduleResponse401,
      412: OcsModel.textToImageApiScheduleResponse412,
      500: OcsModel.textToImageApiScheduleResponse500,
    },
    detail: {
      tags: ['text_to_image_api'],
      summary: 'This endpoint allows scheduling a text to image task',
      operationId: 'text_to_image_api-schedule',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/text2image/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.textToImageApiGetTaskParams,
    headers: OcsModel.textToImageApiGetTaskHeaders,
    response: {
      200: OcsModel.textToImageApiGetTaskResponse200,
      401: OcsModel.textToImageApiGetTaskResponse401,
      404: OcsModel.textToImageApiGetTaskResponse404,
      500: OcsModel.textToImageApiGetTaskResponse500,
    },
    detail: {
      tags: ['text_to_image_api'],
      summary:
        'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
      operationId: 'text_to_image_api-get-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/text2image/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.textToImageApiDeleteTaskParams,
    headers: OcsModel.textToImageApiDeleteTaskHeaders,
    response: {
      200: OcsModel.textToImageApiDeleteTaskResponse200,
      401: OcsModel.textToImageApiDeleteTaskResponse401,
      404: OcsModel.textToImageApiDeleteTaskResponse404,
      500: OcsModel.textToImageApiDeleteTaskResponse500,
    },
    detail: {
      tags: ['text_to_image_api'],
      summary: 'This endpoint allows to delete a scheduled task for a user',
      operationId: 'text_to_image_api-delete-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/text2image/task/:id/image/:index', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.textToImageApiGetImageParams,
    headers: OcsModel.textToImageApiGetImageHeaders,
    response: {
      200: t.Void(),
      401: OcsModel.textToImageApiGetImageResponse401,
      404: OcsModel.textToImageApiGetImageResponse404,
      500: OcsModel.textToImageApiGetImageResponse500,
    },
    detail: {
      tags: ['text_to_image_api'],
      summary: 'This endpoint allows downloading the resulting image of a task',
      operationId: 'text_to_image_api-get-image',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/text2image/tasks/app/:appId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.textToImageApiListTasksByAppParams,
    query: OcsModel.textToImageApiListTasksByAppQuery,
    headers: OcsModel.textToImageApiListTasksByAppHeaders,
    response: {
      200: OcsModel.textToImageApiListTasksByAppResponse200,
      401: OcsModel.textToImageApiListTasksByAppResponse401,
      500: OcsModel.textToImageApiListTasksByAppResponse500,
    },
    detail: {
      tags: ['text_to_image_api'],
      summary:
        'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
      operationId: 'text_to_image_api-list-tasks-by-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/translation/languages', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.translationApiLanguagesHeaders,
    response: { 200: OcsModel.translationApiLanguagesResponse200 },
    detail: {
      tags: ['translation_api'],
      summary: 'Get the list of supported languages',
      operationId: 'translation_api-languages',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/translation/translate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.translationApiTranslateHeaders,
    body: OcsModel.translationApiTranslateBody,
    response: {
      200: OcsModel.translationApiTranslateResponse200,
      400: OcsModel.translationApiTranslateResponse400,
      412: OcsModel.translationApiTranslateResponse412,
      500: OcsModel.translationApiTranslateResponse500,
    },
    detail: {
      tags: ['translation_api'],
      summary: 'Translate a text',
      operationId: 'translation_api-translate',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/search/providers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.unifiedSearchGetProvidersQuery,
    headers: OcsModel.unifiedSearchGetProvidersHeaders,
    response: {
      200: OcsModel.unifiedSearchGetProvidersResponse200,
      401: OcsModel.unifiedSearchGetProvidersResponse401,
    },
    detail: {
      tags: ['unified_search'],
      summary: 'Get the providers for unified search',
      operationId: 'unified_search-get-providers',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/search/providers/:providerId/search', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.unifiedSearchSearchParams,
    query: OcsModel.unifiedSearchSearchQuery,
    headers: OcsModel.unifiedSearchSearchHeaders,
    response: {
      200: OcsModel.unifiedSearchSearchResponse200,
      400: OcsModel.unifiedSearchSearchResponse400,
      401: OcsModel.unifiedSearchSearchResponse401,
    },
    detail: {
      tags: ['unified_search'],
      summary: 'Launch a search for a specific search provider.',
      description:
        'Additional filters are available for each provider. Send a request to /providers endpoint to list providers with their available filters.',
      operationId: 'unified_search-search',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.taskProcessingApiTaskTypesExAppEndpointHeaders,
    response: {
      200: OcsModel.taskProcessingApiTaskTypesExAppEndpointResponse200,
      401: OcsModel.taskProcessingApiTaskTypesExAppEndpointResponse401,
      403: OcsModel.taskProcessingApiTaskTypesExAppEndpointResponse403,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Returns all available TaskProcessing task types',
      description:
        'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
      operationId: 'task_processing_api-task-types-ex-app-endpoint',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/taskprocessing/tasks_consumer/schedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.taskProcessingApiScheduleExAppEndpointHeaders,
    body: OcsModel.taskProcessingApiScheduleExAppEndpointBody,
    response: {
      200: OcsModel.taskProcessingApiScheduleExAppEndpointResponse200,
      400: OcsModel.taskProcessingApiScheduleExAppEndpointResponse400,
      401: OcsModel.taskProcessingApiScheduleExAppEndpointResponse401,
      403: OcsModel.taskProcessingApiScheduleExAppEndpointResponse403,
      412: OcsModel.taskProcessingApiScheduleExAppEndpointResponse412,
      500: OcsModel.taskProcessingApiScheduleExAppEndpointResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Schedules a task',
      description:
        'Endpoint for ExApp usage without user context. Files cannot be referenced in this case.\nThis endpoint requires admin access',
      operationId: 'task_processing_api-schedule-ex-app-endpoint',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasks_consumer/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiGetTaskExAppEndpointParams,
    headers: OcsModel.taskProcessingApiGetTaskExAppEndpointHeaders,
    response: {
      200: OcsModel.taskProcessingApiGetTaskExAppEndpointResponse200,
      401: OcsModel.taskProcessingApiGetTaskExAppEndpointResponse401,
      403: OcsModel.taskProcessingApiGetTaskExAppEndpointResponse403,
      404: OcsModel.taskProcessingApiGetTaskExAppEndpointResponse404,
      500: OcsModel.taskProcessingApiGetTaskExAppEndpointResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Gets a task including status and result',
      description:
        'Endpoint for ExApp usage without user context\nTasks are removed 1 week after receiving their last update\nThis endpoint requires admin access',
      operationId: 'task_processing_api-get-task-ex-app-endpoint',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/taskprocessing/tasks_consumer/task/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiDeleteTaskExAppEndpointParams,
    headers: OcsModel.taskProcessingApiDeleteTaskExAppEndpointHeaders,
    response: {
      200: OcsModel.taskProcessingApiDeleteTaskExAppEndpointResponse200,
      401: OcsModel.taskProcessingApiDeleteTaskExAppEndpointResponse401,
      403: OcsModel.taskProcessingApiDeleteTaskExAppEndpointResponse403,
      500: OcsModel.taskProcessingApiDeleteTaskExAppEndpointResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Deletes a task',
      description:
        'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
      operationId: 'task_processing_api-delete-task-ex-app-endpoint',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file/:fileId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.taskProcessingApiGetFileContentsExAppParams,
      headers: OcsModel.taskProcessingApiGetFileContentsExAppHeaders,
      response: {
        200: t.Void(),
        401: OcsModel.taskProcessingApiGetFileContentsExAppResponse401,
        403: OcsModel.taskProcessingApiGetFileContentsExAppResponse403,
        404: OcsModel.taskProcessingApiGetFileContentsExAppResponse404,
        500: OcsModel.taskProcessingApiGetFileContentsExAppResponse500,
      },
      detail: {
        tags: ['task_processing_api'],
        summary: 'Returns the contents of a file referenced in a task(ExApp route version)',
        description: 'This endpoint requires admin access',
        operationId: 'task_processing_api-get-file-contents-ex-app',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.taskProcessingApiSetFileContentsExAppParams,
    headers: OcsModel.taskProcessingApiSetFileContentsExAppHeaders,
    response: {
      201: OcsModel.taskProcessingApiSetFileContentsExAppResponse201,
      400: OcsModel.taskProcessingApiSetFileContentsExAppResponse400,
      401: OcsModel.taskProcessingApiSetFileContentsExAppResponse401,
      403: OcsModel.taskProcessingApiSetFileContentsExAppResponse403,
      404: OcsModel.taskProcessingApiSetFileContentsExAppResponse404,
      500: OcsModel.taskProcessingApiSetFileContentsExAppResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Upload a file so it can be referenced in a task result (ExApp route version)',
      description: "Use field 'file' for the file upload\nThis endpoint requires admin access",
      operationId: 'task_processing_api-set-file-contents-ex-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/progress',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.taskProcessingApiSetProgressParams,
      headers: OcsModel.taskProcessingApiSetProgressHeaders,
      body: OcsModel.taskProcessingApiSetProgressBody,
      response: {
        200: OcsModel.taskProcessingApiSetProgressResponse200,
        401: OcsModel.taskProcessingApiSetProgressResponse401,
        403: OcsModel.taskProcessingApiSetProgressResponse403,
        404: OcsModel.taskProcessingApiSetProgressResponse404,
        500: OcsModel.taskProcessingApiSetProgressResponse500,
      },
      detail: {
        tags: ['task_processing_api'],
        summary: 'Sets the task progress',
        description: 'This endpoint requires admin access',
        operationId: 'task_processing_api-set-progress',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/result',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.taskProcessingApiSetResultParams,
      headers: OcsModel.taskProcessingApiSetResultHeaders,
      body: OcsModel.taskProcessingApiSetResultBody,
      response: {
        200: OcsModel.taskProcessingApiSetResultResponse200,
        401: OcsModel.taskProcessingApiSetResultResponse401,
        403: OcsModel.taskProcessingApiSetResultResponse403,
        404: OcsModel.taskProcessingApiSetResultResponse404,
        500: OcsModel.taskProcessingApiSetResultResponse500,
      },
      detail: {
        tags: ['task_processing_api'],
        summary: 'Sets the task result',
        description: 'This endpoint requires admin access',
        operationId: 'task_processing_api-set-result',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/stream-result',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.taskProcessingApiSetIntermediateResultParams,
      headers: OcsModel.taskProcessingApiSetIntermediateResultHeaders,
      body: OcsModel.taskProcessingApiSetIntermediateResultBody,
      response: {
        200: OcsModel.taskProcessingApiSetIntermediateResultResponse200,
        401: OcsModel.taskProcessingApiSetIntermediateResultResponse401,
        403: OcsModel.taskProcessingApiSetIntermediateResultResponse403,
        404: OcsModel.taskProcessingApiSetIntermediateResultResponse404,
        500: OcsModel.taskProcessingApiSetIntermediateResultResponse500,
      },
      detail: {
        tags: ['task_processing_api'],
        summary: 'Sets the task intermediate result while it is running',
        description: 'This endpoint requires admin access',
        operationId: 'task_processing_api-set-intermediate-result',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_consumer/tasks/:taskId/cancel',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.taskProcessingApiCancelTaskExAppEndpointParams,
      headers: OcsModel.taskProcessingApiCancelTaskExAppEndpointHeaders,
      response: {
        200: OcsModel.taskProcessingApiCancelTaskExAppEndpointResponse200,
        401: OcsModel.taskProcessingApiCancelTaskExAppEndpointResponse401,
        403: OcsModel.taskProcessingApiCancelTaskExAppEndpointResponse403,
        404: OcsModel.taskProcessingApiCancelTaskExAppEndpointResponse404,
        500: OcsModel.taskProcessingApiCancelTaskExAppEndpointResponse500,
      },
      detail: {
        tags: ['task_processing_api'],
        summary: 'Cancels a task',
        description:
          'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
        operationId: 'task_processing_api-cancel-task-ex-app-endpoint',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/taskprocessing/tasks_provider/next', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.taskProcessingApiGetNextScheduledTaskQuery,
    headers: OcsModel.taskProcessingApiGetNextScheduledTaskHeaders,
    response: {
      200: OcsModel.taskProcessingApiGetNextScheduledTaskResponse200,
      204: t.Void(),
      401: OcsModel.taskProcessingApiGetNextScheduledTaskResponse401,
      403: OcsModel.taskProcessingApiGetNextScheduledTaskResponse403,
      500: OcsModel.taskProcessingApiGetNextScheduledTaskResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Returns the next scheduled task for the taskTypeId',
      description: 'This endpoint requires admin access',
      operationId: 'task_processing_api-get-next-scheduled-task',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/tasks_provider/next_batch', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.taskProcessingApiGetNextScheduledTaskBatchQuery,
    headers: OcsModel.taskProcessingApiGetNextScheduledTaskBatchHeaders,
    response: {
      200: OcsModel.taskProcessingApiGetNextScheduledTaskBatchResponse200,
      401: OcsModel.taskProcessingApiGetNextScheduledTaskBatchResponse401,
      403: OcsModel.taskProcessingApiGetNextScheduledTaskBatchResponse403,
      500: OcsModel.taskProcessingApiGetNextScheduledTaskBatchResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary:
        'Returns the next n scheduled tasks for the specified set of taskTypes and providers The returned tasks are capped at ~50MiB',
      description: 'This endpoint requires admin access',
      operationId: 'task_processing_api-get-next-scheduled-task-batch',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/taskprocessing/queue_stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.taskProcessingApiQueueStatsQuery,
    headers: OcsModel.taskProcessingApiQueueStatsHeaders,
    response: {
      200: OcsModel.taskProcessingApiQueueStatsResponse200,
      401: OcsModel.taskProcessingApiQueueStatsResponse401,
      403: OcsModel.taskProcessingApiQueueStatsResponse403,
      500: OcsModel.taskProcessingApiQueueStatsResponse500,
    },
    detail: {
      tags: ['task_processing_api'],
      summary: 'Returns queue statistics for task processing',
      description:
        'Returns the count of scheduled and running tasks, optionally filtered by task type(s). Designed for external scalers (e.g. KEDA) to poll for task queue depth. Admin-only endpoint authenticated via app_password.\nThis endpoint requires admin access',
      operationId: 'task_processing_api-queue-stats',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/twofactor/state', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.twoFactorApiStateQuery,
    headers: OcsModel.twoFactorApiStateHeaders,
    response: {
      200: OcsModel.twoFactorApiStateResponse200,
      401: OcsModel.twoFactorApiStateResponse401,
      403: OcsModel.twoFactorApiStateResponse403,
      404: OcsModel.twoFactorApiStateResponse404,
    },
    detail: {
      tags: ['two_factor_api'],
      summary: 'Get two factor authentication provider states',
      description: 'This endpoint requires admin access',
      operationId: 'two_factor_api-state',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/twofactor/enable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.twoFactorApiEnableHeaders,
    body: OcsModel.twoFactorApiEnableBody,
    response: {
      200: OcsModel.twoFactorApiEnableResponse200,
      401: OcsModel.twoFactorApiEnableResponse401,
      403: OcsModel.twoFactorApiEnableResponse403,
      404: OcsModel.twoFactorApiEnableResponse404,
    },
    detail: {
      tags: ['two_factor_api'],
      summary: 'Enable two factor authentication providers for specific user',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'two_factor_api-enable',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/twofactor/disable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.twoFactorApiDisableHeaders,
    body: OcsModel.twoFactorApiDisableBody,
    response: {
      200: OcsModel.twoFactorApiDisableResponse200,
      401: OcsModel.twoFactorApiDisableResponse401,
      403: OcsModel.twoFactorApiDisableResponse403,
      404: OcsModel.twoFactorApiDisableResponse404,
    },
    detail: {
      tags: ['two_factor_api'],
      summary: 'Disable two factor authentication providers for specific user',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'two_factor_api-disable',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
