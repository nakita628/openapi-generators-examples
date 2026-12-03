import { Elysia, t } from 'elysia'
import {
  ApiAppCreateRequestSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  ApiAppResponseSchema,
  ApiAppResponseOAuthSchema,
  ApiAppResponseOptionsSchema,
  ApiAppResponseOwnerAccountSchema,
  ApiAppResponseWhiteLabelingOptionsSchema,
  ApiAppUpdateRequestSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  ListInfoResponseSchema,
  SubOAuthSchema,
  SubOptionsSchema,
  SubWhiteLabelingOptionsSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { ApiAppModel } from './model'

export const apiApp = new Elysia()
  .model({
    ApiAppCreateRequest: ApiAppCreateRequestSchema,
    ApiAppGetResponse: ApiAppGetResponseSchema,
    ApiAppListResponse: ApiAppListResponseSchema,
    ApiAppResponse: ApiAppResponseSchema,
    ApiAppResponseOAuth: ApiAppResponseOAuthSchema,
    ApiAppResponseOptions: ApiAppResponseOptionsSchema,
    ApiAppResponseOwnerAccount: ApiAppResponseOwnerAccountSchema,
    ApiAppResponseWhiteLabelingOptions: ApiAppResponseWhiteLabelingOptionsSchema,
    ApiAppUpdateRequest: ApiAppUpdateRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    ListInfoResponse: ListInfoResponseSchema,
    SubOAuth: SubOAuthSchema,
    SubOptions: SubOptionsSchema,
    SubWhiteLabelingOptions: SubWhiteLabelingOptionsSchema,
    WarningResponse: WarningResponseSchema,
  })
  .post('/api_app', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiAppCreateRequest',
    response: { 201: 'ApiAppGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Api App'],
      summary: 'Create API App',
      description: 'Creates a new API App.',
      operationId: 'apiAppCreate',
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    },
  })
  .get('/api_app/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiAppModel.apiAppGetParams,
    response: { 200: 'ApiAppGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Api App'],
      summary: 'Get API App',
      description: 'Returns an object with information about an API App.',
      operationId: 'apiAppGet',
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    },
  })
  .put('/api_app/:client_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiAppModel.apiAppUpdateParams,
    body: 'ApiAppUpdateRequest',
    response: { 200: 'ApiAppGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Api App'],
      summary: 'Update API App',
      description:
        'Updates an existing API App. Can only be invoked for apps you own. Only the fields you provide will be updated. If you wish to clear an existing optional field, provide an empty string.',
      operationId: 'apiAppUpdate',
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    },
  })
  .delete('/api_app/:client_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiAppModel.apiAppDeleteParams,
    response: { 204: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Api App'],
      summary: 'Delete API App',
      description: 'Deletes an API App. Can only be invoked for apps you own.',
      operationId: 'apiAppDelete',
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    },
  })
  .get('/api_app/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiAppModel.apiAppListQuery,
    response: { 200: 'ApiAppListResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Api App'],
      summary: 'List API Apps',
      description:
        'Returns a list of API Apps that are accessible by you. If you are on a team with an Admin or Developer role, this list will include apps owned by teammates.',
      operationId: 'apiAppList',
      security: [{ api_key: [] }, { oauth2: ['api_app_access'] }],
    },
  })
