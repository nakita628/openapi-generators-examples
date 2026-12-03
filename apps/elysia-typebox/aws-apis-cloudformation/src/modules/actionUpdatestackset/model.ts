import { t, type UnwrapSchema } from 'elysia'
import {
  AccountFilterTypeSchema,
  AccountListSchema,
  AccountsUrlSchema,
  AutoDeploymentNullableSchema,
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  ManagedExecutionNullableSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  OrganizationalUnitIdListSchema,
  ParameterSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
  RetainStacksOnAccountRemovalNullableSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionUpdatestacksetModel = {
  GET_UpdateStackSetQuery: t.Object({
    StackSetName: t.String(),
    Description: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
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
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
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
    AdministrationRoleARN: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    ExecutionRoleName: t.Optional(
      t.String({ pattern: '[a-zA-Z_0-9+=,.@-]+', minLength: 1, maxLength: 64 }),
    ),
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
    PermissionModel: t.Optional(
      t.UnionEnum(['SERVICE_MANAGED', 'SELF_MANAGED'], { default: undefined }),
    ),
    AutoDeployment: t.Optional(
      t.ObjectString(
        {
          Enabled: t.Optional(t.Intersect([AutoDeploymentNullableSchema, t.Unknown()])),
          RetainStacksOnAccountRemoval: t.Optional(
            t.Intersect([RetainStacksOnAccountRemovalNullableSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
        },
      ),
    ),
    OperationId: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    Accounts: t.Optional(t.Array(t.String({ pattern: '^[0-9]{12}$' }))),
    Regions: t.Optional(t.Array(t.String({ pattern: '^[a-zA-Z0-9-]{1,128}$' }))),
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    ManagedExecution: t.Optional(
      t.ObjectString(
        { Active: t.Optional(t.Intersect([ManagedExecutionNullableSchema, t.Unknown()])) },
        {
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        },
      ),
    ),
    Action: t.Literal('UpdateStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_UpdateStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateStackSetQuery: t.Object({
    Action: t.Literal('UpdateStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_UpdateStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatestacksetModel = {
  [k in keyof typeof ActionUpdatestacksetModel]: UnwrapSchema<(typeof ActionUpdatestacksetModel)[k]>
}
