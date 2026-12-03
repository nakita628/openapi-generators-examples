import { Elysia } from 'elysia'
import { AppSchema, OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ App: AppSchema, OCSMeta: OCSMetaSchema })
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/applist/:newVersion',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.apiGetAppListParams,
      headers: OcsModel.apiGetAppListHeaders,
      response: {
        200: OcsModel.apiGetAppListResponse200,
        401: OcsModel.apiGetAppListResponse401,
        403: OcsModel.apiGetAppListResponse403,
        404: OcsModel.apiGetAppListResponse404,
      },
      detail: {
        tags: ['api'],
        summary: 'List available updates for apps',
        description: 'This endpoint requires admin access',
        operationId: 'api-get-app-list',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/updatenotification/api/:apiVersion/changelog/:appId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.apiGetAppChangelogEntryParams,
      query: OcsModel.apiGetAppChangelogEntryQuery,
      headers: OcsModel.apiGetAppChangelogEntryHeaders,
      response: {
        200: OcsModel.apiGetAppChangelogEntryResponse200,
        400: OcsModel.apiGetAppChangelogEntryResponse400,
        401: OcsModel.apiGetAppChangelogEntryResponse401,
        403: OcsModel.apiGetAppChangelogEntryResponse403,
        404: OcsModel.apiGetAppChangelogEntryResponse404,
      },
      detail: {
        tags: ['api'],
        summary: 'Get changelog entry for an app',
        description: 'This endpoint requires admin access',
        operationId: 'api-get-app-changelog-entry',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
