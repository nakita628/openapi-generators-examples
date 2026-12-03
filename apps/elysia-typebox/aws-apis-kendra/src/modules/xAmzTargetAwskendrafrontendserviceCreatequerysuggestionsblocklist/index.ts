import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClientTokenNameSchema,
  ConflictExceptionSchema,
  CreateQuerySuggestionsBlockListRequestSchema,
  CreateQuerySuggestionsBlockListResponseSchema,
  DescriptionSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  QuerySuggestionsBlockListIdSchema,
  QuerySuggestionsBlockListNameSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  S3BucketNameSchema,
  S3ObjectKeySchema,
  S3PathSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceCreatequerysuggestionsblocklistModel } from './model'

export const xAmzTargetAwskendrafrontendserviceCreatequerysuggestionsblocklist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClientTokenName: ClientTokenNameSchema,
    ConflictException: ConflictExceptionSchema,
    CreateQuerySuggestionsBlockListRequest: CreateQuerySuggestionsBlockListRequestSchema,
    CreateQuerySuggestionsBlockListResponse: CreateQuerySuggestionsBlockListResponseSchema,
    Description: DescriptionSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    QuerySuggestionsBlockListId: QuerySuggestionsBlockListIdSchema,
    QuerySuggestionsBlockListName: QuerySuggestionsBlockListNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    S3BucketName: S3BucketNameSchema,
    S3ObjectKey: S3ObjectKeySchema,
    S3Path: S3PathSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceCreatequerysuggestionsblocklistModel.CreateQuerySuggestionsBlockListHeaders,
      body: 'CreateQuerySuggestionsBlockListRequest',
      response: {
        200: 'CreateQuerySuggestionsBlockListResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'ServiceQuotaExceededException',
        485: 'ConflictException',
        486: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a block list to exlcude certain queries from suggestions.</p> <p>Any query that contains words or phrases specified in the block list is blocked or filtered out from being shown as a suggestion.</p> <p>You need to provide the file location of your block list text file in your S3 bucket. In your text file, enter each block word or phrase on a separate line.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p> <p> <code>CreateQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p> <p>For an example of creating a block list for query suggestions using the Python SDK, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/query-suggestions.html#suggestions-block-list">Query suggestions block list</a>.</p>',
        operationId: 'CreateQuerySuggestionsBlockList',
      },
    },
  )
