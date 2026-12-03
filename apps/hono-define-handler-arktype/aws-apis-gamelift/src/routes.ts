import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AcceptMatchOutputSchema = type({})

export type AcceptMatchOutput = typeof AcceptMatchOutputSchema.infer

export const MatchmakingIdStringModelSchema = type('string')
  .and(/[a-zA-Z0-9-\.]*/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type MatchmakingIdStringModel = typeof MatchmakingIdStringModelSchema.infer

export const NonZeroAndMaxStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NonZeroAndMaxString = typeof NonZeroAndMaxStringSchema.infer

export const StringListSchema = type(NonZeroAndMaxStringSchema).array()

export type StringList = typeof StringListSchema.infer

export const AcceptanceTypeSchema = type("'ACCEPT' | 'REJECT'")

export type AcceptanceType = typeof AcceptanceTypeSchema.infer

export const AcceptMatchInputSchema = type({
  TicketId: type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for a matchmaking ticket. The ticket must be in status <code>REQUIRES_ACCEPTANCE</code>; otherwise this request will fail.',
    ),
  ),
  PlayerIds: type(StringListSchema).and(
    type('unknown').describe(
      'A unique identifier for a player delivering the response. This parameter can include one or multiple player IDs.',
    ),
  ),
  AcceptanceType: type(AcceptanceTypeSchema).and(
    type('unknown').describe('Player response to the proposed match.'),
  ),
})

export type AcceptMatchInput = typeof AcceptMatchInputSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const UnsupportedRegionExceptionSchema = type('unknown')

export type UnsupportedRegionException = typeof UnsupportedRegionExceptionSchema.infer

export const GameServerGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9-\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GameServerGroupName = typeof GameServerGroupNameSchema.infer

export const GameServerGroupArnSchema = type('string')
  .and(/^arn:.*:gameservergroup\/[a-zA-Z0-9-\.]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GameServerGroupArn = typeof GameServerGroupArnSchema.infer

export const GameServerIdSchema = type('string')
  .and(/[a-zA-Z0-9-\.]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GameServerId = typeof GameServerIdSchema.infer

export const GameServerInstanceIdSchema = type('string')
  .and(/^i-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))

export type GameServerInstanceId = typeof GameServerInstanceIdSchema.infer

export const GameServerConnectionInfoSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type GameServerConnectionInfo = typeof GameServerConnectionInfoSchema.infer

export const GameServerDataSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GameServerData = typeof GameServerDataSchema.infer

export const GameServerClaimStatusSchema = type("'CLAIMED'")

export type GameServerClaimStatus = typeof GameServerClaimStatusSchema.infer

export const GameServerUtilizationStatusSchema = type("'AVAILABLE' | 'UTILIZED'")

export type GameServerUtilizationStatus = typeof GameServerUtilizationStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const GameServerSchema = type({
  'GameServerGroupName?': type(GameServerGroupNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group where the game server is running.',
    ),
  ),
  'GameServerGroupArn?': type(GameServerGroupArnSchema).and(
    type('unknown').describe(
      'The ARN identifier for the game server group where the game server is located.',
    ),
  ),
  'GameServerId?': type(GameServerIdSchema).and(
    type('unknown').describe(
      'A custom string that uniquely identifies the game server. Game server IDs are developer-defined and are unique across all game server groups in an Amazon Web Services account.',
    ),
  ),
  'InstanceId?': type(GameServerInstanceIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
    ),
  ),
  'ConnectionInfo?': type(GameServerConnectionInfoSchema).and(
    type('unknown').describe(
      'The port and IP address that must be used to establish a client connection to the game server.',
    ),
  ),
  'GameServerData?': type(GameServerDataSchema).and(
    type('unknown').describe(
      'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers.',
    ),
  ),
  'ClaimStatus?': type(GameServerClaimStatusSchema).and(
    type('unknown').describe(
      'Indicates when an available game server has been reserved for gameplay but has not yet started hosting a game. Once it is claimed, the game server remains in <code>CLAIMED</code> status for a maximum of one minute. During this time, game clients connect to the game server to start the game and trigger the game server to update its utilization status. After one minute, the game server claim status reverts to null.',
    ),
  ),
  'UtilizationStatus?': type(GameServerUtilizationStatusSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the game server is currently available for new games or is busy. Possible statuses include:</p> <ul> <li> <p> <code>AVAILABLE</code> - The game server is available to be claimed. A game server that has been claimed remains in this status until it reports game hosting activity. </p> </li> <li> <p> <code>UTILIZED</code> - The game server is currently hosting a game session with players. </p> </li> </ul>',
    ),
  ),
  'RegistrationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp that indicates when the game server registered. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'LastClaimTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp that indicates the last time the game server was claimed. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). This value is used to calculate when a claimed game server\'s status should revert to null.',
    ),
  ),
  'LastHealthCheckTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Timestamp that indicates the last time the game server was updated with health status. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). After game server registration, this property is only changed when a game server update specifies a health check value.',
    ),
  ),
}).describe(
  '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties describing a game server that is running on an instance in a game server group. </p> <p>A game server is created by a successful call to <code>RegisterGameServer</code> and deleted by calling <code>DeregisterGameServer</code>. A game server is claimed to host a game session by calling <code>ClaimGameServer</code>. </p>',
)

export type GameServer = typeof GameServerSchema.infer

export const ClaimGameServerOutputSchema = type({
  'GameServer?': type(GameServerSchema).and(
    type('unknown').describe('Object that describes the newly claimed game server.'),
  ),
})

export type ClaimGameServerOutput = typeof ClaimGameServerOutputSchema.infer

export const GameServerGroupNameOrArnSchema = type('string')
  .and(/[a-zA-Z0-9-\.]+|^arn:.*:gameservergroup\/[a-zA-Z0-9-\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GameServerGroupNameOrArn = typeof GameServerGroupNameOrArnSchema.infer

export const ClaimGameServerInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group where the game server is running. If you are not specifying a game server to claim, this value identifies where you want Amazon GameLift FleetIQ to look for an available game server to claim. ',
    ),
  ),
  'GameServerId?': type(GameServerIdSchema).and(
    type('unknown').describe(
      'A custom string that uniquely identifies the game server to claim. If this parameter is left empty, Amazon GameLift FleetIQ searches for an available game server in the specified game server group.',
    ),
  ),
  'GameServerData?': type(GameServerDataSchema).and(
    type('unknown').describe(
      'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
    ),
  ),
})

export type ClaimGameServerInput = typeof ClaimGameServerInputSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const OutOfCapacityExceptionSchema = type('unknown')

export type OutOfCapacityException = typeof OutOfCapacityExceptionSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const AliasIdSchema = type('string').and(/^alias-\S+/)

export type AliasId = typeof AliasIdSchema.infer

export const NonBlankAndLengthConstraintStringSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NonBlankAndLengthConstraintString = typeof NonBlankAndLengthConstraintStringSchema.infer

export const AliasArnSchema = type('string').and(/^arn:.*:alias\/alias-\S+/)

export type AliasArn = typeof AliasArnSchema.infer

export const FreeTextSchema = type('string')

export type FreeText = typeof FreeTextSchema.infer

export const RoutingStrategyTypeSchema = type("'SIMPLE' | 'TERMINAL'")

export type RoutingStrategyType = typeof RoutingStrategyTypeSchema.infer

export const FleetIdSchema = type('string').and(/^fleet-\S+/)

export type FleetId = typeof FleetIdSchema.infer

export const RoutingStrategySchema = type({
  'Type?': type(RoutingStrategyTypeSchema).and(
    type('unknown').describe(
      '<p>The type of routing strategy for the alias.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> - The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> - The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the message embedded.</p> </li> </ul>',
    ),
  ),
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that the alias points to. This value is the fleet ID, not the fleet ARN.',
    ),
  ),
  'Message?': type(FreeTextSchema).and(
    type('unknown').describe('The message text to be used with a terminal routing strategy.'),
  ),
}).describe(
  '<p>The routing configuration for a fleet alias.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type RoutingStrategy = typeof RoutingStrategySchema.infer

export const AliasSchema = type({
  'AliasId?': type(AliasIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the alias. Alias IDs are unique within a Region.',
    ),
  ),
  'Name?': type(NonBlankAndLengthConstraintStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
    ),
  ),
  'AliasArn?': type(AliasArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift alias resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::alias/alias-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift alias ARN, the resource ID matches the alias ID value.',
    ),
  ),
  'Description?': type(FreeTextSchema).and(
    type('unknown').describe('A human-readable description of an alias.'),
  ),
  'RoutingStrategy?': type(RoutingStrategySchema).and(
    type('unknown').describe(
      'The routing configuration, including routing type and fleet target, for the alias. ',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time that this data object was last modified. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
}).describe(
  '<p>Properties that describe an alias resource.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type Alias = typeof AliasSchema.infer

export const CreateAliasOutputSchema = type({
  'Alias?': type(AliasSchema).and(type('unknown').describe('The newly created alias resource.')),
})

export type CreateAliasOutput = typeof CreateAliasOutputSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The key for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'The value for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
    ),
  ),
}).describe(
  '<p>A label that you can assign to a Amazon GameLift resource. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href="http://aws.amazon.com/answers/account-management/aws-tagging-strategies/"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateAliasInputSchema = type({
  Name: type(NonBlankAndLengthConstraintStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A human-readable description of the alias.'),
  ),
  RoutingStrategy: type(RoutingStrategySchema).and(
    type('unknown').describe(
      'The routing configuration, including routing type and fleet target, for the alias. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new alias resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})

export type CreateAliasInput = typeof CreateAliasInputSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const TaggingFailedExceptionSchema = type('unknown')

export type TaggingFailedException = typeof TaggingFailedExceptionSchema.infer

export const BuildIdSchema = type('string').and(/^build-\S+/)

export type BuildId = typeof BuildIdSchema.infer

export const BuildArnSchema = type('string').and(/^arn:.*:build\/build-\S+/)

export type BuildArn = typeof BuildArnSchema.infer

export const BuildStatusSchema = type("'INITIALIZED' | 'READY' | 'FAILED'")

export type BuildStatus = typeof BuildStatusSchema.infer

export const PositiveLongSchema = type('number.integer >= 1')

export type PositiveLong = typeof PositiveLongSchema.infer

export const OperatingSystemSchema = type(
  "'WINDOWS_2012' | 'AMAZON_LINUX' | 'AMAZON_LINUX_2' | 'WINDOWS_2016'",
)

export type OperatingSystem = typeof OperatingSystemSchema.infer

export const ServerSdkVersionSchema = type('string')
  .and(/^\d+\.\d+\.\d+$/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Data type used for server SDK version.')

export type ServerSdkVersion = typeof ServerSdkVersionSchema.infer

export const BuildSchema = type({
  'BuildId?': type(BuildIdSchema).and(
    type('unknown').describe('A unique identifier for the build.'),
  ),
  'BuildArn?': type(BuildArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) assigned to a Amazon GameLift build resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::build/build-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift build ARN, the resource ID matches the <i>BuildId</i> value.',
    ),
  ),
  'Name?': type(FreeTextSchema).and(
    type('unknown').describe(
      'A descriptive label associated with a build. Build names don\'t need to be unique. It can be set using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateBuild.html">CreateBuild</a> or <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/UpdateBuild">UpdateBuild</a>.',
    ),
  ),
  'Version?': type(FreeTextSchema).and(
    type('unknown').describe(
      "Version information associated with a build or script. Version strings don't need to be unique.",
    ),
  ),
  'Status?': type(BuildStatusSchema).and(
    type('unknown').describe(
      '<p>Current status of the build.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
    ),
  ),
  'SizeOnDisk?': type(PositiveLongSchema).and(
    type('unknown').describe(
      'File size of the uploaded game build, expressed in bytes. When the build status is <code>INITIALIZED</code> or when using a custom Amazon S3 storage location, this value is 0.',
    ),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      'Operating system that the game server binaries are built to run on. This value determines the type of fleet resources that you can use for this build.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'ServerSdkVersion?': type(ServerSdkVersionSchema).and(
    type('unknown').describe(
      'The Amazon GameLift Server SDK version used to develop your game server.',
    ),
  ),
}).describe(
  '<p>Properties describing a custom game build.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type Build = typeof BuildSchema.infer

export const NonEmptyStringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type NonEmptyString = typeof NonEmptyStringSchema.infer

export const AwsCredentialsSchema = type({
  'AccessKeyId?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Temporary key allowing access to the Amazon GameLift S3 account.'),
  ),
  'SecretAccessKey?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Temporary secret key allowing access to the Amazon GameLift S3 account.',
    ),
  ),
  'SessionToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Token used to associate a specific build ID with the files uploaded using these credentials.',
    ),
  ),
}).describe(
  'Temporary access credentials used for uploading game build files to Amazon GameLift. They are valid for a limited time. If they expire before you upload your game build, get a new set by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>.',
)

export type AwsCredentials = typeof AwsCredentialsSchema.infer

export const S3LocationSchema = type({
  'Bucket?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "<p>An Amazon S3 bucket identifier. Thename of the S3 bucket.</p> <note> <p>Amazon GameLift doesn't support uploading from Amazon S3 buckets with names that contain a dot (.).</p> </note>",
    ),
  ),
  'Key?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The name of the zip file that contains the build files or script files. ',
    ),
  ),
  'RoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access the S3 bucket.',
    ),
  ),
  'ObjectVersion?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The version of the file, if object versioning is turned on for the bucket. Amazon GameLift uses this information when retrieving files from an S3 bucket that you own. Use this parameter to specify a specific version of the file. If not set, the latest version of the file is retrieved. ',
    ),
  ),
}).describe(
  'The location in Amazon S3 where build or script files are stored for access by Amazon GameLift.',
)

export type S3Location = typeof S3LocationSchema.infer

export const CreateBuildOutputSchema = type({
  'Build?': type(BuildSchema).and(
    type('unknown').describe(
      'The newly created build resource, including a unique build IDs and status. ',
    ),
  ),
  'UploadCredentials?': type(AwsCredentialsSchema).and(
    type('unknown').describe(
      'This element is returned only when the operation is called without a storage location. It contains credentials to use when you are uploading a build file to an Amazon S3 bucket that is owned by Amazon GameLift. Credentials have a limited life span. To refresh these credentials, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>. ',
    ),
  ),
  'StorageLocation?': type(S3LocationSchema).and(
    type('unknown').describe(
      'Amazon S3 location for your game build file, including bucket name and key.',
    ),
  ),
})

export type CreateBuildOutput = typeof CreateBuildOutputSchema.infer

export const CreateBuildInputSchema = type({
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label associated with a build. Build names don't need to be unique. You can change this value later. ",
    ),
  ),
  'Version?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "Version information associated with a build or script. Version strings don't need to be unique. You can change this value later. ",
    ),
  ),
  'StorageLocation?': type(S3LocationSchema).and(
    type('unknown').describe(
      '<p>Information indicating where your game build files are stored. Use this parameter only when creating a build with files stored in an Amazon S3 bucket that you own. The storage location must specify an Amazon S3 bucket name and key. The location must also specify a role ARN that you set up to allow Amazon GameLift to access your Amazon S3 bucket. The S3 bucket and your new build must be in the same Region.</p> <p>If a <code>StorageLocation</code> is specified, the size of your file can be found in your Amazon S3 bucket. Amazon GameLift will report a <code>SizeOnDisk</code> of 0. </p>',
    ),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      "The operating system that you built the game server binaries to run on. This value determines the type of fleet resources that you can use for this build. If your game build contains multiple executables, they all must run on the same operating system. If an operating system isn't specified when creating a build, Amazon GameLift uses the default value (WINDOWS_2012). This value can't be changed later.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new build resource. Tags are developer defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
    ),
  ),
  'ServerSdkVersion?': type(ServerSdkVersionSchema).and(
    type('unknown').describe(
      'A server SDK version you used when integrating your game server build with Amazon GameLift. For more information see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-custom-intro.html">Integrate games with custom game servers</a>. By default Amazon GameLift sets this value to <code>4.0.2</code>.',
    ),
  ),
})

export type CreateBuildInput = typeof CreateBuildInputSchema.infer

export const FleetArnSchema = type('string').and(/^arn:.*:fleet\/fleet-\S+/)

export type FleetArn = typeof FleetArnSchema.infer

export const FleetTypeSchema = type("'ON_DEMAND' | 'SPOT'")

export type FleetType = typeof FleetTypeSchema.infer

export const EC2InstanceTypeSchema = type.enumerated(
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
)

export type EC2InstanceType = typeof EC2InstanceTypeSchema.infer

export const FleetStatusSchema = type(
  "'NEW' | 'DOWNLOADING' | 'VALIDATING' | 'BUILDING' | 'ACTIVATING' | 'ACTIVE' | 'DELETING' | 'ERROR' | 'TERMINATED' | 'NOT_FOUND'",
)

export type FleetStatus = typeof FleetStatusSchema.infer

export const ScriptIdSchema = type('string').and(/^script-\S+/)

export type ScriptId = typeof ScriptIdSchema.infer

export const ScriptArnSchema = type('string').and(/^arn:.*:script\/script-\S+/)

export type ScriptArn = typeof ScriptArnSchema.infer

export const LaunchPathStringModelSchema = type('string')
  .and(/[A-Za-z0-9_:.+\/\\\- ]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type LaunchPathStringModel = typeof LaunchPathStringModelSchema.infer

export const LaunchParametersStringModelSchema = type('string')
  .and(/[A-Za-z0-9_:.+\/\\\- =@;{},?'\[\]"]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type LaunchParametersStringModel = typeof LaunchParametersStringModelSchema.infer

export const ProtectionPolicySchema = type("'NoProtection' | 'FullProtection'")

export type ProtectionPolicy = typeof ProtectionPolicySchema.infer

export const WholeNumberSchema = type('number.integer >= 0')

export type WholeNumber = typeof WholeNumberSchema.infer

export const ResourceCreationLimitPolicySchema = type({
  'NewGameSessionsPerCreator?': type(WholeNumberSchema).and(
    type('unknown').describe(
      "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
    ),
  ),
  'PolicyPeriodInMinutes?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The time span used in evaluating the resource creation limit policy. ',
    ),
  ),
}).describe(
  "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
)

export type ResourceCreationLimitPolicy = typeof ResourceCreationLimitPolicySchema.infer

export const MetricGroupSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MetricGroup = typeof MetricGroupSchema.infer

export const MetricGroupListSchema = type(type(MetricGroupSchema).array()).and(
  type('unknown[] <= 1'),
)

export type MetricGroupList = typeof MetricGroupListSchema.infer

export const FleetActionSchema = type("'AUTO_SCALING'")

export type FleetAction = typeof FleetActionSchema.infer

export const FleetActionListSchema = type(type(FleetActionSchema).array()).and(
  type('unknown[] == 1'),
)

export type FleetActionList = typeof FleetActionListSchema.infer

export const CertificateTypeSchema = type("'DISABLED' | 'GENERATED'")

export type CertificateType = typeof CertificateTypeSchema.infer

export const CertificateConfigurationSchema = type({
  CertificateType: type(CertificateTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether a TLS/SSL certificate is generated for a fleet. </p> <p>Valid values include: </p> <ul> <li> <p> <b>GENERATED</b> - Generate a TLS/SSL certificate for this fleet.</p> </li> <li> <p> <b>DISABLED</b> - (default) Do not generate a TLS/SSL certificate for this fleet. </p> </li> </ul>',
    ),
  ),
}).describe(
  'Determines whether a TLS/SSL certificate is generated for a fleet. This feature must be enabled when creating the fleet. All instances in a fleet share the same certificate. The certificate can be retrieved by calling the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-serversdk.html">Amazon GameLift Server SDK</a> operation <code>GetInstanceCertificate</code>. ',
)

export type CertificateConfiguration = typeof CertificateConfigurationSchema.infer

export const ComputeTypeSchema = type("'EC2' | 'ANYWHERE'")

export type ComputeType = typeof ComputeTypeSchema.infer

export const NonNegativeLimitedLengthDoubleSchema = type('string')
  .and(/^\d{1,5}(?:\.\d{1,5})?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))

export type NonNegativeLimitedLengthDouble = typeof NonNegativeLimitedLengthDoubleSchema.infer

export const AnywhereConfigurationSchema = type({
  Cost: type(NonNegativeLimitedLengthDoubleSchema).and(
    type('unknown').describe(
      'The cost to run your fleet per hour. Amazon GameLift uses the provided cost of your fleet to balance usage in queues. For more information about queues, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-intro.html">Setting up queues</a> in the <i>Amazon GameLift Developer Guide</i>.',
    ),
  ),
}).describe('Amazon GameLift Anywhere configuration options for your Anywhere fleets.')

export type AnywhereConfiguration = typeof AnywhereConfigurationSchema.infer

export const FleetAttributesSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift fleet ARN, the resource ID matches the <code>FleetId</code> value.',
    ),
  ),
  'FleetType?': type(FleetTypeSchema).and(
    type('unknown').describe(
      'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
    ),
  ),
  'InstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'The Amazon EC2 instance type that determines the computing resources of each instance in the fleet. Instance type defines the CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A human-readable description of the fleet.'),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'TerminationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'Status?': type(FleetStatusSchema).and(
    type('unknown').describe(
      '<p>Current status of the fleet. Possible fleet statuses include the following:</p> <ul> <li> <p> <b>NEW</b> -- A new fleet has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet no longer exists.</p> </li> </ul>',
    ),
  ),
  'BuildId?': type(BuildIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the build resource that is deployed on instances in this fleet.',
    ),
  ),
  'BuildArn?': type(BuildArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the Amazon GameLift build resource that is deployed on instances in this fleet. In a GameLift build ARN, the resource ID matches the <code>BuildId</code> value.',
    ),
  ),
  'ScriptId?': type(ScriptIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the Realtime script resource that is deployed on instances in this fleet.',
    ),
  ),
  'ScriptArn?': type(ScriptArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift script resource that is deployed on instances in this fleet. In a GameLift script ARN, the resource ID matches the <code>ScriptId</code> value.',
    ),
  ),
  'ServerLaunchPath?': type(LaunchPathStringModelSchema).and(
    type('unknown').describe(
      ' <b>This parameter is no longer used.</b> Server launch paths are now defined using the fleet\'s <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/RuntimeConfiguration.html">RuntimeConfiguration</a> . Requests that use this parameter instead continue to be valid.',
    ),
  ),
  'ServerLaunchParameters?': type(LaunchParametersStringModelSchema).and(
    type('unknown').describe(
      " <b>This parameter is no longer used.</b> Server launch parameters are now defined using the fleet's runtime configuration . Requests that use this parameter instead continue to be valid.",
    ),
  ),
  'LogPaths?': type(StringListSchema).and(
    type('unknown').describe(
      ' <b>This parameter is no longer used.</b> Game session log paths are now defined using the Amazon GameLift server API <code>ProcessReady()</code> <code>logParameters</code>. See more information in the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api-ref.html#gamelift-sdk-server-api-ref-dataypes-process">Server API Reference</a>. ',
    ),
  ),
  'NewGameSessionProtectionPolicy?': type(ProtectionPolicySchema).and(
    type('unknown').describe(
      '<p>The type of game session protection to set on all new instances that are started in the fleet.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
    ),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe(
      "The operating system of the fleet's computing resources. A fleet's operating system is determined by the OS of the build or script that is deployed on this fleet.",
    ),
  ),
  'ResourceCreationLimitPolicy?': ResourceCreationLimitPolicySchema,
  'MetricGroups?': type(MetricGroupListSchema).and(
    type('unknown').describe(
      'Name of a metric group that metrics for this fleet are added to. In Amazon CloudWatch, you can view aggregated metrics for fleets that are in a metric group. A fleet can be included in only one metric group at a time.',
    ),
  ),
  'StoppedActions?': type(FleetActionListSchema).and(
    type('unknown').describe(
      'A list of fleet activity that has been suspended using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html">StopFleetActions</a> . This includes fleet auto-scaling.',
    ),
  ),
  'InstanceRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>.',
    ),
  ),
  'CertificateConfiguration?': CertificateConfigurationSchema,
  'ComputeType?': type(ComputeTypeSchema).and(
    type('unknown').describe(
      'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift.',
    ),
  ),
  'AnywhereConfiguration?': AnywhereConfigurationSchema,
}).describe(
  '<p>Describes a Amazon GameLift fleet of game hosting resources.</p> <p> <b>Related actions</b> </p>',
)

export type FleetAttributes = typeof FleetAttributesSchema.infer

export const LocationStringModelSchema = type('string')
  .and(/^[A-Za-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type LocationStringModel = typeof LocationStringModelSchema.infer

export const LocationStateSchema = type({
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location, expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ',
    ),
  ),
  'Status?': type(FleetStatusSchema).and(
    type('unknown').describe('The life-cycle status of a fleet location. '),
  ),
}).describe(
  "<p>A fleet location and its life-cycle state. A location state object might be used to describe a fleet's remote location or home Region. Life-cycle state tracks the progress of launching the first instance in a new location and preparing it for game hosting, and then removing all instances and deleting the location from the fleet.</p> <ul> <li> <p> <b>NEW</b> -- A new fleet location has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet location, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet location.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet location request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet location no longer exists.</p> </li> <li> <p> <b>NOT_FOUND</b> -- The fleet location was not found. This could be because the custom location was removed or not created. </p> </li> </ul>",
)

export type LocationState = typeof LocationStateSchema.infer

export const LocationStateListSchema = type(LocationStateSchema).array()

export type LocationStateList = typeof LocationStateListSchema.infer

export const CreateFleetOutputSchema = type({
  'FleetAttributes?': type(FleetAttributesSchema).and(
    type('unknown').describe(
      'The properties for the new fleet, including the current status. All fleets are placed in <code>NEW</code> status on creation. ',
    ),
  ),
  'LocationStates?': type(LocationStateListSchema).and(
    type('unknown').describe(
      "The fleet's locations and life-cycle status of each location. For new fleets, the status of all locations is set to <code>NEW</code>. During fleet creation, Amazon GameLift updates each location status as instances are deployed there and prepared for game hosting. This list includes an entry for the fleet's home Region. For fleets with no remote locations, only one entry, representing the home Region, is returned.",
    ),
  ),
})

export type CreateFleetOutput = typeof CreateFleetOutputSchema.infer

export const BuildIdOrArnSchema = type('string').and(/^build-\S+|^arn:.*:build\/build-\S+/)

export type BuildIdOrArn = typeof BuildIdOrArnSchema.infer

export const ScriptIdOrArnSchema = type('string').and(/^script-\S+|^arn:.*:script\/script-\S+/)

export type ScriptIdOrArn = typeof ScriptIdOrArnSchema.infer

export const PortNumberSchema = type('number.integer >= 1 & number.integer <= 60000')

export type PortNumber = typeof PortNumberSchema.infer

export const NonBlankStringSchema = type('string').and(/[^\s]+/)

export type NonBlankString = typeof NonBlankStringSchema.infer

export const IpProtocolSchema = type("'TCP' | 'UDP'")

export type IpProtocol = typeof IpProtocolSchema.infer

export const IpPermissionSchema = type({
  FromPort: type(PortNumberSchema).and(
    type('unknown').describe(
      '<p>A starting value for a range of allowed port numbers.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
    ),
  ),
  ToPort: type(PortNumberSchema).and(
    type('unknown').describe(
      '<p>An ending value for a range of allowed port numbers. Port numbers are end-inclusive. This value must be equal to or greater than <code>FromPort</code>.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
    ),
  ),
  IpRange: type(NonBlankStringSchema).and(
    type('unknown').describe(
      'A range of allowed IP addresses. This value must be expressed in CIDR notation. Example: "<code>000.000.000.000/[subnet mask]</code>" or optionally the shortened version "<code>0.0.0.0/[subnet mask]</code>".',
    ),
  ),
  Protocol: type(IpProtocolSchema).and(
    type('unknown').describe('The network communication protocol used by the fleet.'),
  ),
}).describe(
  "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an instance in a fleet. New game sessions are assigned an IP address/port number combination, which must fall into the fleet's allowed ranges. Fleets with custom game builds must have permissions explicitly set. For Realtime Servers fleets, Amazon GameLift automatically opens two port ranges, one for TCP messaging and one for UDP.",
)

export type IpPermission = typeof IpPermissionSchema.infer

export const IpPermissionsListSchema = type(type(IpPermissionSchema).array()).and(
  type('unknown[] <= 50'),
)

export type IpPermissionsList = typeof IpPermissionsListSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 1')

export type PositiveInteger = typeof PositiveIntegerSchema.infer

export const ServerProcessSchema = type({
  LaunchPath: type(LaunchPathStringModelSchema).and(
    type('unknown').describe(
      '<p>The location of a game build executable or the Realtime script file that contains the <code>Init()</code> function. Game builds and Realtime scripts are installed on instances at the root: </p> <ul> <li> <p>Windows (custom game builds only): <code>C:\\game</code>. Example: "<code>C:\\game\\MyGame\\server.exe</code>" </p> </li> <li> <p>Linux: <code>/local/game</code>. Examples: "<code>/local/game/MyGame/server.exe</code>" or "<code>/local/game/MyRealtimeScript.js</code>"</p> </li> </ul>',
    ),
  ),
  'Parameters?': type(LaunchParametersStringModelSchema).and(
    type('unknown').describe(
      'An optional list of parameters to pass to the server executable or Realtime script on launch.',
    ),
  ),
  ConcurrentExecutions: type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The number of server processes using this configuration that run concurrently on each instance.',
    ),
  ),
}).describe(
  "A set of instructions for launching server processes on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Server process configurations are part of a fleet's runtime configuration.",
)

export type ServerProcess = typeof ServerProcessSchema.infer

export const ServerProcessListSchema = type(type(ServerProcessSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type ServerProcessList = typeof ServerProcessListSchema.infer

export const MaxConcurrentGameSessionActivationsSchema = type(
  'number.integer >= 1 & number.integer <= 2147483647',
)

export type MaxConcurrentGameSessionActivations =
  typeof MaxConcurrentGameSessionActivationsSchema.infer

export const GameSessionActivationTimeoutSecondsSchema = type(
  'number.integer >= 1 & number.integer <= 600',
)

export type GameSessionActivationTimeoutSeconds =
  typeof GameSessionActivationTimeoutSecondsSchema.infer

export const RuntimeConfigurationSchema = type({
  'ServerProcesses?': type(ServerProcessListSchema).and(
    type('unknown').describe(
      'A collection of server process configurations that identify what server processes to run on each instance in a fleet.',
    ),
  ),
  'MaxConcurrentGameSessionActivations?': type(MaxConcurrentGameSessionActivationsSchema).and(
    type('unknown').describe(
      'The number of game sessions in status <code>ACTIVATING</code> to allow on an instance. This setting limits the instance resources that can be used for new game activations at any one time.',
    ),
  ),
  'GameSessionActivationTimeoutSeconds?': type(GameSessionActivationTimeoutSecondsSchema).and(
    type('unknown').describe(
      'The maximum amount of time (in seconds) allowed to launch a new game session and have it report ready to host players. During this time, the game session is in status <code>ACTIVATING</code>. If the game session does not become active before the timeout, it is ended and the game session status is changed to <code>TERMINATED</code>.',
    ),
  ),
}).describe(
  '<p>A collection of server process configurations that describe the set of processes to run on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Amazon GameLift launches the configured processes, manages their life cycle, and replaces them as needed. Each instance checks regularly for an updated runtime configuration. </p> <p>A Amazon GameLift instance is limited to 50 processes running concurrently. To calculate the total number of processes in a runtime configuration, add the values of the <code>ConcurrentExecutions</code> parameter for each server process. Learn more about <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-multiprocess.html"> Running Multiple Processes on a Fleet</a>.</p>',
)

export type RuntimeConfiguration = typeof RuntimeConfigurationSchema.infer

export const LocationConfigurationSchema = type({
  Location: type(LocationStringModelSchema).and(
    type('unknown').describe(
      'An Amazon Web Services Region code, such as <code>us-west-2</code>. ',
    ),
  ),
}).describe(
  'A remote location where a multi-location fleet can deploy game servers for game hosting. ',
)

export type LocationConfiguration = typeof LocationConfigurationSchema.infer

export const LocationConfigurationListSchema = type(type(LocationConfigurationSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type LocationConfigurationList = typeof LocationConfigurationListSchema.infer

export const CreateFleetInputSchema = type({
  Name: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A description for the fleet.'),
  ),
  'BuildId?': type(BuildIdOrArnSchema).and(
    type('unknown').describe(
      'The unique identifier for a custom game server build to be deployed on fleet instances. You can use either the build ID or ARN. The build must be uploaded to Amazon GameLift and in <code>READY</code> status. This fleet property cannot be changed later.',
    ),
  ),
  'ScriptId?': type(ScriptIdOrArnSchema).and(
    type('unknown').describe(
      'The unique identifier for a Realtime configuration script to be deployed on fleet instances. You can use either the script ID or ARN. Scripts must be uploaded to Amazon GameLift prior to creating the fleet. This fleet property cannot be changed later.',
    ),
  ),
  'ServerLaunchPath?': type(LaunchPathStringModelSchema).and(
    type('unknown').describe(
      ' <b>This parameter is no longer used.</b> Specify a server launch path using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
    ),
  ),
  'ServerLaunchParameters?': type(LaunchParametersStringModelSchema).and(
    type('unknown').describe(
      ' <b>This parameter is no longer used.</b> Specify server launch parameters using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
    ),
  ),
  'LogPaths?': type(StringListSchema).and(
    type('unknown').describe(
      ' <b>This parameter is no longer used.</b> To specify where Amazon GameLift should store log files once a server process shuts down, use the Amazon GameLift server API <code>ProcessReady()</code> and specify one or more directory paths in <code>logParameters</code>. For more information, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-initialize">Initialize the server process</a> in the <i>Amazon GameLift Developer Guide</i>. ',
    ),
  ),
  'EC2InstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'The Amazon GameLift-supported Amazon EC2 instance type to use for all fleet instances. Instance type determines the computing resources that will be used to host your game servers, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions of Amazon EC2 instance types.',
    ),
  ),
  'EC2InboundPermissions?': type(IpPermissionsListSchema).and(
    type('unknown').describe(
      'The allowed IP address ranges and port settings that allow inbound traffic to access game sessions on this fleet. If the fleet is hosting a custom game build, this property must be set before players can connect to game sessions. For Realtime Servers fleets, Amazon GameLift automatically sets TCP and UDP ranges. ',
    ),
  ),
  'NewGameSessionProtectionPolicy?': type(ProtectionPolicySchema).and(
    type('unknown').describe(
      '<p>The status of termination protection for active game sessions on the fleet. By default, this property is set to <code>NoProtection</code>. You can also set game session protection for an individual game session by calling <a href="gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a>.</p> <ul> <li> <p> <b>NoProtection</b> - Game sessions can be terminated during active gameplay as a result of a scale-down event. </p> </li> <li> <p> <b>FullProtection</b> - Game sessions in <code>ACTIVE</code> status cannot be terminated during a scale-down event.</p> </li> </ul>',
    ),
  ),
  'RuntimeConfiguration?': type(RuntimeConfigurationSchema).and(
    type('unknown').describe(
      '<p>Instructions for how to launch and maintain server processes on instances in the fleet. The runtime configuration defines one or more server process configurations, each identifying a build executable or Realtime script file and the number of processes of that type to run concurrently. </p> <note> <p>The <code>RuntimeConfiguration</code> parameter is required unless the fleet is being configured using the older parameters <code>ServerLaunchPath</code> and <code>ServerLaunchParameters</code>, which are still supported for backward compatibility.</p> </note>',
    ),
  ),
  'ResourceCreationLimitPolicy?': type(ResourceCreationLimitPolicySchema).and(
    type('unknown').describe(
      'A policy that limits the number of game sessions that an individual player can create on instances in this fleet within a specified span of time.',
    ),
  ),
  'MetricGroups?': type(MetricGroupListSchema).and(
    type('unknown').describe(
      'The name of an Amazon Web Services CloudWatch metric group to add this fleet to. A metric group is used to aggregate the metrics for multiple fleets. You can specify an existing metric group name or set a new name to create a new metric group. A fleet can be included in only one metric group at a time. ',
    ),
  ),
  'PeerVpcAwsAccountId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Used when peering your Amazon GameLift fleet with a VPC, the unique identifier for the Amazon Web Services account that owns the VPC. You can find your account ID in the Amazon Web Services Management Console under account settings. ',
    ),
  ),
  'PeerVpcId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
    ),
  ),
  'FleetType?': type(FleetTypeSchema).and(
    type('unknown').describe(
      'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
    ),
  ),
  'InstanceRoleArn?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>. This property cannot be changed after the fleet is created.',
    ),
  ),
  'CertificateConfiguration?': type(CertificateConfigurationSchema).and(
    type('unknown').describe(
      '<p>Prompts Amazon GameLift to generate a TLS/SSL certificate for the fleet. Amazon GameLift uses the certificates to encrypt traffic between game clients and the game servers running on Amazon GameLift. By default, the <code>CertificateConfiguration</code> is <code>DISABLED</code>. You can\'t change this property after you create the fleet. </p> <p>Certificate Manager (ACM) certificates expire after 13 months. Certificate expiration can cause fleets to fail, preventing players from connecting to instances in the fleet. We recommend you replace fleets before 13 months, consider using fleet aliases for a smooth transition.</p> <note> <p>ACM isn\'t available in all Amazon Web Services regions. A fleet creation request with certificate generation enabled in an unsupported Region, fails with a 4xx error. For more information about the supported Regions, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html">Supported Regions</a> in the <i>Certificate Manager User Guide</i>.</p> </note>',
    ),
  ),
  'Locations?': type(LocationConfigurationListSchema).and(
    type('unknown').describe(
      "<p>A set of remote locations to deploy additional instances to and manage as part of the fleet. This parameter can only be used when creating fleets in Amazon Web Services Regions that support multiple locations. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. To create a fleet with instances in the home Region only, don't use this parameter. </p> <p>To use this parameter, Amazon GameLift requires you to use your home location in the request.</p>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new fleet resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
  'ComputeType?': type(ComputeTypeSchema).and(
    type('unknown').describe(
      'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift. By default, this property is set to <code>EC2</code>.',
    ),
  ),
  'AnywhereConfiguration?': type(AnywhereConfigurationSchema).and(
    type('unknown').describe('Amazon GameLift Anywhere configuration options.'),
  ),
})

export type CreateFleetInput = typeof CreateFleetInputSchema.infer

export const FleetIdOrArnSchema = type('string').and(/^fleet-\S+|^arn:.*:fleet\/fleet-\S+/)

export type FleetIdOrArn = typeof FleetIdOrArnSchema.infer

export const CreateFleetLocationsOutputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that was updated with new locations.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
    ),
  ),
  'LocationStates?': type(LocationStateListSchema).and(
    type('unknown').describe(
      "The remote locations that are being added to the fleet, and the life-cycle status of each location. For new locations, the status is set to <code>NEW</code>. During location creation, Amazon GameLift updates each location's status as instances are deployed there and prepared for game hosting. This list does not include the fleet home Region or any remote locations that were already added to the fleet.",
    ),
  ),
})

export type CreateFleetLocationsOutput = typeof CreateFleetLocationsOutputSchema.infer

export const CreateFleetLocationsInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to add locations to. You can use either the fleet ID or ARN value.',
    ),
  ),
  Locations: type(LocationConfigurationListSchema).and(
    type('unknown').describe(
      'A list of locations to deploy additional instances to and manage as part of the fleet. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
    ),
  ),
})

export type CreateFleetLocationsInput = typeof CreateFleetLocationsInputSchema.infer

export const InvalidFleetStatusExceptionSchema = type('unknown')

export type InvalidFleetStatusException = typeof InvalidFleetStatusExceptionSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/^arn:.*:role\/[\w+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const GameServerGroupInstanceTypeSchema = type.enumerated(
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
)

export type GameServerGroupInstanceType = typeof GameServerGroupInstanceTypeSchema.infer

export const WeightedCapacitySchema = type('string')
  .and(/^[\u0031-\u0039][\u0030-\u0039]{0,2}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))

export type WeightedCapacity = typeof WeightedCapacitySchema.infer

export const InstanceDefinitionSchema = type({
  InstanceType: type(GameServerGroupInstanceTypeSchema).and(
    type('unknown').describe('An Amazon EC2 instance type designation.'),
  ),
  'WeightedCapacity?': type(WeightedCapacitySchema).and(
    type('unknown').describe(
      'Instance weighting that indicates how much this instance type contributes to the total capacity of a game server group. Instance weights are used by Amazon GameLift FleetIQ to calculate the instance type\'s cost per unit hour and better identify the most cost-effective options. For detailed information on weighting instance capacity, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html">Instance Weighting</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. Default value is "1".',
    ),
  ),
}).describe(
  '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An allowed instance type for a game server group. All game server groups must have at least two instance types defined for it. Amazon GameLift FleetIQ periodically evaluates each defined instance type for viability. It then updates the Auto Scaling group with the list of viable instance types.</p>',
)

export type InstanceDefinition = typeof InstanceDefinitionSchema.infer

export const InstanceDefinitionsSchema = type(type(InstanceDefinitionSchema).array()).and(
  type('2 <= unknown[] <= 20'),
)

export type InstanceDefinitions = typeof InstanceDefinitionsSchema.infer

export const BalancingStrategySchema = type("'SPOT_ONLY' | 'SPOT_PREFERRED' | 'ON_DEMAND_ONLY'")

export type BalancingStrategy = typeof BalancingStrategySchema.infer

export const GameServerProtectionPolicySchema = type("'NO_PROTECTION' | 'FULL_PROTECTION'")

export type GameServerProtectionPolicy = typeof GameServerProtectionPolicySchema.infer

export const AutoScalingGroupArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AutoScalingGroupArn = typeof AutoScalingGroupArnSchema.infer

export const GameServerGroupStatusSchema = type(
  "'NEW' | 'ACTIVATING' | 'ACTIVE' | 'DELETE_SCHEDULED' | 'DELETING' | 'DELETED' | 'ERROR'",
)

export type GameServerGroupStatus = typeof GameServerGroupStatusSchema.infer

export const GameServerGroupActionSchema = type("'REPLACE_INSTANCE_TYPES'")

export type GameServerGroupAction = typeof GameServerGroupActionSchema.infer

export const GameServerGroupActionsSchema = type(type(GameServerGroupActionSchema).array()).and(
  type('unknown[] == 1'),
)

export type GameServerGroupActions = typeof GameServerGroupActionsSchema.infer

export const GameServerGroupSchema = type({
  'GameServerGroupName?': type(GameServerGroupNameSchema).and(
    type('unknown').describe(
      'A developer-defined identifier for the game server group. The name is unique for each Region in each Amazon Web Services account.',
    ),
  ),
  'GameServerGroupArn?': type(GameServerGroupArnSchema).and(
    type('unknown').describe('A generated unique ID for the game server group.'),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
    ),
  ),
  'InstanceDefinitions?': type(InstanceDefinitionsSchema).and(
    type('unknown').describe(
      'The set of Amazon EC2 instance types that Amazon GameLift FleetIQ can use when balancing and automatically scaling instances in the corresponding Auto Scaling group. ',
    ),
  ),
  'BalancingStrategy?': type(BalancingStrategySchema).and(
    type('unknown').describe(
      '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
    ),
  ),
  'GameServerProtectionPolicy?': type(GameServerProtectionPolicySchema).and(
    type('unknown').describe(
      'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. ',
    ),
  ),
  'AutoScalingGroupArn?': type(AutoScalingGroupArnSchema).and(
    type('unknown').describe(
      'A generated unique ID for the Amazon EC2 Auto Scaling group that is associated with this game server group.',
    ),
  ),
  'Status?': type(GameServerGroupStatusSchema).and(
    type('unknown').describe(
      '<p>The current status of the game server group. Possible statuses include:</p> <ul> <li> <p> <code>NEW</code> - Amazon GameLift FleetIQ has validated the <code>CreateGameServerGroup()</code> request. </p> </li> <li> <p> <code>ACTIVATING</code> - Amazon GameLift FleetIQ is setting up a game server group, which includes creating an Auto Scaling group in your Amazon Web Services account. </p> </li> <li> <p> <code>ACTIVE</code> - The game server group has been successfully created. </p> </li> <li> <p> <code>DELETE_SCHEDULED</code> - A request to delete the game server group has been received. </p> </li> <li> <p> <code>DELETING</code> - Amazon GameLift FleetIQ has received a valid <code>DeleteGameServerGroup()</code> request and is processing it. Amazon GameLift FleetIQ must first complete and release hosts before it deletes the Auto Scaling group and the game server group. </p> </li> <li> <p> <code>DELETED</code> - The game server group has been successfully deleted. </p> </li> <li> <p> <code>ERROR</code> - The asynchronous processes of activating or deleting a game server group has failed, resulting in an error state.</p> </li> </ul>',
    ),
  ),
  'StatusReason?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Additional information about the current game server group status. This information might provide additional insight on groups that are in <code>ERROR</code> status.',
    ),
  ),
  'SuspendedActions?': type(GameServerGroupActionsSchema).and(
    type('unknown').describe(
      'A list of activities that are currently suspended for this game server group. If this property is empty, all activities are occurring.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A timestamp that indicates when this game server group was last updated.',
    ),
  ),
}).describe(
  '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties that describe a game server group resource. A game server group manages certain properties related to a corresponding Amazon EC2 Auto Scaling group. </p> <p>A game server group is created by a successful call to <code>CreateGameServerGroup</code> and deleted by calling <code>DeleteGameServerGroup</code>. Game server group activity can be temporarily suspended and resumed by calling <code>SuspendGameServerGroup</code> and <code>ResumeGameServerGroup</code>, respectively. </p>',
)

export type GameServerGroup = typeof GameServerGroupSchema.infer

export const CreateGameServerGroupOutputSchema = type({
  'GameServerGroup?': type(GameServerGroupSchema).and(
    type('unknown').describe(
      "The newly created game server group object, including the new ARN value for the Amazon GameLift FleetIQ game server group and the object's status. The Amazon EC2 Auto Scaling group ARN is initially null, since the group has not yet been created. This value is added once the game server group status reaches <code>ACTIVE</code>. ",
    ),
  ),
})

export type CreateGameServerGroupOutput = typeof CreateGameServerGroupOutputSchema.infer

export const LaunchTemplateIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type LaunchTemplateId = typeof LaunchTemplateIdSchema.infer

export const LaunchTemplateNameSchema = type('string')
  .and(/[a-zA-Z0-9\(\)\.\-\/_]+/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type LaunchTemplateName = typeof LaunchTemplateNameSchema.infer

export const LaunchTemplateVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type LaunchTemplateVersion = typeof LaunchTemplateVersionSchema.infer

export const LaunchTemplateSpecificationSchema = type({
  'LaunchTemplateId?': type(LaunchTemplateIdSchema).and(
    type('unknown').describe('A unique identifier for an existing Amazon EC2 launch template.'),
  ),
  'LaunchTemplateName?': type(LaunchTemplateNameSchema).and(
    type('unknown').describe('A readable identifier for an existing Amazon EC2 launch template. '),
  ),
  'Version?': type(LaunchTemplateVersionSchema).and(
    type('unknown').describe(
      'The version of the Amazon EC2 launch template to use. If no version is specified, the default version will be used. With Amazon EC2, you can specify a default version for a launch template. If none is set, the default is the first version created.',
    ),
  ),
}).describe(
  '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An Amazon Elastic Compute Cloud launch template that contains configuration settings and game server code to be deployed to all instances in a game server group. The launch template is specified when creating a new game server group. </p>',
)

export type LaunchTemplateSpecification = typeof LaunchTemplateSpecificationSchema.infer

export const NonNegativeDoubleSchema = type('number >= 0')

export type NonNegativeDouble = typeof NonNegativeDoubleSchema.infer

export const TargetTrackingConfigurationSchema = type({
  TargetValue: type(NonNegativeDoubleSchema).and(
    type('unknown').describe(
      'Desired value to use with a game server group target-based scaling policy. ',
    ),
  ),
}).describe(
  '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Settings for a target-based scaling policy as part of a <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_GameServerGroupAutoScalingPolicy.html">GameServerGroupAutoScalingPolicy</a> . These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. </p>',
)

export type TargetTrackingConfiguration = typeof TargetTrackingConfigurationSchema.infer

export const GameServerGroupAutoScalingPolicySchema = type({
  'EstimatedInstanceWarmup?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'Length of time, in seconds, it takes for a new instance to start new game server processes and register with Amazon GameLift FleetIQ. Specifying a warm-up time can be useful, particularly with game servers that take a long time to start up, because it avoids prematurely starting new instances. ',
    ),
  ),
  TargetTrackingConfiguration: type(TargetTrackingConfigurationSchema).and(
    type('unknown').describe(
      'Settings for a target-based scaling policy applied to Auto Scaling group. These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. ',
    ),
  ),
}).describe(
  '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Configuration settings for intelligent automatic scaling that uses target tracking. These settings are used to add an Auto Scaling policy when creating the corresponding Auto Scaling group. After the Auto Scaling group is created, all updates to Auto Scaling policies, including changing this policy and adding or removing other policies, is done directly on the Auto Scaling group. </p>',
)

export type GameServerGroupAutoScalingPolicy = typeof GameServerGroupAutoScalingPolicySchema.infer

export const VpcSubnetSchema = type('string')
  .and(/^subnet-[0-9a-z]+$/)
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))

export type VpcSubnet = typeof VpcSubnetSchema.infer

export const VpcSubnetsSchema = type(type(VpcSubnetSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type VpcSubnets = typeof VpcSubnetsSchema.infer

export const CreateGameServerGroupInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameSchema).and(
    type('unknown').describe(
      'An identifier for the new game server group. This value is used to generate unique ARN identifiers for the Amazon EC2 Auto Scaling group and the Amazon GameLift FleetIQ game server group. The name must be unique per Region per Amazon Web Services account.',
    ),
  ),
  RoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
    ),
  ),
  MinSize: type(WholeNumberSchema).and(
    type('unknown').describe(
      'The minimum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and Amazon EC2 do not scale down the group below this minimum. In production, this value should be set to at least 1. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
    ),
  ),
  MaxSize: type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and EC2 do not scale up the group above this maximum. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
    ),
  ),
  LaunchTemplate: type(LaunchTemplateSpecificationSchema).and(
    type('unknown').describe(
      '<p>The Amazon EC2 launch template that contains configuration settings and game server code to be deployed to all instances in the game server group. You can specify the template using either the template name or ID. For help with creating a launch template, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a Launch Template for an Auto Scaling Group</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.</p> <note> <p>If you specify network interfaces in your launch template, you must explicitly set the property <code>AssociatePublicIpAddress</code> to "true". If no network interface is specified in the launch template, Amazon GameLift FleetIQ uses your account\'s default VPC.</p> </note>',
    ),
  ),
  InstanceDefinitions: type(InstanceDefinitionsSchema).and(
    type('unknown').describe(
      'The Amazon EC2 instance types and sizes to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
    ),
  ),
  'AutoScalingPolicy?': type(GameServerGroupAutoScalingPolicySchema).and(
    type('unknown').describe(
      'Configuration settings to define a scaling policy for the Auto Scaling group that is optimized for game hosting. The scaling policy uses the metric <code>"PercentUtilizedGameServers"</code> to maintain a buffer of idle game servers that can immediately accommodate new games and players. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
    ),
  ),
  'BalancingStrategy?': type(BalancingStrategySchema).and(
    type('unknown').describe(
      '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
    ),
  ),
  'GameServerProtectionPolicy?': type(GameServerProtectionPolicySchema).and(
    type('unknown').describe(
      'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
    ),
  ),
  'VpcSubnets?': type(VpcSubnetsSchema).and(
    type('unknown').describe(
      "A list of virtual private cloud (VPC) subnets to use with instances in the game server group. By default, all Amazon GameLift FleetIQ-supported Availability Zones are used. You can use this parameter to specify VPCs that you've set up. This property cannot be updated after the game server group is created, and the corresponding Auto Scaling group will always use the property value that is set with this request, even if the Auto Scaling group is updated directly.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new game server group resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources is useful for resource management, access management, and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})

export type CreateGameServerGroupInput = typeof CreateGameServerGroupInputSchema.infer

export const GameSessionStatusSchema = type(
  "'ACTIVE' | 'ACTIVATING' | 'TERMINATED' | 'TERMINATING' | 'ERROR'",
)

export type GameSessionStatus = typeof GameSessionStatusSchema.infer

export const GameSessionStatusReasonSchema = type("'INTERRUPTED'")

export type GameSessionStatusReason = typeof GameSessionStatusReasonSchema.infer

export const GamePropertyKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
)

export type GamePropertyKey = typeof GamePropertyKeySchema.infer

export const GamePropertyValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 96 || ctx.mustBe('at most 96 characters'),
)

export type GamePropertyValue = typeof GamePropertyValueSchema.infer

export const GamePropertySchema = type({
  Key: type(GamePropertyKeySchema).and(type('unknown').describe('The game property identifier.')),
  Value: type(GamePropertyValueSchema).and(type('unknown').describe('The game property value.')),
}).describe(
  'Set of key-value pairs that contain information about a game session. When included in a game session request, these properties communicate details to be used when setting up the new game session. For example, a game property might specify a game mode, level, or map. Game properties are passed to the game server process when initiating a new game session. For more information, see the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-create"> Amazon GameLift Developer Guide</a>.',
)

export type GameProperty = typeof GamePropertySchema.infer

export const GamePropertyListSchema = type(type(GamePropertySchema).array()).and(
  type('unknown[] <= 16'),
)

export type GamePropertyList = typeof GamePropertyListSchema.infer

export const IpAddressSchema = type('string')
  .and(/^[0-9A-Fa-f\:\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IpAddress = typeof IpAddressSchema.infer

export const DnsNameSchema = type('string')

export type DnsName = typeof DnsNameSchema.infer

export const PlayerSessionCreationPolicySchema = type("'ACCEPT_ALL' | 'DENY_ALL'")

export type PlayerSessionCreationPolicy = typeof PlayerSessionCreationPolicySchema.infer

export const LargeGameSessionDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'))

export type LargeGameSessionData = typeof LargeGameSessionDataSchema.infer

export const MatchmakerDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 390000 || ctx.mustBe('at most 390000 characters'))

export type MatchmakerData = typeof MatchmakerDataSchema.infer

export const GameSessionSchema = type({
  'GameSessionId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the game session. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>.',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a game session. Session names do not need to be unique.',
    ),
  ),
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that the game session is running on.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that this game session is running on. ',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'TerminationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'CurrentPlayerSessionCount?': type(WholeNumberSchema).and(
    type('unknown').describe('Number of players currently in the game session.'),
  ),
  'MaximumPlayerSessionCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum number of players that can be connected simultaneously to the game session.',
    ),
  ),
  'Status?': type(GameSessionStatusSchema).and(
    type('unknown').describe(
      'Current status of the game session. A game session must have an <code>ACTIVE</code> status to have player sessions.',
    ),
  ),
  'StatusReason?': type(GameSessionStatusReasonSchema).and(
    type('unknown').describe(
      'Provides additional information about game session status. <code>INTERRUPTED</code> indicates that the game session was hosted on a spot instance that was reclaimed, causing the active game session to be terminated.',
    ),
  ),
  'GameProperties?': type(GamePropertyListSchema).and(
    type('unknown').describe(
      'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
    ),
  ),
  'DnsName?': type(DnsNameSchema).and(
    type('unknown').describe(
      '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
    ),
  ),
  'Port?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
    ),
  ),
  'PlayerSessionCreationPolicy?': type(PlayerSessionCreationPolicySchema).and(
    type('unknown').describe('Indicates whether or not the game session is accepting new players.'),
  ),
  'CreatorId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a player. This ID is used to enforce a resource protection policy (if one exists), that limits the number of game sessions a player can create.',
    ),
  ),
  'GameSessionData?': type(LargeGameSessionDataSchema).and(
    type('unknown').describe(
      'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
  'MatchmakerData?': type(MatchmakerDataSchema).and(
    type('unknown').describe(
      'Information about the matchmaking process that was used to create the game session. It is in JSON syntax, formatted as a string. In addition the matchmaking configuration used, it contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>. Matchmaker data is useful when requesting match backfills, and is updated whenever new players are added during a successful backfill (see <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartMatchBackfill.html">StartMatchBackfill</a>). ',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      "The fleet location where the game session is running. This value might specify the fleet's home Region or a remote location. Location is expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ",
    ),
  ),
}).describe(
  '<p>Properties describing a game session.</p> <p>A game session in ACTIVE status can host players. When a game session ends, its status is set to <code>TERMINATED</code>. </p> <p>Once the session ends, the game session object is retained for 30 days. This means you can reuse idempotency token values after this time. Game session logs are retained for 14 days.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type GameSession = typeof GameSessionSchema.infer

export const CreateGameSessionOutputSchema = type({
  'GameSession?': type(GameSessionSchema).and(
    type('unknown').describe('Object that describes the newly created game session record.'),
  ),
})

export type CreateGameSessionOutput = typeof CreateGameSessionOutputSchema.infer

export const AliasIdOrArnSchema = type('string').and(/^alias-\S+|^arn:.*:alias\/alias-\S+/)

export type AliasIdOrArn = typeof AliasIdOrArnSchema.infer

export const IdStringModelSchema = type('string')
  .and(/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))

export type IdStringModel = typeof IdStringModelSchema.infer

export const CreateGameSessionInputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to create a game session in. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
    ),
  ),
  'AliasId?': type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the alias associated with the fleet to create a game session in. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
    ),
  ),
  MaximumPlayerSessionCount: type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum number of players that can be connected simultaneously to the game session.',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a game session. Session names do not need to be unique.',
    ),
  ),
  'GameProperties?': type(GamePropertyListSchema).and(
    type('unknown').describe(
      'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
  'CreatorId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "<p>A unique identifier for a player or entity creating the game session. </p> <p>If you add a resource creation limit policy to a fleet, the <code>CreateGameSession</code> operation requires a <code>CreatorId</code>. Amazon GameLift limits the number of game session creation requests with the same <code>CreatorId</code> in a specified time period.</p> <p>If you your fleet doesn't have a resource creation limit policy and you provide a <code>CreatorId</code> in your <code>CreateGameSession</code> requests, Amazon GameLift limits requests to one request per <code>CreatorId</code> per second.</p> <p>To not limit <code>CreateGameSession</code> requests with the same <code>CreatorId</code>, don't provide a <code>CreatorId</code> in your <code>CreateGameSession</code> request.</p>",
    ),
  ),
  'GameSessionId?': type(IdStringModelSchema).and(
    type('unknown').describe(
      "<p> <i>This parameter is deprecated. Use <code>IdempotencyToken</code> instead.</i> </p> <p>Custom string that uniquely identifies a request for a new game session. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID.</p>",
    ),
  ),
  'IdempotencyToken?': type(IdStringModelSchema).and(
    type('unknown').describe(
      "Custom string that uniquely identifies the new game session request. This is useful for ensuring that game session requests with the same idempotency token are processed only once. Subsequent requests with the same string return the original <code>GameSession</code> object, with an updated status. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>. Idempotency tokens remain in use for 30 days after a game session has ended; game session objects are retained for this time period and then deleted.",
    ),
  ),
  'GameSessionData?': type(LargeGameSessionDataSchema).and(
    type('unknown').describe(
      'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      "A fleet's remote location to place the new game session in. If this parameter is not set, the new game session is placed in the fleet's home Region. Specify a remote location with an Amazon Web Services Region code such as <code>us-west-2</code>. ",
    ),
  ),
})

export type CreateGameSessionInput = typeof CreateGameSessionInputSchema.infer

export const TerminalRoutingStrategyExceptionSchema = type('unknown')

export type TerminalRoutingStrategyException = typeof TerminalRoutingStrategyExceptionSchema.infer

export const FleetCapacityExceededExceptionSchema = type('unknown')

export type FleetCapacityExceededException = typeof FleetCapacityExceededExceptionSchema.infer

export const IdempotentParameterMismatchExceptionSchema = type('unknown')

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchExceptionSchema.infer

export const GameSessionQueueNameSchema = type('string')
  .and(/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GameSessionQueueName = typeof GameSessionQueueNameSchema.infer

export const GameSessionQueueArnSchema = type('string')
  .and(/^arn:.*:gamesessionqueue\/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GameSessionQueueArn = typeof GameSessionQueueArnSchema.infer

export const PlayerLatencyPolicySchema = type({
  'MaximumIndividualPlayerLatencyMilliseconds?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum latency value that is allowed for any player, in milliseconds. All policies must have a value set for this property.',
    ),
  ),
  'PolicyDurationSeconds?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The length of time, in seconds, that the policy is enforced while placing a new game session. A null value for this property means that the policy is enforced until the queue times out.',
    ),
  ),
}).describe(
  'Sets a latency cap for individual players when placing a game session. With a latency policy in force, a game session cannot be placed in a fleet location where a player reports latency higher than the cap. Latency policies are used only with placement request that provide player latency information. Player latency policies can be stacked to gradually relax latency requirements over time. ',
)

export type PlayerLatencyPolicy = typeof PlayerLatencyPolicySchema.infer

export const PlayerLatencyPolicyListSchema = type(PlayerLatencyPolicySchema).array()

export type PlayerLatencyPolicyList = typeof PlayerLatencyPolicyListSchema.infer

export const ArnStringModelSchema = type('string')
  .and(/[a-zA-Z0-9:\/-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ArnStringModel = typeof ArnStringModelSchema.infer

export const GameSessionQueueDestinationSchema = type({
  'DestinationArn?': type(ArnStringModelSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is assigned to fleet or fleet alias. ARNs, which include a fleet ID or alias ID and a Region name, provide a unique identifier across all Regions.',
    ),
  ),
}).describe(
  "A fleet or alias designated in a game session queue. Queues fulfill requests for new game sessions by placing a new game session on any of the queue's destinations. ",
)

export type GameSessionQueueDestination = typeof GameSessionQueueDestinationSchema.infer

export const GameSessionQueueDestinationListSchema = type(GameSessionQueueDestinationSchema).array()

export type GameSessionQueueDestinationList = typeof GameSessionQueueDestinationListSchema.infer

export const LocationListSchema = type(type(LocationStringModelSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type LocationList = typeof LocationListSchema.infer

export const FilterConfigurationSchema = type({
  'AllowedLocations?': type(LocationListSchema).and(
    type('unknown').describe(
      ' A list of locations to allow game session placement in, in the form of Amazon Web Services Region codes such as <code>us-west-2</code>. ',
    ),
  ),
}).describe(
  'A list of fleet locations where a game session queue can place new game sessions. You can use a filter to temporarily turn off placements for specific locations. For queues that have multi-location fleets, you can use a filter configuration allow placement with some, but not all of these locations.',
)

export type FilterConfiguration = typeof FilterConfigurationSchema.infer

export const PriorityTypeSchema = type("'LATENCY' | 'COST' | 'DESTINATION' | 'LOCATION'")

export type PriorityType = typeof PriorityTypeSchema.infer

export const PriorityTypeListSchema = type(type(PriorityTypeSchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type PriorityTypeList = typeof PriorityTypeListSchema.infer

export const PriorityConfigurationSchema = type({
  'PriorityOrder?': type(PriorityTypeListSchema).and(
    type('unknown').describe(
      '<p>The recommended sequence to use when prioritizing where to place new game sessions. Each type can only be listed once.</p> <ul> <li> <p> <code>LATENCY</code> -- FleetIQ prioritizes locations where the average player latency (provided in each game session request) is lowest. </p> </li> <li> <p> <code>COST</code> -- FleetIQ prioritizes destinations with the lowest current hosting costs. Cost is evaluated based on the location, instance type, and fleet type (Spot or On-Demand) for each destination in the queue.</p> </li> <li> <p> <code>DESTINATION</code> -- FleetIQ prioritizes based on the order that destinations are listed in the queue configuration.</p> </li> <li> <p> <code>LOCATION</code> -- FleetIQ prioritizes based on the provided order of locations, as defined in <code>LocationOrder</code>. </p> </li> </ul>',
    ),
  ),
  'LocationOrder?': type(LocationListSchema).and(
    type('unknown').describe(
      'The prioritization order to use for fleet locations, when the <code>PriorityOrder</code> property includes <code>LOCATION</code>. Locations are identified by Amazon Web Services Region codes such as <code>us-west-2</code>. Each location can only be listed once. ',
    ),
  ),
}).describe(
  "<p>Custom prioritization settings for use by a game session queue when placing new game sessions with available game servers. When defined, this configuration replaces the default FleetIQ prioritization process, which is as follows:</p> <ul> <li> <p>If player latency data is included in a game session request, destinations and locations are prioritized first based on lowest average latency (1), then on lowest hosting cost (2), then on destination list order (3), and finally on location (alphabetical) (4). This approach ensures that the queue's top priority is to place game sessions where average player latency is lowest, and--if latency is the same--where the hosting cost is less, etc.</p> </li> <li> <p>If player latency data is not included, destinations and locations are prioritized first on destination list order (1), and then on location (alphabetical) (2). This approach ensures that the queue's top priority is to place game sessions on the first destination fleet listed. If that fleet has multiple locations, the game session is placed on the first location (when listed alphabetically).</p> </li> </ul> <p>Changing the priority order will affect how game sessions are placed.</p>",
)

export type PriorityConfiguration = typeof PriorityConfigurationSchema.infer

export const QueueCustomEventDataSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type QueueCustomEventData = typeof QueueCustomEventDataSchema.infer

export const QueueSnsArnStringModelSchema = type('string')
  .and(/[a-zA-Z0-9:_-]*(\.fifo)?/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type QueueSnsArnStringModel = typeof QueueSnsArnStringModelSchema.infer

export const GameSessionQueueSchema = type({
  'Name?': type(GameSessionQueueNameSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
    ),
  ),
  'GameSessionQueueArn?': type(GameSessionQueueArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. In a Amazon GameLift game session queue ARN, the resource ID matches the <i>Name</i> value.',
    ),
  ),
  'TimeoutInSeconds?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
    ),
  ),
  'PlayerLatencyPolicies?': type(PlayerLatencyPolicyListSchema).and(
    type('unknown').describe(
      'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. ',
    ),
  ),
  'Destinations?': type(GameSessionQueueDestinationListSchema).and(
    type('unknown').describe(
      'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
    ),
  ),
  'FilterConfiguration?': type(FilterConfigurationSchema).and(
    type('unknown').describe(
      'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
    ),
  ),
  'PriorityConfiguration?': type(PriorityConfigurationSchema).and(
    type('unknown').describe(
      'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
    ),
  ),
  'CustomEventData?': type(QueueCustomEventDataSchema).and(
    type('unknown').describe(
      ' Information that is added to all events that are related to this game session queue.',
    ),
  ),
  'NotificationTarget?': type(QueueSnsArnStringModelSchema).and(
    type('unknown').describe(
      'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
    ),
  ),
}).describe(
  'Configuration for a game session placement mechanism that processes requests for new game sessions. A queue can be used on its own or as part of a matchmaking solution.',
)

export type GameSessionQueue = typeof GameSessionQueueSchema.infer

export const CreateGameSessionQueueOutputSchema = type({
  'GameSessionQueue?': type(GameSessionQueueSchema).and(
    type('unknown').describe('An object that describes the newly created game session queue.'),
  ),
})

export type CreateGameSessionQueueOutput = typeof CreateGameSessionQueueOutputSchema.infer

export const CreateGameSessionQueueInputSchema = type({
  Name: type(GameSessionQueueNameSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
    ),
  ),
  'TimeoutInSeconds?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
    ),
  ),
  'PlayerLatencyPolicies?': type(PlayerLatencyPolicyListSchema).and(
    type('unknown').describe(
      'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value.',
    ),
  ),
  'Destinations?': type(GameSessionQueueDestinationListSchema).and(
    type('unknown').describe(
      'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
    ),
  ),
  'FilterConfiguration?': type(FilterConfigurationSchema).and(
    type('unknown').describe(
      'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
    ),
  ),
  'PriorityConfiguration?': type(PriorityConfigurationSchema).and(
    type('unknown').describe(
      'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
    ),
  ),
  'CustomEventData?': type(QueueCustomEventDataSchema).and(
    type('unknown').describe(
      'Information to be added to all events that are related to this game session queue.',
    ),
  ),
  'NotificationTarget?': type(QueueSnsArnStringModelSchema).and(
    type('unknown').describe(
      'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new game session queue resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})

export type CreateGameSessionQueueInput = typeof CreateGameSessionQueueInputSchema.infer

export const LocationArnModelSchema = type('string')
  .and(/^arn:.*:location\/custom-\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type LocationArnModel = typeof LocationArnModelSchema.infer

export const LocationModelSchema = type({
  'LocationName?': type(LocationStringModelSchema).and(
    type('unknown').describe("The location's name."),
  ),
  'LocationArn?': type(LocationArnModelSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift location resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::location/location-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
}).describe('Properties of a location')

export type LocationModel = typeof LocationModelSchema.infer

export const CreateLocationOutputSchema = type({
  'Location?': type(LocationModelSchema).and(
    type('unknown').describe('The details of the custom location you created.'),
  ),
})

export type CreateLocationOutput = typeof CreateLocationOutputSchema.infer

export const CustomInputLocationStringModelSchema = type('string')
  .and(/^custom-[A-Za-z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CustomInputLocationStringModel = typeof CustomInputLocationStringModelSchema.infer

export const CreateLocationInputSchema = type({
  LocationName: type(CustomInputLocationStringModelSchema).and(
    type('unknown').describe('A descriptive name for the custom location.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Rareference</i>.',
    ),
  ),
})

export type CreateLocationInput = typeof CreateLocationInputSchema.infer

export const MatchmakingConfigurationArnSchema = type('string')
  .and(/^arn:.*:matchmakingconfiguration\/[a-zA-Z0-9-\.]*/)
  .describe('Data type used for Matchmaking Configuration ARN.')

export type MatchmakingConfigurationArn = typeof MatchmakingConfigurationArnSchema.infer

export const QueueArnsListSchema = type(ArnStringModelSchema).array()

export type QueueArnsList = typeof QueueArnsListSchema.infer

export const MatchmakingRequestTimeoutIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 43200',
)

export type MatchmakingRequestTimeoutInteger = typeof MatchmakingRequestTimeoutIntegerSchema.infer

export const MatchmakingAcceptanceTimeoutIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 600',
)

export type MatchmakingAcceptanceTimeoutInteger =
  typeof MatchmakingAcceptanceTimeoutIntegerSchema.infer

export const BooleanModelSchema = type('boolean')

export type BooleanModel = typeof BooleanModelSchema.infer

export const MatchmakingRuleSetArnSchema = type('string')
  .and(/^arn:.*:matchmakingruleset\/[a-zA-Z0-9-\.]*/)
  .describe('Data type used for Matchmaking RuleSet ARN.')

export type MatchmakingRuleSetArn = typeof MatchmakingRuleSetArnSchema.infer

export const SnsArnStringModelSchema = type('string')
  .and(/[a-zA-Z0-9:_\/-]*(.fifo)?/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))

export type SnsArnStringModel = typeof SnsArnStringModelSchema.infer

export const CustomEventDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type CustomEventData = typeof CustomEventDataSchema.infer

export const GameSessionDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type GameSessionData = typeof GameSessionDataSchema.infer

export const BackfillModeSchema = type("'AUTOMATIC' | 'MANUAL'")

export type BackfillMode = typeof BackfillModeSchema.infer

export const FlexMatchModeSchema = type("'STANDALONE' | 'WITH_QUEUE'")

export type FlexMatchMode = typeof FlexMatchModeSchema.infer

export const MatchmakingConfigurationSchema = type({
  'Name?': type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
    ),
  ),
  'ConfigurationArn?': type(MatchmakingConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking configuration resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingconfiguration/&lt;matchmaking configuration name&gt;</code>. In a Amazon GameLift configuration ARN, the resource ID matches the <i>Name</i> value.',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with matchmaking configuration.',
    ),
  ),
  'GameSessionQueueArns?': type(QueueArnsListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. This property is not set when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'RequestTimeoutSeconds?': type(MatchmakingRequestTimeoutIntegerSchema).and(
    type('unknown').describe(
      'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
    ),
  ),
  'AcceptanceTimeoutSeconds?': type(MatchmakingAcceptanceTimeoutIntegerSchema).and(
    type('unknown').describe(
      'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. If any player rejects the match or fails to accept before the timeout, the ticket continues to look for an acceptable match.',
    ),
  ),
  'AcceptanceRequired?': type(BooleanModelSchema).and(
    type('unknown').describe(
      'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. When this option is enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance.',
    ),
  ),
  'RuleSetName?': type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking rule set to use with this configuration. A matchmaking configuration can only use rule sets that are defined in the same Region.',
    ),
  ),
  'RuleSetArn?': type(MatchmakingRuleSetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking rule set resource that this configuration uses.',
    ),
  ),
  'NotificationTarget?': type(SnsArnStringModelSchema).and(
    type('unknown').describe(
      'An SNS topic ARN that is set up to receive matchmaking notifications.',
    ),
  ),
  'AdditionalPlayerCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
    ),
  ),
  'CustomEventData?': type(CustomEventDataSchema).and(
    type('unknown').describe(
      'Information to attach to all events related to the matchmaking configuration. ',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'GameProperties?': type(GamePropertyListSchema).and(
    type('unknown').describe(
      'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'GameSessionData?': type(GameSessionDataSchema).and(
    type('unknown').describe(
      'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'BackfillMode?': type(BackfillModeSchema).and(
    type('unknown').describe(
      'The method used to backfill game sessions created with this matchmaking configuration. MANUAL indicates that the game makes backfill requests or does not use the match backfill feature. AUTOMATIC indicates that GameLift creates backfill requests whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill existing games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'FlexMatchMode?': type(FlexMatchModeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
    ),
  ),
}).describe(
  'Guidelines for use with FlexMatch to match players into games. All matchmaking requests must specify a matchmaking configuration.',
)

export type MatchmakingConfiguration = typeof MatchmakingConfigurationSchema.infer

export const CreateMatchmakingConfigurationOutputSchema = type({
  'Configuration?': type(MatchmakingConfigurationSchema).and(
    type('unknown').describe('Object that describes the newly created matchmaking configuration.'),
  ),
})

export type CreateMatchmakingConfigurationOutput =
  typeof CreateMatchmakingConfigurationOutputSchema.infer

export const MatchmakingRuleSetNameSchema = type('string')
  .and(/[a-zA-Z0-9-\.]*|^arn:.*:matchmakingruleset\/[a-zA-Z0-9-\.]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MatchmakingRuleSetName = typeof MatchmakingRuleSetNameSchema.infer

export const CreateMatchmakingConfigurationInputSchema = type({
  Name: type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A human-readable description of the matchmaking configuration. '),
  ),
  'GameSessionQueueArns?': type(QueueArnsListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter. ',
    ),
  ),
  RequestTimeoutSeconds: type(MatchmakingRequestTimeoutIntegerSchema).and(
    type('unknown').describe(
      'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
    ),
  ),
  'AcceptanceTimeoutSeconds?': type(MatchmakingAcceptanceTimeoutIntegerSchema).and(
    type('unknown').describe(
      'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. ',
    ),
  ),
  AcceptanceRequired: type(BooleanModelSchema).and(
    type('unknown').describe(
      'A flag that determines whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to <code>TRUE</code>. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
    ),
  ),
  RuleSetName: type(MatchmakingRuleSetNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
    ),
  ),
  'NotificationTarget?': type(SnsArnStringModelSchema).and(
    type('unknown').describe(
      'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
    ),
  ),
  'AdditionalPlayerCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
    ),
  ),
  'CustomEventData?': type(CustomEventDataSchema).and(
    type('unknown').describe(
      'Information to be added to all events related to this matchmaking configuration. ',
    ),
  ),
  'GameProperties?': type(GamePropertyListSchema).and(
    type('unknown').describe(
      'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'GameSessionData?': type(GameSessionDataSchema).and(
    type('unknown').describe(
      'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'BackfillMode?': type(BackfillModeSchema).and(
    type('unknown').describe(
      'The method used to backfill game sessions that are created with this matchmaking configuration. Specify <code>MANUAL</code> when your game manages backfill requests manually or does not use the match backfill feature. Specify <code>AUTOMATIC</code> to have Amazon GameLift create a backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html"> Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'FlexMatchMode?': type(FlexMatchModeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})

export type CreateMatchmakingConfigurationInput =
  typeof CreateMatchmakingConfigurationInputSchema.infer

export const RuleSetBodySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type RuleSetBody = typeof RuleSetBodySchema.infer

export const MatchmakingRuleSetSchema = type({
  'RuleSetName?': type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe('A unique identifier for the matchmaking rule set'),
  ),
  'RuleSetArn?': type(MatchmakingRuleSetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking rule set resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingruleset/&lt;ruleset name&gt;</code>. In a GameLift rule set ARN, the resource ID matches the <i>RuleSetName</i> value.',
    ),
  ),
  RuleSetBody: type(RuleSetBodySchema).and(
    type('unknown').describe(
      'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
}).describe(
  '<p>Set of rule statements, used with FlexMatch, that determine how to build your player matches. Each rule set describes a type of group to be created and defines the parameters for acceptable player matches.</p> <p>A rule set may define the following elements for a match. For detailed information and examples showing how to construct a rule set, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a FlexMatch rule set</a>. </p> <ul> <li> <p>Teams -- Required. A rule set must define one or multiple teams for the match and set minimum and maximum team sizes. For example, a rule set might describe a 4x4 match that requires all eight slots to be filled. </p> </li> <li> <p>Player attributes -- Optional. These attributes specify a set of player characteristics to evaluate when looking for a match. Matchmaking requests that use a rule set with player attributes must provide the corresponding attribute values. For example, an attribute might specify a player\'s skill or level.</p> </li> <li> <p>Rules -- Optional. Rules define how to evaluate potential players for a match based on player attributes. A rule might specify minimum requirements for individual players, teams, or entire matches. For example, a rule might require each player to meet a certain skill level, each team to have at least one player in a certain role, or the match to have a minimum average skill level. or may describe an entire group--such as all teams must be evenly matched or have at least one player in a certain role. </p> </li> <li> <p>Expansions -- Optional. Expansions allow you to relax the rules after a period of time when no acceptable matches are found. This feature lets you balance getting players into games in a reasonable amount of time instead of making them wait indefinitely for the best possible match. For example, you might use an expansion to increase the maximum skill variance between players after 30 seconds.</p> </li> </ul>',
)

export type MatchmakingRuleSet = typeof MatchmakingRuleSetSchema.infer

export const CreateMatchmakingRuleSetOutputSchema = type({
  RuleSet: type(MatchmakingRuleSetSchema).and(
    type('unknown').describe('The newly created matchmaking rule set.'),
  ),
})

export type CreateMatchmakingRuleSetOutput = typeof CreateMatchmakingRuleSetOutputSchema.infer

export const CreateMatchmakingRuleSetInputSchema = type({
  Name: type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking rule set. A matchmaking configuration identifies the rule set it uses by this name value. Note that the rule set name is different from the optional <code>name</code> field in the rule set body.',
    ),
  ),
  RuleSetBody: type(RuleSetBodySchema).and(
    type('unknown').describe(
      'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new matchmaking rule set resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
})

export type CreateMatchmakingRuleSetInput = typeof CreateMatchmakingRuleSetInputSchema.infer

export const PlayerSessionIdSchema = type('string').and(/^psess-\S+/)

export type PlayerSessionId = typeof PlayerSessionIdSchema.infer

export const PlayerSessionStatusSchema = type("'RESERVED' | 'ACTIVE' | 'COMPLETED' | 'TIMEDOUT'")

export type PlayerSessionStatus = typeof PlayerSessionStatusSchema.infer

export const PlayerDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PlayerData = typeof PlayerDataSchema.infer

export const PlayerSessionSchema = type({
  'PlayerSessionId?': type(PlayerSessionIdSchema).and(
    type('unknown').describe('A unique identifier for a player session.'),
  ),
  'PlayerId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a player that is associated with this player session.',
    ),
  ),
  'GameSessionId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the game session that the player session is connected to.',
    ),
  ),
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      "A unique identifier for the fleet that the player's game session is running on.",
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that the player\'s game session is running on. ',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'TerminationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'Status?': type(PlayerSessionStatusSchema).and(
    type('unknown').describe(
      '<p>Current status of the player session.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
    ),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
    ),
  ),
  'DnsName?': type(DnsNameSchema).and(
    type('unknown').describe(
      '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
    ),
  ),
  'Port?': type(PortNumberSchema).and(
    type('unknown').describe(
      'Port number for the game session. To connect to a Amazon GameLift server process, an app needs both the IP address and port number.',
    ),
  ),
  'PlayerData?': type(PlayerDataSchema).and(
    type('unknown').describe(
      'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. ',
    ),
  ),
}).describe(
  '<p>Represents a player session. Player sessions are created either for a specific game session, or as part of a game session placement or matchmaking request. A player session can represents a reserved player slot in a game session (when status is <code>RESERVED</code>) or actual player activity in a game session (when status is <code>ACTIVE</code>). A player session object, including player data, is automatically passed to a game session when the player connects to the game session and is validated. After the game session ends, player sessions information is retained for 30 days and then removed.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type PlayerSession = typeof PlayerSessionSchema.infer

export const CreatePlayerSessionOutputSchema = type({
  'PlayerSession?': type(PlayerSessionSchema).and(
    type('unknown').describe('Object that describes the newly created player session record.'),
  ),
})

export type CreatePlayerSessionOutput = typeof CreatePlayerSessionOutputSchema.infer

export const CreatePlayerSessionInputSchema = type({
  GameSessionId: type(ArnStringModelSchema).and(
    type('unknown').describe('A unique identifier for the game session to add a player to.'),
  ),
  PlayerId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for a player. Player IDs are developer-defined.'),
  ),
  'PlayerData?': type(PlayerDataSchema).and(
    type('unknown').describe(
      'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
    ),
  ),
})

export type CreatePlayerSessionInput = typeof CreatePlayerSessionInputSchema.infer

export const InvalidGameSessionStatusExceptionSchema = type('unknown')

export type InvalidGameSessionStatusException = typeof InvalidGameSessionStatusExceptionSchema.infer

export const GameSessionFullExceptionSchema = type('unknown')

export type GameSessionFullException = typeof GameSessionFullExceptionSchema.infer

export const PlayerSessionListSchema = type(PlayerSessionSchema).array()

export type PlayerSessionList = typeof PlayerSessionListSchema.infer

export const CreatePlayerSessionsOutputSchema = type({
  'PlayerSessions?': type(PlayerSessionListSchema).and(
    type('unknown').describe(
      'A collection of player session objects created for the added players.',
    ),
  ),
})

export type CreatePlayerSessionsOutput = typeof CreatePlayerSessionsOutputSchema.infer

export const PlayerIdListSchema = type(type(NonZeroAndMaxStringSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type PlayerIdList = typeof PlayerIdListSchema.infer

export const PlayerDataMapSchema = type({ '[string]': PlayerDataSchema })

export type PlayerDataMap = typeof PlayerDataMapSchema.infer

export const CreatePlayerSessionsInputSchema = type({
  GameSessionId: type(ArnStringModelSchema).and(
    type('unknown').describe('A unique identifier for the game session to add players to.'),
  ),
  PlayerIds: type(PlayerIdListSchema).and(
    type('unknown').describe('List of unique identifiers for the players to be added.'),
  ),
  'PlayerDataMap?': type(PlayerDataMapSchema).and(
    type('unknown').describe(
      'Map of string pairs, each specifying a player ID and a set of developer-defined information related to the player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. Any player data strings for player IDs that are not included in the <code>PlayerIds</code> parameter are ignored. ',
    ),
  ),
})

export type CreatePlayerSessionsInput = typeof CreatePlayerSessionsInputSchema.infer

export const ScriptSchema = type({
  'ScriptId?': type(ScriptIdSchema).and(
    type('unknown').describe('A unique identifier for the Realtime script'),
  ),
  'ScriptArn?': type(ScriptArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift script resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift script ARN, the resource ID matches the <i>ScriptId</i> value.',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label that is associated with a script. Script names don't need to be unique.",
    ),
  ),
  'Version?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "Version information associated with a build or script. Version strings don't need to be unique.",
    ),
  ),
  'SizeOnDisk?': type(PositiveLongSchema).and(
    type('unknown').describe(
      'The file size of the uploaded Realtime script, expressed in bytes. When files are uploaded from an S3 location, this value remains at "0".',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'StorageLocation?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
    ),
  ),
}).describe(
  '<p>Properties describing a Realtime script.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type Script = typeof ScriptSchema.infer

export const CreateScriptOutputSchema = type({
  'Script?': type(ScriptSchema).and(
    type('unknown').describe(
      "The newly created script record with a unique script ID and ARN. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
    ),
  ),
})

export type CreateScriptOutput = typeof CreateScriptOutputSchema.infer

export const ZipBlobSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 5000000 || ctx.mustBe('at most 5000000 characters'),
)

export type ZipBlob = typeof ZipBlobSchema.infer

export const CreateScriptInputSchema = type({
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a script. Script names don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
    ),
  ),
  'Version?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Version information associated with a build or script. Version strings don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
    ),
  ),
  'StorageLocation?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
    ),
  ),
  'ZipFile?': type(ZipBlobSchema).and(
    type('unknown').describe(
      '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of labels to assign to the new script resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
    ),
  ),
})

export type CreateScriptInput = typeof CreateScriptInputSchema.infer

export const VpcPeeringAuthorizationSchema = type({
  'GameLiftAwsAccountId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
    ),
  ),
  'PeerVpcAwsAccountId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe("The authorization's peer VPC Amazon Web Services account ID."),
  ),
  'PeerVpcId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp indicating when this authorization was issued. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'ExpirationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp indicating when this authorization expires (24 hours after issuance). Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
}).describe(
  '<p>Represents an authorization for a VPC peering connection between the VPC for an Amazon GameLift fleet and another VPC on an account you have access to. This authorization must exist and be valid for the peering connection to be established. Authorizations are valid for 24 hours after they are issued.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type VpcPeeringAuthorization = typeof VpcPeeringAuthorizationSchema.infer

export const CreateVpcPeeringAuthorizationOutputSchema = type({
  'VpcPeeringAuthorization?': type(VpcPeeringAuthorizationSchema).and(
    type('unknown').describe(
      'Details on the requested VPC peering authorization, including expiration.',
    ),
  ),
})

export type CreateVpcPeeringAuthorizationOutput =
  typeof CreateVpcPeeringAuthorizationOutputSchema.infer

export const CreateVpcPeeringAuthorizationInputSchema = type({
  GameLiftAwsAccountId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
    ),
  ),
  PeerVpcId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
    ),
  ),
})

export type CreateVpcPeeringAuthorizationInput =
  typeof CreateVpcPeeringAuthorizationInputSchema.infer

export const CreateVpcPeeringConnectionOutputSchema = type({})

export type CreateVpcPeeringConnectionOutput = typeof CreateVpcPeeringConnectionOutputSchema.infer

export const CreateVpcPeeringConnectionInputSchema = type({
  FleetId: type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet. You can use either the fleet ID or ARN value. This tells Amazon GameLift which GameLift VPC to peer with. ',
    ),
  ),
  PeerVpcAwsAccountId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the Amazon Web Services account with the VPC that you want to peer your Amazon GameLift fleet with. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
    ),
  ),
  PeerVpcId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
    ),
  ),
})

export type CreateVpcPeeringConnectionInput = typeof CreateVpcPeeringConnectionInputSchema.infer

export const DeleteAliasInputSchema = type({
  AliasId: type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier of the alias that you want to delete. You can use either the alias ID or ARN value.',
    ),
  ),
})

export type DeleteAliasInput = typeof DeleteAliasInputSchema.infer

export const DeleteBuildInputSchema = type({
  BuildId: type(BuildIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the build to delete. You can use either the build ID or ARN value. ',
    ),
  ),
})

export type DeleteBuildInput = typeof DeleteBuildInputSchema.infer

export const DeleteFleetInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
    ),
  ),
})

export type DeleteFleetInput = typeof DeleteFleetInputSchema.infer

export const DeleteFleetLocationsOutputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that location attributes are being deleted for.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'LocationStates?': type(LocationStateListSchema).and(
    type('unknown').describe(
      'The remote locations that are being deleted, with each location status set to <code>DELETING</code>.',
    ),
  ),
})

export type DeleteFleetLocationsOutput = typeof DeleteFleetLocationsOutputSchema.infer

export const DeleteFleetLocationsInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to delete locations for. You can use either the fleet ID or ARN value.',
    ),
  ),
  Locations: type(LocationListSchema).and(
    type('unknown').describe(
      'The list of fleet locations to delete. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
    ),
  ),
})

export type DeleteFleetLocationsInput = typeof DeleteFleetLocationsInputSchema.infer

export const DeleteGameServerGroupOutputSchema = type({
  'GameServerGroup?': type(GameServerGroupSchema).and(
    type('unknown').describe(
      'An object that describes the deleted game server group resource, with status updated to <code>DELETE_SCHEDULED</code>. ',
    ),
  ),
})

export type DeleteGameServerGroupOutput = typeof DeleteGameServerGroupOutputSchema.infer

export const GameServerGroupDeleteOptionSchema = type("'SAFE_DELETE' | 'FORCE_DELETE' | 'RETAIN'")

export type GameServerGroupDeleteOption = typeof GameServerGroupDeleteOptionSchema.infer

export const DeleteGameServerGroupInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group. Use either the name or ARN value.',
    ),
  ),
  'DeleteOption?': type(GameServerGroupDeleteOptionSchema).and(
    type('unknown').describe(
      '<p>The type of delete to perform. Options include the following:</p> <ul> <li> <p> <code>SAFE_DELETE</code> – (default) Terminates the game server group and Amazon EC2 Auto Scaling group only when it has no game servers that are in <code>UTILIZED</code> status.</p> </li> <li> <p> <code>FORCE_DELETE</code> – Terminates the game server group, including all active game servers regardless of their utilization status, and the Amazon EC2 Auto Scaling group. </p> </li> <li> <p> <code>RETAIN</code> – Does a safe delete of the game server group but retains the Amazon EC2 Auto Scaling group as is.</p> </li> </ul>',
    ),
  ),
})

export type DeleteGameServerGroupInput = typeof DeleteGameServerGroupInputSchema.infer

export const DeleteGameSessionQueueOutputSchema = type({})

export type DeleteGameSessionQueueOutput = typeof DeleteGameSessionQueueOutputSchema.infer

export const GameSessionQueueNameOrArnSchema = type('string')
  .and(/[a-zA-Z0-9-]+|^arn:.*:gamesessionqueue\/[a-zA-Z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GameSessionQueueNameOrArn = typeof GameSessionQueueNameOrArnSchema.infer

export const DeleteGameSessionQueueInputSchema = type({
  Name: type(GameSessionQueueNameOrArnSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
    ),
  ),
})

export type DeleteGameSessionQueueInput = typeof DeleteGameSessionQueueInputSchema.infer

export const DeleteLocationOutputSchema = type({})

export type DeleteLocationOutput = typeof DeleteLocationOutputSchema.infer

export const CustomLocationNameOrArnModelSchema = type('string')
  .and(/^custom-[A-Za-z0-9\-]+|^arn:.*:location\/custom-\S+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CustomLocationNameOrArnModel = typeof CustomLocationNameOrArnModelSchema.infer

export const DeleteLocationInputSchema = type({
  LocationName: type(CustomLocationNameOrArnModelSchema).and(
    type('unknown').describe('The location name of the custom location to be deleted.'),
  ),
})

export type DeleteLocationInput = typeof DeleteLocationInputSchema.infer

export const DeleteMatchmakingConfigurationOutputSchema = type({})

export type DeleteMatchmakingConfigurationOutput =
  typeof DeleteMatchmakingConfigurationOutputSchema.infer

export const MatchmakingConfigurationNameSchema = type('string')
  .and(/[a-zA-Z0-9-\.]*|^arn:.*:matchmakingconfiguration\/[a-zA-Z0-9-\.]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MatchmakingConfigurationName = typeof MatchmakingConfigurationNameSchema.infer

export const DeleteMatchmakingConfigurationInputSchema = type({
  Name: type(MatchmakingConfigurationNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking configuration. You can use either the configuration name or ARN value.',
    ),
  ),
})

export type DeleteMatchmakingConfigurationInput =
  typeof DeleteMatchmakingConfigurationInputSchema.infer

export const DeleteMatchmakingRuleSetOutputSchema = type({})

export type DeleteMatchmakingRuleSetOutput = typeof DeleteMatchmakingRuleSetOutputSchema.infer

export const DeleteMatchmakingRuleSetInputSchema = type({
  Name: type(MatchmakingRuleSetNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking rule set to be deleted. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value.',
    ),
  ),
})

export type DeleteMatchmakingRuleSetInput = typeof DeleteMatchmakingRuleSetInputSchema.infer

export const DeleteScalingPolicyInputSchema = type({
  Name: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
    ),
  ),
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
    ),
  ),
})

export type DeleteScalingPolicyInput = typeof DeleteScalingPolicyInputSchema.infer

export const DeleteScriptInputSchema = type({
  ScriptId: type(ScriptIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the Realtime script to delete. You can use either the script ID or ARN value.',
    ),
  ),
})

export type DeleteScriptInput = typeof DeleteScriptInputSchema.infer

export const DeleteVpcPeeringAuthorizationOutputSchema = type({})

export type DeleteVpcPeeringAuthorizationOutput =
  typeof DeleteVpcPeeringAuthorizationOutputSchema.infer

export const DeleteVpcPeeringAuthorizationInputSchema = type({
  GameLiftAwsAccountId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
    ),
  ),
  PeerVpcId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
    ),
  ),
})

export type DeleteVpcPeeringAuthorizationInput =
  typeof DeleteVpcPeeringAuthorizationInputSchema.infer

export const DeleteVpcPeeringConnectionOutputSchema = type({})

export type DeleteVpcPeeringConnectionOutput = typeof DeleteVpcPeeringConnectionOutputSchema.infer

export const DeleteVpcPeeringConnectionInputSchema = type({
  FleetId: type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet. This fleet specified must match the fleet referenced in the VPC peering connection record. You can use either the fleet ID or ARN value.',
    ),
  ),
  VpcPeeringConnectionId: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for a VPC peering connection.'),
  ),
})

export type DeleteVpcPeeringConnectionInput = typeof DeleteVpcPeeringConnectionInputSchema.infer

export const DeregisterComputeOutputSchema = type({})

export type DeregisterComputeOutput = typeof DeregisterComputeOutputSchema.infer

export const ComputeNameOrArnSchema = type('string')
  .and(/[a-zA-Z0-9\-]+|^arn:.*:compute\/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ComputeNameOrArn = typeof ComputeNameOrArnSchema.infer

export const DeregisterComputeInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      '&gt;A unique identifier for the fleet the compute resource is registered to.',
    ),
  ),
  ComputeName: type(ComputeNameOrArnSchema).and(
    type('unknown').describe('The name of the compute resource you want to delete.'),
  ),
})

export type DeregisterComputeInput = typeof DeregisterComputeInputSchema.infer

export const DeregisterGameServerInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group where the game server is running.',
    ),
  ),
  GameServerId: type(GameServerIdSchema).and(
    type('unknown').describe(
      'A custom string that uniquely identifies the game server to deregister.',
    ),
  ),
})

export type DeregisterGameServerInput = typeof DeregisterGameServerInputSchema.infer

export const DescribeAliasOutputSchema = type({
  'Alias?': type(AliasSchema).and(type('unknown').describe('The requested alias resource.')),
})

export type DescribeAliasOutput = typeof DescribeAliasOutputSchema.infer

export const DescribeAliasInputSchema = type({
  AliasId: type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'The unique identifier for the fleet alias that you want to retrieve. You can use either the alias ID or ARN value. ',
    ),
  ),
})

export type DescribeAliasInput = typeof DescribeAliasInputSchema.infer

export const DescribeBuildOutputSchema = type({
  'Build?': type(BuildSchema).and(
    type('unknown').describe('Set of properties describing the requested build.'),
  ),
})

export type DescribeBuildOutput = typeof DescribeBuildOutputSchema.infer

export const DescribeBuildInputSchema = type({
  BuildId: type(BuildIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the build to retrieve properties for. You can use either the build ID or ARN value. ',
    ),
  ),
})

export type DescribeBuildInput = typeof DescribeBuildInputSchema.infer

export const ComputeNameSchema = type('string')
  .and(/^[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ComputeName = typeof ComputeNameSchema.infer

export const ComputeArnSchema = type('string')
  .and(/^arn:.*:compute\/[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ComputeArn = typeof ComputeArnSchema.infer

export const ComputeStatusSchema = type("'PENDING' | 'ACTIVE' | 'TERMINATING'")

export type ComputeStatus = typeof ComputeStatusSchema.infer

export const GameLiftServiceSdkEndpointOutputSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type GameLiftServiceSdkEndpointOutput = typeof GameLiftServiceSdkEndpointOutputSchema.infer

export const ComputeSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that the compute is registered to.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the fleet that the compute is registered to.',
    ),
  ),
  'ComputeName?': type(ComputeNameSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with the compute resource registered to your fleet.',
    ),
  ),
  'ComputeArn?': type(ComputeArnSchema).and(
    type('unknown').describe(
      'The ARN that is assigned to the compute resource and uniquely identifies it. ARNs are unique across locations.',
    ),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
    ),
  ),
  'DnsName?': type(DnsNameSchema).and(
    type('unknown').describe(
      'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
    ),
  ),
  'ComputeStatus?': type(ComputeStatusSchema).and(
    type('unknown').describe(
      'Current status of the compute. A compute must have an <code>ACTIVE</code> status to host game sessions.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The name of the custom location you added to the fleet that this compute resource resides in.',
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('The type of operating system on your compute resource.'),
  ),
  'Type?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'The compute type that the fleet uses. A fleet can use Anywhere compute resources that you own, or use managed Amazon EC2 instances.',
    ),
  ),
  'GameLiftServiceSdkEndpoint?': type(GameLiftServiceSdkEndpointOutputSchema).and(
    type('unknown').describe(
      'The endpoint connection details of the Amazon GameLift SDK endpoint that your game server connects to.',
    ),
  ),
}).describe(
  'Resources used to host your game servers. A compute resource can be managed Amazon GameLift Amazon EC2 instances or your own resources.',
)

export type Compute = typeof ComputeSchema.infer

export const DescribeComputeOutputSchema = type({
  'Compute?': type(ComputeSchema).and(
    type('unknown').describe(
      'The details of the compute resource you registered to the specified fleet.',
    ),
  ),
})

export type DescribeComputeOutput = typeof DescribeComputeOutputSchema.infer

export const DescribeComputeInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe('A unique identifier for the fleet the compute is registered to.'),
  ),
  ComputeName: type(ComputeNameOrArnSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with the compute resource registered to your fleet.',
    ),
  ),
})

export type DescribeComputeInput = typeof DescribeComputeInputSchema.infer

export const EC2InstanceLimitSchema = type({
  'EC2InstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'The name of an Amazon EC2 instance type. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions. ',
    ),
  ),
  'CurrentInstances?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of instances for the specified type and location that are currently being used by the Amazon Web Services account. ',
    ),
  ),
  'InstanceLimit?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of instances that is allowed for the specified instance type and location.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'An Amazon Web Services Region code, such as <code>us-west-2</code>. ',
    ),
  ),
}).describe(
  'The Amazon GameLift service limits for an Amazon EC2 instance type and current utilization. Amazon GameLift allows Amazon Web Services accounts a maximum number of instances, per instance type, per Amazon Web Services Region or location, for use with Amazon GameLift. You can request an limit increase for your account by using the <b>Service limits</b> page in the Amazon GameLift console.',
)

export type EC2InstanceLimit = typeof EC2InstanceLimitSchema.infer

export const EC2InstanceLimitListSchema = type(EC2InstanceLimitSchema).array()

export type EC2InstanceLimitList = typeof EC2InstanceLimitListSchema.infer

export const DescribeEC2InstanceLimitsOutputSchema = type({
  'EC2InstanceLimits?': type(EC2InstanceLimitListSchema).and(
    type('unknown').describe('The maximum number of instances for the specified instance type.'),
  ),
})

export type DescribeEC2InstanceLimitsOutput = typeof DescribeEC2InstanceLimitsOutputSchema.infer

export const DescribeEC2InstanceLimitsInputSchema = type({
  'EC2InstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'Name of an Amazon EC2 instance type that is supported in Amazon GameLift. A fleet instance type determines the computing resources of each instance in the fleet, including CPU, memory, storage, and networking capacity. Do not specify a value for this parameter to retrieve limits for all instance types.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The name of a remote location to request instance limits for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
    ),
  ),
})

export type DescribeEC2InstanceLimitsInput = typeof DescribeEC2InstanceLimitsInputSchema.infer

export const FleetAttributesListSchema = type(FleetAttributesSchema).array()

export type FleetAttributesList = typeof FleetAttributesListSchema.infer

export const DescribeFleetAttributesOutputSchema = type({
  'FleetAttributes?': type(FleetAttributesListSchema).and(
    type('unknown').describe(
      'A collection of objects containing attribute metadata for each requested fleet ID. Attribute objects are returned only for fleets that currently exist.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeFleetAttributesOutput = typeof DescribeFleetAttributesOutputSchema.infer

export const FleetIdOrArnListSchema = type(type(FleetIdOrArnSchema).array()).and(
  type('unknown[] >= 1'),
)

export type FleetIdOrArnList = typeof FleetIdOrArnListSchema.infer

export const DescribeFleetAttributesInputSchema = type({
  'FleetIds?': type(FleetIdOrArnListSchema).and(
    type('unknown').describe(
      'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
    ),
  ),
})

export type DescribeFleetAttributesInput = typeof DescribeFleetAttributesInputSchema.infer

export const EC2InstanceCountsSchema = type({
  'DESIRED?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'Ideal number of active instances. GameLift will always try to maintain the desired number of instances. Capacity is scaled up or down by changing the desired instances. ',
    ),
  ),
  'MINIMUM?': type(WholeNumberSchema).and(
    type('unknown').describe('The minimum instance count value allowed.'),
  ),
  'MAXIMUM?': type(WholeNumberSchema).and(
    type('unknown').describe('The maximum instance count value allowed.'),
  ),
  'PENDING?': type(WholeNumberSchema).and(
    type('unknown').describe('Number of instances that are starting but not yet active.'),
  ),
  'ACTIVE?': type(WholeNumberSchema).and(
    type('unknown').describe('Actual number of instances that are ready to host game sessions.'),
  ),
  'IDLE?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'Number of active instances that are not currently hosting a game session.',
    ),
  ),
  'TERMINATING?': type(WholeNumberSchema).and(
    type('unknown').describe(
      "Number of instances that are no longer active but haven't yet been terminated.",
    ),
  ),
}).describe(
  'Resource capacity settings. Fleet capacity is measured in Amazon EC2 instances. Pending and terminating counts are non-zero when the fleet capacity is adjusting to a scaling event or if access to resources is temporarily affected.',
)

export type EC2InstanceCounts = typeof EC2InstanceCountsSchema.infer

export const FleetCapacitySchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet associated with the location.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'InstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'The Amazon EC2 instance type that is used for all instances in a fleet. The instance type determines the computing resources in use, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
    ),
  ),
  'InstanceCounts?': EC2InstanceCountsSchema,
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location for the instance count information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
    ),
  ),
}).describe(
  '<p>Current resource capacity settings in a specified fleet or location. The location value might refer to a fleet\'s remote location or its home Region. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetCapacity.html">DescribeFleetCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html">DescribeFleetLocationCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html">UpdateFleetCapacity</a> </p>',
)

export type FleetCapacity = typeof FleetCapacitySchema.infer

export const FleetCapacityListSchema = type(FleetCapacitySchema).array()

export type FleetCapacityList = typeof FleetCapacityListSchema.infer

export const DescribeFleetCapacityOutputSchema = type({
  'FleetCapacity?': type(FleetCapacityListSchema).and(
    type('unknown').describe(
      'A collection of objects that contains capacity information for each requested fleet ID. Capacity objects are returned only for fleets that currently exist.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeFleetCapacityOutput = typeof DescribeFleetCapacityOutputSchema.infer

export const DescribeFleetCapacityInputSchema = type({
  'FleetIds?': type(FleetIdOrArnListSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
    ),
  ),
})

export type DescribeFleetCapacityInput = typeof DescribeFleetCapacityInputSchema.infer

export const EventCodeSchema = type.enumerated(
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
)

export type EventCode = typeof EventCodeSchema.infer

export const EventSchema = type({
  'EventId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for a fleet event.'),
  ),
  'ResourceId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for an event resource, such as a fleet ID.'),
  ),
  'EventCode?': type(EventCodeSchema).and(
    type('unknown').describe(
      "<p>The type of event being logged. </p> <p> <b>Fleet state transition events:</b> </p> <ul> <li> <p>FLEET_CREATED -- A fleet resource was successfully created with a status of <code>NEW</code>. Event messaging includes the fleet ID.</p> </li> <li> <p>FLEET_STATE_DOWNLOADING -- Fleet status changed from <code>NEW</code> to <code>DOWNLOADING</code>. The compressed build has started downloading to a fleet instance for installation.</p> </li> <li> <p>FLEET_STATE_VALIDATING -- Fleet status changed from <code>DOWNLOADING</code> to <code>VALIDATING</code>. Amazon GameLift has successfully downloaded the build and is now validating the build files.</p> </li> <li> <p>FLEET_STATE_BUILDING -- Fleet status changed from <code>VALIDATING</code> to <code>BUILDING</code>. Amazon GameLift has successfully verified the build files and is now running the installation scripts.</p> </li> <li> <p>FLEET_STATE_ACTIVATING -- Fleet status changed from <code>BUILDING</code> to <code>ACTIVATING</code>. Amazon GameLift is trying to launch an instance and test the connectivity between the build and the Amazon GameLift Service via the Server SDK.</p> </li> <li> <p>FLEET_STATE_ACTIVE -- The fleet's status changed from <code>ACTIVATING</code> to <code>ACTIVE</code>. The fleet is now ready to host game sessions.</p> </li> <li> <p>FLEET_STATE_ERROR -- The Fleet's status changed to <code>ERROR</code>. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>Fleet creation events (ordered by fleet creation activity):</b> </p> <ul> <li> <p>FLEET_BINARY_DOWNLOAD_FAILED -- The build failed to download to the fleet instance.</p> </li> <li> <p>FLEET_CREATION_EXTRACTING_BUILD -- The game server build was successfully downloaded to an instance, and the build files are now being extracted from the uploaded build and saved to an instance. Failure at this stage prevents a fleet from moving to ACTIVE status. Logs for this stage display a list of the files that are extracted and saved on the instance. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_RUNNING_INSTALLER -- The game server build files were successfully extracted, and the GameLift is now running the build's install script (if one is included). Failure in this stage prevents a fleet from moving to ACTIVE status. Logs for this stage list the installation steps and whether or not the install completed successfully. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_VALIDATING_RUNTIME_CONFIG -- The build process was successful, and the GameLift is now verifying that the game server launch paths, which are specified in the fleet's runtime configuration, exist. If any listed launch path exists, Amazon GameLift tries to launch a game server process and waits for the process to report ready. Failures in this stage prevent a fleet from moving to <code>ACTIVE</code> status. Logs for this stage list the launch paths in the runtime configuration and indicate whether each is found. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND -- Validation of the runtime configuration failed because the executable specified in a launch path does not exist on the instance.</p> </li> <li> <p>FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE -- Validation of the runtime configuration failed because the executable specified in a launch path failed to run on the fleet instance.</p> </li> <li> <p>FLEET_VALIDATION_TIMED_OUT -- Validation of the fleet at the end of creation timed out. Try fleet creation again.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED -- The fleet failed to successfully complete one of the steps in the fleet activation process. This event code indicates that the game build was successfully downloaded to a fleet instance, built, and validated, but was not able to start a server process. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html#fleets-creating-debug-creation\">Debug Fleet Creation Issues</a>.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED_NO_INSTANCES -- Fleet creation was not able to obtain any instances based on the input fleet attributes. Try again at a different time or choose a different combination of fleet attributes such as fleet type, instance type, etc.</p> </li> <li> <p>FLEET_INITIALIZATION_FAILED -- A generic exception occurred during fleet creation. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>VPC peering events:</b> </p> <ul> <li> <p>FLEET_VPC_PEERING_SUCCEEDED -- A VPC peering connection has been established between the VPC for an Amazon GameLift fleet and a VPC in your Amazon Web Services account.</p> </li> <li> <p>FLEET_VPC_PEERING_FAILED -- A requested VPC peering connection has failed. Event details and status information provide additional detail. A common reason for peering failure is that the two VPCs have overlapping CIDR blocks of IPv4 addresses. To resolve this, change the CIDR block for the VPC in your Amazon Web Services account. For more information on VPC peering failures, see <a href=\"https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html\">https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html</a> </p> </li> <li> <p>FLEET_VPC_PEERING_DELETED -- A VPC peering connection has been successfully deleted.</p> </li> </ul> <p> <b>Spot instance events:</b> </p> <ul> <li> <p> INSTANCE_INTERRUPTED -- A spot instance was interrupted by EC2 with a two-minute notification.</p> </li> </ul> <p> <b>Server process events:</b> </p> <ul> <li> <p>SERVER_PROCESS_INVALID_PATH -- The game server executable or script could not be found based on the Fleet runtime configuration. Check that the launch path is correct based on the operating system of the Fleet.</p> </li> <li> <p>SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT -- The server process did not call InitSDK() within the time expected. Check your game session log to see why InitSDK() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_READY_TIMEOUT -- The server process did not call ProcessReady() within the time expected after calling InitSDK(). Check your game session log to see why ProcessReady() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_CRASHED -- The server process exited without calling ProcessEnding(). Check your game session log to see why ProcessEnding() was not called.</p> </li> <li> <p>SERVER_PROCESS_TERMINATED_UNHEALTHY -- The server process did not report a valid health check for too long and was therefore terminated by GameLift. Check your game session log to see if the thread became stuck processing a synchronous task for too long.</p> </li> <li> <p>SERVER_PROCESS_FORCE_TERMINATED -- The server process did not exit cleanly after OnProcessTerminate() was sent within the time expected. Check your game session log to see why termination took longer than expected.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_EXIT_TIMEOUT -- The server process did not exit cleanly within the time expected after calling ProcessEnding(). Check your game session log to see why termination took longer than expected.</p> </li> </ul> <p> <b>Game session events:</b> </p> <ul> <li> <p>GAME_SESSION_ACTIVATION_TIMEOUT -- GameSession failed to activate within the expected time. Check your game session log to see why ActivateGameSession() took longer to complete than expected.</p> </li> </ul> <p> <b>Other fleet events:</b> </p> <ul> <li> <p>FLEET_SCALING_EVENT -- A change was made to the fleet's capacity settings (desired instances, minimum/maximum scaling limits). Event messaging includes the new capacity settings.</p> </li> <li> <p>FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED -- A change was made to the fleet's game session protection policy setting. Event messaging includes both the old and new policy setting. </p> </li> <li> <p>FLEET_DELETED -- A request to delete a fleet was initiated.</p> </li> <li> <p> GENERIC_EVENT -- An unspecified event has occurred.</p> </li> </ul>",
    ),
  ),
  'Message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Additional information related to the event.'),
  ),
  'EventTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp indicating when this event occurred. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'PreSignedLogUrl?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Location of stored logs with additional detail that is related to the event. This is useful for debugging issues. The URL is valid for 15 minutes. You can also access fleet creation logs through the Amazon GameLift console.',
    ),
  ),
}).describe(
  'Log entry describing an event that involves Amazon GameLift resources (such as a fleet). In addition to tracking activity, event codes and messages can provide additional information for troubleshooting and debugging problems.',
)

export type Event = typeof EventSchema.infer

export const EventListSchema = type(EventSchema).array()

export type EventList = typeof EventListSchema.infer

export const DescribeFleetEventsOutputSchema = type({
  'Events?': type(EventListSchema).and(
    type('unknown').describe(
      'A collection of objects containing event log entries for the specified fleet.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeFleetEventsOutput = typeof DescribeFleetEventsOutputSchema.infer

export const DescribeFleetEventsInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.',
    ),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeFleetEventsInput = typeof DescribeFleetEventsInputSchema.infer

export const LocationUpdateStatusSchema = type("'PENDING_UPDATE'")

export type LocationUpdateStatus = typeof LocationUpdateStatusSchema.infer

export const LocationAttributesSchema = type({
  'LocationState?': type(LocationStateSchema).and(
    type('unknown').describe('A fleet location and its current life-cycle state.'),
  ),
  'StoppedActions?': type(FleetActionListSchema).and(
    type('unknown').describe(
      'A list of fleet actions that have been suspended in the fleet location.',
    ),
  ),
  'UpdateStatus?': type(LocationUpdateStatusSchema).and(
    type('unknown').describe(
      'The status of fleet activity updates to the location. The status <code>PENDING_UPDATE</code> indicates that <code>StopFleetActions</code> or <code>StartFleetActions</code> has been requested but the update has not yet been completed for the location.',
    ),
  ),
}).describe('Details about a location in a multi-location fleet.')

export type LocationAttributes = typeof LocationAttributesSchema.infer

export const LocationAttributesListSchema = type(LocationAttributesSchema).array()

export type LocationAttributesList = typeof LocationAttributesListSchema.infer

export const DescribeFleetLocationAttributesOutputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that location attributes were requested for.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'LocationAttributes?': type(LocationAttributesListSchema).and(
    type('unknown').describe(
      " Location-specific information on the requested fleet's remote locations.",
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeFleetLocationAttributesOutput =
  typeof DescribeFleetLocationAttributesOutputSchema.infer

export const DescribeFleetLocationAttributesInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
    ),
  ),
  'Locations?': type(LocationListSchema).and(
    type('unknown').describe(
      'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This limit is not currently enforced.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeFleetLocationAttributesInput =
  typeof DescribeFleetLocationAttributesInputSchema.infer

export const DescribeFleetLocationCapacityOutputSchema = type({
  'FleetCapacity?': type(FleetCapacitySchema).and(
    type('unknown').describe(
      'Resource capacity information for the requested fleet location. Capacity objects are returned only for fleets and locations that currently exist.',
    ),
  ),
})

export type DescribeFleetLocationCapacityOutput =
  typeof DescribeFleetLocationCapacityOutputSchema.infer

export const DescribeFleetLocationCapacityInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to request location capacity for. You can use either the fleet ID or ARN value.',
    ),
  ),
  Location: type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location to retrieve capacity information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
    ),
  ),
})

export type DescribeFleetLocationCapacityInput =
  typeof DescribeFleetLocationCapacityInputSchema.infer

export const FleetUtilizationSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet associated with the location.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'ActiveServerProcessCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of server processes in <code>ACTIVE</code> status that are currently running across all instances in the fleet location. ',
    ),
  ),
  'ActiveGameSessionCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of active game sessions that are currently being hosted across all instances in the fleet location.',
    ),
  ),
  'CurrentPlayerSessionCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of active player sessions that are currently being hosted across all instances in the fleet location.',
    ),
  ),
  'MaximumPlayerSessionCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum number of players allowed across all game sessions that are currently being hosted across all instances in the fleet location.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location for the fleet utilization information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
    ),
  ),
}).describe(
  "<p>Current resource utilization statistics in a specified fleet or location. The location value might refer to a fleet's remote location or its home Region.</p> <p> <b>Related actions</b> </p>",
)

export type FleetUtilization = typeof FleetUtilizationSchema.infer

export const DescribeFleetLocationUtilizationOutputSchema = type({
  'FleetUtilization?': type(FleetUtilizationSchema).and(
    type('unknown').describe(
      'Utilization information for the requested fleet location. Utilization objects are returned only for fleets and locations that currently exist.',
    ),
  ),
})

export type DescribeFleetLocationUtilizationOutput =
  typeof DescribeFleetLocationUtilizationOutputSchema.infer

export const DescribeFleetLocationUtilizationInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to request location utilization for. You can use either the fleet ID or ARN value.',
    ),
  ),
  Location: type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location to retrieve utilization information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
    ),
  ),
})

export type DescribeFleetLocationUtilizationInput =
  typeof DescribeFleetLocationUtilizationInputSchema.infer

export const DescribeFleetPortSettingsOutputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet that was requested. '),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'InboundPermissions?': type(IpPermissionsListSchema).and(
    type('unknown').describe('The port settings for the requested fleet ID.'),
  ),
  'UpdateStatus?': type(LocationUpdateStatusSchema).and(
    type('unknown').describe(
      "The current status of updates to the fleet's port settings in the requested fleet location. A status of <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The requested fleet location, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
    ),
  ),
})

export type DescribeFleetPortSettingsOutput = typeof DescribeFleetPortSettingsOutputSchema.infer

export const DescribeFleetPortSettingsInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to retrieve port settings for. You can use either the fleet ID or ARN value.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'A remote location to check for status of port setting updates. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>.',
    ),
  ),
})

export type DescribeFleetPortSettingsInput = typeof DescribeFleetPortSettingsInputSchema.infer

export const FleetUtilizationListSchema = type(FleetUtilizationSchema).array()

export type FleetUtilizationList = typeof FleetUtilizationListSchema.infer

export const DescribeFleetUtilizationOutputSchema = type({
  'FleetUtilization?': type(FleetUtilizationListSchema).and(
    type('unknown').describe(
      'A collection of objects containing utilization information for each requested fleet ID. Utilization objects are returned only for fleets that currently exist.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeFleetUtilizationOutput = typeof DescribeFleetUtilizationOutputSchema.infer

export const DescribeFleetUtilizationInputSchema = type({
  'FleetIds?': type(FleetIdOrArnListSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
    ),
  ),
})

export type DescribeFleetUtilizationInput = typeof DescribeFleetUtilizationInputSchema.infer

export const DescribeGameServerOutputSchema = type({
  'GameServer?': type(GameServerSchema).and(
    type('unknown').describe('Object that describes the requested game server.'),
  ),
})

export type DescribeGameServerOutput = typeof DescribeGameServerOutputSchema.infer

export const DescribeGameServerInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group where the game server is running.',
    ),
  ),
  GameServerId: type(GameServerIdSchema).and(
    type('unknown').describe(
      'A custom string that uniquely identifies the game server information to be retrieved.',
    ),
  ),
})

export type DescribeGameServerInput = typeof DescribeGameServerInputSchema.infer

export const DescribeGameServerGroupOutputSchema = type({
  'GameServerGroup?': type(GameServerGroupSchema).and(
    type('unknown').describe(
      'An object with the property settings for the requested game server group resource. ',
    ),
  ),
})

export type DescribeGameServerGroupOutput = typeof DescribeGameServerGroupOutputSchema.infer

export const DescribeGameServerGroupInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group. Use either the name or ARN value.',
    ),
  ),
})

export type DescribeGameServerGroupInput = typeof DescribeGameServerGroupInputSchema.infer

export const GameServerInstanceStatusSchema = type("'ACTIVE' | 'DRAINING' | 'SPOT_TERMINATING'")

export type GameServerInstanceStatus = typeof GameServerInstanceStatusSchema.infer

export const GameServerInstanceSchema = type({
  'GameServerGroupName?': type(GameServerGroupNameSchema).and(
    type('unknown').describe(
      'A developer-defined identifier for the game server group that includes the game server instance. The name is unique for each Region in each Amazon Web Services account.',
    ),
  ),
  'GameServerGroupArn?': type(GameServerGroupArnSchema).and(
    type('unknown').describe(
      'A generated unique identifier for the game server group that includes the game server instance. ',
    ),
  ),
  'InstanceId?': type(GameServerInstanceIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
    ),
  ),
  'InstanceStatus?': type(GameServerInstanceStatusSchema).and(
    type('unknown').describe('Current status of the game server instance'),
  ),
}).describe(
  '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p> Additional properties, including status, that describe an EC2 instance in a game server group. Instance configurations are set with game server group properties (see <code>DescribeGameServerGroup</code> and with the EC2 launch template that was used when creating the game server group. </p> <p>Retrieve game server instances for a game server group by calling <code>DescribeGameServerInstances</code>. </p>',
)

export type GameServerInstance = typeof GameServerInstanceSchema.infer

export const GameServerInstancesSchema = type(GameServerInstanceSchema).array()

export type GameServerInstances = typeof GameServerInstancesSchema.infer

export const DescribeGameServerInstancesOutputSchema = type({
  'GameServerInstances?': type(GameServerInstancesSchema).and(
    type('unknown').describe('The collection of requested game server instances.'),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeGameServerInstancesOutput = typeof DescribeGameServerInstancesOutputSchema.infer

export const GameServerInstanceIdsSchema = type(type(GameServerInstanceIdSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type GameServerInstanceIds = typeof GameServerInstanceIdsSchema.infer

export const DescribeGameServerInstancesInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group. Use either the name or ARN value.',
    ),
  ),
  'InstanceIds?': type(GameServerInstanceIdsSchema).and(
    type('unknown').describe(
      'The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeGameServerInstancesInput = typeof DescribeGameServerInstancesInputSchema.infer

export const GameSessionDetailSchema = type({
  'GameSession?': type(GameSessionSchema).and(
    type('unknown').describe('Object that describes a game session.'),
  ),
  'ProtectionPolicy?': type(ProtectionPolicySchema).and(
    type('unknown').describe(
      '<p>Current status of protection for the game session.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
    ),
  ),
}).describe("A game session's properties plus the protection policy currently in force.")

export type GameSessionDetail = typeof GameSessionDetailSchema.infer

export const GameSessionDetailListSchema = type(GameSessionDetailSchema).array()

export type GameSessionDetailList = typeof GameSessionDetailListSchema.infer

export const DescribeGameSessionDetailsOutputSchema = type({
  'GameSessionDetails?': type(GameSessionDetailListSchema).and(
    type('unknown').describe(
      'A collection of properties for each game session that matches the request.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeGameSessionDetailsOutput = typeof DescribeGameSessionDetailsOutputSchema.infer

export const DescribeGameSessionDetailsInputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can use either the fleet ID or ARN value.',
    ),
  ),
  'GameSessionId?': type(ArnStringModelSchema).and(
    type('unknown').describe('A unique identifier for the game session to retrieve. '),
  ),
  'AliasId?': type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the alias associated with the fleet to retrieve all game sessions for. You can use either the alias ID or ARN value.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      "A fleet location to get game session details for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
    ),
  ),
  'StatusFilter?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Game session status to filter results on. Possible game session statuses include <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code> and <code>TERMINATING</code> (the last two are transitory). ',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeGameSessionDetailsInput = typeof DescribeGameSessionDetailsInputSchema.infer

export const GameSessionPlacementStateSchema = type(
  "'PENDING' | 'FULFILLED' | 'CANCELLED' | 'TIMED_OUT' | 'FAILED'",
)

export type GameSessionPlacementState = typeof GameSessionPlacementStateSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const PlayerLatencySchema = type({
  'PlayerId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for a player associated with the latency data.'),
  ),
  'RegionIdentifier?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('Name of the Region that is associated with the latency value.'),
  ),
  'LatencyInMilliseconds?': type(FloatSchema).and(
    type('unknown').describe(
      'Amount of time that represents the time lag experienced by the player when connected to the specified Region.',
    ),
  ),
}).describe(
  "Regional latency information for a player, used when requesting a new game session. This value indicates the amount of time lag that exists when the player is connected to a fleet in the specified Region. The relative difference between a player's latency values for multiple Regions are used to determine which fleets are best suited to place a new game session for the player. ",
)

export type PlayerLatency = typeof PlayerLatencySchema.infer

export const PlayerLatencyListSchema = type(PlayerLatencySchema).array()

export type PlayerLatencyList = typeof PlayerLatencyListSchema.infer

export const PlacedPlayerSessionSchema = type({
  'PlayerId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a player that is associated with this player session.',
    ),
  ),
  'PlayerSessionId?': type(PlayerSessionIdSchema).and(
    type('unknown').describe('A unique identifier for a player session.'),
  ),
}).describe(
  'Information about a player session. This object contains only the player ID and player session ID. To retrieve full details on a player session, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribePlayerSessions.html">DescribePlayerSessions</a> with the player session ID.',
)

export type PlacedPlayerSession = typeof PlacedPlayerSessionSchema.infer

export const PlacedPlayerSessionListSchema = type(PlacedPlayerSessionSchema).array()

export type PlacedPlayerSessionList = typeof PlacedPlayerSessionListSchema.infer

export const GameSessionPlacementSchema = type({
  'PlacementId?': type(IdStringModelSchema).and(
    type('unknown').describe('A unique identifier for a game session placement.'),
  ),
  'GameSessionQueueName?': type(GameSessionQueueNameSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
    ),
  ),
  'Status?': type(GameSessionPlacementStateSchema).and(
    type('unknown').describe(
      '<p>Current status of the game session placement request.</p> <ul> <li> <p> <b>PENDING</b> -- The placement request is currently in the queue waiting to be processed.</p> </li> <li> <p> <b>FULFILLED</b> -- A new game session and player sessions (if requested) have been successfully created. Values for <i>GameSessionArn</i> and <i>GameSessionRegion</i> are available. </p> </li> <li> <p> <b>CANCELLED</b> -- The placement request was canceled.</p> </li> <li> <p> <b>TIMED_OUT</b> -- A new game session was not successfully created before the time limit expired. You can resubmit the placement request as needed.</p> </li> <li> <p> <b>FAILED</b> -- Amazon GameLift is not able to complete the process of placing the game session. Common reasons are the game session terminated before the placement process was completed, or an unexpected internal error.</p> </li> </ul>',
    ),
  ),
  'GameProperties?': type(GamePropertyListSchema).and(
    type('unknown').describe(
      'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
  'MaximumPlayerSessionCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum number of players that can be connected simultaneously to the game session.',
    ),
  ),
  'GameSessionName?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a game session. Session names do not need to be unique.',
    ),
  ),
  'GameSessionId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the game session. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
    ),
  ),
  'GameSessionArn?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Identifier for the game session created by this placement request. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). This identifier is unique across all Regions. You can use this value as a <code>GameSessionId</code> value as needed.',
    ),
  ),
  'GameSessionRegion?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Name of the Region where the game session created by this placement request is running. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
    ),
  ),
  'PlayerLatencies?': type(PlayerLatencyListSchema).and(
    type('unknown').describe(
      'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions.',
    ),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp indicating when this request was placed in the queue. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp indicating when this request was completed, canceled, or timed out.',
    ),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). ',
    ),
  ),
  'DnsName?': type(DnsNameSchema).and(
    type('unknown').describe(
      '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
    ),
  ),
  'Port?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
    ),
  ),
  'PlacedPlayerSessions?': type(PlacedPlayerSessionListSchema).and(
    type('unknown').describe(
      'A collection of information on player sessions created in response to the game session placement request. These player sessions are created only once a new game session is successfully placed (placement status is <code>FULFILLED</code>). This information includes the player ID (as provided in the placement request) and the corresponding player session ID.',
    ),
  ),
  'GameSessionData?': type(LargeGameSessionDataSchema).and(
    type('unknown').describe(
      'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
  'MatchmakerData?': type(MatchmakerDataSchema).and(
    type('unknown').describe(
      'Information on the matchmaking process for this game. Data is in JSON syntax, formatted as a string. It identifies the matchmaking configuration used to create the match, and contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>.',
    ),
  ),
}).describe(
  'This object includes the full details of the original request plus the current status and start/end time stamps.',
)

export type GameSessionPlacement = typeof GameSessionPlacementSchema.infer

export const DescribeGameSessionPlacementOutputSchema = type({
  'GameSessionPlacement?': type(GameSessionPlacementSchema).and(
    type('unknown').describe('Object that describes the requested game session placement.'),
  ),
})

export type DescribeGameSessionPlacementOutput =
  typeof DescribeGameSessionPlacementOutputSchema.infer

export const DescribeGameSessionPlacementInputSchema = type({
  PlacementId: type(IdStringModelSchema).and(
    type('unknown').describe('A unique identifier for a game session placement to retrieve.'),
  ),
})

export type DescribeGameSessionPlacementInput = typeof DescribeGameSessionPlacementInputSchema.infer

export const GameSessionQueueListSchema = type(GameSessionQueueSchema).array()

export type GameSessionQueueList = typeof GameSessionQueueListSchema.infer

export const DescribeGameSessionQueuesOutputSchema = type({
  'GameSessionQueues?': type(GameSessionQueueListSchema).and(
    type('unknown').describe(
      'A collection of objects that describe the requested game session queues.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeGameSessionQueuesOutput = typeof DescribeGameSessionQueuesOutputSchema.infer

export const GameSessionQueueNameOrArnListSchema = type(GameSessionQueueNameOrArnSchema).array()

export type GameSessionQueueNameOrArnList = typeof GameSessionQueueNameOrArnListSchema.infer

export const DescribeGameSessionQueuesInputSchema = type({
  'Names?': type(GameSessionQueueNameOrArnListSchema).and(
    type('unknown').describe(
      'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. You can request up to 50 results.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeGameSessionQueuesInput = typeof DescribeGameSessionQueuesInputSchema.infer

export const GameSessionListSchema = type(GameSessionSchema).array()

export type GameSessionList = typeof GameSessionListSchema.infer

export const DescribeGameSessionsOutputSchema = type({
  'GameSessions?': type(GameSessionListSchema).and(
    type('unknown').describe(
      'A collection of properties for each game session that matches the request.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeGameSessionsOutput = typeof DescribeGameSessionsOutputSchema.infer

export const DescribeGameSessionsInputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to retrieve game sessions for. You can use either the fleet ID or ARN value. ',
    ),
  ),
  'GameSessionId?': type(ArnStringModelSchema).and(
    type('unknown').describe('A unique identifier for the game session to retrieve. '),
  ),
  'AliasId?': type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the alias associated with the fleet to retrieve game sessions for. You can use either the alias ID or ARN value.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      "A fleet location to get game sessions for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
    ),
  ),
  'StatusFilter?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Game session status to filter results on. You can filter on the following states: <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code>, and <code>TERMINATING</code>. The last two are transitory and used for only very brief periods of time. ',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeGameSessionsInput = typeof DescribeGameSessionsInputSchema.infer

export const InstanceIdSchema = type('string').and(/[a-zA-Z0-9\.-]+/)

export type InstanceId = typeof InstanceIdSchema.infer

export const InstanceStatusSchema = type("'PENDING' | 'ACTIVE' | 'TERMINATING'")

export type InstanceStatus = typeof InstanceStatusSchema.infer

export const InstanceSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet that the instance is in.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe('A unique identifier for the instance.'),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe('IP address that is assigned to the instance.'),
  ),
  'DnsName?': type(DnsNameSchema).and(
    type('unknown').describe(
      '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
    ),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('Operating system that is running on this instance. '),
  ),
  'Type?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'Amazon EC2 instance type that defines the computing resources of this instance. ',
    ),
  ),
  'Status?': type(InstanceStatusSchema).and(
    type('unknown').describe(
      "<p>Current status of the instance. Possible statuses include the following:</p> <ul> <li> <p> <b>PENDING</b> -- The instance is in the process of being created and launching server processes as defined in the fleet's run-time configuration. </p> </li> <li> <p> <b>ACTIVE</b> -- The instance has been successfully created and at least one server process has successfully launched and reported back to Amazon GameLift that it is ready to host a game session. The instance is now considered ready to host game sessions. </p> </li> <li> <p> <b>TERMINATING</b> -- The instance is in the process of shutting down. This may happen to reduce capacity during a scaling down event or to recycle resources in the event of a problem.</p> </li> </ul>",
    ),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location of the instance, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
    ),
  ),
}).describe(
  '<p>Represents an EC2 instance of virtual computing resources that hosts one or more game servers. In Amazon GameLift, a fleet can contain zero or more instances.</p> <p> <b>Related actions</b> </p>',
)

export type Instance = typeof InstanceSchema.infer

export const InstanceListSchema = type(InstanceSchema).array()

export type InstanceList = typeof InstanceListSchema.infer

export const DescribeInstancesOutputSchema = type({
  'Instances?': type(InstanceListSchema).and(
    type('unknown').describe(
      'A collection of objects containing properties for each instance returned.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeInstancesOutput = typeof DescribeInstancesOutputSchema.infer

export const DescribeInstancesInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.',
    ),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe(
      'A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
    ),
  ),
})

export type DescribeInstancesInput = typeof DescribeInstancesInputSchema.infer

export const MatchmakingConfigurationStatusSchema = type(
  "'CANCELLED' | 'COMPLETED' | 'FAILED' | 'PLACING' | 'QUEUED' | 'REQUIRES_ACCEPTANCE' | 'SEARCHING' | 'TIMED_OUT'",
)

export type MatchmakingConfigurationStatus = typeof MatchmakingConfigurationStatusSchema.infer

export const StringModelSchema = type('string')

export type StringModel = typeof StringModelSchema.infer

export const PlayerAttributeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type PlayerAttributeString = typeof PlayerAttributeStringSchema.infer

export const DoubleObjectSchema = type('number')

export type DoubleObject = typeof DoubleObjectSchema.infer

export const PlayerAttributeStringListSchema = type(PlayerAttributeStringSchema).array()

export type PlayerAttributeStringList = typeof PlayerAttributeStringListSchema.infer

export const PlayerAttributeStringDoubleMapSchema = type({ '[string]': DoubleObjectSchema })

export type PlayerAttributeStringDoubleMap = typeof PlayerAttributeStringDoubleMapSchema.infer

export const AttributeValueSchema = type({
  'S?': type(PlayerAttributeStringSchema).and(
    type('unknown').describe('For single string values. Maximum string length is 100 characters.'),
  ),
  'N?': type(DoubleObjectSchema).and(
    type('unknown').describe('For number values, expressed as double.'),
  ),
  'SL?': type(PlayerAttributeStringListSchema).and(
    type('unknown').describe(
      'For a list of up to 100 strings. Maximum length for each string is 100 characters. Duplicate values are not recognized; all occurrences of the repeated value after the first of a repeated value are ignored.',
    ),
  ),
  'SDM?': type(PlayerAttributeStringDoubleMapSchema).and(
    type('unknown').describe(
      'For a map of up to 10 data type:value pairs. Maximum length for each string value is 100 characters. ',
    ),
  ),
}).describe(
  'Values for use in player attribute key-value pairs. This object lets you specify an attribute value using any of the valid data types: string, number, string array, or data map. Each <code>AttributeValue</code> object can use only one of the available properties.',
)

export type AttributeValue = typeof AttributeValueSchema.infer

export const PlayerAttributeMapSchema = type({ '[string]': AttributeValueSchema })

export type PlayerAttributeMap = typeof PlayerAttributeMapSchema.infer

export const LatencyMapSchema = type({ '[string]': PositiveIntegerSchema })

export type LatencyMap = typeof LatencyMapSchema.infer

export const PlayerSchema = type({
  'PlayerId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for a player'),
  ),
  'PlayerAttributes?': type(PlayerAttributeMapSchema).and(
    type('unknown').describe(
      '<p>A collection of key:value pairs containing player information for use in matchmaking. Player attribute keys must match the <i>playerAttributes</i> used in a matchmaking rule set. Example: <code>"PlayerAttributes": {"skill": {"N": "23"}, "gameMode": {"S": "deathmatch"}}</code>.</p> <p>You can provide up to 10 <code>PlayerAttributes</code>.</p>',
    ),
  ),
  'Team?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Name of the team that the player is assigned to in a match. Team names are defined in a matchmaking rule set.',
    ),
  ),
  'LatencyInMs?': type(LatencyMapSchema).and(
    type('unknown').describe(
      '<p>A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to @aws; Regions. If this property is present, FlexMatch considers placing the match only in Regions for which latency is reported. </p> <p>If a matchmaker has a rule that evaluates player latency, players must report latency in order to be matched. If no latency is reported in this scenario, FlexMatch assumes that no Regions are available to the player and the ticket is not matchable. </p>',
    ),
  ),
}).describe(
  'Represents a player in matchmaking. When starting a matchmaking request, a player has a player ID, attributes, and may have latency data. Team information is added after a match has been successfully completed.',
)

export type Player = typeof PlayerSchema.infer

export const PlayerListSchema = type(PlayerSchema).array()

export type PlayerList = typeof PlayerListSchema.infer

export const MatchedPlayerSessionSchema = type({
  'PlayerId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for a player '),
  ),
  'PlayerSessionId?': type(PlayerSessionIdSchema).and(
    type('unknown').describe('A unique identifier for a player session'),
  ),
}).describe(
  "<p>Represents a new player session that is created as a result of a successful FlexMatch match. A successful match automatically creates new player sessions for every player ID in the original matchmaking request. </p> <p>When players connect to the match's game session, they must include both player ID and player session ID in order to claim their assigned player slot.</p>",
)

export type MatchedPlayerSession = typeof MatchedPlayerSessionSchema.infer

export const MatchedPlayerSessionListSchema = type(MatchedPlayerSessionSchema).array()

export type MatchedPlayerSessionList = typeof MatchedPlayerSessionListSchema.infer

export const GameSessionConnectionInfoSchema = type({
  'GameSessionArn?': type(ArnStringModelSchema).and(
    type('unknown').describe('A unique identifier for the game session. Use the game session ID.'),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
    ),
  ),
  'DnsName?': type(DnsNameSchema).and(
    type('unknown').describe(
      '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
    ),
  ),
  'Port?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
    ),
  ),
  'MatchedPlayerSessions?': type(MatchedPlayerSessionListSchema).and(
    type('unknown').describe(
      'A collection of player session IDs, one for each player ID that was included in the original matchmaking request. ',
    ),
  ),
}).describe(
  'Connection information for a new game session that is created in response to a start matchmaking request. Once a match is made, the FlexMatch engine creates a new game session for it. This information, including the game session endpoint and player sessions for each player in the original matchmaking request, is added to the matchmaking ticket.',
)

export type GameSessionConnectionInfo = typeof GameSessionConnectionInfoSchema.infer

export const MatchmakingTicketSchema = type({
  'TicketId?': type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe('A unique identifier for a matchmaking ticket.'),
  ),
  'ConfigurationName?': type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'Name of the matchmaking configuration that is used with this ticket. Matchmaking configurations determine how players are grouped into a match and how a new game session is created for the match.',
    ),
  ),
  'ConfigurationArn?': type(MatchmakingConfigurationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking configuration resource that is used with this ticket.',
    ),
  ),
  'Status?': type(MatchmakingConfigurationStatusSchema).and(
    type('unknown').describe(
      '<p>Current status of the matchmaking request.</p> <ul> <li> <p> <b>QUEUED</b> -- The matchmaking request has been received and is currently waiting to be processed.</p> </li> <li> <p> <b>SEARCHING</b> -- The matchmaking request is currently being processed. </p> </li> <li> <p> <b>REQUIRES_ACCEPTANCE</b> -- A match has been proposed and the players must accept the match. This status is used only with requests that use a matchmaking configuration with a player acceptance requirement.</p> </li> <li> <p> <b>PLACING</b> -- The FlexMatch engine has matched players and is in the process of placing a new game session for the match.</p> </li> <li> <p> <b>COMPLETED</b> -- Players have been matched and a game session is ready to host the players. A ticket in this state contains the necessary connection information for players.</p> </li> <li> <p> <b>FAILED</b> -- The matchmaking request was not completed.</p> </li> <li> <p> <b>CANCELLED</b> -- The matchmaking request was canceled. This may be the result of a <code>StopMatchmaking</code> operation or a proposed match that one or more players failed to accept.</p> </li> <li> <p> <b>TIMED_OUT</b> -- The matchmaking request was not successful within the duration specified in the matchmaking configuration. </p> </li> </ul> <note> <p>Matchmaking requests that fail to successfully complete (statuses FAILED, CANCELLED, TIMED_OUT) can be resubmitted as new requests with new ticket IDs.</p> </note>',
    ),
  ),
  'StatusReason?': type(StringModelSchema).and(
    type('unknown').describe(
      'Code to explain the current status. For example, a status reason may indicate when a ticket has returned to <code>SEARCHING</code> status after a proposed match fails to receive player acceptances.',
    ),
  ),
  'StatusMessage?': type(StringModelSchema).and(
    type('unknown').describe('Additional information about the current status.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp indicating when this matchmaking request was received. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time stamp indicating when the matchmaking request stopped being processed due to successful completion, timeout, or cancellation. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
    ),
  ),
  'Players?': type(PlayerListSchema).and(
    type('unknown').describe(
      'A set of <code>Player</code> objects, each representing a player to find matches for. Players are identified by a unique player ID and may include latency data for use during matchmaking. If the ticket is in status <code>COMPLETED</code>, the <code>Player</code> objects include the team the players were assigned to in the resulting match.',
    ),
  ),
  'GameSessionConnectionInfo?': type(GameSessionConnectionInfoSchema).and(
    type('unknown').describe(
      'Connection information for a new game session. Once a match is made, the FlexMatch engine creates a new game session for it. This information is added to the matchmaking ticket, which you can be retrieve by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeMatchmaking.html">DescribeMatchmaking</a> .',
    ),
  ),
  'EstimatedWaitTime?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'Average amount of time (in seconds) that players are currently waiting for a match. If there is not enough recent data, this property may be empty.',
    ),
  ),
}).describe(
  'Ticket generated to track the progress of a matchmaking request. Each ticket is uniquely identified by a ticket ID, supplied by the requester, when creating a matchmaking request.',
)

export type MatchmakingTicket = typeof MatchmakingTicketSchema.infer

export const MatchmakingTicketListSchema = type(MatchmakingTicketSchema).array()

export type MatchmakingTicketList = typeof MatchmakingTicketListSchema.infer

export const DescribeMatchmakingOutputSchema = type({
  'TicketList?': type(MatchmakingTicketListSchema).and(
    type('unknown').describe(
      'A collection of existing matchmaking ticket objects matching the request.',
    ),
  ),
})

export type DescribeMatchmakingOutput = typeof DescribeMatchmakingOutputSchema.infer

export const MatchmakingIdListSchema = type(MatchmakingIdStringModelSchema).array()

export type MatchmakingIdList = typeof MatchmakingIdListSchema.infer

export const DescribeMatchmakingInputSchema = type({
  TicketIds: type(MatchmakingIdListSchema).and(
    type('unknown').describe(
      'A unique identifier for a matchmaking ticket. You can include up to 10 ID values. ',
    ),
  ),
})

export type DescribeMatchmakingInput = typeof DescribeMatchmakingInputSchema.infer

export const MatchmakingConfigurationListSchema = type(MatchmakingConfigurationSchema).array()

export type MatchmakingConfigurationList = typeof MatchmakingConfigurationListSchema.infer

export const DescribeMatchmakingConfigurationsOutputSchema = type({
  'Configurations?': type(MatchmakingConfigurationListSchema).and(
    type('unknown').describe('A collection of requested matchmaking configurations.'),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeMatchmakingConfigurationsOutput =
  typeof DescribeMatchmakingConfigurationsOutputSchema.infer

export const MatchmakingConfigurationNameListSchema = type(
  MatchmakingConfigurationNameSchema,
).array()

export type MatchmakingConfigurationNameList = typeof MatchmakingConfigurationNameListSchema.infer

export const DescribeMatchmakingConfigurationsInputSchema = type({
  'Names?': type(MatchmakingConfigurationNameListSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the configuration name or ARN value. To request all existing configurations, leave this parameter empty.',
    ),
  ),
  'RuleSetName?': type(MatchmakingRuleSetNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN value. Use this parameter to retrieve all matchmaking configurations that use this rule set.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is limited to 10.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeMatchmakingConfigurationsInput =
  typeof DescribeMatchmakingConfigurationsInputSchema.infer

export const MatchmakingRuleSetListSchema = type(MatchmakingRuleSetSchema).array()

export type MatchmakingRuleSetList = typeof MatchmakingRuleSetListSchema.infer

export const DescribeMatchmakingRuleSetsOutputSchema = type({
  RuleSets: type(MatchmakingRuleSetListSchema).and(
    type('unknown').describe('A collection of requested matchmaking rule set objects. '),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeMatchmakingRuleSetsOutput = typeof DescribeMatchmakingRuleSetsOutputSchema.infer

export const MatchmakingRuleSetNameListSchema = type(
  type(MatchmakingRuleSetNameSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type MatchmakingRuleSetNameList = typeof MatchmakingRuleSetNameListSchema.infer

export const RuleSetLimitSchema = type('number.integer >= 1 & number.integer <= 10')

export type RuleSetLimit = typeof RuleSetLimitSchema.infer

export const DescribeMatchmakingRuleSetsInputSchema = type({
  'Names?': type(MatchmakingRuleSetNameListSchema).and(
    type('unknown').describe(
      'A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value. ',
    ),
  ),
  'Limit?': type(RuleSetLimitSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type DescribeMatchmakingRuleSetsInput = typeof DescribeMatchmakingRuleSetsInputSchema.infer

export const DescribePlayerSessionsOutputSchema = type({
  'PlayerSessions?': type(PlayerSessionListSchema).and(
    type('unknown').describe(
      'A collection of objects containing properties for each player session that matches the request.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribePlayerSessionsOutput = typeof DescribePlayerSessionsOutputSchema.infer

export const DescribePlayerSessionsInputSchema = type({
  'GameSessionId?': type(ArnStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for the game session to retrieve player sessions for.',
    ),
  ),
  'PlayerId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A unique identifier for a player to retrieve player sessions for.'),
  ),
  'PlayerSessionId?': type(PlayerSessionIdSchema).and(
    type('unknown').describe('A unique identifier for a player session to retrieve.'),
  ),
  'PlayerSessionStatusFilter?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      '<p>Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect on the response.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. If a player session ID is specified, this parameter is ignored.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. If a player session ID is specified, this parameter is ignored.',
    ),
  ),
})

export type DescribePlayerSessionsInput = typeof DescribePlayerSessionsInputSchema.infer

export const DescribeRuntimeConfigurationOutputSchema = type({
  'RuntimeConfiguration?': type(RuntimeConfigurationSchema).and(
    type('unknown').describe(
      'Instructions that describe how server processes should be launched and maintained on each instance in the fleet.',
    ),
  ),
})

export type DescribeRuntimeConfigurationOutput =
  typeof DescribeRuntimeConfigurationOutputSchema.infer

export const DescribeRuntimeConfigurationInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to get the runtime configuration for. You can use either the fleet ID or ARN value.',
    ),
  ),
})

export type DescribeRuntimeConfigurationInput = typeof DescribeRuntimeConfigurationInputSchema.infer

export const ScalingStatusTypeSchema = type(
  "'ACTIVE' | 'UPDATE_REQUESTED' | 'UPDATING' | 'DELETE_REQUESTED' | 'DELETING' | 'DELETED' | 'ERROR'",
)

export type ScalingStatusType = typeof ScalingStatusTypeSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ScalingAdjustmentTypeSchema = type(
  "'ChangeInCapacity' | 'ExactCapacity' | 'PercentChangeInCapacity'",
)

export type ScalingAdjustmentType = typeof ScalingAdjustmentTypeSchema.infer

export const ComparisonOperatorTypeSchema = type(
  "'GreaterThanOrEqualToThreshold' | 'GreaterThanThreshold' | 'LessThanThreshold' | 'LessThanOrEqualToThreshold'",
)

export type ComparisonOperatorType = typeof ComparisonOperatorTypeSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const MetricNameSchema = type(
  "'ActivatingGameSessions' | 'ActiveGameSessions' | 'ActiveInstances' | 'AvailableGameSessions' | 'AvailablePlayerSessions' | 'CurrentPlayerSessions' | 'IdleInstances' | 'PercentAvailableGameSessions' | 'PercentIdleInstances' | 'QueueDepth' | 'WaitTime' | 'ConcurrentActivatableGameSessions'",
)

export type MetricName = typeof MetricNameSchema.infer

export const PolicyTypeSchema = type("'RuleBased' | 'TargetBased'")

export type PolicyType = typeof PolicyTypeSchema.infer

export const TargetConfigurationSchema = type({
  TargetValue: type(DoubleSchema).and(
    type('unknown').describe(
      "Desired value to use with a target-based scaling policy. The value must be relevant for whatever metric the scaling policy is using. For example, in a policy using the metric PercentAvailableGameSessions, the target value should be the preferred size of the fleet's buffer (the percent of capacity that should be idle and ready for new game sessions).",
    ),
  ),
}).describe(
  'Settings for a target-based scaling policy. A target-based policy tracks a particular fleet metric specifies a target value for the metric. As player usage changes, the policy triggers Amazon GameLift to adjust capacity so that the metric returns to the target value. The target configuration specifies settings as needed for the target based policy, including the target value. ',
)

export type TargetConfiguration = typeof TargetConfigurationSchema.infer

export const ScalingPolicySchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that is associated with this scaling policy.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
    ),
  ),
  'Status?': type(ScalingStatusTypeSchema).and(
    type('unknown').describe(
      '<p>Current status of the scaling policy. The scaling policy can be in force only when in an <code>ACTIVE</code> status. Scaling policies can be suspended for individual fleets. If the policy is suspended for a fleet, the policy status does not change.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy can be used for auto-scaling a fleet.</p> </li> <li> <p> <b>UPDATE_REQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETE_REQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
    ),
  ),
  'ScalingAdjustment?': type(IntegerSchema).and(
    type('unknown').describe('Amount of adjustment to make, based on the scaling adjustment type.'),
  ),
  'ScalingAdjustmentType?': type(ScalingAdjustmentTypeSchema).and(
    type('unknown').describe(
      "<p>The type of adjustment to make to a fleet's instance count.</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down.</p> </li> </ul>",
    ),
  ),
  'ComparisonOperator?': type(ComparisonOperatorTypeSchema).and(
    type('unknown').describe(
      'Comparison operator to use when measuring a metric against the threshold value.',
    ),
  ),
  'Threshold?': type(DoubleSchema).and(
    type('unknown').describe('Metric value used to trigger a scaling event.'),
  ),
  'EvaluationPeriods?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
    ),
  ),
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe(
      '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
    ),
  ),
  'PolicyType?': type(PolicyTypeSchema).and(
    type('unknown').describe(
      "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
    ),
  ),
  'TargetConfiguration?': type(TargetConfigurationSchema).and(
    type('unknown').describe('An object that contains settings for a target-based scaling policy.'),
  ),
  'UpdateStatus?': type(LocationUpdateStatusSchema).and(
    type('unknown').describe(
      "The current status of the fleet's scaling policies in a requested fleet location. The status <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(' The fleet location. '),
  ),
}).describe(
  'Rule that controls how a fleet is scaled. Scaling policies are uniquely identified by the combination of name and fleet ID.',
)

export type ScalingPolicy = typeof ScalingPolicySchema.infer

export const ScalingPolicyListSchema = type(ScalingPolicySchema).array()

export type ScalingPolicyList = typeof ScalingPolicyListSchema.infer

export const DescribeScalingPoliciesOutputSchema = type({
  'ScalingPolicies?': type(ScalingPolicyListSchema).and(
    type('unknown').describe(
      'A collection of objects containing the scaling policies matching the request.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type DescribeScalingPoliciesOutput = typeof DescribeScalingPoliciesOutputSchema.infer

export const DescribeScalingPoliciesInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet for which to retrieve scaling policies. You can use either the fleet ID or ARN value.',
    ),
  ),
  'StatusFilter?': type(ScalingStatusTypeSchema).and(
    type('unknown').describe(
      '<p>Scaling policy status to filter results on. A scaling policy is only in force when in an <code>ACTIVE</code> status.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy is currently in force.</p> </li> <li> <p> <b>UPDATEREQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETEREQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      " The fleet location. If you don't specify this value, the response contains the scaling policies of every location in the fleet. ",
    ),
  ),
})

export type DescribeScalingPoliciesInput = typeof DescribeScalingPoliciesInputSchema.infer

export const DescribeScriptOutputSchema = type({
  'Script?': type(ScriptSchema).and(
    type('unknown').describe('A set of properties describing the requested script.'),
  ),
})

export type DescribeScriptOutput = typeof DescribeScriptOutputSchema.infer

export const DescribeScriptInputSchema = type({
  ScriptId: type(ScriptIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the Realtime script to retrieve properties for. You can use either the script ID or ARN value.',
    ),
  ),
})

export type DescribeScriptInput = typeof DescribeScriptInputSchema.infer

export const VpcPeeringAuthorizationListSchema = type(VpcPeeringAuthorizationSchema).array()

export type VpcPeeringAuthorizationList = typeof VpcPeeringAuthorizationListSchema.infer

export const DescribeVpcPeeringAuthorizationsOutputSchema = type({
  'VpcPeeringAuthorizations?': type(VpcPeeringAuthorizationListSchema).and(
    type('unknown').describe(
      'A collection of objects that describe all valid VPC peering operations for the current Amazon Web Services account.',
    ),
  ),
})

export type DescribeVpcPeeringAuthorizationsOutput =
  typeof DescribeVpcPeeringAuthorizationsOutputSchema.infer

export const DescribeVpcPeeringAuthorizationsInputSchema = type({})

export type DescribeVpcPeeringAuthorizationsInput =
  typeof DescribeVpcPeeringAuthorizationsInputSchema.infer

export const VpcPeeringConnectionStatusSchema = type({
  'Code?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('Code indicating the status of a VPC peering connection.'),
  ),
  'Message?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('Additional messaging associated with the connection status. '),
  ),
}).describe(
  'Represents status information for a VPC peering connection. Status codes and messages are provided from EC2 (see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_VpcPeeringConnectionStateReason.html">VpcPeeringConnectionStateReason</a>). Connection status information is also communicated as a fleet event.',
)

export type VpcPeeringConnectionStatus = typeof VpcPeeringConnectionStatusSchema.infer

export const VpcPeeringConnectionSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet. This ID determines the ID of the Amazon GameLift VPC for your fleet.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource for this connection. ',
    ),
  ),
  'IpV4CidrBlock?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'CIDR block of IPv4 addresses assigned to the VPC peering connection for the GameLift VPC. The peered VPC also has an IPv4 CIDR block associated with it; these blocks cannot overlap or the peering connection cannot be created. ',
    ),
  ),
  'VpcPeeringConnectionId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier that is automatically assigned to the connection record. This ID is referenced in VPC peering connection events, and is used when deleting a connection.',
    ),
  ),
  'Status?': type(VpcPeeringConnectionStatusSchema).and(
    type('unknown').describe(
      'The status information about the connection. Status indicates if a connection is pending, successful, or failed.',
    ),
  ),
  'PeerVpcId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
    ),
  ),
  'GameLiftVpcId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the VPC that contains the Amazon GameLift fleet for this connection. This VPC is managed by Amazon GameLift and does not appear in your Amazon Web Services account. ',
    ),
  ),
}).describe(
  '<p>Represents a peering connection between a VPC on one of your Amazon Web Services accounts and the VPC for your Amazon GameLift fleets. This record may be for an active peering connection or a pending connection that has not yet been established.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
)

export type VpcPeeringConnection = typeof VpcPeeringConnectionSchema.infer

export const VpcPeeringConnectionListSchema = type(VpcPeeringConnectionSchema).array()

export type VpcPeeringConnectionList = typeof VpcPeeringConnectionListSchema.infer

export const DescribeVpcPeeringConnectionsOutputSchema = type({
  'VpcPeeringConnections?': type(VpcPeeringConnectionListSchema).and(
    type('unknown').describe(
      'A collection of VPC peering connection records that match the request.',
    ),
  ),
})

export type DescribeVpcPeeringConnectionsOutput =
  typeof DescribeVpcPeeringConnectionsOutputSchema.infer

export const DescribeVpcPeeringConnectionsInputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet. You can use either the fleet ID or ARN value.',
    ),
  ),
})

export type DescribeVpcPeeringConnectionsInput =
  typeof DescribeVpcPeeringConnectionsInputSchema.infer

export const GetComputeAccessOutputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe('The fleet ID of compute resource.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'ComputeName?': type(ComputeNameOrArnSchema).and(
    type('unknown').describe('The name of the compute resource you requested credentials for.'),
  ),
  'ComputeArn?': type(ComputeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'Credentials?': type(AwsCredentialsSchema).and(
    type('unknown').describe('The access credentials for the compute resource.'),
  ),
})

export type GetComputeAccessOutput = typeof GetComputeAccessOutputSchema.infer

export const GetComputeAccessInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that the compute resource is registered to.',
    ),
  ),
  ComputeName: type(ComputeNameOrArnSchema).and(
    type('unknown').describe(
      'The name of the compute resource you are requesting credentials for.',
    ),
  ),
})

export type GetComputeAccessInput = typeof GetComputeAccessInputSchema.infer

export const ComputeAuthTokenSchema = type('string')
  .and(/^[a-zA-Z0-9\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ComputeAuthToken = typeof ComputeAuthTokenSchema.infer

export const GetComputeAuthTokenOutputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that the compute is registered to.',
    ),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
  'ComputeName?': type(ComputeNameOrArnSchema).and(
    type('unknown').describe(
      'The name of the compute resource you are requesting the authentication token for.',
    ),
  ),
  'ComputeArn?': type(ComputeArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code> ',
    ),
  ),
  'AuthToken?': type(ComputeAuthTokenSchema).and(
    type('unknown').describe(
      'The authentication token that your game server uses to authenticate with Amazon GameLift.',
    ),
  ),
  'ExpirationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The amount of time until the authentication token is no longer valid. To continue using the compute resource for game server hosting, renew the authentication token by using this operation again.',
    ),
  ),
})

export type GetComputeAuthTokenOutput = typeof GetComputeAuthTokenOutputSchema.infer

export const GetComputeAuthTokenInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that the compute is registered to.',
    ),
  ),
  ComputeName: type(ComputeNameOrArnSchema).and(
    type('unknown').describe(
      'The name of the compute resource you are requesting the authentication token for.',
    ),
  ),
})

export type GetComputeAuthTokenInput = typeof GetComputeAuthTokenInputSchema.infer

export const GetGameSessionLogUrlOutputSchema = type({
  'PreSignedUrl?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Location of the requested game session logs, available for download. This URL is valid for 15 minutes, after which S3 will reject any download request using this URL. You can request a new URL any time within the 14-day period that the logs are retained.',
    ),
  ),
})

export type GetGameSessionLogUrlOutput = typeof GetGameSessionLogUrlOutputSchema.infer

export const GetGameSessionLogUrlInputSchema = type({
  GameSessionId: type(ArnStringModelSchema).and(
    type('unknown').describe('A unique identifier for the game session to get logs for. '),
  ),
})

export type GetGameSessionLogUrlInput = typeof GetGameSessionLogUrlInputSchema.infer

export const InstanceCredentialsSchema = type({
  'UserName?': type(NonEmptyStringSchema).and(type('unknown').describe('User login string.')),
  'Secret?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'Secret string. For Windows instances, the secret is a password for use with Windows Remote Desktop. For Linux instances, it is a private key (which must be saved as a <code>.pem</code> file) for use with SSH.',
    ),
  ),
}).describe('Set of credentials required to remotely access a fleet instance.')

export type InstanceCredentials = typeof InstanceCredentialsSchema.infer

export const InstanceAccessSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet containing the instance being accessed.',
    ),
  ),
  'InstanceId?': type(InstanceIdSchema).and(
    type('unknown').describe('A unique identifier for the instance being accessed.'),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe('IP address that is assigned to the instance.'),
  ),
  'OperatingSystem?': type(OperatingSystemSchema).and(
    type('unknown').describe('Operating system that is running on the instance.'),
  ),
  'Credentials?': type(InstanceCredentialsSchema).and(
    type('unknown').describe('Credentials required to access the instance.'),
  ),
}).describe('Information required to remotely connect to a fleet instance. ')

export type InstanceAccess = typeof InstanceAccessSchema.infer

export const GetInstanceAccessOutputSchema = type({
  'InstanceAccess?': type(InstanceAccessSchema).and(
    type('unknown').describe(
      'The connection information for a fleet instance, including IP address and access credentials.',
    ),
  ),
})

export type GetInstanceAccessOutput = typeof GetInstanceAccessOutputSchema.infer

export const GetInstanceAccessInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet that contains the instance you want access to. You can use either the fleet ID or ARN value. The fleet can be in any of the following statuses: <code>ACTIVATING</code>, <code>ACTIVE</code>, or <code>ERROR</code>. Fleets with an <code>ERROR</code> status may be accessible for a short time before they are deleted.',
    ),
  ),
  InstanceId: type(InstanceIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the instance you want to get access to. You can access an instance in any status.',
    ),
  ),
})

export type GetInstanceAccessInput = typeof GetInstanceAccessInputSchema.infer

export const AliasListSchema = type(AliasSchema).array()

export type AliasList = typeof AliasListSchema.infer

export const ListAliasesOutputSchema = type({
  'Aliases?': type(AliasListSchema).and(
    type('unknown').describe('A collection of alias resources that match the request parameters.'),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type ListAliasesOutput = typeof ListAliasesOutputSchema.infer

export const ListAliasesInputSchema = type({
  'RoutingStrategyType?': type(RoutingStrategyTypeSchema).and(
    type('unknown').describe(
      '<p>The routing type to filter results on. Use this parameter to retrieve only aliases with a certain routing type. To retrieve all aliases, leave this parameter empty.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> -- The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> -- The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RoutingStrategy.html">RoutingStrategy</a> message embedded.</p> </li> </ul>',
    ),
  ),
  'Name?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type ListAliasesInput = typeof ListAliasesInputSchema.infer

export const BuildListSchema = type(BuildSchema).array()

export type BuildList = typeof BuildListSchema.infer

export const ListBuildsOutputSchema = type({
  'Builds?': type(BuildListSchema).and(
    type('unknown').describe('A collection of build resources that match the request.'),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type ListBuildsOutput = typeof ListBuildsOutputSchema.infer

export const ListBuildsInputSchema = type({
  'Status?': type(BuildStatusSchema).and(
    type('unknown').describe(
      '<p>Build status to filter results by. To retrieve all builds, leave this parameter empty.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
    ),
  ),
})

export type ListBuildsInput = typeof ListBuildsInputSchema.infer

export const ComputeListSchema = type(ComputeSchema).array()

export type ComputeList = typeof ComputeListSchema.infer

export const ListComputeOutputSchema = type({
  'ComputeList?': type(ComputeListSchema).and(
    type('unknown').describe('A list of compute resources registered to the fleet you specified.'),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type ListComputeOutput = typeof ListComputeOutputSchema.infer

export const ListComputeInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet the compute resources are registered to.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The name of the custom location that the compute resources are assigned to.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type ListComputeInput = typeof ListComputeInputSchema.infer

export const FleetIdListSchema = type(type(FleetIdSchema).array()).and(type('unknown[] >= 1'))

export type FleetIdList = typeof FleetIdListSchema.infer

export const ListFleetsOutputSchema = type({
  'FleetIds?': type(FleetIdListSchema).and(
    type('unknown').describe('A set of fleet IDs that match the list request.'),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type ListFleetsOutput = typeof ListFleetsOutputSchema.infer

export const ListFleetsInputSchema = type({
  'BuildId?': type(BuildIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the build to request fleets for. Use this parameter to return only fleets using a specified build. Use either the build ID or ARN value.',
    ),
  ),
  'ScriptId?': type(ScriptIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the Realtime script to request fleets for. Use this parameter to return only fleets using a specified script. Use either the script ID or ARN value.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type ListFleetsInput = typeof ListFleetsInputSchema.infer

export const GameServerGroupsSchema = type(GameServerGroupSchema).array()

export type GameServerGroups = typeof GameServerGroupsSchema.infer

export const ListGameServerGroupsOutputSchema = type({
  'GameServerGroups?': type(GameServerGroupsSchema).and(
    type('unknown').describe("The game server groups' game server groups."),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Specify the pagination token from a previous request to retrieve the next page of results.',
    ),
  ),
})

export type ListGameServerGroupsOutput = typeof ListGameServerGroupsOutputSchema.infer

export const ListGameServerGroupsInputSchema = type({
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe("The game server groups' limit."),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'Specify the pagination token from a previous request to retrieve the next page of results.',
    ),
  ),
})

export type ListGameServerGroupsInput = typeof ListGameServerGroupsInputSchema.infer

export const GameServersSchema = type(GameServerSchema).array()

export type GameServers = typeof GameServersSchema.infer

export const ListGameServersOutputSchema = type({
  'GameServers?': type(GameServersSchema).and(
    type('unknown').describe('A collection of game server objects that match the request.'),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type ListGameServersOutput = typeof ListGameServersOutputSchema.infer

export const SortOrderSchema = type("'ASCENDING' | 'DESCENDING'")

export type SortOrder = typeof SortOrderSchema.infer

export const ListGameServersInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'An identifier for the game server group to retrieve a list of game servers from. Use either the name or ARN value.',
    ),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      'Indicates how to sort the returned data based on game server registration timestamp. Use <code>ASCENDING</code> to retrieve oldest game servers first, or use <code>DESCENDING</code> to retrieve newest game servers first. If this parameter is left empty, game servers are returned in no particular order.',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type ListGameServersInput = typeof ListGameServersInputSchema.infer

export const LocationModelListSchema = type(LocationModelSchema).array()

export type LocationModelList = typeof LocationModelListSchema.infer

export const ListLocationsOutputSchema = type({
  'Locations?': type(LocationModelListSchema).and(
    type('unknown').describe('A collection of locations.'),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type ListLocationsOutput = typeof ListLocationsOutputSchema.infer

export const LocationFilterSchema = type("'AWS' | 'CUSTOM'")

export type LocationFilter = typeof LocationFilterSchema.infer

export const LocationFilterListSchema = type(type(LocationFilterSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type LocationFilterList = typeof LocationFilterListSchema.infer

export const ListLocationsLimitSchema = type('number.integer >= 1 & number.integer <= 200')

export type ListLocationsLimit = typeof ListLocationsLimitSchema.infer

export const ListLocationsInputSchema = type({
  'Filters?': type(LocationFilterListSchema).and(
    type('unknown').describe(
      'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
    ),
  ),
  'Limit?': type(ListLocationsLimitSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type ListLocationsInput = typeof ListLocationsInputSchema.infer

export const ScriptListSchema = type(ScriptSchema).array()

export type ScriptList = typeof ScriptListSchema.infer

export const ListScriptsOutputSchema = type({
  'Scripts?': type(ScriptListSchema).and(
    type('unknown').describe('A set of properties describing the requested script.'),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type ListScriptsOutput = typeof ListScriptsOutputSchema.infer

export const ListScriptsInputSchema = type({
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
    ),
  ),
  'NextToken?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
    ),
  ),
})

export type ListScriptsInput = typeof ListScriptsInputSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The collection of tags assigned to the resource. '),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to retrieve tags for. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutScalingPolicyOutputSchema = type({
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
    ),
  ),
})

export type PutScalingPolicyOutput = typeof PutScalingPolicyOutputSchema.infer

export const PutScalingPolicyInputSchema = type({
  Name: type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique. A fleet can have only one scaling policy with the same name.",
    ),
  ),
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to apply this policy to. You can use either the fleet ID or ARN value. The fleet cannot be in any of the following statuses: ERROR or DELETING.',
    ),
  ),
  'ScalingAdjustment?': type(IntegerSchema).and(
    type('unknown').describe('Amount of adjustment to make, based on the scaling adjustment type.'),
  ),
  'ScalingAdjustmentType?': type(ScalingAdjustmentTypeSchema).and(
    type('unknown').describe(
      '<p>The type of adjustment to make to a fleet\'s instance count:</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down; for example, a value of "-10" scales the fleet down by 10%.</p> </li> </ul>',
    ),
  ),
  'Threshold?': type(DoubleSchema).and(
    type('unknown').describe('Metric value used to trigger a scaling event.'),
  ),
  'ComparisonOperator?': type(ComparisonOperatorTypeSchema).and(
    type('unknown').describe(
      'Comparison operator to use when measuring the metric against the threshold value.',
    ),
  ),
  'EvaluationPeriods?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
    ),
  ),
  'PolicyType?': type(PolicyTypeSchema).and(
    type('unknown').describe(
      "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
    ),
  ),
  'TargetConfiguration?': type(TargetConfigurationSchema).and(
    type('unknown').describe('An object that contains settings for a target-based scaling policy.'),
  ),
})

export type PutScalingPolicyInput = typeof PutScalingPolicyInputSchema.infer

export const RegisterComputeOutputSchema = type({
  'Compute?': type(ComputeSchema).and(
    type('unknown').describe(
      'The details of the compute resource you registered to the specified fleet.',
    ),
  ),
})

export type RegisterComputeOutput = typeof RegisterComputeOutputSchema.infer

export const DnsNameInputSchema = type('string')
  .and(/^[0-9a-zA-Z_\-\.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DnsNameInput = typeof DnsNameInputSchema.infer

export const RegisterComputeInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to register the compute to. You can use either the fleet ID or ARN value.',
    ),
  ),
  ComputeName: type(ComputeNameSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with the compute resource registered to your fleet.',
    ),
  ),
  'CertificatePath?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'The path to the TLS certificate on your compute resource. The path and certificate are not validated by Amazon GameLift.',
    ),
  ),
  'DnsName?': type(DnsNameInputSchema).and(
    type('unknown').describe(
      'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
    ),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The name of the custom location you added to the fleet you are registering this compute resource to.',
    ),
  ),
})

export type RegisterComputeInput = typeof RegisterComputeInputSchema.infer

export const RegisterGameServerOutputSchema = type({
  'GameServer?': type(GameServerSchema).and(
    type('unknown').describe('Object that describes the newly registered game server.'),
  ),
})

export type RegisterGameServerOutput = typeof RegisterGameServerOutputSchema.infer

export const RegisterGameServerInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group where the game server is running.',
    ),
  ),
  GameServerId: type(GameServerIdSchema).and(
    type('unknown').describe(
      'A custom string that uniquely identifies the game server to register. Game server IDs are developer-defined and must be unique across all game server groups in your Amazon Web Services account.',
    ),
  ),
  InstanceId: type(GameServerInstanceIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
    ),
  ),
  'ConnectionInfo?': type(GameServerConnectionInfoSchema).and(
    type('unknown').describe(
      'Information that is needed to make inbound client connections to the game server. This might include the IP address and port, DNS name, and other information.',
    ),
  ),
  'GameServerData?': type(GameServerDataSchema).and(
    type('unknown').describe(
      'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
    ),
  ),
})

export type RegisterGameServerInput = typeof RegisterGameServerInputSchema.infer

export const RequestUploadCredentialsOutputSchema = type({
  'UploadCredentials?': type(AwsCredentialsSchema).and(
    type('unknown').describe(
      'Amazon Web Services credentials required when uploading a game build to the storage location. These credentials have a limited lifespan and are valid only for the build they were issued for.',
    ),
  ),
  'StorageLocation?': type(S3LocationSchema).and(
    type('unknown').describe(
      'Amazon S3 path and key, identifying where the game build files are stored.',
    ),
  ),
})

export type RequestUploadCredentialsOutput = typeof RequestUploadCredentialsOutputSchema.infer

export const RequestUploadCredentialsInputSchema = type({
  BuildId: type(BuildIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the build to get credentials for. You can use either the build ID or ARN value. ',
    ),
  ),
})

export type RequestUploadCredentialsInput = typeof RequestUploadCredentialsInputSchema.infer

export const ResolveAliasOutputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('The fleet identifier that the alias is pointing to.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource that this alias points to. ',
    ),
  ),
})

export type ResolveAliasOutput = typeof ResolveAliasOutputSchema.infer

export const ResolveAliasInputSchema = type({
  AliasId: type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'The unique identifier of the alias that you want to retrieve a fleet ID for. You can use either the alias ID or ARN value.',
    ),
  ),
})

export type ResolveAliasInput = typeof ResolveAliasInputSchema.infer

export const ResumeGameServerGroupOutputSchema = type({
  'GameServerGroup?': type(GameServerGroupSchema).and(
    type('unknown').describe(
      'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the resumed activity.',
    ),
  ),
})

export type ResumeGameServerGroupOutput = typeof ResumeGameServerGroupOutputSchema.infer

export const ResumeGameServerGroupInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group. Use either the name or ARN value.',
    ),
  ),
  ResumeActions: type(GameServerGroupActionsSchema).and(
    type('unknown').describe('The activity to resume for this game server group.'),
  ),
})

export type ResumeGameServerGroupInput = typeof ResumeGameServerGroupInputSchema.infer

export const SearchGameSessionsOutputSchema = type({
  'GameSessions?': type(GameSessionListSchema).and(
    type('unknown').describe(
      'A collection of objects containing game session properties for each session that matches the request.',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
    ),
  ),
})

export type SearchGameSessionsOutput = typeof SearchGameSessionsOutputSchema.infer

export const SearchGameSessionsInputSchema = type({
  'FleetId?': type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to search for active game sessions. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
    ),
  ),
  'AliasId?': type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the alias associated with the fleet to search for active game sessions. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      "A fleet location to search for game sessions. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
    ),
  ),
  'FilterExpression?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      '<p>String containing the search criteria for the session search. If no filter expression is included, the request returns results for all game sessions in the fleet that are in <code>ACTIVE</code> status.</p> <p>A filter expression can contain one or multiple conditions. Each condition consists of the following:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Comparator</b> -- Valid comparators are: <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. </p> </li> <li> <p> <b>Value</b> -- Value to be searched for. Values may be numbers, boolean values (true/false) or strings depending on the operand. String values are case sensitive and must be enclosed in single quotes. Special characters must be escaped. Boolean and string values can only be used with the comparators <code>=</code> and <code>&lt;&gt;</code>. For example, the following filter expression searches on <code>gameSessionName</code>: "<code>FilterExpression": "gameSessionName = \'Matt\\\\\'s Awesome Game 1\'"</code>. </p> </li> </ul> <p>To chain multiple conditions in a single expression, use the logical keywords <code>AND</code>, <code>OR</code>, and <code>NOT</code> and parentheses as needed. For example: <code>x AND y AND NOT z</code>, <code>NOT (x OR y)</code>.</p> <p>Session search evaluates conditions from left to right using the following precedence rules:</p> <ol> <li> <p> <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code> </p> </li> <li> <p>Parentheses</p> </li> <li> <p>NOT</p> </li> <li> <p>AND</p> </li> <li> <p>OR</p> </li> </ol> <p>For example, this filter expression retrieves game sessions hosting at least ten players that have an open player slot: <code>"maximumSessions&gt;=10 AND hasAvailablePlayerSessions=true"</code>. </p>',
    ),
  ),
  'SortExpression?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      '<p>Instructions on how to sort the search results. If no sort expression is included, the request returns results in random order. A sort expression consists of the following elements:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Order</b> -- Valid sort orders are <code>ASC</code> (ascending) and <code>DESC</code> (descending).</p> </li> </ul> <p>For example, this sort expression returns the oldest active sessions first: <code>"SortExpression": "creationTimeMillis ASC"</code>. Results with a null value for the sort operand are returned at the end of the list.</p>',
    ),
  ),
  'Limit?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. The maximum number of results returned is 20, even if this value is not set or is set higher than 20. ',
    ),
  ),
  'NextToken?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
    ),
  ),
})

export type SearchGameSessionsInput = typeof SearchGameSessionsInputSchema.infer

export const StartFleetActionsOutputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet to restart actions on.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
})

export type StartFleetActionsOutput = typeof StartFleetActionsOutputSchema.infer

export const StartFleetActionsInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to restart actions on. You can use either the fleet ID or ARN value.',
    ),
  ),
  Actions: type(FleetActionListSchema).and(
    type('unknown').describe('List of actions to restart on the fleet.'),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location to restart fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
    ),
  ),
})

export type StartFleetActionsInput = typeof StartFleetActionsInputSchema.infer

export const StartGameSessionPlacementOutputSchema = type({
  'GameSessionPlacement?': type(GameSessionPlacementSchema).and(
    type('unknown').describe(
      'Object that describes the newly created game session placement. This object includes all the information provided in the request, as well as start/end time stamps and placement status. ',
    ),
  ),
})

export type StartGameSessionPlacementOutput = typeof StartGameSessionPlacementOutputSchema.infer

export const DesiredPlayerSessionSchema = type({
  'PlayerId?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A unique identifier for a player to associate with the player session.',
    ),
  ),
  'PlayerData?': type(PlayerDataSchema).and(
    type('unknown').describe(
      'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
    ),
  ),
}).describe(
  'Player information for use when creating player sessions using a game session placement request.',
)

export type DesiredPlayerSession = typeof DesiredPlayerSessionSchema.infer

export const DesiredPlayerSessionListSchema = type(DesiredPlayerSessionSchema).array()

export type DesiredPlayerSessionList = typeof DesiredPlayerSessionListSchema.infer

export const StartGameSessionPlacementInputSchema = type({
  PlacementId: type(IdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier to assign to the new game session placement. This value is developer-defined. The value must be unique across all Regions and cannot be reused.',
    ),
  ),
  GameSessionQueueName: type(GameSessionQueueNameOrArnSchema).and(
    type('unknown').describe(
      'Name of the queue to use to place the new game session. You can use either the queue name or ARN value. ',
    ),
  ),
  'GameProperties?': type(GamePropertyListSchema).and(
    type('unknown').describe(
      'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
  MaximumPlayerSessionCount: type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum number of players that can be connected simultaneously to the game session.',
    ),
  ),
  'GameSessionName?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a game session. Session names do not need to be unique.',
    ),
  ),
  'PlayerLatencies?': type(PlayerLatencyListSchema).and(
    type('unknown').describe(
      'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions. This information is used to try to place the new game session where it can offer the best possible gameplay experience for the players. ',
    ),
  ),
  'DesiredPlayerSessions?': type(DesiredPlayerSessionListSchema).and(
    type('unknown').describe('Set of information on each player to create a player session for.'),
  ),
  'GameSessionData?': type(LargeGameSessionDataSchema).and(
    type('unknown').describe(
      'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
    ),
  ),
})

export type StartGameSessionPlacementInput = typeof StartGameSessionPlacementInputSchema.infer

export const StartMatchBackfillOutputSchema = type({
  'MatchmakingTicket?': type(MatchmakingTicketSchema).and(
    type('unknown').describe(
      'Ticket representing the backfill matchmaking request. This object includes the information in the request, ticket status, and match results as generated during the matchmaking process.',
    ),
  ),
})

export type StartMatchBackfillOutput = typeof StartMatchBackfillOutputSchema.infer

export const StartMatchBackfillInputSchema = type({
  'TicketId?': type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the match backfill ticket status and retrieve match results.',
    ),
  ),
  ConfigurationName: type(MatchmakingConfigurationNameSchema).and(
    type('unknown').describe(
      'Name of the matchmaker to use for this request. You can use either the configuration name or ARN value. The ARN of the matchmaker that was used with the original game session is listed in the <code>GameSession</code> object, <code>MatchmakerData</code> property.',
    ),
  ),
  'GameSessionArn?': type(ArnStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for the game session. Use the game session ID. When using FlexMatch as a standalone matchmaking solution, this parameter is not needed. ',
    ),
  ),
  Players: type(PlayerListSchema).and(
    type('unknown').describe(
      '<p>Match information on all players that are currently assigned to the game session. This information is used by the matchmaker to find new players and add them to the existing game.</p> <p>You can include up to 199 <code>Players</code> in a <code>StartMatchBackfill</code> request.</p> <ul> <li> <p>PlayerID, PlayerAttributes, Team -- This information is maintained in the <code>GameSession</code> object, <code>MatchmakerData</code> property, for all players who are currently assigned to the game session. The matchmaker data is in JSON syntax, formatted as a string. For more details, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data"> Match Data</a>. </p> <p>The backfill request must specify the team membership for every player. Do not specify team if you are not using backfill.</p> </li> <li> <p>LatencyInMs -- If the matchmaker uses player latency, include a latency value, in milliseconds, for the Region that the game session is currently in. Do not include latency values for any other Region.</p> </li> </ul>',
    ),
  ),
})

export type StartMatchBackfillInput = typeof StartMatchBackfillInputSchema.infer

export const StartMatchmakingOutputSchema = type({
  'MatchmakingTicket?': type(MatchmakingTicketSchema).and(
    type('unknown').describe(
      'Ticket representing the matchmaking request. This object include the information included in the request, ticket status, and match results as generated during the matchmaking process.',
    ),
  ),
})

export type StartMatchmakingOutput = typeof StartMatchmakingOutputSchema.infer

export const StartMatchmakingInputSchema = type({
  'TicketId?': type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe(
      'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the matchmaking ticket status and retrieve match results.',
    ),
  ),
  ConfigurationName: type(MatchmakingConfigurationNameSchema).and(
    type('unknown').describe(
      'Name of the matchmaking configuration to use for this request. Matchmaking configurations must exist in the same Region as this request. You can use either the configuration name or ARN value.',
    ),
  ),
  Players: type(PlayerListSchema).and(
    type('unknown').describe(
      '<p>Information on each player to be matched. This information must include a player ID, and may contain player attributes and latency data to be used in the matchmaking process. After a successful match, <code>Player</code> objects contain the name of the team the player is assigned to.</p> <p>You can include up to 10 <code>Players</code> in a <code>StartMatchmaking</code> request.</p>',
    ),
  ),
})

export type StartMatchmakingInput = typeof StartMatchmakingInputSchema.infer

export const StopFleetActionsOutputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet to stop actions on.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
})

export type StopFleetActionsOutput = typeof StopFleetActionsOutputSchema.infer

export const StopFleetActionsInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to stop actions on. You can use either the fleet ID or ARN value.',
    ),
  ),
  Actions: type(FleetActionListSchema).and(
    type('unknown').describe('List of actions to suspend on the fleet. '),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The fleet location to stop fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
    ),
  ),
})

export type StopFleetActionsInput = typeof StopFleetActionsInputSchema.infer

export const StopGameSessionPlacementOutputSchema = type({
  'GameSessionPlacement?': type(GameSessionPlacementSchema).and(
    type('unknown').describe(
      'Object that describes the canceled game session placement, with <code>CANCELLED</code> status and an end time stamp. ',
    ),
  ),
})

export type StopGameSessionPlacementOutput = typeof StopGameSessionPlacementOutputSchema.infer

export const StopGameSessionPlacementInputSchema = type({
  PlacementId: type(IdStringModelSchema).and(
    type('unknown').describe('A unique identifier for a game session placement to stop.'),
  ),
})

export type StopGameSessionPlacementInput = typeof StopGameSessionPlacementInputSchema.infer

export const StopMatchmakingOutputSchema = type({})

export type StopMatchmakingOutput = typeof StopMatchmakingOutputSchema.infer

export const StopMatchmakingInputSchema = type({
  TicketId: type(MatchmakingIdStringModelSchema).and(
    type('unknown').describe('A unique identifier for a matchmaking ticket.'),
  ),
})

export type StopMatchmakingInput = typeof StopMatchmakingInputSchema.infer

export const SuspendGameServerGroupOutputSchema = type({
  'GameServerGroup?': type(GameServerGroupSchema).and(
    type('unknown').describe(
      'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the suspended activity.',
    ),
  ),
})

export type SuspendGameServerGroupOutput = typeof SuspendGameServerGroupOutputSchema.infer

export const SuspendGameServerGroupInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group. Use either the name or ARN value.',
    ),
  ),
  SuspendActions: type(GameServerGroupActionsSchema).and(
    type('unknown').describe('The activity to suspend for this game server group.'),
  ),
})

export type SuspendGameServerGroupInput = typeof SuspendGameServerGroupInputSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to assign tags to. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of one or more tags to assign to the specified Amazon GameLift resource. Tags are developer-defined and structured as key-value pairs. The maximum tag limit may be lower than stated. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> for tagging limits.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to remove tags from. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'A list of one or more tag keys to remove from the specified Amazon GameLift resource. ',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAliasOutputSchema = type({
  'Alias?': type(AliasSchema).and(type('unknown').describe('The updated alias resource.')),
})

export type UpdateAliasOutput = typeof UpdateAliasOutputSchema.infer

export const UpdateAliasInputSchema = type({
  AliasId: type(AliasIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the alias that you want to update. You can use either the alias ID or ARN value.',
    ),
  ),
  'Name?': type(NonBlankAndLengthConstraintStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A human-readable description of the alias.'),
  ),
  'RoutingStrategy?': type(RoutingStrategySchema).and(
    type('unknown').describe(
      'The routing configuration, including routing type and fleet target, for the alias.',
    ),
  ),
})

export type UpdateAliasInput = typeof UpdateAliasInputSchema.infer

export const UpdateBuildOutputSchema = type({
  'Build?': type(BuildSchema).and(type('unknown').describe('The updated build resource.')),
})

export type UpdateBuildOutput = typeof UpdateBuildOutputSchema.infer

export const UpdateBuildInputSchema = type({
  BuildId: type(BuildIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the build to update. You can use either the build ID or ARN value. ',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label associated with a build. Build names don't need to be unique. ",
    ),
  ),
  'Version?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "Version information associated with a build or script. Version strings don't need to be unique.",
    ),
  ),
})

export type UpdateBuildInput = typeof UpdateBuildInputSchema.infer

export const UpdateFleetAttributesOutputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet that was updated.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
})

export type UpdateFleetAttributesOutput = typeof UpdateFleetAttributesOutputSchema.infer

export const UpdateFleetAttributesInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to update attribute metadata for. You can use either the fleet ID or ARN value.',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A human-readable description of a fleet.'),
  ),
  'NewGameSessionProtectionPolicy?': type(ProtectionPolicySchema).and(
    type('unknown').describe(
      '<p>The game session protection policy to apply to all new instances created in this fleet. Instances that already exist are not affected. You can set protection for individual instances using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a> .</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
    ),
  ),
  'ResourceCreationLimitPolicy?': type(ResourceCreationLimitPolicySchema).and(
    type('unknown').describe(
      'Policy settings that limit the number of game sessions an individual player can create over a span of time. ',
    ),
  ),
  'MetricGroups?': type(MetricGroupListSchema).and(
    type('unknown').describe(
      'The name of a metric group to add this fleet to. Use a metric group in Amazon CloudWatch to aggregate the metrics from multiple fleets. Provide an existing metric group name, or create a new metric group by providing a new name. A fleet can only be in one metric group at a time.',
    ),
  ),
  'AnywhereConfiguration?': type(AnywhereConfigurationSchema).and(
    type('unknown').describe('Amazon GameLift Anywhere configuration options.'),
  ),
})

export type UpdateFleetAttributesInput = typeof UpdateFleetAttributesInputSchema.infer

export const UpdateFleetCapacityOutputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet that was updated.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The remote location being updated, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>.',
    ),
  ),
})

export type UpdateFleetCapacityOutput = typeof UpdateFleetCapacityOutputSchema.infer

export const UpdateFleetCapacityInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to update capacity settings for. You can use either the fleet ID or ARN value.',
    ),
  ),
  'DesiredInstances?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The number of Amazon EC2 instances you want to maintain in the specified fleet location. This value must fall between the minimum and maximum size limits.',
    ),
  ),
  'MinSize?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The minimum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 0.',
    ),
  ),
  'MaxSize?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 1.',
    ),
  ),
  'Location?': type(LocationStringModelSchema).and(
    type('unknown').describe(
      'The name of a remote location to update fleet capacity settings for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
    ),
  ),
})

export type UpdateFleetCapacityInput = typeof UpdateFleetCapacityInputSchema.infer

export const UpdateFleetPortSettingsOutputSchema = type({
  'FleetId?': type(FleetIdSchema).and(
    type('unknown').describe('A unique identifier for the fleet that was updated.'),
  ),
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
    ),
  ),
})

export type UpdateFleetPortSettingsOutput = typeof UpdateFleetPortSettingsOutputSchema.infer

export const UpdateFleetPortSettingsInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to update port settings for. You can use either the fleet ID or ARN value.',
    ),
  ),
  'InboundPermissionAuthorizations?': type(IpPermissionsListSchema).and(
    type('unknown').describe('A collection of port settings to be added to the fleet resource.'),
  ),
  'InboundPermissionRevocations?': type(IpPermissionsListSchema).and(
    type('unknown').describe(
      'A collection of port settings to be removed from the fleet resource.',
    ),
  ),
})

export type UpdateFleetPortSettingsInput = typeof UpdateFleetPortSettingsInputSchema.infer

export const UpdateGameServerOutputSchema = type({
  'GameServer?': type(GameServerSchema).and(
    type('unknown').describe('Object that describes the newly updated game server.'),
  ),
})

export type UpdateGameServerOutput = typeof UpdateGameServerOutputSchema.infer

export const GameServerHealthCheckSchema = type("'HEALTHY'")

export type GameServerHealthCheck = typeof GameServerHealthCheckSchema.infer

export const UpdateGameServerInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group where the game server is running.',
    ),
  ),
  GameServerId: type(GameServerIdSchema).and(
    type('unknown').describe('A custom string that uniquely identifies the game server to update.'),
  ),
  'GameServerData?': type(GameServerDataSchema).and(
    type('unknown').describe(
      'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
    ),
  ),
  'UtilizationStatus?': type(GameServerUtilizationStatusSchema).and(
    type('unknown').describe(
      'Indicates whether the game server is available or is currently hosting gameplay.',
    ),
  ),
  'HealthCheck?': type(GameServerHealthCheckSchema).and(
    type('unknown').describe(
      "Indicates health status of the game server. A request that includes this parameter updates the game server's <i>LastHealthCheckTime</i> timestamp. ",
    ),
  ),
})

export type UpdateGameServerInput = typeof UpdateGameServerInputSchema.infer

export const UpdateGameServerGroupOutputSchema = type({
  'GameServerGroup?': type(GameServerGroupSchema).and(
    type('unknown').describe(
      'An object that describes the game server group resource with updated properties. ',
    ),
  ),
})

export type UpdateGameServerGroupOutput = typeof UpdateGameServerGroupOutputSchema.infer

export const UpdateGameServerGroupInputSchema = type({
  GameServerGroupName: type(GameServerGroupNameOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the game server group. Use either the name or ARN value.',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
    ),
  ),
  'InstanceDefinitions?': type(InstanceDefinitionsSchema).and(
    type('unknown').describe(
      'An updated list of Amazon EC2 instance types to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. This updated list replaces the entire current list of instance definitions for the game server group. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon EC2 User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
    ),
  ),
  'GameServerProtectionPolicy?': type(GameServerProtectionPolicySchema).and(
    type('unknown').describe(
      'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
    ),
  ),
  'BalancingStrategy?': type(BalancingStrategySchema).and(
    type('unknown').describe(
      '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
    ),
  ),
})

export type UpdateGameServerGroupInput = typeof UpdateGameServerGroupInputSchema.infer

export const UpdateGameSessionOutputSchema = type({
  'GameSession?': type(GameSessionSchema).and(
    type('unknown').describe('The updated game session properties.'),
  ),
})

export type UpdateGameSessionOutput = typeof UpdateGameSessionOutputSchema.infer

export const UpdateGameSessionInputSchema = type({
  GameSessionId: type(ArnStringModelSchema).and(
    type('unknown').describe('A unique identifier for the game session to update. '),
  ),
  'MaximumPlayerSessionCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum number of players that can be connected simultaneously to the game session.',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with a game session. Session names do not need to be unique.',
    ),
  ),
  'PlayerSessionCreationPolicy?': type(PlayerSessionCreationPolicySchema).and(
    type('unknown').describe(
      'A policy that determines whether the game session is accepting new players.',
    ),
  ),
  'ProtectionPolicy?': type(ProtectionPolicySchema).and(
    type('unknown').describe(
      '<p>Game session protection policy to apply to this game session only.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
    ),
  ),
})

export type UpdateGameSessionInput = typeof UpdateGameSessionInputSchema.infer

export const UpdateGameSessionQueueOutputSchema = type({
  'GameSessionQueue?': type(GameSessionQueueSchema).and(
    type('unknown').describe('An object that describes the newly updated game session queue.'),
  ),
})

export type UpdateGameSessionQueueOutput = typeof UpdateGameSessionQueueOutputSchema.infer

export const UpdateGameSessionQueueInputSchema = type({
  Name: type(GameSessionQueueNameOrArnSchema).and(
    type('unknown').describe(
      'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
    ),
  ),
  'TimeoutInSeconds?': type(WholeNumberSchema).and(
    type('unknown').describe(
      'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
    ),
  ),
  'PlayerLatencyPolicies?': type(PlayerLatencyPolicyListSchema).and(
    type('unknown').describe(
      'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. When updating policies, provide a complete collection of policies.',
    ),
  ),
  'Destinations?': type(GameSessionQueueDestinationListSchema).and(
    type('unknown').describe(
      'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference. When updating this list, provide a complete list of destinations.',
    ),
  ),
  'FilterConfiguration?': type(FilterConfigurationSchema).and(
    type('unknown').describe(
      'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. To remove an existing filter configuration, pass in an empty set.',
    ),
  ),
  'PriorityConfiguration?': type(PriorityConfigurationSchema).and(
    type('unknown').describe(
      'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. To remove an existing priority configuration, pass in an empty set.',
    ),
  ),
  'CustomEventData?': type(QueueCustomEventDataSchema).and(
    type('unknown').describe(
      'Information to be added to all events that are related to this game session queue.',
    ),
  ),
  'NotificationTarget?': type(QueueSnsArnStringModelSchema).and(
    type('unknown').describe(
      'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
    ),
  ),
})

export type UpdateGameSessionQueueInput = typeof UpdateGameSessionQueueInputSchema.infer

export const UpdateMatchmakingConfigurationOutputSchema = type({
  'Configuration?': type(MatchmakingConfigurationSchema).and(
    type('unknown').describe('The updated matchmaking configuration.'),
  ),
})

export type UpdateMatchmakingConfigurationOutput =
  typeof UpdateMatchmakingConfigurationOutputSchema.infer

export const UpdateMatchmakingConfigurationInputSchema = type({
  Name: type(MatchmakingConfigurationNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking configuration to update. You can use either the configuration name or ARN value. ',
    ),
  ),
  'Description?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe('A description for the matchmaking configuration.'),
  ),
  'GameSessionQueueArns?': type(QueueArnsListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter.',
    ),
  ),
  'RequestTimeoutSeconds?': type(MatchmakingRequestTimeoutIntegerSchema).and(
    type('unknown').describe(
      'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
    ),
  ),
  'AcceptanceTimeoutSeconds?': type(MatchmakingAcceptanceTimeoutIntegerSchema).and(
    type('unknown').describe(
      'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required.',
    ),
  ),
  'AcceptanceRequired?': type(BooleanModelSchema).and(
    type('unknown').describe(
      'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
    ),
  ),
  'RuleSetName?': type(MatchmakingRuleSetNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
    ),
  ),
  'NotificationTarget?': type(SnsArnStringModelSchema).and(
    type('unknown').describe(
      'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
    ),
  ),
  'AdditionalPlayerCount?': type(WholeNumberSchema).and(
    type('unknown').describe(
      "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
    ),
  ),
  'CustomEventData?': type(CustomEventDataSchema).and(
    type('unknown').describe(
      'Information to add to all events related to the matchmaking configuration. ',
    ),
  ),
  'GameProperties?': type(GamePropertyListSchema).and(
    type('unknown').describe(
      'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'GameSessionData?': type(GameSessionDataSchema).and(
    type('unknown').describe(
      'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the game session that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'BackfillMode?': type(BackfillModeSchema).and(
    type('unknown').describe(
      'The method that is used to backfill game sessions created with this matchmaking configuration. Specify MANUAL when your game manages backfill requests manually or does not use the match backfill feature. Specify AUTOMATIC to have GameLift create a match backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
    ),
  ),
  'FlexMatchMode?': type(FlexMatchModeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
    ),
  ),
})

export type UpdateMatchmakingConfigurationInput =
  typeof UpdateMatchmakingConfigurationInputSchema.infer

export const UpdateRuntimeConfigurationOutputSchema = type({
  'RuntimeConfiguration?': type(RuntimeConfigurationSchema).and(
    type('unknown').describe(
      'The runtime configuration currently in use by all instances in the fleet. If the update was successful, all property changes are shown. ',
    ),
  ),
})

export type UpdateRuntimeConfigurationOutput = typeof UpdateRuntimeConfigurationOutputSchema.infer

export const UpdateRuntimeConfigurationInputSchema = type({
  FleetId: type(FleetIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the fleet to update runtime configuration for. You can use either the fleet ID or ARN value.',
    ),
  ),
  RuntimeConfiguration: type(RuntimeConfigurationSchema).and(
    type('unknown').describe(
      'Instructions for launching server processes on each instance in the fleet. Server processes run either a custom game build executable or a Realtime Servers script. The runtime configuration lists the types of server processes to run on an instance, how to launch them, and the number of processes to run concurrently.',
    ),
  ),
})

export type UpdateRuntimeConfigurationInput = typeof UpdateRuntimeConfigurationInputSchema.infer

export const UpdateScriptOutputSchema = type({
  'Script?': type(ScriptSchema).and(
    type('unknown').describe(
      "The newly created script record with a unique script ID. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
    ),
  ),
})

export type UpdateScriptOutput = typeof UpdateScriptOutputSchema.infer

export const UpdateScriptInputSchema = type({
  ScriptId: type(ScriptIdOrArnSchema).and(
    type('unknown').describe(
      'A unique identifier for the Realtime script to update. You can use either the script ID or ARN value.',
    ),
  ),
  'Name?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "A descriptive label that is associated with a script. Script names don't need to be unique.",
    ),
  ),
  'Version?': type(NonZeroAndMaxStringSchema).and(
    type('unknown').describe(
      "Version information associated with a build or script. Version strings don't need to be unique.",
    ),
  ),
  'StorageLocation?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
    ),
  ),
  'ZipFile?': type(ZipBlobSchema).and(
    type('unknown').describe(
      '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
    ),
  ),
})

export type UpdateScriptInput = typeof UpdateScriptInputSchema.infer

export const ValidateMatchmakingRuleSetOutputSchema = type({
  'Valid?': type(BooleanModelSchema).and(
    type('unknown').describe('A response indicating whether the rule set is valid.'),
  ),
})

export type ValidateMatchmakingRuleSetOutput = typeof ValidateMatchmakingRuleSetOutputSchema.infer

export const ValidateMatchmakingRuleSetInputSchema = type({
  RuleSetBody: type(RuleSetBodySchema).and(
    type('unknown').describe(
      'A collection of matchmaking rules to validate, formatted as a JSON string.',
    ),
  ),
})

export type ValidateMatchmakingRuleSetInput = typeof ValidateMatchmakingRuleSetInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetGameLiftAcceptMatchHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.AcceptMatch'",
    })['~standard'],
  },
  json: { '~standard': AcceptMatchInputSchema['~standard'] },
  response: { '~standard': AcceptMatchOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftClaimGameServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ClaimGameServer'",
    })['~standard'],
  },
  json: { '~standard': ClaimGameServerInputSchema['~standard'] },
  response: { '~standard': ClaimGameServerOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateAlias'",
    })['~standard'],
  },
  json: { '~standard': CreateAliasInputSchema['~standard'] },
  response: { '~standard': CreateAliasOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateBuildHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateBuild'",
    })['~standard'],
  },
  json: { '~standard': CreateBuildInputSchema['~standard'] },
  response: { '~standard': CreateBuildOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateFleet'",
    })['~standard'],
  },
  json: { '~standard': CreateFleetInputSchema['~standard'] },
  response: { '~standard': CreateFleetOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateFleetLocationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateFleetLocations'",
    })['~standard'],
  },
  json: { '~standard': CreateFleetLocationsInputSchema['~standard'] },
  response: { '~standard': CreateFleetLocationsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateGameServerGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateGameServerGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateGameServerGroupInputSchema['~standard'] },
  response: { '~standard': CreateGameServerGroupOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateGameSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateGameSession'",
    })['~standard'],
  },
  json: { '~standard': CreateGameSessionInputSchema['~standard'] },
  response: { '~standard': CreateGameSessionOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateGameSessionQueueHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateGameSessionQueue'",
    })['~standard'],
  },
  json: { '~standard': CreateGameSessionQueueInputSchema['~standard'] },
  response: { '~standard': CreateGameSessionQueueOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateLocationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateLocation'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationInputSchema['~standard'] },
  response: { '~standard': CreateLocationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateMatchmakingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateMatchmakingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': CreateMatchmakingConfigurationInputSchema['~standard'] },
  response: { '~standard': CreateMatchmakingConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateMatchmakingRuleSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateMatchmakingRuleSet'",
    })['~standard'],
  },
  json: { '~standard': CreateMatchmakingRuleSetInputSchema['~standard'] },
  response: { '~standard': CreateMatchmakingRuleSetOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreatePlayerSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreatePlayerSession'",
    })['~standard'],
  },
  json: { '~standard': CreatePlayerSessionInputSchema['~standard'] },
  response: { '~standard': CreatePlayerSessionOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreatePlayerSessionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreatePlayerSessions'",
    })['~standard'],
  },
  json: { '~standard': CreatePlayerSessionsInputSchema['~standard'] },
  response: { '~standard': CreatePlayerSessionsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateScriptHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateScript'",
    })['~standard'],
  },
  json: { '~standard': CreateScriptInputSchema['~standard'] },
  response: { '~standard': CreateScriptOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateVpcPeeringAuthorizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateVpcPeeringAuthorization'",
    })['~standard'],
  },
  json: { '~standard': CreateVpcPeeringAuthorizationInputSchema['~standard'] },
  response: { '~standard': CreateVpcPeeringAuthorizationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftCreateVpcPeeringConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.CreateVpcPeeringConnection'",
    })['~standard'],
  },
  json: { '~standard': CreateVpcPeeringConnectionInputSchema['~standard'] },
  response: { '~standard': CreateVpcPeeringConnectionOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteAlias'",
    })['~standard'],
  },
  json: { '~standard': DeleteAliasInputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteBuildHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteBuild'",
    })['~standard'],
  },
  json: { '~standard': DeleteBuildInputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteFleet'",
    })['~standard'],
  },
  json: { '~standard': DeleteFleetInputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteFleetLocationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteFleetLocations'",
    })['~standard'],
  },
  json: { '~standard': DeleteFleetLocationsInputSchema['~standard'] },
  response: { '~standard': DeleteFleetLocationsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteGameServerGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteGameServerGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteGameServerGroupInputSchema['~standard'] },
  response: { '~standard': DeleteGameServerGroupOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteGameSessionQueueHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteGameSessionQueue'",
    })['~standard'],
  },
  json: { '~standard': DeleteGameSessionQueueInputSchema['~standard'] },
  response: { '~standard': DeleteGameSessionQueueOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteLocationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteLocation'",
    })['~standard'],
  },
  json: { '~standard': DeleteLocationInputSchema['~standard'] },
  response: { '~standard': DeleteLocationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteMatchmakingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteMatchmakingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteMatchmakingConfigurationInputSchema['~standard'] },
  response: { '~standard': DeleteMatchmakingConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteMatchmakingRuleSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteMatchmakingRuleSet'",
    })['~standard'],
  },
  json: { '~standard': DeleteMatchmakingRuleSetInputSchema['~standard'] },
  response: { '~standard': DeleteMatchmakingRuleSetOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteScalingPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteScalingPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteScalingPolicyInputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteScriptHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteScript'",
    })['~standard'],
  },
  json: { '~standard': DeleteScriptInputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteVpcPeeringAuthorizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteVpcPeeringAuthorization'",
    })['~standard'],
  },
  json: { '~standard': DeleteVpcPeeringAuthorizationInputSchema['~standard'] },
  response: { '~standard': DeleteVpcPeeringAuthorizationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeleteVpcPeeringConnectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeleteVpcPeeringConnection'",
    })['~standard'],
  },
  json: { '~standard': DeleteVpcPeeringConnectionInputSchema['~standard'] },
  response: { '~standard': DeleteVpcPeeringConnectionOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeregisterComputeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeregisterCompute'",
    })['~standard'],
  },
  json: { '~standard': DeregisterComputeInputSchema['~standard'] },
  response: { '~standard': DeregisterComputeOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDeregisterGameServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DeregisterGameServer'",
    })['~standard'],
  },
  json: { '~standard': DeregisterGameServerInputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeAlias'",
    })['~standard'],
  },
  json: { '~standard': DescribeAliasInputSchema['~standard'] },
  response: { '~standard': DescribeAliasOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeBuildHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeBuild'",
    })['~standard'],
  },
  json: { '~standard': DescribeBuildInputSchema['~standard'] },
  response: { '~standard': DescribeBuildOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeComputeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeCompute'",
    })['~standard'],
  },
  json: { '~standard': DescribeComputeInputSchema['~standard'] },
  response: { '~standard': DescribeComputeOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeEC2InstanceLimitsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeEC2InstanceLimits'",
    })['~standard'],
  },
  json: { '~standard': DescribeEC2InstanceLimitsInputSchema['~standard'] },
  response: { '~standard': DescribeEC2InstanceLimitsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetAttributesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetAttributes'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetAttributesInputSchema['~standard'] },
  response: { '~standard': DescribeFleetAttributesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetCapacityHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetCapacity'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetCapacityInputSchema['~standard'] },
  response: { '~standard': DescribeFleetCapacityOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetEventsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetEvents'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetEventsInputSchema['~standard'] },
  response: { '~standard': DescribeFleetEventsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetLocationAttributesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetLocationAttributes'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetLocationAttributesInputSchema['~standard'] },
  response: { '~standard': DescribeFleetLocationAttributesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetLocationCapacityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetLocationCapacity'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetLocationCapacityInputSchema['~standard'] },
  response: { '~standard': DescribeFleetLocationCapacityOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetLocationUtilizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetLocationUtilization'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetLocationUtilizationInputSchema['~standard'] },
  response: { '~standard': DescribeFleetLocationUtilizationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetPortSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetPortSettings'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetPortSettingsInputSchema['~standard'] },
  response: { '~standard': DescribeFleetPortSettingsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeFleetUtilizationHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeFleetUtilization'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetUtilizationInputSchema['~standard'] },
  response: { '~standard': DescribeFleetUtilizationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeGameServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeGameServer'",
    })['~standard'],
  },
  json: { '~standard': DescribeGameServerInputSchema['~standard'] },
  response: { '~standard': DescribeGameServerOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeGameServerGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeGameServerGroup'",
    })['~standard'],
  },
  json: { '~standard': DescribeGameServerGroupInputSchema['~standard'] },
  response: { '~standard': DescribeGameServerGroupOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeGameServerInstancesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeGameServerInstances'",
    })['~standard'],
  },
  json: { '~standard': DescribeGameServerInstancesInputSchema['~standard'] },
  response: { '~standard': DescribeGameServerInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeGameSessionDetailsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeGameSessionDetails'",
    })['~standard'],
  },
  json: { '~standard': DescribeGameSessionDetailsInputSchema['~standard'] },
  response: { '~standard': DescribeGameSessionDetailsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeGameSessionPlacementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeGameSessionPlacement'",
    })['~standard'],
  },
  json: { '~standard': DescribeGameSessionPlacementInputSchema['~standard'] },
  response: { '~standard': DescribeGameSessionPlacementOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeGameSessionQueuesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeGameSessionQueues'",
    })['~standard'],
  },
  json: { '~standard': DescribeGameSessionQueuesInputSchema['~standard'] },
  response: { '~standard': DescribeGameSessionQueuesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeGameSessionsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeGameSessions'",
    })['~standard'],
  },
  json: { '~standard': DescribeGameSessionsInputSchema['~standard'] },
  response: { '~standard': DescribeGameSessionsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeInstancesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeInstances'",
    })['~standard'],
  },
  json: { '~standard': DescribeInstancesInputSchema['~standard'] },
  response: { '~standard': DescribeInstancesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeMatchmakingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeMatchmaking'",
    })['~standard'],
  },
  json: { '~standard': DescribeMatchmakingInputSchema['~standard'] },
  response: { '~standard': DescribeMatchmakingOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeMatchmakingConfigurationsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeMatchmakingConfigurations'",
    })['~standard'],
  },
  json: { '~standard': DescribeMatchmakingConfigurationsInputSchema['~standard'] },
  response: { '~standard': DescribeMatchmakingConfigurationsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeMatchmakingRuleSetsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeMatchmakingRuleSets'",
    })['~standard'],
  },
  json: { '~standard': DescribeMatchmakingRuleSetsInputSchema['~standard'] },
  response: { '~standard': DescribeMatchmakingRuleSetsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribePlayerSessionsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribePlayerSessions'",
    })['~standard'],
  },
  json: { '~standard': DescribePlayerSessionsInputSchema['~standard'] },
  response: { '~standard': DescribePlayerSessionsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeRuntimeConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeRuntimeConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DescribeRuntimeConfigurationInputSchema['~standard'] },
  response: { '~standard': DescribeRuntimeConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeScalingPoliciesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeScalingPolicies'",
    })['~standard'],
  },
  json: { '~standard': DescribeScalingPoliciesInputSchema['~standard'] },
  response: { '~standard': DescribeScalingPoliciesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeScriptHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeScript'",
    })['~standard'],
  },
  json: { '~standard': DescribeScriptInputSchema['~standard'] },
  response: { '~standard': DescribeScriptOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeVpcPeeringAuthorizations'",
    })['~standard'],
  },
  json: { '~standard': DescribeVpcPeeringAuthorizationsInputSchema['~standard'] },
  response: { '~standard': DescribeVpcPeeringAuthorizationsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftDescribeVpcPeeringConnectionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.DescribeVpcPeeringConnections'",
    })['~standard'],
  },
  json: { '~standard': DescribeVpcPeeringConnectionsInputSchema['~standard'] },
  response: { '~standard': DescribeVpcPeeringConnectionsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftGetComputeAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.GetComputeAccess'",
    })['~standard'],
  },
  json: { '~standard': GetComputeAccessInputSchema['~standard'] },
  response: { '~standard': GetComputeAccessOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftGetComputeAuthTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.GetComputeAuthToken'",
    })['~standard'],
  },
  json: { '~standard': GetComputeAuthTokenInputSchema['~standard'] },
  response: { '~standard': GetComputeAuthTokenOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftGetGameSessionLogUrlHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.GetGameSessionLogUrl'",
    })['~standard'],
  },
  json: { '~standard': GetGameSessionLogUrlInputSchema['~standard'] },
  response: { '~standard': GetGameSessionLogUrlOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftGetInstanceAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.GetInstanceAccess'",
    })['~standard'],
  },
  json: { '~standard': GetInstanceAccessInputSchema['~standard'] },
  response: { '~standard': GetInstanceAccessOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListAliasesHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListAliases'",
    })['~standard'],
  },
  json: { '~standard': ListAliasesInputSchema['~standard'] },
  response: { '~standard': ListAliasesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListBuildsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListBuilds'",
    })['~standard'],
  },
  json: { '~standard': ListBuildsInputSchema['~standard'] },
  response: { '~standard': ListBuildsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListComputeHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListCompute'",
    })['~standard'],
  },
  json: { '~standard': ListComputeInputSchema['~standard'] },
  response: { '~standard': ListComputeOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListFleetsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListFleets'",
    })['~standard'],
  },
  json: { '~standard': ListFleetsInputSchema['~standard'] },
  response: { '~standard': ListFleetsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListGameServerGroupsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListGameServerGroups'",
    })['~standard'],
  },
  json: { '~standard': ListGameServerGroupsInputSchema['~standard'] },
  response: { '~standard': ListGameServerGroupsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListGameServersHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListGameServers'",
    })['~standard'],
  },
  json: { '~standard': ListGameServersInputSchema['~standard'] },
  response: { '~standard': ListGameServersOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListLocationsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListLocations'",
    })['~standard'],
  },
  json: { '~standard': ListLocationsInputSchema['~standard'] },
  response: { '~standard': ListLocationsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListScriptsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListScripts'",
    })['~standard'],
  },
  json: { '~standard': ListScriptsInputSchema['~standard'] },
  response: { '~standard': ListScriptsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetGameLiftPutScalingPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.PutScalingPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutScalingPolicyInputSchema['~standard'] },
  response: { '~standard': PutScalingPolicyOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftRegisterComputeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.RegisterCompute'",
    })['~standard'],
  },
  json: { '~standard': RegisterComputeInputSchema['~standard'] },
  response: { '~standard': RegisterComputeOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftRegisterGameServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.RegisterGameServer'",
    })['~standard'],
  },
  json: { '~standard': RegisterGameServerInputSchema['~standard'] },
  response: { '~standard': RegisterGameServerOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftRequestUploadCredentialsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.RequestUploadCredentials'",
    })['~standard'],
  },
  json: { '~standard': RequestUploadCredentialsInputSchema['~standard'] },
  response: { '~standard': RequestUploadCredentialsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftResolveAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ResolveAlias'",
    })['~standard'],
  },
  json: { '~standard': ResolveAliasInputSchema['~standard'] },
  response: { '~standard': ResolveAliasOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftResumeGameServerGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ResumeGameServerGroup'",
    })['~standard'],
  },
  json: { '~standard': ResumeGameServerGroupInputSchema['~standard'] },
  response: { '~standard': ResumeGameServerGroupOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftSearchGameSessionsHandler = defineHandler({
  query: { '~standard': type({ 'Limit?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.SearchGameSessions'",
    })['~standard'],
  },
  json: { '~standard': SearchGameSessionsInputSchema['~standard'] },
  response: { '~standard': SearchGameSessionsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftStartFleetActionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.StartFleetActions'",
    })['~standard'],
  },
  json: { '~standard': StartFleetActionsInputSchema['~standard'] },
  response: { '~standard': StartFleetActionsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftStartGameSessionPlacementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.StartGameSessionPlacement'",
    })['~standard'],
  },
  json: { '~standard': StartGameSessionPlacementInputSchema['~standard'] },
  response: { '~standard': StartGameSessionPlacementOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftStartMatchBackfillHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.StartMatchBackfill'",
    })['~standard'],
  },
  json: { '~standard': StartMatchBackfillInputSchema['~standard'] },
  response: { '~standard': StartMatchBackfillOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftStartMatchmakingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.StartMatchmaking'",
    })['~standard'],
  },
  json: { '~standard': StartMatchmakingInputSchema['~standard'] },
  response: { '~standard': StartMatchmakingOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftStopFleetActionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.StopFleetActions'",
    })['~standard'],
  },
  json: { '~standard': StopFleetActionsInputSchema['~standard'] },
  response: { '~standard': StopFleetActionsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftStopGameSessionPlacementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.StopGameSessionPlacement'",
    })['~standard'],
  },
  json: { '~standard': StopGameSessionPlacementInputSchema['~standard'] },
  response: { '~standard': StopGameSessionPlacementOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftStopMatchmakingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.StopMatchmaking'",
    })['~standard'],
  },
  json: { '~standard': StopMatchmakingInputSchema['~standard'] },
  response: { '~standard': StopMatchmakingOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftSuspendGameServerGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.SuspendGameServerGroup'",
    })['~standard'],
  },
  json: { '~standard': SuspendGameServerGroupInputSchema['~standard'] },
  response: { '~standard': SuspendGameServerGroupOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetGameLiftUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateAlias'",
    })['~standard'],
  },
  json: { '~standard': UpdateAliasInputSchema['~standard'] },
  response: { '~standard': UpdateAliasOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateBuildHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateBuild'",
    })['~standard'],
  },
  json: { '~standard': UpdateBuildInputSchema['~standard'] },
  response: { '~standard': UpdateBuildOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateFleetAttributesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateFleetAttributes'",
    })['~standard'],
  },
  json: { '~standard': UpdateFleetAttributesInputSchema['~standard'] },
  response: { '~standard': UpdateFleetAttributesOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateFleetCapacityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateFleetCapacity'",
    })['~standard'],
  },
  json: { '~standard': UpdateFleetCapacityInputSchema['~standard'] },
  response: { '~standard': UpdateFleetCapacityOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateFleetPortSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateFleetPortSettings'",
    })['~standard'],
  },
  json: { '~standard': UpdateFleetPortSettingsInputSchema['~standard'] },
  response: { '~standard': UpdateFleetPortSettingsOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateGameServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateGameServer'",
    })['~standard'],
  },
  json: { '~standard': UpdateGameServerInputSchema['~standard'] },
  response: { '~standard': UpdateGameServerOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateGameServerGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateGameServerGroup'",
    })['~standard'],
  },
  json: { '~standard': UpdateGameServerGroupInputSchema['~standard'] },
  response: { '~standard': UpdateGameServerGroupOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateGameSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateGameSession'",
    })['~standard'],
  },
  json: { '~standard': UpdateGameSessionInputSchema['~standard'] },
  response: { '~standard': UpdateGameSessionOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateGameSessionQueueHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateGameSessionQueue'",
    })['~standard'],
  },
  json: { '~standard': UpdateGameSessionQueueInputSchema['~standard'] },
  response: { '~standard': UpdateGameSessionQueueOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateMatchmakingConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateMatchmakingConfiguration'",
    })['~standard'],
  },
  json: { '~standard': UpdateMatchmakingConfigurationInputSchema['~standard'] },
  response: { '~standard': UpdateMatchmakingConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateRuntimeConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateRuntimeConfiguration'",
    })['~standard'],
  },
  json: { '~standard': UpdateRuntimeConfigurationInputSchema['~standard'] },
  response: { '~standard': UpdateRuntimeConfigurationOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftUpdateScriptHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.UpdateScript'",
    })['~standard'],
  },
  json: { '~standard': UpdateScriptInputSchema['~standard'] },
  response: { '~standard': UpdateScriptOutputSchema['~standard'] },
})

export const postXAmzTargetGameLiftValidateMatchmakingRuleSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'GameLift.ValidateMatchmakingRuleSet'",
    })['~standard'],
  },
  json: { '~standard': ValidateMatchmakingRuleSetInputSchema['~standard'] },
  response: { '~standard': ValidateMatchmakingRuleSetOutputSchema['~standard'] },
})
