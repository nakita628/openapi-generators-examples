import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AlertManagerDefinitionStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED' | 'UPDATE_FAILED'",
)
  .describe('State of an alert manager definition.')
  .configure({ ref: 'AlertManagerDefinitionStatusCode' })

export type AlertManagerDefinitionStatusCode = typeof AlertManagerDefinitionStatusCodeSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const AlertManagerDefinitionStatusSchema = type({
  statusCode: type(AlertManagerDefinitionStatusCodeSchema).and(
    type('unknown').describe('Status code of this definition.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason for failure if any.'),
  ),
})
  .describe('Represents the status of a definition.')
  .configure({ ref: 'AlertManagerDefinitionStatus' })

export type AlertManagerDefinitionStatus = typeof AlertManagerDefinitionStatusSchema.infer

export const CreateAlertManagerDefinitionResponseSchema = type({
  status: type(AlertManagerDefinitionStatusSchema).and(
    type('unknown').describe('The status of alert manager definition.'),
  ),
})
  .describe('Represents the output of a CreateAlertManagerDefinition operation.')
  .configure({ ref: 'CreateAlertManagerDefinitionResponse' })

export type CreateAlertManagerDefinitionResponse =
  typeof CreateAlertManagerDefinitionResponseSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const LoggingConfigurationStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED' | 'UPDATE_FAILED'",
)
  .describe('State of a logging configuration.')
  .configure({ ref: 'LoggingConfigurationStatusCode' })

export type LoggingConfigurationStatusCode = typeof LoggingConfigurationStatusCodeSchema.infer

export const LoggingConfigurationStatusSchema = type({
  statusCode: type(LoggingConfigurationStatusCodeSchema).and(
    type('unknown').describe('Status code of the logging configuration.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason for failure if any.'),
  ),
})
  .describe('Represents the status of a logging configuration.')
  .configure({ ref: 'LoggingConfigurationStatus' })

export type LoggingConfigurationStatus = typeof LoggingConfigurationStatusSchema.infer

export const CreateLoggingConfigurationResponseSchema = type({
  status: type(LoggingConfigurationStatusSchema).and(
    type('unknown').describe('The status of the logging configuration.'),
  ),
})
  .describe('Represents the output of a CreateLoggingConfiguration operation.')
  .configure({ ref: 'CreateLoggingConfigurationResponse' })

export type CreateLoggingConfigurationResponse =
  typeof CreateLoggingConfigurationResponseSchema.infer

export const RuleGroupsNamespaceArnSchema = type('string')
  .describe('An ARN identifying a rule groups namespace.')
  .configure({ ref: 'RuleGroupsNamespaceArn' })

export type RuleGroupsNamespaceArn = typeof RuleGroupsNamespaceArnSchema.infer

export const RuleGroupsNamespaceNameSchema = type('string')
  .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The namespace name that the rule group belong to.')
  .configure({ ref: 'RuleGroupsNamespaceName' })

export type RuleGroupsNamespaceName = typeof RuleGroupsNamespaceNameSchema.infer

export const RuleGroupsNamespaceStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED' | 'UPDATE_FAILED'",
)
  .describe('State of a namespace.')
  .configure({ ref: 'RuleGroupsNamespaceStatusCode' })

export type RuleGroupsNamespaceStatusCode = typeof RuleGroupsNamespaceStatusCodeSchema.infer

export const RuleGroupsNamespaceStatusSchema = type({
  statusCode: type(RuleGroupsNamespaceStatusCodeSchema).and(
    type('unknown').describe('Status code of this namespace.'),
  ),
  'statusReason?': type(StringSchema).and(
    type('unknown').describe('The reason for failure if any.'),
  ),
})
  .describe('Represents the status of a namespace.')
  .configure({ ref: 'RuleGroupsNamespaceStatus' })

export type RuleGroupsNamespaceStatus = typeof RuleGroupsNamespaceStatusSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })
  .describe('The list of tags assigned to the resource.')
  .configure({ ref: 'TagMap' })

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
})
  .describe('Represents the output of a CreateRuleGroupsNamespace operation.')
  .configure({ ref: 'CreateRuleGroupsNamespaceResponse' })

export type CreateRuleGroupsNamespaceResponse = typeof CreateRuleGroupsNamespaceResponseSchema.infer

export const WorkspaceArnSchema = type('string')
  .describe('An ARN identifying a Workspace.')
  .configure({ ref: 'WorkspaceArn' })

export type WorkspaceArn = typeof WorkspaceArnSchema.infer

export const WorkspaceStatusCodeSchema = type(
  "'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING' | 'CREATION_FAILED'",
)
  .describe('State of a workspace.')
  .configure({ ref: 'WorkspaceStatusCode' })

export type WorkspaceStatusCode = typeof WorkspaceStatusCodeSchema.infer

export const WorkspaceStatusSchema = type({
  statusCode: type(WorkspaceStatusCodeSchema).and(
    type('unknown').describe('Status code of this workspace.'),
  ),
})
  .describe('Represents the status of a workspace.')
  .configure({ ref: 'WorkspaceStatus' })

export type WorkspaceStatus = typeof WorkspaceStatusSchema.infer

export const WorkspaceIdSchema = type('string')
  .and(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('A workspace ID.')
  .configure({ ref: 'WorkspaceId' })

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
})
  .describe('Represents the output of a CreateWorkspace operation.')
  .configure({ ref: 'CreateWorkspaceResponse' })

export type CreateWorkspaceResponse = typeof CreateWorkspaceResponseSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const AlertManagerDefinitionDataSchema = type('string')
  .describe('The alert manager definition data.')
  .configure({ ref: 'AlertManagerDefinitionData' })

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
})
  .describe('Represents the properties of an alert manager definition.')
  .configure({ ref: 'AlertManagerDefinitionDescription' })

export type AlertManagerDefinitionDescription = typeof AlertManagerDefinitionDescriptionSchema.infer

export const DescribeAlertManagerDefinitionResponseSchema = type({
  alertManagerDefinition: type(AlertManagerDefinitionDescriptionSchema).and(
    type('unknown').describe(
      "The properties of the selected workspace's alert manager definition.",
    ),
  ),
})
  .describe('Represents the output of a DescribeAlertManagerDefinition operation.')
  .configure({ ref: 'DescribeAlertManagerDefinitionResponse' })

export type DescribeAlertManagerDefinitionResponse =
  typeof DescribeAlertManagerDefinitionResponseSchema.infer

export const LogGroupArnSchema = type('string')
  .and(/^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/)
  .configure({ ref: 'LogGroupArn' })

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
})
  .describe('Represents the properties of a logging configuration metadata.')
  .configure({ ref: 'LoggingConfigurationMetadata' })

export type LoggingConfigurationMetadata = typeof LoggingConfigurationMetadataSchema.infer

export const DescribeLoggingConfigurationResponseSchema = type({
  loggingConfiguration: type(LoggingConfigurationMetadataSchema).and(
    type('unknown').describe(
      'Metadata object containing information about the logging configuration of a workspace.',
    ),
  ),
})
  .describe('Represents the output of a DescribeLoggingConfiguration operation.')
  .configure({ ref: 'DescribeLoggingConfigurationResponse' })

export type DescribeLoggingConfigurationResponse =
  typeof DescribeLoggingConfigurationResponseSchema.infer

export const RuleGroupsNamespaceDataSchema = type('string')
  .describe('The rule groups namespace data.')
  .configure({ ref: 'RuleGroupsNamespaceData' })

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
})
  .describe('Represents a description of the rule groups namespace.')
  .configure({ ref: 'RuleGroupsNamespaceDescription' })

export type RuleGroupsNamespaceDescription = typeof RuleGroupsNamespaceDescriptionSchema.infer

export const DescribeRuleGroupsNamespaceResponseSchema = type({
  ruleGroupsNamespace: type(RuleGroupsNamespaceDescriptionSchema).and(
    type('unknown').describe('The selected rule groups namespace.'),
  ),
})
  .describe('Represents the output of a DescribeRuleGroupsNamespace operation.')
  .configure({ ref: 'DescribeRuleGroupsNamespaceResponse' })

export type DescribeRuleGroupsNamespaceResponse =
  typeof DescribeRuleGroupsNamespaceResponseSchema.infer

export const WorkspaceAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe('A user-assigned workspace alias.')
  .configure({ ref: 'WorkspaceAlias' })

export type WorkspaceAlias = typeof WorkspaceAliasSchema.infer

export const UriSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Uri' })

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
})
  .describe('Represents the properties of a workspace.')
  .configure({ ref: 'WorkspaceDescription' })

export type WorkspaceDescription = typeof WorkspaceDescriptionSchema.infer

export const DescribeWorkspaceResponseSchema = type({
  workspace: type(WorkspaceDescriptionSchema).and(
    type('unknown').describe('The properties of the selected workspace.'),
  ),
})
  .describe('Represents the output of a DescribeWorkspace operation.')
  .configure({ ref: 'DescribeWorkspaceResponse' })

export type DescribeWorkspaceResponse = typeof DescribeWorkspaceResponseSchema.infer

export const PaginationTokenSchema = type('string')
  .describe('A token used to access the next page in a paginated result set.')
  .configure({ ref: 'PaginationToken' })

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
})
  .describe('Represents a summary of the rule groups namespace.')
  .configure({ ref: 'RuleGroupsNamespaceSummary' })

export type RuleGroupsNamespaceSummary = typeof RuleGroupsNamespaceSummarySchema.infer

export const RuleGroupsNamespaceSummaryListSchema = type(RuleGroupsNamespaceSummarySchema)
  .array()
  .describe('A list of rule groups namespace summary.')
  .configure({ ref: 'RuleGroupsNamespaceSummaryList' })

export type RuleGroupsNamespaceSummaryList = typeof RuleGroupsNamespaceSummaryListSchema.infer

export const ListRuleGroupsNamespacesResponseSchema = type({
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Pagination token to use when requesting the next page in this list.'),
  ),
  ruleGroupsNamespaces: type(RuleGroupsNamespaceSummaryListSchema).and(
    type('unknown').describe('The list of the selected rule groups namespaces.'),
  ),
})
  .describe('Represents the output of a ListRuleGroupsNamespaces operation.')
  .configure({ ref: 'ListRuleGroupsNamespacesResponse' })

export type ListRuleGroupsNamespacesResponse = typeof ListRuleGroupsNamespacesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({ 'tags?': TagMapSchema }).configure({
  ref: 'ListTagsForResourceResponse',
})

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
})
  .describe('Represents a summary of the properties of a workspace.')
  .configure({ ref: 'WorkspaceSummary' })

export type WorkspaceSummary = typeof WorkspaceSummarySchema.infer

export const WorkspaceSummaryListSchema = type(WorkspaceSummarySchema)
  .array()
  .describe('A list of workspace summaries.')
  .configure({ ref: 'WorkspaceSummaryList' })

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
})
  .describe('Represents the output of a ListWorkspaces operation.')
  .configure({ ref: 'ListWorkspacesResponse' })

export type ListWorkspacesResponse = typeof ListWorkspacesResponseSchema.infer

export const PutAlertManagerDefinitionResponseSchema = type({
  status: type(AlertManagerDefinitionStatusSchema).and(
    type('unknown').describe('The status of alert manager definition.'),
  ),
})
  .describe('Represents the output of a PutAlertManagerDefinition operation.')
  .configure({ ref: 'PutAlertManagerDefinitionResponse' })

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
})
  .describe('Represents the output of a PutRuleGroupsNamespace operation.')
  .configure({ ref: 'PutRuleGroupsNamespaceResponse' })

export type PutRuleGroupsNamespaceResponse = typeof PutRuleGroupsNamespaceResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdateLoggingConfigurationResponseSchema = type({
  status: type(LoggingConfigurationStatusSchema).and(
    type('unknown').describe('The status of the logging configuration.'),
  ),
})
  .describe('Represents the output of an UpdateLoggingConfiguration operation.')
  .configure({ ref: 'UpdateLoggingConfigurationResponse' })

export type UpdateLoggingConfigurationResponse =
  typeof UpdateLoggingConfigurationResponseSchema.infer

export const IdempotencyTokenSchema = type('string')
  .and(/[!-~]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('An identifier used to ensure the idempotency of a write request.')
  .configure({ ref: 'IdempotencyToken' })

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
})
  .describe('Represents the input of a CreateAlertManagerDefinition operation.')
  .configure({ ref: 'CreateAlertManagerDefinitionRequest' })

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
})
  .describe('Represents the input of a CreateLoggingConfiguration operation.')
  .configure({ ref: 'CreateLoggingConfigurationRequest' })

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
})
  .describe('Represents the input of a CreateRuleGroupsNamespace operation.')
  .configure({ ref: 'CreateRuleGroupsNamespaceRequest' })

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
})
  .describe('Represents the input of a CreateWorkspace operation.')
  .configure({ ref: 'CreateWorkspaceRequest' })

export type CreateWorkspaceRequest = typeof CreateWorkspaceRequestSchema.infer

export const DeleteAlertManagerDefinitionRequestSchema = type({})
  .describe('Represents the input of a DeleteAlertManagerDefinition operation.')
  .configure({ ref: 'DeleteAlertManagerDefinitionRequest' })

export type DeleteAlertManagerDefinitionRequest =
  typeof DeleteAlertManagerDefinitionRequestSchema.infer

export const DeleteLoggingConfigurationRequestSchema = type({})
  .describe('Represents the input of a DeleteLoggingConfiguration operation.')
  .configure({ ref: 'DeleteLoggingConfigurationRequest' })

export type DeleteLoggingConfigurationRequest = typeof DeleteLoggingConfigurationRequestSchema.infer

export const DeleteRuleGroupsNamespaceRequestSchema = type({})
  .describe('Represents the input of a DeleteRuleGroupsNamespace operation.')
  .configure({ ref: 'DeleteRuleGroupsNamespaceRequest' })

export type DeleteRuleGroupsNamespaceRequest = typeof DeleteRuleGroupsNamespaceRequestSchema.infer

export const DeleteWorkspaceRequestSchema = type({})
  .describe('Represents the input of a DeleteWorkspace operation.')
  .configure({ ref: 'DeleteWorkspaceRequest' })

export type DeleteWorkspaceRequest = typeof DeleteWorkspaceRequestSchema.infer

export const DescribeAlertManagerDefinitionRequestSchema = type({})
  .describe('Represents the input of a DescribeAlertManagerDefinition operation.')
  .configure({ ref: 'DescribeAlertManagerDefinitionRequest' })

export type DescribeAlertManagerDefinitionRequest =
  typeof DescribeAlertManagerDefinitionRequestSchema.infer

export const DescribeLoggingConfigurationRequestSchema = type({})
  .describe('Represents the input of a DescribeLoggingConfiguration operation.')
  .configure({ ref: 'DescribeLoggingConfigurationRequest' })

export type DescribeLoggingConfigurationRequest =
  typeof DescribeLoggingConfigurationRequestSchema.infer

export const DescribeRuleGroupsNamespaceRequestSchema = type({})
  .describe('Represents the input of a DescribeRuleGroupsNamespace operation.')
  .configure({ ref: 'DescribeRuleGroupsNamespaceRequest' })

export type DescribeRuleGroupsNamespaceRequest =
  typeof DescribeRuleGroupsNamespaceRequestSchema.infer

export const DescribeWorkspaceRequestSchema = type({})
  .describe('Represents the input of a DescribeWorkspace operation.')
  .configure({ ref: 'DescribeWorkspaceRequest' })

export type DescribeWorkspaceRequest = typeof DescribeWorkspaceRequestSchema.infer

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ListRuleGroupsNamespacesRequestMaxResultsInteger' })

export type ListRuleGroupsNamespacesRequestMaxResultsInteger =
  typeof ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema.infer

export const ListRuleGroupsNamespacesRequestSchema = type({})
  .describe('Represents the input of a ListRuleGroupsNamespaces operation.')
  .configure({ ref: 'ListRuleGroupsNamespacesRequest' })

export type ListRuleGroupsNamespacesRequest = typeof ListRuleGroupsNamespacesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListWorkspacesRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ListWorkspacesRequestMaxResultsInteger' })

export type ListWorkspacesRequestMaxResultsInteger =
  typeof ListWorkspacesRequestMaxResultsIntegerSchema.infer

export const ListWorkspacesRequestSchema = type({})
  .describe('Represents the input of a ListWorkspaces operation.')
  .configure({ ref: 'ListWorkspacesRequest' })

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
})
  .describe('Represents the input of a PutAlertManagerDefinition operation.')
  .configure({ ref: 'PutAlertManagerDefinitionRequest' })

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
})
  .describe('Represents the input of a PutRuleGroupsNamespace operation.')
  .configure({ ref: 'PutRuleGroupsNamespaceRequest' })

export type PutRuleGroupsNamespaceRequest = typeof PutRuleGroupsNamespaceRequestSchema.infer

export const TagKeysSchema = type(TagKeySchema).array().configure({ ref: 'TagKeys' })

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({ tags: TagMapSchema }).configure({
  ref: 'TagResourceRequest',
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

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
})
  .describe('Represents the input of an UpdateLoggingConfiguration operation.')
  .configure({ ref: 'UpdateLoggingConfigurationRequest' })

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
})
  .describe('Represents the input of an UpdateWorkspaceAlias operation.')
  .configure({ ref: 'UpdateWorkspaceAliasRequest' })

export type UpdateWorkspaceAliasRequest = typeof UpdateWorkspaceAliasRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
