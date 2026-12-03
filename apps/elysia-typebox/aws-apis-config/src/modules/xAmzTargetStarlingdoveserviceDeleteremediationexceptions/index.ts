import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  DeleteRemediationExceptionsRequestSchema,
  DeleteRemediationExceptionsResponseSchema,
  FailedDeleteRemediationExceptionsBatchSchema,
  FailedDeleteRemediationExceptionsBatchesSchema,
  NoSuchRemediationExceptionExceptionSchema,
  RemediationExceptionResourceKeySchema,
  RemediationExceptionResourceKeysSchema,
  StringSchema,
  StringWithCharLimit1024Schema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteremediationexceptionsModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteremediationexceptions = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    DeleteRemediationExceptionsRequest: DeleteRemediationExceptionsRequestSchema,
    DeleteRemediationExceptionsResponse: DeleteRemediationExceptionsResponseSchema,
    FailedDeleteRemediationExceptionsBatch: FailedDeleteRemediationExceptionsBatchSchema,
    FailedDeleteRemediationExceptionsBatches: FailedDeleteRemediationExceptionsBatchesSchema,
    NoSuchRemediationExceptionException: NoSuchRemediationExceptionExceptionSchema,
    RemediationExceptionResourceKey: RemediationExceptionResourceKeySchema,
    RemediationExceptionResourceKeys: RemediationExceptionResourceKeysSchema,
    String: StringSchema,
    StringWithCharLimit1024: StringWithCharLimit1024Schema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceDeleteremediationexceptionsModel.DeleteRemediationExceptionsHeaders,
      body: 'DeleteRemediationExceptionsRequest',
      response: {
        200: 'DeleteRemediationExceptionsResponse',
        480: 'NoSuchRemediationExceptionException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deletes one or more remediation exceptions mentioned in the resource keys.</p> <note> <p>Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> </note>',
        operationId: 'DeleteRemediationExceptions',
      },
    },
  )
