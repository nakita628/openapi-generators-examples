import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  DatabaseLFTagsListSchema,
  DatabaseResourceSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  LFTagSchema,
  LFTagKeySchema,
  LFTagPairSchema,
  LFTagValueSchema,
  LFTagsListSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  SearchDatabasesByLFTagsResponseSchema,
  TagValueListSchema,
  TaggedDatabaseSchema,
  TokenSchema,
} from '../../components/schemas'
import { SearchdatabasesbylftagsModel } from './model'

export const searchdatabasesbylftags = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    DatabaseLFTagsList: DatabaseLFTagsListSchema,
    DatabaseResource: DatabaseResourceSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LFTag: LFTagSchema,
    LFTagKey: LFTagKeySchema,
    LFTagPair: LFTagPairSchema,
    LFTagValue: LFTagValueSchema,
    LFTagsList: LFTagsListSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    SearchDatabasesByLFTagsResponse: SearchDatabasesByLFTagsResponseSchema,
    TagValueList: TagValueListSchema,
    TaggedDatabase: TaggedDatabaseSchema,
    Token: TokenSchema,
  })
  .post('/SearchDatabasesByLFTags', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: SearchdatabasesbylftagsModel.SearchDatabasesByLFTagsQuery,
    headers: SearchdatabasesbylftagsModel.SearchDatabasesByLFTagsHeaders,
    body: SearchdatabasesbylftagsModel.SearchDatabasesByLFTagsBody,
    response: {
      200: 'SearchDatabasesByLFTagsResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'InvalidInputException',
      483: 'OperationTimeoutException',
      484: 'GlueEncryptionException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'This operation allows a search on <code>DATABASE</code> resources by <code>TagCondition</code>. This operation is used by admins who want to grant user permissions on certain <code>TagConditions</code>. Before making a grant, the admin can use <code>SearchDatabasesByTags</code> to find all resources where the given <code>TagConditions</code> are valid to verify whether the returned resources can be shared.',
      operationId: 'SearchDatabasesByLFTags',
    },
  })
