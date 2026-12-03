import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeRdsDbInstancesRequestSchema,
  DescribeRdsDbInstancesResultSchema,
  RdsDbInstanceSchema,
  RdsDbInstancesSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescriberdsdbinstancesModel } from './model'

export const xAmzTargetOpsworks20130218Describerdsdbinstances = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DescribeRdsDbInstancesRequest: DescribeRdsDbInstancesRequestSchema,
    DescribeRdsDbInstancesResult: DescribeRdsDbInstancesResultSchema,
    RdsDbInstance: RdsDbInstanceSchema,
    RdsDbInstances: RdsDbInstancesSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeRdsDbInstances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescriberdsdbinstancesModel.DescribeRdsDbInstancesHeaders,
    body: 'DescribeRdsDbInstancesRequest',
    response: {
      200: 'DescribeRdsDbInstancesResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes Amazon RDS instances.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p> <p>This call accepts only one resource-identifying parameter.</p>',
      operationId: 'DescribeRdsDbInstances',
    },
  })
