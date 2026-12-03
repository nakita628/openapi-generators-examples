import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DescribeRaidArraysRequestSchema,
  DescribeRaidArraysResultSchema,
  IntegerSchema,
  RaidArraySchema,
  RaidArraysSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescriberaidarraysModel } from './model'

export const xAmzTargetOpsworks20130218Describeraidarrays = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DescribeRaidArraysRequest: DescribeRaidArraysRequestSchema,
    DescribeRaidArraysResult: DescribeRaidArraysResultSchema,
    Integer: IntegerSchema,
    RaidArray: RaidArraySchema,
    RaidArrays: RaidArraysSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescriberaidarraysModel.DescribeRaidArraysHeaders,
    body: 'DescribeRaidArraysRequest',
    response: {
      200: 'DescribeRaidArraysResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describe an instance\'s RAID arrays.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeRaidArrays',
    },
  })
