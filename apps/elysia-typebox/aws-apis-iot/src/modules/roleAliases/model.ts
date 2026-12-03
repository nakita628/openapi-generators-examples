import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const RoleAliasesModel = {
  DescribeRoleAliasParams: t.Object({
    roleAlias: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeRoleAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoleAliasParams: t.Object({
    roleAlias: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateRoleAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRoleAliasBody: t.Object({
    roleArn: t.Optional(t.String({ minLength: 20, maxLength: 2048, description: 'The role ARN.' })),
    credentialDurationSeconds: t.Optional(
      t.Integer({
        minimum: 900,
        maximum: 43200,
        description:
          '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
      }),
    ),
  }),
  CreateRoleAliasParams: t.Object({
    roleAlias: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateRoleAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRoleAliasBody: t.Object({
    roleArn: t.String({ minLength: 20, maxLength: 2048, description: 'The role ARN.' }),
    credentialDurationSeconds: t.Optional(
      t.Integer({
        minimum: 900,
        maximum: 43200,
        description:
          '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
      }),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description:
          '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
      }),
    ),
  }),
  DeleteRoleAliasParams: t.Object({
    roleAlias: t.String({ pattern: '[\\w=,@-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteRoleAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRoleAliasesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    isAscendingOrder: t.Optional(t.Boolean()),
  }),
  ListRoleAliasesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type RoleAliasesModel = {
  [k in keyof typeof RoleAliasesModel]: UnwrapSchema<(typeof RoleAliasesModel)[k]>
}
