import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateCreatedArtifactResultSchema = v.partial(v.object({}))

export type AssociateCreatedArtifactResult = v.InferOutput<
  typeof AssociateCreatedArtifactResultSchema
>

export const ProgressUpdateStreamSchema = v.pipe(
  v.string(),
  v.regex(/[^\/:|\000-\037]+/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type ProgressUpdateStream = v.InferOutput<typeof ProgressUpdateStreamSchema>

export const MigrationTaskNameSchema = v.pipe(
  v.string(),
  v.regex(/[^:|]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MigrationTaskName = v.InferOutput<typeof MigrationTaskNameSchema>

export const CreatedArtifactNameSchema = v.pipe(
  v.string(),
  v.regex(/arn:[a-z-]+:[a-z0-9-]+:(?:[a-z0-9-]+|):(?:[0-9]{12}|):.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type CreatedArtifactName = v.InferOutput<typeof CreatedArtifactNameSchema>

export const CreatedArtifactDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^.{0,500}$/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type CreatedArtifactDescription = v.InferOutput<typeof CreatedArtifactDescriptionSchema>

export const CreatedArtifactSchema = v.pipe(
  v.object({
    Name: v.intersect([
      CreatedArtifactNameSchema,
      v.pipe(
        v.any(),
        v.description('An ARN that uniquely identifies the result of a migration task.'),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        CreatedArtifactDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description that can be free-form text to record additional detail about the artifact for clarity or for later reference.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An ARN of the AWS cloud resource target receiving the migration (e.g., AMI, EC2 instance, RDS instance, etc.).',
  ),
)

export type CreatedArtifact = v.InferOutput<typeof CreatedArtifactSchema>

export const DryRunSchema = v.boolean()

export type DryRun = v.InferOutput<typeof DryRunSchema>

export const AssociateCreatedArtifactRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. ')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  CreatedArtifact: v.intersect([
    CreatedArtifactSchema,
    v.pipe(
      v.any(),
      v.description(
        'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.) ',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type AssociateCreatedArtifactRequest = v.InferOutput<
  typeof AssociateCreatedArtifactRequestSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerErrorSchema = v.any()

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const DryRunOperationSchema = v.any()

export type DryRunOperation = v.InferOutput<typeof DryRunOperationSchema>

export const UnauthorizedOperationSchema = v.any()

export type UnauthorizedOperation = v.InferOutput<typeof UnauthorizedOperationSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const HomeRegionNotSetExceptionSchema = v.any()

export type HomeRegionNotSetException = v.InferOutput<typeof HomeRegionNotSetExceptionSchema>

export const AssociateDiscoveredResourceResultSchema = v.partial(v.object({}))

export type AssociateDiscoveredResourceResult = v.InferOutput<
  typeof AssociateDiscoveredResourceResultSchema
>

export const ConfigurationIdSchema = v.pipe(
  v.string(),
  v.regex(/^.{1,1600}$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ConfigurationId = v.InferOutput<typeof ConfigurationIdSchema>

export const DiscoveredResourceDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^.{0,500}$/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type DiscoveredResourceDescription = v.InferOutput<
  typeof DiscoveredResourceDescriptionSchema
>

export const DiscoveredResourceSchema = v.pipe(
  v.object({
    ConfigurationId: v.intersect([
      ConfigurationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configurationId in Application Discovery Service that uniquely identifies the on-premise resource.',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DiscoveredResourceDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description that can be free-form text to record additional detail about the discovered resource for clarity or later reference.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Object representing the on-premises resource being migrated.'),
)

export type DiscoveredResource = v.InferOutput<typeof DiscoveredResourceSchema>

export const AssociateDiscoveredResourceRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream.')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  DiscoveredResource: v.intersect([
    DiscoveredResourceSchema,
    v.pipe(v.any(), v.description('Object representing a Resource.')),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type AssociateDiscoveredResourceRequest = v.InferOutput<
  typeof AssociateDiscoveredResourceRequestSchema
>

export const PolicyErrorExceptionSchema = v.any()

export type PolicyErrorException = v.InferOutput<typeof PolicyErrorExceptionSchema>

export const CreateProgressUpdateStreamResultSchema = v.partial(v.object({}))

export type CreateProgressUpdateStreamResult = v.InferOutput<
  typeof CreateProgressUpdateStreamResultSchema
>

export const CreateProgressUpdateStreamRequestSchema = v.object({
  ProgressUpdateStreamName: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type CreateProgressUpdateStreamRequest = v.InferOutput<
  typeof CreateProgressUpdateStreamRequestSchema
>

export const DeleteProgressUpdateStreamResultSchema = v.partial(v.object({}))

export type DeleteProgressUpdateStreamResult = v.InferOutput<
  typeof DeleteProgressUpdateStreamResultSchema
>

export const DeleteProgressUpdateStreamRequestSchema = v.object({
  ProgressUpdateStreamName: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type DeleteProgressUpdateStreamRequest = v.InferOutput<
  typeof DeleteProgressUpdateStreamRequestSchema
>

export const ApplicationStatusSchema = v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'])

export type ApplicationStatus = v.InferOutput<typeof ApplicationStatusSchema>

export const UpdateDateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type UpdateDateTime = v.InferOutput<typeof UpdateDateTimeSchema>

export const DescribeApplicationStateResultSchema = v.partial(
  v.object({
    ApplicationStatus: v.intersect([
      ApplicationStatusSchema,
      v.pipe(
        v.any(),
        v.description('Status of the application - Not Started, In-Progress, Complete.'),
      ),
    ]),
    LastUpdatedTime: v.intersect([
      UpdateDateTimeSchema,
      v.pipe(v.any(), v.description('The timestamp when the application status was last updated.')),
    ]),
  }),
)

export type DescribeApplicationStateResult = v.InferOutput<
  typeof DescribeApplicationStateResultSchema
>

export const ApplicationIdSchema = v.pipe(
  v.string(),
  v.regex(/^.{1,1600}$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const DescribeApplicationStateRequestSchema = v.object({
  ApplicationId: v.intersect([
    ApplicationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
      ),
    ),
  ]),
})

export type DescribeApplicationStateRequest = v.InferOutput<
  typeof DescribeApplicationStateRequestSchema
>

export const StatusSchema = v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'FAILED', 'COMPLETED'])

export type Status = v.InferOutput<typeof StatusSchema>

export const StatusDetailSchema = v.pipe(
  v.string(),
  v.regex(/^.{0,500}$/),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type StatusDetail = v.InferOutput<typeof StatusDetailSchema>

export const ProgressPercentSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type ProgressPercent = v.InferOutput<typeof ProgressPercentSchema>

export const TaskSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StatusSchema,
      v.pipe(v.any(), v.description('Status of the task - Not Started, In-Progress, Complete.')),
    ]),
    StatusDetail: v.optional(
      v.intersect([
        StatusDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details of task status as notified by a migration tool. A tool might use this field to provide clarifying information about the status that is unique to that tool or that explains an error state.',
          ),
        ),
      ]),
    ),
    ProgressPercent: v.optional(
      v.intersect([
        ProgressPercentSchema,
        v.pipe(v.any(), v.description('Indication of the percentage completion of the task.')),
      ]),
    ),
  }),
  v.description('Task object encapsulating task information.'),
)

export type Task = v.InferOutput<typeof TaskSchema>

export const ResourceAttributeTypeSchema = v.picklist([
  'IPV4_ADDRESS',
  'IPV6_ADDRESS',
  'MAC_ADDRESS',
  'FQDN',
  'VM_MANAGER_ID',
  'VM_MANAGED_OBJECT_REFERENCE',
  'VM_NAME',
  'VM_PATH',
  'BIOS_ID',
  'MOTHERBOARD_SERIAL_NUMBER',
])

export type ResourceAttributeType = v.InferOutput<typeof ResourceAttributeTypeSchema>

export const ResourceAttributeValueSchema = v.pipe(
  v.string(),
  v.regex(/^.{1,256}$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceAttributeValue = v.InferOutput<typeof ResourceAttributeValueSchema>

export const ResourceAttributeSchema = v.pipe(
  v.object({
    Type: v.intersect([
      ResourceAttributeTypeSchema,
      v.pipe(v.any(), v.description('Type of resource.')),
    ]),
    Value: v.intersect([
      ResourceAttributeValueSchema,
      v.pipe(v.any(), v.description('Value of the resource type.')),
    ]),
  }),
  v.description(
    '<p>Attribute associated with a resource.</p> <p>Note the corresponding format required per type listed below:</p> <dl> <dt>IPV4</dt> <dd> <p> <code>x.x.x.x</code> </p> <p> <i>where x is an integer in the range [0,255]</i> </p> </dd> <dt>IPV6</dt> <dd> <p> <code>y : y : y : y : y : y : y : y</code> </p> <p> <i>where y is a hexadecimal between 0 and FFFF. [0, FFFF]</i> </p> </dd> <dt>MAC_ADDRESS</dt> <dd> <p> <code>^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$</code> </p> </dd> <dt>FQDN</dt> <dd> <p> <code>^[^&lt;&gt;{}\\\\\\\\/?,=\\\\p{Cntrl}]{1,256}$</code> </p> </dd> </dl>',
  ),
)

export type ResourceAttribute = v.InferOutput<typeof ResourceAttributeSchema>

export const LatestResourceAttributeListSchema = v.pipe(
  v.array(ResourceAttributeSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type LatestResourceAttributeList = v.InferOutput<typeof LatestResourceAttributeListSchema>

export const MigrationTaskSchema = v.pipe(
  v.partial(
    v.object({
      ProgressUpdateStream: v.intersect([
        ProgressUpdateStreamSchema,
        v.pipe(
          v.any(),
          v.description('A name that identifies the vendor of the migration tool being used.'),
        ),
      ]),
      MigrationTaskName: v.intersect([
        MigrationTaskNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
          ),
        ),
      ]),
      Task: v.intersect([
        TaskSchema,
        v.pipe(v.any(), v.description('Task object encapsulating task information.')),
      ]),
      UpdateDateTime: v.intersect([
        UpdateDateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the task was gathered.')),
      ]),
      ResourceAttributeList: v.intersect([
        LatestResourceAttributeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents a migration task in a migration tool.'),
)

export type MigrationTask = v.InferOutput<typeof MigrationTaskSchema>

export const DescribeMigrationTaskResultSchema = v.partial(
  v.object({
    MigrationTask: v.intersect([
      MigrationTaskSchema,
      v.pipe(v.any(), v.description('Object encapsulating information about the migration task.')),
    ]),
  }),
)

export type DescribeMigrationTaskResult = v.InferOutput<typeof DescribeMigrationTaskResultSchema>

export const DescribeMigrationTaskRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. ')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
})

export type DescribeMigrationTaskRequest = v.InferOutput<typeof DescribeMigrationTaskRequestSchema>

export const DisassociateCreatedArtifactResultSchema = v.partial(v.object({}))

export type DisassociateCreatedArtifactResult = v.InferOutput<
  typeof DisassociateCreatedArtifactResultSchema
>

export const DisassociateCreatedArtifactRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. ')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique identifier that references the migration task to be disassociated with the artifact. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  CreatedArtifactName: v.intersect([
    CreatedArtifactNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.)',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type DisassociateCreatedArtifactRequest = v.InferOutput<
  typeof DisassociateCreatedArtifactRequestSchema
>

export const DisassociateDiscoveredResourceResultSchema = v.partial(v.object({}))

export type DisassociateDiscoveredResourceResult = v.InferOutput<
  typeof DisassociateDiscoveredResourceResultSchema
>

export const DisassociateDiscoveredResourceRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream.')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  ConfigurationId: v.intersect([
    ConfigurationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'ConfigurationId of the Application Discovery Service resource to be disassociated.',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type DisassociateDiscoveredResourceRequest = v.InferOutput<
  typeof DisassociateDiscoveredResourceRequestSchema
>

export const ImportMigrationTaskResultSchema = v.partial(v.object({}))

export type ImportMigrationTaskResult = v.InferOutput<typeof ImportMigrationTaskResultSchema>

export const ImportMigrationTaskRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. &gt;')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type ImportMigrationTaskRequest = v.InferOutput<typeof ImportMigrationTaskRequestSchema>

export const ApplicationStateSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationId: v.intersect([
        ApplicationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configurationId from the Application Discovery Service that uniquely identifies an application.',
          ),
        ),
      ]),
      ApplicationStatus: v.intersect([
        ApplicationStatusSchema,
        v.pipe(v.any(), v.description('The current status of an application.')),
      ]),
      LastUpdatedTime: v.intersect([
        UpdateDateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp when the application status was last updated.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The state of an application discovered through Migration Hub import, the AWS Agentless Discovery Connector, or the AWS Application Discovery Agent.',
  ),
)

export type ApplicationState = v.InferOutput<typeof ApplicationStateSchema>

export const ApplicationStateListSchema = v.pipe(
  v.array(ApplicationStateSchema),
  v.minLength(0),
  v.maxLength(1000),
)

export type ApplicationStateList = v.InferOutput<typeof ApplicationStateListSchema>

export const TokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/),
  v.minCodePoints(0),
  v.maxCodePoints(2048),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const ListApplicationStatesResultSchema = v.partial(
  v.object({
    ApplicationStateList: v.intersect([
      ApplicationStateListSchema,
      v.pipe(
        v.any(),
        v.description('A list of Applications that exist in Application Discovery Service.'),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
  }),
)

export type ListApplicationStatesResult = v.InferOutput<typeof ListApplicationStatesResultSchema>

export const ApplicationIdsSchema = v.pipe(
  v.array(ApplicationIdSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ApplicationIds = v.InferOutput<typeof ApplicationIdsSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListApplicationStatesRequestSchema = v.partial(
  v.object({
    ApplicationIds: v.intersect([
      ApplicationIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('Maximum number of results to be returned per page.')),
    ]),
  }),
)

export type ListApplicationStatesRequest = v.InferOutput<typeof ListApplicationStatesRequestSchema>

export const CreatedArtifactListSchema = v.array(CreatedArtifactSchema)

export type CreatedArtifactList = v.InferOutput<typeof CreatedArtifactListSchema>

export const ListCreatedArtifactsResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more created artifacts than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        ),
      ),
    ]),
    CreatedArtifactList: v.intersect([
      CreatedArtifactListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of created artifacts up to the maximum number of results specified in the request.',
        ),
      ),
    ]),
  }),
)

export type ListCreatedArtifactsResult = v.InferOutput<typeof ListCreatedArtifactsResultSchema>

export const MaxResultsCreatedArtifactsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type MaxResultsCreatedArtifacts = v.InferOutput<typeof MaxResultsCreatedArtifactsSchema>

export const ListCreatedArtifactsRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. ')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsCreatedArtifactsSchema,
      v.pipe(v.any(), v.description('Maximum number of results to be returned per page.')),
    ]),
  ),
})

export type ListCreatedArtifactsRequest = v.InferOutput<typeof ListCreatedArtifactsRequestSchema>

export const DiscoveredResourceListSchema = v.array(DiscoveredResourceSchema)

export type DiscoveredResourceList = v.InferOutput<typeof DiscoveredResourceListSchema>

export const ListDiscoveredResourcesResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more discovered resources than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        ),
      ),
    ]),
    DiscoveredResourceList: v.intersect([
      DiscoveredResourceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returned list of discovered resources associated with the given MigrationTask.',
        ),
      ),
    ]),
  }),
)

export type ListDiscoveredResourcesResult = v.InferOutput<
  typeof ListDiscoveredResourcesResultSchema
>

export const MaxResultsResourcesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type MaxResultsResources = v.InferOutput<typeof MaxResultsResourcesSchema>

export const ListDiscoveredResourcesRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream.')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsResourcesSchema,
      v.pipe(v.any(), v.description('The maximum number of results returned per page.')),
    ]),
  ),
})

export type ListDiscoveredResourcesRequest = v.InferOutput<
  typeof ListDiscoveredResourcesRequestSchema
>

export const MigrationTaskSummarySchema = v.pipe(
  v.partial(
    v.object({
      ProgressUpdateStream: v.intersect([
        ProgressUpdateStreamSchema,
        v.pipe(
          v.any(),
          v.description(
            'An AWS resource used for access control. It should uniquely identify the migration tool as it is used for all updates made by the tool.',
          ),
        ),
      ]),
      MigrationTaskName: v.intersect([
        MigrationTaskNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
          ),
        ),
      ]),
      Status: v.intersect([StatusSchema, v.pipe(v.any(), v.description('Status of the task.'))]),
      ProgressPercent: v.intersect([
        ProgressPercentSchema,
        v.pipe(v.any(), v.description('Indication of the percentage completion of the task.')),
      ]),
      StatusDetail: v.intersect([
        StatusDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detail information of what is being done within the overall status state.',
          ),
        ),
      ]),
      UpdateDateTime: v.intersect([
        UpdateDateTimeSchema,
        v.pipe(v.any(), v.description('The timestamp when the task was gathered.')),
      ]),
    }),
  ),
  v.description(
    'MigrationTaskSummary includes <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and <code>UpdateDateTime</code> for each task.',
  ),
)

export type MigrationTaskSummary = v.InferOutput<typeof MigrationTaskSummarySchema>

export const MigrationTaskSummaryListSchema = v.array(MigrationTaskSummarySchema)

export type MigrationTaskSummaryList = v.InferOutput<typeof MigrationTaskSummaryListSchema>

export const ListMigrationTasksResultSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more migration tasks than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        ),
      ),
    ]),
    MigrationTaskSummaryList: v.intersect([
      MigrationTaskSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Lists the migration task's summary which includes: <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and the <code>UpdateDateTime</code> for each task.",
        ),
      ),
    ]),
  }),
)

export type ListMigrationTasksResult = v.InferOutput<typeof ListMigrationTasksResultSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^.{1,1600}$/),
  v.minCodePoints(1),
  v.maxCodePoints(1600),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ListMigrationTasksRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('Value to specify how many results are returned per page.')),
    ]),
    ResourceName: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('Filter migration tasks by discovered resource name.')),
    ]),
  }),
)

export type ListMigrationTasksRequest = v.InferOutput<typeof ListMigrationTasksRequestSchema>

export const ProgressUpdateStreamSummarySchema = v.pipe(
  v.partial(
    v.object({
      ProgressUpdateStreamName: v.intersect([
        ProgressUpdateStreamSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Summary of the AWS resource used for access control that is implicitly linked to your AWS account.',
  ),
)

export type ProgressUpdateStreamSummary = v.InferOutput<typeof ProgressUpdateStreamSummarySchema>

export const ProgressUpdateStreamSummaryListSchema = v.array(ProgressUpdateStreamSummarySchema)

export type ProgressUpdateStreamSummaryList = v.InferOutput<
  typeof ProgressUpdateStreamSummaryListSchema
>

export const ListProgressUpdateStreamsResultSchema = v.partial(
  v.object({
    ProgressUpdateStreamSummaryList: v.intersect([
      ProgressUpdateStreamSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of progress update streams up to the max number of results passed in the input.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If there are more streams created than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        ),
      ),
    ]),
  }),
)

export type ListProgressUpdateStreamsResult = v.InferOutput<
  typeof ListProgressUpdateStreamsResultSchema
>

export const ListProgressUpdateStreamsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      TokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('Filter to limit the maximum number of results to list per page.'),
      ),
    ]),
  }),
)

export type ListProgressUpdateStreamsRequest = v.InferOutput<
  typeof ListProgressUpdateStreamsRequestSchema
>

export const NotifyApplicationStateResultSchema = v.partial(v.object({}))

export type NotifyApplicationStateResult = v.InferOutput<typeof NotifyApplicationStateResultSchema>

export const NotifyApplicationStateRequestSchema = v.object({
  ApplicationId: v.intersect([
    ApplicationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
      ),
    ),
  ]),
  Status: v.intersect([
    ApplicationStatusSchema,
    v.pipe(
      v.any(),
      v.description('Status of the application - Not Started, In-Progress, Complete.'),
    ),
  ]),
  UpdateDateTime: v.optional(
    v.intersect([
      UpdateDateTimeSchema,
      v.pipe(v.any(), v.description('The timestamp when the application state changed.')),
    ]),
  ),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type NotifyApplicationStateRequest = v.InferOutput<
  typeof NotifyApplicationStateRequestSchema
>

export const NotifyMigrationTaskStateResultSchema = v.partial(v.object({}))

export type NotifyMigrationTaskStateResult = v.InferOutput<
  typeof NotifyMigrationTaskStateResultSchema
>

export const NextUpdateSecondsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type NextUpdateSeconds = v.InferOutput<typeof NextUpdateSecondsSchema>

export const NotifyMigrationTaskStateRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. ')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  Task: v.intersect([
    TaskSchema,
    v.pipe(v.any(), v.description("Information about the task's progress and status.")),
  ]),
  UpdateDateTime: v.intersect([
    UpdateDateTimeSchema,
    v.pipe(v.any(), v.description('The timestamp when the task was gathered.')),
  ]),
  NextUpdateSeconds: v.intersect([
    NextUpdateSecondsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Number of seconds after the UpdateDateTime within which the Migration Hub can expect an update. If Migration Hub does not receive an update within the specified interval, then the migration task will be considered stale.',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type NotifyMigrationTaskStateRequest = v.InferOutput<
  typeof NotifyMigrationTaskStateRequestSchema
>

export const PutResourceAttributesResultSchema = v.partial(v.object({}))

export type PutResourceAttributesResult = v.InferOutput<typeof PutResourceAttributesResultSchema>

export const ResourceAttributeListSchema = v.pipe(
  v.array(ResourceAttributeSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type ResourceAttributeList = v.InferOutput<typeof ResourceAttributeListSchema>

export const PutResourceAttributesRequestSchema = v.object({
  ProgressUpdateStream: v.intersect([
    ProgressUpdateStreamSchema,
    v.pipe(v.any(), v.description('The name of the ProgressUpdateStream. ')),
  ]),
  MigrationTaskName: v.intersect([
    MigrationTaskNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      ),
    ),
  ]),
  ResourceAttributeList: v.intersect([
    ResourceAttributeListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.</p> <note> <p>Takes the object array of <code>ResourceAttribute</code> where the <code>Type</code> field is reserved for the following values: <code>IPV4_ADDRESS | IPV6_ADDRESS | MAC_ADDRESS | FQDN | VM_MANAGER_ID | VM_MANAGED_OBJECT_REFERENCE | VM_NAME | VM_PATH | BIOS_ID | MOTHERBOARD_SERIAL_NUMBER</code> where the identifying value can be a string up to 256 characters.</p> </note> <important> <ul> <li> <p>If any "VM" related value is set for a <code>ResourceAttribute</code> object, it is required that <code>VM_MANAGER_ID</code>, as a minimum, is always set. If <code>VM_MANAGER_ID</code> is not set, then all "VM" fields will be discarded and "VM" fields will not be used for matching the migration task to a server in Application Discovery Service repository. See the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/API_PutResourceAttributes.html#API_PutResourceAttributes_Examples">Example</a> section below for a use case of specifying "VM" related values.</p> </li> <li> <p> If a server you are trying to match has multiple IP or MAC addresses, you should provide as many as you know in separate type/value pairs passed to the <code>ResourceAttributeList</code> parameter to maximize the chances of matching.</p> </li> </ul> </important>',
      ),
    ),
  ]),
  DryRun: v.optional(
    v.intersect([
      DryRunSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        ),
      ),
    ]),
  ),
})

export type PutResourceAttributesRequest = v.InferOutput<typeof PutResourceAttributesRequestSchema>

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

export const postXAmzTargetAWSMigrationHubAssociateCreatedArtifactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.AssociateCreatedArtifact'),
  }),
  json: AssociateCreatedArtifactRequestSchema,
  response: AssociateCreatedArtifactResultSchema,
})

export const postXAmzTargetAWSMigrationHubAssociateDiscoveredResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.AssociateDiscoveredResource'),
  }),
  json: AssociateDiscoveredResourceRequestSchema,
  response: AssociateDiscoveredResourceResultSchema,
})

export const postXAmzTargetAWSMigrationHubCreateProgressUpdateStreamHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.CreateProgressUpdateStream'),
  }),
  json: CreateProgressUpdateStreamRequestSchema,
  response: CreateProgressUpdateStreamResultSchema,
})

export const postXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.DeleteProgressUpdateStream'),
  }),
  json: DeleteProgressUpdateStreamRequestSchema,
  response: DeleteProgressUpdateStreamResultSchema,
})

export const postXAmzTargetAWSMigrationHubDescribeApplicationStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.DescribeApplicationState'),
  }),
  json: DescribeApplicationStateRequestSchema,
  response: DescribeApplicationStateResultSchema,
})

export const postXAmzTargetAWSMigrationHubDescribeMigrationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.DescribeMigrationTask'),
  }),
  json: DescribeMigrationTaskRequestSchema,
  response: DescribeMigrationTaskResultSchema,
})

export const postXAmzTargetAWSMigrationHubDisassociateCreatedArtifactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.DisassociateCreatedArtifact'),
  }),
  json: DisassociateCreatedArtifactRequestSchema,
  response: DisassociateCreatedArtifactResultSchema,
})

export const postXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.DisassociateDiscoveredResource'),
  }),
  json: DisassociateDiscoveredResourceRequestSchema,
  response: DisassociateDiscoveredResourceResultSchema,
})

export const postXAmzTargetAWSMigrationHubImportMigrationTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.ImportMigrationTask'),
  }),
  json: ImportMigrationTaskRequestSchema,
  response: ImportMigrationTaskResultSchema,
})

export const postXAmzTargetAWSMigrationHubListApplicationStatesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.ListApplicationStates'),
  }),
  json: ListApplicationStatesRequestSchema,
  response: ListApplicationStatesResultSchema,
})

export const postXAmzTargetAWSMigrationHubListCreatedArtifactsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.ListCreatedArtifacts'),
  }),
  json: ListCreatedArtifactsRequestSchema,
  response: ListCreatedArtifactsResultSchema,
})

export const postXAmzTargetAWSMigrationHubListDiscoveredResourcesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.ListDiscoveredResources'),
  }),
  json: ListDiscoveredResourcesRequestSchema,
  response: ListDiscoveredResourcesResultSchema,
})

export const postXAmzTargetAWSMigrationHubListMigrationTasksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.ListMigrationTasks'),
  }),
  json: ListMigrationTasksRequestSchema,
  response: ListMigrationTasksResultSchema,
})

export const postXAmzTargetAWSMigrationHubListProgressUpdateStreamsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.ListProgressUpdateStreams'),
  }),
  json: ListProgressUpdateStreamsRequestSchema,
  response: ListProgressUpdateStreamsResultSchema,
})

export const postXAmzTargetAWSMigrationHubNotifyApplicationStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.NotifyApplicationState'),
  }),
  json: NotifyApplicationStateRequestSchema,
  response: NotifyApplicationStateResultSchema,
})

export const postXAmzTargetAWSMigrationHubNotifyMigrationTaskStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.NotifyMigrationTaskState'),
  }),
  json: NotifyMigrationTaskStateRequestSchema,
  response: NotifyMigrationTaskStateResultSchema,
})

export const postXAmzTargetAWSMigrationHubPutResourceAttributesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSMigrationHub.PutResourceAttributes'),
  }),
  json: PutResourceAttributesRequestSchema,
  response: PutResourceAttributesResultSchema,
})
