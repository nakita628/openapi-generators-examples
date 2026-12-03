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

export const AssociateCreatedArtifactResultSchema = Type.Object(
  {},
  { ref: 'AssociateCreatedArtifactResult' },
)

export type AssociateCreatedArtifactResult = Static<typeof AssociateCreatedArtifactResultSchema>

export const ProgressUpdateStreamSchema = Type.String({
  ref: 'ProgressUpdateStream',
  pattern: '[^/:|\\000-\\037]+',
  minLength: 1,
  maxLength: 50,
})

export type ProgressUpdateStream = Static<typeof ProgressUpdateStreamSchema>

export const MigrationTaskNameSchema = Type.String({
  ref: 'MigrationTaskName',
  pattern: '[^:|]+',
  minLength: 1,
  maxLength: 256,
})

export type MigrationTaskName = Static<typeof MigrationTaskNameSchema>

export const CreatedArtifactNameSchema = Type.String({
  ref: 'CreatedArtifactName',
  pattern: 'arn:[a-z-]+:[a-z0-9-]+:(?:[a-z0-9-]+|):(?:[0-9]{12}|):.*',
  minLength: 1,
  maxLength: 1600,
})

export type CreatedArtifactName = Static<typeof CreatedArtifactNameSchema>

export const CreatedArtifactDescriptionSchema = Type.String({
  ref: 'CreatedArtifactDescription',
  pattern: '^.{0,500}$',
  minLength: 0,
  maxLength: 500,
})

export type CreatedArtifactDescription = Static<typeof CreatedArtifactDescriptionSchema>

export const CreatedArtifactSchema = Type.Object(
  {
    Name: Type.Intersect([
      CreatedArtifactNameSchema,
      Type.Any({ description: 'An ARN that uniquely identifies the result of a migration task.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        CreatedArtifactDescriptionSchema,
        Type.Any({
          description:
            'A description that can be free-form text to record additional detail about the artifact for clarity or for later reference.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreatedArtifact',
    description:
      'An ARN of the AWS cloud resource target receiving the migration (e.g., AMI, EC2 instance, RDS instance, etc.).',
  },
)

export type CreatedArtifact = Static<typeof CreatedArtifactSchema>

export const DryRunSchema = Type.Boolean({ ref: 'DryRun' })

export type DryRun = Static<typeof DryRunSchema>

export const AssociateCreatedArtifactRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream. ' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    CreatedArtifact: Type.Intersect([
      CreatedArtifactSchema,
      Type.Any({
        description:
          'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.) ',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateCreatedArtifactRequest' },
)

export type AssociateCreatedArtifactRequest = Static<typeof AssociateCreatedArtifactRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const DryRunOperationSchema = Type.Any({ ref: 'DryRunOperation' })

export type DryRunOperation = Static<typeof DryRunOperationSchema>

export const UnauthorizedOperationSchema = Type.Any({ ref: 'UnauthorizedOperation' })

export type UnauthorizedOperation = Static<typeof UnauthorizedOperationSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const HomeRegionNotSetExceptionSchema = Type.Any({ ref: 'HomeRegionNotSetException' })

export type HomeRegionNotSetException = Static<typeof HomeRegionNotSetExceptionSchema>

export const AssociateDiscoveredResourceResultSchema = Type.Object(
  {},
  { ref: 'AssociateDiscoveredResourceResult' },
)

export type AssociateDiscoveredResourceResult = Static<
  typeof AssociateDiscoveredResourceResultSchema
>

export const ConfigurationIdSchema = Type.String({
  ref: 'ConfigurationId',
  pattern: '^.{1,1600}$',
  minLength: 1,
  maxLength: 1600,
})

export type ConfigurationId = Static<typeof ConfigurationIdSchema>

export const DiscoveredResourceDescriptionSchema = Type.String({
  ref: 'DiscoveredResourceDescription',
  pattern: '^.{0,500}$',
  minLength: 0,
  maxLength: 500,
})

export type DiscoveredResourceDescription = Static<typeof DiscoveredResourceDescriptionSchema>

export const DiscoveredResourceSchema = Type.Object(
  {
    ConfigurationId: Type.Intersect([
      ConfigurationIdSchema,
      Type.Any({
        description:
          'The configurationId in Application Discovery Service that uniquely identifies the on-premise resource.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DiscoveredResourceDescriptionSchema,
        Type.Any({
          description:
            'A description that can be free-form text to record additional detail about the discovered resource for clarity or later reference.',
        }),
      ]),
    ),
  },
  {
    ref: 'DiscoveredResource',
    description: 'Object representing the on-premises resource being migrated.',
  },
)

export type DiscoveredResource = Static<typeof DiscoveredResourceSchema>

export const AssociateDiscoveredResourceRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream.' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    DiscoveredResource: Type.Intersect([
      DiscoveredResourceSchema,
      Type.Any({ description: 'Object representing a Resource.' }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateDiscoveredResourceRequest' },
)

export type AssociateDiscoveredResourceRequest = Static<
  typeof AssociateDiscoveredResourceRequestSchema
>

export const PolicyErrorExceptionSchema = Type.Any({ ref: 'PolicyErrorException' })

export type PolicyErrorException = Static<typeof PolicyErrorExceptionSchema>

export const CreateProgressUpdateStreamResultSchema = Type.Object(
  {},
  { ref: 'CreateProgressUpdateStreamResult' },
)

export type CreateProgressUpdateStreamResult = Static<typeof CreateProgressUpdateStreamResultSchema>

export const CreateProgressUpdateStreamRequestSchema = Type.Object(
  {
    ProgressUpdateStreamName: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({
        description:
          'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProgressUpdateStreamRequest' },
)

export type CreateProgressUpdateStreamRequest = Static<
  typeof CreateProgressUpdateStreamRequestSchema
>

export const DeleteProgressUpdateStreamResultSchema = Type.Object(
  {},
  { ref: 'DeleteProgressUpdateStreamResult' },
)

export type DeleteProgressUpdateStreamResult = Static<typeof DeleteProgressUpdateStreamResultSchema>

export const DeleteProgressUpdateStreamRequestSchema = Type.Object(
  {
    ProgressUpdateStreamName: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({
        description:
          'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteProgressUpdateStreamRequest' },
)

export type DeleteProgressUpdateStreamRequest = Static<
  typeof DeleteProgressUpdateStreamRequestSchema
>

export const ApplicationStatusSchema = Type.Union(
  [Type.Literal('NOT_STARTED'), Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED')],
  { ref: 'ApplicationStatus' },
)

export type ApplicationStatus = Static<typeof ApplicationStatusSchema>

export const UpdateDateTimeSchema = Type.String({ ref: 'UpdateDateTime', format: 'date-time' })

export type UpdateDateTime = Static<typeof UpdateDateTimeSchema>

export const DescribeApplicationStateResultSchema = Type.Object(
  {
    ApplicationStatus: Type.Optional(
      Type.Intersect([
        ApplicationStatusSchema,
        Type.Any({
          description: 'Status of the application - Not Started, In-Progress, Complete.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        UpdateDateTimeSchema,
        Type.Any({ description: 'The timestamp when the application status was last updated.' }),
      ]),
    ),
  },
  { ref: 'DescribeApplicationStateResult' },
)

export type DescribeApplicationStateResult = Static<typeof DescribeApplicationStateResultSchema>

export const ApplicationIdSchema = Type.String({
  ref: 'ApplicationId',
  pattern: '^.{1,1600}$',
  minLength: 1,
  maxLength: 1600,
})

export type ApplicationId = Static<typeof ApplicationIdSchema>

export const DescribeApplicationStateRequestSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      ApplicationIdSchema,
      Type.Any({
        description:
          'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
      }),
    ]),
  },
  { ref: 'DescribeApplicationStateRequest' },
)

export type DescribeApplicationStateRequest = Static<typeof DescribeApplicationStateRequestSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const StatusDetailSchema = Type.String({
  ref: 'StatusDetail',
  pattern: '^.{0,500}$',
  minLength: 0,
  maxLength: 500,
})

export type StatusDetail = Static<typeof StatusDetailSchema>

export const ProgressPercentSchema = Type.Integer({
  ref: 'ProgressPercent',
  minimum: 0,
  maximum: 100,
})

export type ProgressPercent = Static<typeof ProgressPercentSchema>

export const TaskSchema = Type.Object(
  {
    Status: Type.Intersect([
      StatusSchema,
      Type.Any({ description: 'Status of the task - Not Started, In-Progress, Complete.' }),
    ]),
    StatusDetail: Type.Optional(
      Type.Intersect([
        StatusDetailSchema,
        Type.Any({
          description:
            'Details of task status as notified by a migration tool. A tool might use this field to provide clarifying information about the status that is unique to that tool or that explains an error state.',
        }),
      ]),
    ),
    ProgressPercent: Type.Optional(
      Type.Intersect([
        ProgressPercentSchema,
        Type.Any({ description: 'Indication of the percentage completion of the task.' }),
      ]),
    ),
  },
  { ref: 'Task', description: 'Task object encapsulating task information.' },
)

export type Task = Static<typeof TaskSchema>

export const ResourceAttributeTypeSchema = Type.Union(
  [
    Type.Literal('IPV4_ADDRESS'),
    Type.Literal('IPV6_ADDRESS'),
    Type.Literal('MAC_ADDRESS'),
    Type.Literal('FQDN'),
    Type.Literal('VM_MANAGER_ID'),
    Type.Literal('VM_MANAGED_OBJECT_REFERENCE'),
    Type.Literal('VM_NAME'),
    Type.Literal('VM_PATH'),
    Type.Literal('BIOS_ID'),
    Type.Literal('MOTHERBOARD_SERIAL_NUMBER'),
  ],
  { ref: 'ResourceAttributeType' },
)

export type ResourceAttributeType = Static<typeof ResourceAttributeTypeSchema>

export const ResourceAttributeValueSchema = Type.String({
  ref: 'ResourceAttributeValue',
  pattern: '^.{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export type ResourceAttributeValue = Static<typeof ResourceAttributeValueSchema>

export const ResourceAttributeSchema = Type.Object(
  {
    Type: Type.Intersect([
      ResourceAttributeTypeSchema,
      Type.Any({ description: 'Type of resource.' }),
    ]),
    Value: Type.Intersect([
      ResourceAttributeValueSchema,
      Type.Any({ description: 'Value of the resource type.' }),
    ]),
  },
  {
    ref: 'ResourceAttribute',
    description:
      '<p>Attribute associated with a resource.</p> <p>Note the corresponding format required per type listed below:</p> <dl> <dt>IPV4</dt> <dd> <p> <code>x.x.x.x</code> </p> <p> <i>where x is an integer in the range [0,255]</i> </p> </dd> <dt>IPV6</dt> <dd> <p> <code>y : y : y : y : y : y : y : y</code> </p> <p> <i>where y is a hexadecimal between 0 and FFFF. [0, FFFF]</i> </p> </dd> <dt>MAC_ADDRESS</dt> <dd> <p> <code>^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$</code> </p> </dd> <dt>FQDN</dt> <dd> <p> <code>^[^&lt;&gt;{}\\\\\\\\/?,=\\\\p{Cntrl}]{1,256}$</code> </p> </dd> </dl>',
  },
)

export type ResourceAttribute = Static<typeof ResourceAttributeSchema>

export const LatestResourceAttributeListSchema = Type.Array(ResourceAttributeSchema, {
  ref: 'LatestResourceAttributeList',
  minItems: 0,
  maxItems: 100,
})

export type LatestResourceAttributeList = Static<typeof LatestResourceAttributeListSchema>

export const MigrationTaskSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Optional(
      Type.Intersect([
        ProgressUpdateStreamSchema,
        Type.Any({
          description: 'A name that identifies the vendor of the migration tool being used.',
        }),
      ]),
    ),
    MigrationTaskName: Type.Optional(
      Type.Intersect([
        MigrationTaskNameSchema,
        Type.Any({
          description:
            'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
        }),
      ]),
    ),
    Task: Type.Optional(
      Type.Intersect([
        TaskSchema,
        Type.Any({ description: 'Task object encapsulating task information.' }),
      ]),
    ),
    UpdateDateTime: Type.Optional(
      Type.Intersect([
        UpdateDateTimeSchema,
        Type.Any({ description: 'The timestamp when the task was gathered.' }),
      ]),
    ),
    ResourceAttributeList: Type.Optional(
      Type.Intersect([
        LatestResourceAttributeListSchema,
        Type.Any({
          description:
            'Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.',
        }),
      ]),
    ),
  },
  { ref: 'MigrationTask', description: 'Represents a migration task in a migration tool.' },
)

export type MigrationTask = Static<typeof MigrationTaskSchema>

export const DescribeMigrationTaskResultSchema = Type.Object(
  {
    MigrationTask: Type.Optional(
      Type.Intersect([
        MigrationTaskSchema,
        Type.Any({ description: 'Object encapsulating information about the migration task.' }),
      ]),
    ),
  },
  { ref: 'DescribeMigrationTaskResult' },
)

export type DescribeMigrationTaskResult = Static<typeof DescribeMigrationTaskResultSchema>

export const DescribeMigrationTaskRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream. ' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
  },
  { ref: 'DescribeMigrationTaskRequest' },
)

export type DescribeMigrationTaskRequest = Static<typeof DescribeMigrationTaskRequestSchema>

export const DisassociateCreatedArtifactResultSchema = Type.Object(
  {},
  { ref: 'DisassociateCreatedArtifactResult' },
)

export type DisassociateCreatedArtifactResult = Static<
  typeof DisassociateCreatedArtifactResultSchema
>

export const DisassociateCreatedArtifactRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream. ' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'Unique identifier that references the migration task to be disassociated with the artifact. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    CreatedArtifactName: Type.Intersect([
      CreatedArtifactNameSchema,
      Type.Any({
        description:
          'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.)',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateCreatedArtifactRequest' },
)

export type DisassociateCreatedArtifactRequest = Static<
  typeof DisassociateCreatedArtifactRequestSchema
>

export const DisassociateDiscoveredResourceResultSchema = Type.Object(
  {},
  { ref: 'DisassociateDiscoveredResourceResult' },
)

export type DisassociateDiscoveredResourceResult = Static<
  typeof DisassociateDiscoveredResourceResultSchema
>

export const DisassociateDiscoveredResourceRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream.' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    ConfigurationId: Type.Intersect([
      ConfigurationIdSchema,
      Type.Any({
        description:
          'ConfigurationId of the Application Discovery Service resource to be disassociated.',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateDiscoveredResourceRequest' },
)

export type DisassociateDiscoveredResourceRequest = Static<
  typeof DisassociateDiscoveredResourceRequestSchema
>

export const ImportMigrationTaskResultSchema = Type.Object({}, { ref: 'ImportMigrationTaskResult' })

export type ImportMigrationTaskResult = Static<typeof ImportMigrationTaskResultSchema>

export const ImportMigrationTaskRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream. &gt;' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'ImportMigrationTaskRequest' },
)

export type ImportMigrationTaskRequest = Static<typeof ImportMigrationTaskRequestSchema>

export const ApplicationStateSchema = Type.Object(
  {
    ApplicationId: Type.Optional(
      Type.Intersect([
        ApplicationIdSchema,
        Type.Any({
          description:
            'The configurationId from the Application Discovery Service that uniquely identifies an application.',
        }),
      ]),
    ),
    ApplicationStatus: Type.Optional(
      Type.Intersect([
        ApplicationStatusSchema,
        Type.Any({ description: 'The current status of an application.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        UpdateDateTimeSchema,
        Type.Any({ description: 'The timestamp when the application status was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'ApplicationState',
    description:
      'The state of an application discovered through Migration Hub import, the AWS Agentless Discovery Connector, or the AWS Application Discovery Agent.',
  },
)

export type ApplicationState = Static<typeof ApplicationStateSchema>

export const ApplicationStateListSchema = Type.Array(ApplicationStateSchema, {
  ref: 'ApplicationStateList',
  minItems: 0,
  maxItems: 1000,
})

export type ApplicationStateList = Static<typeof ApplicationStateListSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$',
  minLength: 0,
  maxLength: 2048,
})

export type Token = Static<typeof TokenSchema>

export const ListApplicationStatesResultSchema = Type.Object(
  {
    ApplicationStateList: Type.Optional(
      Type.Intersect([
        ApplicationStateListSchema,
        Type.Any({
          description: 'A list of Applications that exist in Application Discovery Service.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationStatesResult' },
)

export type ListApplicationStatesResult = Static<typeof ListApplicationStatesResultSchema>

export const ApplicationIdsSchema = Type.Array(ApplicationIdSchema, {
  ref: 'ApplicationIds',
  minItems: 1,
  maxItems: 100,
})

export type ApplicationIds = Static<typeof ApplicationIdsSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListApplicationStatesRequestSchema = Type.Object(
  {
    ApplicationIds: Type.Optional(
      Type.Intersect([
        ApplicationIdsSchema,
        Type.Any({
          description:
            'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Maximum number of results to be returned per page.' }),
      ]),
    ),
  },
  { ref: 'ListApplicationStatesRequest' },
)

export type ListApplicationStatesRequest = Static<typeof ListApplicationStatesRequestSchema>

export const CreatedArtifactListSchema = Type.Array(CreatedArtifactSchema, {
  ref: 'CreatedArtifactList',
})

export type CreatedArtifactList = Static<typeof CreatedArtifactListSchema>

export const ListCreatedArtifactsResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are more created artifacts than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
      ]),
    ),
    CreatedArtifactList: Type.Optional(
      Type.Intersect([
        CreatedArtifactListSchema,
        Type.Any({
          description:
            'List of created artifacts up to the maximum number of results specified in the request.',
        }),
      ]),
    ),
  },
  { ref: 'ListCreatedArtifactsResult' },
)

export type ListCreatedArtifactsResult = Static<typeof ListCreatedArtifactsResultSchema>

export const MaxResultsCreatedArtifactsSchema = Type.Integer({
  ref: 'MaxResultsCreatedArtifacts',
  minimum: 1,
  maximum: 10,
})

export type MaxResultsCreatedArtifacts = Static<typeof MaxResultsCreatedArtifactsSchema>

export const ListCreatedArtifactsRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream. ' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsCreatedArtifactsSchema,
        Type.Any({ description: 'Maximum number of results to be returned per page.' }),
      ]),
    ),
  },
  { ref: 'ListCreatedArtifactsRequest' },
)

export type ListCreatedArtifactsRequest = Static<typeof ListCreatedArtifactsRequestSchema>

export const DiscoveredResourceListSchema = Type.Array(DiscoveredResourceSchema, {
  ref: 'DiscoveredResourceList',
})

export type DiscoveredResourceList = Static<typeof DiscoveredResourceListSchema>

export const ListDiscoveredResourcesResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are more discovered resources than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
      ]),
    ),
    DiscoveredResourceList: Type.Optional(
      Type.Intersect([
        DiscoveredResourceListSchema,
        Type.Any({
          description:
            'Returned list of discovered resources associated with the given MigrationTask.',
        }),
      ]),
    ),
  },
  { ref: 'ListDiscoveredResourcesResult' },
)

export type ListDiscoveredResourcesResult = Static<typeof ListDiscoveredResourcesResultSchema>

export const MaxResultsResourcesSchema = Type.Integer({
  ref: 'MaxResultsResources',
  minimum: 1,
  maximum: 10,
})

export type MaxResultsResources = Static<typeof MaxResultsResourcesSchema>

export const ListDiscoveredResourcesRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream.' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsResourcesSchema,
        Type.Any({ description: 'The maximum number of results returned per page.' }),
      ]),
    ),
  },
  { ref: 'ListDiscoveredResourcesRequest' },
)

export type ListDiscoveredResourcesRequest = Static<typeof ListDiscoveredResourcesRequestSchema>

export const MigrationTaskSummarySchema = Type.Object(
  {
    ProgressUpdateStream: Type.Optional(
      Type.Intersect([
        ProgressUpdateStreamSchema,
        Type.Any({
          description:
            'An AWS resource used for access control. It should uniquely identify the migration tool as it is used for all updates made by the tool.',
        }),
      ]),
    ),
    MigrationTaskName: Type.Optional(
      Type.Intersect([
        MigrationTaskNameSchema,
        Type.Any({
          description:
            'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'Status of the task.' })]),
    ),
    ProgressPercent: Type.Optional(
      Type.Intersect([
        ProgressPercentSchema,
        Type.Any({ description: 'Indication of the percentage completion of the task.' }),
      ]),
    ),
    StatusDetail: Type.Optional(
      Type.Intersect([
        StatusDetailSchema,
        Type.Any({
          description: 'Detail information of what is being done within the overall status state.',
        }),
      ]),
    ),
    UpdateDateTime: Type.Optional(
      Type.Intersect([
        UpdateDateTimeSchema,
        Type.Any({ description: 'The timestamp when the task was gathered.' }),
      ]),
    ),
  },
  {
    ref: 'MigrationTaskSummary',
    description:
      'MigrationTaskSummary includes <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and <code>UpdateDateTime</code> for each task.',
  },
)

export type MigrationTaskSummary = Static<typeof MigrationTaskSummarySchema>

export const MigrationTaskSummaryListSchema = Type.Array(MigrationTaskSummarySchema, {
  ref: 'MigrationTaskSummaryList',
})

export type MigrationTaskSummaryList = Static<typeof MigrationTaskSummaryListSchema>

export const ListMigrationTasksResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are more migration tasks than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
      ]),
    ),
    MigrationTaskSummaryList: Type.Optional(
      Type.Intersect([
        MigrationTaskSummaryListSchema,
        Type.Any({
          description:
            "Lists the migration task's summary which includes: <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and the <code>UpdateDateTime</code> for each task.",
        }),
      ]),
    ),
  },
  { ref: 'ListMigrationTasksResult' },
)

export type ListMigrationTasksResult = Static<typeof ListMigrationTasksResultSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '^.{1,1600}$',
  minLength: 1,
  maxLength: 1600,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const ListMigrationTasksRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Value to specify how many results are returned per page.' }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'Filter migration tasks by discovered resource name.' }),
      ]),
    ),
  },
  { ref: 'ListMigrationTasksRequest' },
)

export type ListMigrationTasksRequest = Static<typeof ListMigrationTasksRequestSchema>

export const ProgressUpdateStreamSummarySchema = Type.Object(
  {
    ProgressUpdateStreamName: Type.Optional(
      Type.Intersect([
        ProgressUpdateStreamSchema,
        Type.Any({
          description:
            'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
        }),
      ]),
    ),
  },
  {
    ref: 'ProgressUpdateStreamSummary',
    description:
      'Summary of the AWS resource used for access control that is implicitly linked to your AWS account.',
  },
)

export type ProgressUpdateStreamSummary = Static<typeof ProgressUpdateStreamSummarySchema>

export const ProgressUpdateStreamSummaryListSchema = Type.Array(ProgressUpdateStreamSummarySchema, {
  ref: 'ProgressUpdateStreamSummaryList',
})

export type ProgressUpdateStreamSummaryList = Static<typeof ProgressUpdateStreamSummaryListSchema>

export const ListProgressUpdateStreamsResultSchema = Type.Object(
  {
    ProgressUpdateStreamSummaryList: Type.Optional(
      Type.Intersect([
        ProgressUpdateStreamSummaryListSchema,
        Type.Any({
          description:
            'List of progress update streams up to the max number of results passed in the input.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If there are more streams created than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
      ]),
    ),
  },
  { ref: 'ListProgressUpdateStreamsResult' },
)

export type ListProgressUpdateStreamsResult = Static<typeof ListProgressUpdateStreamsResultSchema>

export const ListProgressUpdateStreamsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'Filter to limit the maximum number of results to list per page.',
        }),
      ]),
    ),
  },
  { ref: 'ListProgressUpdateStreamsRequest' },
)

export type ListProgressUpdateStreamsRequest = Static<typeof ListProgressUpdateStreamsRequestSchema>

export const NotifyApplicationStateResultSchema = Type.Object(
  {},
  { ref: 'NotifyApplicationStateResult' },
)

export type NotifyApplicationStateResult = Static<typeof NotifyApplicationStateResultSchema>

export const NotifyApplicationStateRequestSchema = Type.Object(
  {
    ApplicationId: Type.Intersect([
      ApplicationIdSchema,
      Type.Any({
        description:
          'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
      }),
    ]),
    Status: Type.Intersect([
      ApplicationStatusSchema,
      Type.Any({ description: 'Status of the application - Not Started, In-Progress, Complete.' }),
    ]),
    UpdateDateTime: Type.Optional(
      Type.Intersect([
        UpdateDateTimeSchema,
        Type.Any({ description: 'The timestamp when the application state changed.' }),
      ]),
    ),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'NotifyApplicationStateRequest' },
)

export type NotifyApplicationStateRequest = Static<typeof NotifyApplicationStateRequestSchema>

export const NotifyMigrationTaskStateResultSchema = Type.Object(
  {},
  { ref: 'NotifyMigrationTaskStateResult' },
)

export type NotifyMigrationTaskStateResult = Static<typeof NotifyMigrationTaskStateResultSchema>

export const NextUpdateSecondsSchema = Type.Integer({ ref: 'NextUpdateSeconds', minimum: 0 })

export type NextUpdateSeconds = Static<typeof NextUpdateSecondsSchema>

export const NotifyMigrationTaskStateRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream. ' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    Task: Type.Intersect([
      TaskSchema,
      Type.Any({ description: "Information about the task's progress and status." }),
    ]),
    UpdateDateTime: Type.Intersect([
      UpdateDateTimeSchema,
      Type.Any({ description: 'The timestamp when the task was gathered.' }),
    ]),
    NextUpdateSeconds: Type.Intersect([
      NextUpdateSecondsSchema,
      Type.Any({
        description:
          'Number of seconds after the UpdateDateTime within which the Migration Hub can expect an update. If Migration Hub does not receive an update within the specified interval, then the migration task will be considered stale.',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'NotifyMigrationTaskStateRequest' },
)

export type NotifyMigrationTaskStateRequest = Static<typeof NotifyMigrationTaskStateRequestSchema>

export const PutResourceAttributesResultSchema = Type.Object(
  {},
  { ref: 'PutResourceAttributesResult' },
)

export type PutResourceAttributesResult = Static<typeof PutResourceAttributesResultSchema>

export const ResourceAttributeListSchema = Type.Array(ResourceAttributeSchema, {
  ref: 'ResourceAttributeList',
  minItems: 1,
  maxItems: 100,
})

export type ResourceAttributeList = Static<typeof ResourceAttributeListSchema>

export const PutResourceAttributesRequestSchema = Type.Object(
  {
    ProgressUpdateStream: Type.Intersect([
      ProgressUpdateStreamSchema,
      Type.Any({ description: 'The name of the ProgressUpdateStream. ' }),
    ]),
    MigrationTaskName: Type.Intersect([
      MigrationTaskNameSchema,
      Type.Any({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
    ]),
    ResourceAttributeList: Type.Intersect([
      ResourceAttributeListSchema,
      Type.Any({
        description:
          '<p>Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.</p> <note> <p>Takes the object array of <code>ResourceAttribute</code> where the <code>Type</code> field is reserved for the following values: <code>IPV4_ADDRESS | IPV6_ADDRESS | MAC_ADDRESS | FQDN | VM_MANAGER_ID | VM_MANAGED_OBJECT_REFERENCE | VM_NAME | VM_PATH | BIOS_ID | MOTHERBOARD_SERIAL_NUMBER</code> where the identifying value can be a string up to 256 characters.</p> </note> <important> <ul> <li> <p>If any "VM" related value is set for a <code>ResourceAttribute</code> object, it is required that <code>VM_MANAGER_ID</code>, as a minimum, is always set. If <code>VM_MANAGER_ID</code> is not set, then all "VM" fields will be discarded and "VM" fields will not be used for matching the migration task to a server in Application Discovery Service repository. See the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/API_PutResourceAttributes.html#API_PutResourceAttributes_Examples">Example</a> section below for a use case of specifying "VM" related values.</p> </li> <li> <p> If a server you are trying to match has multiple IP or MAC addresses, you should provide as many as you know in separate type/value pairs passed to the <code>ResourceAttributeList</code> parameter to maximize the chances of matching.</p> </li> </ul> </important>',
      }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        DryRunSchema,
        Type.Any({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
      ]),
    ),
  },
  { ref: 'PutResourceAttributesRequest' },
)

export type PutResourceAttributesRequest = Static<typeof PutResourceAttributesRequestSchema>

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
