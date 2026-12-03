import { t, type UnwrapSchema } from 'elysia'
import {
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
} from '../../components/schemas'

export const ActionImportstackstostacksetModel = {
  GET_ImportStacksToStackSetQuery: t.Object({
    StackSetName: t.String({
      pattern:
        '[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?',
    }),
    StackIds: t.Optional(t.Array(t.String())),
    StackIdsUrl: t.Optional(
      t.String({ pattern: '(s3://|http(s?)://).+', minLength: 1, maxLength: 5120 }),
    ),
    OrganizationalUnitIds: t.Optional(
      t.Array(t.String({ pattern: '^(ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}|r-[a-z0-9]{4,32})$' })),
    ),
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
    Action: t.Literal('ImportStacksToStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ImportStacksToStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ImportStacksToStackSetQuery: t.Object({
    Action: t.Literal('ImportStacksToStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ImportStacksToStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionImportstackstostacksetModel = {
  [k in keyof typeof ActionImportstackstostacksetModel]: UnwrapSchema<
    (typeof ActionImportstackstostacksetModel)[k]
  >
}
