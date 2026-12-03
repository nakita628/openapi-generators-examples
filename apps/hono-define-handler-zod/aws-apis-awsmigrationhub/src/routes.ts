import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociateCreatedArtifactResultSchema = z.object({})

export type AssociateCreatedArtifactResult = z.infer<typeof AssociateCreatedArtifactResultSchema>

export const ProgressUpdateStreamSchema = z
  .string()
  .regex(/[^\/:|\000-\037]+/)
  .min(1)
  .max(50)

export type ProgressUpdateStream = z.infer<typeof ProgressUpdateStreamSchema>

export const MigrationTaskNameSchema = z
  .string()
  .regex(/[^:|]+/)
  .min(1)
  .max(256)

export type MigrationTaskName = z.infer<typeof MigrationTaskNameSchema>

export const CreatedArtifactNameSchema = z
  .string()
  .regex(/arn:[a-z-]+:[a-z0-9-]+:(?:[a-z0-9-]+|):(?:[0-9]{12}|):.*/)
  .min(1)
  .max(1600)

export type CreatedArtifactName = z.infer<typeof CreatedArtifactNameSchema>

export const CreatedArtifactDescriptionSchema = z
  .string()
  .regex(/^.{0,500}$/)
  .min(0)
  .max(500)

export type CreatedArtifactDescription = z.infer<typeof CreatedArtifactDescriptionSchema>

export const CreatedArtifactSchema = z
  .object({
    Name: z.intersection(
      CreatedArtifactNameSchema,
      z
        .any()
        .meta({ description: 'An ARN that uniquely identifies the result of a migration task.' }),
    ),
    Description: z
      .intersection(
        CreatedArtifactDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description that can be free-form text to record additional detail about the artifact for clarity or for later reference.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An ARN of the AWS cloud resource target receiving the migration (e.g., AMI, EC2 instance, RDS instance, etc.).',
  })

export type CreatedArtifact = z.infer<typeof CreatedArtifactSchema>

export const DryRunSchema = z.boolean()

export type DryRun = z.infer<typeof DryRunSchema>

export const AssociateCreatedArtifactRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  CreatedArtifact: z.intersection(
    CreatedArtifactSchema,
    z
      .any()
      .meta({
        description:
          'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.) ',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type AssociateCreatedArtifactRequest = z.infer<typeof AssociateCreatedArtifactRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const DryRunOperationSchema = z.any()

export type DryRunOperation = z.infer<typeof DryRunOperationSchema>

export const UnauthorizedOperationSchema = z.any()

export type UnauthorizedOperation = z.infer<typeof UnauthorizedOperationSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const HomeRegionNotSetExceptionSchema = z.any()

export type HomeRegionNotSetException = z.infer<typeof HomeRegionNotSetExceptionSchema>

export const AssociateDiscoveredResourceResultSchema = z.object({})

export type AssociateDiscoveredResourceResult = z.infer<
  typeof AssociateDiscoveredResourceResultSchema
>

export const ConfigurationIdSchema = z
  .string()
  .regex(/^.{1,1600}$/)
  .min(1)
  .max(1600)

export type ConfigurationId = z.infer<typeof ConfigurationIdSchema>

export const DiscoveredResourceDescriptionSchema = z
  .string()
  .regex(/^.{0,500}$/)
  .min(0)
  .max(500)

export type DiscoveredResourceDescription = z.infer<typeof DiscoveredResourceDescriptionSchema>

export const DiscoveredResourceSchema = z
  .object({
    ConfigurationId: z.intersection(
      ConfigurationIdSchema,
      z
        .any()
        .meta({
          description:
            'The configurationId in Application Discovery Service that uniquely identifies the on-premise resource.',
        }),
    ),
    Description: z
      .intersection(
        DiscoveredResourceDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description that can be free-form text to record additional detail about the discovered resource for clarity or later reference.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Object representing the on-premises resource being migrated.' })

export type DiscoveredResource = z.infer<typeof DiscoveredResourceSchema>

export const AssociateDiscoveredResourceRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream.' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  DiscoveredResource: z.intersection(
    DiscoveredResourceSchema,
    z.any().meta({ description: 'Object representing a Resource.' }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type AssociateDiscoveredResourceRequest = z.infer<
  typeof AssociateDiscoveredResourceRequestSchema
>

export const PolicyErrorExceptionSchema = z.any()

export type PolicyErrorException = z.infer<typeof PolicyErrorExceptionSchema>

export const CreateProgressUpdateStreamResultSchema = z.object({})

export type CreateProgressUpdateStreamResult = z.infer<
  typeof CreateProgressUpdateStreamResultSchema
>

export const CreateProgressUpdateStreamRequestSchema = z.object({
  ProgressUpdateStreamName: z.intersection(
    ProgressUpdateStreamSchema,
    z
      .any()
      .meta({
        description:
          'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type CreateProgressUpdateStreamRequest = z.infer<
  typeof CreateProgressUpdateStreamRequestSchema
>

export const DeleteProgressUpdateStreamResultSchema = z.object({})

export type DeleteProgressUpdateStreamResult = z.infer<
  typeof DeleteProgressUpdateStreamResultSchema
>

export const DeleteProgressUpdateStreamRequestSchema = z.object({
  ProgressUpdateStreamName: z.intersection(
    ProgressUpdateStreamSchema,
    z
      .any()
      .meta({
        description:
          'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type DeleteProgressUpdateStreamRequest = z.infer<
  typeof DeleteProgressUpdateStreamRequestSchema
>

export const ApplicationStatusSchema = z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'])

export type ApplicationStatus = z.infer<typeof ApplicationStatusSchema>

export const UpdateDateTimeSchema = z.iso.datetime({ offset: true })

export type UpdateDateTime = z.infer<typeof UpdateDateTimeSchema>

export const DescribeApplicationStateResultSchema = z.object({
  ApplicationStatus: z
    .intersection(
      ApplicationStatusSchema,
      z
        .any()
        .meta({ description: 'Status of the application - Not Started, In-Progress, Complete.' }),
    )
    .exactOptional(),
  LastUpdatedTime: z
    .intersection(
      UpdateDateTimeSchema,
      z.any().meta({ description: 'The timestamp when the application status was last updated.' }),
    )
    .exactOptional(),
})

export type DescribeApplicationStateResult = z.infer<typeof DescribeApplicationStateResultSchema>

export const ApplicationIdSchema = z
  .string()
  .regex(/^.{1,1600}$/)
  .min(1)
  .max(1600)

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const DescribeApplicationStateRequestSchema = z.object({
  ApplicationId: z.intersection(
    ApplicationIdSchema,
    z
      .any()
      .meta({
        description:
          'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
      }),
  ),
})

export type DescribeApplicationStateRequest = z.infer<typeof DescribeApplicationStateRequestSchema>

export const StatusSchema = z.enum(['NOT_STARTED', 'IN_PROGRESS', 'FAILED', 'COMPLETED'])

export type Status = z.infer<typeof StatusSchema>

export const StatusDetailSchema = z
  .string()
  .regex(/^.{0,500}$/)
  .min(0)
  .max(500)

export type StatusDetail = z.infer<typeof StatusDetailSchema>

export const ProgressPercentSchema = z.int().min(0).max(100)

export type ProgressPercent = z.infer<typeof ProgressPercentSchema>

export const TaskSchema = z
  .object({
    Status: z.intersection(
      StatusSchema,
      z.any().meta({ description: 'Status of the task - Not Started, In-Progress, Complete.' }),
    ),
    StatusDetail: z
      .intersection(
        StatusDetailSchema,
        z
          .any()
          .meta({
            description:
              'Details of task status as notified by a migration tool. A tool might use this field to provide clarifying information about the status that is unique to that tool or that explains an error state.',
          }),
      )
      .exactOptional(),
    ProgressPercent: z
      .intersection(
        ProgressPercentSchema,
        z.any().meta({ description: 'Indication of the percentage completion of the task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Task object encapsulating task information.' })

export type Task = z.infer<typeof TaskSchema>

export const ResourceAttributeTypeSchema = z.enum([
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

export type ResourceAttributeType = z.infer<typeof ResourceAttributeTypeSchema>

export const ResourceAttributeValueSchema = z
  .string()
  .regex(/^.{1,256}$/)
  .min(1)
  .max(256)

export type ResourceAttributeValue = z.infer<typeof ResourceAttributeValueSchema>

export const ResourceAttributeSchema = z
  .object({
    Type: z.intersection(
      ResourceAttributeTypeSchema,
      z.any().meta({ description: 'Type of resource.' }),
    ),
    Value: z.intersection(
      ResourceAttributeValueSchema,
      z.any().meta({ description: 'Value of the resource type.' }),
    ),
  })
  .meta({
    description:
      '<p>Attribute associated with a resource.</p> <p>Note the corresponding format required per type listed below:</p> <dl> <dt>IPV4</dt> <dd> <p> <code>x.x.x.x</code> </p> <p> <i>where x is an integer in the range [0,255]</i> </p> </dd> <dt>IPV6</dt> <dd> <p> <code>y : y : y : y : y : y : y : y</code> </p> <p> <i>where y is a hexadecimal between 0 and FFFF. [0, FFFF]</i> </p> </dd> <dt>MAC_ADDRESS</dt> <dd> <p> <code>^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$</code> </p> </dd> <dt>FQDN</dt> <dd> <p> <code>^[^&lt;&gt;{}\\\\\\\\/?,=\\\\p{Cntrl}]{1,256}$</code> </p> </dd> </dl>',
  })

export type ResourceAttribute = z.infer<typeof ResourceAttributeSchema>

export const LatestResourceAttributeListSchema = z.array(ResourceAttributeSchema).min(0).max(100)

export type LatestResourceAttributeList = z.infer<typeof LatestResourceAttributeListSchema>

export const MigrationTaskSchema = z
  .object({
    ProgressUpdateStream: z
      .intersection(
        ProgressUpdateStreamSchema,
        z
          .any()
          .meta({
            description: 'A name that identifies the vendor of the migration tool being used.',
          }),
      )
      .exactOptional(),
    MigrationTaskName: z
      .intersection(
        MigrationTaskNameSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
          }),
      )
      .exactOptional(),
    Task: z
      .intersection(
        TaskSchema,
        z.any().meta({ description: 'Task object encapsulating task information.' }),
      )
      .exactOptional(),
    UpdateDateTime: z
      .intersection(
        UpdateDateTimeSchema,
        z.any().meta({ description: 'The timestamp when the task was gathered.' }),
      )
      .exactOptional(),
    ResourceAttributeList: z
      .intersection(
        LatestResourceAttributeListSchema,
        z
          .any()
          .meta({
            description:
              'Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a migration task in a migration tool.' })

export type MigrationTask = z.infer<typeof MigrationTaskSchema>

export const DescribeMigrationTaskResultSchema = z.object({
  MigrationTask: z
    .intersection(
      MigrationTaskSchema,
      z.any().meta({ description: 'Object encapsulating information about the migration task.' }),
    )
    .exactOptional(),
})

export type DescribeMigrationTaskResult = z.infer<typeof DescribeMigrationTaskResultSchema>

export const DescribeMigrationTaskRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
  ),
})

export type DescribeMigrationTaskRequest = z.infer<typeof DescribeMigrationTaskRequestSchema>

export const DisassociateCreatedArtifactResultSchema = z.object({})

export type DisassociateCreatedArtifactResult = z.infer<
  typeof DisassociateCreatedArtifactResultSchema
>

export const DisassociateCreatedArtifactRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifier that references the migration task to be disassociated with the artifact. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  CreatedArtifactName: z.intersection(
    CreatedArtifactNameSchema,
    z
      .any()
      .meta({
        description:
          'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.)',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type DisassociateCreatedArtifactRequest = z.infer<
  typeof DisassociateCreatedArtifactRequestSchema
>

export const DisassociateDiscoveredResourceResultSchema = z.object({})

export type DisassociateDiscoveredResourceResult = z.infer<
  typeof DisassociateDiscoveredResourceResultSchema
>

export const DisassociateDiscoveredResourceRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream.' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  ConfigurationId: z.intersection(
    ConfigurationIdSchema,
    z
      .any()
      .meta({
        description:
          'ConfigurationId of the Application Discovery Service resource to be disassociated.',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type DisassociateDiscoveredResourceRequest = z.infer<
  typeof DisassociateDiscoveredResourceRequestSchema
>

export const ImportMigrationTaskResultSchema = z.object({})

export type ImportMigrationTaskResult = z.infer<typeof ImportMigrationTaskResultSchema>

export const ImportMigrationTaskRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream. &gt;' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type ImportMigrationTaskRequest = z.infer<typeof ImportMigrationTaskRequestSchema>

export const ApplicationStateSchema = z
  .object({
    ApplicationId: z
      .intersection(
        ApplicationIdSchema,
        z
          .any()
          .meta({
            description:
              'The configurationId from the Application Discovery Service that uniquely identifies an application.',
          }),
      )
      .exactOptional(),
    ApplicationStatus: z
      .intersection(
        ApplicationStatusSchema,
        z.any().meta({ description: 'The current status of an application.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        UpdateDateTimeSchema,
        z
          .any()
          .meta({ description: 'The timestamp when the application status was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The state of an application discovered through Migration Hub import, the AWS Agentless Discovery Connector, or the AWS Application Discovery Agent.',
  })

export type ApplicationState = z.infer<typeof ApplicationStateSchema>

export const ApplicationStateListSchema = z.array(ApplicationStateSchema).min(0).max(1000)

export type ApplicationStateList = z.infer<typeof ApplicationStateListSchema>

export const TokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
  .min(0)
  .max(2048)

export type Token = z.infer<typeof TokenSchema>

export const ListApplicationStatesResultSchema = z.object({
  ApplicationStateList: z
    .intersection(
      ApplicationStateListSchema,
      z
        .any()
        .meta({
          description: 'A list of Applications that exist in Application Discovery Service.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
    )
    .exactOptional(),
})

export type ListApplicationStatesResult = z.infer<typeof ListApplicationStatesResultSchema>

export const ApplicationIdsSchema = z.array(ApplicationIdSchema).min(1).max(100)

export type ApplicationIds = z.infer<typeof ApplicationIdsSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListApplicationStatesRequestSchema = z.object({
  ApplicationIds: z
    .intersection(
      ApplicationIdsSchema,
      z
        .any()
        .meta({
          description:
            'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'Maximum number of results to be returned per page.' }),
    )
    .exactOptional(),
})

export type ListApplicationStatesRequest = z.infer<typeof ListApplicationStatesRequestSchema>

export const CreatedArtifactListSchema = z.array(CreatedArtifactSchema)

export type CreatedArtifactList = z.infer<typeof CreatedArtifactListSchema>

export const ListCreatedArtifactsResultSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more created artifacts than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
    )
    .exactOptional(),
  CreatedArtifactList: z
    .intersection(
      CreatedArtifactListSchema,
      z
        .any()
        .meta({
          description:
            'List of created artifacts up to the maximum number of results specified in the request.',
        }),
    )
    .exactOptional(),
})

export type ListCreatedArtifactsResult = z.infer<typeof ListCreatedArtifactsResultSchema>

export const MaxResultsCreatedArtifactsSchema = z.int().min(1).max(10)

export type MaxResultsCreatedArtifacts = z.infer<typeof MaxResultsCreatedArtifactsSchema>

export const ListCreatedArtifactsRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsCreatedArtifactsSchema,
      z.any().meta({ description: 'Maximum number of results to be returned per page.' }),
    )
    .exactOptional(),
})

export type ListCreatedArtifactsRequest = z.infer<typeof ListCreatedArtifactsRequestSchema>

export const DiscoveredResourceListSchema = z.array(DiscoveredResourceSchema)

export type DiscoveredResourceList = z.infer<typeof DiscoveredResourceListSchema>

export const ListDiscoveredResourcesResultSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more discovered resources than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
    )
    .exactOptional(),
  DiscoveredResourceList: z
    .intersection(
      DiscoveredResourceListSchema,
      z
        .any()
        .meta({
          description:
            'Returned list of discovered resources associated with the given MigrationTask.',
        }),
    )
    .exactOptional(),
})

export type ListDiscoveredResourcesResult = z.infer<typeof ListDiscoveredResourcesResultSchema>

export const MaxResultsResourcesSchema = z.int().min(1).max(10)

export type MaxResultsResources = z.infer<typeof MaxResultsResourcesSchema>

export const ListDiscoveredResourcesRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream.' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsResourcesSchema,
      z.any().meta({ description: 'The maximum number of results returned per page.' }),
    )
    .exactOptional(),
})

export type ListDiscoveredResourcesRequest = z.infer<typeof ListDiscoveredResourcesRequestSchema>

export const MigrationTaskSummarySchema = z
  .object({
    ProgressUpdateStream: z
      .intersection(
        ProgressUpdateStreamSchema,
        z
          .any()
          .meta({
            description:
              'An AWS resource used for access control. It should uniquely identify the migration tool as it is used for all updates made by the tool.',
          }),
      )
      .exactOptional(),
    MigrationTaskName: z
      .intersection(
        MigrationTaskNameSchema,
        z
          .any()
          .meta({
            description:
              'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(StatusSchema, z.any().meta({ description: 'Status of the task.' }))
      .exactOptional(),
    ProgressPercent: z
      .intersection(
        ProgressPercentSchema,
        z.any().meta({ description: 'Indication of the percentage completion of the task.' }),
      )
      .exactOptional(),
    StatusDetail: z
      .intersection(
        StatusDetailSchema,
        z
          .any()
          .meta({
            description:
              'Detail information of what is being done within the overall status state.',
          }),
      )
      .exactOptional(),
    UpdateDateTime: z
      .intersection(
        UpdateDateTimeSchema,
        z.any().meta({ description: 'The timestamp when the task was gathered.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'MigrationTaskSummary includes <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and <code>UpdateDateTime</code> for each task.',
  })

export type MigrationTaskSummary = z.infer<typeof MigrationTaskSummarySchema>

export const MigrationTaskSummaryListSchema = z.array(MigrationTaskSummarySchema)

export type MigrationTaskSummaryList = z.infer<typeof MigrationTaskSummaryListSchema>

export const ListMigrationTasksResultSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more migration tasks than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
    )
    .exactOptional(),
  MigrationTaskSummaryList: z
    .intersection(
      MigrationTaskSummaryListSchema,
      z
        .any()
        .meta({
          description:
            "Lists the migration task's summary which includes: <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and the <code>UpdateDateTime</code> for each task.",
        }),
    )
    .exactOptional(),
})

export type ListMigrationTasksResult = z.infer<typeof ListMigrationTasksResultSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/^.{1,1600}$/)
  .min(1)
  .max(1600)

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ListMigrationTasksRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'Value to specify how many results are returned per page.' }),
    )
    .exactOptional(),
  ResourceName: z
    .intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'Filter migration tasks by discovered resource name.' }),
    )
    .exactOptional(),
})

export type ListMigrationTasksRequest = z.infer<typeof ListMigrationTasksRequestSchema>

export const ProgressUpdateStreamSummarySchema = z
  .object({
    ProgressUpdateStreamName: z
      .intersection(
        ProgressUpdateStreamSchema,
        z
          .any()
          .meta({
            description:
              'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary of the AWS resource used for access control that is implicitly linked to your AWS account.',
  })

export type ProgressUpdateStreamSummary = z.infer<typeof ProgressUpdateStreamSummarySchema>

export const ProgressUpdateStreamSummaryListSchema = z.array(ProgressUpdateStreamSummarySchema)

export type ProgressUpdateStreamSummaryList = z.infer<typeof ProgressUpdateStreamSummaryListSchema>

export const ListProgressUpdateStreamsResultSchema = z.object({
  ProgressUpdateStreamSummaryList: z
    .intersection(
      ProgressUpdateStreamSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'List of progress update streams up to the max number of results passed in the input.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are more streams created than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
        }),
    )
    .exactOptional(),
})

export type ListProgressUpdateStreamsResult = z.infer<typeof ListProgressUpdateStreamsResultSchema>

export const ListProgressUpdateStreamsRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({ description: 'Filter to limit the maximum number of results to list per page.' }),
    )
    .exactOptional(),
})

export type ListProgressUpdateStreamsRequest = z.infer<
  typeof ListProgressUpdateStreamsRequestSchema
>

export const NotifyApplicationStateResultSchema = z.object({})

export type NotifyApplicationStateResult = z.infer<typeof NotifyApplicationStateResultSchema>

export const NotifyApplicationStateRequestSchema = z.object({
  ApplicationId: z.intersection(
    ApplicationIdSchema,
    z
      .any()
      .meta({
        description:
          'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
      }),
  ),
  Status: z.intersection(
    ApplicationStatusSchema,
    z
      .any()
      .meta({ description: 'Status of the application - Not Started, In-Progress, Complete.' }),
  ),
  UpdateDateTime: z
    .intersection(
      UpdateDateTimeSchema,
      z.any().meta({ description: 'The timestamp when the application state changed.' }),
    )
    .exactOptional(),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type NotifyApplicationStateRequest = z.infer<typeof NotifyApplicationStateRequestSchema>

export const NotifyMigrationTaskStateResultSchema = z.object({})

export type NotifyMigrationTaskStateResult = z.infer<typeof NotifyMigrationTaskStateResultSchema>

export const NextUpdateSecondsSchema = z.int().min(0)

export type NextUpdateSeconds = z.infer<typeof NextUpdateSecondsSchema>

export const NotifyMigrationTaskStateRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  Task: z.intersection(
    TaskSchema,
    z.any().meta({ description: "Information about the task's progress and status." }),
  ),
  UpdateDateTime: z.intersection(
    UpdateDateTimeSchema,
    z.any().meta({ description: 'The timestamp when the task was gathered.' }),
  ),
  NextUpdateSeconds: z.intersection(
    NextUpdateSecondsSchema,
    z
      .any()
      .meta({
        description:
          'Number of seconds after the UpdateDateTime within which the Migration Hub can expect an update. If Migration Hub does not receive an update within the specified interval, then the migration task will be considered stale.',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type NotifyMigrationTaskStateRequest = z.infer<typeof NotifyMigrationTaskStateRequestSchema>

export const PutResourceAttributesResultSchema = z.object({})

export type PutResourceAttributesResult = z.infer<typeof PutResourceAttributesResultSchema>

export const ResourceAttributeListSchema = z.array(ResourceAttributeSchema).min(1).max(100)

export type ResourceAttributeList = z.infer<typeof ResourceAttributeListSchema>

export const PutResourceAttributesRequestSchema = z.object({
  ProgressUpdateStream: z.intersection(
    ProgressUpdateStreamSchema,
    z.any().meta({ description: 'The name of the ProgressUpdateStream. ' }),
  ),
  MigrationTaskName: z.intersection(
    MigrationTaskNameSchema,
    z
      .any()
      .meta({
        description:
          'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
      }),
  ),
  ResourceAttributeList: z.intersection(
    ResourceAttributeListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.</p> <note> <p>Takes the object array of <code>ResourceAttribute</code> where the <code>Type</code> field is reserved for the following values: <code>IPV4_ADDRESS | IPV6_ADDRESS | MAC_ADDRESS | FQDN | VM_MANAGER_ID | VM_MANAGED_OBJECT_REFERENCE | VM_NAME | VM_PATH | BIOS_ID | MOTHERBOARD_SERIAL_NUMBER</code> where the identifying value can be a string up to 256 characters.</p> </note> <important> <ul> <li> <p>If any "VM" related value is set for a <code>ResourceAttribute</code> object, it is required that <code>VM_MANAGER_ID</code>, as a minimum, is always set. If <code>VM_MANAGER_ID</code> is not set, then all "VM" fields will be discarded and "VM" fields will not be used for matching the migration task to a server in Application Discovery Service repository. See the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/API_PutResourceAttributes.html#API_PutResourceAttributes_Examples">Example</a> section below for a use case of specifying "VM" related values.</p> </li> <li> <p> If a server you are trying to match has multiple IP or MAC addresses, you should provide as many as you know in separate type/value pairs passed to the <code>ResourceAttributeList</code> parameter to maximize the chances of matching.</p> </li> </ul> </important>',
      }),
  ),
  DryRun: z
    .intersection(
      DryRunSchema,
      z
        .any()
        .meta({
          description:
            'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
        }),
    )
    .exactOptional(),
})

export type PutResourceAttributesRequest = z.infer<typeof PutResourceAttributesRequestSchema>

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

export const postXAmzTargetAWSMigrationHubAssociateCreatedArtifactHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.AssociateCreatedArtifact'),
  }),
  json: AssociateCreatedArtifactRequestSchema,
  response: AssociateCreatedArtifactResultSchema,
})

export const postXAmzTargetAWSMigrationHubAssociateDiscoveredResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.AssociateDiscoveredResource'),
  }),
  json: AssociateDiscoveredResourceRequestSchema,
  response: AssociateDiscoveredResourceResultSchema,
})

export const postXAmzTargetAWSMigrationHubCreateProgressUpdateStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.CreateProgressUpdateStream'),
  }),
  json: CreateProgressUpdateStreamRequestSchema,
  response: CreateProgressUpdateStreamResultSchema,
})

export const postXAmzTargetAWSMigrationHubDeleteProgressUpdateStreamHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.DeleteProgressUpdateStream'),
  }),
  json: DeleteProgressUpdateStreamRequestSchema,
  response: DeleteProgressUpdateStreamResultSchema,
})

export const postXAmzTargetAWSMigrationHubDescribeApplicationStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.DescribeApplicationState'),
  }),
  json: DescribeApplicationStateRequestSchema,
  response: DescribeApplicationStateResultSchema,
})

export const postXAmzTargetAWSMigrationHubDescribeMigrationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.DescribeMigrationTask'),
  }),
  json: DescribeMigrationTaskRequestSchema,
  response: DescribeMigrationTaskResultSchema,
})

export const postXAmzTargetAWSMigrationHubDisassociateCreatedArtifactHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.DisassociateCreatedArtifact'),
  }),
  json: DisassociateCreatedArtifactRequestSchema,
  response: DisassociateCreatedArtifactResultSchema,
})

export const postXAmzTargetAWSMigrationHubDisassociateDiscoveredResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.DisassociateDiscoveredResource'),
  }),
  json: DisassociateDiscoveredResourceRequestSchema,
  response: DisassociateDiscoveredResourceResultSchema,
})

export const postXAmzTargetAWSMigrationHubImportMigrationTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.ImportMigrationTask'),
  }),
  json: ImportMigrationTaskRequestSchema,
  response: ImportMigrationTaskResultSchema,
})

export const postXAmzTargetAWSMigrationHubListApplicationStatesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.ListApplicationStates'),
  }),
  json: ListApplicationStatesRequestSchema,
  response: ListApplicationStatesResultSchema,
})

export const postXAmzTargetAWSMigrationHubListCreatedArtifactsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.ListCreatedArtifacts'),
  }),
  json: ListCreatedArtifactsRequestSchema,
  response: ListCreatedArtifactsResultSchema,
})

export const postXAmzTargetAWSMigrationHubListDiscoveredResourcesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.ListDiscoveredResources'),
  }),
  json: ListDiscoveredResourcesRequestSchema,
  response: ListDiscoveredResourcesResultSchema,
})

export const postXAmzTargetAWSMigrationHubListMigrationTasksHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.ListMigrationTasks'),
  }),
  json: ListMigrationTasksRequestSchema,
  response: ListMigrationTasksResultSchema,
})

export const postXAmzTargetAWSMigrationHubListProgressUpdateStreamsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.ListProgressUpdateStreams'),
  }),
  json: ListProgressUpdateStreamsRequestSchema,
  response: ListProgressUpdateStreamsResultSchema,
})

export const postXAmzTargetAWSMigrationHubNotifyApplicationStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.NotifyApplicationState'),
  }),
  json: NotifyApplicationStateRequestSchema,
  response: NotifyApplicationStateResultSchema,
})

export const postXAmzTargetAWSMigrationHubNotifyMigrationTaskStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.NotifyMigrationTaskState'),
  }),
  json: NotifyMigrationTaskStateRequestSchema,
  response: NotifyMigrationTaskStateResultSchema,
})

export const postXAmzTargetAWSMigrationHubPutResourceAttributesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSMigrationHub.PutResourceAttributes'),
  }),
  json: PutResourceAttributesRequestSchema,
  response: PutResourceAttributesResultSchema,
})
