import { Elysia } from 'elysia'
import {
  DeleteLoggingConfigurationRequestSchema,
  DeleteLoggingConfigurationResponseSchema,
  ResourceArnSchema,
  WAFInternalErrorExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwswaf20190729DeleteloggingconfigurationModel } from './model'

export const xAmzTargetAwswaf20190729Deleteloggingconfiguration = new Elysia()
  .model({
    DeleteLoggingConfigurationRequest: DeleteLoggingConfigurationRequestSchema,
    DeleteLoggingConfigurationResponse: DeleteLoggingConfigurationResponseSchema,
    ResourceArn: ResourceArnSchema,
    WAFInternalErrorException: WAFInternalErrorExceptionSchema,
    WAFInvalidOperationException: WAFInvalidOperationExceptionSchema,
    WAFInvalidParameterException: WAFInvalidParameterExceptionSchema,
    WAFNonexistentItemException: WAFNonexistentItemExceptionSchema,
    WAFOptimisticLockException: WAFOptimisticLockExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwswaf20190729DeleteloggingconfigurationModel.DeleteLoggingConfigurationHeaders,
    body: 'DeleteLoggingConfigurationRequest',
    response: {
      200: 'DeleteLoggingConfigurationResponse',
      480: 'WAFInternalErrorException',
      481: 'WAFNonexistentItemException',
      482: 'WAFOptimisticLockException',
      483: 'WAFInvalidParameterException',
      484: 'WAFInvalidOperationException',
    },
    detail: {
      tags: [],
      description: 'Deletes the <a>LoggingConfiguration</a> from the specified web ACL.',
      operationId: 'DeleteLoggingConfiguration',
    },
  })
