import { Elysia, t } from 'elysia'
import { AppsModel } from './model'

export const apps = new Elysia()
  .get('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.getAppsQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Returns a paginated list of APPROVED or SUSPENDED apps',
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n- If no query is specified, returns all APPROVED or SUSPENDED apps within the marketplace\n',
      operationId: 'getApps',
    },
  })
  .post('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.postAppsQuery,
    response: { 400: t.Void(), 409: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Adds a new app for this developer',
      description:
        "- This method is called on behalf of a developer.\n- Price is required if the model is 'single' or 'recurring'\n- Returns the newly created app\n",
      operationId: 'postApps',
    },
  })
  .get('/apps/bySafeName/:safeName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsBySafeNameBySafeNameParams,
    query: AppsModel.getAppsBySafeNameBySafeNameQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Returns a single APPROVED or SUSPENDED app',
      description: "- A 'view' event is recorded when trackViews is set to true\n",
      operationId: 'getAppsBySafeNameBySafeName',
    },
  })
  .get('/apps/textSearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.getAppsTextSearchQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Searches through the text of fields to find APPROVED or SUSPENDED apps',
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      operationId: 'getAppsTextSearch',
    },
  })
  .get('/apps/versions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.getAppsVersionsQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Returns a paginated list of AppVersions',
      description:
        '- Results are paginated when limit is set, otherwise all results are returned\n- If no query is specified, returns all AppVersions within the marketplace\n- Only returns AppVersions owned by this developer\n',
      operationId: 'getAppsVersions',
    },
  })
  .get('/apps/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByAppIdParams,
    query: AppsModel.getAppsByAppIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Returns a single APPROVED or SUSPENDED app',
      description: "- A 'view' event is recorded when trackViews is set to true\n",
      operationId: 'getAppsByAppId',
    },
  })
  .delete('/apps/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.deleteAppsByAppIdParams,
    query: AppsModel.deleteAppsByAppIdQuery,
    response: { 404: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Removes app and all versions',
      description: '- This method is called on behalf of a developer.\n',
      operationId: 'deleteAppsByAppId',
    },
  })
  .post('/apps/:appId/live', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByAppIdLiveParams,
    query: AppsModel.postAppsByAppIdLiveQuery,
    response: { 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Change the live app to another, previously approved version',
      description: '- This method is called on behalf of a developer.\n',
      operationId: 'postAppsByAppIdLive',
    },
  })
  .post('/apps/:appId/publish', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByAppIdPublishParams,
    query: AppsModel.postAppsByAppIdPublishQuery,
    response: { 202: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Publishes the current working version of the app to the marketplace',
      description:
        '- This method is called on behalf of a developer. \n- Only effects the current working version of the app.\n',
      operationId: 'postAppsByAppIdPublish',
    },
  })
  .get('/apps/:appId/versions/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.getAppsByAppIdVersionsByVersionParams,
    query: AppsModel.getAppsByAppIdVersionsByVersionQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Returns a single AppVersion',
      description: '- Only returns AppVersions owned by this developer\n',
      operationId: 'getAppsByAppIdVersionsByVersion',
    },
  })
  .post('/apps/:appId/versions/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByAppIdVersionsByVersionParams,
    query: AppsModel.postAppsByAppIdVersionsByVersionQuery,
    response: { 400: t.Void(), 404: t.Void(), 409: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Updates the app or creates a new version',
      description:
        "- This method is called on behalf of a developer.\n- Price and is required if the model is 'single' or 'recurring'\n- Returns the newly updated app\n- This endpoint replaces the entire object to match the request (absolute update). In contrast, the PATCH version of this endpoint updates only the fields provided in the request (relative update).\n",
      operationId: 'postAppsByAppIdVersionsByVersion',
    },
  })
  .delete('/apps/:appId/versions/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.deleteAppsByAppIdVersionsByVersionParams,
    query: AppsModel.deleteAppsByAppIdVersionsByVersionQuery,
    response: { 404: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Removes AppVersion',
      description: '- This method is called on behalf of a developer.\n',
      operationId: 'deleteAppsByAppIdVersionsByVersion',
    },
  })
  .patch('/apps/:appId/versions/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.patchAppsByAppIdVersionsByVersionParams,
    query: AppsModel.patchAppsByAppIdVersionsByVersionQuery,
    response: { 400: t.Void(), 404: t.Void(), 409: t.Void(), default: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Updates the app fields or creates a new version',
      description:
        "- This method is called on behalf of a developer.\n- Price and is required if the model is 'single' or 'recurring'\n- Returns the newly updated app\n- This endpoint updates only the fields provided in the request (relative update). In contrast, the POST version of this method replaces the entire object to match the request (absolute update). \n",
      operationId: 'patchAppsByAppIdVersionsByVersion',
    },
  })
  .post('/apps/:appId/versions/:version/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postAppsByAppIdVersionsByVersionStatusParams,
    query: AppsModel.postAppsByAppIdVersionsByVersionStatusQuery,
    response: { 400: t.Void(), 404: t.Void(), 412: t.Void() },
    detail: {
      tags: ['apps : Find and modify apps'],
      summary: 'Allows a developer or administrator to change the status of apps',
      description:
        'Only certain status changes are allowed. For instance, a developer is only able to suspend and unsuspend their app (which must already be approved). See here for a state change diagram of allowed status changes for administrators: https://support.openchannel.io/documentation/api/#415-apps-status-change\n',
      operationId: 'postAppsByAppIdVersionsByVersionStatus',
    },
  })
