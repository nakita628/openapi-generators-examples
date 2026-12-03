import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AlertManagerDefinitionStatusCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED']),
    v.description('State of an alert manager definition.'),
  ),
  v.metadata({ ref: 'AlertManagerDefinitionStatusCode' }),
)

export type AlertManagerDefinitionStatusCode = v.InferOutput<
  typeof AlertManagerDefinitionStatusCodeSchema
>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const AlertManagerDefinitionStatusSchema = v.pipe(
  v.pipe(
    v.object({
      statusCode: v.intersect([
        AlertManagerDefinitionStatusCodeSchema,
        v.pipe(v.any(), v.description('Status code of this definition.')),
      ]),
      statusReason: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason for failure if any.')),
        ]),
      ),
    }),
    v.description('Represents the status of a definition.'),
  ),
  v.metadata({ ref: 'AlertManagerDefinitionStatus' }),
)

export type AlertManagerDefinitionStatus = v.InferOutput<typeof AlertManagerDefinitionStatusSchema>

export const CreateAlertManagerDefinitionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.intersect([
        AlertManagerDefinitionStatusSchema,
        v.pipe(v.any(), v.description('The status of alert manager definition.')),
      ]),
    }),
    v.description('Represents the output of a CreateAlertManagerDefinition operation.'),
  ),
  v.metadata({ ref: 'CreateAlertManagerDefinitionResponse' }),
)

export type CreateAlertManagerDefinitionResponse = v.InferOutput<
  typeof CreateAlertManagerDefinitionResponseSchema
>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LoggingConfigurationStatusCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED']),
    v.description('State of a logging configuration.'),
  ),
  v.metadata({ ref: 'LoggingConfigurationStatusCode' }),
)

export type LoggingConfigurationStatusCode = v.InferOutput<
  typeof LoggingConfigurationStatusCodeSchema
>

export const LoggingConfigurationStatusSchema = v.pipe(
  v.pipe(
    v.object({
      statusCode: v.intersect([
        LoggingConfigurationStatusCodeSchema,
        v.pipe(v.any(), v.description('Status code of the logging configuration.')),
      ]),
      statusReason: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason for failure if any.')),
        ]),
      ),
    }),
    v.description('Represents the status of a logging configuration.'),
  ),
  v.metadata({ ref: 'LoggingConfigurationStatus' }),
)

export type LoggingConfigurationStatus = v.InferOutput<typeof LoggingConfigurationStatusSchema>

export const CreateLoggingConfigurationResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.intersect([
        LoggingConfigurationStatusSchema,
        v.pipe(v.any(), v.description('The status of the logging configuration.')),
      ]),
    }),
    v.description('Represents the output of a CreateLoggingConfiguration operation.'),
  ),
  v.metadata({ ref: 'CreateLoggingConfigurationResponse' }),
)

export type CreateLoggingConfigurationResponse = v.InferOutput<
  typeof CreateLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceArnSchema = v.pipe(
  v.pipe(v.string(), v.description('An ARN identifying a rule groups namespace.')),
  v.metadata({ ref: 'RuleGroupsNamespaceArn' }),
)

export type RuleGroupsNamespaceArn = v.InferOutput<typeof RuleGroupsNamespaceArnSchema>

export const RuleGroupsNamespaceNameSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    v.description('The namespace name that the rule group belong to.'),
  ),
  v.metadata({ ref: 'RuleGroupsNamespaceName' }),
)

export type RuleGroupsNamespaceName = v.InferOutput<typeof RuleGroupsNamespaceNameSchema>

export const RuleGroupsNamespaceStatusCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED']),
    v.description('State of a namespace.'),
  ),
  v.metadata({ ref: 'RuleGroupsNamespaceStatusCode' }),
)

export type RuleGroupsNamespaceStatusCode = v.InferOutput<
  typeof RuleGroupsNamespaceStatusCodeSchema
>

export const RuleGroupsNamespaceStatusSchema = v.pipe(
  v.pipe(
    v.object({
      statusCode: v.intersect([
        RuleGroupsNamespaceStatusCodeSchema,
        v.pipe(v.any(), v.description('Status code of this namespace.')),
      ]),
      statusReason: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The reason for failure if any.')),
        ]),
      ),
    }),
    v.description('Represents the status of a namespace.'),
  ),
  v.metadata({ ref: 'RuleGroupsNamespaceStatus' }),
)

export type RuleGroupsNamespaceStatus = v.InferOutput<typeof RuleGroupsNamespaceStatusSchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.pipe(
  v.pipe(
    v.record(v.string(), TagValueSchema),
    v.description('The list of tags assigned to the resource.'),
  ),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const CreateRuleGroupsNamespaceResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateRuleGroupsNamespaceResponse' }),
)

export type CreateRuleGroupsNamespaceResponse = v.InferOutput<
  typeof CreateRuleGroupsNamespaceResponseSchema
>

export const WorkspaceArnSchema = v.pipe(
  v.pipe(v.string(), v.description('An ARN identifying a Workspace.')),
  v.metadata({ ref: 'WorkspaceArn' }),
)

export type WorkspaceArn = v.InferOutput<typeof WorkspaceArnSchema>

export const WorkspaceStatusCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED']),
    v.description('State of a workspace.'),
  ),
  v.metadata({ ref: 'WorkspaceStatusCode' }),
)

export type WorkspaceStatusCode = v.InferOutput<typeof WorkspaceStatusCodeSchema>

export const WorkspaceStatusSchema = v.pipe(
  v.pipe(
    v.object({
      statusCode: v.intersect([
        WorkspaceStatusCodeSchema,
        v.pipe(v.any(), v.description('Status code of this workspace.')),
      ]),
    }),
    v.description('Represents the status of a workspace.'),
  ),
  v.metadata({ ref: 'WorkspaceStatus' }),
)

export type WorkspaceStatus = v.InferOutput<typeof WorkspaceStatusSchema>

export const WorkspaceIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
      v.minCodePoints(1),
      v.maxCodePoints(64),
    ),
    v.description('A workspace ID.'),
  ),
  v.metadata({ ref: 'WorkspaceId' }),
)

export type WorkspaceId = v.InferOutput<typeof WorkspaceIdSchema>

export const CreateWorkspaceResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateWorkspaceResponse' }),
)

export type CreateWorkspaceResponse = v.InferOutput<typeof CreateWorkspaceResponseSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AlertManagerDefinitionDataSchema = v.pipe(
  v.pipe(v.string(), v.description('The alert manager definition data.')),
  v.metadata({ ref: 'AlertManagerDefinitionData' }),
)

export type AlertManagerDefinitionData = v.InferOutput<typeof AlertManagerDefinitionDataSchema>

export const AlertManagerDefinitionDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AlertManagerDefinitionDescription' }),
)

export type AlertManagerDefinitionDescription = v.InferOutput<
  typeof AlertManagerDefinitionDescriptionSchema
>

export const DescribeAlertManagerDefinitionResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeAlertManagerDefinitionResponse' }),
)

export type DescribeAlertManagerDefinitionResponse = v.InferOutput<
  typeof DescribeAlertManagerDefinitionResponseSchema
>

export const LogGroupArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
    ),
  ),
  v.metadata({ ref: 'LogGroupArn' }),
)

export type LogGroupArn = v.InferOutput<typeof LogGroupArnSchema>

export const LoggingConfigurationMetadataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LoggingConfigurationMetadata' }),
)

export type LoggingConfigurationMetadata = v.InferOutput<typeof LoggingConfigurationMetadataSchema>

export const DescribeLoggingConfigurationResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeLoggingConfigurationResponse' }),
)

export type DescribeLoggingConfigurationResponse = v.InferOutput<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceDataSchema = v.pipe(
  v.pipe(v.string(), v.description('The rule groups namespace data.')),
  v.metadata({ ref: 'RuleGroupsNamespaceData' }),
)

export type RuleGroupsNamespaceData = v.InferOutput<typeof RuleGroupsNamespaceDataSchema>

export const RuleGroupsNamespaceDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RuleGroupsNamespaceDescription' }),
)

export type RuleGroupsNamespaceDescription = v.InferOutput<
  typeof RuleGroupsNamespaceDescriptionSchema
>

export const DescribeRuleGroupsNamespaceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      ruleGroupsNamespace: v.intersect([
        RuleGroupsNamespaceDescriptionSchema,
        v.pipe(v.any(), v.description('The selected rule groups namespace.')),
      ]),
    }),
    v.description('Represents the output of a DescribeRuleGroupsNamespace operation.'),
  ),
  v.metadata({ ref: 'DescribeRuleGroupsNamespaceResponse' }),
)

export type DescribeRuleGroupsNamespaceResponse = v.InferOutput<
  typeof DescribeRuleGroupsNamespaceResponseSchema
>

export const WorkspaceAliasSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    v.description('A user-assigned workspace alias.'),
  ),
  v.metadata({ ref: 'WorkspaceAlias' }),
)

export type WorkspaceAlias = v.InferOutput<typeof WorkspaceAliasSchema>

export const UriSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Uri' }),
)

export type Uri = v.InferOutput<typeof UriSchema>

export const WorkspaceDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkspaceDescription' }),
)

export type WorkspaceDescription = v.InferOutput<typeof WorkspaceDescriptionSchema>

export const DescribeWorkspaceResponseSchema = v.pipe(
  v.pipe(
    v.object({
      workspace: v.intersect([
        WorkspaceDescriptionSchema,
        v.pipe(v.any(), v.description('The properties of the selected workspace.')),
      ]),
    }),
    v.description('Represents the output of a DescribeWorkspace operation.'),
  ),
  v.metadata({ ref: 'DescribeWorkspaceResponse' }),
)

export type DescribeWorkspaceResponse = v.InferOutput<typeof DescribeWorkspaceResponseSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A token used to access the next page in a paginated result set.'),
  ),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const RuleGroupsNamespaceSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'RuleGroupsNamespaceSummary' }),
)

export type RuleGroupsNamespaceSummary = v.InferOutput<typeof RuleGroupsNamespaceSummarySchema>

export const RuleGroupsNamespaceSummaryListSchema = v.pipe(
  v.pipe(
    v.array(RuleGroupsNamespaceSummarySchema),
    v.description('A list of rule groups namespace summary.'),
  ),
  v.metadata({ ref: 'RuleGroupsNamespaceSummaryList' }),
)

export type RuleGroupsNamespaceSummaryList = v.InferOutput<
  typeof RuleGroupsNamespaceSummaryListSchema
>

export const ListRuleGroupsNamespacesResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListRuleGroupsNamespacesResponse' }),
)

export type ListRuleGroupsNamespacesResponse = v.InferOutput<
  typeof ListRuleGroupsNamespacesResponseSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(v.object({ tags: TagMapSchema })),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const WorkspaceSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WorkspaceSummary' }),
)

export type WorkspaceSummary = v.InferOutput<typeof WorkspaceSummarySchema>

export const WorkspaceSummaryListSchema = v.pipe(
  v.pipe(v.array(WorkspaceSummarySchema), v.description('A list of workspace summaries.')),
  v.metadata({ ref: 'WorkspaceSummaryList' }),
)

export type WorkspaceSummaryList = v.InferOutput<typeof WorkspaceSummaryListSchema>

export const ListWorkspacesResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListWorkspacesResponse' }),
)

export type ListWorkspacesResponse = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const PutAlertManagerDefinitionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.intersect([
        AlertManagerDefinitionStatusSchema,
        v.pipe(v.any(), v.description('The status of alert manager definition.')),
      ]),
    }),
    v.description('Represents the output of a PutAlertManagerDefinition operation.'),
  ),
  v.metadata({ ref: 'PutAlertManagerDefinitionResponse' }),
)

export type PutAlertManagerDefinitionResponse = v.InferOutput<
  typeof PutAlertManagerDefinitionResponseSchema
>

export const PutRuleGroupsNamespaceResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PutRuleGroupsNamespaceResponse' }),
)

export type PutRuleGroupsNamespaceResponse = v.InferOutput<
  typeof PutRuleGroupsNamespaceResponseSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateLoggingConfigurationResponseSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.intersect([
        LoggingConfigurationStatusSchema,
        v.pipe(v.any(), v.description('The status of the logging configuration.')),
      ]),
    }),
    v.description('Represents the output of an UpdateLoggingConfiguration operation.'),
  ),
  v.metadata({ ref: 'UpdateLoggingConfigurationResponse' }),
)

export type UpdateLoggingConfigurationResponse = v.InferOutput<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const IdempotencyTokenSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description('An identifier used to ensure the idempotency of a write request.'),
  ),
  v.metadata({ ref: 'IdempotencyToken' }),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const CreateAlertManagerDefinitionRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateAlertManagerDefinitionRequest' }),
)

export type CreateAlertManagerDefinitionRequest = v.InferOutput<
  typeof CreateAlertManagerDefinitionRequestSchema
>

export const CreateLoggingConfigurationRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateLoggingConfigurationRequest' }),
)

export type CreateLoggingConfigurationRequest = v.InferOutput<
  typeof CreateLoggingConfigurationRequestSchema
>

export const CreateRuleGroupsNamespaceRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateRuleGroupsNamespaceRequest' }),
)

export type CreateRuleGroupsNamespaceRequest = v.InferOutput<
  typeof CreateRuleGroupsNamespaceRequestSchema
>

export const CreateWorkspaceRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CreateWorkspaceRequest' }),
)

export type CreateWorkspaceRequest = v.InferOutput<typeof CreateWorkspaceRequestSchema>

export const DeleteAlertManagerDefinitionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DeleteAlertManagerDefinition operation.'),
  ),
  v.metadata({ ref: 'DeleteAlertManagerDefinitionRequest' }),
)

export type DeleteAlertManagerDefinitionRequest = v.InferOutput<
  typeof DeleteAlertManagerDefinitionRequestSchema
>

export const DeleteLoggingConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DeleteLoggingConfiguration operation.'),
  ),
  v.metadata({ ref: 'DeleteLoggingConfigurationRequest' }),
)

export type DeleteLoggingConfigurationRequest = v.InferOutput<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeleteRuleGroupsNamespaceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DeleteRuleGroupsNamespace operation.'),
  ),
  v.metadata({ ref: 'DeleteRuleGroupsNamespaceRequest' }),
)

export type DeleteRuleGroupsNamespaceRequest = v.InferOutput<
  typeof DeleteRuleGroupsNamespaceRequestSchema
>

export const DeleteWorkspaceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DeleteWorkspace operation.'),
  ),
  v.metadata({ ref: 'DeleteWorkspaceRequest' }),
)

export type DeleteWorkspaceRequest = v.InferOutput<typeof DeleteWorkspaceRequestSchema>

export const DescribeAlertManagerDefinitionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DescribeAlertManagerDefinition operation.'),
  ),
  v.metadata({ ref: 'DescribeAlertManagerDefinitionRequest' }),
)

export type DescribeAlertManagerDefinitionRequest = v.InferOutput<
  typeof DescribeAlertManagerDefinitionRequestSchema
>

export const DescribeLoggingConfigurationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DescribeLoggingConfiguration operation.'),
  ),
  v.metadata({ ref: 'DescribeLoggingConfigurationRequest' }),
)

export type DescribeLoggingConfigurationRequest = v.InferOutput<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const DescribeRuleGroupsNamespaceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DescribeRuleGroupsNamespace operation.'),
  ),
  v.metadata({ ref: 'DescribeRuleGroupsNamespaceRequest' }),
)

export type DescribeRuleGroupsNamespaceRequest = v.InferOutput<
  typeof DescribeRuleGroupsNamespaceRequestSchema
>

export const DescribeWorkspaceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a DescribeWorkspace operation.'),
  ),
  v.metadata({ ref: 'DescribeWorkspaceRequest' }),
)

export type DescribeWorkspaceRequest = v.InferOutput<typeof DescribeWorkspaceRequestSchema>

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListRuleGroupsNamespacesRequestMaxResultsInteger' }),
)

export type ListRuleGroupsNamespacesRequestMaxResultsInteger = v.InferOutput<
  typeof ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema
>

export const ListRuleGroupsNamespacesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a ListRuleGroupsNamespaces operation.'),
  ),
  v.metadata({ ref: 'ListRuleGroupsNamespacesRequest' }),
)

export type ListRuleGroupsNamespacesRequest = v.InferOutput<
  typeof ListRuleGroupsNamespacesRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWorkspacesRequestMaxResultsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'ListWorkspacesRequestMaxResultsInteger' }),
)

export type ListWorkspacesRequestMaxResultsInteger = v.InferOutput<
  typeof ListWorkspacesRequestMaxResultsIntegerSchema
>

export const ListWorkspacesRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Represents the input of a ListWorkspaces operation.'),
  ),
  v.metadata({ ref: 'ListWorkspacesRequest' }),
)

export type ListWorkspacesRequest = v.InferOutput<typeof ListWorkspacesRequestSchema>

export const PutAlertManagerDefinitionRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PutAlertManagerDefinitionRequest' }),
)

export type PutAlertManagerDefinitionRequest = v.InferOutput<
  typeof PutAlertManagerDefinitionRequestSchema
>

export const PutRuleGroupsNamespaceRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'PutRuleGroupsNamespaceRequest' }),
)

export type PutRuleGroupsNamespaceRequest = v.InferOutput<
  typeof PutRuleGroupsNamespaceRequestSchema
>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({ tags: TagMapSchema }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateLoggingConfigurationRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateLoggingConfigurationRequest' }),
)

export type UpdateLoggingConfigurationRequest = v.InferOutput<
  typeof UpdateLoggingConfigurationRequestSchema
>

export const UpdateWorkspaceAliasRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'UpdateWorkspaceAliasRequest' }),
)

export type UpdateWorkspaceAliasRequest = v.InferOutput<typeof UpdateWorkspaceAliasRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
