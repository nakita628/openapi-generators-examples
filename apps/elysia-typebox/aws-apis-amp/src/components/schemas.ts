import { t } from 'elysia'

export const AlertManagerDefinitionStatusCodeSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'],
  { description: 'State of an alert manager definition.', default: undefined },
)

export const StringSchema = t.String()

export const AlertManagerDefinitionStatusSchema = t.Object(
  {
    statusCode: t.Intersect([AlertManagerDefinitionStatusCodeSchema, t.Unknown()]),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the status of a definition.' },
)

export const CreateAlertManagerDefinitionResponseSchema = t.Object(
  { status: t.Intersect([AlertManagerDefinitionStatusSchema, t.Unknown()]) },
  { description: 'Represents the output of a CreateAlertManagerDefinition operation.' },
)

export const ThrottlingExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const LoggingConfigurationStatusCodeSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'],
  { description: 'State of a logging configuration.', default: undefined },
)

export const LoggingConfigurationStatusSchema = t.Object(
  {
    statusCode: t.Intersect([LoggingConfigurationStatusCodeSchema, t.Unknown()]),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the status of a logging configuration.' },
)

export const CreateLoggingConfigurationResponseSchema = t.Object(
  { status: t.Intersect([LoggingConfigurationStatusSchema, t.Unknown()]) },
  { description: 'Represents the output of a CreateLoggingConfiguration operation.' },
)

export const RuleGroupsNamespaceArnSchema = t.String({
  description: 'An ARN identifying a rule groups namespace.',
})

export const RuleGroupsNamespaceNameSchema = t.String({
  pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
  minLength: 1,
  maxLength: 64,
  description: 'The namespace name that the rule group belong to.',
})

export const RuleGroupsNamespaceStatusCodeSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'],
  { description: 'State of a namespace.', default: undefined },
)

export const RuleGroupsNamespaceStatusSchema = t.Object(
  {
    statusCode: t.Intersect([RuleGroupsNamespaceStatusCodeSchema, t.Unknown()]),
    statusReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Represents the status of a namespace.' },
)

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
  description: 'The list of tags assigned to the resource.',
})

export const CreateRuleGroupsNamespaceResponseSchema = t.Object(
  {
    arn: t.Intersect([RuleGroupsNamespaceArnSchema, t.Unknown()]),
    name: t.Intersect([RuleGroupsNamespaceNameSchema, t.Unknown()]),
    status: t.Intersect([RuleGroupsNamespaceStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a CreateRuleGroupsNamespace operation.' },
)

export const WorkspaceArnSchema = t.String({ description: 'An ARN identifying a Workspace.' })

export const WorkspaceStatusCodeSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED'],
  { description: 'State of a workspace.', default: undefined },
)

export const WorkspaceStatusSchema = t.Object(
  { statusCode: t.Intersect([WorkspaceStatusCodeSchema, t.Unknown()]) },
  { description: 'Represents the status of a workspace.' },
)

export const WorkspaceIdSchema = t.String({
  pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
  minLength: 1,
  maxLength: 64,
  description: 'A workspace ID.',
})

export const CreateWorkspaceResponseSchema = t.Object(
  {
    arn: t.Intersect([WorkspaceArnSchema, t.Unknown()]),
    status: t.Intersect([WorkspaceStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    workspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
  },
  { description: 'Represents the output of a CreateWorkspace operation.' },
)

export const TimestampSchema = t.Date()

export const AlertManagerDefinitionDataSchema = t.String({
  description: 'The alert manager definition data.',
})

export const AlertManagerDefinitionDescriptionSchema = t.Object(
  {
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    data: t.Intersect([AlertManagerDefinitionDataSchema, t.Unknown()]),
    modifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([AlertManagerDefinitionStatusSchema, t.Unknown()]),
  },
  { description: 'Represents the properties of an alert manager definition.' },
)

export const DescribeAlertManagerDefinitionResponseSchema = t.Object(
  { alertManagerDefinition: t.Intersect([AlertManagerDefinitionDescriptionSchema, t.Unknown()]) },
  { description: 'Represents the output of a DescribeAlertManagerDefinition operation.' },
)

export const LogGroupArnSchema = t.String({
  pattern:
    '^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\\d{12}:log-group:[A-Za-z0-9\\.\\-\\_\\#/]{1,512}\\:\\*$',
})

export const LoggingConfigurationMetadataSchema = t.Object(
  {
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    logGroupArn: t.Intersect([LogGroupArnSchema, t.Unknown()]),
    modifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([LoggingConfigurationStatusSchema, t.Unknown()]),
    workspace: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
  },
  { description: 'Represents the properties of a logging configuration metadata.' },
)

export const DescribeLoggingConfigurationResponseSchema = t.Object(
  { loggingConfiguration: t.Intersect([LoggingConfigurationMetadataSchema, t.Unknown()]) },
  { description: 'Represents the output of a DescribeLoggingConfiguration operation.' },
)

export const RuleGroupsNamespaceDataSchema = t.String({
  description: 'The rule groups namespace data.',
})

export const RuleGroupsNamespaceDescriptionSchema = t.Object(
  {
    arn: t.Intersect([RuleGroupsNamespaceArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    data: t.Intersect([RuleGroupsNamespaceDataSchema, t.Unknown()]),
    modifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([RuleGroupsNamespaceNameSchema, t.Unknown()]),
    status: t.Intersect([RuleGroupsNamespaceStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Represents a description of the rule groups namespace.' },
)

export const DescribeRuleGroupsNamespaceResponseSchema = t.Object(
  { ruleGroupsNamespace: t.Intersect([RuleGroupsNamespaceDescriptionSchema, t.Unknown()]) },
  { description: 'Represents the output of a DescribeRuleGroupsNamespace operation.' },
)

export const WorkspaceAliasSchema = t.String({
  minLength: 1,
  maxLength: 100,
  description: 'A user-assigned workspace alias.',
})

export const UriSchema = t.String({ minLength: 1, maxLength: 1024 })

export const WorkspaceDescriptionSchema = t.Object(
  {
    alias: t.Optional(t.Intersect([WorkspaceAliasSchema, t.Unknown()])),
    arn: t.Intersect([WorkspaceArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    prometheusEndpoint: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    status: t.Intersect([WorkspaceStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    workspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
  },
  { description: 'Represents the properties of a workspace.' },
)

export const DescribeWorkspaceResponseSchema = t.Object(
  { workspace: t.Intersect([WorkspaceDescriptionSchema, t.Unknown()]) },
  { description: 'Represents the output of a DescribeWorkspace operation.' },
)

export const PaginationTokenSchema = t.String({
  description: 'A token used to access the next page in a paginated result set.',
})

export const RuleGroupsNamespaceSummarySchema = t.Object(
  {
    arn: t.Intersect([RuleGroupsNamespaceArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    modifiedAt: t.Intersect([TimestampSchema, t.Unknown()]),
    name: t.Intersect([RuleGroupsNamespaceNameSchema, t.Unknown()]),
    status: t.Intersect([RuleGroupsNamespaceStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Represents a summary of the rule groups namespace.' },
)

export const RuleGroupsNamespaceSummaryListSchema = t.Array(RuleGroupsNamespaceSummarySchema, {
  description: 'A list of rule groups namespace summary.',
})

export const ListRuleGroupsNamespacesResponseSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    ruleGroupsNamespaces: t.Intersect([RuleGroupsNamespaceSummaryListSchema, t.Unknown()]),
  },
  { description: 'Represents the output of a ListRuleGroupsNamespaces operation.' },
)

export const ListTagsForResourceResponseSchema = t.Object({ tags: t.Optional(TagMapSchema) })

export const WorkspaceSummarySchema = t.Object(
  {
    alias: t.Optional(t.Intersect([WorkspaceAliasSchema, t.Unknown()])),
    arn: t.Intersect([WorkspaceArnSchema, t.Unknown()]),
    createdAt: t.Intersect([TimestampSchema, t.Unknown()]),
    status: t.Intersect([WorkspaceStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    workspaceId: t.Intersect([WorkspaceIdSchema, t.Unknown()]),
  },
  { description: 'Represents a summary of the properties of a workspace.' },
)

export const WorkspaceSummaryListSchema = t.Array(WorkspaceSummarySchema, {
  description: 'A list of workspace summaries.',
})

export const ListWorkspacesResponseSchema = t.Object(
  {
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    workspaces: t.Intersect([WorkspaceSummaryListSchema, t.Unknown()]),
  },
  { description: 'Represents the output of a ListWorkspaces operation.' },
)

export const PutAlertManagerDefinitionResponseSchema = t.Object(
  { status: t.Intersect([AlertManagerDefinitionStatusSchema, t.Unknown()]) },
  { description: 'Represents the output of a PutAlertManagerDefinition operation.' },
)

export const PutRuleGroupsNamespaceResponseSchema = t.Object(
  {
    arn: t.Intersect([RuleGroupsNamespaceArnSchema, t.Unknown()]),
    name: t.Intersect([RuleGroupsNamespaceNameSchema, t.Unknown()]),
    status: t.Intersect([RuleGroupsNamespaceStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Represents the output of a PutRuleGroupsNamespace operation.' },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateLoggingConfigurationResponseSchema = t.Object(
  { status: t.Intersect([LoggingConfigurationStatusSchema, t.Unknown()]) },
  { description: 'Represents the output of an UpdateLoggingConfiguration operation.' },
)

export const IdempotencyTokenSchema = t.String({
  pattern: '[!-~]+',
  minLength: 1,
  maxLength: 64,
  description: 'An identifier used to ensure the idempotency of a write request.',
})

export const CreateAlertManagerDefinitionRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    data: t.Intersect([AlertManagerDefinitionDataSchema, t.Unknown()]),
  },
  {
    title: 'CreateAlertManagerDefinitionRequest',
    description: 'Represents the input of a CreateAlertManagerDefinition operation.',
  },
)

export const CreateLoggingConfigurationRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    logGroupArn: t.Intersect([LogGroupArnSchema, t.Unknown()]),
  },
  {
    title: 'CreateLoggingConfigurationRequest',
    description: 'Represents the input of a CreateLoggingConfiguration operation.',
  },
)

export const CreateRuleGroupsNamespaceRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    data: t.Intersect([RuleGroupsNamespaceDataSchema, t.Unknown()]),
    name: t.Intersect([RuleGroupsNamespaceNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateRuleGroupsNamespaceRequest',
    description: 'Represents the input of a CreateRuleGroupsNamespace operation.',
  },
)

export const CreateWorkspaceRequestSchema = t.Object(
  {
    alias: t.Optional(t.Intersect([WorkspaceAliasSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  {
    title: 'CreateWorkspaceRequest',
    description: 'Represents the input of a CreateWorkspace operation.',
  },
)

export const DeleteAlertManagerDefinitionRequestSchema = t.Object(
  {},
  {
    title: 'DeleteAlertManagerDefinitionRequest',
    description: 'Represents the input of a DeleteAlertManagerDefinition operation.',
  },
)

export const DeleteLoggingConfigurationRequestSchema = t.Object(
  {},
  {
    title: 'DeleteLoggingConfigurationRequest',
    description: 'Represents the input of a DeleteLoggingConfiguration operation.',
  },
)

export const DeleteRuleGroupsNamespaceRequestSchema = t.Object(
  {},
  {
    title: 'DeleteRuleGroupsNamespaceRequest',
    description: 'Represents the input of a DeleteRuleGroupsNamespace operation.',
  },
)

export const DeleteWorkspaceRequestSchema = t.Object(
  {},
  {
    title: 'DeleteWorkspaceRequest',
    description: 'Represents the input of a DeleteWorkspace operation.',
  },
)

export const DescribeAlertManagerDefinitionRequestSchema = t.Object(
  {},
  {
    title: 'DescribeAlertManagerDefinitionRequest',
    description: 'Represents the input of a DescribeAlertManagerDefinition operation.',
  },
)

export const DescribeLoggingConfigurationRequestSchema = t.Object(
  {},
  {
    title: 'DescribeLoggingConfigurationRequest',
    description: 'Represents the input of a DescribeLoggingConfiguration operation.',
  },
)

export const DescribeRuleGroupsNamespaceRequestSchema = t.Object(
  {},
  {
    title: 'DescribeRuleGroupsNamespaceRequest',
    description: 'Represents the input of a DescribeRuleGroupsNamespace operation.',
  },
)

export const DescribeWorkspaceRequestSchema = t.Object(
  {},
  {
    title: 'DescribeWorkspaceRequest',
    description: 'Represents the input of a DescribeWorkspace operation.',
  },
)

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
})

export const ListRuleGroupsNamespacesRequestSchema = t.Object(
  {},
  {
    title: 'ListRuleGroupsNamespacesRequest',
    description: 'Represents the input of a ListRuleGroupsNamespaces operation.',
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListWorkspacesRequestMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListWorkspacesRequestSchema = t.Object(
  {},
  {
    title: 'ListWorkspacesRequest',
    description: 'Represents the input of a ListWorkspaces operation.',
  },
)

export const PutAlertManagerDefinitionRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    data: t.Intersect([AlertManagerDefinitionDataSchema, t.Unknown()]),
  },
  {
    title: 'PutAlertManagerDefinitionRequest',
    description: 'Represents the input of a PutAlertManagerDefinition operation.',
  },
)

export const PutRuleGroupsNamespaceRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    data: t.Intersect([RuleGroupsNamespaceDataSchema, t.Unknown()]),
  },
  {
    title: 'PutRuleGroupsNamespaceRequest',
    description: 'Represents the input of a PutRuleGroupsNamespace operation.',
  },
)

export const TagKeysSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { tags: TagMapSchema },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateLoggingConfigurationRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
    logGroupArn: t.Intersect([LogGroupArnSchema, t.Unknown()]),
  },
  {
    title: 'UpdateLoggingConfigurationRequest',
    description: 'Represents the input of an UpdateLoggingConfiguration operation.',
  },
)

export const UpdateWorkspaceAliasRequestSchema = t.Object(
  {
    alias: t.Optional(t.Intersect([WorkspaceAliasSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([IdempotencyTokenSchema, t.Unknown()])),
  },
  {
    title: 'UpdateWorkspaceAliasRequest',
    description: 'Represents the input of an UpdateWorkspaceAlias operation.',
  },
)
