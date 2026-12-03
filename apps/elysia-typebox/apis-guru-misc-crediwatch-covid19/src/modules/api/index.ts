import { Elysia } from 'elysia'
import {
  GetStatusSchema,
  HTTPValidationErrorSchema,
  PlaceCallSchema,
  StatusCallSchema,
  ValidationErrorSchema,
  VerifyNameSchema,
  VerifyNameDataSchema,
  VerifyNameMetaSchema,
  VerifyPhoneSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    GetStatus: GetStatusSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    PlaceCall: PlaceCallSchema,
    StatusCall: StatusCallSchema,
    ValidationError: ValidationErrorSchema,
    VerifyName: VerifyNameSchema,
    VerifyNameData: VerifyNameDataSchema,
    VerifyNameMeta: VerifyNameMetaSchema,
    VerifyPhone: VerifyPhoneSchema,
  })
  .get('/api/v1/status/call', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.status_call_api_v1_status_call_getQuery,
    response: { 200: 'StatusCall', 422: 'HTTPValidationError' },
    detail: { tags: [], summary: 'Status Call', operationId: 'status_call_api_v1_status_call_get' },
  })
  .get('/api/v1/status/sku', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.status_sku_api_v1_status_sku_getQuery,
    response: { 200: 'StatusCall', 422: 'HTTPValidationError' },
    detail: { tags: [], summary: 'Status Sku', operationId: 'status_sku_api_v1_status_sku_get' },
  })
  .get('/api/v1/verify/name', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.verify_name_api_v1_verify_name_getQuery,
    response: { 200: 'VerifyName', 422: 'HTTPValidationError' },
    detail: { tags: [], summary: 'Verify Name', operationId: 'verify_name_api_v1_verify_name_get' },
  })
  .get('/api/v1/verify/phone', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.verify_business_api_v1_verify_phone_getQuery,
    response: { 200: 'VerifyPhone', 422: 'HTTPValidationError' },
    detail: {
      tags: [],
      summary: 'Verify Business',
      operationId: 'verify_business_api_v1_verify_phone_get',
    },
  })
  .get('/api/v1/verify/sku', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.verify_sku_api_v1_verify_sku_getQuery,
    response: { 200: 'VerifyPhone', 422: 'HTTPValidationError' },
    detail: { tags: [], summary: 'Verify Sku', operationId: 'verify_sku_api_v1_verify_sku_get' },
  })
