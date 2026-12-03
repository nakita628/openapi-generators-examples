import { t, type UnwrapSchema } from 'elysia'
import {
  AutoDeploymentNullableSchema,
  ManagedExecutionNullableSchema,
  ParameterSchema,
  RetainStacksOnAccountRemovalNullableSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreatestacksetModel = {
  GET_CreateStackSetQuery: t.Object({
    StackSetName: t.String(),
    Description: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    TemplateBody: t.Optional(t.String({ minLength: 1 })),
    TemplateURL: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    StackId: t.Optional(t.String()),
    Parameters: t.Optional(t.Array(ParameterSchema)),
    Capabilities: t.Optional(
      t.Array(
        t.UnionEnum(['CAPABILITY_IAM', 'CAPABILITY_NAMED_IAM', 'CAPABILITY_AUTO_EXPAND'], {
          default: undefined,
        }),
      ),
    ),
    Tags: t.Optional(t.Array(TagSchema, { maxItems: 50 })),
    AdministrationRoleARN: t.Optional(t.String({ minLength: 20, maxLength: 2048 })),
    ExecutionRoleName: t.Optional(
      t.String({ pattern: '[a-zA-Z_0-9+=,.@-]+', minLength: 1, maxLength: 64 }),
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
    CallAs: t.Optional(t.UnionEnum(['SELF', 'DELEGATED_ADMIN'], { default: undefined })),
    ClientRequestToken: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
    ),
    ManagedExecution: t.Optional(
      t.ObjectString(
        { Active: t.Optional(t.Intersect([ManagedExecutionNullableSchema, t.Unknown()])) },
        {
          description:
            'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        },
      ),
    ),
    Action: t.Literal('CreateStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_CreateStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateStackSetQuery: t.Object({
    Action: t.Literal('CreateStackSet'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_CreateStackSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatestacksetModel = {
  [k in keyof typeof ActionCreatestacksetModel]: UnwrapSchema<(typeof ActionCreatestacksetModel)[k]>
}
