import { t, type UnwrapSchema } from 'elysia'
import {
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
} from '../../components/schemas'

export const ActionDetectstacksetdriftModel = {
  GET_DetectStackSetDriftQuery: t.Object({
    StackSetName: t.String({
      pattern:
        '[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?',
    }),
    OperationPreferences: t.Optional(
      t.ObjectString(
        {
          RegionConcurrencyType: t.Optional(
            t.Intersect([RegionConcurrencyTypeSchema, t.Unknown()]),
          ),
          RegionOrder: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
          FailureToleranceCount: t.Optional(
            t.Intersect([FailureToleranceCountSchema, t.Unknown()]),
          ),
          FailureTolerancePercentage: t.Optional(
            t.Intersect([FailureTolerancePercentageSchema, t.Unknown()]),
          ),
          MaxConcurrentCount: t.Optional(t.Intersect([MaxConcurrentCountSchema, t.Unknown()])),
          MaxConcurrentPercentage: t.Optional(
            t.Intersect([MaxConcurrentPercentageSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        },
      ),
    ),
    OperationId: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    Action: t.Literal('DetectStackSetDrift'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DetectStackSetDriftHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetectStackSetDriftQuery: t.Object({
    Action: t.Literal('DetectStackSetDrift'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DetectStackSetDriftHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetectstacksetdriftModel = {
  [k in keyof typeof ActionDetectstacksetdriftModel]: UnwrapSchema<
    (typeof ActionDetectstacksetdriftModel)[k]
  >
}
