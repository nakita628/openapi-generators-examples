import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DescribeServiceErrorsRequestSchema,
  DescribeServiceErrorsResultSchema,
  ResourceNotFoundExceptionSchema,
  ServiceErrorSchema,
  ServiceErrorsSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeserviceerrorsModel } from './model'

export const xAmzTargetOpsworks20130218Describeserviceerrors = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DescribeServiceErrorsRequest: DescribeServiceErrorsRequestSchema,
    DescribeServiceErrorsResult: DescribeServiceErrorsResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceError: ServiceErrorSchema,
    ServiceErrors: ServiceErrorsSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeServiceErrors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribeserviceerrorsModel.DescribeServiceErrorsHeaders,
    body: 'DescribeServiceErrorsRequest',
    response: {
      200: 'DescribeServiceErrorsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes AWS OpsWorks Stacks service errors.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
      operationId: 'DescribeServiceErrors',
    },
  })
