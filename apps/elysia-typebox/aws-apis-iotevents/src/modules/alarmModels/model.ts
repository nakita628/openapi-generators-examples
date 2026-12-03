import { t, type UnwrapSchema } from 'elysia'
import {
  AcknowledgeFlowSchema,
  AlarmActionsSchema,
  InitializationConfigurationSchema,
  NotificationActionsSchema,
  SimpleRuleSchema,
  TagSchema,
} from '../../components/schemas'

export const AlarmModelsModel = {
  ListAlarmModelsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListAlarmModelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAlarmModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAlarmModelBody: t.Object({
    alarmModelName: t.String({
      pattern: '^[a-zA-Z0-9_-]+$',
      minLength: 1,
      maxLength: 128,
      description:
        "A unique name that helps you identify the alarm model. You can't change this name after you create the alarm model.",
    }),
    alarmModelDescription: t.Optional(
      t.String({
        maxLength: 128,
        description: 'A description that tells you what the alarm model detects.',
      }),
    ),
    roleArn: t.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    }),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          '<p>A list of key-value pairs that contain metadata for the alarm model. The tags help you manage the alarm model. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/tagging-iotevents.html">Tagging your AWS IoT Events resources</a> in the <i>AWS IoT Events Developer Guide</i>.</p> <p>You can create up to 50 tags for one alarm model.</p>',
      }),
    ),
    key: t.Optional(
      t.String({
        pattern: '^((`[\\w\\- ]+`)|([\\w\\-]+))(\\.((`[\\w- ]+`)|([\\w\\-]+)))*$',
        minLength: 1,
        maxLength: 128,
        description:
          'An input attribute used as a key to create an alarm. AWS IoT Events routes <a href="https://docs.aws.amazon.com/iotevents/latest/apireference/API_Input.html">inputs</a> associated with this key to the alarm.',
      }),
    ),
    severity: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'A non-negative integer that reflects the severity level of the alarm.',
      }),
    ),
    alarmRule: t.Object(
      { simpleRule: t.Optional(t.Intersect([SimpleRuleSchema, t.Unknown()])) },
      { description: 'Defines when your alarm is invoked.' },
    ),
    alarmNotification: t.Optional(
      t.Object(
        { notificationActions: t.Optional(t.Intersect([NotificationActionsSchema, t.Unknown()])) },
        { description: 'Contains information about one or more notification actions.' },
      ),
    ),
    alarmEventActions: t.Optional(
      t.Object(
        { alarmActions: t.Optional(t.Intersect([AlarmActionsSchema, t.Unknown()])) },
        { description: 'Contains information about one or more alarm actions.' },
      ),
    ),
    alarmCapabilities: t.Optional(
      t.Object(
        {
          initializationConfiguration: t.Optional(
            t.Intersect([InitializationConfigurationSchema, t.Unknown()]),
          ),
          acknowledgeFlow: t.Optional(t.Intersect([AcknowledgeFlowSchema, t.Unknown()])),
        },
        { description: 'Contains the configuration information of alarm state changes.' },
      ),
    ),
  }),
  DescribeAlarmModelParams: t.Object({
    alarmModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DescribeAlarmModelQuery: t.Object({
    version: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
  }),
  DescribeAlarmModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAlarmModelParams: t.Object({
    alarmModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  UpdateAlarmModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAlarmModelBody: t.Object({
    alarmModelDescription: t.Optional(
      t.String({ maxLength: 128, description: 'The description of the alarm model.' }),
    ),
    roleArn: t.String({
      minLength: 1,
      maxLength: 2048,
      description:
        'The ARN of the IAM role that allows the alarm to perform actions and access AWS resources. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>AWS General Reference</i>.',
    }),
    severity: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'A non-negative integer that reflects the severity level of the alarm.',
      }),
    ),
    alarmRule: t.Object(
      { simpleRule: t.Optional(t.Intersect([SimpleRuleSchema, t.Unknown()])) },
      { description: 'Defines when your alarm is invoked.' },
    ),
    alarmNotification: t.Optional(
      t.Object(
        { notificationActions: t.Optional(t.Intersect([NotificationActionsSchema, t.Unknown()])) },
        { description: 'Contains information about one or more notification actions.' },
      ),
    ),
    alarmEventActions: t.Optional(
      t.Object(
        { alarmActions: t.Optional(t.Intersect([AlarmActionsSchema, t.Unknown()])) },
        { description: 'Contains information about one or more alarm actions.' },
      ),
    ),
    alarmCapabilities: t.Optional(
      t.Object(
        {
          initializationConfiguration: t.Optional(
            t.Intersect([InitializationConfigurationSchema, t.Unknown()]),
          ),
          acknowledgeFlow: t.Optional(t.Intersect([AcknowledgeFlowSchema, t.Unknown()])),
        },
        { description: 'Contains the configuration information of alarm state changes.' },
      ),
    ),
  }),
  DeleteAlarmModelParams: t.Object({
    alarmModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  DeleteAlarmModelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAlarmModelVersionsParams: t.Object({
    alarmModelName: t.String({ pattern: '^[a-zA-Z0-9_-]+$', minLength: 1, maxLength: 128 }),
  }),
  ListAlarmModelVersionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListAlarmModelVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AlarmModelsModel = {
  [k in keyof typeof AlarmModelsModel]: UnwrapSchema<(typeof AlarmModelsModel)[k]>
}
