import { Elysia } from 'elysia'
import {
  DailyAutoScalingScheduleSchema,
  DescribeTimeBasedAutoScalingRequestSchema,
  DescribeTimeBasedAutoScalingResultSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  SwitchSchema,
  TimeBasedAutoScalingConfigurationSchema,
  TimeBasedAutoScalingConfigurationsSchema,
  ValidationExceptionSchema,
  WeeklyAutoScalingScheduleSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribetimebasedautoscalingModel } from './model'

export const xAmzTargetOpsworks20130218Describetimebasedautoscaling = new Elysia()
  .model({
    DailyAutoScalingSchedule: DailyAutoScalingScheduleSchema,
    DescribeTimeBasedAutoScalingRequest: DescribeTimeBasedAutoScalingRequestSchema,
    DescribeTimeBasedAutoScalingResult: DescribeTimeBasedAutoScalingResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    Switch: SwitchSchema,
    TimeBasedAutoScalingConfiguration: TimeBasedAutoScalingConfigurationSchema,
    TimeBasedAutoScalingConfigurations: TimeBasedAutoScalingConfigurationsSchema,
    ValidationException: ValidationExceptionSchema,
    WeeklyAutoScalingSchedule: WeeklyAutoScalingScheduleSchema,
  })
  .post(
    '/#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetOpsworks20130218DescribetimebasedautoscalingModel.DescribeTimeBasedAutoScalingHeaders,
      body: 'DescribeTimeBasedAutoScalingRequest',
      response: {
        200: 'DescribeTimeBasedAutoScalingResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Describes time-based auto scaling configurations for specified instances.</p> <note> <p>You must specify at least one of the parameters.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
        operationId: 'DescribeTimeBasedAutoScaling',
      },
    },
  )
