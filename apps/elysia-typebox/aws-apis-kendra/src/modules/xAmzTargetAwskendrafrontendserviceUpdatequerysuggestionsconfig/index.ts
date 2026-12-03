import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  IndexIdSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  MinimumNumberOfQueryingUsersSchema,
  MinimumQueryCountSchema,
  ModeSchema,
  ObjectBooleanSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateQuerySuggestionsConfigRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceUpdatequerysuggestionsconfigModel } from './model'

export const xAmzTargetAwskendrafrontendserviceUpdatequerysuggestionsconfig = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    IndexId: IndexIdSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    MinimumNumberOfQueryingUsers: MinimumNumberOfQueryingUsersSchema,
    MinimumQueryCount: MinimumQueryCountSchema,
    Mode: ModeSchema,
    ObjectBoolean: ObjectBooleanSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateQuerySuggestionsConfigRequest: UpdateQuerySuggestionsConfigRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceUpdatequerysuggestionsconfigModel.UpdateQuerySuggestionsConfigHeaders,
      body: 'UpdateQuerySuggestionsConfigRequest',
      response: {
        200: t.Void(),
        480: 'ValidationException',
        481: 'ConflictException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "<p>Updates the settings of query suggestions for an index.</p> <p>Amazon Kendra supports partial updates, so you only need to provide the fields you want to update.</p> <p>If an update is currently processing (i.e. 'happening'), you need to wait for the update to finish before making another update.</p> <p>Updates to query suggestions settings might not take effect right away. The time for your updated settings to take effect depends on the updates made and the number of search queries in your index.</p> <p>You can still enable/disable query suggestions at any time.</p> <p> <code>UpdateQuerySuggestionsConfig</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>",
        operationId: 'UpdateQuerySuggestionsConfig',
      },
    },
  )
