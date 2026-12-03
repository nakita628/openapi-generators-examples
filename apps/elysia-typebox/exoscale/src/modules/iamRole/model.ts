import { t, type UnwrapSchema } from 'elysia'
import {
  IamAssumeRolePolicySchema,
  IamPolicySchema,
  IamRoleSchema,
  LabelsSchema,
} from '../../components/schemas'

export const IamRoleModel = {
  assumeIamRoleParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  assumeIamRoleBody: t.Object({
    ttl: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description:
        'TTL in seconds for the generated access key (cannot exceed the max TTL defined in the targeted assume role)',
    }),
  }),
  assumeIamRoleResponse200: t.Object({
    key: t.Optional(t.String()),
    name: t.Optional(t.String()),
    'org-id': t.Optional(t.String()),
    'role-id': t.Optional(t.String()),
    secret: t.Optional(t.String()),
    'expires-at': t.Optional(t.String()),
  }),
  getIamRoleParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateIamRoleParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateIamRoleBody: t.Object({
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'IAM Role description' }),
    ),
    permissions: t.Optional(
      t.Array(
        t.UnionEnum(['bypass-governance-retention', 'reset-iam-organization-policy'], {
          default: undefined,
        }),
        { uniqueItems: true, description: 'IAM Role permissions' },
      ),
    ),
    labels: t.Optional(LabelsSchema),
    'max-session-ttl': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Maximum TTL requester is allowed to ask for when assuming a role',
      }),
    ),
    'assume-role-policy': t.Optional(IamAssumeRolePolicySchema),
  }),
  deleteIamRoleParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listIamRolesResponse200: t.Object({ 'iam-roles': t.Optional(t.Array(IamRoleSchema)) }),
  createIamRoleBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 191, description: 'IAM Role name' }),
    description: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'IAM Role description' }),
    ),
    permissions: t.Optional(
      t.Array(
        t.UnionEnum(['bypass-governance-retention', 'reset-iam-organization-policy'], {
          default: undefined,
        }),
        { uniqueItems: true, description: 'IAM Role permissions' },
      ),
    ),
    editable: t.Optional(
      t.Boolean({
        description:
          'Sets if the IAM Role Policy is editable or not (default: true). This setting cannot be changed after creation',
      }),
    ),
    labels: t.Optional(LabelsSchema),
    policy: t.Optional(IamPolicySchema),
    'assume-role-policy': t.Optional(IamAssumeRolePolicySchema),
    'max-session-ttl': t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'Maximum TTL requester is allowed to ask for when assuming a role',
      }),
    ),
  }),
} as const

export type IamRoleModel = {
  [k in keyof typeof IamRoleModel]: UnwrapSchema<(typeof IamRoleModel)[k]>
}
