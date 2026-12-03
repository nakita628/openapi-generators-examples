import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlertManagerDefinitionStatusCodeSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED']),
  v.description('State of an alert manager definition.'),
)

export type AlertManagerDefinitionStatusCode = v.InferOutput<
  typeof AlertManagerDefinitionStatusCodeSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AlertManagerDefinitionStatusSchema = v.pipe(
  v.object({
    statusCode: v.intersect([
      AlertManagerDefinitionStatusCodeSchema,
      v.pipe(v.any(), v.description('Status code of this definition.')),
    ]),
    statusReason: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The reason for failure if any.'))]),
    ),
  }),
  v.description('Represents the status of a definition.'),
)

export type AlertManagerDefinitionStatus = v.InferOutput<typeof AlertManagerDefinitionStatusSchema>

export const CreateAlertManagerDefinitionResponseSchema = v.pipe(
  v.object({
    status: v.intersect([
      AlertManagerDefinitionStatusSchema,
      v.pipe(v.any(), v.description('The status of alert manager definition.')),
    ]),
  }),
  v.description('Represents the output of a CreateAlertManagerDefinition operation.'),
)

export type CreateAlertManagerDefinitionResponse = v.InferOutput<
  typeof CreateAlertManagerDefinitionResponseSchema
>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LoggingConfigurationStatusCodeSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED']),
  v.description('State of a logging configuration.'),
)

export type LoggingConfigurationStatusCode = v.InferOutput<
  typeof LoggingConfigurationStatusCodeSchema
>

export const LoggingConfigurationStatusSchema = v.pipe(
  v.object({
    statusCode: v.intersect([
      LoggingConfigurationStatusCodeSchema,
      v.pipe(v.any(), v.description('Status code of the logging configuration.')),
    ]),
    statusReason: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The reason for failure if any.'))]),
    ),
  }),
  v.description('Represents the status of a logging configuration.'),
)

export type LoggingConfigurationStatus = v.InferOutput<typeof LoggingConfigurationStatusSchema>

export const CreateLoggingConfigurationResponseSchema = v.pipe(
  v.object({
    status: v.intersect([
      LoggingConfigurationStatusSchema,
      v.pipe(v.any(), v.description('The status of the logging configuration.')),
    ]),
  }),
  v.description('Represents the output of a CreateLoggingConfiguration operation.'),
)

export type CreateLoggingConfigurationResponse = v.InferOutput<
  typeof CreateLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceArnSchema = v.pipe(
  v.string(),
  v.description('An ARN identifying a rule groups namespace.'),
)

export type RuleGroupsNamespaceArn = v.InferOutput<typeof RuleGroupsNamespaceArnSchema>

export const RuleGroupsNamespaceNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.description('The namespace name that the rule group belong to.'),
)

export type RuleGroupsNamespaceName = v.InferOutput<typeof RuleGroupsNamespaceNameSchema>

export const RuleGroupsNamespaceStatusCodeSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED']),
  v.description('State of a namespace.'),
)

export type RuleGroupsNamespaceStatusCode = v.InferOutput<
  typeof RuleGroupsNamespaceStatusCodeSchema
>

export const RuleGroupsNamespaceStatusSchema = v.pipe(
  v.object({
    statusCode: v.intersect([
      RuleGroupsNamespaceStatusCodeSchema,
      v.pipe(v.any(), v.description('Status code of this namespace.')),
    ]),
    statusReason: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The reason for failure if any.'))]),
    ),
  }),
  v.description('Represents the status of a namespace.'),
)

export type RuleGroupsNamespaceStatus = v.InferOutput<typeof RuleGroupsNamespaceStatusSchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.description('The list of tags assigned to the resource.'),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const CreateRuleGroupsNamespaceResponseSchema = v.pipe(
  v.object({
    arn: v.intersect([
      RuleGroupsNamespaceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of this rule groups namespace.'),
      ),
    ]),
    name: v.intersect([
      RuleGroupsNamespaceNameSchema,
      v.pipe(v.any(), v.description('The rule groups namespace name.')),
    ]),
    status: v.intersect([
      RuleGroupsNamespaceStatusSchema,
      v.pipe(v.any(), v.description('The status of rule groups namespace.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of this rule groups namespace.')),
      ]),
    ),
  }),
  v.description('Represents the output of a CreateRuleGroupsNamespace operation.'),
)

export type CreateRuleGroupsNamespaceResponse = v.InferOutput<
  typeof CreateRuleGroupsNamespaceResponseSchema
>

export const WorkspaceArnSchema = v.pipe(
  v.string(),
  v.description('An ARN identifying a Workspace.'),
)

export type WorkspaceArn = v.InferOutput<typeof WorkspaceArnSchema>

export const WorkspaceStatusCodeSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED']),
  v.description('State of a workspace.'),
)

export type WorkspaceStatusCode = v.InferOutput<typeof WorkspaceStatusCodeSchema>

export const WorkspaceStatusSchema = v.pipe(
  v.object({
    statusCode: v.intersect([
      WorkspaceStatusCodeSchema,
      v.pipe(v.any(), v.description('Status code of this workspace.')),
    ]),
  }),
  v.description('Represents the status of a workspace.'),
)

export type WorkspaceStatus = v.InferOutput<typeof WorkspaceStatusSchema>

export const WorkspaceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
    v.minCodePoints(1),
    v.maxCodePoints(64),
  ),
  v.description('A workspace ID.'),
)

export type WorkspaceId = v.InferOutput<typeof WorkspaceIdSchema>

export const CreateWorkspaceResponseSchema = v.pipe(
  v.object({
    arn: v.intersect([
      WorkspaceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the workspace that was just created.')),
    ]),
    status: v.intersect([
      WorkspaceStatusSchema,
      v.pipe(
        v.any(),
        v.description('The status of the workspace that was just created (usually CREATING).'),
      ),
    ]),
    tags: v.optional(
      v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of this workspace.'))]),
    ),
    workspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The generated ID of the workspace that was just created.')),
    ]),
  }),
  v.description('Represents the output of a CreateWorkspace operation.'),
)

export type CreateWorkspaceResponse = v.InferOutput<typeof CreateWorkspaceResponseSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AlertManagerDefinitionDataSchema = v.pipe(
  v.string(),
  v.description('The alert manager definition data.'),
)

export type AlertManagerDefinitionData = v.InferOutput<typeof AlertManagerDefinitionDataSchema>

export const AlertManagerDefinitionDescriptionSchema = v.pipe(
  v.object({
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the alert manager definition was created.')),
    ]),
    data: v.intersect([
      AlertManagerDefinitionDataSchema,
      v.pipe(v.any(), v.description('The alert manager definition.')),
    ]),
    modifiedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the alert manager definition was modified.')),
    ]),
    status: v.intersect([
      AlertManagerDefinitionStatusSchema,
      v.pipe(v.any(), v.description('The status of alert manager definition.')),
    ]),
  }),
  v.description('Represents the properties of an alert manager definition.'),
)

export type AlertManagerDefinitionDescription = v.InferOutput<
  typeof AlertManagerDefinitionDescriptionSchema
>

export const DescribeAlertManagerDefinitionResponseSchema = v.pipe(
  v.object({
    alertManagerDefinition: v.intersect([
      AlertManagerDefinitionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description("The properties of the selected workspace's alert manager definition."),
      ),
    ]),
  }),
  v.description('Represents the output of a DescribeAlertManagerDefinition operation.'),
)

export type DescribeAlertManagerDefinitionResponse = v.InferOutput<
  typeof DescribeAlertManagerDefinitionResponseSchema
>

export const LogGroupArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/),
)

export type LogGroupArn = v.InferOutput<typeof LogGroupArnSchema>

export const LoggingConfigurationMetadataSchema = v.pipe(
  v.object({
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the logging configuration was created.')),
    ]),
    logGroupArn: v.intersect([
      LogGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the CW log group to which the vended log data will be published.',
        ),
      ),
    ]),
    modifiedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the logging configuration was modified.')),
    ]),
    status: v.intersect([
      LoggingConfigurationStatusSchema,
      v.pipe(v.any(), v.description('The status of the logging configuration.')),
    ]),
    workspace: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('The workspace where the logging configuration exists.')),
    ]),
  }),
  v.description('Represents the properties of a logging configuration metadata.'),
)

export type LoggingConfigurationMetadata = v.InferOutput<typeof LoggingConfigurationMetadataSchema>

export const DescribeLoggingConfigurationResponseSchema = v.pipe(
  v.object({
    loggingConfiguration: v.intersect([
      LoggingConfigurationMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Metadata object containing information about the logging configuration of a workspace.',
        ),
      ),
    ]),
  }),
  v.description('Represents the output of a DescribeLoggingConfiguration operation.'),
)

export type DescribeLoggingConfigurationResponse = v.InferOutput<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceDataSchema = v.pipe(
  v.string(),
  v.description('The rule groups namespace data.'),
)

export type RuleGroupsNamespaceData = v.InferOutput<typeof RuleGroupsNamespaceDataSchema>

export const RuleGroupsNamespaceDescriptionSchema = v.pipe(
  v.object({
    arn: v.intersect([
      RuleGroupsNamespaceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of this rule groups namespace.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the rule groups namespace was created.')),
    ]),
    data: v.intersect([
      RuleGroupsNamespaceDataSchema,
      v.pipe(v.any(), v.description('The rule groups namespace data.')),
    ]),
    modifiedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the rule groups namespace was modified.')),
    ]),
    name: v.intersect([
      RuleGroupsNamespaceNameSchema,
      v.pipe(v.any(), v.description('The rule groups namespace name.')),
    ]),
    status: v.intersect([
      RuleGroupsNamespaceStatusSchema,
      v.pipe(v.any(), v.description('The status of rule groups namespace.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of this rule groups namespace.')),
      ]),
    ),
  }),
  v.description('Represents a description of the rule groups namespace.'),
)

export type RuleGroupsNamespaceDescription = v.InferOutput<
  typeof RuleGroupsNamespaceDescriptionSchema
>

export const DescribeRuleGroupsNamespaceResponseSchema = v.pipe(
  v.object({
    ruleGroupsNamespace: v.intersect([
      RuleGroupsNamespaceDescriptionSchema,
      v.pipe(v.any(), v.description('The selected rule groups namespace.')),
    ]),
  }),
  v.description('Represents the output of a DescribeRuleGroupsNamespace operation.'),
)

export type DescribeRuleGroupsNamespaceResponse = v.InferOutput<
  typeof DescribeRuleGroupsNamespaceResponseSchema
>

export const WorkspaceAliasSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.description('A user-assigned workspace alias.'),
)

export type WorkspaceAlias = v.InferOutput<typeof WorkspaceAliasSchema>

export const UriSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Uri = v.InferOutput<typeof UriSchema>

export const WorkspaceDescriptionSchema = v.pipe(
  v.object({
    alias: v.optional(
      v.intersect([
        WorkspaceAliasSchema,
        v.pipe(v.any(), v.description('Alias of this workspace.')),
      ]),
    ),
    arn: v.intersect([
      WorkspaceArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of this workspace.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the workspace was created.')),
    ]),
    prometheusEndpoint: v.optional(
      v.intersect([UriSchema, v.pipe(v.any(), v.description('Prometheus endpoint URI.'))]),
    ),
    status: v.intersect([
      WorkspaceStatusSchema,
      v.pipe(v.any(), v.description('The status of this workspace.')),
    ]),
    tags: v.optional(
      v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of this workspace.'))]),
    ),
    workspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('Unique string identifying this workspace.')),
    ]),
  }),
  v.description('Represents the properties of a workspace.'),
)

export type WorkspaceDescription = v.InferOutput<typeof WorkspaceDescriptionSchema>

export const DescribeWorkspaceResponseSchema = v.pipe(
  v.object({
    workspace: v.intersect([
      WorkspaceDescriptionSchema,
      v.pipe(v.any(), v.description('The properties of the selected workspace.')),
    ]),
  }),
  v.description('Represents the output of a DescribeWorkspace operation.'),
)

export type DescribeWorkspaceResponse = v.InferOutput<typeof DescribeWorkspaceResponseSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.description('A token used to access the next page in a paginated result set.'),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const RuleGroupsNamespaceSummarySchema = v.pipe(
  v.object({
    arn: v.intersect([
      RuleGroupsNamespaceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of this rule groups namespace.'),
      ),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the rule groups namespace was created.')),
    ]),
    modifiedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the rule groups namespace was modified.')),
    ]),
    name: v.intersect([
      RuleGroupsNamespaceNameSchema,
      v.pipe(v.any(), v.description('The rule groups namespace name.')),
    ]),
    status: v.intersect([
      RuleGroupsNamespaceStatusSchema,
      v.pipe(v.any(), v.description('The status of rule groups namespace.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of this rule groups namespace.')),
      ]),
    ),
  }),
  v.description('Represents a summary of the rule groups namespace.'),
)

export type RuleGroupsNamespaceSummary = v.InferOutput<typeof RuleGroupsNamespaceSummarySchema>

export const RuleGroupsNamespaceSummaryListSchema = v.pipe(
  v.array(RuleGroupsNamespaceSummarySchema),
  v.description('A list of rule groups namespace summary.'),
)

export type RuleGroupsNamespaceSummaryList = v.InferOutput<
  typeof RuleGroupsNamespaceSummaryListSchema
>

export const ListRuleGroupsNamespacesResponseSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('Pagination token to use when requesting the next page in this list.'),
        ),
      ]),
    ),
    ruleGroupsNamespaces: v.intersect([
      RuleGroupsNamespaceSummaryListSchema,
      v.pipe(v.any(), v.description('The list of the selected rule groups namespaces.')),
    ]),
  }),
  v.description('Represents the output of a ListRuleGroupsNamespaces operation.'),
)

export type ListRuleGroupsNamespacesResponse = v.InferOutput<
  typeof ListRuleGroupsNamespacesResponseSchema
>

export const ListTagsForResourceResponseSchema = v.partial(v.object({ tags: TagMapSchema }))

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const WorkspaceSummarySchema = v.pipe(
  v.object({
    alias: v.optional(
      v.intersect([
        WorkspaceAliasSchema,
        v.pipe(v.any(), v.description('Alias of this workspace.')),
      ]),
    ),
    arn: v.intersect([
      WorkspaceArnSchema,
      v.pipe(v.any(), v.description('The AmazonResourceName of this workspace.')),
    ]),
    createdAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the workspace was created.')),
    ]),
    status: v.intersect([
      WorkspaceStatusSchema,
      v.pipe(v.any(), v.description('The status of this workspace.')),
    ]),
    tags: v.optional(
      v.intersect([TagMapSchema, v.pipe(v.any(), v.description('The tags of this workspace.'))]),
    ),
    workspaceId: v.intersect([
      WorkspaceIdSchema,
      v.pipe(v.any(), v.description('Unique string identifying this workspace.')),
    ]),
  }),
  v.description('Represents a summary of the properties of a workspace.'),
)

export type WorkspaceSummary = v.InferOutput<typeof WorkspaceSummarySchema>

export const WorkspaceSummaryListSchema = v.pipe(
  v.array(WorkspaceSummarySchema),
  v.description('A list of workspace summaries.'),
)

export type WorkspaceSummaryList = v.InferOutput<typeof WorkspaceSummaryListSchema>

export const ListWorkspacesResponseSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('Pagination token to use when requesting the next page in this list.'),
        ),
      ]),
    ),
    workspaces: v.intersect([
      WorkspaceSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of existing workspaces, including those undergoing creation or deletion.',
        ),
      ),
    ]),
  }),
  v.description('Represents the output of a ListWorkspaces operation.'),
)

export type ListWorkspacesResponse = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const PutAlertManagerDefinitionResponseSchema = v.pipe(
  v.object({
    status: v.intersect([
      AlertManagerDefinitionStatusSchema,
      v.pipe(v.any(), v.description('The status of alert manager definition.')),
    ]),
  }),
  v.description('Represents the output of a PutAlertManagerDefinition operation.'),
)

export type PutAlertManagerDefinitionResponse = v.InferOutput<
  typeof PutAlertManagerDefinitionResponseSchema
>

export const PutRuleGroupsNamespaceResponseSchema = v.pipe(
  v.object({
    arn: v.intersect([
      RuleGroupsNamespaceArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of this rule groups namespace.'),
      ),
    ]),
    name: v.intersect([
      RuleGroupsNamespaceNameSchema,
      v.pipe(v.any(), v.description('The rule groups namespace name.')),
    ]),
    status: v.intersect([
      RuleGroupsNamespaceStatusSchema,
      v.pipe(v.any(), v.description('The status of rule groups namespace.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('The tags of this rule groups namespace.')),
      ]),
    ),
  }),
  v.description('Represents the output of a PutRuleGroupsNamespace operation.'),
)

export type PutRuleGroupsNamespaceResponse = v.InferOutput<
  typeof PutRuleGroupsNamespaceResponseSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateLoggingConfigurationResponseSchema = v.pipe(
  v.object({
    status: v.intersect([
      LoggingConfigurationStatusSchema,
      v.pipe(v.any(), v.description('The status of the logging configuration.')),
    ]),
  }),
  v.description('Represents the output of an UpdateLoggingConfiguration operation.'),
)

export type UpdateLoggingConfigurationResponse = v.InferOutput<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const IdempotencyTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('An identifier used to ensure the idempotency of a write request.'),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const CreateAlertManagerDefinitionRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
    ),
    data: v.intersect([
      AlertManagerDefinitionDataSchema,
      v.pipe(v.any(), v.description('The alert manager definition data.')),
    ]),
  }),
  v.description('Represents the input of a CreateAlertManagerDefinition operation.'),
)

export type CreateAlertManagerDefinitionRequest = v.InferOutput<
  typeof CreateAlertManagerDefinitionRequestSchema
>

export const CreateLoggingConfigurationRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
    ),
    logGroupArn: v.intersect([
      LogGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the CW log group to which the vended log data will be published.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of a CreateLoggingConfiguration operation.'),
)

export type CreateLoggingConfigurationRequest = v.InferOutput<
  typeof CreateLoggingConfigurationRequestSchema
>

export const CreateRuleGroupsNamespaceRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
    ),
    data: v.intersect([
      RuleGroupsNamespaceDataSchema,
      v.pipe(v.any(), v.description('The namespace data that define the rule groups.')),
    ]),
    name: v.intersect([
      RuleGroupsNamespaceNameSchema,
      v.pipe(v.any(), v.description('The rule groups namespace name.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('Optional, user-provided tags for this rule groups namespace.'),
        ),
      ]),
    ),
  }),
  v.description('Represents the input of a CreateRuleGroupsNamespace operation.'),
)

export type CreateRuleGroupsNamespaceRequest = v.InferOutput<
  typeof CreateRuleGroupsNamespaceRequestSchema
>

export const CreateWorkspaceRequestSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.intersect([
        WorkspaceAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional user-assigned alias for this workspace. This alias is for user reference and does not need to be unique.',
          ),
        ),
      ]),
      clientToken: v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Optional, user-provided tags for this workspace.')),
      ]),
    }),
  ),
  v.description('Represents the input of a CreateWorkspace operation.'),
)

export type CreateWorkspaceRequest = v.InferOutput<typeof CreateWorkspaceRequestSchema>

export const DeleteAlertManagerDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DeleteAlertManagerDefinition operation.'),
)

export type DeleteAlertManagerDefinitionRequest = v.InferOutput<
  typeof DeleteAlertManagerDefinitionRequestSchema
>

export const DeleteLoggingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DeleteLoggingConfiguration operation.'),
)

export type DeleteLoggingConfigurationRequest = v.InferOutput<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeleteRuleGroupsNamespaceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DeleteRuleGroupsNamespace operation.'),
)

export type DeleteRuleGroupsNamespaceRequest = v.InferOutput<
  typeof DeleteRuleGroupsNamespaceRequestSchema
>

export const DeleteWorkspaceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DeleteWorkspace operation.'),
)

export type DeleteWorkspaceRequest = v.InferOutput<typeof DeleteWorkspaceRequestSchema>

export const DescribeAlertManagerDefinitionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DescribeAlertManagerDefinition operation.'),
)

export type DescribeAlertManagerDefinitionRequest = v.InferOutput<
  typeof DescribeAlertManagerDefinitionRequestSchema
>

export const DescribeLoggingConfigurationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DescribeLoggingConfiguration operation.'),
)

export type DescribeLoggingConfigurationRequest = v.InferOutput<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const DescribeRuleGroupsNamespaceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DescribeRuleGroupsNamespace operation.'),
)

export type DescribeRuleGroupsNamespaceRequest = v.InferOutput<
  typeof DescribeRuleGroupsNamespaceRequestSchema
>

export const DescribeWorkspaceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a DescribeWorkspace operation.'),
)

export type DescribeWorkspaceRequest = v.InferOutput<typeof DescribeWorkspaceRequestSchema>

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListRuleGroupsNamespacesRequestMaxResultsInteger = v.InferOutput<
  typeof ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema
>

export const ListRuleGroupsNamespacesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a ListRuleGroupsNamespaces operation.'),
)

export type ListRuleGroupsNamespacesRequest = v.InferOutput<
  typeof ListRuleGroupsNamespacesRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWorkspacesRequestMaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ListWorkspacesRequestMaxResultsInteger = v.InferOutput<
  typeof ListWorkspacesRequestMaxResultsIntegerSchema
>

export const ListWorkspacesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Represents the input of a ListWorkspaces operation.'),
)

export type ListWorkspacesRequest = v.InferOutput<typeof ListWorkspacesRequestSchema>

export const PutAlertManagerDefinitionRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
    ),
    data: v.intersect([
      AlertManagerDefinitionDataSchema,
      v.pipe(v.any(), v.description('The alert manager definition data.')),
    ]),
  }),
  v.description('Represents the input of a PutAlertManagerDefinition operation.'),
)

export type PutAlertManagerDefinitionRequest = v.InferOutput<
  typeof PutAlertManagerDefinitionRequestSchema
>

export const PutRuleGroupsNamespaceRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
    ),
    data: v.intersect([
      RuleGroupsNamespaceDataSchema,
      v.pipe(v.any(), v.description('The namespace data that define the rule groups.')),
    ]),
  }),
  v.description('Represents the input of a PutRuleGroupsNamespace operation.'),
)

export type PutRuleGroupsNamespaceRequest = v.InferOutput<
  typeof PutRuleGroupsNamespaceRequestSchema
>

export const TagKeysSchema = v.array(TagKeySchema)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.object({ tags: TagMapSchema })

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateLoggingConfigurationRequestSchema = v.pipe(
  v.object({
    clientToken: v.optional(
      v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
    ),
    logGroupArn: v.intersect([
      LogGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the CW log group to which the vended log data will be published.',
        ),
      ),
    ]),
  }),
  v.description('Represents the input of an UpdateLoggingConfiguration operation.'),
)

export type UpdateLoggingConfigurationRequest = v.InferOutput<
  typeof UpdateLoggingConfigurationRequestSchema
>

export const UpdateWorkspaceAliasRequestSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.intersect([
        WorkspaceAliasSchema,
        v.pipe(v.any(), v.description('The new alias of the workspace.')),
      ]),
      clientToken: v.intersect([
        IdempotencyTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents the input of an UpdateWorkspaceAlias operation.'),
)

export type UpdateWorkspaceAliasRequest = v.InferOutput<typeof UpdateWorkspaceAliasRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeAlertManagerDefinitionResponseSchema,
})

export const putWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    ),
    data: v.pipe(v.string(), v.description('The alert manager definition data.')),
  }),
  response: PutAlertManagerDefinitionResponseSchema,
})

export const postWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    ),
    data: v.pipe(v.string(), v.description('The alert manager definition data.')),
  }),
  response: CreateAlertManagerDefinitionResponseSchema,
})

export const deleteWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeLoggingConfigurationResponseSchema,
})

export const putWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    ),
    logGroupArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
        ),
      ),
      v.description('The ARN of the CW log group to which the vended log data will be published.'),
    ),
  }),
  response: UpdateLoggingConfigurationResponseSchema,
})

export const postWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    ),
    logGroupArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
        ),
      ),
      v.description('The ARN of the CW log group to which the vended log data will be published.'),
    ),
  }),
  response: CreateLoggingConfigurationResponseSchema,
})

export const deleteWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getWorkspacesWorkspaceIdRulegroupsnamespacesHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The namespace name that the rule group belong to.'),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description('A token used to access the next page in a paginated result set.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRuleGroupsNamespacesResponseSchema,
})

export const postWorkspacesWorkspaceIdRulegroupsnamespacesHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    ),
    data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The namespace name that the rule group belong to.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The list of tags assigned to the resource.'),
      ),
    ),
  }),
  response: CreateRuleGroupsNamespaceResponseSchema,
})

export const getWorkspacesHandler = defineHandler({
  query: v.partial(
    v.object({
      alias: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('A user-assigned workspace alias.'),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      nextToken: v.pipe(
        v.string(),
        v.description('A token used to access the next page in a paginated result set.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListWorkspacesResponseSchema,
})

export const postWorkspacesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      alias: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('A user-assigned workspace alias.'),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('The list of tags assigned to the resource.'),
      ),
    }),
  ),
  response: CreateWorkspaceResponseSchema,
})

export const getWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The namespace name that the rule group belong to.'),
    ),
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeRuleGroupsNamespaceResponseSchema,
})

export const putWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The namespace name that the rule group belong to.'),
    ),
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    clientToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    ),
    data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
  }),
  response: PutRuleGroupsNamespaceResponseSchema,
})

export const deleteWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('The namespace name that the rule group belong to.'),
    ),
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeWorkspaceResponseSchema,
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  query: v.partial(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const postWorkspacesWorkspaceIdAliasHandler = defineHandler({
  param: v.object({
    workspaceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      v.description('A workspace ID.'),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      alias: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('A user-assigned workspace alias.'),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('An identifier used to ensure the idempotency of a write request.'),
      ),
    }),
  ),
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The list of tags assigned to the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
