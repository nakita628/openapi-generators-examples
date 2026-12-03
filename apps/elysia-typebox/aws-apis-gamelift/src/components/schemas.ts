import { t } from 'elysia'

export const AcceptMatchOutputSchema = t.Object({})

export const MatchmakingIdStringModelSchema = t.String({
  pattern: '[a-zA-Z0-9-\\.]*',
  maxLength: 128,
})

export const NonZeroAndMaxStringSchema = t.String({ minLength: 1, maxLength: 1024 })

export const StringListSchema = t.Array(NonZeroAndMaxStringSchema)

export const AcceptanceTypeSchema = t.UnionEnum(['ACCEPT', 'REJECT'], { default: undefined })

export const AcceptMatchInputSchema = t.Object(
  {
    TicketId: t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()]),
    PlayerIds: t.Intersect([StringListSchema, t.Unknown()]),
    AcceptanceType: t.Intersect([AcceptanceTypeSchema, t.Unknown()]),
  },
  { title: 'AcceptMatchInput' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const NotFoundExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const UnsupportedRegionExceptionSchema = t.Unknown()

export const GameServerGroupNameSchema = t.String({
  pattern: '[a-zA-Z0-9-\\.]+',
  minLength: 1,
  maxLength: 128,
})

export const GameServerGroupArnSchema = t.String({
  pattern: '^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]*',
  minLength: 1,
  maxLength: 256,
})

export const GameServerIdSchema = t.String({
  pattern: '[a-zA-Z0-9-\\.]+',
  minLength: 3,
  maxLength: 128,
})

export const GameServerInstanceIdSchema = t.String({
  pattern: '^i-[0-9a-zA-Z]{17}$',
  minLength: 19,
  maxLength: 19,
})

export const GameServerConnectionInfoSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 512,
})

export const GameServerDataSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })

export const GameServerClaimStatusSchema = t.Literal('CLAIMED')

export const GameServerUtilizationStatusSchema = t.UnionEnum(['AVAILABLE', 'UTILIZED'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const GameServerSchema = t.Object(
  {
    GameServerGroupName: t.Optional(t.Intersect([GameServerGroupNameSchema, t.Unknown()])),
    GameServerGroupArn: t.Optional(t.Intersect([GameServerGroupArnSchema, t.Unknown()])),
    GameServerId: t.Optional(t.Intersect([GameServerIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([GameServerInstanceIdSchema, t.Unknown()])),
    ConnectionInfo: t.Optional(t.Intersect([GameServerConnectionInfoSchema, t.Unknown()])),
    GameServerData: t.Optional(t.Intersect([GameServerDataSchema, t.Unknown()])),
    ClaimStatus: t.Optional(t.Intersect([GameServerClaimStatusSchema, t.Unknown()])),
    UtilizationStatus: t.Optional(t.Intersect([GameServerUtilizationStatusSchema, t.Unknown()])),
    RegistrationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastClaimTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastHealthCheckTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties describing a game server that is running on an instance in a game server group. </p> <p>A game server is created by a successful call to <code>RegisterGameServer</code> and deleted by calling <code>DeregisterGameServer</code>. A game server is claimed to host a game session by calling <code>ClaimGameServer</code>. </p>',
  },
)

export const ClaimGameServerOutputSchema = t.Object({
  GameServer: t.Optional(t.Intersect([GameServerSchema, t.Unknown()])),
})

export const GameServerGroupNameOrArnSchema = t.String({
  pattern: '[a-zA-Z0-9-\\.]+|^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]+',
  minLength: 1,
  maxLength: 256,
})

export const ClaimGameServerInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    GameServerId: t.Optional(t.Intersect([GameServerIdSchema, t.Unknown()])),
    GameServerData: t.Optional(t.Intersect([GameServerDataSchema, t.Unknown()])),
  },
  { title: 'ClaimGameServerInput' },
)

export const ConflictExceptionSchema = t.Unknown()

export const OutOfCapacityExceptionSchema = t.Unknown()

export const UnauthorizedExceptionSchema = t.Unknown()

export const AliasIdSchema = t.String({ pattern: '^alias-\\S+' })

export const NonBlankAndLengthConstraintStringSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export const AliasArnSchema = t.String({ pattern: '^arn:.*:alias\\/alias-\\S+' })

export const FreeTextSchema = t.String()

export const RoutingStrategyTypeSchema = t.UnionEnum(['SIMPLE', 'TERMINAL'], { default: undefined })

export const FleetIdSchema = t.String({ pattern: '^fleet-\\S+' })

export const RoutingStrategySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([RoutingStrategyTypeSchema, t.Unknown()])),
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([FreeTextSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The routing configuration for a fleet alias.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const AliasSchema = t.Object(
  {
    AliasId: t.Optional(t.Intersect([AliasIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonBlankAndLengthConstraintStringSchema, t.Unknown()])),
    AliasArn: t.Optional(t.Intersect([AliasArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([FreeTextSchema, t.Unknown()])),
    RoutingStrategy: t.Optional(t.Intersect([RoutingStrategySchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Properties that describe an alias resource.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const CreateAliasOutputSchema = t.Object({
  Alias: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A label that you can assign to a Amazon GameLift resource. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href="http://aws.amazon.com/answers/account-management/aws-tagging-strategies/"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateAliasInputSchema = t.Object(
  {
    Name: t.Intersect([NonBlankAndLengthConstraintStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    RoutingStrategy: t.Intersect([RoutingStrategySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateAliasInput' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const TaggingFailedExceptionSchema = t.Unknown()

export const BuildIdSchema = t.String({ pattern: '^build-\\S+' })

export const BuildArnSchema = t.String({ pattern: '^arn:.*:build\\/build-\\S+' })

export const BuildStatusSchema = t.UnionEnum(['INITIALIZED', 'READY', 'FAILED'], {
  default: undefined,
})

export const PositiveLongSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const OperatingSystemSchema = t.UnionEnum(
  ['WINDOWS_2012', 'AMAZON_LINUX', 'AMAZON_LINUX_2', 'WINDOWS_2016'],
  { default: undefined },
)

export const ServerSdkVersionSchema = t.String({
  pattern: '^\\d+\\.\\d+\\.\\d+$',
  maxLength: 128,
  description: 'Data type used for server SDK version.',
})

export const BuildSchema = t.Object(
  {
    BuildId: t.Optional(t.Intersect([BuildIdSchema, t.Unknown()])),
    BuildArn: t.Optional(t.Intersect([BuildArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([FreeTextSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([FreeTextSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([BuildStatusSchema, t.Unknown()])),
    SizeOnDisk: t.Optional(t.Intersect([PositiveLongSchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ServerSdkVersion: t.Optional(t.Intersect([ServerSdkVersionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Properties describing a custom game build.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const NonEmptyStringSchema = t.String({ minLength: 1 })

export const AwsCredentialsSchema = t.Object(
  {
    AccessKeyId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SecretAccessKey: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    SessionToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'Temporary access credentials used for uploading game build files to Amazon GameLift. They are valid for a limited time. If they expire before you upload your game build, get a new set by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>.',
  },
)

export const S3LocationSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    ObjectVersion: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  {
    description:
      'The location in Amazon S3 where build or script files are stored for access by Amazon GameLift.',
  },
)

export const CreateBuildOutputSchema = t.Object({
  Build: t.Optional(t.Intersect([BuildSchema, t.Unknown()])),
  UploadCredentials: t.Optional(t.Intersect([AwsCredentialsSchema, t.Unknown()])),
  StorageLocation: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
})

export const CreateBuildInputSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    StorageLocation: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ServerSdkVersion: t.Optional(t.Intersect([ServerSdkVersionSchema, t.Unknown()])),
  },
  { title: 'CreateBuildInput' },
)

export const FleetArnSchema = t.String({ pattern: '^arn:.*:fleet\\/fleet-\\S+' })

export const FleetTypeSchema = t.UnionEnum(['ON_DEMAND', 'SPOT'], { default: undefined })

export const EC2InstanceTypeSchema = t.UnionEnum(
  [
    't2.micro',
    't2.small',
    't2.medium',
    't2.large',
    'c3.large',
    'c3.xlarge',
    'c3.2xlarge',
    'c3.4xlarge',
    'c3.8xlarge',
    'c4.large',
    'c4.xlarge',
    'c4.2xlarge',
    'c4.4xlarge',
    'c4.8xlarge',
    'c5.large',
    'c5.xlarge',
    'c5.2xlarge',
    'c5.4xlarge',
    'c5.9xlarge',
    'c5.12xlarge',
    'c5.18xlarge',
    'c5.24xlarge',
    'c5a.large',
    'c5a.xlarge',
    'c5a.2xlarge',
    'c5a.4xlarge',
    'c5a.8xlarge',
    'c5a.12xlarge',
    'c5a.16xlarge',
    'c5a.24xlarge',
    'r3.large',
    'r3.xlarge',
    'r3.2xlarge',
    'r3.4xlarge',
    'r3.8xlarge',
    'r4.large',
    'r4.xlarge',
    'r4.2xlarge',
    'r4.4xlarge',
    'r4.8xlarge',
    'r4.16xlarge',
    'r5.large',
    'r5.xlarge',
    'r5.2xlarge',
    'r5.4xlarge',
    'r5.8xlarge',
    'r5.12xlarge',
    'r5.16xlarge',
    'r5.24xlarge',
    'r5a.large',
    'r5a.xlarge',
    'r5a.2xlarge',
    'r5a.4xlarge',
    'r5a.8xlarge',
    'r5a.12xlarge',
    'r5a.16xlarge',
    'r5a.24xlarge',
    'm3.medium',
    'm3.large',
    'm3.xlarge',
    'm3.2xlarge',
    'm4.large',
    'm4.xlarge',
    'm4.2xlarge',
    'm4.4xlarge',
    'm4.10xlarge',
    'm5.large',
    'm5.xlarge',
    'm5.2xlarge',
    'm5.4xlarge',
    'm5.8xlarge',
    'm5.12xlarge',
    'm5.16xlarge',
    'm5.24xlarge',
    'm5a.large',
    'm5a.xlarge',
    'm5a.2xlarge',
    'm5a.4xlarge',
    'm5a.8xlarge',
    'm5a.12xlarge',
    'm5a.16xlarge',
    'm5a.24xlarge',
    'c5d.large',
    'c5d.xlarge',
    'c5d.2xlarge',
    'c5d.4xlarge',
    'c5d.9xlarge',
    'c5d.12xlarge',
    'c5d.18xlarge',
    'c5d.24xlarge',
    'c6a.large',
    'c6a.xlarge',
    'c6a.2xlarge',
    'c6a.4xlarge',
    'c6a.8xlarge',
    'c6a.12xlarge',
    'c6a.16xlarge',
    'c6a.24xlarge',
    'c6i.large',
    'c6i.xlarge',
    'c6i.2xlarge',
    'c6i.4xlarge',
    'c6i.8xlarge',
    'c6i.12xlarge',
    'c6i.16xlarge',
    'c6i.24xlarge',
    'r5d.large',
    'r5d.xlarge',
    'r5d.2xlarge',
    'r5d.4xlarge',
    'r5d.8xlarge',
    'r5d.12xlarge',
    'r5d.16xlarge',
    'r5d.24xlarge',
  ],
  { default: undefined },
)

export const FleetStatusSchema = t.UnionEnum(
  [
    'NEW',
    'DOWNLOADING',
    'VALIDATING',
    'BUILDING',
    'ACTIVATING',
    'ACTIVE',
    'DELETING',
    'ERROR',
    'TERMINATED',
    'NOT_FOUND',
  ],
  { default: undefined },
)

export const ScriptIdSchema = t.String({ pattern: '^script-\\S+' })

export const ScriptArnSchema = t.String({ pattern: '^arn:.*:script\\/script-\\S+' })

export const LaunchPathStringModelSchema = t.String({
  pattern: '[A-Za-z0-9_:.+\\/\\\\\\- ]+',
  minLength: 1,
  maxLength: 1024,
})

export const LaunchParametersStringModelSchema = t.String({
  pattern: '[A-Za-z0-9_:.+\\/\\\\\\- =@;{},?\'\\[\\]"]+',
  minLength: 1,
  maxLength: 1024,
})

export const ProtectionPolicySchema = t.UnionEnum(['NoProtection', 'FullProtection'], {
  default: undefined,
})

export const WholeNumberSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ResourceCreationLimitPolicySchema = t.Object(
  {
    NewGameSessionsPerCreator: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    PolicyPeriodInMinutes: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
  },
)

export const MetricGroupSchema = t.String({ minLength: 1, maxLength: 255 })

export const MetricGroupListSchema = t.Array(MetricGroupSchema, { maxItems: 1 })

export const FleetActionSchema = t.Literal('AUTO_SCALING')

export const FleetActionListSchema = t.Array(FleetActionSchema, { minItems: 1, maxItems: 1 })

export const CertificateTypeSchema = t.UnionEnum(['DISABLED', 'GENERATED'], { default: undefined })

export const CertificateConfigurationSchema = t.Object(
  { CertificateType: t.Intersect([CertificateTypeSchema, t.Unknown()]) },
  {
    description:
      'Determines whether a TLS/SSL certificate is generated for a fleet. This feature must be enabled when creating the fleet. All instances in a fleet share the same certificate. The certificate can be retrieved by calling the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-serversdk.html">Amazon GameLift Server SDK</a> operation <code>GetInstanceCertificate</code>. ',
  },
)

export const ComputeTypeSchema = t.UnionEnum(['EC2', 'ANYWHERE'], { default: undefined })

export const NonNegativeLimitedLengthDoubleSchema = t.String({
  pattern: '^\\d{1,5}(?:\\.\\d{1,5})?$',
  minLength: 1,
  maxLength: 11,
})

export const AnywhereConfigurationSchema = t.Object(
  { Cost: t.Intersect([NonNegativeLimitedLengthDoubleSchema, t.Unknown()]) },
  { description: 'Amazon GameLift Anywhere configuration options for your Anywhere fleets.' },
)

export const FleetAttributesSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    FleetType: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TerminationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FleetStatusSchema, t.Unknown()])),
    BuildId: t.Optional(t.Intersect([BuildIdSchema, t.Unknown()])),
    BuildArn: t.Optional(t.Intersect([BuildArnSchema, t.Unknown()])),
    ScriptId: t.Optional(t.Intersect([ScriptIdSchema, t.Unknown()])),
    ScriptArn: t.Optional(t.Intersect([ScriptArnSchema, t.Unknown()])),
    ServerLaunchPath: t.Optional(t.Intersect([LaunchPathStringModelSchema, t.Unknown()])),
    ServerLaunchParameters: t.Optional(
      t.Intersect([LaunchParametersStringModelSchema, t.Unknown()]),
    ),
    LogPaths: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    NewGameSessionProtectionPolicy: t.Optional(t.Intersect([ProtectionPolicySchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    ResourceCreationLimitPolicy: t.Optional(ResourceCreationLimitPolicySchema),
    MetricGroups: t.Optional(t.Intersect([MetricGroupListSchema, t.Unknown()])),
    StoppedActions: t.Optional(t.Intersect([FleetActionListSchema, t.Unknown()])),
    InstanceRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CertificateConfiguration: t.Optional(CertificateConfigurationSchema),
    ComputeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    AnywhereConfiguration: t.Optional(AnywhereConfigurationSchema),
  },
  {
    description:
      '<p>Describes a Amazon GameLift fleet of game hosting resources.</p> <p> <b>Related actions</b> </p>',
  },
)

export const LocationStringModelSchema = t.String({
  pattern: '^[A-Za-z0-9\\-]+',
  minLength: 1,
  maxLength: 64,
})

export const LocationStateSchema = t.Object(
  {
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([FleetStatusSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A fleet location and its life-cycle state. A location state object might be used to describe a fleet's remote location or home Region. Life-cycle state tracks the progress of launching the first instance in a new location and preparing it for game hosting, and then removing all instances and deleting the location from the fleet.</p> <ul> <li> <p> <b>NEW</b> -- A new fleet location has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet location, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet location.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet location request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet location no longer exists.</p> </li> <li> <p> <b>NOT_FOUND</b> -- The fleet location was not found. This could be because the custom location was removed or not created. </p> </li> </ul>",
  },
)

export const LocationStateListSchema = t.Array(LocationStateSchema)

export const CreateFleetOutputSchema = t.Object({
  FleetAttributes: t.Optional(t.Intersect([FleetAttributesSchema, t.Unknown()])),
  LocationStates: t.Optional(t.Intersect([LocationStateListSchema, t.Unknown()])),
})

export const BuildIdOrArnSchema = t.String({ pattern: '^build-\\S+|^arn:.*:build\\/build-\\S+' })

export const ScriptIdOrArnSchema = t.String({
  pattern: '^script-\\S+|^arn:.*:script\\/script-\\S+',
})

export const PortNumberSchema = t.Integer({ minimum: 1, maximum: 60000 })

export const NonBlankStringSchema = t.String({ pattern: '[^\\s]+' })

export const IpProtocolSchema = t.UnionEnum(['TCP', 'UDP'], { default: undefined })

export const IpPermissionSchema = t.Object(
  {
    FromPort: t.Intersect([PortNumberSchema, t.Unknown()]),
    ToPort: t.Intersect([PortNumberSchema, t.Unknown()]),
    IpRange: t.Intersect([NonBlankStringSchema, t.Unknown()]),
    Protocol: t.Intersect([IpProtocolSchema, t.Unknown()]),
  },
  {
    description:
      "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an instance in a fleet. New game sessions are assigned an IP address/port number combination, which must fall into the fleet's allowed ranges. Fleets with custom game builds must have permissions explicitly set. For Realtime Servers fleets, Amazon GameLift automatically opens two port ranges, one for TCP messaging and one for UDP.",
  },
)

export const IpPermissionsListSchema = t.Array(IpPermissionSchema, { maxItems: 50 })

export const PositiveIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ServerProcessSchema = t.Object(
  {
    LaunchPath: t.Intersect([LaunchPathStringModelSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([LaunchParametersStringModelSchema, t.Unknown()])),
    ConcurrentExecutions: t.Intersect([PositiveIntegerSchema, t.Unknown()]),
  },
  {
    description:
      "A set of instructions for launching server processes on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Server process configurations are part of a fleet's runtime configuration.",
  },
)

export const ServerProcessListSchema = t.Array(ServerProcessSchema, { minItems: 1, maxItems: 50 })

export const MaxConcurrentGameSessionActivationsSchema = t.Integer({
  minimum: 1,
  maximum: 2147483647,
})

export const GameSessionActivationTimeoutSecondsSchema = t.Integer({ minimum: 1, maximum: 600 })

export const RuntimeConfigurationSchema = t.Object(
  {
    ServerProcesses: t.Optional(t.Intersect([ServerProcessListSchema, t.Unknown()])),
    MaxConcurrentGameSessionActivations: t.Optional(
      t.Intersect([MaxConcurrentGameSessionActivationsSchema, t.Unknown()]),
    ),
    GameSessionActivationTimeoutSeconds: t.Optional(
      t.Intersect([GameSessionActivationTimeoutSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>A collection of server process configurations that describe the set of processes to run on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Amazon GameLift launches the configured processes, manages their life cycle, and replaces them as needed. Each instance checks regularly for an updated runtime configuration. </p> <p>A Amazon GameLift instance is limited to 50 processes running concurrently. To calculate the total number of processes in a runtime configuration, add the values of the <code>ConcurrentExecutions</code> parameter for each server process. Learn more about <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-multiprocess.html"> Running Multiple Processes on a Fleet</a>.</p>',
  },
)

export const LocationConfigurationSchema = t.Object(
  { Location: t.Intersect([LocationStringModelSchema, t.Unknown()]) },
  {
    description:
      'A remote location where a multi-location fleet can deploy game servers for game hosting. ',
  },
)

export const LocationConfigurationListSchema = t.Array(LocationConfigurationSchema, {
  minItems: 1,
  maxItems: 100,
})

export const CreateFleetInputSchema = t.Object(
  {
    Name: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    BuildId: t.Optional(t.Intersect([BuildIdOrArnSchema, t.Unknown()])),
    ScriptId: t.Optional(t.Intersect([ScriptIdOrArnSchema, t.Unknown()])),
    ServerLaunchPath: t.Optional(t.Intersect([LaunchPathStringModelSchema, t.Unknown()])),
    ServerLaunchParameters: t.Optional(
      t.Intersect([LaunchParametersStringModelSchema, t.Unknown()]),
    ),
    LogPaths: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    EC2InstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    EC2InboundPermissions: t.Optional(t.Intersect([IpPermissionsListSchema, t.Unknown()])),
    NewGameSessionProtectionPolicy: t.Optional(t.Intersect([ProtectionPolicySchema, t.Unknown()])),
    RuntimeConfiguration: t.Optional(t.Intersect([RuntimeConfigurationSchema, t.Unknown()])),
    ResourceCreationLimitPolicy: t.Optional(
      t.Intersect([ResourceCreationLimitPolicySchema, t.Unknown()]),
    ),
    MetricGroups: t.Optional(t.Intersect([MetricGroupListSchema, t.Unknown()])),
    PeerVpcAwsAccountId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PeerVpcId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    FleetType: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
    InstanceRoleArn: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    CertificateConfiguration: t.Optional(
      t.Intersect([CertificateConfigurationSchema, t.Unknown()]),
    ),
    Locations: t.Optional(t.Intersect([LocationConfigurationListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    ComputeType: t.Optional(t.Intersect([ComputeTypeSchema, t.Unknown()])),
    AnywhereConfiguration: t.Optional(t.Intersect([AnywhereConfigurationSchema, t.Unknown()])),
  },
  { title: 'CreateFleetInput' },
)

export const FleetIdOrArnSchema = t.String({ pattern: '^fleet-\\S+|^arn:.*:fleet\\/fleet-\\S+' })

export const CreateFleetLocationsOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
  LocationStates: t.Optional(t.Intersect([LocationStateListSchema, t.Unknown()])),
})

export const CreateFleetLocationsInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Locations: t.Intersect([LocationConfigurationListSchema, t.Unknown()]),
  },
  { title: 'CreateFleetLocationsInput' },
)

export const InvalidFleetStatusExceptionSchema = t.Unknown()

export const IamRoleArnSchema = t.String({
  pattern: '^arn:.*:role\\/[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 256,
})

export const GameServerGroupInstanceTypeSchema = t.UnionEnum(
  [
    'c4.large',
    'c4.xlarge',
    'c4.2xlarge',
    'c4.4xlarge',
    'c4.8xlarge',
    'c5.large',
    'c5.xlarge',
    'c5.2xlarge',
    'c5.4xlarge',
    'c5.9xlarge',
    'c5.12xlarge',
    'c5.18xlarge',
    'c5.24xlarge',
    'c5a.large',
    'c5a.xlarge',
    'c5a.2xlarge',
    'c5a.4xlarge',
    'c5a.8xlarge',
    'c5a.12xlarge',
    'c5a.16xlarge',
    'c5a.24xlarge',
    'c6g.medium',
    'c6g.large',
    'c6g.xlarge',
    'c6g.2xlarge',
    'c6g.4xlarge',
    'c6g.8xlarge',
    'c6g.12xlarge',
    'c6g.16xlarge',
    'r4.large',
    'r4.xlarge',
    'r4.2xlarge',
    'r4.4xlarge',
    'r4.8xlarge',
    'r4.16xlarge',
    'r5.large',
    'r5.xlarge',
    'r5.2xlarge',
    'r5.4xlarge',
    'r5.8xlarge',
    'r5.12xlarge',
    'r5.16xlarge',
    'r5.24xlarge',
    'r5a.large',
    'r5a.xlarge',
    'r5a.2xlarge',
    'r5a.4xlarge',
    'r5a.8xlarge',
    'r5a.12xlarge',
    'r5a.16xlarge',
    'r5a.24xlarge',
    'r6g.medium',
    'r6g.large',
    'r6g.xlarge',
    'r6g.2xlarge',
    'r6g.4xlarge',
    'r6g.8xlarge',
    'r6g.12xlarge',
    'r6g.16xlarge',
    'm4.large',
    'm4.xlarge',
    'm4.2xlarge',
    'm4.4xlarge',
    'm4.10xlarge',
    'm5.large',
    'm5.xlarge',
    'm5.2xlarge',
    'm5.4xlarge',
    'm5.8xlarge',
    'm5.12xlarge',
    'm5.16xlarge',
    'm5.24xlarge',
    'm5a.large',
    'm5a.xlarge',
    'm5a.2xlarge',
    'm5a.4xlarge',
    'm5a.8xlarge',
    'm5a.12xlarge',
    'm5a.16xlarge',
    'm5a.24xlarge',
    'm6g.medium',
    'm6g.large',
    'm6g.xlarge',
    'm6g.2xlarge',
    'm6g.4xlarge',
    'm6g.8xlarge',
    'm6g.12xlarge',
    'm6g.16xlarge',
  ],
  { default: undefined },
)

export const WeightedCapacitySchema = t.String({
  pattern: '^[\\u0031-\\u0039][\\u0030-\\u0039]{0,2}$',
  minLength: 1,
  maxLength: 3,
})

export const InstanceDefinitionSchema = t.Object(
  {
    InstanceType: t.Intersect([GameServerGroupInstanceTypeSchema, t.Unknown()]),
    WeightedCapacity: t.Optional(t.Intersect([WeightedCapacitySchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An allowed instance type for a game server group. All game server groups must have at least two instance types defined for it. Amazon GameLift FleetIQ periodically evaluates each defined instance type for viability. It then updates the Auto Scaling group with the list of viable instance types.</p>',
  },
)

export const InstanceDefinitionsSchema = t.Array(InstanceDefinitionSchema, {
  minItems: 2,
  maxItems: 20,
})

export const BalancingStrategySchema = t.UnionEnum(
  ['SPOT_ONLY', 'SPOT_PREFERRED', 'ON_DEMAND_ONLY'],
  { default: undefined },
)

export const GameServerProtectionPolicySchema = t.UnionEnum(['NO_PROTECTION', 'FULL_PROTECTION'], {
  default: undefined,
})

export const AutoScalingGroupArnSchema = t.String({ minLength: 0, maxLength: 256 })

export const GameServerGroupStatusSchema = t.UnionEnum(
  ['NEW', 'ACTIVATING', 'ACTIVE', 'DELETE_SCHEDULED', 'DELETING', 'DELETED', 'ERROR'],
  { default: undefined },
)

export const GameServerGroupActionSchema = t.Literal('REPLACE_INSTANCE_TYPES')

export const GameServerGroupActionsSchema = t.Array(GameServerGroupActionSchema, {
  minItems: 1,
  maxItems: 1,
})

export const GameServerGroupSchema = t.Object(
  {
    GameServerGroupName: t.Optional(t.Intersect([GameServerGroupNameSchema, t.Unknown()])),
    GameServerGroupArn: t.Optional(t.Intersect([GameServerGroupArnSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    InstanceDefinitions: t.Optional(t.Intersect([InstanceDefinitionsSchema, t.Unknown()])),
    BalancingStrategy: t.Optional(t.Intersect([BalancingStrategySchema, t.Unknown()])),
    GameServerProtectionPolicy: t.Optional(
      t.Intersect([GameServerProtectionPolicySchema, t.Unknown()]),
    ),
    AutoScalingGroupArn: t.Optional(t.Intersect([AutoScalingGroupArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([GameServerGroupStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    SuspendedActions: t.Optional(t.Intersect([GameServerGroupActionsSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties that describe a game server group resource. A game server group manages certain properties related to a corresponding Amazon EC2 Auto Scaling group. </p> <p>A game server group is created by a successful call to <code>CreateGameServerGroup</code> and deleted by calling <code>DeleteGameServerGroup</code>. Game server group activity can be temporarily suspended and resumed by calling <code>SuspendGameServerGroup</code> and <code>ResumeGameServerGroup</code>, respectively. </p>',
  },
)

export const CreateGameServerGroupOutputSchema = t.Object({
  GameServerGroup: t.Optional(t.Intersect([GameServerGroupSchema, t.Unknown()])),
})

export const LaunchTemplateIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const LaunchTemplateNameSchema = t.String({
  pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+',
  minLength: 3,
  maxLength: 128,
})

export const LaunchTemplateVersionSchema = t.String({ minLength: 1, maxLength: 128 })

export const LaunchTemplateSpecificationSchema = t.Object(
  {
    LaunchTemplateId: t.Optional(t.Intersect([LaunchTemplateIdSchema, t.Unknown()])),
    LaunchTemplateName: t.Optional(t.Intersect([LaunchTemplateNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([LaunchTemplateVersionSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An Amazon Elastic Compute Cloud launch template that contains configuration settings and game server code to be deployed to all instances in a game server group. The launch template is specified when creating a new game server group. </p>',
  },
)

export const NonNegativeDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const TargetTrackingConfigurationSchema = t.Object(
  { TargetValue: t.Intersect([NonNegativeDoubleSchema, t.Unknown()]) },
  {
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Settings for a target-based scaling policy as part of a <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_GameServerGroupAutoScalingPolicy.html">GameServerGroupAutoScalingPolicy</a> . These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. </p>',
  },
)

export const GameServerGroupAutoScalingPolicySchema = t.Object(
  {
    EstimatedInstanceWarmup: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    TargetTrackingConfiguration: t.Intersect([TargetTrackingConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Configuration settings for intelligent automatic scaling that uses target tracking. These settings are used to add an Auto Scaling policy when creating the corresponding Auto Scaling group. After the Auto Scaling group is created, all updates to Auto Scaling policies, including changing this policy and adding or removing other policies, is done directly on the Auto Scaling group. </p>',
  },
)

export const VpcSubnetSchema = t.String({
  pattern: '^subnet-[0-9a-z]+$',
  minLength: 15,
  maxLength: 24,
})

export const VpcSubnetsSchema = t.Array(VpcSubnetSchema, { minItems: 1, maxItems: 20 })

export const CreateGameServerGroupInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameSchema, t.Unknown()]),
    RoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    MinSize: t.Intersect([WholeNumberSchema, t.Unknown()]),
    MaxSize: t.Intersect([PositiveIntegerSchema, t.Unknown()]),
    LaunchTemplate: t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()]),
    InstanceDefinitions: t.Intersect([InstanceDefinitionsSchema, t.Unknown()]),
    AutoScalingPolicy: t.Optional(
      t.Intersect([GameServerGroupAutoScalingPolicySchema, t.Unknown()]),
    ),
    BalancingStrategy: t.Optional(t.Intersect([BalancingStrategySchema, t.Unknown()])),
    GameServerProtectionPolicy: t.Optional(
      t.Intersect([GameServerProtectionPolicySchema, t.Unknown()]),
    ),
    VpcSubnets: t.Optional(t.Intersect([VpcSubnetsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateGameServerGroupInput' },
)

export const GameSessionStatusSchema = t.UnionEnum(
  ['ACTIVE', 'ACTIVATING', 'TERMINATED', 'TERMINATING', 'ERROR'],
  { default: undefined },
)

export const GameSessionStatusReasonSchema = t.Literal('INTERRUPTED')

export const GamePropertyKeySchema = t.String({ maxLength: 32 })

export const GamePropertyValueSchema = t.String({ maxLength: 96 })

export const GamePropertySchema = t.Object(
  {
    Key: t.Intersect([GamePropertyKeySchema, t.Unknown()]),
    Value: t.Intersect([GamePropertyValueSchema, t.Unknown()]),
  },
  {
    description:
      'Set of key-value pairs that contain information about a game session. When included in a game session request, these properties communicate details to be used when setting up the new game session. For example, a game property might specify a game mode, level, or map. Game properties are passed to the game server process when initiating a new game session. For more information, see the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-create"> Amazon GameLift Developer Guide</a>.',
  },
)

export const GamePropertyListSchema = t.Array(GamePropertySchema, { maxItems: 16 })

export const IpAddressSchema = t.String({
  pattern: '^[0-9A-Fa-f\\:\\.]+',
  minLength: 1,
  maxLength: 128,
})

export const DnsNameSchema = t.String()

export const PlayerSessionCreationPolicySchema = t.UnionEnum(['ACCEPT_ALL', 'DENY_ALL'], {
  default: undefined,
})

export const LargeGameSessionDataSchema = t.String({ minLength: 1, maxLength: 262144 })

export const MatchmakerDataSchema = t.String({ minLength: 1, maxLength: 390000 })

export const GameSessionSchema = t.Object(
  {
    GameSessionId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TerminationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CurrentPlayerSessionCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    MaximumPlayerSessionCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([GameSessionStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([GameSessionStatusReasonSchema, t.Unknown()])),
    GameProperties: t.Optional(t.Intersect([GamePropertyListSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([DnsNameSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    PlayerSessionCreationPolicy: t.Optional(
      t.Intersect([PlayerSessionCreationPolicySchema, t.Unknown()]),
    ),
    CreatorId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionData: t.Optional(t.Intersect([LargeGameSessionDataSchema, t.Unknown()])),
    MatchmakerData: t.Optional(t.Intersect([MatchmakerDataSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Properties describing a game session.</p> <p>A game session in ACTIVE status can host players. When a game session ends, its status is set to <code>TERMINATED</code>. </p> <p>Once the session ends, the game session object is retained for 30 days. This means you can reuse idempotency token values after this time. Game session logs are retained for 14 days.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const CreateGameSessionOutputSchema = t.Object({
  GameSession: t.Optional(t.Intersect([GameSessionSchema, t.Unknown()])),
})

export const AliasIdOrArnSchema = t.String({ pattern: '^alias-\\S+|^arn:.*:alias\\/alias-\\S+' })

export const IdStringModelSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 48,
})

export const CreateGameSessionInputSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
    AliasId: t.Optional(t.Intersect([AliasIdOrArnSchema, t.Unknown()])),
    MaximumPlayerSessionCount: t.Intersect([WholeNumberSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameProperties: t.Optional(t.Intersect([GamePropertyListSchema, t.Unknown()])),
    CreatorId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionId: t.Optional(t.Intersect([IdStringModelSchema, t.Unknown()])),
    IdempotencyToken: t.Optional(t.Intersect([IdStringModelSchema, t.Unknown()])),
    GameSessionData: t.Optional(t.Intersect([LargeGameSessionDataSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'CreateGameSessionInput' },
)

export const TerminalRoutingStrategyExceptionSchema = t.Unknown()

export const FleetCapacityExceededExceptionSchema = t.Unknown()

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const GameSessionQueueNameSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export const GameSessionQueueArnSchema = t.String({
  pattern: '^arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 256,
})

export const PlayerLatencyPolicySchema = t.Object(
  {
    MaximumIndividualPlayerLatencyMilliseconds: t.Optional(
      t.Intersect([WholeNumberSchema, t.Unknown()]),
    ),
    PolicyDurationSeconds: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
  },
  {
    description:
      'Sets a latency cap for individual players when placing a game session. With a latency policy in force, a game session cannot be placed in a fleet location where a player reports latency higher than the cap. Latency policies are used only with placement request that provide player latency information. Player latency policies can be stacked to gradually relax latency requirements over time. ',
  },
)

export const PlayerLatencyPolicyListSchema = t.Array(PlayerLatencyPolicySchema)

export const ArnStringModelSchema = t.String({
  pattern: '[a-zA-Z0-9:/-]+',
  minLength: 1,
  maxLength: 256,
})

export const GameSessionQueueDestinationSchema = t.Object(
  { DestinationArn: t.Optional(t.Intersect([ArnStringModelSchema, t.Unknown()])) },
  {
    description:
      "A fleet or alias designated in a game session queue. Queues fulfill requests for new game sessions by placing a new game session on any of the queue's destinations. ",
  },
)

export const GameSessionQueueDestinationListSchema = t.Array(GameSessionQueueDestinationSchema)

export const LocationListSchema = t.Array(LocationStringModelSchema, { minItems: 1, maxItems: 100 })

export const FilterConfigurationSchema = t.Object(
  { AllowedLocations: t.Optional(t.Intersect([LocationListSchema, t.Unknown()])) },
  {
    description:
      'A list of fleet locations where a game session queue can place new game sessions. You can use a filter to temporarily turn off placements for specific locations. For queues that have multi-location fleets, you can use a filter configuration allow placement with some, but not all of these locations.',
  },
)

export const PriorityTypeSchema = t.UnionEnum(['LATENCY', 'COST', 'DESTINATION', 'LOCATION'], {
  default: undefined,
})

export const PriorityTypeListSchema = t.Array(PriorityTypeSchema, { minItems: 1, maxItems: 4 })

export const PriorityConfigurationSchema = t.Object(
  {
    PriorityOrder: t.Optional(t.Intersect([PriorityTypeListSchema, t.Unknown()])),
    LocationOrder: t.Optional(t.Intersect([LocationListSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Custom prioritization settings for use by a game session queue when placing new game sessions with available game servers. When defined, this configuration replaces the default FleetIQ prioritization process, which is as follows:</p> <ul> <li> <p>If player latency data is included in a game session request, destinations and locations are prioritized first based on lowest average latency (1), then on lowest hosting cost (2), then on destination list order (3), and finally on location (alphabetical) (4). This approach ensures that the queue's top priority is to place game sessions where average player latency is lowest, and--if latency is the same--where the hosting cost is less, etc.</p> </li> <li> <p>If player latency data is not included, destinations and locations are prioritized first on destination list order (1), and then on location (alphabetical) (2). This approach ensures that the queue's top priority is to place game sessions on the first destination fleet listed. If that fleet has multiple locations, the game session is placed on the first location (when listed alphabetically).</p> </li> </ul> <p>Changing the priority order will affect how game sessions are placed.</p>",
  },
)

export const QueueCustomEventDataSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export const QueueSnsArnStringModelSchema = t.String({
  pattern: '[a-zA-Z0-9:_-]*(\\.fifo)?',
  minLength: 0,
  maxLength: 300,
})

export const GameSessionQueueSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([GameSessionQueueNameSchema, t.Unknown()])),
    GameSessionQueueArn: t.Optional(t.Intersect([GameSessionQueueArnSchema, t.Unknown()])),
    TimeoutInSeconds: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    PlayerLatencyPolicies: t.Optional(t.Intersect([PlayerLatencyPolicyListSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([GameSessionQueueDestinationListSchema, t.Unknown()])),
    FilterConfiguration: t.Optional(t.Intersect([FilterConfigurationSchema, t.Unknown()])),
    PriorityConfiguration: t.Optional(t.Intersect([PriorityConfigurationSchema, t.Unknown()])),
    CustomEventData: t.Optional(t.Intersect([QueueCustomEventDataSchema, t.Unknown()])),
    NotificationTarget: t.Optional(t.Intersect([QueueSnsArnStringModelSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration for a game session placement mechanism that processes requests for new game sessions. A queue can be used on its own or as part of a matchmaking solution.',
  },
)

export const CreateGameSessionQueueOutputSchema = t.Object({
  GameSessionQueue: t.Optional(t.Intersect([GameSessionQueueSchema, t.Unknown()])),
})

export const CreateGameSessionQueueInputSchema = t.Object(
  {
    Name: t.Intersect([GameSessionQueueNameSchema, t.Unknown()]),
    TimeoutInSeconds: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    PlayerLatencyPolicies: t.Optional(t.Intersect([PlayerLatencyPolicyListSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([GameSessionQueueDestinationListSchema, t.Unknown()])),
    FilterConfiguration: t.Optional(t.Intersect([FilterConfigurationSchema, t.Unknown()])),
    PriorityConfiguration: t.Optional(t.Intersect([PriorityConfigurationSchema, t.Unknown()])),
    CustomEventData: t.Optional(t.Intersect([QueueCustomEventDataSchema, t.Unknown()])),
    NotificationTarget: t.Optional(t.Intersect([QueueSnsArnStringModelSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateGameSessionQueueInput' },
)

export const LocationArnModelSchema = t.String({
  pattern: '^arn:.*:location\\/custom-\\S+',
  minLength: 1,
  maxLength: 128,
})

export const LocationModelSchema = t.Object(
  {
    LocationName: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
    LocationArn: t.Optional(t.Intersect([LocationArnModelSchema, t.Unknown()])),
  },
  { description: 'Properties of a location' },
)

export const CreateLocationOutputSchema = t.Object({
  Location: t.Optional(t.Intersect([LocationModelSchema, t.Unknown()])),
})

export const CustomInputLocationStringModelSchema = t.String({
  pattern: '^custom-[A-Za-z0-9\\-]+',
  minLength: 8,
  maxLength: 64,
})

export const CreateLocationInputSchema = t.Object(
  {
    LocationName: t.Intersect([CustomInputLocationStringModelSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationInput' },
)

export const MatchmakingConfigurationArnSchema = t.String({
  pattern: '^arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*',
  description: 'Data type used for Matchmaking Configuration ARN.',
})

export const QueueArnsListSchema = t.Array(ArnStringModelSchema)

export const MatchmakingRequestTimeoutIntegerSchema = t.Integer({ minimum: 1, maximum: 43200 })

export const MatchmakingAcceptanceTimeoutIntegerSchema = t.Integer({ minimum: 1, maximum: 600 })

export const BooleanModelSchema = t.Boolean()

export const MatchmakingRuleSetArnSchema = t.String({
  pattern: '^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*',
  description: 'Data type used for Matchmaking RuleSet ARN.',
})

export const SnsArnStringModelSchema = t.String({
  pattern: '[a-zA-Z0-9:_/-]*(.fifo)?',
  minLength: 0,
  maxLength: 300,
})

export const CustomEventDataSchema = t.String({ minLength: 0, maxLength: 256 })

export const GameSessionDataSchema = t.String({ minLength: 1, maxLength: 4096 })

export const BackfillModeSchema = t.UnionEnum(['AUTOMATIC', 'MANUAL'], { default: undefined })

export const FlexMatchModeSchema = t.UnionEnum(['STANDALONE', 'WITH_QUEUE'], { default: undefined })

export const MatchmakingConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()])),
    ConfigurationArn: t.Optional(t.Intersect([MatchmakingConfigurationArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionQueueArns: t.Optional(t.Intersect([QueueArnsListSchema, t.Unknown()])),
    RequestTimeoutSeconds: t.Optional(
      t.Intersect([MatchmakingRequestTimeoutIntegerSchema, t.Unknown()]),
    ),
    AcceptanceTimeoutSeconds: t.Optional(
      t.Intersect([MatchmakingAcceptanceTimeoutIntegerSchema, t.Unknown()]),
    ),
    AcceptanceRequired: t.Optional(t.Intersect([BooleanModelSchema, t.Unknown()])),
    RuleSetName: t.Optional(t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()])),
    RuleSetArn: t.Optional(t.Intersect([MatchmakingRuleSetArnSchema, t.Unknown()])),
    NotificationTarget: t.Optional(t.Intersect([SnsArnStringModelSchema, t.Unknown()])),
    AdditionalPlayerCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    CustomEventData: t.Optional(t.Intersect([CustomEventDataSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    GameProperties: t.Optional(t.Intersect([GamePropertyListSchema, t.Unknown()])),
    GameSessionData: t.Optional(t.Intersect([GameSessionDataSchema, t.Unknown()])),
    BackfillMode: t.Optional(t.Intersect([BackfillModeSchema, t.Unknown()])),
    FlexMatchMode: t.Optional(t.Intersect([FlexMatchModeSchema, t.Unknown()])),
  },
  {
    description:
      'Guidelines for use with FlexMatch to match players into games. All matchmaking requests must specify a matchmaking configuration.',
  },
)

export const CreateMatchmakingConfigurationOutputSchema = t.Object({
  Configuration: t.Optional(t.Intersect([MatchmakingConfigurationSchema, t.Unknown()])),
})

export const MatchmakingRuleSetNameSchema = t.String({
  pattern: '[a-zA-Z0-9-\\.]*|^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*',
  minLength: 1,
  maxLength: 256,
})

export const CreateMatchmakingConfigurationInputSchema = t.Object(
  {
    Name: t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionQueueArns: t.Optional(t.Intersect([QueueArnsListSchema, t.Unknown()])),
    RequestTimeoutSeconds: t.Intersect([MatchmakingRequestTimeoutIntegerSchema, t.Unknown()]),
    AcceptanceTimeoutSeconds: t.Optional(
      t.Intersect([MatchmakingAcceptanceTimeoutIntegerSchema, t.Unknown()]),
    ),
    AcceptanceRequired: t.Intersect([BooleanModelSchema, t.Unknown()]),
    RuleSetName: t.Intersect([MatchmakingRuleSetNameSchema, t.Unknown()]),
    NotificationTarget: t.Optional(t.Intersect([SnsArnStringModelSchema, t.Unknown()])),
    AdditionalPlayerCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    CustomEventData: t.Optional(t.Intersect([CustomEventDataSchema, t.Unknown()])),
    GameProperties: t.Optional(t.Intersect([GamePropertyListSchema, t.Unknown()])),
    GameSessionData: t.Optional(t.Intersect([GameSessionDataSchema, t.Unknown()])),
    BackfillMode: t.Optional(t.Intersect([BackfillModeSchema, t.Unknown()])),
    FlexMatchMode: t.Optional(t.Intersect([FlexMatchModeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateMatchmakingConfigurationInput' },
)

export const RuleSetBodySchema = t.String({ minLength: 1, maxLength: 65535 })

export const MatchmakingRuleSetSchema = t.Object(
  {
    RuleSetName: t.Optional(t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()])),
    RuleSetArn: t.Optional(t.Intersect([MatchmakingRuleSetArnSchema, t.Unknown()])),
    RuleSetBody: t.Intersect([RuleSetBodySchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Set of rule statements, used with FlexMatch, that determine how to build your player matches. Each rule set describes a type of group to be created and defines the parameters for acceptable player matches.</p> <p>A rule set may define the following elements for a match. For detailed information and examples showing how to construct a rule set, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a FlexMatch rule set</a>. </p> <ul> <li> <p>Teams -- Required. A rule set must define one or multiple teams for the match and set minimum and maximum team sizes. For example, a rule set might describe a 4x4 match that requires all eight slots to be filled. </p> </li> <li> <p>Player attributes -- Optional. These attributes specify a set of player characteristics to evaluate when looking for a match. Matchmaking requests that use a rule set with player attributes must provide the corresponding attribute values. For example, an attribute might specify a player\'s skill or level.</p> </li> <li> <p>Rules -- Optional. Rules define how to evaluate potential players for a match based on player attributes. A rule might specify minimum requirements for individual players, teams, or entire matches. For example, a rule might require each player to meet a certain skill level, each team to have at least one player in a certain role, or the match to have a minimum average skill level. or may describe an entire group--such as all teams must be evenly matched or have at least one player in a certain role. </p> </li> <li> <p>Expansions -- Optional. Expansions allow you to relax the rules after a period of time when no acceptable matches are found. This feature lets you balance getting players into games in a reasonable amount of time instead of making them wait indefinitely for the best possible match. For example, you might use an expansion to increase the maximum skill variance between players after 30 seconds.</p> </li> </ul>',
  },
)

export const CreateMatchmakingRuleSetOutputSchema = t.Object({
  RuleSet: t.Intersect([MatchmakingRuleSetSchema, t.Unknown()]),
})

export const CreateMatchmakingRuleSetInputSchema = t.Object(
  {
    Name: t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()]),
    RuleSetBody: t.Intersect([RuleSetBodySchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateMatchmakingRuleSetInput' },
)

export const PlayerSessionIdSchema = t.String({ pattern: '^psess-\\S+' })

export const PlayerSessionStatusSchema = t.UnionEnum(
  ['RESERVED', 'ACTIVE', 'COMPLETED', 'TIMEDOUT'],
  { default: undefined },
)

export const PlayerDataSchema = t.String({ minLength: 1, maxLength: 2048 })

export const PlayerSessionSchema = t.Object(
  {
    PlayerSessionId: t.Optional(t.Intersect([PlayerSessionIdSchema, t.Unknown()])),
    PlayerId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TerminationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([PlayerSessionStatusSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([DnsNameSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    PlayerData: t.Optional(t.Intersect([PlayerDataSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a player session. Player sessions are created either for a specific game session, or as part of a game session placement or matchmaking request. A player session can represents a reserved player slot in a game session (when status is <code>RESERVED</code>) or actual player activity in a game session (when status is <code>ACTIVE</code>). A player session object, including player data, is automatically passed to a game session when the player connects to the game session and is validated. After the game session ends, player sessions information is retained for 30 days and then removed.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const CreatePlayerSessionOutputSchema = t.Object({
  PlayerSession: t.Optional(t.Intersect([PlayerSessionSchema, t.Unknown()])),
})

export const CreatePlayerSessionInputSchema = t.Object(
  {
    GameSessionId: t.Intersect([ArnStringModelSchema, t.Unknown()]),
    PlayerId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
    PlayerData: t.Optional(t.Intersect([PlayerDataSchema, t.Unknown()])),
  },
  { title: 'CreatePlayerSessionInput' },
)

export const InvalidGameSessionStatusExceptionSchema = t.Unknown()

export const GameSessionFullExceptionSchema = t.Unknown()

export const PlayerSessionListSchema = t.Array(PlayerSessionSchema)

export const CreatePlayerSessionsOutputSchema = t.Object({
  PlayerSessions: t.Optional(t.Intersect([PlayerSessionListSchema, t.Unknown()])),
})

export const PlayerIdListSchema = t.Array(NonZeroAndMaxStringSchema, { minItems: 1, maxItems: 25 })

export const PlayerDataMapSchema = t.Record(t.String(), PlayerDataSchema)

export const CreatePlayerSessionsInputSchema = t.Object(
  {
    GameSessionId: t.Intersect([ArnStringModelSchema, t.Unknown()]),
    PlayerIds: t.Intersect([PlayerIdListSchema, t.Unknown()]),
    PlayerDataMap: t.Optional(t.Intersect([PlayerDataMapSchema, t.Unknown()])),
  },
  { title: 'CreatePlayerSessionsInput' },
)

export const ScriptSchema = t.Object(
  {
    ScriptId: t.Optional(t.Intersect([ScriptIdSchema, t.Unknown()])),
    ScriptArn: t.Optional(t.Intersect([ScriptArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    SizeOnDisk: t.Optional(t.Intersect([PositiveLongSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StorageLocation: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Properties describing a Realtime script.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const CreateScriptOutputSchema = t.Object({
  Script: t.Optional(t.Intersect([ScriptSchema, t.Unknown()])),
})

export const ZipBlobSchema = t.String({ maxLength: 5000000 })

export const CreateScriptInputSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    StorageLocation: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    ZipFile: t.Optional(t.Intersect([ZipBlobSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateScriptInput' },
)

export const VpcPeeringAuthorizationSchema = t.Object(
  {
    GameLiftAwsAccountId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PeerVpcAwsAccountId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PeerVpcId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents an authorization for a VPC peering connection between the VPC for an Amazon GameLift fleet and another VPC on an account you have access to. This authorization must exist and be valid for the peering connection to be established. Authorizations are valid for 24 hours after they are issued.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const CreateVpcPeeringAuthorizationOutputSchema = t.Object({
  VpcPeeringAuthorization: t.Optional(t.Intersect([VpcPeeringAuthorizationSchema, t.Unknown()])),
})

export const CreateVpcPeeringAuthorizationInputSchema = t.Object(
  {
    GameLiftAwsAccountId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
    PeerVpcId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
  },
  { title: 'CreateVpcPeeringAuthorizationInput' },
)

export const CreateVpcPeeringConnectionOutputSchema = t.Object({})

export const CreateVpcPeeringConnectionInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdSchema, t.Unknown()]),
    PeerVpcAwsAccountId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
    PeerVpcId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
  },
  { title: 'CreateVpcPeeringConnectionInput' },
)

export const DeleteAliasInputSchema = t.Object(
  { AliasId: t.Intersect([AliasIdOrArnSchema, t.Unknown()]) },
  { title: 'DeleteAliasInput' },
)

export const DeleteBuildInputSchema = t.Object(
  { BuildId: t.Intersect([BuildIdOrArnSchema, t.Unknown()]) },
  { title: 'DeleteBuildInput' },
)

export const DeleteFleetInputSchema = t.Object(
  { FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]) },
  { title: 'DeleteFleetInput' },
)

export const DeleteFleetLocationsOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
  LocationStates: t.Optional(t.Intersect([LocationStateListSchema, t.Unknown()])),
})

export const DeleteFleetLocationsInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Locations: t.Intersect([LocationListSchema, t.Unknown()]),
  },
  { title: 'DeleteFleetLocationsInput' },
)

export const DeleteGameServerGroupOutputSchema = t.Object({
  GameServerGroup: t.Optional(t.Intersect([GameServerGroupSchema, t.Unknown()])),
})

export const GameServerGroupDeleteOptionSchema = t.UnionEnum(
  ['SAFE_DELETE', 'FORCE_DELETE', 'RETAIN'],
  { default: undefined },
)

export const DeleteGameServerGroupInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    DeleteOption: t.Optional(t.Intersect([GameServerGroupDeleteOptionSchema, t.Unknown()])),
  },
  { title: 'DeleteGameServerGroupInput' },
)

export const DeleteGameSessionQueueOutputSchema = t.Object({})

export const GameSessionQueueNameOrArnSchema = t.String({
  pattern: '[a-zA-Z0-9-]+|^arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 256,
})

export const DeleteGameSessionQueueInputSchema = t.Object(
  { Name: t.Intersect([GameSessionQueueNameOrArnSchema, t.Unknown()]) },
  { title: 'DeleteGameSessionQueueInput' },
)

export const DeleteLocationOutputSchema = t.Object({})

export const CustomLocationNameOrArnModelSchema = t.String({
  pattern: '^custom-[A-Za-z0-9\\-]+|^arn:.*:location\\/custom-\\S+',
  minLength: 1,
  maxLength: 128,
})

export const DeleteLocationInputSchema = t.Object(
  { LocationName: t.Intersect([CustomLocationNameOrArnModelSchema, t.Unknown()]) },
  { title: 'DeleteLocationInput' },
)

export const DeleteMatchmakingConfigurationOutputSchema = t.Object({})

export const MatchmakingConfigurationNameSchema = t.String({
  pattern: '[a-zA-Z0-9-\\.]*|^arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*',
  minLength: 1,
  maxLength: 256,
})

export const DeleteMatchmakingConfigurationInputSchema = t.Object(
  { Name: t.Intersect([MatchmakingConfigurationNameSchema, t.Unknown()]) },
  { title: 'DeleteMatchmakingConfigurationInput' },
)

export const DeleteMatchmakingRuleSetOutputSchema = t.Object({})

export const DeleteMatchmakingRuleSetInputSchema = t.Object(
  { Name: t.Intersect([MatchmakingRuleSetNameSchema, t.Unknown()]) },
  { title: 'DeleteMatchmakingRuleSetInput' },
)

export const DeleteScalingPolicyInputSchema = t.Object(
  {
    Name: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
  },
  { title: 'DeleteScalingPolicyInput' },
)

export const DeleteScriptInputSchema = t.Object(
  { ScriptId: t.Intersect([ScriptIdOrArnSchema, t.Unknown()]) },
  { title: 'DeleteScriptInput' },
)

export const DeleteVpcPeeringAuthorizationOutputSchema = t.Object({})

export const DeleteVpcPeeringAuthorizationInputSchema = t.Object(
  {
    GameLiftAwsAccountId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
    PeerVpcId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
  },
  { title: 'DeleteVpcPeeringAuthorizationInput' },
)

export const DeleteVpcPeeringConnectionOutputSchema = t.Object({})

export const DeleteVpcPeeringConnectionInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdSchema, t.Unknown()]),
    VpcPeeringConnectionId: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
  },
  { title: 'DeleteVpcPeeringConnectionInput' },
)

export const DeregisterComputeOutputSchema = t.Object({})

export const ComputeNameOrArnSchema = t.String({
  pattern: '[a-zA-Z0-9\\-]+|^arn:.*:compute\\/[a-zA-Z0-9\\-]+',
  maxLength: 1024,
})

export const DeregisterComputeInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    ComputeName: t.Intersect([ComputeNameOrArnSchema, t.Unknown()]),
  },
  { title: 'DeregisterComputeInput' },
)

export const DeregisterGameServerInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    GameServerId: t.Intersect([GameServerIdSchema, t.Unknown()]),
  },
  { title: 'DeregisterGameServerInput' },
)

export const DescribeAliasOutputSchema = t.Object({
  Alias: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
})

export const DescribeAliasInputSchema = t.Object(
  { AliasId: t.Intersect([AliasIdOrArnSchema, t.Unknown()]) },
  { title: 'DescribeAliasInput' },
)

export const DescribeBuildOutputSchema = t.Object({
  Build: t.Optional(t.Intersect([BuildSchema, t.Unknown()])),
})

export const DescribeBuildInputSchema = t.Object(
  { BuildId: t.Intersect([BuildIdOrArnSchema, t.Unknown()]) },
  { title: 'DescribeBuildInput' },
)

export const ComputeNameSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export const ComputeArnSchema = t.String({
  pattern: '^arn:.*:compute\\/[a-zA-Z0-9\\-]+',
  maxLength: 1024,
})

export const ComputeStatusSchema = t.UnionEnum(['PENDING', 'ACTIVE', 'TERMINATING'], {
  default: undefined,
})

export const GameLiftServiceSdkEndpointOutputSchema = t.String({ minLength: 1, maxLength: 128 })

export const ComputeSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    ComputeName: t.Optional(t.Intersect([ComputeNameSchema, t.Unknown()])),
    ComputeArn: t.Optional(t.Intersect([ComputeArnSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([DnsNameSchema, t.Unknown()])),
    ComputeStatus: t.Optional(t.Intersect([ComputeStatusSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    GameLiftServiceSdkEndpoint: t.Optional(
      t.Intersect([GameLiftServiceSdkEndpointOutputSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Resources used to host your game servers. A compute resource can be managed Amazon GameLift Amazon EC2 instances or your own resources.',
  },
)

export const DescribeComputeOutputSchema = t.Object({
  Compute: t.Optional(t.Intersect([ComputeSchema, t.Unknown()])),
})

export const DescribeComputeInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    ComputeName: t.Intersect([ComputeNameOrArnSchema, t.Unknown()]),
  },
  { title: 'DescribeComputeInput' },
)

export const EC2InstanceLimitSchema = t.Object(
  {
    EC2InstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    CurrentInstances: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    InstanceLimit: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  {
    description:
      'The Amazon GameLift service limits for an Amazon EC2 instance type and current utilization. Amazon GameLift allows Amazon Web Services accounts a maximum number of instances, per instance type, per Amazon Web Services Region or location, for use with Amazon GameLift. You can request an limit increase for your account by using the <b>Service limits</b> page in the Amazon GameLift console.',
  },
)

export const EC2InstanceLimitListSchema = t.Array(EC2InstanceLimitSchema)

export const DescribeEC2InstanceLimitsOutputSchema = t.Object({
  EC2InstanceLimits: t.Optional(t.Intersect([EC2InstanceLimitListSchema, t.Unknown()])),
})

export const DescribeEC2InstanceLimitsInputSchema = t.Object(
  {
    EC2InstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'DescribeEC2InstanceLimitsInput' },
)

export const FleetAttributesListSchema = t.Array(FleetAttributesSchema)

export const DescribeFleetAttributesOutputSchema = t.Object({
  FleetAttributes: t.Optional(t.Intersect([FleetAttributesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const FleetIdOrArnListSchema = t.Array(FleetIdOrArnSchema, { minItems: 1 })

export const DescribeFleetAttributesInputSchema = t.Object(
  {
    FleetIds: t.Optional(t.Intersect([FleetIdOrArnListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetAttributesInput' },
)

export const EC2InstanceCountsSchema = t.Object(
  {
    DESIRED: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    MINIMUM: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    MAXIMUM: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    PENDING: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    ACTIVE: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    IDLE: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    TERMINATING: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
  },
  {
    description:
      'Resource capacity settings. Fleet capacity is measured in Amazon EC2 instances. Pending and terminating counts are non-zero when the fleet capacity is adjusting to a scaling event or if access to resources is temporarily affected.',
  },
)

export const FleetCapacitySchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    InstanceCounts: t.Optional(EC2InstanceCountsSchema),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Current resource capacity settings in a specified fleet or location. The location value might refer to a fleet\'s remote location or its home Region. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetCapacity.html">DescribeFleetCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html">DescribeFleetLocationCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html">UpdateFleetCapacity</a> </p>',
  },
)

export const FleetCapacityListSchema = t.Array(FleetCapacitySchema)

export const DescribeFleetCapacityOutputSchema = t.Object({
  FleetCapacity: t.Optional(t.Intersect([FleetCapacityListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeFleetCapacityInputSchema = t.Object(
  {
    FleetIds: t.Optional(t.Intersect([FleetIdOrArnListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetCapacityInput' },
)

export const EventCodeSchema = t.UnionEnum(
  [
    'GENERIC_EVENT',
    'FLEET_CREATED',
    'FLEET_DELETED',
    'FLEET_SCALING_EVENT',
    'FLEET_STATE_DOWNLOADING',
    'FLEET_STATE_VALIDATING',
    'FLEET_STATE_BUILDING',
    'FLEET_STATE_ACTIVATING',
    'FLEET_STATE_ACTIVE',
    'FLEET_STATE_ERROR',
    'FLEET_INITIALIZATION_FAILED',
    'FLEET_BINARY_DOWNLOAD_FAILED',
    'FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND',
    'FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE',
    'FLEET_VALIDATION_TIMED_OUT',
    'FLEET_ACTIVATION_FAILED',
    'FLEET_ACTIVATION_FAILED_NO_INSTANCES',
    'FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED',
    'SERVER_PROCESS_INVALID_PATH',
    'SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT',
    'SERVER_PROCESS_PROCESS_READY_TIMEOUT',
    'SERVER_PROCESS_CRASHED',
    'SERVER_PROCESS_TERMINATED_UNHEALTHY',
    'SERVER_PROCESS_FORCE_TERMINATED',
    'SERVER_PROCESS_PROCESS_EXIT_TIMEOUT',
    'GAME_SESSION_ACTIVATION_TIMEOUT',
    'FLEET_CREATION_EXTRACTING_BUILD',
    'FLEET_CREATION_RUNNING_INSTALLER',
    'FLEET_CREATION_VALIDATING_RUNTIME_CONFIG',
    'FLEET_VPC_PEERING_SUCCEEDED',
    'FLEET_VPC_PEERING_FAILED',
    'FLEET_VPC_PEERING_DELETED',
    'INSTANCE_INTERRUPTED',
    'INSTANCE_RECYCLED',
  ],
  { default: undefined },
)

export const EventSchema = t.Object(
  {
    EventId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    ResourceId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    EventCode: t.Optional(t.Intersect([EventCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    EventTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PreSignedLogUrl: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  {
    description:
      'Log entry describing an event that involves Amazon GameLift resources (such as a fleet). In addition to tracking activity, event codes and messages can provide additional information for troubleshooting and debugging problems.',
  },
)

export const EventListSchema = t.Array(EventSchema)

export const DescribeFleetEventsOutputSchema = t.Object({
  Events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeFleetEventsInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetEventsInput' },
)

export const LocationUpdateStatusSchema = t.Literal('PENDING_UPDATE')

export const LocationAttributesSchema = t.Object(
  {
    LocationState: t.Optional(t.Intersect([LocationStateSchema, t.Unknown()])),
    StoppedActions: t.Optional(t.Intersect([FleetActionListSchema, t.Unknown()])),
    UpdateStatus: t.Optional(t.Intersect([LocationUpdateStatusSchema, t.Unknown()])),
  },
  { description: 'Details about a location in a multi-location fleet.' },
)

export const LocationAttributesListSchema = t.Array(LocationAttributesSchema)

export const DescribeFleetLocationAttributesOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
  LocationAttributes: t.Optional(t.Intersect([LocationAttributesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeFleetLocationAttributesInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Locations: t.Optional(t.Intersect([LocationListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetLocationAttributesInput' },
)

export const DescribeFleetLocationCapacityOutputSchema = t.Object({
  FleetCapacity: t.Optional(t.Intersect([FleetCapacitySchema, t.Unknown()])),
})

export const DescribeFleetLocationCapacityInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Location: t.Intersect([LocationStringModelSchema, t.Unknown()]),
  },
  { title: 'DescribeFleetLocationCapacityInput' },
)

export const FleetUtilizationSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    ActiveServerProcessCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    ActiveGameSessionCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    CurrentPlayerSessionCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    MaximumPlayerSessionCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Current resource utilization statistics in a specified fleet or location. The location value might refer to a fleet's remote location or its home Region.</p> <p> <b>Related actions</b> </p>",
  },
)

export const DescribeFleetLocationUtilizationOutputSchema = t.Object({
  FleetUtilization: t.Optional(t.Intersect([FleetUtilizationSchema, t.Unknown()])),
})

export const DescribeFleetLocationUtilizationInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Location: t.Intersect([LocationStringModelSchema, t.Unknown()]),
  },
  { title: 'DescribeFleetLocationUtilizationInput' },
)

export const DescribeFleetPortSettingsOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
  InboundPermissions: t.Optional(t.Intersect([IpPermissionsListSchema, t.Unknown()])),
  UpdateStatus: t.Optional(t.Intersect([LocationUpdateStatusSchema, t.Unknown()])),
  Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
})

export const DescribeFleetPortSettingsInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetPortSettingsInput' },
)

export const FleetUtilizationListSchema = t.Array(FleetUtilizationSchema)

export const DescribeFleetUtilizationOutputSchema = t.Object({
  FleetUtilization: t.Optional(t.Intersect([FleetUtilizationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeFleetUtilizationInputSchema = t.Object(
  {
    FleetIds: t.Optional(t.Intersect([FleetIdOrArnListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetUtilizationInput' },
)

export const DescribeGameServerOutputSchema = t.Object({
  GameServer: t.Optional(t.Intersect([GameServerSchema, t.Unknown()])),
})

export const DescribeGameServerInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    GameServerId: t.Intersect([GameServerIdSchema, t.Unknown()]),
  },
  { title: 'DescribeGameServerInput' },
)

export const DescribeGameServerGroupOutputSchema = t.Object({
  GameServerGroup: t.Optional(t.Intersect([GameServerGroupSchema, t.Unknown()])),
})

export const DescribeGameServerGroupInputSchema = t.Object(
  { GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]) },
  { title: 'DescribeGameServerGroupInput' },
)

export const GameServerInstanceStatusSchema = t.UnionEnum(
  ['ACTIVE', 'DRAINING', 'SPOT_TERMINATING'],
  { default: undefined },
)

export const GameServerInstanceSchema = t.Object(
  {
    GameServerGroupName: t.Optional(t.Intersect([GameServerGroupNameSchema, t.Unknown()])),
    GameServerGroupArn: t.Optional(t.Intersect([GameServerGroupArnSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([GameServerInstanceIdSchema, t.Unknown()])),
    InstanceStatus: t.Optional(t.Intersect([GameServerInstanceStatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p> Additional properties, including status, that describe an EC2 instance in a game server group. Instance configurations are set with game server group properties (see <code>DescribeGameServerGroup</code> and with the EC2 launch template that was used when creating the game server group. </p> <p>Retrieve game server instances for a game server group by calling <code>DescribeGameServerInstances</code>. </p>',
  },
)

export const GameServerInstancesSchema = t.Array(GameServerInstanceSchema)

export const DescribeGameServerInstancesOutputSchema = t.Object({
  GameServerInstances: t.Optional(t.Intersect([GameServerInstancesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const GameServerInstanceIdsSchema = t.Array(GameServerInstanceIdSchema, {
  minItems: 1,
  maxItems: 20,
})

export const DescribeGameServerInstancesInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    InstanceIds: t.Optional(t.Intersect([GameServerInstanceIdsSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeGameServerInstancesInput' },
)

export const GameSessionDetailSchema = t.Object(
  {
    GameSession: t.Optional(t.Intersect([GameSessionSchema, t.Unknown()])),
    ProtectionPolicy: t.Optional(t.Intersect([ProtectionPolicySchema, t.Unknown()])),
  },
  { description: "A game session's properties plus the protection policy currently in force." },
)

export const GameSessionDetailListSchema = t.Array(GameSessionDetailSchema)

export const DescribeGameSessionDetailsOutputSchema = t.Object({
  GameSessionDetails: t.Optional(t.Intersect([GameSessionDetailListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeGameSessionDetailsInputSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
    GameSessionId: t.Optional(t.Intersect([ArnStringModelSchema, t.Unknown()])),
    AliasId: t.Optional(t.Intersect([AliasIdOrArnSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
    StatusFilter: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeGameSessionDetailsInput' },
)

export const GameSessionPlacementStateSchema = t.UnionEnum(
  ['PENDING', 'FULFILLED', 'CANCELLED', 'TIMED_OUT', 'FAILED'],
  { default: undefined },
)

export const FloatSchema = t.Number({ format: 'float' })

export const PlayerLatencySchema = t.Object(
  {
    PlayerId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    RegionIdentifier: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    LatencyInMilliseconds: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
  },
  {
    description:
      "Regional latency information for a player, used when requesting a new game session. This value indicates the amount of time lag that exists when the player is connected to a fleet in the specified Region. The relative difference between a player's latency values for multiple Regions are used to determine which fleets are best suited to place a new game session for the player. ",
  },
)

export const PlayerLatencyListSchema = t.Array(PlayerLatencySchema)

export const PlacedPlayerSessionSchema = t.Object(
  {
    PlayerId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerSessionId: t.Optional(t.Intersect([PlayerSessionIdSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a player session. This object contains only the player ID and player session ID. To retrieve full details on a player session, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribePlayerSessions.html">DescribePlayerSessions</a> with the player session ID.',
  },
)

export const PlacedPlayerSessionListSchema = t.Array(PlacedPlayerSessionSchema)

export const GameSessionPlacementSchema = t.Object(
  {
    PlacementId: t.Optional(t.Intersect([IdStringModelSchema, t.Unknown()])),
    GameSessionQueueName: t.Optional(t.Intersect([GameSessionQueueNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([GameSessionPlacementStateSchema, t.Unknown()])),
    GameProperties: t.Optional(t.Intersect([GamePropertyListSchema, t.Unknown()])),
    MaximumPlayerSessionCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    GameSessionName: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionArn: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionRegion: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerLatencies: t.Optional(t.Intersect([PlayerLatencyListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([DnsNameSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    PlacedPlayerSessions: t.Optional(t.Intersect([PlacedPlayerSessionListSchema, t.Unknown()])),
    GameSessionData: t.Optional(t.Intersect([LargeGameSessionDataSchema, t.Unknown()])),
    MatchmakerData: t.Optional(t.Intersect([MatchmakerDataSchema, t.Unknown()])),
  },
  {
    description:
      'This object includes the full details of the original request plus the current status and start/end time stamps.',
  },
)

export const DescribeGameSessionPlacementOutputSchema = t.Object({
  GameSessionPlacement: t.Optional(t.Intersect([GameSessionPlacementSchema, t.Unknown()])),
})

export const DescribeGameSessionPlacementInputSchema = t.Object(
  { PlacementId: t.Intersect([IdStringModelSchema, t.Unknown()]) },
  { title: 'DescribeGameSessionPlacementInput' },
)

export const GameSessionQueueListSchema = t.Array(GameSessionQueueSchema)

export const DescribeGameSessionQueuesOutputSchema = t.Object({
  GameSessionQueues: t.Optional(t.Intersect([GameSessionQueueListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const GameSessionQueueNameOrArnListSchema = t.Array(GameSessionQueueNameOrArnSchema)

export const DescribeGameSessionQueuesInputSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([GameSessionQueueNameOrArnListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeGameSessionQueuesInput' },
)

export const GameSessionListSchema = t.Array(GameSessionSchema)

export const DescribeGameSessionsOutputSchema = t.Object({
  GameSessions: t.Optional(t.Intersect([GameSessionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeGameSessionsInputSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
    GameSessionId: t.Optional(t.Intersect([ArnStringModelSchema, t.Unknown()])),
    AliasId: t.Optional(t.Intersect([AliasIdOrArnSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
    StatusFilter: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeGameSessionsInput' },
)

export const InstanceIdSchema = t.String({ pattern: '[a-zA-Z0-9\\.-]+' })

export const InstanceStatusSchema = t.UnionEnum(['PENDING', 'ACTIVE', 'TERMINATING'], {
  default: undefined,
})

export const InstanceSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([DnsNameSchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InstanceStatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents an EC2 instance of virtual computing resources that hosts one or more game servers. In Amazon GameLift, a fleet can contain zero or more instances.</p> <p> <b>Related actions</b> </p>',
  },
)

export const InstanceListSchema = t.Array(InstanceSchema)

export const DescribeInstancesOutputSchema = t.Object({
  Instances: t.Optional(t.Intersect([InstanceListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeInstancesInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'DescribeInstancesInput' },
)

export const MatchmakingConfigurationStatusSchema = t.UnionEnum(
  [
    'CANCELLED',
    'COMPLETED',
    'FAILED',
    'PLACING',
    'QUEUED',
    'REQUIRES_ACCEPTANCE',
    'SEARCHING',
    'TIMED_OUT',
  ],
  { default: undefined },
)

export const StringModelSchema = t.String()

export const PlayerAttributeStringSchema = t.String({ minLength: 1, maxLength: 100 })

export const DoubleObjectSchema = t.Number({ format: 'double' })

export const PlayerAttributeStringListSchema = t.Array(PlayerAttributeStringSchema)

export const PlayerAttributeStringDoubleMapSchema = t.Record(t.String(), DoubleObjectSchema)

export const AttributeValueSchema = t.Object(
  {
    S: t.Optional(t.Intersect([PlayerAttributeStringSchema, t.Unknown()])),
    N: t.Optional(t.Intersect([DoubleObjectSchema, t.Unknown()])),
    SL: t.Optional(t.Intersect([PlayerAttributeStringListSchema, t.Unknown()])),
    SDM: t.Optional(t.Intersect([PlayerAttributeStringDoubleMapSchema, t.Unknown()])),
  },
  {
    description:
      'Values for use in player attribute key-value pairs. This object lets you specify an attribute value using any of the valid data types: string, number, string array, or data map. Each <code>AttributeValue</code> object can use only one of the available properties.',
  },
)

export const PlayerAttributeMapSchema = t.Record(t.String(), AttributeValueSchema)

export const LatencyMapSchema = t.Record(t.String(), PositiveIntegerSchema)

export const PlayerSchema = t.Object(
  {
    PlayerId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerAttributes: t.Optional(t.Intersect([PlayerAttributeMapSchema, t.Unknown()])),
    Team: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    LatencyInMs: t.Optional(t.Intersect([LatencyMapSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a player in matchmaking. When starting a matchmaking request, a player has a player ID, attributes, and may have latency data. Team information is added after a match has been successfully completed.',
  },
)

export const PlayerListSchema = t.Array(PlayerSchema)

export const MatchedPlayerSessionSchema = t.Object(
  {
    PlayerId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerSessionId: t.Optional(t.Intersect([PlayerSessionIdSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Represents a new player session that is created as a result of a successful FlexMatch match. A successful match automatically creates new player sessions for every player ID in the original matchmaking request. </p> <p>When players connect to the match's game session, they must include both player ID and player session ID in order to claim their assigned player slot.</p>",
  },
)

export const MatchedPlayerSessionListSchema = t.Array(MatchedPlayerSessionSchema)

export const GameSessionConnectionInfoSchema = t.Object(
  {
    GameSessionArn: t.Optional(t.Intersect([ArnStringModelSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([DnsNameSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    MatchedPlayerSessions: t.Optional(t.Intersect([MatchedPlayerSessionListSchema, t.Unknown()])),
  },
  {
    description:
      'Connection information for a new game session that is created in response to a start matchmaking request. Once a match is made, the FlexMatch engine creates a new game session for it. This information, including the game session endpoint and player sessions for each player in the original matchmaking request, is added to the matchmaking ticket.',
  },
)

export const MatchmakingTicketSchema = t.Object(
  {
    TicketId: t.Optional(t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()])),
    ConfigurationName: t.Optional(t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()])),
    ConfigurationArn: t.Optional(t.Intersect([MatchmakingConfigurationArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([MatchmakingConfigurationStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([StringModelSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringModelSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Players: t.Optional(t.Intersect([PlayerListSchema, t.Unknown()])),
    GameSessionConnectionInfo: t.Optional(
      t.Intersect([GameSessionConnectionInfoSchema, t.Unknown()]),
    ),
    EstimatedWaitTime: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
  },
  {
    description:
      'Ticket generated to track the progress of a matchmaking request. Each ticket is uniquely identified by a ticket ID, supplied by the requester, when creating a matchmaking request.',
  },
)

export const MatchmakingTicketListSchema = t.Array(MatchmakingTicketSchema)

export const DescribeMatchmakingOutputSchema = t.Object({
  TicketList: t.Optional(t.Intersect([MatchmakingTicketListSchema, t.Unknown()])),
})

export const MatchmakingIdListSchema = t.Array(MatchmakingIdStringModelSchema)

export const DescribeMatchmakingInputSchema = t.Object(
  { TicketIds: t.Intersect([MatchmakingIdListSchema, t.Unknown()]) },
  { title: 'DescribeMatchmakingInput' },
)

export const MatchmakingConfigurationListSchema = t.Array(MatchmakingConfigurationSchema)

export const DescribeMatchmakingConfigurationsOutputSchema = t.Object({
  Configurations: t.Optional(t.Intersect([MatchmakingConfigurationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const MatchmakingConfigurationNameListSchema = t.Array(MatchmakingConfigurationNameSchema)

export const DescribeMatchmakingConfigurationsInputSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([MatchmakingConfigurationNameListSchema, t.Unknown()])),
    RuleSetName: t.Optional(t.Intersect([MatchmakingRuleSetNameSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeMatchmakingConfigurationsInput' },
)

export const MatchmakingRuleSetListSchema = t.Array(MatchmakingRuleSetSchema)

export const DescribeMatchmakingRuleSetsOutputSchema = t.Object({
  RuleSets: t.Intersect([MatchmakingRuleSetListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const MatchmakingRuleSetNameListSchema = t.Array(MatchmakingRuleSetNameSchema, {
  minItems: 1,
  maxItems: 10,
})

export const RuleSetLimitSchema = t.Integer({ minimum: 1, maximum: 10 })

export const DescribeMatchmakingRuleSetsInputSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([MatchmakingRuleSetNameListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([RuleSetLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribeMatchmakingRuleSetsInput' },
)

export const DescribePlayerSessionsOutputSchema = t.Object({
  PlayerSessions: t.Optional(t.Intersect([PlayerSessionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribePlayerSessionsInputSchema = t.Object(
  {
    GameSessionId: t.Optional(t.Intersect([ArnStringModelSchema, t.Unknown()])),
    PlayerId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerSessionId: t.Optional(t.Intersect([PlayerSessionIdSchema, t.Unknown()])),
    PlayerSessionStatusFilter: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'DescribePlayerSessionsInput' },
)

export const DescribeRuntimeConfigurationOutputSchema = t.Object({
  RuntimeConfiguration: t.Optional(t.Intersect([RuntimeConfigurationSchema, t.Unknown()])),
})

export const DescribeRuntimeConfigurationInputSchema = t.Object(
  { FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]) },
  { title: 'DescribeRuntimeConfigurationInput' },
)

export const ScalingStatusTypeSchema = t.UnionEnum(
  ['ACTIVE', 'UPDATE_REQUESTED', 'UPDATING', 'DELETE_REQUESTED', 'DELETING', 'DELETED', 'ERROR'],
  { default: undefined },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ScalingAdjustmentTypeSchema = t.UnionEnum(
  ['ChangeInCapacity', 'ExactCapacity', 'PercentChangeInCapacity'],
  { default: undefined },
)

export const ComparisonOperatorTypeSchema = t.UnionEnum(
  [
    'GreaterThanOrEqualToThreshold',
    'GreaterThanThreshold',
    'LessThanThreshold',
    'LessThanOrEqualToThreshold',
  ],
  { default: undefined },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const MetricNameSchema = t.UnionEnum(
  [
    'ActivatingGameSessions',
    'ActiveGameSessions',
    'ActiveInstances',
    'AvailableGameSessions',
    'AvailablePlayerSessions',
    'CurrentPlayerSessions',
    'IdleInstances',
    'PercentAvailableGameSessions',
    'PercentIdleInstances',
    'QueueDepth',
    'WaitTime',
    'ConcurrentActivatableGameSessions',
  ],
  { default: undefined },
)

export const PolicyTypeSchema = t.UnionEnum(['RuleBased', 'TargetBased'], { default: undefined })

export const TargetConfigurationSchema = t.Object(
  { TargetValue: t.Intersect([DoubleSchema, t.Unknown()]) },
  {
    description:
      'Settings for a target-based scaling policy. A target-based policy tracks a particular fleet metric specifies a target value for the metric. As player usage changes, the policy triggers Amazon GameLift to adjust capacity so that the metric returns to the target value. The target configuration specifies settings as needed for the target based policy, including the target value. ',
  },
)

export const ScalingPolicySchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ScalingStatusTypeSchema, t.Unknown()])),
    ScalingAdjustment: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ScalingAdjustmentType: t.Optional(t.Intersect([ScalingAdjustmentTypeSchema, t.Unknown()])),
    ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorTypeSchema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    EvaluationPeriods: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    PolicyType: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    TargetConfiguration: t.Optional(t.Intersect([TargetConfigurationSchema, t.Unknown()])),
    UpdateStatus: t.Optional(t.Intersect([LocationUpdateStatusSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  {
    description:
      'Rule that controls how a fleet is scaled. Scaling policies are uniquely identified by the combination of name and fleet ID.',
  },
)

export const ScalingPolicyListSchema = t.Array(ScalingPolicySchema)

export const DescribeScalingPoliciesOutputSchema = t.Object({
  ScalingPolicies: t.Optional(t.Intersect([ScalingPolicyListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const DescribeScalingPoliciesInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    StatusFilter: t.Optional(t.Intersect([ScalingStatusTypeSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'DescribeScalingPoliciesInput' },
)

export const DescribeScriptOutputSchema = t.Object({
  Script: t.Optional(t.Intersect([ScriptSchema, t.Unknown()])),
})

export const DescribeScriptInputSchema = t.Object(
  { ScriptId: t.Intersect([ScriptIdOrArnSchema, t.Unknown()]) },
  { title: 'DescribeScriptInput' },
)

export const VpcPeeringAuthorizationListSchema = t.Array(VpcPeeringAuthorizationSchema)

export const DescribeVpcPeeringAuthorizationsOutputSchema = t.Object({
  VpcPeeringAuthorizations: t.Optional(
    t.Intersect([VpcPeeringAuthorizationListSchema, t.Unknown()]),
  ),
})

export const DescribeVpcPeeringAuthorizationsInputSchema = t.Object(
  {},
  { title: 'DescribeVpcPeeringAuthorizationsInput' },
)

export const VpcPeeringConnectionStatusSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents status information for a VPC peering connection. Status codes and messages are provided from EC2 (see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_VpcPeeringConnectionStateReason.html">VpcPeeringConnectionStateReason</a>). Connection status information is also communicated as a fleet event.',
  },
)

export const VpcPeeringConnectionSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    IpV4CidrBlock: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    VpcPeeringConnectionId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([VpcPeeringConnectionStatusSchema, t.Unknown()])),
    PeerVpcId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameLiftVpcId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a peering connection between a VPC on one of your Amazon Web Services accounts and the VPC for your Amazon GameLift fleets. This record may be for an active peering connection or a pending connection that has not yet been established.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export const VpcPeeringConnectionListSchema = t.Array(VpcPeeringConnectionSchema)

export const DescribeVpcPeeringConnectionsOutputSchema = t.Object({
  VpcPeeringConnections: t.Optional(t.Intersect([VpcPeeringConnectionListSchema, t.Unknown()])),
})

export const DescribeVpcPeeringConnectionsInputSchema = t.Object(
  { FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])) },
  { title: 'DescribeVpcPeeringConnectionsInput' },
)

export const GetComputeAccessOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
  ComputeName: t.Optional(t.Intersect([ComputeNameOrArnSchema, t.Unknown()])),
  ComputeArn: t.Optional(t.Intersect([ComputeArnSchema, t.Unknown()])),
  Credentials: t.Optional(t.Intersect([AwsCredentialsSchema, t.Unknown()])),
})

export const GetComputeAccessInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    ComputeName: t.Intersect([ComputeNameOrArnSchema, t.Unknown()]),
  },
  { title: 'GetComputeAccessInput' },
)

export const ComputeAuthTokenSchema = t.String({
  pattern: '^[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 64,
})

export const GetComputeAuthTokenOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
  ComputeName: t.Optional(t.Intersect([ComputeNameOrArnSchema, t.Unknown()])),
  ComputeArn: t.Optional(t.Intersect([ComputeArnSchema, t.Unknown()])),
  AuthToken: t.Optional(t.Intersect([ComputeAuthTokenSchema, t.Unknown()])),
  ExpirationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetComputeAuthTokenInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    ComputeName: t.Intersect([ComputeNameOrArnSchema, t.Unknown()]),
  },
  { title: 'GetComputeAuthTokenInput' },
)

export const GetGameSessionLogUrlOutputSchema = t.Object({
  PreSignedUrl: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const GetGameSessionLogUrlInputSchema = t.Object(
  { GameSessionId: t.Intersect([ArnStringModelSchema, t.Unknown()]) },
  { title: 'GetGameSessionLogUrlInput' },
)

export const InstanceCredentialsSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Secret: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { description: 'Set of credentials required to remotely access a fleet instance.' },
)

export const InstanceAccessSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
    InstanceId: t.Optional(t.Intersect([InstanceIdSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    OperatingSystem: t.Optional(t.Intersect([OperatingSystemSchema, t.Unknown()])),
    Credentials: t.Optional(t.Intersect([InstanceCredentialsSchema, t.Unknown()])),
  },
  { description: 'Information required to remotely connect to a fleet instance. ' },
)

export const GetInstanceAccessOutputSchema = t.Object({
  InstanceAccess: t.Optional(t.Intersect([InstanceAccessSchema, t.Unknown()])),
})

export const GetInstanceAccessInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    InstanceId: t.Intersect([InstanceIdSchema, t.Unknown()]),
  },
  { title: 'GetInstanceAccessInput' },
)

export const AliasListSchema = t.Array(AliasSchema)

export const ListAliasesOutputSchema = t.Object({
  Aliases: t.Optional(t.Intersect([AliasListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const ListAliasesInputSchema = t.Object(
  {
    RoutingStrategyType: t.Optional(t.Intersect([RoutingStrategyTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'ListAliasesInput' },
)

export const BuildListSchema = t.Array(BuildSchema)

export const ListBuildsOutputSchema = t.Object({
  Builds: t.Optional(t.Intersect([BuildListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const ListBuildsInputSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([BuildStatusSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'ListBuildsInput' },
)

export const ComputeListSchema = t.Array(ComputeSchema)

export const ListComputeOutputSchema = t.Object({
  ComputeList: t.Optional(t.Intersect([ComputeListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const ListComputeInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'ListComputeInput' },
)

export const FleetIdListSchema = t.Array(FleetIdSchema, { minItems: 1 })

export const ListFleetsOutputSchema = t.Object({
  FleetIds: t.Optional(t.Intersect([FleetIdListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const ListFleetsInputSchema = t.Object(
  {
    BuildId: t.Optional(t.Intersect([BuildIdOrArnSchema, t.Unknown()])),
    ScriptId: t.Optional(t.Intersect([ScriptIdOrArnSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'ListFleetsInput' },
)

export const GameServerGroupsSchema = t.Array(GameServerGroupSchema)

export const ListGameServerGroupsOutputSchema = t.Object({
  GameServerGroups: t.Optional(t.Intersect([GameServerGroupsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const ListGameServerGroupsInputSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'ListGameServerGroupsInput' },
)

export const GameServersSchema = t.Array(GameServerSchema)

export const ListGameServersOutputSchema = t.Object({
  GameServers: t.Optional(t.Intersect([GameServersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const SortOrderSchema = t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })

export const ListGameServersInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'ListGameServersInput' },
)

export const LocationModelListSchema = t.Array(LocationModelSchema)

export const ListLocationsOutputSchema = t.Object({
  Locations: t.Optional(t.Intersect([LocationModelListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const LocationFilterSchema = t.UnionEnum(['AWS', 'CUSTOM'], { default: undefined })

export const LocationFilterListSchema = t.Array(LocationFilterSchema, { minItems: 1, maxItems: 2 })

export const ListLocationsLimitSchema = t.Integer({ minimum: 1, maximum: 200 })

export const ListLocationsInputSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([LocationFilterListSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([ListLocationsLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'ListLocationsInput' },
)

export const ScriptListSchema = t.Array(ScriptSchema)

export const ListScriptsOutputSchema = t.Object({
  Scripts: t.Optional(t.Intersect([ScriptListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
})

export const ListScriptsInputSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
  },
  { title: 'ListScriptsInput' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const PutScalingPolicyOutputSchema = t.Object({
  Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const PutScalingPolicyInputSchema = t.Object(
  {
    Name: t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()]),
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    ScalingAdjustment: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ScalingAdjustmentType: t.Optional(t.Intersect([ScalingAdjustmentTypeSchema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorTypeSchema, t.Unknown()])),
    EvaluationPeriods: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    PolicyType: t.Optional(t.Intersect([PolicyTypeSchema, t.Unknown()])),
    TargetConfiguration: t.Optional(t.Intersect([TargetConfigurationSchema, t.Unknown()])),
  },
  { title: 'PutScalingPolicyInput' },
)

export const RegisterComputeOutputSchema = t.Object({
  Compute: t.Optional(t.Intersect([ComputeSchema, t.Unknown()])),
})

export const DnsNameInputSchema = t.String({
  pattern: '^[0-9a-zA-Z_\\-\\.]+',
  minLength: 1,
  maxLength: 256,
})

export const RegisterComputeInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    ComputeName: t.Intersect([ComputeNameSchema, t.Unknown()]),
    CertificatePath: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([DnsNameInputSchema, t.Unknown()])),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'RegisterComputeInput' },
)

export const RegisterGameServerOutputSchema = t.Object({
  GameServer: t.Optional(t.Intersect([GameServerSchema, t.Unknown()])),
})

export const RegisterGameServerInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    GameServerId: t.Intersect([GameServerIdSchema, t.Unknown()]),
    InstanceId: t.Intersect([GameServerInstanceIdSchema, t.Unknown()]),
    ConnectionInfo: t.Optional(t.Intersect([GameServerConnectionInfoSchema, t.Unknown()])),
    GameServerData: t.Optional(t.Intersect([GameServerDataSchema, t.Unknown()])),
  },
  { title: 'RegisterGameServerInput' },
)

export const RequestUploadCredentialsOutputSchema = t.Object({
  UploadCredentials: t.Optional(t.Intersect([AwsCredentialsSchema, t.Unknown()])),
  StorageLocation: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
})

export const RequestUploadCredentialsInputSchema = t.Object(
  { BuildId: t.Intersect([BuildIdOrArnSchema, t.Unknown()]) },
  { title: 'RequestUploadCredentialsInput' },
)

export const ResolveAliasOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
})

export const ResolveAliasInputSchema = t.Object(
  { AliasId: t.Intersect([AliasIdOrArnSchema, t.Unknown()]) },
  { title: 'ResolveAliasInput' },
)

export const ResumeGameServerGroupOutputSchema = t.Object({
  GameServerGroup: t.Optional(t.Intersect([GameServerGroupSchema, t.Unknown()])),
})

export const ResumeGameServerGroupInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    ResumeActions: t.Intersect([GameServerGroupActionsSchema, t.Unknown()]),
  },
  { title: 'ResumeGameServerGroupInput' },
)

export const SearchGameSessionsOutputSchema = t.Object({
  GameSessions: t.Optional(t.Intersect([GameSessionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
})

export const SearchGameSessionsInputSchema = t.Object(
  {
    FleetId: t.Optional(t.Intersect([FleetIdOrArnSchema, t.Unknown()])),
    AliasId: t.Optional(t.Intersect([AliasIdOrArnSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
    FilterExpression: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    SortExpression: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'SearchGameSessionsInput' },
)

export const StartFleetActionsOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
})

export const StartFleetActionsInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Actions: t.Intersect([FleetActionListSchema, t.Unknown()]),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'StartFleetActionsInput' },
)

export const StartGameSessionPlacementOutputSchema = t.Object({
  GameSessionPlacement: t.Optional(t.Intersect([GameSessionPlacementSchema, t.Unknown()])),
})

export const DesiredPlayerSessionSchema = t.Object(
  {
    PlayerId: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerData: t.Optional(t.Intersect([PlayerDataSchema, t.Unknown()])),
  },
  {
    description:
      'Player information for use when creating player sessions using a game session placement request.',
  },
)

export const DesiredPlayerSessionListSchema = t.Array(DesiredPlayerSessionSchema)

export const StartGameSessionPlacementInputSchema = t.Object(
  {
    PlacementId: t.Intersect([IdStringModelSchema, t.Unknown()]),
    GameSessionQueueName: t.Intersect([GameSessionQueueNameOrArnSchema, t.Unknown()]),
    GameProperties: t.Optional(t.Intersect([GamePropertyListSchema, t.Unknown()])),
    MaximumPlayerSessionCount: t.Intersect([WholeNumberSchema, t.Unknown()]),
    GameSessionName: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerLatencies: t.Optional(t.Intersect([PlayerLatencyListSchema, t.Unknown()])),
    DesiredPlayerSessions: t.Optional(t.Intersect([DesiredPlayerSessionListSchema, t.Unknown()])),
    GameSessionData: t.Optional(t.Intersect([LargeGameSessionDataSchema, t.Unknown()])),
  },
  { title: 'StartGameSessionPlacementInput' },
)

export const StartMatchBackfillOutputSchema = t.Object({
  MatchmakingTicket: t.Optional(t.Intersect([MatchmakingTicketSchema, t.Unknown()])),
})

export const StartMatchBackfillInputSchema = t.Object(
  {
    TicketId: t.Optional(t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()])),
    ConfigurationName: t.Intersect([MatchmakingConfigurationNameSchema, t.Unknown()]),
    GameSessionArn: t.Optional(t.Intersect([ArnStringModelSchema, t.Unknown()])),
    Players: t.Intersect([PlayerListSchema, t.Unknown()]),
  },
  { title: 'StartMatchBackfillInput' },
)

export const StartMatchmakingOutputSchema = t.Object({
  MatchmakingTicket: t.Optional(t.Intersect([MatchmakingTicketSchema, t.Unknown()])),
})

export const StartMatchmakingInputSchema = t.Object(
  {
    TicketId: t.Optional(t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()])),
    ConfigurationName: t.Intersect([MatchmakingConfigurationNameSchema, t.Unknown()]),
    Players: t.Intersect([PlayerListSchema, t.Unknown()]),
  },
  { title: 'StartMatchmakingInput' },
)

export const StopFleetActionsOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
})

export const StopFleetActionsInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Actions: t.Intersect([FleetActionListSchema, t.Unknown()]),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'StopFleetActionsInput' },
)

export const StopGameSessionPlacementOutputSchema = t.Object({
  GameSessionPlacement: t.Optional(t.Intersect([GameSessionPlacementSchema, t.Unknown()])),
})

export const StopGameSessionPlacementInputSchema = t.Object(
  { PlacementId: t.Intersect([IdStringModelSchema, t.Unknown()]) },
  { title: 'StopGameSessionPlacementInput' },
)

export const StopMatchmakingOutputSchema = t.Object({})

export const StopMatchmakingInputSchema = t.Object(
  { TicketId: t.Intersect([MatchmakingIdStringModelSchema, t.Unknown()]) },
  { title: 'StopMatchmakingInput' },
)

export const SuspendGameServerGroupOutputSchema = t.Object({
  GameServerGroup: t.Optional(t.Intersect([GameServerGroupSchema, t.Unknown()])),
})

export const SuspendGameServerGroupInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    SuspendActions: t.Intersect([GameServerGroupActionsSchema, t.Unknown()]),
  },
  { title: 'SuspendGameServerGroupInput' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAliasOutputSchema = t.Object({
  Alias: t.Optional(t.Intersect([AliasSchema, t.Unknown()])),
})

export const UpdateAliasInputSchema = t.Object(
  {
    AliasId: t.Intersect([AliasIdOrArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NonBlankAndLengthConstraintStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    RoutingStrategy: t.Optional(t.Intersect([RoutingStrategySchema, t.Unknown()])),
  },
  { title: 'UpdateAliasInput' },
)

export const UpdateBuildOutputSchema = t.Object({
  Build: t.Optional(t.Intersect([BuildSchema, t.Unknown()])),
})

export const UpdateBuildInputSchema = t.Object(
  {
    BuildId: t.Intersect([BuildIdOrArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
  },
  { title: 'UpdateBuildInput' },
)

export const UpdateFleetAttributesOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
})

export const UpdateFleetAttributesInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    NewGameSessionProtectionPolicy: t.Optional(t.Intersect([ProtectionPolicySchema, t.Unknown()])),
    ResourceCreationLimitPolicy: t.Optional(
      t.Intersect([ResourceCreationLimitPolicySchema, t.Unknown()]),
    ),
    MetricGroups: t.Optional(t.Intersect([MetricGroupListSchema, t.Unknown()])),
    AnywhereConfiguration: t.Optional(t.Intersect([AnywhereConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateFleetAttributesInput' },
)

export const UpdateFleetCapacityOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
  Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
})

export const UpdateFleetCapacityInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    DesiredInstances: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    MinSize: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    MaxSize: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringModelSchema, t.Unknown()])),
  },
  { title: 'UpdateFleetCapacityInput' },
)

export const UpdateFleetPortSettingsOutputSchema = t.Object({
  FleetId: t.Optional(t.Intersect([FleetIdSchema, t.Unknown()])),
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
})

export const UpdateFleetPortSettingsInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    InboundPermissionAuthorizations: t.Optional(
      t.Intersect([IpPermissionsListSchema, t.Unknown()]),
    ),
    InboundPermissionRevocations: t.Optional(t.Intersect([IpPermissionsListSchema, t.Unknown()])),
  },
  { title: 'UpdateFleetPortSettingsInput' },
)

export const UpdateGameServerOutputSchema = t.Object({
  GameServer: t.Optional(t.Intersect([GameServerSchema, t.Unknown()])),
})

export const GameServerHealthCheckSchema = t.Literal('HEALTHY')

export const UpdateGameServerInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    GameServerId: t.Intersect([GameServerIdSchema, t.Unknown()]),
    GameServerData: t.Optional(t.Intersect([GameServerDataSchema, t.Unknown()])),
    UtilizationStatus: t.Optional(t.Intersect([GameServerUtilizationStatusSchema, t.Unknown()])),
    HealthCheck: t.Optional(t.Intersect([GameServerHealthCheckSchema, t.Unknown()])),
  },
  { title: 'UpdateGameServerInput' },
)

export const UpdateGameServerGroupOutputSchema = t.Object({
  GameServerGroup: t.Optional(t.Intersect([GameServerGroupSchema, t.Unknown()])),
})

export const UpdateGameServerGroupInputSchema = t.Object(
  {
    GameServerGroupName: t.Intersect([GameServerGroupNameOrArnSchema, t.Unknown()]),
    RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    InstanceDefinitions: t.Optional(t.Intersect([InstanceDefinitionsSchema, t.Unknown()])),
    GameServerProtectionPolicy: t.Optional(
      t.Intersect([GameServerProtectionPolicySchema, t.Unknown()]),
    ),
    BalancingStrategy: t.Optional(t.Intersect([BalancingStrategySchema, t.Unknown()])),
  },
  { title: 'UpdateGameServerGroupInput' },
)

export const UpdateGameSessionOutputSchema = t.Object({
  GameSession: t.Optional(t.Intersect([GameSessionSchema, t.Unknown()])),
})

export const UpdateGameSessionInputSchema = t.Object(
  {
    GameSessionId: t.Intersect([ArnStringModelSchema, t.Unknown()]),
    MaximumPlayerSessionCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    PlayerSessionCreationPolicy: t.Optional(
      t.Intersect([PlayerSessionCreationPolicySchema, t.Unknown()]),
    ),
    ProtectionPolicy: t.Optional(t.Intersect([ProtectionPolicySchema, t.Unknown()])),
  },
  { title: 'UpdateGameSessionInput' },
)

export const UpdateGameSessionQueueOutputSchema = t.Object({
  GameSessionQueue: t.Optional(t.Intersect([GameSessionQueueSchema, t.Unknown()])),
})

export const UpdateGameSessionQueueInputSchema = t.Object(
  {
    Name: t.Intersect([GameSessionQueueNameOrArnSchema, t.Unknown()]),
    TimeoutInSeconds: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    PlayerLatencyPolicies: t.Optional(t.Intersect([PlayerLatencyPolicyListSchema, t.Unknown()])),
    Destinations: t.Optional(t.Intersect([GameSessionQueueDestinationListSchema, t.Unknown()])),
    FilterConfiguration: t.Optional(t.Intersect([FilterConfigurationSchema, t.Unknown()])),
    PriorityConfiguration: t.Optional(t.Intersect([PriorityConfigurationSchema, t.Unknown()])),
    CustomEventData: t.Optional(t.Intersect([QueueCustomEventDataSchema, t.Unknown()])),
    NotificationTarget: t.Optional(t.Intersect([QueueSnsArnStringModelSchema, t.Unknown()])),
  },
  { title: 'UpdateGameSessionQueueInput' },
)

export const UpdateMatchmakingConfigurationOutputSchema = t.Object({
  Configuration: t.Optional(t.Intersect([MatchmakingConfigurationSchema, t.Unknown()])),
})

export const UpdateMatchmakingConfigurationInputSchema = t.Object(
  {
    Name: t.Intersect([MatchmakingConfigurationNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    GameSessionQueueArns: t.Optional(t.Intersect([QueueArnsListSchema, t.Unknown()])),
    RequestTimeoutSeconds: t.Optional(
      t.Intersect([MatchmakingRequestTimeoutIntegerSchema, t.Unknown()]),
    ),
    AcceptanceTimeoutSeconds: t.Optional(
      t.Intersect([MatchmakingAcceptanceTimeoutIntegerSchema, t.Unknown()]),
    ),
    AcceptanceRequired: t.Optional(t.Intersect([BooleanModelSchema, t.Unknown()])),
    RuleSetName: t.Optional(t.Intersect([MatchmakingRuleSetNameSchema, t.Unknown()])),
    NotificationTarget: t.Optional(t.Intersect([SnsArnStringModelSchema, t.Unknown()])),
    AdditionalPlayerCount: t.Optional(t.Intersect([WholeNumberSchema, t.Unknown()])),
    CustomEventData: t.Optional(t.Intersect([CustomEventDataSchema, t.Unknown()])),
    GameProperties: t.Optional(t.Intersect([GamePropertyListSchema, t.Unknown()])),
    GameSessionData: t.Optional(t.Intersect([GameSessionDataSchema, t.Unknown()])),
    BackfillMode: t.Optional(t.Intersect([BackfillModeSchema, t.Unknown()])),
    FlexMatchMode: t.Optional(t.Intersect([FlexMatchModeSchema, t.Unknown()])),
  },
  { title: 'UpdateMatchmakingConfigurationInput' },
)

export const UpdateRuntimeConfigurationOutputSchema = t.Object({
  RuntimeConfiguration: t.Optional(t.Intersect([RuntimeConfigurationSchema, t.Unknown()])),
})

export const UpdateRuntimeConfigurationInputSchema = t.Object(
  {
    FleetId: t.Intersect([FleetIdOrArnSchema, t.Unknown()]),
    RuntimeConfiguration: t.Intersect([RuntimeConfigurationSchema, t.Unknown()]),
  },
  { title: 'UpdateRuntimeConfigurationInput' },
)

export const UpdateScriptOutputSchema = t.Object({
  Script: t.Optional(t.Intersect([ScriptSchema, t.Unknown()])),
})

export const UpdateScriptInputSchema = t.Object(
  {
    ScriptId: t.Intersect([ScriptIdOrArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([NonZeroAndMaxStringSchema, t.Unknown()])),
    StorageLocation: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    ZipFile: t.Optional(t.Intersect([ZipBlobSchema, t.Unknown()])),
  },
  { title: 'UpdateScriptInput' },
)

export const ValidateMatchmakingRuleSetOutputSchema = t.Object({
  Valid: t.Optional(t.Intersect([BooleanModelSchema, t.Unknown()])),
})

export const ValidateMatchmakingRuleSetInputSchema = t.Object(
  { RuleSetBody: t.Intersect([RuleSetBodySchema, t.Unknown()]) },
  { title: 'ValidateMatchmakingRuleSetInput' },
)
