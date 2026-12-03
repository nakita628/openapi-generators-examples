import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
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
  ThrottlingExceptionSchema,
  UpdateQuerySuggestionsBlockListRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceUpdatequerysuggestionsblocklistModel } from './model'

export const xAmzTargetAwskendrafrontendserviceUpdatequerysuggestionsblocklist = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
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
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateQuerySuggestionsBlockListRequest: UpdateQuerySuggestionsBlockListRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceUpdatequerysuggestionsblocklistModel.UpdateQuerySuggestionsBlockListHeaders,
      body: 'UpdateQuerySuggestionsBlockListRequest',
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
          '<p>Updates a block list used for query suggestions for an index.</p> <p>Updates to a block list might not take effect right away. Amazon Kendra needs to refresh the entire suggestions list to apply any updates to the block list. Other changes not related to the block list apply immediately.</p> <p>If a block list is updating, then you need to wait for the first update to finish before submitting another update.</p> <p>Amazon Kendra supports partial updates, so you only need to provide the fields you want to update.</p> <p> <code>UpdateQuerySuggestionsBlockList</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'UpdateQuerySuggestionsBlockList',
      },
    },
  )
