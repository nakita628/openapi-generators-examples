import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcknowledgeFlowSchema,
  AlarmActionsSchema,
  CreateAlarmModelResponseSchema,
  DeleteAlarmModelResponseSchema,
  DescribeAlarmModelResponseSchema,
  InitializationConfigurationSchema,
  ListAlarmModelVersionsResponseSchema,
  ListAlarmModelsResponseSchema,
  NotificationActionsSchema,
  SimpleRuleSchema,
  TagSchema,
  UpdateAlarmModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const alarmModelsRouter = t.router({
  getAlarmModels: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListAlarmModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmModels: t.procedure
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
          ),
        'alarmModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A description that tells you what the alarm model detects.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        'tags?': type(TagSchema)
          .array()
          .describe(
            '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
          ),
        'key?': type('string')
          .and(/^((`[\w\- ]+`)|([\w\-]+))(\.((`[\w- ]+`)|([\w\-]+)))*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
          ),
        'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'A non-negative integer that reflects the severity level of the alarm.',
        ),
        alarmRule: type({
          'simpleRule?': type(SimpleRuleSchema).and(
            type('unknown').describe(
              'A rule that compares an input property value to a threshold value with a comparison operator.',
            ),
          ),
        }).describe('Defines when your alarm is invoked.'),
        'alarmNotification?': type({
          'notificationActions?': type(NotificationActionsSchema).and(
            type('unknown').describe(
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
            ),
          ),
        }).describe('Contains information about one or more notification actions.'),
        'alarmEventActions?': type({
          'alarmActions?': type(AlarmActionsSchema).and(
            type('unknown').describe(
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
            ),
          ),
        }).describe('Contains information about one or more alarm actions.'),
        'alarmCapabilities?': type({
          'initializationConfiguration?': type(InitializationConfigurationSchema).and(
            type('unknown').describe(
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
            ),
          ),
          'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
            type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
          ),
        }).describe('Contains the configuration information of alarm state changes.'),
      }),
    )
    .output(CreateAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmModelsAlarmModelName: t.procedure
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeAlarmModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAlarmModelsAlarmModelName: t.procedure
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'alarmModelDescription?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The description of the alarm model.'),
        roleArn: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
          ),
        'severity?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
          'A non-negative integer that reflects the severity level of the alarm.',
        ),
        alarmRule: type({
          'simpleRule?': type(SimpleRuleSchema).and(
            type('unknown').describe(
              'A rule that compares an input property value to a threshold value with a comparison operator.',
            ),
          ),
        }).describe('Defines when your alarm is invoked.'),
        'alarmNotification?': type({
          'notificationActions?': type(NotificationActionsSchema).and(
            type('unknown').describe(
              'Contains the notification settings of an alarm model. The settings apply to all alarms that were created based on this alarm model.',
            ),
          ),
        }).describe('Contains information about one or more notification actions.'),
        'alarmEventActions?': type({
          'alarmActions?': type(AlarmActionsSchema).and(
            type('unknown').describe(
              'Specifies one or more supported actions to receive notifications when the alarm state changes.',
            ),
          ),
        }).describe('Contains information about one or more alarm actions.'),
        'alarmCapabilities?': type({
          'initializationConfiguration?': type(InitializationConfigurationSchema).and(
            type('unknown').describe(
              'Specifies the default alarm state. The configuration applies to all alarms that were created based on this alarm model.',
            ),
          ),
          'acknowledgeFlow?': type(AcknowledgeFlowSchema).and(
            type('unknown').describe('Specifies whether to get notified for alarm state changes.'),
          ),
        }).describe('Contains the configuration information of alarm state changes.'),
      }),
    )
    .output(UpdateAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAlarmModelsAlarmModelName: t.procedure
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteAlarmModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlarmModelsAlarmModelNameVersions: t.procedure
    .input(
      type({
        alarmModelName: type('string')
          .and(/^[a-zA-Z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListAlarmModelVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
