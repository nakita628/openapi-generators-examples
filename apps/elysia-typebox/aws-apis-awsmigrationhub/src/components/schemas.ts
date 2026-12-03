import { t } from 'elysia'

export const AssociateCreatedArtifactResultSchema = t.Object({})

export const ProgressUpdateStreamSchema = t.String({
  pattern: '[^/:|\\000-\\037]+',
  minLength: 1,
  maxLength: 50,
})

export const MigrationTaskNameSchema = t.String({ pattern: '[^:|]+', minLength: 1, maxLength: 256 })

export const CreatedArtifactNameSchema = t.String({
  pattern: 'arn:[a-z-]+:[a-z0-9-]+:(?:[a-z0-9-]+|):(?:[0-9]{12}|):.*',
  minLength: 1,
  maxLength: 1600,
})

export const CreatedArtifactDescriptionSchema = t.String({
  pattern: '^.{0,500}$',
  minLength: 0,
  maxLength: 500,
})

export const CreatedArtifactSchema = t.Object(
  {
    Name: t.Intersect([CreatedArtifactNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([CreatedArtifactDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'An ARN of the AWS cloud resource target receiving the migration (e.g., AMI, EC2 instance, RDS instance, etc.).',
  },
)

export const DryRunSchema = t.Boolean()

export const AssociateCreatedArtifactRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    CreatedArtifact: t.Intersect([CreatedArtifactSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'AssociateCreatedArtifactRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const DryRunOperationSchema = t.Unknown()

export const UnauthorizedOperationSchema = t.Unknown()

export const InvalidInputExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const HomeRegionNotSetExceptionSchema = t.Unknown()

export const AssociateDiscoveredResourceResultSchema = t.Object({})

export const ConfigurationIdSchema = t.String({
  pattern: '^.{1,1600}$',
  minLength: 1,
  maxLength: 1600,
})

export const DiscoveredResourceDescriptionSchema = t.String({
  pattern: '^.{0,500}$',
  minLength: 0,
  maxLength: 500,
})

export const DiscoveredResourceSchema = t.Object(
  {
    ConfigurationId: t.Intersect([ConfigurationIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DiscoveredResourceDescriptionSchema, t.Unknown()])),
  },
  { description: 'Object representing the on-premises resource being migrated.' },
)

export const AssociateDiscoveredResourceRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    DiscoveredResource: t.Intersect([DiscoveredResourceSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'AssociateDiscoveredResourceRequest' },
)

export const PolicyErrorExceptionSchema = t.Unknown()

export const CreateProgressUpdateStreamResultSchema = t.Object({})

export const CreateProgressUpdateStreamRequestSchema = t.Object(
  {
    ProgressUpdateStreamName: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'CreateProgressUpdateStreamRequest' },
)

export const DeleteProgressUpdateStreamResultSchema = t.Object({})

export const DeleteProgressUpdateStreamRequestSchema = t.Object(
  {
    ProgressUpdateStreamName: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'DeleteProgressUpdateStreamRequest' },
)

export const ApplicationStatusSchema = t.UnionEnum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'], {
  default: undefined,
})

export const UpdateDateTimeSchema = t.Date()

export const DescribeApplicationStateResultSchema = t.Object({
  ApplicationStatus: t.Optional(t.Intersect([ApplicationStatusSchema, t.Unknown()])),
  LastUpdatedTime: t.Optional(t.Intersect([UpdateDateTimeSchema, t.Unknown()])),
})

export const ApplicationIdSchema = t.String({
  pattern: '^.{1,1600}$',
  minLength: 1,
  maxLength: 1600,
})

export const DescribeApplicationStateRequestSchema = t.Object(
  { ApplicationId: t.Intersect([ApplicationIdSchema, t.Unknown()]) },
  { title: 'DescribeApplicationStateRequest' },
)

export const StatusSchema = t.UnionEnum(['NOT_STARTED', 'IN_PROGRESS', 'FAILED', 'COMPLETED'], {
  default: undefined,
})

export const StatusDetailSchema = t.String({ pattern: '^.{0,500}$', minLength: 0, maxLength: 500 })

export const ProgressPercentSchema = t.Integer({ minimum: 0, maximum: 100 })

export const TaskSchema = t.Object(
  {
    Status: t.Intersect([StatusSchema, t.Unknown()]),
    StatusDetail: t.Optional(t.Intersect([StatusDetailSchema, t.Unknown()])),
    ProgressPercent: t.Optional(t.Intersect([ProgressPercentSchema, t.Unknown()])),
  },
  { description: 'Task object encapsulating task information.' },
)

export const ResourceAttributeTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ResourceAttributeValueSchema = t.String({
  pattern: '^.{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export const ResourceAttributeSchema = t.Object(
  {
    Type: t.Intersect([ResourceAttributeTypeSchema, t.Unknown()]),
    Value: t.Intersect([ResourceAttributeValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Attribute associated with a resource.</p> <p>Note the corresponding format required per type listed below:</p> <dl> <dt>IPV4</dt> <dd> <p> <code>x.x.x.x</code> </p> <p> <i>where x is an integer in the range [0,255]</i> </p> </dd> <dt>IPV6</dt> <dd> <p> <code>y : y : y : y : y : y : y : y</code> </p> <p> <i>where y is a hexadecimal between 0 and FFFF. [0, FFFF]</i> </p> </dd> <dt>MAC_ADDRESS</dt> <dd> <p> <code>^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$</code> </p> </dd> <dt>FQDN</dt> <dd> <p> <code>^[^&lt;&gt;{}\\\\\\\\/?,=\\\\p{Cntrl}]{1,256}$</code> </p> </dd> </dl>',
  },
)

export const LatestResourceAttributeListSchema = t.Array(ResourceAttributeSchema, {
  minItems: 0,
  maxItems: 100,
})

export const MigrationTaskSchema = t.Object(
  {
    ProgressUpdateStream: t.Optional(t.Intersect([ProgressUpdateStreamSchema, t.Unknown()])),
    MigrationTaskName: t.Optional(t.Intersect([MigrationTaskNameSchema, t.Unknown()])),
    Task: t.Optional(t.Intersect([TaskSchema, t.Unknown()])),
    UpdateDateTime: t.Optional(t.Intersect([UpdateDateTimeSchema, t.Unknown()])),
    ResourceAttributeList: t.Optional(
      t.Intersect([LatestResourceAttributeListSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents a migration task in a migration tool.' },
)

export const DescribeMigrationTaskResultSchema = t.Object({
  MigrationTask: t.Optional(t.Intersect([MigrationTaskSchema, t.Unknown()])),
})

export const DescribeMigrationTaskRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
  },
  { title: 'DescribeMigrationTaskRequest' },
)

export const DisassociateCreatedArtifactResultSchema = t.Object({})

export const DisassociateCreatedArtifactRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    CreatedArtifactName: t.Intersect([CreatedArtifactNameSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'DisassociateCreatedArtifactRequest' },
)

export const DisassociateDiscoveredResourceResultSchema = t.Object({})

export const DisassociateDiscoveredResourceRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    ConfigurationId: t.Intersect([ConfigurationIdSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'DisassociateDiscoveredResourceRequest' },
)

export const ImportMigrationTaskResultSchema = t.Object({})

export const ImportMigrationTaskRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'ImportMigrationTaskRequest' },
)

export const ApplicationStateSchema = t.Object(
  {
    ApplicationId: t.Optional(t.Intersect([ApplicationIdSchema, t.Unknown()])),
    ApplicationStatus: t.Optional(t.Intersect([ApplicationStatusSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([UpdateDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'The state of an application discovered through Migration Hub import, the AWS Agentless Discovery Connector, or the AWS Application Discovery Agent.',
  },
)

export const ApplicationStateListSchema = t.Array(ApplicationStateSchema, {
  minItems: 0,
  maxItems: 1000,
})

export const TokenSchema = t.String({
  pattern: '^[a-zA-Z0-9\\/\\+\\=]{0,2048}$',
  minLength: 0,
  maxLength: 2048,
})

export const ListApplicationStatesResultSchema = t.Object({
  ApplicationStateList: t.Optional(t.Intersect([ApplicationStateListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ApplicationIdsSchema = t.Array(ApplicationIdSchema, { minItems: 1, maxItems: 100 })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListApplicationStatesRequestSchema = t.Object(
  {
    ApplicationIds: t.Optional(t.Intersect([ApplicationIdsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListApplicationStatesRequest' },
)

export const CreatedArtifactListSchema = t.Array(CreatedArtifactSchema)

export const ListCreatedArtifactsResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  CreatedArtifactList: t.Optional(t.Intersect([CreatedArtifactListSchema, t.Unknown()])),
})

export const MaxResultsCreatedArtifactsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const ListCreatedArtifactsRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsCreatedArtifactsSchema, t.Unknown()])),
  },
  { title: 'ListCreatedArtifactsRequest' },
)

export const DiscoveredResourceListSchema = t.Array(DiscoveredResourceSchema)

export const ListDiscoveredResourcesResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  DiscoveredResourceList: t.Optional(t.Intersect([DiscoveredResourceListSchema, t.Unknown()])),
})

export const MaxResultsResourcesSchema = t.Integer({ minimum: 1, maximum: 10 })

export const ListDiscoveredResourcesRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsResourcesSchema, t.Unknown()])),
  },
  { title: 'ListDiscoveredResourcesRequest' },
)

export const MigrationTaskSummarySchema = t.Object(
  {
    ProgressUpdateStream: t.Optional(t.Intersect([ProgressUpdateStreamSchema, t.Unknown()])),
    MigrationTaskName: t.Optional(t.Intersect([MigrationTaskNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    ProgressPercent: t.Optional(t.Intersect([ProgressPercentSchema, t.Unknown()])),
    StatusDetail: t.Optional(t.Intersect([StatusDetailSchema, t.Unknown()])),
    UpdateDateTime: t.Optional(t.Intersect([UpdateDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'MigrationTaskSummary includes <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and <code>UpdateDateTime</code> for each task.',
  },
)

export const MigrationTaskSummaryListSchema = t.Array(MigrationTaskSummarySchema)

export const ListMigrationTasksResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  MigrationTaskSummaryList: t.Optional(t.Intersect([MigrationTaskSummaryListSchema, t.Unknown()])),
})

export const ResourceNameSchema = t.String({
  pattern: '^.{1,1600}$',
  minLength: 1,
  maxLength: 1600,
})

export const ListMigrationTasksRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  },
  { title: 'ListMigrationTasksRequest' },
)

export const ProgressUpdateStreamSummarySchema = t.Object(
  { ProgressUpdateStreamName: t.Optional(t.Intersect([ProgressUpdateStreamSchema, t.Unknown()])) },
  {
    description:
      'Summary of the AWS resource used for access control that is implicitly linked to your AWS account.',
  },
)

export const ProgressUpdateStreamSummaryListSchema = t.Array(ProgressUpdateStreamSummarySchema)

export const ListProgressUpdateStreamsResultSchema = t.Object({
  ProgressUpdateStreamSummaryList: t.Optional(
    t.Intersect([ProgressUpdateStreamSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListProgressUpdateStreamsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListProgressUpdateStreamsRequest' },
)

export const NotifyApplicationStateResultSchema = t.Object({})

export const NotifyApplicationStateRequestSchema = t.Object(
  {
    ApplicationId: t.Intersect([ApplicationIdSchema, t.Unknown()]),
    Status: t.Intersect([ApplicationStatusSchema, t.Unknown()]),
    UpdateDateTime: t.Optional(t.Intersect([UpdateDateTimeSchema, t.Unknown()])),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'NotifyApplicationStateRequest' },
)

export const NotifyMigrationTaskStateResultSchema = t.Object({})

export const NextUpdateSecondsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const NotifyMigrationTaskStateRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    Task: t.Intersect([TaskSchema, t.Unknown()]),
    UpdateDateTime: t.Intersect([UpdateDateTimeSchema, t.Unknown()]),
    NextUpdateSeconds: t.Intersect([NextUpdateSecondsSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'NotifyMigrationTaskStateRequest' },
)

export const PutResourceAttributesResultSchema = t.Object({})

export const ResourceAttributeListSchema = t.Array(ResourceAttributeSchema, {
  minItems: 1,
  maxItems: 100,
})

export const PutResourceAttributesRequestSchema = t.Object(
  {
    ProgressUpdateStream: t.Intersect([ProgressUpdateStreamSchema, t.Unknown()]),
    MigrationTaskName: t.Intersect([MigrationTaskNameSchema, t.Unknown()]),
    ResourceAttributeList: t.Intersect([ResourceAttributeListSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([DryRunSchema, t.Unknown()])),
  },
  { title: 'PutResourceAttributesRequest' },
)
