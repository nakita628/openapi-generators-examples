import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  DateSchema,
  DescribeRemediationExceptionsRequestSchema,
  DescribeRemediationExceptionsResponseSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LimitSchema,
  RemediationExceptionSchema,
  RemediationExceptionResourceKeySchema,
  RemediationExceptionResourceKeysSchema,
  RemediationExceptionsSchema,
  StringSchema,
  StringWithCharLimit1024Schema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescriberemediationexceptionsModel } from './model'

export const xAmzTargetStarlingdoveserviceDescriberemediationexceptions = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    Date: DateSchema,
    DescribeRemediationExceptionsRequest: DescribeRemediationExceptionsRequestSchema,
    DescribeRemediationExceptionsResponse: DescribeRemediationExceptionsResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Limit: LimitSchema,
    RemediationException: RemediationExceptionSchema,
    RemediationExceptionResourceKey: RemediationExceptionResourceKeySchema,
    RemediationExceptionResourceKeys: RemediationExceptionResourceKeysSchema,
    RemediationExceptions: RemediationExceptionsSchema,
    String: StringSchema,
    StringWithCharLimit1024: StringWithCharLimit1024Schema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescriberemediationexceptionsModel.DescribeRemediationExceptionsQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescriberemediationexceptionsModel.DescribeRemediationExceptionsHeaders,
      body: 'DescribeRemediationExceptionsRequest',
      response: {
        200: 'DescribeRemediationExceptionsResponse',
        480: 'InvalidNextTokenException',
        481: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the details of one or more remediation exceptions. A detailed view of a remediation exception for a set of resources that includes an explanation of an exception and the time when the exception will be deleted. When you specify the limit and the next token, you receive a paginated response. </p> <note> <p>Config generates a remediation exception when a problem occurs executing a remediation action to a specific resource. Remediation exceptions blocks auto-remediation until the exception is cleared.</p> <p>When you specify the limit and the next token, you receive a paginated response. </p> <p>Limit and next token are not applicable if you request resources in batch. It is only applicable, when you request all resources.</p> </note>',
        operationId: 'DescribeRemediationExceptions',
      },
    },
  )
