import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteQuerySuggestionsBlockListRequestSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  QuerySuggestionsBlockListIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDeletequerysuggestionsblocklistModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDeletequerysuggestionsblocklist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteQuerySuggestionsBlockListRequest: DeleteQuerySuggestionsBlockListRequestSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    QuerySuggestionsBlockListId: QuerySuggestionsBlockListIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDeletequerysuggestionsblocklistModel.DeleteQuerySuggestionsBlockListHeaders,
      body: 'DeleteQuerySuggestionsBlockListRequest',
      response: {
        200: t.Void(),
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'ConflictException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes a block list used for query suggestions for an index.</p> <p>A deleted block list might not take effect right away. Amazon Kendra needs to refresh the entire suggestions list to add back the queries that were previously blocked.</p> <p> <code>DeleteQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'DeleteQuerySuggestionsBlockList',
      },
    },
  )
