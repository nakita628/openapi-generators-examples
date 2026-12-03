import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const WorkspacesModel = {
  DescribeAlertManagerDefinitionParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DescribeAlertManagerDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAlertManagerDefinitionParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  PutAlertManagerDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutAlertManagerDefinitionBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
    data: t.String({ description: 'The alert manager definition data.' }),
  }),
  CreateAlertManagerDefinitionParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  CreateAlertManagerDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAlertManagerDefinitionBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
    data: t.String({ description: 'The alert manager definition data.' }),
  }),
  DeleteAlertManagerDefinitionParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DeleteAlertManagerDefinitionQuery: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
  }),
  DeleteAlertManagerDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeLoggingConfigurationParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DescribeLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLoggingConfigurationParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  UpdateLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLoggingConfigurationBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
    logGroupArn: t.String({
      pattern:
        '^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\\d{12}:log-group:[A-Za-z0-9\\.\\-\\_\\#/]{1,512}\\:\\*$',
      description: 'The ARN of the CW log group to which the vended log data will be published.',
    }),
  }),
  CreateLoggingConfigurationParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  CreateLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLoggingConfigurationBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
    logGroupArn: t.String({
      pattern:
        '^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\\d{12}:log-group:[A-Za-z0-9\\.\\-\\_\\#/]{1,512}\\:\\*$',
      description: 'The ARN of the CW log group to which the vended log data will be published.',
    }),
  }),
  DeleteLoggingConfigurationParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DeleteLoggingConfigurationQuery: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
  }),
  DeleteLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRuleGroupsNamespacesParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  ListRuleGroupsNamespacesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    name: t.Optional(
      t.String({
        pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
        minLength: 1,
        maxLength: 64,
        description: 'The namespace name that the rule group belong to.',
      }),
    ),
    nextToken: t.Optional(
      t.String({ description: 'A token used to access the next page in a paginated result set.' }),
    ),
  }),
  ListRuleGroupsNamespacesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRuleGroupsNamespaceParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  CreateRuleGroupsNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRuleGroupsNamespaceBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
    data: t.String({ description: 'The rule groups namespace data.' }),
    name: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'The namespace name that the rule group belong to.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The list of tags assigned to the resource.',
      }),
    ),
  }),
  ListWorkspacesQuery: t.Object({
    alias: t.Optional(
      t.String({ minLength: 1, maxLength: 100, description: 'A user-assigned workspace alias.' }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(
      t.String({ description: 'A token used to access the next page in a paginated result set.' }),
    ),
  }),
  ListWorkspacesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorkspaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorkspaceBody: t.Object({
    alias: t.Optional(
      t.String({ minLength: 1, maxLength: 100, description: 'A user-assigned workspace alias.' }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The list of tags assigned to the resource.',
      }),
    ),
  }),
  DescribeRuleGroupsNamespaceParams: t.Object({
    name: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'The namespace name that the rule group belong to.',
    }),
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DescribeRuleGroupsNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRuleGroupsNamespaceParams: t.Object({
    name: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'The namespace name that the rule group belong to.',
    }),
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  PutRuleGroupsNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutRuleGroupsNamespaceBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
    data: t.String({ description: 'The rule groups namespace data.' }),
  }),
  DeleteRuleGroupsNamespaceParams: t.Object({
    name: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'The namespace name that the rule group belong to.',
    }),
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DeleteRuleGroupsNamespaceQuery: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
  }),
  DeleteRuleGroupsNamespaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeWorkspaceParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DescribeWorkspaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteWorkspaceParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  DeleteWorkspaceQuery: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
  }),
  DeleteWorkspaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWorkspaceAliasParams: t.Object({
    workspaceId: t.String({
      pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
      minLength: 1,
      maxLength: 64,
      description: 'A workspace ID.',
    }),
  }),
  UpdateWorkspaceAliasHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWorkspaceAliasBody: t.Object({
    alias: t.Optional(
      t.String({ minLength: 1, maxLength: 100, description: 'A user-assigned workspace alias.' }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '[!-~]+',
        minLength: 1,
        maxLength: 64,
        description: 'An identifier used to ensure the idempotency of a write request.',
      }),
    ),
  }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
