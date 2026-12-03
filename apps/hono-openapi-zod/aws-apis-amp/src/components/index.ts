import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AlertManagerDefinitionStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'])
  .meta({ description: 'State of an alert manager definition.' })
  .meta({ ref: 'AlertManagerDefinitionStatusCode' })

export type AlertManagerDefinitionStatusCode = z.infer<
  typeof AlertManagerDefinitionStatusCodeSchema
>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const AlertManagerDefinitionStatusSchema = z
  .object({
    statusCode: z.intersection(
      AlertManagerDefinitionStatusCodeSchema,
      z.any().meta({ description: 'Status code of this definition.' }),
    ),
    statusReason: z
      .intersection(StringSchema, z.any().meta({ description: 'The reason for failure if any.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the status of a definition.' })
  .meta({ ref: 'AlertManagerDefinitionStatus' })

export type AlertManagerDefinitionStatus = z.infer<typeof AlertManagerDefinitionStatusSchema>

export const CreateAlertManagerDefinitionResponseSchema = z
  .object({
    status: z.intersection(
      AlertManagerDefinitionStatusSchema,
      z.any().meta({ description: 'The status of alert manager definition.' }),
    ),
  })
  .meta({ description: 'Represents the output of a CreateAlertManagerDefinition operation.' })
  .meta({ ref: 'CreateAlertManagerDefinitionResponse' })

export type CreateAlertManagerDefinitionResponse = z.infer<
  typeof CreateAlertManagerDefinitionResponseSchema
>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const LoggingConfigurationStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'])
  .meta({ description: 'State of a logging configuration.' })
  .meta({ ref: 'LoggingConfigurationStatusCode' })

export type LoggingConfigurationStatusCode = z.infer<typeof LoggingConfigurationStatusCodeSchema>

export const LoggingConfigurationStatusSchema = z
  .object({
    statusCode: z.intersection(
      LoggingConfigurationStatusCodeSchema,
      z.any().meta({ description: 'Status code of the logging configuration.' }),
    ),
    statusReason: z
      .intersection(StringSchema, z.any().meta({ description: 'The reason for failure if any.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the status of a logging configuration.' })
  .meta({ ref: 'LoggingConfigurationStatus' })

export type LoggingConfigurationStatus = z.infer<typeof LoggingConfigurationStatusSchema>

export const CreateLoggingConfigurationResponseSchema = z
  .object({
    status: z.intersection(
      LoggingConfigurationStatusSchema,
      z.any().meta({ description: 'The status of the logging configuration.' }),
    ),
  })
  .meta({ description: 'Represents the output of a CreateLoggingConfiguration operation.' })
  .meta({ ref: 'CreateLoggingConfigurationResponse' })

export type CreateLoggingConfigurationResponse = z.infer<
  typeof CreateLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceArnSchema = z
  .string()
  .meta({ description: 'An ARN identifying a rule groups namespace.' })
  .meta({ ref: 'RuleGroupsNamespaceArn' })

export type RuleGroupsNamespaceArn = z.infer<typeof RuleGroupsNamespaceArnSchema>

export const RuleGroupsNamespaceNameSchema = z
  .string()
  .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .min(1)
  .max(64)
  .meta({ description: 'The namespace name that the rule group belong to.' })
  .meta({ ref: 'RuleGroupsNamespaceName' })

export type RuleGroupsNamespaceName = z.infer<typeof RuleGroupsNamespaceNameSchema>

export const RuleGroupsNamespaceStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'])
  .meta({ description: 'State of a namespace.' })
  .meta({ ref: 'RuleGroupsNamespaceStatusCode' })

export type RuleGroupsNamespaceStatusCode = z.infer<typeof RuleGroupsNamespaceStatusCodeSchema>

export const RuleGroupsNamespaceStatusSchema = z
  .object({
    statusCode: z.intersection(
      RuleGroupsNamespaceStatusCodeSchema,
      z.any().meta({ description: 'Status code of this namespace.' }),
    ),
    statusReason: z
      .intersection(StringSchema, z.any().meta({ description: 'The reason for failure if any.' }))
      .exactOptional(),
  })
  .meta({ description: 'Represents the status of a namespace.' })
  .meta({ ref: 'RuleGroupsNamespaceStatus' })

export type RuleGroupsNamespaceStatus = z.infer<typeof RuleGroupsNamespaceStatusSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z
  .record(z.string(), TagValueSchema)
  .meta({ description: 'The list of tags assigned to the resource.' })
  .meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const CreateRuleGroupsNamespaceResponseSchema = z
  .object({
    arn: z.intersection(
      RuleGroupsNamespaceArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ),
    name: z.intersection(
      RuleGroupsNamespaceNameSchema,
      z.any().meta({ description: 'The rule groups namespace name.' }),
    ),
    status: z.intersection(
      RuleGroupsNamespaceStatusSchema,
      z.any().meta({ description: 'The status of rule groups namespace.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of this rule groups namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a CreateRuleGroupsNamespace operation.' })
  .meta({ ref: 'CreateRuleGroupsNamespaceResponse' })

export type CreateRuleGroupsNamespaceResponse = z.infer<
  typeof CreateRuleGroupsNamespaceResponseSchema
>

export const WorkspaceArnSchema = z
  .string()
  .meta({ description: 'An ARN identifying a Workspace.' })
  .meta({ ref: 'WorkspaceArn' })

export type WorkspaceArn = z.infer<typeof WorkspaceArnSchema>

export const WorkspaceStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED'])
  .meta({ description: 'State of a workspace.' })
  .meta({ ref: 'WorkspaceStatusCode' })

export type WorkspaceStatusCode = z.infer<typeof WorkspaceStatusCodeSchema>

export const WorkspaceStatusSchema = z
  .object({
    statusCode: z.intersection(
      WorkspaceStatusCodeSchema,
      z.any().meta({ description: 'Status code of this workspace.' }),
    ),
  })
  .meta({ description: 'Represents the status of a workspace.' })
  .meta({ ref: 'WorkspaceStatus' })

export type WorkspaceStatus = z.infer<typeof WorkspaceStatusSchema>

export const WorkspaceIdSchema = z
  .string()
  .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .min(1)
  .max(64)
  .meta({ description: 'A workspace ID.' })
  .meta({ ref: 'WorkspaceId' })

export type WorkspaceId = z.infer<typeof WorkspaceIdSchema>

export const CreateWorkspaceResponseSchema = z
  .object({
    arn: z.intersection(
      WorkspaceArnSchema,
      z.any().meta({ description: 'The ARN of the workspace that was just created.' }),
    ),
    status: z.intersection(
      WorkspaceStatusSchema,
      z
        .any()
        .meta({
          description: 'The status of the workspace that was just created (usually CREATING).',
        }),
    ),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of this workspace.' }))
      .exactOptional(),
    workspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The generated ID of the workspace that was just created.' }),
    ),
  })
  .meta({ description: 'Represents the output of a CreateWorkspace operation.' })
  .meta({ ref: 'CreateWorkspaceResponse' })

export type CreateWorkspaceResponse = z.infer<typeof CreateWorkspaceResponseSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AlertManagerDefinitionDataSchema = z
  .string()
  .meta({ description: 'The alert manager definition data.' })
  .meta({ ref: 'AlertManagerDefinitionData' })

export type AlertManagerDefinitionData = z.infer<typeof AlertManagerDefinitionDataSchema>

export const AlertManagerDefinitionDescriptionSchema = z
  .object({
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the alert manager definition was created.' }),
    ),
    data: z.intersection(
      AlertManagerDefinitionDataSchema,
      z.any().meta({ description: 'The alert manager definition.' }),
    ),
    modifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the alert manager definition was modified.' }),
    ),
    status: z.intersection(
      AlertManagerDefinitionStatusSchema,
      z.any().meta({ description: 'The status of alert manager definition.' }),
    ),
  })
  .meta({ description: 'Represents the properties of an alert manager definition.' })
  .meta({ ref: 'AlertManagerDefinitionDescription' })

export type AlertManagerDefinitionDescription = z.infer<
  typeof AlertManagerDefinitionDescriptionSchema
>

export const DescribeAlertManagerDefinitionResponseSchema = z
  .object({
    alertManagerDefinition: z.intersection(
      AlertManagerDefinitionDescriptionSchema,
      z
        .any()
        .meta({
          description: "The properties of the selected workspace's alert manager definition.",
        }),
    ),
  })
  .meta({ description: 'Represents the output of a DescribeAlertManagerDefinition operation.' })
  .meta({ ref: 'DescribeAlertManagerDefinitionResponse' })

export type DescribeAlertManagerDefinitionResponse = z.infer<
  typeof DescribeAlertManagerDefinitionResponseSchema
>

export const LogGroupArnSchema = z
  .string()
  .regex(/^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/)
  .meta({ ref: 'LogGroupArn' })

export type LogGroupArn = z.infer<typeof LogGroupArnSchema>

export const LoggingConfigurationMetadataSchema = z
  .object({
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the logging configuration was created.' }),
    ),
    logGroupArn: z.intersection(
      LogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the CW log group to which the vended log data will be published.',
        }),
    ),
    modifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the logging configuration was modified.' }),
    ),
    status: z.intersection(
      LoggingConfigurationStatusSchema,
      z.any().meta({ description: 'The status of the logging configuration.' }),
    ),
    workspace: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'The workspace where the logging configuration exists.' }),
    ),
  })
  .meta({ description: 'Represents the properties of a logging configuration metadata.' })
  .meta({ ref: 'LoggingConfigurationMetadata' })

export type LoggingConfigurationMetadata = z.infer<typeof LoggingConfigurationMetadataSchema>

export const DescribeLoggingConfigurationResponseSchema = z
  .object({
    loggingConfiguration: z.intersection(
      LoggingConfigurationMetadataSchema,
      z
        .any()
        .meta({
          description:
            'Metadata object containing information about the logging configuration of a workspace.',
        }),
    ),
  })
  .meta({ description: 'Represents the output of a DescribeLoggingConfiguration operation.' })
  .meta({ ref: 'DescribeLoggingConfigurationResponse' })

export type DescribeLoggingConfigurationResponse = z.infer<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceDataSchema = z
  .string()
  .meta({ description: 'The rule groups namespace data.' })
  .meta({ ref: 'RuleGroupsNamespaceData' })

export type RuleGroupsNamespaceData = z.infer<typeof RuleGroupsNamespaceDataSchema>

export const RuleGroupsNamespaceDescriptionSchema = z
  .object({
    arn: z.intersection(
      RuleGroupsNamespaceArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the rule groups namespace was created.' }),
    ),
    data: z.intersection(
      RuleGroupsNamespaceDataSchema,
      z.any().meta({ description: 'The rule groups namespace data.' }),
    ),
    modifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the rule groups namespace was modified.' }),
    ),
    name: z.intersection(
      RuleGroupsNamespaceNameSchema,
      z.any().meta({ description: 'The rule groups namespace name.' }),
    ),
    status: z.intersection(
      RuleGroupsNamespaceStatusSchema,
      z.any().meta({ description: 'The status of rule groups namespace.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of this rule groups namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a description of the rule groups namespace.' })
  .meta({ ref: 'RuleGroupsNamespaceDescription' })

export type RuleGroupsNamespaceDescription = z.infer<typeof RuleGroupsNamespaceDescriptionSchema>

export const DescribeRuleGroupsNamespaceResponseSchema = z
  .object({
    ruleGroupsNamespace: z.intersection(
      RuleGroupsNamespaceDescriptionSchema,
      z.any().meta({ description: 'The selected rule groups namespace.' }),
    ),
  })
  .meta({ description: 'Represents the output of a DescribeRuleGroupsNamespace operation.' })
  .meta({ ref: 'DescribeRuleGroupsNamespaceResponse' })

export type DescribeRuleGroupsNamespaceResponse = z.infer<
  typeof DescribeRuleGroupsNamespaceResponseSchema
>

export const WorkspaceAliasSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ description: 'A user-assigned workspace alias.' })
  .meta({ ref: 'WorkspaceAlias' })

export type WorkspaceAlias = z.infer<typeof WorkspaceAliasSchema>

export const UriSchema = z.string().min(1).max(1024).meta({ ref: 'Uri' })

export type Uri = z.infer<typeof UriSchema>

export const WorkspaceDescriptionSchema = z
  .object({
    alias: z
      .intersection(WorkspaceAliasSchema, z.any().meta({ description: 'Alias of this workspace.' }))
      .exactOptional(),
    arn: z.intersection(
      WorkspaceArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of this workspace.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the workspace was created.' }),
    ),
    prometheusEndpoint: z
      .intersection(UriSchema, z.any().meta({ description: 'Prometheus endpoint URI.' }))
      .exactOptional(),
    status: z.intersection(
      WorkspaceStatusSchema,
      z.any().meta({ description: 'The status of this workspace.' }),
    ),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of this workspace.' }))
      .exactOptional(),
    workspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'Unique string identifying this workspace.' }),
    ),
  })
  .meta({ description: 'Represents the properties of a workspace.' })
  .meta({ ref: 'WorkspaceDescription' })

export type WorkspaceDescription = z.infer<typeof WorkspaceDescriptionSchema>

export const DescribeWorkspaceResponseSchema = z
  .object({
    workspace: z.intersection(
      WorkspaceDescriptionSchema,
      z.any().meta({ description: 'The properties of the selected workspace.' }),
    ),
  })
  .meta({ description: 'Represents the output of a DescribeWorkspace operation.' })
  .meta({ ref: 'DescribeWorkspaceResponse' })

export type DescribeWorkspaceResponse = z.infer<typeof DescribeWorkspaceResponseSchema>

export const PaginationTokenSchema = z
  .string()
  .meta({ description: 'A token used to access the next page in a paginated result set.' })
  .meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const RuleGroupsNamespaceSummarySchema = z
  .object({
    arn: z.intersection(
      RuleGroupsNamespaceArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the rule groups namespace was created.' }),
    ),
    modifiedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the rule groups namespace was modified.' }),
    ),
    name: z.intersection(
      RuleGroupsNamespaceNameSchema,
      z.any().meta({ description: 'The rule groups namespace name.' }),
    ),
    status: z.intersection(
      RuleGroupsNamespaceStatusSchema,
      z.any().meta({ description: 'The status of rule groups namespace.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of this rule groups namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a summary of the rule groups namespace.' })
  .meta({ ref: 'RuleGroupsNamespaceSummary' })

export type RuleGroupsNamespaceSummary = z.infer<typeof RuleGroupsNamespaceSummarySchema>

export const RuleGroupsNamespaceSummaryListSchema = z
  .array(RuleGroupsNamespaceSummarySchema)
  .meta({ description: 'A list of rule groups namespace summary.' })
  .meta({ ref: 'RuleGroupsNamespaceSummaryList' })

export type RuleGroupsNamespaceSummaryList = z.infer<typeof RuleGroupsNamespaceSummaryListSchema>

export const ListRuleGroupsNamespacesResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description: 'Pagination token to use when requesting the next page in this list.',
          }),
      )
      .exactOptional(),
    ruleGroupsNamespaces: z.intersection(
      RuleGroupsNamespaceSummaryListSchema,
      z.any().meta({ description: 'The list of the selected rule groups namespaces.' }),
    ),
  })
  .meta({ description: 'Represents the output of a ListRuleGroupsNamespaces operation.' })
  .meta({ ref: 'ListRuleGroupsNamespacesResponse' })

export type ListRuleGroupsNamespacesResponse = z.infer<
  typeof ListRuleGroupsNamespacesResponseSchema
>

export const ListTagsForResourceResponseSchema = z
  .object({ tags: TagMapSchema.exactOptional() })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const WorkspaceSummarySchema = z
  .object({
    alias: z
      .intersection(WorkspaceAliasSchema, z.any().meta({ description: 'Alias of this workspace.' }))
      .exactOptional(),
    arn: z.intersection(
      WorkspaceArnSchema,
      z.any().meta({ description: 'The AmazonResourceName of this workspace.' }),
    ),
    createdAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the workspace was created.' }),
    ),
    status: z.intersection(
      WorkspaceStatusSchema,
      z.any().meta({ description: 'The status of this workspace.' }),
    ),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of this workspace.' }))
      .exactOptional(),
    workspaceId: z.intersection(
      WorkspaceIdSchema,
      z.any().meta({ description: 'Unique string identifying this workspace.' }),
    ),
  })
  .meta({ description: 'Represents a summary of the properties of a workspace.' })
  .meta({ ref: 'WorkspaceSummary' })

export type WorkspaceSummary = z.infer<typeof WorkspaceSummarySchema>

export const WorkspaceSummaryListSchema = z
  .array(WorkspaceSummarySchema)
  .meta({ description: 'A list of workspace summaries.' })
  .meta({ ref: 'WorkspaceSummaryList' })

export type WorkspaceSummaryList = z.infer<typeof WorkspaceSummaryListSchema>

export const ListWorkspacesResponseSchema = z
  .object({
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description: 'Pagination token to use when requesting the next page in this list.',
          }),
      )
      .exactOptional(),
    workspaces: z.intersection(
      WorkspaceSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'The list of existing workspaces, including those undergoing creation or deletion.',
        }),
    ),
  })
  .meta({ description: 'Represents the output of a ListWorkspaces operation.' })
  .meta({ ref: 'ListWorkspacesResponse' })

export type ListWorkspacesResponse = z.infer<typeof ListWorkspacesResponseSchema>

export const PutAlertManagerDefinitionResponseSchema = z
  .object({
    status: z.intersection(
      AlertManagerDefinitionStatusSchema,
      z.any().meta({ description: 'The status of alert manager definition.' }),
    ),
  })
  .meta({ description: 'Represents the output of a PutAlertManagerDefinition operation.' })
  .meta({ ref: 'PutAlertManagerDefinitionResponse' })

export type PutAlertManagerDefinitionResponse = z.infer<
  typeof PutAlertManagerDefinitionResponseSchema
>

export const PutRuleGroupsNamespaceResponseSchema = z
  .object({
    arn: z.intersection(
      RuleGroupsNamespaceArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ),
    name: z.intersection(
      RuleGroupsNamespaceNameSchema,
      z.any().meta({ description: 'The rule groups namespace name.' }),
    ),
    status: z.intersection(
      RuleGroupsNamespaceStatusSchema,
      z.any().meta({ description: 'The status of rule groups namespace.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags of this rule groups namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the output of a PutRuleGroupsNamespace operation.' })
  .meta({ ref: 'PutRuleGroupsNamespaceResponse' })

export type PutRuleGroupsNamespaceResponse = z.infer<typeof PutRuleGroupsNamespaceResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateLoggingConfigurationResponseSchema = z
  .object({
    status: z.intersection(
      LoggingConfigurationStatusSchema,
      z.any().meta({ description: 'The status of the logging configuration.' }),
    ),
  })
  .meta({ description: 'Represents the output of an UpdateLoggingConfiguration operation.' })
  .meta({ ref: 'UpdateLoggingConfigurationResponse' })

export type UpdateLoggingConfigurationResponse = z.infer<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const IdempotencyTokenSchema = z
  .string()
  .regex(/[!-~]+/)
  .min(1)
  .max(64)
  .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
  .meta({ ref: 'IdempotencyToken' })

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const CreateAlertManagerDefinitionRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    data: z.intersection(
      AlertManagerDefinitionDataSchema,
      z.any().meta({ description: 'The alert manager definition data.' }),
    ),
  })
  .meta({ description: 'Represents the input of a CreateAlertManagerDefinition operation.' })
  .meta({ ref: 'CreateAlertManagerDefinitionRequest' })

export type CreateAlertManagerDefinitionRequest = z.infer<
  typeof CreateAlertManagerDefinitionRequestSchema
>

export const CreateLoggingConfigurationRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    logGroupArn: z.intersection(
      LogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the CW log group to which the vended log data will be published.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of a CreateLoggingConfiguration operation.' })
  .meta({ ref: 'CreateLoggingConfigurationRequest' })

export type CreateLoggingConfigurationRequest = z.infer<
  typeof CreateLoggingConfigurationRequestSchema
>

export const CreateRuleGroupsNamespaceRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    data: z.intersection(
      RuleGroupsNamespaceDataSchema,
      z.any().meta({ description: 'The namespace data that define the rule groups.' }),
    ),
    name: z.intersection(
      RuleGroupsNamespaceNameSchema,
      z.any().meta({ description: 'The rule groups namespace name.' }),
    ),
    tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({ description: 'Optional, user-provided tags for this rule groups namespace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a CreateRuleGroupsNamespace operation.' })
  .meta({ ref: 'CreateRuleGroupsNamespaceRequest' })

export type CreateRuleGroupsNamespaceRequest = z.infer<
  typeof CreateRuleGroupsNamespaceRequestSchema
>

export const CreateWorkspaceRequestSchema = z
  .object({
    alias: z
      .intersection(
        WorkspaceAliasSchema,
        z
          .any()
          .meta({
            description:
              'An optional user-assigned alias for this workspace. This alias is for user reference and does not need to be unique.',
          }),
      )
      .exactOptional(),
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Optional, user-provided tags for this workspace.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of a CreateWorkspace operation.' })
  .meta({ ref: 'CreateWorkspaceRequest' })

export type CreateWorkspaceRequest = z.infer<typeof CreateWorkspaceRequestSchema>

export const DeleteAlertManagerDefinitionRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteAlertManagerDefinition operation.' })
  .meta({ ref: 'DeleteAlertManagerDefinitionRequest' })

export type DeleteAlertManagerDefinitionRequest = z.infer<
  typeof DeleteAlertManagerDefinitionRequestSchema
>

export const DeleteLoggingConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteLoggingConfiguration operation.' })
  .meta({ ref: 'DeleteLoggingConfigurationRequest' })

export type DeleteLoggingConfigurationRequest = z.infer<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeleteRuleGroupsNamespaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteRuleGroupsNamespace operation.' })
  .meta({ ref: 'DeleteRuleGroupsNamespaceRequest' })

export type DeleteRuleGroupsNamespaceRequest = z.infer<
  typeof DeleteRuleGroupsNamespaceRequestSchema
>

export const DeleteWorkspaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteWorkspace operation.' })
  .meta({ ref: 'DeleteWorkspaceRequest' })

export type DeleteWorkspaceRequest = z.infer<typeof DeleteWorkspaceRequestSchema>

export const DescribeAlertManagerDefinitionRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeAlertManagerDefinition operation.' })
  .meta({ ref: 'DescribeAlertManagerDefinitionRequest' })

export type DescribeAlertManagerDefinitionRequest = z.infer<
  typeof DescribeAlertManagerDefinitionRequestSchema
>

export const DescribeLoggingConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeLoggingConfiguration operation.' })
  .meta({ ref: 'DescribeLoggingConfigurationRequest' })

export type DescribeLoggingConfigurationRequest = z.infer<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const DescribeRuleGroupsNamespaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeRuleGroupsNamespace operation.' })
  .meta({ ref: 'DescribeRuleGroupsNamespaceRequest' })

export type DescribeRuleGroupsNamespaceRequest = z.infer<
  typeof DescribeRuleGroupsNamespaceRequestSchema
>

export const DescribeWorkspaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeWorkspace operation.' })
  .meta({ ref: 'DescribeWorkspaceRequest' })

export type DescribeWorkspaceRequest = z.infer<typeof DescribeWorkspaceRequestSchema>

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListRuleGroupsNamespacesRequestMaxResultsInteger' })

export type ListRuleGroupsNamespacesRequestMaxResultsInteger = z.infer<
  typeof ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema
>

export const ListRuleGroupsNamespacesRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a ListRuleGroupsNamespaces operation.' })
  .meta({ ref: 'ListRuleGroupsNamespacesRequest' })

export type ListRuleGroupsNamespacesRequest = z.infer<typeof ListRuleGroupsNamespacesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWorkspacesRequestMaxResultsIntegerSchema = z
  .int()
  .min(1)
  .max(1000)
  .meta({ ref: 'ListWorkspacesRequestMaxResultsInteger' })

export type ListWorkspacesRequestMaxResultsInteger = z.infer<
  typeof ListWorkspacesRequestMaxResultsIntegerSchema
>

export const ListWorkspacesRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a ListWorkspaces operation.' })
  .meta({ ref: 'ListWorkspacesRequest' })

export type ListWorkspacesRequest = z.infer<typeof ListWorkspacesRequestSchema>

export const PutAlertManagerDefinitionRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    data: z.intersection(
      AlertManagerDefinitionDataSchema,
      z.any().meta({ description: 'The alert manager definition data.' }),
    ),
  })
  .meta({ description: 'Represents the input of a PutAlertManagerDefinition operation.' })
  .meta({ ref: 'PutAlertManagerDefinitionRequest' })

export type PutAlertManagerDefinitionRequest = z.infer<
  typeof PutAlertManagerDefinitionRequestSchema
>

export const PutRuleGroupsNamespaceRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    data: z.intersection(
      RuleGroupsNamespaceDataSchema,
      z.any().meta({ description: 'The namespace data that define the rule groups.' }),
    ),
  })
  .meta({ description: 'Represents the input of a PutRuleGroupsNamespace operation.' })
  .meta({ ref: 'PutRuleGroupsNamespaceRequest' })

export type PutRuleGroupsNamespaceRequest = z.infer<typeof PutRuleGroupsNamespaceRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z
  .object({ tags: TagMapSchema })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateLoggingConfigurationRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
    logGroupArn: z.intersection(
      LogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the CW log group to which the vended log data will be published.',
        }),
    ),
  })
  .meta({ description: 'Represents the input of an UpdateLoggingConfiguration operation.' })
  .meta({ ref: 'UpdateLoggingConfigurationRequest' })

export type UpdateLoggingConfigurationRequest = z.infer<
  typeof UpdateLoggingConfigurationRequestSchema
>

export const UpdateWorkspaceAliasRequestSchema = z
  .object({
    alias: z
      .intersection(
        WorkspaceAliasSchema,
        z.any().meta({ description: 'The new alias of the workspace.' }),
      )
      .exactOptional(),
    clientToken: z
      .intersection(
        IdempotencyTokenSchema,
        z
          .any()
          .meta({
            description:
              'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the input of an UpdateWorkspaceAlias operation.' })
  .meta({ ref: 'UpdateWorkspaceAliasRequest' })

export type UpdateWorkspaceAliasRequest = z.infer<typeof UpdateWorkspaceAliasRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
