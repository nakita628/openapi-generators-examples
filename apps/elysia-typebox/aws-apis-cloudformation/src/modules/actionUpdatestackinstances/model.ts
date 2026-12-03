import { t, type UnwrapSchema } from 'elysia'
import {
  AccountFilterTypeSchema,
  AccountListSchema,
  AccountsUrlSchema,
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  OrganizationalUnitIdListSchema,
  ParameterSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
} from '../../components/schemas'

export const ActionUpdatestackinstancesModel = {
  GET_UpdateStackInstancesQuery: t.Object({
    StackSetName: t.String({
      pattern:
        '[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?',
    }),
    Accounts: t.Optional(t.Array(t.String({ pattern: '^[0-9]{12}$' }))),
    DeploymentTargets: t.Optional(
      t.ObjectString(
        {
          Accounts: t.Optional(t.Intersect([AccountListSchema, t.Unknown()])),
          AccountsUrl: t.Optional(t.Intersect([AccountsUrlSchema, t.Unknown()])),
          OrganizationalUnitIds: t.Optional(
            t.Intersect([OrganizationalUnitIdListSchema, t.Unknown()]),
          ),
          AccountFilterType: t.Optional(t.Intersect([AccountFilterTypeSchema, t.Unknown()])),
        },
        {
          description:
            "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        },
      ),
    ),
    Regions: t.Array(t.String({ pattern: '^[a-zA-Z0-9-]{1,128}$' })),
    ParameterOverrides: t.Optional(t.Array(ParameterSchema)),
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
    Action: t.Literal('UpdateStackInstances'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_UpdateStackInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateStackInstancesQuery: t.Object({
    Action: t.Literal('UpdateStackInstances'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_UpdateStackInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatestackinstancesModel = {
  [k in keyof typeof ActionUpdatestackinstancesModel]: UnwrapSchema<
    (typeof ActionUpdatestackinstancesModel)[k]
  >
}
