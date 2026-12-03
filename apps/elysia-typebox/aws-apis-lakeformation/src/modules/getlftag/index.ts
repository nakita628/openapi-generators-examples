import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  EntityNotFoundExceptionSchema,
  GetLFTagResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LFTagKeySchema,
  LFTagValueSchema,
  OperationTimeoutExceptionSchema,
  TagValueListSchema,
} from '../../components/schemas'
import { GetlftagModel } from './model'

export const getlftag = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetLFTagResponse: GetLFTagResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LFTagKey: LFTagKeySchema,
    LFTagValue: LFTagValueSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TagValueList: TagValueListSchema,
  })
  .post('/GetLFTag', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetlftagModel.GetLFTagHeaders,
    body: GetlftagModel.GetLFTagBody,
    response: {
      200: 'GetLFTagResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'AccessDeniedException',
    },
    detail: { tags: [], description: 'Returns an LF-tag definition.', operationId: 'GetLFTag' },
  })
