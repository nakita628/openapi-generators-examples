import { t, type UnwrapSchema } from 'elysia'
import {
  MonitoringTimeInMinutesSchema,
  ParameterSchema,
  RollbackTriggersSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreatestackModel = {
  GET_CreateStackQuery: t.Object({
    StackName: t.String(),
    TemplateBody: t.Optional(t.String({ minLength: 1 })),
    TemplateURL: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Parameters: t.Optional(t.Array(ParameterSchema)),
    DisableRollback: t.Optional(t.Boolean()),
    RollbackConfiguration: t.Optional(
      t.ObjectString(
        {
          RollbackTriggers: t.Optional(t.Intersect([RollbackTriggersSchema, t.Unknown()])),
          MonitoringTimeInMinutes: t.Optional(
            t.Intersect([MonitoringTimeInMinutesSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        },
      ),
    ),
    TimeoutInMinutes: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    NotificationARNs: t.Optional(t.Array(t.String(), { maxItems: 5 })),
    Capabilities: t.Optional(
      t.Array(
        t.UnionEnum(['CAPABILITY_IAM', 'CAPABILITY_NAMED_IAM', 'CAPABILITY_AUTO_EXPAND'], {
          default: undefined,
        }),
      ),
    ),
    ResourceTypes: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 256 }))),
    RoleARN: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    OnFailure: t.Optional(
      t.UnionEnum(['DO_NOTHING', 'ROLLBACK', 'DELETE'], { default: undefined }),
    ),
    StackPolicyBody: t.Optional(t.String({ minLength: 1, maxLength: 16384 })),
    StackPolicyURL: t.Optional(t.String({ minLength: 1, maxLength: 1350 })),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    EnableTerminationProtection: t.Optional(t.Boolean()),
    RetainExceptOnCreate: t.Optional(t.Boolean()),
    Action: t.Literal('CreateStack'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_CreateStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateStackQuery: t.Object({
    Action: t.Literal('CreateStack'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_CreateStackHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatestackModel = {
  [k in keyof typeof ActionCreatestackModel]: UnwrapSchema<(typeof ActionCreatestackModel)[k]>
}
