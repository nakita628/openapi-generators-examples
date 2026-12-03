import { t, type UnwrapSchema } from 'elysia'

export const ActionListentitiesforpolicyModel = {
  GET_ListEntitiesForPolicyQuery: t.Object({
    PolicyArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description:
        '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
    }),
    EntityFilter: t.Optional(
      t.UnionEnum(['User', 'Role', 'Group', 'LocalManagedPolicy', 'AWSManagedPolicy'], {
        default: undefined,
      }),
    ),
    PathPrefix: t.Optional(
      t.String({
        pattern: '(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)',
        minLength: 1,
        maxLength: 512,
      }),
    ),
    PolicyUsageFilter: t.Optional(
      t.UnionEnum(['PermissionsPolicy', 'PermissionsBoundary'], {
        description:
          '<p>The policy usage type that indicates whether the policy is used as a permissions policy or as the permissions boundary for an entity.</p> <p>For more information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM identities </a> in the <i>IAM User Guide</i>.</p>',
        default: undefined,
      }),
    ),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Action: t.Literal('ListEntitiesForPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListEntitiesForPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListEntitiesForPolicyQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListEntitiesForPolicy'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListEntitiesForPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListentitiesforpolicyModel = {
  [k in keyof typeof ActionListentitiesforpolicyModel]: UnwrapSchema<
    (typeof ActionListentitiesforpolicyModel)[k]
  >
}
