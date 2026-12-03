import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlertManagerDefinitionStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'])
  .meta({ description: 'State of an alert manager definition.' })

export type AlertManagerDefinitionStatusCode = z.infer<
  typeof AlertManagerDefinitionStatusCodeSchema
>

export const StringSchema = z.string()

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

export type AlertManagerDefinitionStatus = z.infer<typeof AlertManagerDefinitionStatusSchema>

export const CreateAlertManagerDefinitionResponseSchema = z
  .object({
    status: z.intersection(
      AlertManagerDefinitionStatusSchema,
      z.any().meta({ description: 'The status of alert manager definition.' }),
    ),
  })
  .meta({ description: 'Represents the output of a CreateAlertManagerDefinition operation.' })

export type CreateAlertManagerDefinitionResponse = z.infer<
  typeof CreateAlertManagerDefinitionResponseSchema
>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const LoggingConfigurationStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'])
  .meta({ description: 'State of a logging configuration.' })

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

export type LoggingConfigurationStatus = z.infer<typeof LoggingConfigurationStatusSchema>

export const CreateLoggingConfigurationResponseSchema = z
  .object({
    status: z.intersection(
      LoggingConfigurationStatusSchema,
      z.any().meta({ description: 'The status of the logging configuration.' }),
    ),
  })
  .meta({ description: 'Represents the output of a CreateLoggingConfiguration operation.' })

export type CreateLoggingConfigurationResponse = z.infer<
  typeof CreateLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceArnSchema = z
  .string()
  .meta({ description: 'An ARN identifying a rule groups namespace.' })

export type RuleGroupsNamespaceArn = z.infer<typeof RuleGroupsNamespaceArnSchema>

export const RuleGroupsNamespaceNameSchema = z
  .string()
  .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .min(1)
  .max(64)
  .meta({ description: 'The namespace name that the rule group belong to.' })

export type RuleGroupsNamespaceName = z.infer<typeof RuleGroupsNamespaceNameSchema>

export const RuleGroupsNamespaceStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED', 'UPDATE_FAILED'])
  .meta({ description: 'State of a namespace.' })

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

export type RuleGroupsNamespaceStatus = z.infer<typeof RuleGroupsNamespaceStatusSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagMapSchema = z
  .record(z.string(), TagValueSchema)
  .meta({ description: 'The list of tags assigned to the resource.' })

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

export type CreateRuleGroupsNamespaceResponse = z.infer<
  typeof CreateRuleGroupsNamespaceResponseSchema
>

export const WorkspaceArnSchema = z
  .string()
  .meta({ description: 'An ARN identifying a Workspace.' })

export type WorkspaceArn = z.infer<typeof WorkspaceArnSchema>

export const WorkspaceStatusCodeSchema = z
  .enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING', 'CREATION_FAILED'])
  .meta({ description: 'State of a workspace.' })

export type WorkspaceStatusCode = z.infer<typeof WorkspaceStatusCodeSchema>

export const WorkspaceStatusSchema = z
  .object({
    statusCode: z.intersection(
      WorkspaceStatusCodeSchema,
      z.any().meta({ description: 'Status code of this workspace.' }),
    ),
  })
  .meta({ description: 'Represents the status of a workspace.' })

export type WorkspaceStatus = z.infer<typeof WorkspaceStatusSchema>

export const WorkspaceIdSchema = z
  .string()
  .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
  .min(1)
  .max(64)
  .meta({ description: 'A workspace ID.' })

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

export type CreateWorkspaceResponse = z.infer<typeof CreateWorkspaceResponseSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AlertManagerDefinitionDataSchema = z
  .string()
  .meta({ description: 'The alert manager definition data.' })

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

export type DescribeAlertManagerDefinitionResponse = z.infer<
  typeof DescribeAlertManagerDefinitionResponseSchema
>

export const LogGroupArnSchema = z
  .string()
  .regex(/^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/)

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

export type DescribeLoggingConfigurationResponse = z.infer<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceDataSchema = z
  .string()
  .meta({ description: 'The rule groups namespace data.' })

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

export type RuleGroupsNamespaceDescription = z.infer<typeof RuleGroupsNamespaceDescriptionSchema>

export const DescribeRuleGroupsNamespaceResponseSchema = z
  .object({
    ruleGroupsNamespace: z.intersection(
      RuleGroupsNamespaceDescriptionSchema,
      z.any().meta({ description: 'The selected rule groups namespace.' }),
    ),
  })
  .meta({ description: 'Represents the output of a DescribeRuleGroupsNamespace operation.' })

export type DescribeRuleGroupsNamespaceResponse = z.infer<
  typeof DescribeRuleGroupsNamespaceResponseSchema
>

export const WorkspaceAliasSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ description: 'A user-assigned workspace alias.' })

export type WorkspaceAlias = z.infer<typeof WorkspaceAliasSchema>

export const UriSchema = z.string().min(1).max(1024)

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

export type WorkspaceDescription = z.infer<typeof WorkspaceDescriptionSchema>

export const DescribeWorkspaceResponseSchema = z
  .object({
    workspace: z.intersection(
      WorkspaceDescriptionSchema,
      z.any().meta({ description: 'The properties of the selected workspace.' }),
    ),
  })
  .meta({ description: 'Represents the output of a DescribeWorkspace operation.' })

export type DescribeWorkspaceResponse = z.infer<typeof DescribeWorkspaceResponseSchema>

export const PaginationTokenSchema = z
  .string()
  .meta({ description: 'A token used to access the next page in a paginated result set.' })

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

export type RuleGroupsNamespaceSummary = z.infer<typeof RuleGroupsNamespaceSummarySchema>

export const RuleGroupsNamespaceSummaryListSchema = z
  .array(RuleGroupsNamespaceSummarySchema)
  .meta({ description: 'A list of rule groups namespace summary.' })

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

export type ListRuleGroupsNamespacesResponse = z.infer<
  typeof ListRuleGroupsNamespacesResponseSchema
>

export const ListTagsForResourceResponseSchema = z.object({ tags: TagMapSchema.exactOptional() })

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

export type WorkspaceSummary = z.infer<typeof WorkspaceSummarySchema>

export const WorkspaceSummaryListSchema = z
  .array(WorkspaceSummarySchema)
  .meta({ description: 'A list of workspace summaries.' })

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

export type ListWorkspacesResponse = z.infer<typeof ListWorkspacesResponseSchema>

export const PutAlertManagerDefinitionResponseSchema = z
  .object({
    status: z.intersection(
      AlertManagerDefinitionStatusSchema,
      z.any().meta({ description: 'The status of alert manager definition.' }),
    ),
  })
  .meta({ description: 'Represents the output of a PutAlertManagerDefinition operation.' })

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

export type PutRuleGroupsNamespaceResponse = z.infer<typeof PutRuleGroupsNamespaceResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateLoggingConfigurationResponseSchema = z
  .object({
    status: z.intersection(
      LoggingConfigurationStatusSchema,
      z.any().meta({ description: 'The status of the logging configuration.' }),
    ),
  })
  .meta({ description: 'Represents the output of an UpdateLoggingConfiguration operation.' })

export type UpdateLoggingConfigurationResponse = z.infer<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const IdempotencyTokenSchema = z
  .string()
  .regex(/[!-~]+/)
  .min(1)
  .max(64)
  .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })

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

export type CreateWorkspaceRequest = z.infer<typeof CreateWorkspaceRequestSchema>

export const DeleteAlertManagerDefinitionRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteAlertManagerDefinition operation.' })

export type DeleteAlertManagerDefinitionRequest = z.infer<
  typeof DeleteAlertManagerDefinitionRequestSchema
>

export const DeleteLoggingConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteLoggingConfiguration operation.' })

export type DeleteLoggingConfigurationRequest = z.infer<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeleteRuleGroupsNamespaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteRuleGroupsNamespace operation.' })

export type DeleteRuleGroupsNamespaceRequest = z.infer<
  typeof DeleteRuleGroupsNamespaceRequestSchema
>

export const DeleteWorkspaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DeleteWorkspace operation.' })

export type DeleteWorkspaceRequest = z.infer<typeof DeleteWorkspaceRequestSchema>

export const DescribeAlertManagerDefinitionRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeAlertManagerDefinition operation.' })

export type DescribeAlertManagerDefinitionRequest = z.infer<
  typeof DescribeAlertManagerDefinitionRequestSchema
>

export const DescribeLoggingConfigurationRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeLoggingConfiguration operation.' })

export type DescribeLoggingConfigurationRequest = z.infer<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const DescribeRuleGroupsNamespaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeRuleGroupsNamespace operation.' })

export type DescribeRuleGroupsNamespaceRequest = z.infer<
  typeof DescribeRuleGroupsNamespaceRequestSchema
>

export const DescribeWorkspaceRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a DescribeWorkspace operation.' })

export type DescribeWorkspaceRequest = z.infer<typeof DescribeWorkspaceRequestSchema>

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = z.int().min(1).max(1000)

export type ListRuleGroupsNamespacesRequestMaxResultsInteger = z.infer<
  typeof ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema
>

export const ListRuleGroupsNamespacesRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a ListRuleGroupsNamespaces operation.' })

export type ListRuleGroupsNamespacesRequest = z.infer<typeof ListRuleGroupsNamespacesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWorkspacesRequestMaxResultsIntegerSchema = z.int().min(1).max(1000)

export type ListWorkspacesRequestMaxResultsInteger = z.infer<
  typeof ListWorkspacesRequestMaxResultsIntegerSchema
>

export const ListWorkspacesRequestSchema = z
  .object({})
  .meta({ description: 'Represents the input of a ListWorkspaces operation.' })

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

export type PutRuleGroupsNamespaceRequest = z.infer<typeof PutRuleGroupsNamespaceRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z.object({ tags: TagMapSchema })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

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

export type UpdateWorkspaceAliasRequest = z.infer<typeof UpdateWorkspaceAliasRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAlertManagerDefinitionResponseSchema,
})

export const putWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
    data: z.string().meta({ description: 'The alert manager definition data.' }),
  }),
  response: PutAlertManagerDefinitionResponseSchema,
})

export const postWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
    data: z.string().meta({ description: 'The alert manager definition data.' }),
  }),
  response: CreateAlertManagerDefinitionResponseSchema,
})

export const deleteWorkspacesWorkspaceIdAlertmanagerDefinitionHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeLoggingConfigurationResponseSchema,
})

export const putWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
    logGroupArn: z
      .string()
      .regex(
        /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
      )
      .meta({
        description: 'The ARN of the CW log group to which the vended log data will be published.',
      }),
  }),
  response: UpdateLoggingConfigurationResponseSchema,
})

export const postWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
    logGroupArn: z
      .string()
      .regex(
        /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
      )
      .meta({
        description: 'The ARN of the CW log group to which the vended log data will be published.',
      }),
  }),
  response: CreateLoggingConfigurationResponseSchema,
})

export const deleteWorkspacesWorkspaceIdLoggingHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getWorkspacesWorkspaceIdRulegroupsnamespacesHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  query: z.object({
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    name: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'The namespace name that the rule group belong to.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'A token used to access the next page in a paginated result set.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListRuleGroupsNamespacesResponseSchema,
})

export const postWorkspacesWorkspaceIdRulegroupsnamespacesHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
    data: z.string().meta({ description: 'The rule groups namespace data.' }),
    name: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'The namespace name that the rule group belong to.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The list of tags assigned to the resource.' })
      .exactOptional(),
  }),
  response: CreateRuleGroupsNamespaceResponseSchema,
})

export const getWorkspacesHandler = defineHandler({
  query: z.object({
    alias: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'A user-assigned workspace alias.' })
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    nextToken: z
      .string()
      .meta({ description: 'A token used to access the next page in a paginated result set.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListWorkspacesResponseSchema,
})

export const postWorkspacesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    alias: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'A user-assigned workspace alias.' })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The list of tags assigned to the resource.' })
      .exactOptional(),
  }),
  response: CreateWorkspaceResponseSchema,
})

export const getWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'The namespace name that the rule group belong to.' }),
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeRuleGroupsNamespaceResponseSchema,
})

export const putWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'The namespace name that the rule group belong to.' }),
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
    data: z.string().meta({ description: 'The rule groups namespace data.' }),
  }),
  response: PutRuleGroupsNamespaceResponseSchema,
})

export const deleteWorkspacesWorkspaceIdRulegroupsnamespacesNameHandler = defineHandler({
  param: z.object({
    name: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'The namespace name that the rule group belong to.' }),
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeWorkspaceResponseSchema,
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  query: z.object({
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postWorkspacesWorkspaceIdAliasHandler = defineHandler({
  param: z.object({
    workspaceId: z
      .string()
      .regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/)
      .min(1)
      .max(64)
      .meta({ description: 'A workspace ID.' }),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    alias: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'A user-assigned workspace alias.' })
      .exactOptional(),
    clientToken: z
      .string()
      .regex(/[!-~]+/)
      .min(1)
      .max(64)
      .meta({ description: 'An identifier used to ensure the idempotency of a write request.' })
      .exactOptional(),
  }),
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'The list of tags assigned to the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
