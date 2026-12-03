import { t, type UnwrapSchema } from 'elysia'
import {
  MonitoringTimeInMinutesSchema,
  ParameterSchema,
  ResourceToImportSchema,
  RollbackTriggersSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreatechangesetModel = {
  GET_CreateChangeSetQuery: t.Object({
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    TemplateBody: t.Optional(t.String({ minLength: 1 })),
    TemplateURL: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    UsePreviousTemplate: t.Optional(t.Boolean()),
    Parameters: t.Optional(t.Array(ParameterSchema)),
    Capabilities: t.Optional(
      t.Array(
        t.UnionEnum(['CAPABILITY_IAM', 'CAPABILITY_NAMED_IAM', 'CAPABILITY_AUTO_EXPAND'], {
          default: undefined,
        }),
      ),
    ),
    ResourceTypes: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 256 }))),
    RoleARN: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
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
    NotificationARNs: t.Optional(t.Array(t.String(), { maxItems: 5 })),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    ChangeSetName: t.String({ pattern: '[a-zA-Z][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ClientToken: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    Description: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    ChangeSetType: t.Optional(t.UnionEnum(['CREATE', 'UPDATE', 'IMPORT'], { default: undefined })),
    ResourcesToImport: t.Optional(t.Array(ResourceToImportSchema, { maxItems: 200 })),
    IncludeNestedStacks: t.Optional(t.Boolean()),
    OnStackFailure: t.Optional(
      t.UnionEnum(['DO_NOTHING', 'ROLLBACK', 'DELETE'], { default: undefined }),
    ),
    Action: t.Literal('CreateChangeSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_CreateChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateChangeSetQuery: t.Object({
    Action: t.Literal('CreateChangeSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_CreateChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatechangesetModel = {
  [k in keyof typeof ActionCreatechangesetModel]: UnwrapSchema<
    (typeof ActionCreatechangesetModel)[k]
  >
}
