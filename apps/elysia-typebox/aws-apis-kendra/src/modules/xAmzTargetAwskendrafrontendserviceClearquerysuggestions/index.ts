import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClearQuerySuggestionsRequestSchema,
  ConflictExceptionSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceClearquerysuggestionsModel } from './model'

export const xAmzTargetAwskendrafrontendserviceClearquerysuggestions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClearQuerySuggestionsRequest: ClearQuerySuggestionsRequestSchema,
    ConflictException: ConflictExceptionSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceClearquerysuggestionsModel.ClearQuerySuggestionsHeaders,
      body: 'ClearQuerySuggestionsRequest',
      response: {
        200: t.Void(),
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'ConflictException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Clears existing query suggestions from an index.</p> <p>This deletes existing suggestions only, not the queries in the query log. After you clear suggestions, Amazon Kendra learns new suggestions based on new queries added to the query log from the time you cleared suggestions. If you do not see any new suggestions, then please allow Amazon Kendra to collect enough queries to learn new suggestions.</p> <p> <code>ClearQuerySuggestions</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'ClearQuerySuggestions',
      },
    },
  )
