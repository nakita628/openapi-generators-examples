import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeQuerySuggestionsBlockListRequestSchema,
  DescribeQuerySuggestionsBlockListResponseSchema,
  DescriptionSchema,
  ErrorMessageSchema,
  IndexIdSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  LongSchema,
  QuerySuggestionsBlockListIdSchema,
  QuerySuggestionsBlockListNameSchema,
  QuerySuggestionsBlockListStatusSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3BucketNameSchema,
  S3ObjectKeySchema,
  S3PathSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDescribequerysuggestionsblocklistModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDescribequerysuggestionsblocklist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeQuerySuggestionsBlockListRequest: DescribeQuerySuggestionsBlockListRequestSchema,
    DescribeQuerySuggestionsBlockListResponse: DescribeQuerySuggestionsBlockListResponseSchema,
    Description: DescriptionSchema,
    ErrorMessage: ErrorMessageSchema,
    IndexId: IndexIdSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    Long: LongSchema,
    QuerySuggestionsBlockListId: QuerySuggestionsBlockListIdSchema,
    QuerySuggestionsBlockListName: QuerySuggestionsBlockListNameSchema,
    QuerySuggestionsBlockListStatus: QuerySuggestionsBlockListStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectKey: S3ObjectKeySchema,
    S3Path: S3PathSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDescribequerysuggestionsblocklistModel.DescribeQuerySuggestionsBlockListHeaders,
      body: 'DescribeQuerySuggestionsBlockListRequest',
      response: {
        200: 'DescribeQuerySuggestionsBlockListResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Gets information about a block list used for query suggestions for an index.</p> <p>This is used to check the current settings that are applied to a block list.</p> <p> <code>DescribeQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'DescribeQuerySuggestionsBlockList',
      },
    },
  )
