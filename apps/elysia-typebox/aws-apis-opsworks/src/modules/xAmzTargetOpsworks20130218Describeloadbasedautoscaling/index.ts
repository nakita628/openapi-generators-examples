import { Elysia } from 'elysia'
import {
  AutoScalingThresholdsSchema,
  BooleanSchema,
  DescribeLoadBasedAutoScalingRequestSchema,
  DescribeLoadBasedAutoScalingResultSchema,
  DoubleSchema,
  IntegerSchema,
  LoadBasedAutoScalingConfigurationSchema,
  LoadBasedAutoScalingConfigurationsSchema,
  MinuteSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeloadbasedautoscalingModel } from './model'

export const xAmzTargetOpsworks20130218Describeloadbasedautoscaling = new Elysia()
  .model({
    AutoScalingThresholds: AutoScalingThresholdsSchema,
    Boolean: BooleanSchema,
    DescribeLoadBasedAutoScalingRequest: DescribeLoadBasedAutoScalingRequestSchema,
    DescribeLoadBasedAutoScalingResult: DescribeLoadBasedAutoScalingResultSchema,
    Double: DoubleSchema,
    Integer: IntegerSchema,
    LoadBasedAutoScalingConfiguration: LoadBasedAutoScalingConfigurationSchema,
    LoadBasedAutoScalingConfigurations: LoadBasedAutoScalingConfigurationsSchema,
    Minute: MinuteSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworks20130218DescribeloadbasedautoscalingModel.DescribeLoadBasedAutoScalingHeaders,
      body: 'DescribeLoadBasedAutoScalingRequest',
      response: {
        200: 'DescribeLoadBasedAutoScalingResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Describes load-based auto scaling configurations for specified layers.</p> <note> <p>You must specify at least one of the parameters.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
        operationId: 'DescribeLoadBasedAutoScaling',
      },
    },
  )
