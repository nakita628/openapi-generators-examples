import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  FaxGetResponseSchema,
  FaxListResponseSchema,
  FaxResponseSchema,
  FaxResponseTransmissionSchema,
  FaxSendRequestSchema,
  ListInfoResponseSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { FaxModel } from './model'

export const fax = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    FaxGetResponse: FaxGetResponseSchema,
    FaxListResponse: FaxListResponseSchema,
    FaxResponse: FaxResponseSchema,
    FaxResponseTransmission: FaxResponseTransmissionSchema,
    FaxSendRequest: FaxSendRequestSchema,
    ListInfoResponse: ListInfoResponseSchema,
    WarningResponse: WarningResponseSchema,
  })
  .get('/fax/:fax_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxModel.faxGetParams,
    response: { 200: 'FaxGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax'],
      summary: 'Get Fax',
      description: 'Returns information about a Fax',
      operationId: 'faxGet',
      security: [{ api_key: [] }],
    },
  })
  .delete('/fax/:fax_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxModel.faxDeleteParams,
    response: { 204: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax'],
      summary: 'Delete Fax',
      description: 'Deletes the specified Fax from the system',
      operationId: 'faxDelete',
      security: [{ api_key: [] }],
    },
  })
  .get('/fax/files/:fax_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxModel.faxFilesParams,
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax'],
      summary: 'Download Fax Files',
      description: 'Downloads files associated with a Fax',
      operationId: 'faxFiles',
      security: [{ api_key: [] }],
    },
  })
  .get('/fax/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: FaxModel.faxListQuery,
    response: { 200: 'FaxListResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax'],
      summary: 'Lists Faxes',
      description: 'Returns properties of multiple Faxes',
      operationId: 'faxList',
      security: [{ api_key: [] }],
    },
  })
  .post('/fax/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FaxSendRequest',
    response: { 200: 'FaxGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax'],
      summary: 'Send Fax',
      description: 'Creates and sends a new Fax with the submitted file(s)',
      operationId: 'faxSend',
      security: [{ api_key: [] }],
    },
  })
