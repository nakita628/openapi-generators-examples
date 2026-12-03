import { Elysia } from 'elysia'
import {
  ErrorBaseSchema,
  AclSchema,
  ApiKeySchema,
  BaseGetApiKeyResponseSchema,
  CreatedAtTimestampSchema,
  GetApiKeyResponseSchema,
  KeyStringSchema,
} from '../../components/schemas'
import { WaitforapikeyModel } from './model'

export const waitforapikey = new Elysia()
  .model({
    ErrorBase: ErrorBaseSchema,
    Acl: AclSchema,
    ApiKey: ApiKeySchema,
    BaseGetApiKeyResponse: BaseGetApiKeyResponseSchema,
    CreatedAtTimestamp: CreatedAtTimestampSchema,
    GetApiKeyResponse: GetApiKeyResponseSchema,
    KeyString: KeyStringSchema,
  })
  .get('/waitForApiKey', ({ query }) => { throw new Error('Not implemented') }, {
    query: WaitforapikeyModel.waitForApiKeyQuery,
    response: { 200: 'GetApiKeyResponse', 400: 'ErrorBase' },
    detail: {
      tags: ['search'],
      summary: 'Wait for an API key operation',
      description: 'Waits for an API key to be added, updated, or deleted.',
      operationId: 'waitForApiKey',
    },
  })
