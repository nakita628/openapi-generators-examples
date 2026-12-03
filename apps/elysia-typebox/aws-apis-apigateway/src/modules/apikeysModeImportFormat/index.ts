import { Elysia } from 'elysia'
import {
  ApiKeyIdsSchema,
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  LimitExceededExceptionSchema,
  ListOfStringSchema,
  NotFoundExceptionSchema,
  StringSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { ApikeysModeImportFormatModel } from './model'

export const apikeysModeImportFormat = new Elysia()
  .model({
    ApiKeyIds: ApiKeyIdsSchema,
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfString: ListOfStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    String: StringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/apikeys#mode=import&format', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApikeysModeImportFormatModel.ImportApiKeysQuery,
    headers: ApikeysModeImportFormatModel.ImportApiKeysHeaders,
    body: ApikeysModeImportFormatModel.ImportApiKeysBody,
    response: {
      201: 'ApiKeyIds',
      480: 'BadRequestException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'NotFoundException',
      484: 'UnauthorizedException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Import API keys from an external source, such as a CSV-formatted file.',
      operationId: 'ImportApiKeys',
    },
  })
