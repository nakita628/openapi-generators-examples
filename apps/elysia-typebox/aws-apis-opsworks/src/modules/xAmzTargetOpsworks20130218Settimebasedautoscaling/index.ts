import { Elysia, t } from 'elysia'
import {
  DailyAutoScalingScheduleSchema,
  ResourceNotFoundExceptionSchema,
  SetTimeBasedAutoScalingRequestSchema,
  StringSchema,
  SwitchSchema,
  ValidationExceptionSchema,
  WeeklyAutoScalingScheduleSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218SettimebasedautoscalingModel } from './model'

export const xAmzTargetOpsworks20130218Settimebasedautoscaling = new Elysia()
  .model({
    DailyAutoScalingSchedule: DailyAutoScalingScheduleSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SetTimeBasedAutoScalingRequest: SetTimeBasedAutoScalingRequestSchema,
    String: StringSchema,
    Switch: SwitchSchema,
    ValidationException: ValidationExceptionSchema,
    WeeklyAutoScalingSchedule: WeeklyAutoScalingScheduleSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218SettimebasedautoscalingModel.SetTimeBasedAutoScalingHeaders,
    body: 'SetTimeBasedAutoScalingRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Specify the time-based auto scaling configuration for a specified instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-autoscaling.html">Managing Load with Time-based and Load-based Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'SetTimeBasedAutoScaling',
    },
  })
