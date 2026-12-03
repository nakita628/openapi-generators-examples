import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AlertManagerDefinitionStatusCodeSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'AlertManagerDefinitionStatusCode', description: 'State of an alert manager definition.' },
)

export type AlertManagerDefinitionStatusCode = Static<typeof AlertManagerDefinitionStatusCodeSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AlertManagerDefinitionStatusSchema = Type.Object(
  {
    statusCode: Type.Intersect([
      AlertManagerDefinitionStatusCodeSchema,
      Type.Any({ description: 'Status code of this definition.' }),
    ]),
    statusReason: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The reason for failure if any.' })]),
    ),
  },
  { ref: 'AlertManagerDefinitionStatus', description: 'Represents the status of a definition.' },
)

export type AlertManagerDefinitionStatus = Static<typeof AlertManagerDefinitionStatusSchema>

export const CreateAlertManagerDefinitionResponseSchema = Type.Object(
  {
    status: Type.Intersect([
      AlertManagerDefinitionStatusSchema,
      Type.Any({ description: 'The status of alert manager definition.' }),
    ]),
  },
  {
    ref: 'CreateAlertManagerDefinitionResponse',
    description: 'Represents the output of a CreateAlertManagerDefinition operation.',
  },
)

export type CreateAlertManagerDefinitionResponse = Static<
  typeof CreateAlertManagerDefinitionResponseSchema
>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const LoggingConfigurationStatusCodeSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'LoggingConfigurationStatusCode', description: 'State of a logging configuration.' },
)

export type LoggingConfigurationStatusCode = Static<typeof LoggingConfigurationStatusCodeSchema>

export const LoggingConfigurationStatusSchema = Type.Object(
  {
    statusCode: Type.Intersect([
      LoggingConfigurationStatusCodeSchema,
      Type.Any({ description: 'Status code of the logging configuration.' }),
    ]),
    statusReason: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The reason for failure if any.' })]),
    ),
  },
  {
    ref: 'LoggingConfigurationStatus',
    description: 'Represents the status of a logging configuration.',
  },
)

export type LoggingConfigurationStatus = Static<typeof LoggingConfigurationStatusSchema>

export const CreateLoggingConfigurationResponseSchema = Type.Object(
  {
    status: Type.Intersect([
      LoggingConfigurationStatusSchema,
      Type.Any({ description: 'The status of the logging configuration.' }),
    ]),
  },
  {
    ref: 'CreateLoggingConfigurationResponse',
    description: 'Represents the output of a CreateLoggingConfiguration operation.',
  },
)

export type CreateLoggingConfigurationResponse = Static<
  typeof CreateLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceArnSchema = Type.String({
  ref: 'RuleGroupsNamespaceArn',
  description: 'An ARN identifying a rule groups namespace.',
})

export type RuleGroupsNamespaceArn = Static<typeof RuleGroupsNamespaceArnSchema>

export const RuleGroupsNamespaceNameSchema = Type.String({
  ref: 'RuleGroupsNamespaceName',
  pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
  minLength: 1,
  maxLength: 64,
  description: 'The namespace name that the rule group belong to.',
})

export type RuleGroupsNamespaceName = Static<typeof RuleGroupsNamespaceNameSchema>

export const RuleGroupsNamespaceStatusCodeSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('CREATION_FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'RuleGroupsNamespaceStatusCode', description: 'State of a namespace.' },
)

export type RuleGroupsNamespaceStatusCode = Static<typeof RuleGroupsNamespaceStatusCodeSchema>

export const RuleGroupsNamespaceStatusSchema = Type.Object(
  {
    statusCode: Type.Intersect([
      RuleGroupsNamespaceStatusCodeSchema,
      Type.Any({ description: 'Status code of this namespace.' }),
    ]),
    statusReason: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The reason for failure if any.' })]),
    ),
  },
  { ref: 'RuleGroupsNamespaceStatus', description: 'Represents the status of a namespace.' },
)

export type RuleGroupsNamespaceStatus = Static<typeof RuleGroupsNamespaceStatusSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 0,
  maxProperties: 50,
  description: 'The list of tags assigned to the resource.',
})

export type TagMap = Static<typeof TagMapSchema>

export const CreateRuleGroupsNamespaceResponseSchema = Type.Object(
  {
    arn: Type.Intersect([
      RuleGroupsNamespaceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ]),
    name: Type.Intersect([
      RuleGroupsNamespaceNameSchema,
      Type.Any({ description: 'The rule groups namespace name.' }),
    ]),
    status: Type.Intersect([
      RuleGroupsNamespaceStatusSchema,
      Type.Any({ description: 'The status of rule groups namespace.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of this rule groups namespace.' }),
      ]),
    ),
  },
  {
    ref: 'CreateRuleGroupsNamespaceResponse',
    description: 'Represents the output of a CreateRuleGroupsNamespace operation.',
  },
)

export type CreateRuleGroupsNamespaceResponse = Static<
  typeof CreateRuleGroupsNamespaceResponseSchema
>

export const WorkspaceArnSchema = Type.String({
  ref: 'WorkspaceArn',
  description: 'An ARN identifying a Workspace.',
})

export type WorkspaceArn = Static<typeof WorkspaceArnSchema>

export const WorkspaceStatusCodeSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('CREATION_FAILED'),
  ],
  { ref: 'WorkspaceStatusCode', description: 'State of a workspace.' },
)

export type WorkspaceStatusCode = Static<typeof WorkspaceStatusCodeSchema>

export const WorkspaceStatusSchema = Type.Object(
  {
    statusCode: Type.Intersect([
      WorkspaceStatusCodeSchema,
      Type.Any({ description: 'Status code of this workspace.' }),
    ]),
  },
  { ref: 'WorkspaceStatus', description: 'Represents the status of a workspace.' },
)

export type WorkspaceStatus = Static<typeof WorkspaceStatusSchema>

export const WorkspaceIdSchema = Type.String({
  ref: 'WorkspaceId',
  pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
  minLength: 1,
  maxLength: 64,
  description: 'A workspace ID.',
})

export type WorkspaceId = Static<typeof WorkspaceIdSchema>

export const CreateWorkspaceResponseSchema = Type.Object(
  {
    arn: Type.Intersect([
      WorkspaceArnSchema,
      Type.Any({ description: 'The ARN of the workspace that was just created.' }),
    ]),
    status: Type.Intersect([
      WorkspaceStatusSchema,
      Type.Any({
        description: 'The status of the workspace that was just created (usually CREATING).',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of this workspace.' })]),
    ),
    workspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The generated ID of the workspace that was just created.' }),
    ]),
  },
  {
    ref: 'CreateWorkspaceResponse',
    description: 'Represents the output of a CreateWorkspace operation.',
  },
)

export type CreateWorkspaceResponse = Static<typeof CreateWorkspaceResponseSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AlertManagerDefinitionDataSchema = Type.String({
  ref: 'AlertManagerDefinitionData',
  description: 'The alert manager definition data.',
})

export type AlertManagerDefinitionData = Static<typeof AlertManagerDefinitionDataSchema>

export const AlertManagerDefinitionDescriptionSchema = Type.Object(
  {
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the alert manager definition was created.' }),
    ]),
    data: Type.Intersect([
      AlertManagerDefinitionDataSchema,
      Type.Any({ description: 'The alert manager definition.' }),
    ]),
    modifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the alert manager definition was modified.' }),
    ]),
    status: Type.Intersect([
      AlertManagerDefinitionStatusSchema,
      Type.Any({ description: 'The status of alert manager definition.' }),
    ]),
  },
  {
    ref: 'AlertManagerDefinitionDescription',
    description: 'Represents the properties of an alert manager definition.',
  },
)

export type AlertManagerDefinitionDescription = Static<
  typeof AlertManagerDefinitionDescriptionSchema
>

export const DescribeAlertManagerDefinitionResponseSchema = Type.Object(
  {
    alertManagerDefinition: Type.Intersect([
      AlertManagerDefinitionDescriptionSchema,
      Type.Any({
        description: "The properties of the selected workspace's alert manager definition.",
      }),
    ]),
  },
  {
    ref: 'DescribeAlertManagerDefinitionResponse',
    description: 'Represents the output of a DescribeAlertManagerDefinition operation.',
  },
)

export type DescribeAlertManagerDefinitionResponse = Static<
  typeof DescribeAlertManagerDefinitionResponseSchema
>

export const LogGroupArnSchema = Type.String({
  ref: 'LogGroupArn',
  pattern:
    '^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\\d{12}:log-group:[A-Za-z0-9\\.\\-\\_\\#/]{1,512}\\:\\*$',
})

export type LogGroupArn = Static<typeof LogGroupArnSchema>

export const LoggingConfigurationMetadataSchema = Type.Object(
  {
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the logging configuration was created.' }),
    ]),
    logGroupArn: Type.Intersect([
      LogGroupArnSchema,
      Type.Any({
        description: 'The ARN of the CW log group to which the vended log data will be published.',
      }),
    ]),
    modifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the logging configuration was modified.' }),
    ]),
    status: Type.Intersect([
      LoggingConfigurationStatusSchema,
      Type.Any({ description: 'The status of the logging configuration.' }),
    ]),
    workspace: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'The workspace where the logging configuration exists.' }),
    ]),
  },
  {
    ref: 'LoggingConfigurationMetadata',
    description: 'Represents the properties of a logging configuration metadata.',
  },
)

export type LoggingConfigurationMetadata = Static<typeof LoggingConfigurationMetadataSchema>

export const DescribeLoggingConfigurationResponseSchema = Type.Object(
  {
    loggingConfiguration: Type.Intersect([
      LoggingConfigurationMetadataSchema,
      Type.Any({
        description:
          'Metadata object containing information about the logging configuration of a workspace.',
      }),
    ]),
  },
  {
    ref: 'DescribeLoggingConfigurationResponse',
    description: 'Represents the output of a DescribeLoggingConfiguration operation.',
  },
)

export type DescribeLoggingConfigurationResponse = Static<
  typeof DescribeLoggingConfigurationResponseSchema
>

export const RuleGroupsNamespaceDataSchema = Type.String({
  ref: 'RuleGroupsNamespaceData',
  description: 'The rule groups namespace data.',
})

export type RuleGroupsNamespaceData = Static<typeof RuleGroupsNamespaceDataSchema>

export const RuleGroupsNamespaceDescriptionSchema = Type.Object(
  {
    arn: Type.Intersect([
      RuleGroupsNamespaceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the rule groups namespace was created.' }),
    ]),
    data: Type.Intersect([
      RuleGroupsNamespaceDataSchema,
      Type.Any({ description: 'The rule groups namespace data.' }),
    ]),
    modifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the rule groups namespace was modified.' }),
    ]),
    name: Type.Intersect([
      RuleGroupsNamespaceNameSchema,
      Type.Any({ description: 'The rule groups namespace name.' }),
    ]),
    status: Type.Intersect([
      RuleGroupsNamespaceStatusSchema,
      Type.Any({ description: 'The status of rule groups namespace.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of this rule groups namespace.' }),
      ]),
    ),
  },
  {
    ref: 'RuleGroupsNamespaceDescription',
    description: 'Represents a description of the rule groups namespace.',
  },
)

export type RuleGroupsNamespaceDescription = Static<typeof RuleGroupsNamespaceDescriptionSchema>

export const DescribeRuleGroupsNamespaceResponseSchema = Type.Object(
  {
    ruleGroupsNamespace: Type.Intersect([
      RuleGroupsNamespaceDescriptionSchema,
      Type.Any({ description: 'The selected rule groups namespace.' }),
    ]),
  },
  {
    ref: 'DescribeRuleGroupsNamespaceResponse',
    description: 'Represents the output of a DescribeRuleGroupsNamespace operation.',
  },
)

export type DescribeRuleGroupsNamespaceResponse = Static<
  typeof DescribeRuleGroupsNamespaceResponseSchema
>

export const WorkspaceAliasSchema = Type.String({
  ref: 'WorkspaceAlias',
  minLength: 1,
  maxLength: 100,
  description: 'A user-assigned workspace alias.',
})

export type WorkspaceAlias = Static<typeof WorkspaceAliasSchema>

export const UriSchema = Type.String({ ref: 'Uri', minLength: 1, maxLength: 1024 })

export type Uri = Static<typeof UriSchema>

export const WorkspaceDescriptionSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.Intersect([WorkspaceAliasSchema, Type.Any({ description: 'Alias of this workspace.' })]),
    ),
    arn: Type.Intersect([
      WorkspaceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of this workspace.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the workspace was created.' }),
    ]),
    prometheusEndpoint: Type.Optional(
      Type.Intersect([UriSchema, Type.Any({ description: 'Prometheus endpoint URI.' })]),
    ),
    status: Type.Intersect([
      WorkspaceStatusSchema,
      Type.Any({ description: 'The status of this workspace.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of this workspace.' })]),
    ),
    workspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'Unique string identifying this workspace.' }),
    ]),
  },
  { ref: 'WorkspaceDescription', description: 'Represents the properties of a workspace.' },
)

export type WorkspaceDescription = Static<typeof WorkspaceDescriptionSchema>

export const DescribeWorkspaceResponseSchema = Type.Object(
  {
    workspace: Type.Intersect([
      WorkspaceDescriptionSchema,
      Type.Any({ description: 'The properties of the selected workspace.' }),
    ]),
  },
  {
    ref: 'DescribeWorkspaceResponse',
    description: 'Represents the output of a DescribeWorkspace operation.',
  },
)

export type DescribeWorkspaceResponse = Static<typeof DescribeWorkspaceResponseSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  description: 'A token used to access the next page in a paginated result set.',
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const RuleGroupsNamespaceSummarySchema = Type.Object(
  {
    arn: Type.Intersect([
      RuleGroupsNamespaceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the rule groups namespace was created.' }),
    ]),
    modifiedAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the rule groups namespace was modified.' }),
    ]),
    name: Type.Intersect([
      RuleGroupsNamespaceNameSchema,
      Type.Any({ description: 'The rule groups namespace name.' }),
    ]),
    status: Type.Intersect([
      RuleGroupsNamespaceStatusSchema,
      Type.Any({ description: 'The status of rule groups namespace.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of this rule groups namespace.' }),
      ]),
    ),
  },
  {
    ref: 'RuleGroupsNamespaceSummary',
    description: 'Represents a summary of the rule groups namespace.',
  },
)

export type RuleGroupsNamespaceSummary = Static<typeof RuleGroupsNamespaceSummarySchema>

export const RuleGroupsNamespaceSummaryListSchema = Type.Array(RuleGroupsNamespaceSummarySchema, {
  ref: 'RuleGroupsNamespaceSummaryList',
  description: 'A list of rule groups namespace summary.',
})

export type RuleGroupsNamespaceSummaryList = Static<typeof RuleGroupsNamespaceSummaryListSchema>

export const ListRuleGroupsNamespacesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Pagination token to use when requesting the next page in this list.',
        }),
      ]),
    ),
    ruleGroupsNamespaces: Type.Intersect([
      RuleGroupsNamespaceSummaryListSchema,
      Type.Any({ description: 'The list of the selected rule groups namespaces.' }),
    ]),
  },
  {
    ref: 'ListRuleGroupsNamespacesResponse',
    description: 'Represents the output of a ListRuleGroupsNamespaces operation.',
  },
)

export type ListRuleGroupsNamespacesResponse = Static<typeof ListRuleGroupsNamespacesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  { tags: Type.Optional(TagMapSchema) },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const WorkspaceSummarySchema = Type.Object(
  {
    alias: Type.Optional(
      Type.Intersect([WorkspaceAliasSchema, Type.Any({ description: 'Alias of this workspace.' })]),
    ),
    arn: Type.Intersect([
      WorkspaceArnSchema,
      Type.Any({ description: 'The AmazonResourceName of this workspace.' }),
    ]),
    createdAt: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the workspace was created.' }),
    ]),
    status: Type.Intersect([
      WorkspaceStatusSchema,
      Type.Any({ description: 'The status of this workspace.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'The tags of this workspace.' })]),
    ),
    workspaceId: Type.Intersect([
      WorkspaceIdSchema,
      Type.Any({ description: 'Unique string identifying this workspace.' }),
    ]),
  },
  {
    ref: 'WorkspaceSummary',
    description: 'Represents a summary of the properties of a workspace.',
  },
)

export type WorkspaceSummary = Static<typeof WorkspaceSummarySchema>

export const WorkspaceSummaryListSchema = Type.Array(WorkspaceSummarySchema, {
  ref: 'WorkspaceSummaryList',
  description: 'A list of workspace summaries.',
})

export type WorkspaceSummaryList = Static<typeof WorkspaceSummaryListSchema>

export const ListWorkspacesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Pagination token to use when requesting the next page in this list.',
        }),
      ]),
    ),
    workspaces: Type.Intersect([
      WorkspaceSummaryListSchema,
      Type.Any({
        description:
          'The list of existing workspaces, including those undergoing creation or deletion.',
      }),
    ]),
  },
  {
    ref: 'ListWorkspacesResponse',
    description: 'Represents the output of a ListWorkspaces operation.',
  },
)

export type ListWorkspacesResponse = Static<typeof ListWorkspacesResponseSchema>

export const PutAlertManagerDefinitionResponseSchema = Type.Object(
  {
    status: Type.Intersect([
      AlertManagerDefinitionStatusSchema,
      Type.Any({ description: 'The status of alert manager definition.' }),
    ]),
  },
  {
    ref: 'PutAlertManagerDefinitionResponse',
    description: 'Represents the output of a PutAlertManagerDefinition operation.',
  },
)

export type PutAlertManagerDefinitionResponse = Static<
  typeof PutAlertManagerDefinitionResponseSchema
>

export const PutRuleGroupsNamespaceResponseSchema = Type.Object(
  {
    arn: Type.Intersect([
      RuleGroupsNamespaceArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of this rule groups namespace.' }),
    ]),
    name: Type.Intersect([
      RuleGroupsNamespaceNameSchema,
      Type.Any({ description: 'The rule groups namespace name.' }),
    ]),
    status: Type.Intersect([
      RuleGroupsNamespaceStatusSchema,
      Type.Any({ description: 'The status of rule groups namespace.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags of this rule groups namespace.' }),
      ]),
    ),
  },
  {
    ref: 'PutRuleGroupsNamespaceResponse',
    description: 'Represents the output of a PutRuleGroupsNamespace operation.',
  },
)

export type PutRuleGroupsNamespaceResponse = Static<typeof PutRuleGroupsNamespaceResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateLoggingConfigurationResponseSchema = Type.Object(
  {
    status: Type.Intersect([
      LoggingConfigurationStatusSchema,
      Type.Any({ description: 'The status of the logging configuration.' }),
    ]),
  },
  {
    ref: 'UpdateLoggingConfigurationResponse',
    description: 'Represents the output of an UpdateLoggingConfiguration operation.',
  },
)

export type UpdateLoggingConfigurationResponse = Static<
  typeof UpdateLoggingConfigurationResponseSchema
>

export const IdempotencyTokenSchema = Type.String({
  ref: 'IdempotencyToken',
  pattern: '[!-~]+',
  minLength: 1,
  maxLength: 64,
  description: 'An identifier used to ensure the idempotency of a write request.',
})

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const CreateAlertManagerDefinitionRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
    data: Type.Intersect([
      AlertManagerDefinitionDataSchema,
      Type.Any({ description: 'The alert manager definition data.' }),
    ]),
  },
  {
    ref: 'CreateAlertManagerDefinitionRequest',
    description: 'Represents the input of a CreateAlertManagerDefinition operation.',
  },
)

export type CreateAlertManagerDefinitionRequest = Static<
  typeof CreateAlertManagerDefinitionRequestSchema
>

export const CreateLoggingConfigurationRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
    logGroupArn: Type.Intersect([
      LogGroupArnSchema,
      Type.Any({
        description: 'The ARN of the CW log group to which the vended log data will be published.',
      }),
    ]),
  },
  {
    ref: 'CreateLoggingConfigurationRequest',
    description: 'Represents the input of a CreateLoggingConfiguration operation.',
  },
)

export type CreateLoggingConfigurationRequest = Static<
  typeof CreateLoggingConfigurationRequestSchema
>

export const CreateRuleGroupsNamespaceRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
    data: Type.Intersect([
      RuleGroupsNamespaceDataSchema,
      Type.Any({ description: 'The namespace data that define the rule groups.' }),
    ]),
    name: Type.Intersect([
      RuleGroupsNamespaceNameSchema,
      Type.Any({ description: 'The rule groups namespace name.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Optional, user-provided tags for this rule groups namespace.' }),
      ]),
    ),
  },
  {
    ref: 'CreateRuleGroupsNamespaceRequest',
    description: 'Represents the input of a CreateRuleGroupsNamespace operation.',
  },
)

export type CreateRuleGroupsNamespaceRequest = Static<typeof CreateRuleGroupsNamespaceRequestSchema>

export const CreateWorkspaceRequestSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.Intersect([
        WorkspaceAliasSchema,
        Type.Any({
          description:
            'An optional user-assigned alias for this workspace. This alias is for user reference and does not need to be unique.',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Optional, user-provided tags for this workspace.' }),
      ]),
    ),
  },
  {
    ref: 'CreateWorkspaceRequest',
    description: 'Represents the input of a CreateWorkspace operation.',
  },
)

export type CreateWorkspaceRequest = Static<typeof CreateWorkspaceRequestSchema>

export const DeleteAlertManagerDefinitionRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteAlertManagerDefinitionRequest',
    description: 'Represents the input of a DeleteAlertManagerDefinition operation.',
  },
)

export type DeleteAlertManagerDefinitionRequest = Static<
  typeof DeleteAlertManagerDefinitionRequestSchema
>

export const DeleteLoggingConfigurationRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteLoggingConfigurationRequest',
    description: 'Represents the input of a DeleteLoggingConfiguration operation.',
  },
)

export type DeleteLoggingConfigurationRequest = Static<
  typeof DeleteLoggingConfigurationRequestSchema
>

export const DeleteRuleGroupsNamespaceRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteRuleGroupsNamespaceRequest',
    description: 'Represents the input of a DeleteRuleGroupsNamespace operation.',
  },
)

export type DeleteRuleGroupsNamespaceRequest = Static<typeof DeleteRuleGroupsNamespaceRequestSchema>

export const DeleteWorkspaceRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteWorkspaceRequest',
    description: 'Represents the input of a DeleteWorkspace operation.',
  },
)

export type DeleteWorkspaceRequest = Static<typeof DeleteWorkspaceRequestSchema>

export const DescribeAlertManagerDefinitionRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeAlertManagerDefinitionRequest',
    description: 'Represents the input of a DescribeAlertManagerDefinition operation.',
  },
)

export type DescribeAlertManagerDefinitionRequest = Static<
  typeof DescribeAlertManagerDefinitionRequestSchema
>

export const DescribeLoggingConfigurationRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeLoggingConfigurationRequest',
    description: 'Represents the input of a DescribeLoggingConfiguration operation.',
  },
)

export type DescribeLoggingConfigurationRequest = Static<
  typeof DescribeLoggingConfigurationRequestSchema
>

export const DescribeRuleGroupsNamespaceRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeRuleGroupsNamespaceRequest',
    description: 'Represents the input of a DescribeRuleGroupsNamespace operation.',
  },
)

export type DescribeRuleGroupsNamespaceRequest = Static<
  typeof DescribeRuleGroupsNamespaceRequestSchema
>

export const DescribeWorkspaceRequestSchema = Type.Object(
  {},
  {
    ref: 'DescribeWorkspaceRequest',
    description: 'Represents the input of a DescribeWorkspace operation.',
  },
)

export type DescribeWorkspaceRequest = Static<typeof DescribeWorkspaceRequestSchema>

export const ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListRuleGroupsNamespacesRequestMaxResultsInteger',
  minimum: 1,
  maximum: 1000,
})

export type ListRuleGroupsNamespacesRequestMaxResultsInteger = Static<
  typeof ListRuleGroupsNamespacesRequestMaxResultsIntegerSchema
>

export const ListRuleGroupsNamespacesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListRuleGroupsNamespacesRequest',
    description: 'Represents the input of a ListRuleGroupsNamespaces operation.',
  },
)

export type ListRuleGroupsNamespacesRequest = Static<typeof ListRuleGroupsNamespacesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWorkspacesRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'ListWorkspacesRequestMaxResultsInteger',
  minimum: 1,
  maximum: 1000,
})

export type ListWorkspacesRequestMaxResultsInteger = Static<
  typeof ListWorkspacesRequestMaxResultsIntegerSchema
>

export const ListWorkspacesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListWorkspacesRequest',
    description: 'Represents the input of a ListWorkspaces operation.',
  },
)

export type ListWorkspacesRequest = Static<typeof ListWorkspacesRequestSchema>

export const PutAlertManagerDefinitionRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
    data: Type.Intersect([
      AlertManagerDefinitionDataSchema,
      Type.Any({ description: 'The alert manager definition data.' }),
    ]),
  },
  {
    ref: 'PutAlertManagerDefinitionRequest',
    description: 'Represents the input of a PutAlertManagerDefinition operation.',
  },
)

export type PutAlertManagerDefinitionRequest = Static<typeof PutAlertManagerDefinitionRequestSchema>

export const PutRuleGroupsNamespaceRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
    data: Type.Intersect([
      RuleGroupsNamespaceDataSchema,
      Type.Any({ description: 'The namespace data that define the rule groups.' }),
    ]),
  },
  {
    ref: 'PutRuleGroupsNamespaceRequest',
    description: 'Represents the input of a PutRuleGroupsNamespace operation.',
  },
)

export type PutRuleGroupsNamespaceRequest = Static<typeof PutRuleGroupsNamespaceRequestSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  { tags: TagMapSchema },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateLoggingConfigurationRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
    logGroupArn: Type.Intersect([
      LogGroupArnSchema,
      Type.Any({
        description: 'The ARN of the CW log group to which the vended log data will be published.',
      }),
    ]),
  },
  {
    ref: 'UpdateLoggingConfigurationRequest',
    description: 'Represents the input of an UpdateLoggingConfiguration operation.',
  },
)

export type UpdateLoggingConfigurationRequest = Static<
  typeof UpdateLoggingConfigurationRequestSchema
>

export const UpdateWorkspaceAliasRequestSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.Intersect([
        WorkspaceAliasSchema,
        Type.Any({ description: 'The new alias of the workspace.' }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        IdempotencyTokenSchema,
        Type.Any({
          description:
            'Optional, unique, case-sensitive, user-provided identifier to ensure the idempotency of the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateWorkspaceAliasRequest',
    description: 'Represents the input of an UpdateWorkspaceAlias operation.',
  },
)

export type UpdateWorkspaceAliasRequest = Static<typeof UpdateWorkspaceAliasRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
