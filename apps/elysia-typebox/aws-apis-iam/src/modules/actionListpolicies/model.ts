import { t, type UnwrapSchema } from 'elysia'

export const ActionListpoliciesModel = {
  GET_ListPoliciesQuery: t.Object({
    Scope: t.Optional(t.UnionEnum(['All', 'AWS', 'Local'], { default: undefined })),
    OnlyAttached: t.Optional(t.Boolean()),
    PathPrefix: t.Optional(
      t.String({ pattern: '((/[A-Za-z0-9\\.,\\+@=_-]+)*)/', minLength: 1, maxLength: 512 }),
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
    Action: t.Literal('ListPolicies'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListPoliciesQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListPolicies'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListpoliciesModel = {
  [k in keyof typeof ActionListpoliciesModel]: UnwrapSchema<(typeof ActionListpoliciesModel)[k]>
}
