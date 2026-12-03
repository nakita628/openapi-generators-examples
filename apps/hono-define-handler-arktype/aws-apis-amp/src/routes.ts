import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AlertManagerDefinitionStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED' | 'UPDATE_FAILED'",
).describe('State of an alert manager definition.')

export type AlertManagerDefinitionStatusCode = typeof AlertManagerDefinitionStatusCodeSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AlertManagerDefinitionStatusSchema = type({
  statusCode: type(AlertManagerDefinitionStatusCodeSchema).and(
    type('unknown').describe('Status code of this definition.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason for failure if any.'),
  ),
}).describe('Represents the status of a definition.')

export type AlertManagerDefinitionStatus = typeof AlertManagerDefinitionStatusSchema.infer

export const CreateAlertManagerDefinitionResponseSchema = type({
  status: type(AlertManagerDefinitionStatusSchema).and(
    type('unknown').describe('The status of alert manager definition.'),
  ),
}).describe('Represents the output of a CreateAlertManagerDefinition operation.')

export type CreateAlertManagerDefinitionResponse =
  typeof CreateAlertManagerDefinitionResponseSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const LoggingConfigurationStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED' | 'UPDATE_FAILED'",
).describe('State of a logging configuration.')

export type LoggingConfigurationStatusCode = typeof LoggingConfigurationStatusCodeSchema.infer

export const LoggingConfigurationStatusSchema = type({
  statusCode: type(LoggingConfigurationStatusCodeSchema).and(
    type('unknown').describe('Status code of the logging configuration.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason for failure if any.'),
  ),
}).describe('Represents the status of a logging configuration.')

export type LoggingConfigurationStatus = typeof LoggingConfigurationStatusSchema.infer

export const CreateLoggingConfigurationResponseSchema = type({
  status: type(LoggingConfigurationStatusSchema).and(
    type('unknown').describe('The status of the logging configuration.'),
  ),
}).describe('Represents the output of a CreateLoggingConfiguration operation.')

export type CreateLoggingConfigurationResponse =
  typeof CreateLoggingConfigurationResponseSchema.infer

export const RuleGroupsNamespaceArnSchema = type('string').describe(
  'An ARN identifying a rule groups namespace.',
)

export type RuleGroupsNamespaceArn = typeof RuleGroupsNamespaceArnSchema.infer

export const RuleGroupsNamespaceNameSchema = type('string')
  .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The namespace name that the rule group belong to.')

export type RuleGroupsNamespaceName = typeof RuleGroupsNamespaceNameSchema.infer

export const RuleGroupsNamespaceStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED' | 'UPDATE_FAILED'",
).describe('State of a namespace.')

export type RuleGroupsNamespaceStatusCode = typeof RuleGroupsNamespaceStatusCodeSchema.infer

export const RuleGroupsNamespaceStatusSchema = type({
  statusCode: type(RuleGroupsNamespaceStatusCodeSchema).and(
    type('unknown').describe('Status code of this namespace.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason for failure if any.'),
  ),
}).describe('Represents the status of a namespace.')

export type RuleGroupsNamespaceStatus = typeof RuleGroupsNamespaceStatusSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).describe(
  'The list of tags assigned to the resource.',
)

export type TagMap = typeof TagMapSchema.infer

export const CreateRuleGroupsNamespaceResponseSchema = type({
  arn: type(RuleGroupsNamespaceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this rule groups namespace.'),
  ),
  name: type(RuleGroupsNamespaceNameSchema).and(
    type('unknown').describe('The rule groups namespace name.'),
  ),
  status: type(RuleGroupsNamespaceStatusSchema).and(
    type('unknown').describe('The status of rule groups namespace.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of this rule groups namespace.'),
  ),
}).describe('Represents the output of a CreateRuleGroupsNamespace operation.')

export type CreateRuleGroupsNamespaceResponse = typeof CreateRuleGroupsNamespaceResponseSchema.infer

export const WorkspaceArnSchema = type('string').describe('An ARN identifying a Workspace.')

export type WorkspaceArn = typeof WorkspaceArnSchema.infer

export const WorkspaceStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED'",
).describe('State of a workspace.')

export type WorkspaceStatusCode = typeof WorkspaceStatusCodeSchema.infer

export const WorkspaceStatusSchema = type({
  statusCode: type(WorkspaceStatusCodeSchema).and(
    type('unknown').describe('Status code of this workspace.'),
  ),
}).describe('Represents the status of a workspace.')

export type WorkspaceStatus = typeof WorkspaceStatusSchema.infer

export const WorkspaceIdSchema = type('string')
  .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('A workspace ID.')

export type WorkspaceId = typeof WorkspaceIdSchema.infer

export const CreateWorkspaceResponseSchema = type({
  arn: type(WorkspaceArnSchema).and(
    type('unknown').describe('The ARN of the workspace that was just created.'),
  ),
  status: type(WorkspaceStatusSchema).and(
    type('unknown').describe(
      'The status of the workspace that was just created (usually CREATING).',
    ),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of this workspace.')),
  workspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('The generated ID of the workspace that was just created.'),
  ),
}).describe('Represents the output of a CreateWorkspace operation.')

export type CreateWorkspaceResponse = typeof CreateWorkspaceResponseSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AlertManagerDefinitionDataSchema = type('string').describe(
  'The alert manager definition data.',
)

export type AlertManagerDefinitionData = typeof AlertManagerDefinitionDataSchema.infer

export const AlertManagerDefinitionDescriptionSchema = type({
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the alert manager definition was created.'),
  ),
  data: type(AlertManagerDefinitionDataSchema).and(
    type('unknown').describe('The alert manager definition.'),
  ),
  modifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the alert manager definition was modified.'),
  ),
  status: type(AlertManagerDefinitionStatusSchema).and(
    type('unknown').describe('The status of alert manager definition.'),
  ),
}).describe('Represents the properties of an alert manager definition.')

export type AlertManagerDefinitionDescription = typeof AlertManagerDefinitionDescriptionSchema.infer

export const DescribeAlertManagerDefinitionResponseSchema = type({
  alertManagerDefinition: type(AlertManagerDefinitionDescriptionSchema).and(
    type('unknown').describe(
      "The properties of the selected workspace's alert manager definition.",
    ),
  ),
}).describe('Represents the output of a DescribeAlertManagerDefinition operation.')

export type DescribeAlertManagerDefinitionResponse =
  typeof DescribeAlertManagerDefinitionResponseSchema.infer

export const LogGroupArnSchema = type('string').and(
  /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
)

export type LogGroupArn = typeof LogGroupArnSchema.infer

export const LoggingConfigurationMetadataSchema = type({
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the logging configuration was created.'),
  ),
  logGroupArn: type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The ARN of the CW log group to which the vended log data will be published.',
    ),
  ),
  modifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the logging configuration was modified.'),
  ),
  status: type(LoggingConfigurationStatusSchema).and(
    type('unknown').describe('The status of the logging configuration.'),
  ),
  workspace: type(WorkspaceIdSchema).and(
    type('unknown').describe('The workspace where the logging configuration exists.'),
  ),
}).describe('Represents the properties of a logging configuration metadata.')

export type LoggingConfigurationMetadata = typeof LoggingConfigurationMetadataSchema.infer

export const DescribeLoggingConfigurationResponseSchema = type({
  loggingConfiguration: type(LoggingConfigurationMetadataSchema).and(
    type('unknown').describe(
      'Metadata object containing information about the logging configuration of a workspace.',
    ),
  ),
}).describe('Represents the output of a DescribeLoggingConfiguration operation.')

export type DescribeLoggingConfigurationResponse =
  typeof DescribeLoggingConfigurationResponseSchema.infer

export const RuleGroupsNamespaceDataSchema = type('string').describe(
  'The rule groups namespace data.',
)

export type RuleGroupsNamespaceData = typeof RuleGroupsNamespaceDataSchema.infer

export const RuleGroupsNamespaceDescriptionSchema = type({
  arn: type(RuleGroupsNamespaceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this rule groups namespace.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the rule groups namespace was created.'),
  ),
  data: type(RuleGroupsNamespaceDataSchema).and(
    type('unknown').describe('The rule groups namespace data.'),
  ),
  modifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the rule groups namespace was modified.'),
  ),
  name: type(RuleGroupsNamespaceNameSchema).and(
    type('unknown').describe('The rule groups namespace name.'),
  ),
  status: type(RuleGroupsNamespaceStatusSchema).and(
    type('unknown').describe('The status of rule groups namespace.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of this rule groups namespace.'),
  ),
}).describe('Represents a description of the rule groups namespace.')

export type RuleGroupsNamespaceDescription = typeof RuleGroupsNamespaceDescriptionSchema.infer

export const DescribeRuleGroupsNamespaceResponseSchema = type({
  ruleGroupsNamespace: type(RuleGroupsNamespaceDescriptionSchema).and(
    type('unknown').describe('The selected rule groups namespace.'),
  ),
}).describe('Represents the output of a DescribeRuleGroupsNamespace operation.')

export type DescribeRuleGroupsNamespaceResponse =
  typeof DescribeRuleGroupsNamespaceResponseSchema.infer

export const WorkspaceAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe('A user-assigned workspace alias.')

export type WorkspaceAlias = typeof WorkspaceAliasSchema.infer

export const UriSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Uri = typeof UriSchema.infer

export const WorkspaceDescriptionSchema = type({
  'alias?': type(WorkspaceAliasSchema).and(type('unknown').describe('Alias of this workspace.')),
  arn: type(WorkspaceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this workspace.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the workspace was created.'),
  ),
  'prometheusEndpoint?': type(UriSchema).and(type('unknown').describe('Prometheus endpoint URI.')),
  status: type(WorkspaceStatusSchema).and(
    type('unknown').describe('The status of this workspace.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of this workspace.')),
  workspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('Unique string identifying this workspace.'),
  ),
}).describe('Represents the properties of a workspace.')

export type WorkspaceDescription = typeof WorkspaceDescriptionSchema.infer

export const DescribeWorkspaceResponseSchema = type({
  workspace: type(WorkspaceDescriptionSchema).and(
    type('unknown').describe('The properties of the selected workspace.'),
  ),
}).describe('Represents the output of a DescribeWorkspace operation.')

export type DescribeWorkspaceResponse = typeof DescribeWorkspaceResponseSchema.infer

export const PaginationTokenSchema = type('string').describe(
  'A token used to access the next page in a paginated result set.',
)

export type PaginationToken = typeof PaginationTokenSchema.infer

export const RuleGroupsNamespaceSummarySchema = type({
  arn: type(RuleGroupsNamespaceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this rule groups namespace.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the rule groups namespace was created.'),
  ),
  modifiedAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the rule groups namespace was modified.'),
  ),
  name: type(RuleGroupsNamespaceNameSchema).and(
    type('unknown').describe('The rule groups namespace name.'),
  ),
  status: type(RuleGroupsNamespaceStatusSchema).and(
    type('unknown').describe('The status of rule groups namespace.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of this rule groups namespace.'),
  ),
}).describe('Represents a summary of the rule groups namespace.')

export type RuleGroupsNamespaceSummary = typeof RuleGroupsNamespaceSummarySchema.infer

export const RuleGroupsNamespaceSummaryListSchema = type(RuleGroupsNamespaceSummarySchema)
  .array()
  .describe('A list of rule groups namespace summary.')

export type RuleGroupsNamespaceSummaryList = typeof RuleGroupsNamespaceSummaryListSchema.infer

export const ListRuleGroupsNamespacesResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Pagination token to use when requesting the next page in this list.'),
  ),
  ruleGroupsNamespaces: type(RuleGroupsNamespaceSummaryListSchema).and(
    type('unknown').describe('The list of the selected rule groups namespaces.'),
  ),
}).describe('Represents the output of a ListRuleGroupsNamespaces operation.')

export type ListRuleGroupsNamespacesResponse = typeof ListRuleGroupsNamespacesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({ 'tags?': TagMapSchema })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const WorkspaceSummarySchema = type({
  'alias?': type(WorkspaceAliasSchema).and(type('unknown').describe('Alias of this workspace.')),
  arn: type(WorkspaceArnSchema).and(
    type('unknown').describe('The AmazonResourceName of this workspace.'),
  ),
  createdAt: type(TimestampSchema).and(
    type('unknown').describe('The time when the workspace was created.'),
  ),
  status: type(WorkspaceStatusSchema).and(
    type('unknown').describe('The status of this workspace.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of this workspace.')),
  workspaceId: type(WorkspaceIdSchema).and(
    type('unknown').describe('Unique string identifying this workspace.'),
  ),
}).describe('Represents a summary of the properties of a workspace.')

export type WorkspaceSummary = typeof WorkspaceSummarySchema.infer

export const WorkspaceSummaryListSchema = type(WorkspaceSummarySchema)
  .array()
  .describe('A list of workspace summaries.')

export type WorkspaceSummaryList = typeof WorkspaceSummaryListSchema.infer

export const ListWorkspacesResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Pagination token to use when requesting the next page in this list.'),
  ),
  workspaces: type(WorkspaceSummaryListSchema).and(
    type('unknown').describe(
      'The list of existing workspaces, including those undergoing creation or deletion.',
    ),
  ),
}).describe('Represents the output of a ListWorkspaces operation.')

export type ListWorkspacesResponse = typeof ListWorkspacesResponseSchema.infer

export const PutAlertManagerDefinitionResponseSchema = type({
  status: type(AlertManagerDefinitionStatusSchema).and(
    type('unknown').describe('The status of alert manager definition.'),
  ),
}).describe('Represents the output of a PutAlertManagerDefinition operation.')

export type PutAlertManagerDefinitionResponse = typeof PutAlertManagerDefinitionResponseSchema.infer

export const PutRuleGroupsNamespaceResponseSchema = type({
  arn: type(RuleGroupsNamespaceArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this rule groups namespace.'),
  ),
  name: type(RuleGroupsNamespaceNameSchema).and(
    type('unknown').describe('The rule groups namespace name.'),
  ),
  status: type(RuleGroupsNamespaceStatusSchema).and(
    type('unknown').describe('The status of rule groups namespace.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags of this rule groups namespace.'),
  ),
}).describe('Represents the output of a PutRuleGroupsNamespace operation.')

export type PutRuleGroupsNamespaceResponse = typeof PutRuleGroupsNamespaceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateLoggingConfigurationResponseSchema = type({
  status: type(LoggingConfigurationStatusSchema).and(
    type('unknown').describe('The status of the logging configuration.'),
  ),
}).describe('Represents the output of an UpdateLoggingConfiguration operation.')

export type UpdateLoggingConfigurationResponse =
  typeof UpdateLoggingConfigurationResponseSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/[!-~]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('An identifier used to ensure the idempotency of a write request.')

export type IdempotencyToken = typeof IdempotencyTokenSchema.infer

export const CreateAlertManagerDefinitionRequestSchema = type({
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
  data: type(AlertManagerDefinitionDataSchema).and(
    type('unknown').describe('The alert manager definition data.'),
  ),
}).describe('Represents the input of a CreateAlertManagerDefinition operation.')

export type CreateAlertManagerDefinitionRequest =
  typeof CreateAlertManagerDefinitionRequestSchema.infer

export const CreateLoggingConfigurationRequestSchema = type({
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
  logGroupArn: type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The ARN of the CW log group to which the vended log data will be published.',
    ),
  ),
}).describe('Represents the input of a CreateLoggingConfiguration operation.')

export type CreateLoggingConfigurationRequest = typeof CreateLoggingConfigurationRequestSchema.infer

export const CreateRuleGroupsNamespaceRequestSchema = type({
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
  data: type(RuleGroupsNamespaceDataSchema).and(
    type('unknown').describe('The namespace data that define the rule groups.'),
  ),
  name: type(RuleGroupsNamespaceNameSchema).and(
    type('unknown').describe('The rule groups namespace name.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Optional, user-provided tags for this rule groups namespace.'),
  ),
}).describe('Represents the input of a CreateRuleGroupsNamespace operation.')

export type CreateRuleGroupsNamespaceRequest = typeof CreateRuleGroupsNamespaceRequestSchema.infer

export const CreateWorkspaceRequestSchema = type({
  'alias?': type(WorkspaceAliasSchema).and(
    type('unknown').describe(
      'An optional user-assigned alias for this workspace. This alias is for user reference and does not need to be unique.',
    ),
  ),
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('Optional, user-provided tags for this workspace.'),
  ),
}).describe('Represents the input of a CreateWorkspace operation.')

export type CreateWorkspaceRequest = typeof CreateWorkspaceRequestSchema.infer

export const DeleteAlertManagerDefinitionRequestSchema = type({}).describe(
  'Represents the input of a DeleteAlertManagerDefinition operation.',
)

export type DeleteAlertManagerDefinitionRequest =
  typeof DeleteAlertManagerDefinitionRequestSchema.infer

export const DeleteLoggingConfigurationRequestSchema = type({}).describe(
  'Represents the input of a DeleteLoggingConfiguration operation.',
)

export type DeleteLoggingConfigurationRequest = typeof DeleteLoggingConfigurationRequestSchema.infer

export const DeleteRuleGroupsNamespaceRequestSchema = type({}).describe(
  'Represents the input of a DeleteRuleGroupsNamespace operation.',
)

export type DeleteRuleGroupsNamespaceRequest = typeof DeleteRuleGroupsNamespaceRequestSchema.infer

export const DeleteWorkspaceRequestSchema = type({}).describe(
  'Represents the input of a DeleteWorkspace operation.',
)

export type DeleteWorkspaceRequest = typeof DeleteWorkspaceRequestSchema.infer

export const DescribeAlertManagerDefinitionRequestSchema = type({}).describe(
  'Represents the input of a DescribeAlertManagerDefinition operation.',
)

export type DescribeAlertManagerDefinitionRequest =
  typeof DescribeAlertManagerDefinitionRequestSchema.infer

export const DescribeLoggingConfigurationRequestSchema = type({}).describe(
  'Represents the input of a DescribeLoggingConfiguration operation.',
)

export type DescribeLoggingConfigurationRequest =
  typeof DescribeLoggingConfigurationRequestSchema.infer

export const DescribeRuleGroupsNamespaceRequestSchema = type({}).describe(
  'Represents the input of a DescribeRuleGroupsNamespace operation.',
)

export type DescribeRuleGroupsNamespaceRequest =
  typeof DescribeRuleGroupsNamespaceRequestSchema.infer

export const DescribeWorkspaceRequestSchema = type({}).describe(
  'Represents the input of a DescribeWorkspace operation.',
)

export type DescribeWorkspaceRequest = typeof DescribeWorkspaceRequestSchema.infer

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type ListRuleGroupsNamespacesRequestMaxResultsInteger =
  typeof ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema.infer

export const ListRuleGroupsNamespacesRequestSchema = type({}).describe(
  'Represents the input of a ListRuleGroupsNamespaces operation.',
)

export type ListRuleGroupsNamespacesRequest = typeof ListRuleGroupsNamespacesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListWorkspacesRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
)

export type ListWorkspacesRequestMaxResultsInteger =
  typeof ListWorkspacesRequestMaxResultsIntegerSchema.infer

export const ListWorkspacesRequestSchema = type({}).describe(
  'Represents the input of a ListWorkspaces operation.',
)

export type ListWorkspacesRequest = typeof ListWorkspacesRequestSchema.infer

export const PutAlertManagerDefinitionRequestSchema = type({
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
  data: type(AlertManagerDefinitionDataSchema).and(
    type('unknown').describe('The alert manager definition data.'),
  ),
}).describe('Represents the input of a PutAlertManagerDefinition operation.')

export type PutAlertManagerDefinitionRequest = typeof PutAlertManagerDefinitionRequestSchema.infer

export const PutRuleGroupsNamespaceRequestSchema = type({
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
  data: type(RuleGroupsNamespaceDataSchema).and(
    type('unknown').describe('The namespace data that define the rule groups.'),
  ),
}).describe('Represents the input of a PutRuleGroupsNamespace operation.')

export type PutRuleGroupsNamespaceRequest = typeof PutRuleGroupsNamespaceRequestSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({ tags: TagMapSchema })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateLoggingConfigurationRequestSchema = type({
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
  logGroupArn: type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The ARN of the CW log group to which the vended log data will be published.',
    ),
  ),
}).describe('Represents the input of an UpdateLoggingConfiguration operation.')

export type UpdateLoggingConfigurationRequest = typeof UpdateLoggingConfigurationRequestSchema.infer

export const UpdateWorkspaceAliasRequestSchema = type({
  'alias?': type(WorkspaceAliasSchema).and(
    type('unknown').describe('The new alias of the workspace.'),
  ),
  'clientToken?': type(IdempotencyTokenSchema).and(
    type('unknown').describe(
      'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
    ),
  ),
}).describe('Represents the input of an UpdateWorkspaceAlias operation.')

export type UpdateWorkspaceAliasRequest = typeof UpdateWorkspaceAliasRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeAlertManagerDefinitionResponseSchema['~standard'] },
})

export const putWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
      data: type('string').describe('The alert manager definition data.'),
    })['~standard'],
  },
  response: { '~standard': PutAlertManagerDefinitionResponseSchema['~standard'] },
})

export const postWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
      data: type('string').describe('The alert manager definition data.'),
    })['~standard'],
  },
  response: { '~standard': CreateAlertManagerDefinitionResponseSchema['~standard'] },
})

export const deleteWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeLoggingConfigurationResponseSchema['~standard'] },
})

export const putWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
      logGroupArn: type('string')
        .and(
          /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
        )
        .describe('The ARN of the CW log group to which the vended log data will be published.'),
    })['~standard'],
  },
  response: { '~standard': UpdateLoggingConfigurationResponseSchema['~standard'] },
})

export const postWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
      logGroupArn: type('string')
        .and(
          /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
        )
        .describe('The ARN of the CW log group to which the vended log data will be published.'),
    })['~standard'],
  },
  response: { '~standard': CreateLoggingConfigurationResponseSchema['~standard'] },
})

export const deleteWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceIdRulegroupsnamespacesHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'name?': type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The namespace name that the rule group belong to.'),
      'nextToken?': type('string').describe(
        'A token used to access the next page in a paginated result set.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListRuleGroupsNamespacesResponseSchema['~standard'] },
})

export const postWorkspacesWorkspaceIdRulegroupsnamespacesHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
      data: type('string').describe('The rule groups namespace data.'),
      name: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The namespace name that the rule group belong to.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The list of tags assigned to the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateRuleGroupsNamespaceResponseSchema['~standard'] },
})

export const getWorkspacesHandler = defineHandler({
  query: {
    '~standard': type({
      'alias?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('A user-assigned workspace alias.'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string').describe(
        'A token used to access the next page in a paginated result set.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWorkspacesResponseSchema['~standard'] },
})

export const postWorkspacesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'alias?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('A user-assigned workspace alias.'),
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The list of tags assigned to the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateWorkspaceResponseSchema['~standard'] },
})

export const getWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The namespace name that the rule group belong to.'),
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeRuleGroupsNamespaceResponseSchema['~standard'] },
})

export const putWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The namespace name that the rule group belong to.'),
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
      data: type('string').describe('The rule groups namespace data.'),
    })['~standard'],
  },
  response: { '~standard': PutRuleGroupsNamespaceResponseSchema['~standard'] },
})

export const deleteWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: {
    '~standard': type({
      name: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The namespace name that the rule group belong to.'),
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeWorkspaceResponseSchema['~standard'] },
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postWorkspacesWorkspaceIdAliasHandler = defineHandler({
  param: {
    '~standard': type({
      workspaceId: type('string')
        .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A workspace ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'alias?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('A user-assigned workspace alias.'),
      'clientToken?': type('string')
        .and(/[!-~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('An identifier used to ensure the idempotency of a write request.'),
    })['~standard'],
  },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'The list of tags assigned to the resource.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
