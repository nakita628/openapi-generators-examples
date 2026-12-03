import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LFTagKeySchema,
  LFTagPairSchema,
  LFTagValueSchema,
  LFTagsListSchema,
  ListLFTagsResponseSchema,
  OperationTimeoutExceptionSchema,
  TagValueListSchema,
  TokenSchema,
} from '../../components/schemas'
import { ListlftagsModel } from './model'

export const listlftags = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LFTagKey: LFTagKeySchema,
    LFTagPair: LFTagPairSchema,
    LFTagValue: LFTagValueSchema,
    LFTagsList: LFTagsListSchema,
    ListLFTagsResponse: ListLFTagsResponseSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    TagValueList: TagValueListSchema,
    Token: TokenSchema,
  })
  .post('/ListLFTags', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListlftagsModel.ListLFTagsQuery,
    headers: ListlftagsModel.ListLFTagsHeaders,
    body: ListlftagsModel.ListLFTagsBody,
    response: {
      200: 'ListLFTagsResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists LF-tags that the requester has permission to view. ',
      operationId: 'ListLFTags',
    },
  })
