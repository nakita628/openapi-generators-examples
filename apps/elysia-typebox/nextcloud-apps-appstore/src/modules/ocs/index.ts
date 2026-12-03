import { Elysia } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema })
  .get('/ocs/v2.php/apps/appstore/api/v1/apps/categories', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiListCategoriesHeaders,
    response: {
      200: OcsModel.apiListCategoriesResponse200,
      401: OcsModel.apiListCategoriesResponse401,
      403: OcsModel.apiListCategoriesResponse403,
    },
    detail: {
      tags: ['api'],
      summary: 'Get all available categories',
      description: 'This endpoint requires admin access',
      operationId: 'api-list-categories',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/appstore/api/v1/apps', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.apiListAppsQuery,
    headers: OcsModel.apiListAppsHeaders,
    response: {
      200: OcsModel.apiListAppsResponse200,
      401: OcsModel.apiListAppsResponse401,
      403: OcsModel.apiListAppsResponse403,
    },
    detail: {
      tags: ['api'],
      summary: 'Get all available apps',
      description: 'This endpoint requires admin access',
      operationId: 'api-list-apps',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/appstore/api/v1/apps/enable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiEnableAppHeaders,
    body: OcsModel.apiEnableAppBody,
    response: {
      200: OcsModel.apiEnableAppResponse200,
      401: OcsModel.apiEnableAppResponse401,
      403: OcsModel.apiEnableAppResponse403,
    },
    detail: {
      tags: ['api'],
      summary: 'Enable one apps',
      description:
        'App will be enabled for specific groups only if $groups is defined\nThis endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'api-enable-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/appstore/api/v1/apps/disable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiDisableAppHeaders,
    body: OcsModel.apiDisableAppBody,
    response: {
      200: OcsModel.apiDisableAppResponse200,
      401: OcsModel.apiDisableAppResponse401,
      403: OcsModel.apiDisableAppResponse403,
    },
    detail: {
      tags: ['api'],
      summary: 'Disable an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'api-disable-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/appstore/api/v1/apps/uninstall', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiUninstallAppHeaders,
    body: OcsModel.apiUninstallAppBody,
    response: {
      200: OcsModel.apiUninstallAppResponse200,
      401: OcsModel.apiUninstallAppResponse401,
      403: OcsModel.apiUninstallAppResponse403,
    },
    detail: {
      tags: ['api'],
      summary: 'Uninstall an app.',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'api-uninstall-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/appstore/api/v1/apps/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiUpdateAppHeaders,
    body: OcsModel.apiUpdateAppBody,
    response: {
      200: OcsModel.apiUpdateAppResponse200,
      401: OcsModel.apiUpdateAppResponse401,
      403: OcsModel.apiUpdateAppResponse403,
    },
    detail: {
      tags: ['api'],
      summary: 'Update an app',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'api-update-app',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/appstore/api/v1/bundles/enable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiEnableBundleHeaders,
    body: OcsModel.apiEnableBundleBody,
    response: {
      200: OcsModel.apiEnableBundleResponse200,
      401: OcsModel.apiEnableBundleResponse401,
      403: OcsModel.apiEnableBundleResponse403,
    },
    detail: {
      tags: ['api'],
      summary: 'Enable all apps of a bundle',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      operationId: 'api-enable-bundle',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
