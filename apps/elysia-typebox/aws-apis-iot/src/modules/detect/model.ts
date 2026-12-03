import { t, type UnwrapSchema } from 'elysia'
import {
  BehaviorNameSchema,
  MitigationActionNameSchema,
  SecurityProfileNameSchema,
  TargetViolationIdsForDetectMitigationActionsSchema,
  TimestampSchema,
} from '../../components/schemas'

export const DetectModel = {
  CancelDetectMitigationActionsTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  CancelDetectMitigationActionsTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeDetectMitigationActionsTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeDetectMitigationActionsTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartDetectMitigationActionsTaskParams: t.Object({
    taskId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 }),
  }),
  StartDetectMitigationActionsTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartDetectMitigationActionsTaskBody: t.Object({
    target: t.Object(
      {
        violationIds: t.Optional(
          t.Intersect([TargetViolationIdsForDetectMitigationActionsSchema, t.Unknown()]),
        ),
        securityProfileName: t.Optional(t.Intersect([SecurityProfileNameSchema, t.Unknown()])),
        behaviorName: t.Optional(t.Intersect([BehaviorNameSchema, t.Unknown()])),
      },
      { description: ' The target of a mitigation action task. ' },
    ),
    actions: t.Array(MitigationActionNameSchema, {
      minItems: 1,
      maxItems: 5,
      description: ' The actions to be performed when a device has unexpected behavior. ',
    }),
    violationEventOccurrenceRange: t.Optional(
      t.Object(
        {
          startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
          endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        },
        { description: ' Specifies the time period of which violation events occurred between. ' },
      ),
    ),
    includeOnlyActiveViolations: t.Optional(
      t.Boolean({ description: ' Specifies to list only active violations. ' }),
    ),
    includeSuppressedAlerts: t.Optional(
      t.Boolean({ description: ' Specifies to include suppressed alerts. ' }),
    ),
    clientRequestToken: t.String({
      pattern: '^[a-zA-Z0-9-_]+$',
      minLength: 1,
      maxLength: 64,
      description:
        ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
    }),
  }),
  ListDetectMitigationActionsExecutionsQuery: t.Object({
    taskId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 128 })),
    violationId: t.Optional(t.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 128 })),
    thingName: t.Optional(t.String({ minLength: 1, maxLength: 128 })),
    startTime: t.Optional(t.Date()),
    endTime: t.Optional(t.Date()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
  }),
  ListDetectMitigationActionsExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListDetectMitigationActionsTasksQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
    startTime: t.Date(),
    endTime: t.Date(),
  }),
  ListDetectMitigationActionsTasksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DetectModel = { [k in keyof typeof DetectModel]: UnwrapSchema<(typeof DetectModel)[k]> }
