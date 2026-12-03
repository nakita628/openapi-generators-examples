import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  DateSchema,
  FailedRemediationExceptionBatchSchema,
  FailedRemediationExceptionBatchesSchema,
  InsufficientPermissionsExceptionSchema,
  InvalidParameterValueExceptionSchema,
  PutRemediationExceptionsRequestSchema,
  PutRemediationExceptionsResponseSchema,
  RemediationExceptionSchema,
  RemediationExceptionResourceKeySchema,
  RemediationExceptionResourceKeysSchema,
  RemediationExceptionsSchema,
  StringSchema,
  StringWithCharLimit1024Schema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutremediationexceptionsModel } from './model'

export const xAmzTargetStarlingdoveservicePutremediationexceptions = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    Date: DateSchema,
    FailedRemediationExceptionBatch: FailedRemediationExceptionBatchSchema,
    FailedRemediationExceptionBatches: FailedRemediationExceptionBatchesSchema,
    InsufficientPermissionsException: InsufficientPermissionsExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    PutRemediationExceptionsRequest: PutRemediationExceptionsRequestSchema,
    PutRemediationExceptionsResponse: PutRemediationExceptionsResponseSchema,
    RemediationException: RemediationExceptionSchema,
    RemediationExceptionResourceKey: RemediationExceptionResourceKeySchema,
    RemediationExceptionResourceKeys: RemediationExceptionResourceKeysSchema,
    RemediationExceptions: RemediationExceptionsSchema,
    String: StringSchema,
    StringWithCharLimit1024: StringWithCharLimit1024Schema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutRemediationExceptions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveservicePutremediationexceptionsModel.PutRemediationExceptionsHeaders,
    body: 'PutRemediationExceptionsRequest',
    response: {
      200: 'PutRemediationExceptionsResponse',
      480: 'InvalidParameterValueException',
      481: 'InsufficientPermissionsException',
    },
    detail: {
      tags: [],
      description:
        '<p>A remediation exception is when a specified resource is no longer considered for auto-remediation. This API adds a new exception or updates an existing exception for a specified resource with a specified Config rule. </p> <note> <p>Config generates a remediation exception when a problem occurs running a remediation action for a specified resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> </note> <note> <p>When placing an exception on an Amazon Web Services resource, it is recommended that remediation is set as manual remediation until the given Config rule for the specified resource evaluates the resource as <code>NON_COMPLIANT</code>. Once the resource has been evaluated as <code>NON_COMPLIANT</code>, you can add remediation exceptions and change the remediation type back from Manual to Auto if you want to use auto-remediation. Otherwise, using auto-remediation before a <code>NON_COMPLIANT</code> evaluation result can delete resources before the exception is applied.</p> </note> <note> <p>Placing an exception can only be performed on resources that are <code>NON_COMPLIANT</code>. If you use this API for <code>COMPLIANT</code> resources or resources that are <code>NOT_APPLICABLE</code>, a remediation exception will not be generated. For more information on the conditions that initiate the possible Config evaluation results, see <a href="https://docs.aws.amazon.com/config/latest/developerguide/config-concepts.html#aws-config-rules">Concepts | Config Rules</a> in the Config Developer Guide.</p> </note>',
      operationId: 'PutRemediationExceptions',
    },
  })
