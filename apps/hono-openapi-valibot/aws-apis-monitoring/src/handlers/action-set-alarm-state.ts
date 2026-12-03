import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceNotFoundSchema, InvalidFormatFaultSchema } from '../components'

export const actionSetAlarmStateHandler = new Hono()
  .get(
    '/#Action=SetAlarmState',
    describeRoute({
      operationId: 'GET_SetAlarmState',
      description:
        '<p>Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to <code>ALARM</code> sends an SNS message.</p> <p>Metric alarms returns to their actual state quickly, often within seconds. Because the metric alarm state change happens quickly, it is typically only visible in the alarm\'s <b>History</b> tab in the Amazon CloudWatch console or through <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarmHistory.html">DescribeAlarmHistory</a>.</p> <p>If you use <code>SetAlarmState</code> on a composite alarm, the composite alarm is not guaranteed to return to its actual state. It returns to its actual state only once any of its children alarms change state. It is also reevaluated if you update its configuration.</p> <p>If an alarm triggers EC2 Auto Scaling policies or application Auto Scaling policies, you must include information in the <code>StateReasonData</code> parameter to enable the policy to take the correct action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFound',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundSchema) } },
        },
        '481': {
          description: 'InvalidFormatFault',
          content: { 'text/xml': { schema: resolver(InvalidFormatFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        StateValue: v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA']),
        StateReason: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1023)),
        StateReasonData: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000))),
        Action: v.literal('SetAlarmState'),
        Version: v.literal('2010-08-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=SetAlarmState',
    describeRoute({
      operationId: 'POST_SetAlarmState',
      description:
        '<p>Temporarily sets the state of an alarm for testing purposes. When the updated state differs from the previous value, the action configured for the appropriate state is invoked. For example, if your alarm is configured to send an Amazon SNS message when an alarm is triggered, temporarily changing the alarm state to <code>ALARM</code> sends an SNS message.</p> <p>Metric alarms returns to their actual state quickly, often within seconds. Because the metric alarm state change happens quickly, it is typically only visible in the alarm\'s <b>History</b> tab in the Amazon CloudWatch console or through <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_DescribeAlarmHistory.html">DescribeAlarmHistory</a>.</p> <p>If you use <code>SetAlarmState</code> on a composite alarm, the composite alarm is not guaranteed to return to its actual state. It returns to its actual state only once any of its children alarms change state. It is also reevaluated if you update its configuration.</p> <p>If an alarm triggers EC2 Auto Scaling policies or application Auto Scaling policies, you must include information in the <code>StateReasonData</code> parameter to enable the policy to take the correct action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceNotFound',
          content: { 'text/xml': { schema: resolver(ResourceNotFoundSchema) } },
        },
        '481': {
          description: 'InvalidFormatFault',
          content: { 'text/xml': { schema: resolver(InvalidFormatFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('SetAlarmState'), Version: v.literal('2010-08-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
