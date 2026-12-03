import { Elysia, t } from 'elysia'
import {
  AccountResponseSchema,
  AccountResponseQuotasSchema,
  AccountResponseSettingsSchema,
  AccountResponseUsageSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  FaxLineAddUserRequestSchema,
  FaxLineAreaCodeGetResponseSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineListResponseSchema,
  FaxLineRemoveUserRequestSchema,
  FaxLineResponseSchema,
  FaxLineResponseFaxLineSchema,
  ListInfoResponseSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { FaxLineModel } from './model'

export const faxLine = new Elysia()
  .model({
    AccountResponse: AccountResponseSchema,
    AccountResponseQuotas: AccountResponseQuotasSchema,
    AccountResponseSettings: AccountResponseSettingsSchema,
    AccountResponseUsage: AccountResponseUsageSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    FaxLineAddUserRequest: FaxLineAddUserRequestSchema,
    FaxLineAreaCodeGetResponse: FaxLineAreaCodeGetResponseSchema,
    FaxLineCreateRequest: FaxLineCreateRequestSchema,
    FaxLineDeleteRequest: FaxLineDeleteRequestSchema,
    FaxLineListResponse: FaxLineListResponseSchema,
    FaxLineRemoveUserRequest: FaxLineRemoveUserRequestSchema,
    FaxLineResponse: FaxLineResponseSchema,
    FaxLineResponseFaxLine: FaxLineResponseFaxLineSchema,
    ListInfoResponse: ListInfoResponseSchema,
    WarningResponse: WarningResponseSchema,
  })
  .put('/fax_line/add_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FaxLineAddUserRequest',
    response: { 200: 'FaxLineResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax Line'],
      summary: 'Add Fax Line User',
      description: 'Grants a user access to the specified Fax Line.',
      operationId: 'faxLineAddUser',
      security: [{ api_key: [] }],
    },
  })
  .get('/fax_line/area_codes', ({ query }) => { throw new Error('Not implemented') }, {
    query: FaxLineModel.faxLineAreaCodeGetQuery,
    response: { 200: 'FaxLineAreaCodeGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax Line'],
      summary: 'Get Available Fax Line Area Codes',
      description: 'Returns a list of available area codes for a given state/province and city',
      operationId: 'faxLineAreaCodeGet',
      security: [{ api_key: [] }],
    },
  })
  .post('/fax_line/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FaxLineCreateRequest',
    response: { 200: 'FaxLineResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax Line'],
      summary: 'Purchase Fax Line',
      description: 'Purchases a new Fax Line',
      operationId: 'faxLineCreate',
      security: [{ api_key: [] }],
    },
  })
  .get('/fax_line', ({ query }) => { throw new Error('Not implemented') }, {
    query: FaxLineModel.faxLineGetQuery,
    response: { 200: 'FaxLineResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax Line'],
      summary: 'Get Fax Line',
      description: 'Returns the properties and settings of a Fax Line.',
      operationId: 'faxLineGet',
      security: [{ api_key: [] }],
    },
  })
  .delete('/fax_line', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FaxLineDeleteRequest',
    response: { 200: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax Line'],
      summary: 'Delete Fax Line',
      description: 'Deletes the specified Fax Line from the subscription.',
      operationId: 'faxLineDelete',
      security: [{ api_key: [] }],
    },
  })
  .get('/fax_line/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: FaxLineModel.faxLineListQuery,
    response: { 200: 'FaxLineListResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax Line'],
      summary: 'List Fax Lines',
      description: 'Returns the properties and settings of multiple Fax Lines.',
      operationId: 'faxLineList',
      security: [{ api_key: [] }],
    },
  })
  .put('/fax_line/remove_user', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FaxLineRemoveUserRequest',
    response: { 200: 'FaxLineResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['Fax Line'],
      summary: 'Remove Fax Line Access',
      description: "Removes a user's access to the specified Fax Line",
      operationId: 'faxLineRemoveUser',
      security: [{ api_key: [] }],
    },
  })
