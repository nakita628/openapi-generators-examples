import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeQuerySuggestionsConfigRequestSchema,
  DescribeQuerySuggestionsConfigResponseSchema,
  IndexIdSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  MinimumNumberOfQueryingUsersSchema,
  MinimumQueryCountSchema,
  ModeSchema,
  ObjectBooleanSchema,
  QuerySuggestionsStatusSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDescribequerysuggestionsconfigModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDescribequerysuggestionsconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeQuerySuggestionsConfigRequest: DescribeQuerySuggestionsConfigRequestSchema,
    DescribeQuerySuggestionsConfigResponse: DescribeQuerySuggestionsConfigResponseSchema,
    IndexId: IndexIdSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    MinimumNumberOfQueryingUsers: MinimumNumberOfQueryingUsersSchema,
    MinimumQueryCount: MinimumQueryCountSchema,
    Mode: ModeSchema,
    ObjectBoolean: ObjectBooleanSchema,
    QuerySuggestionsStatus: QuerySuggestionsStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDescribequerysuggestionsconfigModel.DescribeQuerySuggestionsConfigHeaders,
      body: 'DescribeQuerySuggestionsConfigRequest',
      response: {
        200: 'DescribeQuerySuggestionsConfigResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets information on the settings of query suggestions for an index.</p> <p>This is used to check the current settings applied to query suggestions.</p> <p> <code>DescribeQuerySuggestionsConfig</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'DescribeQuerySuggestionsConfig',
      },
    },
  )
