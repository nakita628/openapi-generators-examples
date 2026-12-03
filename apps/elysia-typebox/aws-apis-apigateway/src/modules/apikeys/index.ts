import { Elysia, t } from 'elysia'
import {
  ApiKeySchema,
  ApiKeysSchema,
  BadRequestExceptionSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  LimitExceededExceptionSchema,
  ListOfApiKeySchema,
  ListOfStringSchema,
  MapOfStringToStringSchema,
  NotFoundExceptionSchema,
  OpSchema,
  PatchOperationSchema,
  StageKeySchema,
  StringSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ApikeysModel } from './model'

export const apikeys = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    ApiKeys: ApiKeysSchema,
    BadRequestException: BadRequestExceptionSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfApiKey: ListOfApiKeySchema,
    ListOfString: ListOfStringSchema,
    MapOfStringToString: MapOfStringToStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    Op: OpSchema,
    PatchOperation: PatchOperationSchema,
    StageKey: StageKeySchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .get('/apikeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApikeysModel.GetApiKeysQuery,
    headers: ApikeysModel.GetApiKeysHeaders,
    response: {
      200: 'ApiKeys',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the current ApiKeys resource.',
      operationId: 'GetApiKeys',
    },
  })
  .post('/apikeys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApikeysModel.CreateApiKeyHeaders,
    body: ApikeysModel.CreateApiKeyBody,
    response: {
      201: 'ApiKey',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Create an ApiKey resource. ', operationId: 'CreateApiKey' },
  })
  .get('/apikeys/:api_Key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApikeysModel.GetApiKeyParams,
    query: ApikeysModel.GetApiKeyQuery,
    headers: ApikeysModel.GetApiKeyHeaders,
    response: {
      200: 'ApiKey',
      480: 'BadRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the current ApiKey resource.',
      operationId: 'GetApiKey',
    },
  })
  .delete('/apikeys/:api_Key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApikeysModel.DeleteApiKeyParams,
    headers: ApikeysModel.DeleteApiKeyHeaders,
    response: {
      202: t.Void(),
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TooManyRequestsException',
    },
    detail: { tags: [], description: 'Deletes the ApiKey resource.', operationId: 'DeleteApiKey' },
  })
  .patch('/apikeys/:api_Key', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApikeysModel.UpdateApiKeyParams,
    headers: ApikeysModel.UpdateApiKeyHeaders,
    body: ApikeysModel.UpdateApiKeyBody,
    response: {
      200: 'ApiKey',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Changes information about an ApiKey resource.',
      operationId: 'UpdateApiKey',
    },
  })
