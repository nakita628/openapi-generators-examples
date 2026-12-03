import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceptMatchOutputSchema = v.partial(v.object({}))

export type AcceptMatchOutput = v.InferOutput<typeof AcceptMatchOutputSchema>

export const MatchmakingIdStringModelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-\.]*/),
  v.maxCodePoints(128),
)

export type MatchmakingIdStringModel = v.InferOutput<typeof MatchmakingIdStringModelSchema>

export const NonZeroAndMaxStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NonZeroAndMaxString = v.InferOutput<typeof NonZeroAndMaxStringSchema>

export const StringListSchema = v.array(NonZeroAndMaxStringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const AcceptanceTypeSchema = v.picklist(['ACCEPT', 'REJECT'])

export type AcceptanceType = v.InferOutput<typeof AcceptanceTypeSchema>

export const AcceptMatchInputSchema = v.object({
  TicketId: v.intersect([
    MatchmakingIdStringModelSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a matchmaking ticket. The ticket must be in status <code>REQUIRES_ACCEPTANCE</code>; otherwise this request will fail.',
      ),
    ),
  ]),
  PlayerIds: v.intersect([
    StringListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a player delivering the response. This parameter can include one or multiple player IDs.',
      ),
    ),
  ]),
  AcceptanceType: v.intersect([
    AcceptanceTypeSchema,
    v.pipe(v.any(), v.description('Player response to the proposed match.')),
  ]),
})

export type AcceptMatchInput = v.InferOutput<typeof AcceptMatchInputSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const InternalServiceExceptionSchema = v.any()

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const UnsupportedRegionExceptionSchema = v.any()

export type UnsupportedRegionException = v.InferOutput<typeof UnsupportedRegionExceptionSchema>

export const GameServerGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-\.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type GameServerGroupName = v.InferOutput<typeof GameServerGroupNameSchema>

export const GameServerGroupArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.*:gameservergroup\/[a-zA-Z0-9-\.]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type GameServerGroupArn = v.InferOutput<typeof GameServerGroupArnSchema>

export const GameServerIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-\.]+/),
  v.minCodePoints(3),
  v.maxCodePoints(128),
)

export type GameServerId = v.InferOutput<typeof GameServerIdSchema>

export const GameServerInstanceIdSchema = v.pipe(
  v.string(),
  v.regex(/^i-[0-9a-zA-Z]{17}$/),
  v.codePoints(19),
)

export type GameServerInstanceId = v.InferOutput<typeof GameServerInstanceIdSchema>

export const GameServerConnectionInfoSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type GameServerConnectionInfo = v.InferOutput<typeof GameServerConnectionInfoSchema>

export const GameServerDataSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type GameServerData = v.InferOutput<typeof GameServerDataSchema>

export const GameServerClaimStatusSchema = v.literal('CLAIMED')

export type GameServerClaimStatus = v.InferOutput<typeof GameServerClaimStatusSchema>

export const GameServerUtilizationStatusSchema = v.picklist(['AVAILABLE', 'UTILIZED'])

export type GameServerUtilizationStatus = v.InferOutput<typeof GameServerUtilizationStatusSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const GameServerSchema = v.pipe(
  v.partial(
    v.object({
      GameServerGroupName: v.intersect([
        GameServerGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the game server group where the game server is running.',
          ),
        ),
      ]),
      GameServerGroupArn: v.intersect([
        GameServerGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN identifier for the game server group where the game server is located.',
          ),
        ),
      ]),
      GameServerId: v.intersect([
        GameServerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom string that uniquely identifies the game server. Game server IDs are developer-defined and are unique across all game server groups in an Amazon Web Services account.',
          ),
        ),
      ]),
      InstanceId: v.intersect([
        GameServerInstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
          ),
        ),
      ]),
      ConnectionInfo: v.intersect([
        GameServerConnectionInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port and IP address that must be used to establish a client connection to the game server.',
          ),
        ),
      ]),
      GameServerData: v.intersect([
        GameServerDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers.',
          ),
        ),
      ]),
      ClaimStatus: v.intersect([
        GameServerClaimStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates when an available game server has been reserved for gameplay but has not yet started hosting a game. Once it is claimed, the game server remains in <code>CLAIMED</code> status for a maximum of one minute. During this time, game clients connect to the game server to start the game and trigger the game server to update its utilization status. After one minute, the game server claim status reverts to null.',
          ),
        ),
      ]),
      UtilizationStatus: v.intersect([
        GameServerUtilizationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the game server is currently available for new games or is busy. Possible statuses include:</p> <ul> <li> <p> <code>AVAILABLE</code> - The game server is available to be claimed. A game server that has been claimed remains in this status until it reports game hosting activity. </p> </li> <li> <p> <code>UTILIZED</code> - The game server is currently hosting a game session with players. </p> </li> </ul>',
          ),
        ),
      ]),
      RegistrationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Timestamp that indicates when the game server registered. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      LastClaimTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Timestamp that indicates the last time the game server was claimed. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). This value is used to calculate when a claimed game server\'s status should revert to null.',
          ),
        ),
      ]),
      LastHealthCheckTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Timestamp that indicates the last time the game server was updated with health status. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). After game server registration, this property is only changed when a game server update specifies a health check value.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties describing a game server that is running on an instance in a game server group. </p> <p>A game server is created by a successful call to <code>RegisterGameServer</code> and deleted by calling <code>DeregisterGameServer</code>. A game server is claimed to host a game session by calling <code>ClaimGameServer</code>. </p>',
  ),
)

export type GameServer = v.InferOutput<typeof GameServerSchema>

export const ClaimGameServerOutputSchema = v.partial(
  v.object({
    GameServer: v.intersect([
      GameServerSchema,
      v.pipe(v.any(), v.description('Object that describes the newly claimed game server.')),
    ]),
  }),
)

export type ClaimGameServerOutput = v.InferOutput<typeof ClaimGameServerOutputSchema>

export const GameServerGroupNameOrArnSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-\.]+|^arn:.*:gameservergroup\/[a-zA-Z0-9-\.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type GameServerGroupNameOrArn = v.InferOutput<typeof GameServerGroupNameOrArnSchema>

export const ClaimGameServerInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group where the game server is running. If you are not specifying a game server to claim, this value identifies where you want Amazon GameLift FleetIQ to look for an available game server to claim. ',
      ),
    ),
  ]),
  GameServerId: v.optional(
    v.intersect([
      GameServerIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A custom string that uniquely identifies the game server to claim. If this parameter is left empty, Amazon GameLift FleetIQ searches for an available game server in the specified game server group.',
        ),
      ),
    ]),
  ),
  GameServerData: v.optional(
    v.intersect([
      GameServerDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        ),
      ),
    ]),
  ),
})

export type ClaimGameServerInput = v.InferOutput<typeof ClaimGameServerInputSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const OutOfCapacityExceptionSchema = v.any()

export type OutOfCapacityException = v.InferOutput<typeof OutOfCapacityExceptionSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const AliasIdSchema = v.pipe(v.string(), v.regex(/^alias-\S+/))

export type AliasId = v.InferOutput<typeof AliasIdSchema>

export const NonBlankAndLengthConstraintStringSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NonBlankAndLengthConstraintString = v.InferOutput<
  typeof NonBlankAndLengthConstraintStringSchema
>

export const AliasArnSchema = v.pipe(v.string(), v.regex(/^arn:.*:alias\/alias-\S+/))

export type AliasArn = v.InferOutput<typeof AliasArnSchema>

export const FreeTextSchema = v.string()

export type FreeText = v.InferOutput<typeof FreeTextSchema>

export const RoutingStrategyTypeSchema = v.picklist(['SIMPLE', 'TERMINAL'])

export type RoutingStrategyType = v.InferOutput<typeof RoutingStrategyTypeSchema>

export const FleetIdSchema = v.pipe(v.string(), v.regex(/^fleet-\S+/))

export type FleetId = v.InferOutput<typeof FleetIdSchema>

export const RoutingStrategySchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        RoutingStrategyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of routing strategy for the alias.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> - The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> - The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the message embedded.</p> </li> </ul>',
          ),
        ),
      ]),
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the fleet that the alias points to. This value is the fleet ID, not the fleet ARN.',
          ),
        ),
      ]),
      Message: v.intersect([
        FreeTextSchema,
        v.pipe(
          v.any(),
          v.description('The message text to be used with a terminal routing strategy.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The routing configuration for a fleet alias.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type RoutingStrategy = v.InferOutput<typeof RoutingStrategySchema>

export const AliasSchema = v.pipe(
  v.partial(
    v.object({
      AliasId: v.intersect([
        AliasIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the alias. Alias IDs are unique within a Region.'),
        ),
      ]),
      Name: v.intersect([
        NonBlankAndLengthConstraintStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
          ),
        ),
      ]),
      AliasArn: v.intersect([
        AliasArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift alias resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::alias/alias-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift alias ARN, the resource ID matches the alias ID value.',
          ),
        ),
      ]),
      Description: v.intersect([
        FreeTextSchema,
        v.pipe(v.any(), v.description('A human-readable description of an alias.')),
      ]),
      RoutingStrategy: v.intersect([
        RoutingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            'The routing configuration, including routing type and fleet target, for the alias. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that this data object was last modified. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Properties that describe an alias resource.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const CreateAliasOutputSchema = v.partial(
  v.object({
    Alias: v.intersect([
      AliasSchema,
      v.pipe(v.any(), v.description('The newly created alias resource.')),
    ]),
  }),
)

export type CreateAliasOutput = v.InferOutput<typeof CreateAliasOutputSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The key for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A label that you can assign to a Amazon GameLift resource. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href="http://aws.amazon.com/answers/account-management/aws-tagging-strategies/"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateAliasInputSchema = v.object({
  Name: v.intersect([
    NonBlankAndLengthConstraintStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(v.any(), v.description('A human-readable description of the alias.')),
    ]),
  ),
  RoutingStrategy: v.intersect([
    RoutingStrategySchema,
    v.pipe(
      v.any(),
      v.description(
        'The routing configuration, including routing type and fleet target, for the alias. ',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new alias resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateAliasInput = v.InferOutput<typeof CreateAliasInputSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const TaggingFailedExceptionSchema = v.any()

export type TaggingFailedException = v.InferOutput<typeof TaggingFailedExceptionSchema>

export const BuildIdSchema = v.pipe(v.string(), v.regex(/^build-\S+/))

export type BuildId = v.InferOutput<typeof BuildIdSchema>

export const BuildArnSchema = v.pipe(v.string(), v.regex(/^arn:.*:build\/build-\S+/))

export type BuildArn = v.InferOutput<typeof BuildArnSchema>

export const BuildStatusSchema = v.picklist(['INITIALIZED', 'READY', 'FAILED'])

export type BuildStatus = v.InferOutput<typeof BuildStatusSchema>

export const PositiveLongSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveLong = v.InferOutput<typeof PositiveLongSchema>

export const OperatingSystemSchema = v.picklist([
  'WINDOWS_2012',
  'AMAZON_LINUX',
  'AMAZON_LINUX_2',
  'WINDOWS_2016',
])

export type OperatingSystem = v.InferOutput<typeof OperatingSystemSchema>

export const ServerSdkVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+$/), v.maxCodePoints(128)),
  v.description('Data type used for server SDK version.'),
)

export type ServerSdkVersion = v.InferOutput<typeof ServerSdkVersionSchema>

export const BuildSchema = v.pipe(
  v.partial(
    v.object({
      BuildId: v.intersect([
        BuildIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the build.')),
      ]),
      BuildArn: v.intersect([
        BuildArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) assigned to a Amazon GameLift build resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::build/build-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift build ARN, the resource ID matches the <i>BuildId</i> value.',
          ),
        ),
      ]),
      Name: v.intersect([
        FreeTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label associated with a build. Build names don\'t need to be unique. It can be set using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateBuild.html">CreateBuild</a> or <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/UpdateBuild">UpdateBuild</a>.',
          ),
        ),
      ]),
      Version: v.intersect([
        FreeTextSchema,
        v.pipe(
          v.any(),
          v.description(
            "Version information associated with a build or script. Version strings don't need to be unique.",
          ),
        ),
      ]),
      Status: v.intersect([
        BuildStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Current status of the build.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
          ),
        ),
      ]),
      SizeOnDisk: v.intersect([
        PositiveLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'File size of the uploaded game build, expressed in bytes. When the build status is <code>INITIALIZED</code> or when using a custom Amazon S3 storage location, this value is 0.',
          ),
        ),
      ]),
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(
          v.any(),
          v.description(
            'Operating system that the game server binaries are built to run on. This value determines the type of fleet resources that you can use for this build.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      ServerSdkVersion: v.intersect([
        ServerSdkVersionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon GameLift Server SDK version used to develop your game server.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Properties describing a custom game build.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const NonEmptyStringSchema = v.pipe(v.string(), v.minCodePoints(1))

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const AwsCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      AccessKeyId: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('Temporary key allowing access to the Amazon GameLift S3 account.'),
        ),
      ]),
      SecretAccessKey: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('Temporary secret key allowing access to the Amazon GameLift S3 account.'),
        ),
      ]),
      SessionToken: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Token used to associate a specific build ID with the files uploaded using these credentials.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Temporary access credentials used for uploading game build files to Amazon GameLift. They are valid for a limited time. If they expire before you upload your game build, get a new set by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>.',
  ),
)

export type AwsCredentials = v.InferOutput<typeof AwsCredentialsSchema>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      Bucket: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>An Amazon S3 bucket identifier. Thename of the S3 bucket.</p> <note> <p>Amazon GameLift doesn't support uploading from Amazon S3 buckets with names that contain a dot (.).</p> </note>",
          ),
        ),
      ]),
      Key: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the zip file that contains the build files or script files. '),
        ),
      ]),
      RoleArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access the S3 bucket.',
          ),
        ),
      ]),
      ObjectVersion: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the file, if object versioning is turned on for the bucket. Amazon GameLift uses this information when retrieving files from an S3 bucket that you own. Use this parameter to specify a specific version of the file. If not set, the latest version of the file is retrieved. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The location in Amazon S3 where build or script files are stored for access by Amazon GameLift.',
  ),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const CreateBuildOutputSchema = v.partial(
  v.object({
    Build: v.intersect([
      BuildSchema,
      v.pipe(
        v.any(),
        v.description(
          'The newly created build resource, including a unique build IDs and status. ',
        ),
      ),
    ]),
    UploadCredentials: v.intersect([
      AwsCredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'This element is returned only when the operation is called without a storage location. It contains credentials to use when you are uploading a build file to an Amazon S3 bucket that is owned by Amazon GameLift. Credentials have a limited life span. To refresh these credentials, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>. ',
        ),
      ),
    ]),
    StorageLocation: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon S3 location for your game build file, including bucket name and key.',
        ),
      ),
    ]),
  }),
)

export type CreateBuildOutput = v.InferOutput<typeof CreateBuildOutputSchema>

export const CreateBuildInputSchema = v.partial(
  v.object({
    Name: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A descriptive label associated with a build. Build names don't need to be unique. You can change this value later. ",
        ),
      ),
    ]),
    Version: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Version information associated with a build or script. Version strings don't need to be unique. You can change this value later. ",
        ),
      ),
    ]),
    StorageLocation: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information indicating where your game build files are stored. Use this parameter only when creating a build with files stored in an Amazon S3 bucket that you own. The storage location must specify an Amazon S3 bucket name and key. The location must also specify a role ARN that you set up to allow Amazon GameLift to access your Amazon S3 bucket. The S3 bucket and your new build must be in the same Region.</p> <p>If a <code>StorageLocation</code> is specified, the size of your file can be found in your Amazon S3 bucket. Amazon GameLift will report a <code>SizeOnDisk</code> of 0. </p>',
        ),
      ),
    ]),
    OperatingSystem: v.intersect([
      OperatingSystemSchema,
      v.pipe(
        v.any(),
        v.description(
          "The operating system that you built the game server binaries to run on. This value determines the type of fleet resources that you can use for this build. If your game build contains multiple executables, they all must run on the same operating system. If an operating system isn't specified when creating a build, Amazon GameLift uses the default value (WINDOWS_2012). This value can't be changed later.",
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new build resource. Tags are developer defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
        ),
      ),
    ]),
    ServerSdkVersion: v.intersect([
      ServerSdkVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A server SDK version you used when integrating your game server build with Amazon GameLift. For more information see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-custom-intro.html">Integrate games with custom game servers</a>. By default Amazon GameLift sets this value to <code>4.0.2</code>.',
        ),
      ),
    ]),
  }),
)

export type CreateBuildInput = v.InferOutput<typeof CreateBuildInputSchema>

export const FleetArnSchema = v.pipe(v.string(), v.regex(/^arn:.*:fleet\/fleet-\S+/))

export type FleetArn = v.InferOutput<typeof FleetArnSchema>

export const FleetTypeSchema = v.picklist(['ON_DEMAND', 'SPOT'])

export type FleetType = v.InferOutput<typeof FleetTypeSchema>

export const EC2InstanceTypeSchema = v.picklist([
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
])

export type EC2InstanceType = v.InferOutput<typeof EC2InstanceTypeSchema>

export const FleetStatusSchema = v.picklist([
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
])

export type FleetStatus = v.InferOutput<typeof FleetStatusSchema>

export const ScriptIdSchema = v.pipe(v.string(), v.regex(/^script-\S+/))

export type ScriptId = v.InferOutput<typeof ScriptIdSchema>

export const ScriptArnSchema = v.pipe(v.string(), v.regex(/^arn:.*:script\/script-\S+/))

export type ScriptArn = v.InferOutput<typeof ScriptArnSchema>

export const LaunchPathStringModelSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9_:.+\/\\\- ]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type LaunchPathStringModel = v.InferOutput<typeof LaunchPathStringModelSchema>

export const LaunchParametersStringModelSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9_:.+\/\\\- =@;{},?'\[\]"]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type LaunchParametersStringModel = v.InferOutput<typeof LaunchParametersStringModelSchema>

export const ProtectionPolicySchema = v.picklist(['NoProtection', 'FullProtection'])

export type ProtectionPolicy = v.InferOutput<typeof ProtectionPolicySchema>

export const WholeNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type WholeNumber = v.InferOutput<typeof WholeNumberSchema>

export const ResourceCreationLimitPolicySchema = v.pipe(
  v.partial(
    v.object({
      NewGameSessionsPerCreator: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
          ),
        ),
      ]),
      PolicyPeriodInMinutes: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description('The time span used in evaluating the resource creation limit policy. '),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
  ),
)

export type ResourceCreationLimitPolicy = v.InferOutput<typeof ResourceCreationLimitPolicySchema>

export const MetricGroupSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type MetricGroup = v.InferOutput<typeof MetricGroupSchema>

export const MetricGroupListSchema = v.pipe(v.array(MetricGroupSchema), v.maxLength(1))

export type MetricGroupList = v.InferOutput<typeof MetricGroupListSchema>

export const FleetActionSchema = v.literal('AUTO_SCALING')

export type FleetAction = v.InferOutput<typeof FleetActionSchema>

export const FleetActionListSchema = v.pipe(v.array(FleetActionSchema), v.length(1))

export type FleetActionList = v.InferOutput<typeof FleetActionListSchema>

export const CertificateTypeSchema = v.picklist(['DISABLED', 'GENERATED'])

export type CertificateType = v.InferOutput<typeof CertificateTypeSchema>

export const CertificateConfigurationSchema = v.pipe(
  v.object({
    CertificateType: v.intersect([
      CertificateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether a TLS/SSL certificate is generated for a fleet. </p> <p>Valid values include: </p> <ul> <li> <p> <b>GENERATED</b> - Generate a TLS/SSL certificate for this fleet.</p> </li> <li> <p> <b>DISABLED</b> - (default) Do not generate a TLS/SSL certificate for this fleet. </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Determines whether a TLS/SSL certificate is generated for a fleet. This feature must be enabled when creating the fleet. All instances in a fleet share the same certificate. The certificate can be retrieved by calling the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-serversdk.html">Amazon GameLift Server SDK</a> operation <code>GetInstanceCertificate</code>. ',
  ),
)

export type CertificateConfiguration = v.InferOutput<typeof CertificateConfigurationSchema>

export const ComputeTypeSchema = v.picklist(['EC2', 'ANYWHERE'])

export type ComputeType = v.InferOutput<typeof ComputeTypeSchema>

export const NonNegativeLimitedLengthDoubleSchema = v.pipe(
  v.string(),
  v.regex(/^\d{1,5}(?:\.\d{1,5})?$/),
  v.minCodePoints(1),
  v.maxCodePoints(11),
)

export type NonNegativeLimitedLengthDouble = v.InferOutput<
  typeof NonNegativeLimitedLengthDoubleSchema
>

export const AnywhereConfigurationSchema = v.pipe(
  v.object({
    Cost: v.intersect([
      NonNegativeLimitedLengthDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The cost to run your fleet per hour. Amazon GameLift uses the provided cost of your fleet to balance usage in queues. For more information about queues, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-intro.html">Setting up queues</a> in the <i>Amazon GameLift Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description('Amazon GameLift Anywhere configuration options for your Anywhere fleets.'),
)

export type AnywhereConfiguration = v.InferOutput<typeof AnywhereConfigurationSchema>

export const FleetAttributesSchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the fleet.')),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift fleet ARN, the resource ID matches the <code>FleetId</code> value.',
          ),
        ),
      ]),
      FleetType: v.intersect([
        FleetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
          ),
        ),
      ]),
      InstanceType: v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon EC2 instance type that determines the computing resources of each instance in the fleet. Instance type defines the CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
          ),
        ),
      ]),
      Description: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(v.any(), v.description('A human-readable description of the fleet.')),
      ]),
      Name: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      TerminationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      Status: v.intersect([
        FleetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Current status of the fleet. Possible fleet statuses include the following:</p> <ul> <li> <p> <b>NEW</b> -- A new fleet has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet no longer exists.</p> </li> </ul>',
          ),
        ),
      ]),
      BuildId: v.intersect([
        BuildIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the build resource that is deployed on instances in this fleet.',
          ),
        ),
      ]),
      BuildArn: v.intersect([
        BuildArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the Amazon GameLift build resource that is deployed on instances in this fleet. In a GameLift build ARN, the resource ID matches the <code>BuildId</code> value.',
          ),
        ),
      ]),
      ScriptId: v.intersect([
        ScriptIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the Realtime script resource that is deployed on instances in this fleet.',
          ),
        ),
      ]),
      ScriptArn: v.intersect([
        ScriptArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift script resource that is deployed on instances in this fleet. In a GameLift script ARN, the resource ID matches the <code>ScriptId</code> value.',
          ),
        ),
      ]),
      ServerLaunchPath: v.intersect([
        LaunchPathStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>This parameter is no longer used.</b> Server launch paths are now defined using the fleet\'s <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/RuntimeConfiguration.html">RuntimeConfiguration</a> . Requests that use this parameter instead continue to be valid.',
          ),
        ),
      ]),
      ServerLaunchParameters: v.intersect([
        LaunchParametersStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            " <b>This parameter is no longer used.</b> Server launch parameters are now defined using the fleet's runtime configuration . Requests that use this parameter instead continue to be valid.",
          ),
        ),
      ]),
      LogPaths: v.intersect([
        StringListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <b>This parameter is no longer used.</b> Game session log paths are now defined using the Amazon GameLift server API <code>ProcessReady()</code> <code>logParameters</code>. See more information in the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api-ref.html#gamelift-sdk-server-api-ref-dataypes-process">Server API Reference</a>. ',
          ),
        ),
      ]),
      NewGameSessionProtectionPolicy: v.intersect([
        ProtectionPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of game session protection to set on all new instances that are started in the fleet.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
          ),
        ),
      ]),
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(
          v.any(),
          v.description(
            "The operating system of the fleet's computing resources. A fleet's operating system is determined by the OS of the build or script that is deployed on this fleet.",
          ),
        ),
      ]),
      ResourceCreationLimitPolicy: ResourceCreationLimitPolicySchema,
      MetricGroups: v.intersect([
        MetricGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of a metric group that metrics for this fleet are added to. In Amazon CloudWatch, you can view aggregated metrics for fleets that are in a metric group. A fleet can be included in only one metric group at a time.',
          ),
        ),
      ]),
      StoppedActions: v.intersect([
        FleetActionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of fleet activity that has been suspended using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html">StopFleetActions</a> . This includes fleet auto-scaling.',
          ),
        ),
      ]),
      InstanceRoleArn: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>.',
          ),
        ),
      ]),
      CertificateConfiguration: CertificateConfigurationSchema,
      ComputeType: v.intersect([
        ComputeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift.',
          ),
        ),
      ]),
      AnywhereConfiguration: AnywhereConfigurationSchema,
    }),
  ),
  v.description(
    '<p>Describes a Amazon GameLift fleet of game hosting resources.</p> <p> <b>Related actions</b> </p>',
  ),
)

export type FleetAttributes = v.InferOutput<typeof FleetAttributesSchema>

export const LocationStringModelSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type LocationStringModel = v.InferOutput<typeof LocationStringModelSchema>

export const LocationStateSchema = v.pipe(
  v.partial(
    v.object({
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fleet location, expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ',
          ),
        ),
      ]),
      Status: v.intersect([
        FleetStatusSchema,
        v.pipe(v.any(), v.description('The life-cycle status of a fleet location. ')),
      ]),
    }),
  ),
  v.description(
    "<p>A fleet location and its life-cycle state. A location state object might be used to describe a fleet's remote location or home Region. Life-cycle state tracks the progress of launching the first instance in a new location and preparing it for game hosting, and then removing all instances and deleting the location from the fleet.</p> <ul> <li> <p> <b>NEW</b> -- A new fleet location has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet location, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet location.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet location request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet location no longer exists.</p> </li> <li> <p> <b>NOT_FOUND</b> -- The fleet location was not found. This could be because the custom location was removed or not created. </p> </li> </ul>",
  ),
)

export type LocationState = v.InferOutput<typeof LocationStateSchema>

export const LocationStateListSchema = v.array(LocationStateSchema)

export type LocationStateList = v.InferOutput<typeof LocationStateListSchema>

export const CreateFleetOutputSchema = v.partial(
  v.object({
    FleetAttributes: v.intersect([
      FleetAttributesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The properties for the new fleet, including the current status. All fleets are placed in <code>NEW</code> status on creation. ',
        ),
      ),
    ]),
    LocationStates: v.intersect([
      LocationStateListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The fleet's locations and life-cycle status of each location. For new fleets, the status of all locations is set to <code>NEW</code>. During fleet creation, Amazon GameLift updates each location status as instances are deployed there and prepared for game hosting. This list includes an entry for the fleet's home Region. For fleets with no remote locations, only one entry, representing the home Region, is returned.",
        ),
      ),
    ]),
  }),
)

export type CreateFleetOutput = v.InferOutput<typeof CreateFleetOutputSchema>

export const BuildIdOrArnSchema = v.pipe(v.string(), v.regex(/^build-\S+|^arn:.*:build\/build-\S+/))

export type BuildIdOrArn = v.InferOutput<typeof BuildIdOrArnSchema>

export const ScriptIdOrArnSchema = v.pipe(
  v.string(),
  v.regex(/^script-\S+|^arn:.*:script\/script-\S+/),
)

export type ScriptIdOrArn = v.InferOutput<typeof ScriptIdOrArnSchema>

export const PortNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60000))

export type PortNumber = v.InferOutput<typeof PortNumberSchema>

export const NonBlankStringSchema = v.pipe(v.string(), v.regex(/[^\s]+/))

export type NonBlankString = v.InferOutput<typeof NonBlankStringSchema>

export const IpProtocolSchema = v.picklist(['TCP', 'UDP'])

export type IpProtocol = v.InferOutput<typeof IpProtocolSchema>

export const IpPermissionSchema = v.pipe(
  v.object({
    FromPort: v.intersect([
      PortNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A starting value for a range of allowed port numbers.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
        ),
      ),
    ]),
    ToPort: v.intersect([
      PortNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An ending value for a range of allowed port numbers. Port numbers are end-inclusive. This value must be equal to or greater than <code>FromPort</code>.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
        ),
      ),
    ]),
    IpRange: v.intersect([
      NonBlankStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A range of allowed IP addresses. This value must be expressed in CIDR notation. Example: "<code>000.000.000.000/[subnet mask]</code>" or optionally the shortened version "<code>0.0.0.0/[subnet mask]</code>".',
        ),
      ),
    ]),
    Protocol: v.intersect([
      IpProtocolSchema,
      v.pipe(v.any(), v.description('The network communication protocol used by the fleet.')),
    ]),
  }),
  v.description(
    "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an instance in a fleet. New game sessions are assigned an IP address/port number combination, which must fall into the fleet's allowed ranges. Fleets with custom game builds must have permissions explicitly set. For Realtime Servers fleets, Amazon GameLift automatically opens two port ranges, one for TCP messaging and one for UDP.",
  ),
)

export type IpPermission = v.InferOutput<typeof IpPermissionSchema>

export const IpPermissionsListSchema = v.pipe(v.array(IpPermissionSchema), v.maxLength(50))

export type IpPermissionsList = v.InferOutput<typeof IpPermissionsListSchema>

export const PositiveIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveInteger = v.InferOutput<typeof PositiveIntegerSchema>

export const ServerProcessSchema = v.pipe(
  v.object({
    LaunchPath: v.intersect([
      LaunchPathStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The location of a game build executable or the Realtime script file that contains the <code>Init()</code> function. Game builds and Realtime scripts are installed on instances at the root: </p> <ul> <li> <p>Windows (custom game builds only): <code>C:\\game</code>. Example: "<code>C:\\game\\MyGame\\server.exe</code>" </p> </li> <li> <p>Linux: <code>/local/game</code>. Examples: "<code>/local/game/MyGame/server.exe</code>" or "<code>/local/game/MyRealtimeScript.js</code>"</p> </li> </ul>',
        ),
      ),
    ]),
    Parameters: v.optional(
      v.intersect([
        LaunchParametersStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional list of parameters to pass to the server executable or Realtime script on launch.',
          ),
        ),
      ]),
    ),
    ConcurrentExecutions: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of server processes using this configuration that run concurrently on each instance.',
        ),
      ),
    ]),
  }),
  v.description(
    "A set of instructions for launching server processes on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Server process configurations are part of a fleet's runtime configuration.",
  ),
)

export type ServerProcess = v.InferOutput<typeof ServerProcessSchema>

export const ServerProcessListSchema = v.pipe(
  v.array(ServerProcessSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type ServerProcessList = v.InferOutput<typeof ServerProcessListSchema>

export const MaxConcurrentGameSessionActivationsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(2147483647),
)

export type MaxConcurrentGameSessionActivations = v.InferOutput<
  typeof MaxConcurrentGameSessionActivationsSchema
>

export const GameSessionActivationTimeoutSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(600),
)

export type GameSessionActivationTimeoutSeconds = v.InferOutput<
  typeof GameSessionActivationTimeoutSecondsSchema
>

export const RuntimeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ServerProcesses: v.intersect([
        ServerProcessListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of server process configurations that identify what server processes to run on each instance in a fleet.',
          ),
        ),
      ]),
      MaxConcurrentGameSessionActivations: v.intersect([
        MaxConcurrentGameSessionActivationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of game sessions in status <code>ACTIVATING</code> to allow on an instance. This setting limits the instance resources that can be used for new game activations at any one time.',
          ),
        ),
      ]),
      GameSessionActivationTimeoutSeconds: v.intersect([
        GameSessionActivationTimeoutSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum amount of time (in seconds) allowed to launch a new game session and have it report ready to host players. During this time, the game session is in status <code>ACTIVATING</code>. If the game session does not become active before the timeout, it is ended and the game session status is changed to <code>TERMINATED</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A collection of server process configurations that describe the set of processes to run on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Amazon GameLift launches the configured processes, manages their life cycle, and replaces them as needed. Each instance checks regularly for an updated runtime configuration. </p> <p>A Amazon GameLift instance is limited to 50 processes running concurrently. To calculate the total number of processes in a runtime configuration, add the values of the <code>ConcurrentExecutions</code> parameter for each server process. Learn more about <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-multiprocess.html"> Running Multiple Processes on a Fleet</a>.</p>',
  ),
)

export type RuntimeConfiguration = v.InferOutput<typeof RuntimeConfigurationSchema>

export const LocationConfigurationSchema = v.pipe(
  v.object({
    Location: v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description('An Amazon Web Services Region code, such as <code>us-west-2</code>. '),
      ),
    ]),
  }),
  v.description(
    'A remote location where a multi-location fleet can deploy game servers for game hosting. ',
  ),
)

export type LocationConfiguration = v.InferOutput<typeof LocationConfigurationSchema>

export const LocationConfigurationListSchema = v.pipe(
  v.array(LocationConfigurationSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type LocationConfigurationList = v.InferOutput<typeof LocationConfigurationListSchema>

export const CreateFleetInputSchema = v.object({
  Name: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(v.any(), v.description('A description for the fleet.')),
    ]),
  ),
  BuildId: v.optional(
    v.intersect([
      BuildIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for a custom game server build to be deployed on fleet instances. You can use either the build ID or ARN. The build must be uploaded to Amazon GameLift and in <code>READY</code> status. This fleet property cannot be changed later.',
        ),
      ),
    ]),
  ),
  ScriptId: v.optional(
    v.intersect([
      ScriptIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for a Realtime configuration script to be deployed on fleet instances. You can use either the script ID or ARN. Scripts must be uploaded to Amazon GameLift prior to creating the fleet. This fleet property cannot be changed later.',
        ),
      ),
    ]),
  ),
  ServerLaunchPath: v.optional(
    v.intersect([
      LaunchPathStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <b>This parameter is no longer used.</b> Specify a server launch path using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
        ),
      ),
    ]),
  ),
  ServerLaunchParameters: v.optional(
    v.intersect([
      LaunchParametersStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <b>This parameter is no longer used.</b> Specify server launch parameters using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
        ),
      ),
    ]),
  ),
  LogPaths: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <b>This parameter is no longer used.</b> To specify where Amazon GameLift should store log files once a server process shuts down, use the Amazon GameLift server API <code>ProcessReady()</code> and specify one or more directory paths in <code>logParameters</code>. For more information, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-initialize">Initialize the server process</a> in the <i>Amazon GameLift Developer Guide</i>. ',
        ),
      ),
    ]),
  ),
  EC2InstanceType: v.optional(
    v.intersect([
      EC2InstanceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon GameLift-supported Amazon EC2 instance type to use for all fleet instances. Instance type determines the computing resources that will be used to host your game servers, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions of Amazon EC2 instance types.',
        ),
      ),
    ]),
  ),
  EC2InboundPermissions: v.optional(
    v.intersect([
      IpPermissionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The allowed IP address ranges and port settings that allow inbound traffic to access game sessions on this fleet. If the fleet is hosting a custom game build, this property must be set before players can connect to game sessions. For Realtime Servers fleets, Amazon GameLift automatically sets TCP and UDP ranges. ',
        ),
      ),
    ]),
  ),
  NewGameSessionProtectionPolicy: v.optional(
    v.intersect([
      ProtectionPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The status of termination protection for active game sessions on the fleet. By default, this property is set to <code>NoProtection</code>. You can also set game session protection for an individual game session by calling <a href="gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a>.</p> <ul> <li> <p> <b>NoProtection</b> - Game sessions can be terminated during active gameplay as a result of a scale-down event. </p> </li> <li> <p> <b>FullProtection</b> - Game sessions in <code>ACTIVE</code> status cannot be terminated during a scale-down event.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  RuntimeConfiguration: v.optional(
    v.intersect([
      RuntimeConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Instructions for how to launch and maintain server processes on instances in the fleet. The runtime configuration defines one or more server process configurations, each identifying a build executable or Realtime script file and the number of processes of that type to run concurrently. </p> <note> <p>The <code>RuntimeConfiguration</code> parameter is required unless the fleet is being configured using the older parameters <code>ServerLaunchPath</code> and <code>ServerLaunchParameters</code>, which are still supported for backward compatibility.</p> </note>',
        ),
      ),
    ]),
  ),
  ResourceCreationLimitPolicy: v.optional(
    v.intersect([
      ResourceCreationLimitPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'A policy that limits the number of game sessions that an individual player can create on instances in this fleet within a specified span of time.',
        ),
      ),
    ]),
  ),
  MetricGroups: v.optional(
    v.intersect([
      MetricGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an Amazon Web Services CloudWatch metric group to add this fleet to. A metric group is used to aggregate the metrics for multiple fleets. You can specify an existing metric group name or set a new name to create a new metric group. A fleet can be included in only one metric group at a time. ',
        ),
      ),
    ]),
  ),
  PeerVpcAwsAccountId: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Used when peering your Amazon GameLift fleet with a VPC, the unique identifier for the Amazon Web Services account that owns the VPC. You can find your account ID in the Amazon Web Services Management Console under account settings. ',
        ),
      ),
    ]),
  ),
  PeerVpcId: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
        ),
      ),
    ]),
  ),
  FleetType: v.optional(
    v.intersect([
      FleetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
        ),
      ),
    ]),
  ),
  InstanceRoleArn: v.optional(
    v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>. This property cannot be changed after the fleet is created.',
        ),
      ),
    ]),
  ),
  CertificateConfiguration: v.optional(
    v.intersect([
      CertificateConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Prompts Amazon GameLift to generate a TLS/SSL certificate for the fleet. Amazon GameLift uses the certificates to encrypt traffic between game clients and the game servers running on Amazon GameLift. By default, the <code>CertificateConfiguration</code> is <code>DISABLED</code>. You can\'t change this property after you create the fleet. </p> <p>Certificate Manager (ACM) certificates expire after 13 months. Certificate expiration can cause fleets to fail, preventing players from connecting to instances in the fleet. We recommend you replace fleets before 13 months, consider using fleet aliases for a smooth transition.</p> <note> <p>ACM isn\'t available in all Amazon Web Services regions. A fleet creation request with certificate generation enabled in an unsupported Region, fails with a 4xx error. For more information about the supported Regions, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html">Supported Regions</a> in the <i>Certificate Manager User Guide</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  Locations: v.optional(
    v.intersect([
      LocationConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A set of remote locations to deploy additional instances to and manage as part of the fleet. This parameter can only be used when creating fleets in Amazon Web Services Regions that support multiple locations. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. To create a fleet with instances in the home Region only, don't use this parameter. </p> <p>To use this parameter, Amazon GameLift requires you to use your home location in the request.</p>",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new fleet resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        ),
      ),
    ]),
  ),
  ComputeType: v.optional(
    v.intersect([
      ComputeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift. By default, this property is set to <code>EC2</code>.',
        ),
      ),
    ]),
  ),
  AnywhereConfiguration: v.optional(
    v.intersect([
      AnywhereConfigurationSchema,
      v.pipe(v.any(), v.description('Amazon GameLift Anywhere configuration options.')),
    ]),
  ),
})

export type CreateFleetInput = v.InferOutput<typeof CreateFleetInputSchema>

export const FleetIdOrArnSchema = v.pipe(v.string(), v.regex(/^fleet-\S+|^arn:.*:fleet\/fleet-\S+/))

export type FleetIdOrArn = v.InferOutput<typeof FleetIdOrArnSchema>

export const CreateFleetLocationsOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier for the fleet that was updated with new locations.'),
      ),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
        ),
      ),
    ]),
    LocationStates: v.intersect([
      LocationStateListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The remote locations that are being added to the fleet, and the life-cycle status of each location. For new locations, the status is set to <code>NEW</code>. During location creation, Amazon GameLift updates each location's status as instances are deployed there and prepared for game hosting. This list does not include the fleet home Region or any remote locations that were already added to the fleet.",
        ),
      ),
    ]),
  }),
)

export type CreateFleetLocationsOutput = v.InferOutput<typeof CreateFleetLocationsOutputSchema>

export const CreateFleetLocationsInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to add locations to. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Locations: v.intersect([
    LocationConfigurationListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of locations to deploy additional instances to and manage as part of the fleet. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
      ),
    ),
  ]),
})

export type CreateFleetLocationsInput = v.InferOutput<typeof CreateFleetLocationsInputSchema>

export const InvalidFleetStatusExceptionSchema = v.any()

export type InvalidFleetStatusException = v.InferOutput<typeof InvalidFleetStatusExceptionSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.*:role\/[\w+=,.@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const GameServerGroupInstanceTypeSchema = v.picklist([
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
])

export type GameServerGroupInstanceType = v.InferOutput<typeof GameServerGroupInstanceTypeSchema>

export const WeightedCapacitySchema = v.pipe(
  v.string(),
  v.regex(/^[\u0031-\u0039][\u0030-\u0039]{0,2}$/),
  v.minCodePoints(1),
  v.maxCodePoints(3),
)

export type WeightedCapacity = v.InferOutput<typeof WeightedCapacitySchema>

export const InstanceDefinitionSchema = v.pipe(
  v.object({
    InstanceType: v.intersect([
      GameServerGroupInstanceTypeSchema,
      v.pipe(v.any(), v.description('An Amazon EC2 instance type designation.')),
    ]),
    WeightedCapacity: v.optional(
      v.intersect([
        WeightedCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Instance weighting that indicates how much this instance type contributes to the total capacity of a game server group. Instance weights are used by Amazon GameLift FleetIQ to calculate the instance type\'s cost per unit hour and better identify the most cost-effective options. For detailed information on weighting instance capacity, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html">Instance Weighting</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. Default value is "1".',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An allowed instance type for a game server group. All game server groups must have at least two instance types defined for it. Amazon GameLift FleetIQ periodically evaluates each defined instance type for viability. It then updates the Auto Scaling group with the list of viable instance types.</p>',
  ),
)

export type InstanceDefinition = v.InferOutput<typeof InstanceDefinitionSchema>

export const InstanceDefinitionsSchema = v.pipe(
  v.array(InstanceDefinitionSchema),
  v.minLength(2),
  v.maxLength(20),
)

export type InstanceDefinitions = v.InferOutput<typeof InstanceDefinitionsSchema>

export const BalancingStrategySchema = v.picklist(['SPOT_ONLY', 'SPOT_PREFERRED', 'ON_DEMAND_ONLY'])

export type BalancingStrategy = v.InferOutput<typeof BalancingStrategySchema>

export const GameServerProtectionPolicySchema = v.picklist(['NO_PROTECTION', 'FULL_PROTECTION'])

export type GameServerProtectionPolicy = v.InferOutput<typeof GameServerProtectionPolicySchema>

export const AutoScalingGroupArnSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type AutoScalingGroupArn = v.InferOutput<typeof AutoScalingGroupArnSchema>

export const GameServerGroupStatusSchema = v.picklist([
  'NEW',
  'ACTIVATING',
  'ACTIVE',
  'DELETE_SCHEDULED',
  'DELETING',
  'DELETED',
  'ERROR',
])

export type GameServerGroupStatus = v.InferOutput<typeof GameServerGroupStatusSchema>

export const GameServerGroupActionSchema = v.literal('REPLACE_INSTANCE_TYPES')

export type GameServerGroupAction = v.InferOutput<typeof GameServerGroupActionSchema>

export const GameServerGroupActionsSchema = v.pipe(
  v.array(GameServerGroupActionSchema),
  v.length(1),
)

export type GameServerGroupActions = v.InferOutput<typeof GameServerGroupActionsSchema>

export const GameServerGroupSchema = v.pipe(
  v.partial(
    v.object({
      GameServerGroupName: v.intersect([
        GameServerGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A developer-defined identifier for the game server group. The name is unique for each Region in each Amazon Web Services account.',
          ),
        ),
      ]),
      GameServerGroupArn: v.intersect([
        GameServerGroupArnSchema,
        v.pipe(v.any(), v.description('A generated unique ID for the game server group.')),
      ]),
      RoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
          ),
        ),
      ]),
      InstanceDefinitions: v.intersect([
        InstanceDefinitionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The set of Amazon EC2 instance types that Amazon GameLift FleetIQ can use when balancing and automatically scaling instances in the corresponding Auto Scaling group. ',
          ),
        ),
      ]),
      BalancingStrategy: v.intersect([
        BalancingStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
          ),
        ),
      ]),
      GameServerProtectionPolicy: v.intersect([
        GameServerProtectionPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. ',
          ),
        ),
      ]),
      AutoScalingGroupArn: v.intersect([
        AutoScalingGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'A generated unique ID for the Amazon EC2 Auto Scaling group that is associated with this game server group.',
          ),
        ),
      ]),
      Status: v.intersect([
        GameServerGroupStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The current status of the game server group. Possible statuses include:</p> <ul> <li> <p> <code>NEW</code> - Amazon GameLift FleetIQ has validated the <code>CreateGameServerGroup()</code> request. </p> </li> <li> <p> <code>ACTIVATING</code> - Amazon GameLift FleetIQ is setting up a game server group, which includes creating an Auto Scaling group in your Amazon Web Services account. </p> </li> <li> <p> <code>ACTIVE</code> - The game server group has been successfully created. </p> </li> <li> <p> <code>DELETE_SCHEDULED</code> - A request to delete the game server group has been received. </p> </li> <li> <p> <code>DELETING</code> - Amazon GameLift FleetIQ has received a valid <code>DeleteGameServerGroup()</code> request and is processing it. Amazon GameLift FleetIQ must first complete and release hosts before it deletes the Auto Scaling group and the game server group. </p> </li> <li> <p> <code>DELETED</code> - The game server group has been successfully deleted. </p> </li> <li> <p> <code>ERROR</code> - The asynchronous processes of activating or deleting a game server group has failed, resulting in an error state.</p> </li> </ul>',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information about the current game server group status. This information might provide additional insight on groups that are in <code>ERROR</code> status.',
          ),
        ),
      ]),
      SuspendedActions: v.intersect([
        GameServerGroupActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of activities that are currently suspended for this game server group. If this property is empty, all activities are occurring.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('A timestamp that indicates when this game server group was last updated.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties that describe a game server group resource. A game server group manages certain properties related to a corresponding Amazon EC2 Auto Scaling group. </p> <p>A game server group is created by a successful call to <code>CreateGameServerGroup</code> and deleted by calling <code>DeleteGameServerGroup</code>. Game server group activity can be temporarily suspended and resumed by calling <code>SuspendGameServerGroup</code> and <code>ResumeGameServerGroup</code>, respectively. </p>',
  ),
)

export type GameServerGroup = v.InferOutput<typeof GameServerGroupSchema>

export const CreateGameServerGroupOutputSchema = v.partial(
  v.object({
    GameServerGroup: v.intersect([
      GameServerGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          "The newly created game server group object, including the new ARN value for the Amazon GameLift FleetIQ game server group and the object's status. The Amazon EC2 Auto Scaling group ARN is initially null, since the group has not yet been created. This value is added once the game server group status reaches <code>ACTIVE</code>. ",
        ),
      ),
    ]),
  }),
)

export type CreateGameServerGroupOutput = v.InferOutput<typeof CreateGameServerGroupOutputSchema>

export const LaunchTemplateIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type LaunchTemplateId = v.InferOutput<typeof LaunchTemplateIdSchema>

export const LaunchTemplateNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\(\)\.\-\/_]+/),
  v.minCodePoints(3),
  v.maxCodePoints(128),
)

export type LaunchTemplateName = v.InferOutput<typeof LaunchTemplateNameSchema>

export const LaunchTemplateVersionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type LaunchTemplateVersion = v.InferOutput<typeof LaunchTemplateVersionSchema>

export const LaunchTemplateSpecificationSchema = v.pipe(
  v.partial(
    v.object({
      LaunchTemplateId: v.intersect([
        LaunchTemplateIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for an existing Amazon EC2 launch template.'),
        ),
      ]),
      LaunchTemplateName: v.intersect([
        LaunchTemplateNameSchema,
        v.pipe(
          v.any(),
          v.description('A readable identifier for an existing Amazon EC2 launch template. '),
        ),
      ]),
      Version: v.intersect([
        LaunchTemplateVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the Amazon EC2 launch template to use. If no version is specified, the default version will be used. With Amazon EC2, you can specify a default version for a launch template. If none is set, the default is the first version created.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An Amazon Elastic Compute Cloud launch template that contains configuration settings and game server code to be deployed to all instances in a game server group. The launch template is specified when creating a new game server group. </p>',
  ),
)

export type LaunchTemplateSpecification = v.InferOutput<typeof LaunchTemplateSpecificationSchema>

export const NonNegativeDoubleSchema = v.pipe(v.number(), v.minValue(0))

export type NonNegativeDouble = v.InferOutput<typeof NonNegativeDoubleSchema>

export const TargetTrackingConfigurationSchema = v.pipe(
  v.object({
    TargetValue: v.intersect([
      NonNegativeDoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Desired value to use with a game server group target-based scaling policy. ',
        ),
      ),
    ]),
  }),
  v.description(
    '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Settings for a target-based scaling policy as part of a <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_GameServerGroupAutoScalingPolicy.html">GameServerGroupAutoScalingPolicy</a> . These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. </p>',
  ),
)

export type TargetTrackingConfiguration = v.InferOutput<typeof TargetTrackingConfigurationSchema>

export const GameServerGroupAutoScalingPolicySchema = v.pipe(
  v.object({
    EstimatedInstanceWarmup: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Length of time, in seconds, it takes for a new instance to start new game server processes and register with Amazon GameLift FleetIQ. Specifying a warm-up time can be useful, particularly with game servers that take a long time to start up, because it avoids prematurely starting new instances. ',
          ),
        ),
      ]),
    ),
    TargetTrackingConfiguration: v.intersect([
      TargetTrackingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Settings for a target-based scaling policy applied to Auto Scaling group. These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. ',
        ),
      ),
    ]),
  }),
  v.description(
    '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Configuration settings for intelligent automatic scaling that uses target tracking. These settings are used to add an Auto Scaling policy when creating the corresponding Auto Scaling group. After the Auto Scaling group is created, all updates to Auto Scaling policies, including changing this policy and adding or removing other policies, is done directly on the Auto Scaling group. </p>',
  ),
)

export type GameServerGroupAutoScalingPolicy = v.InferOutput<
  typeof GameServerGroupAutoScalingPolicySchema
>

export const VpcSubnetSchema = v.pipe(
  v.string(),
  v.regex(/^subnet-[0-9a-z]+$/),
  v.minCodePoints(15),
  v.maxCodePoints(24),
)

export type VpcSubnet = v.InferOutput<typeof VpcSubnetSchema>

export const VpcSubnetsSchema = v.pipe(v.array(VpcSubnetSchema), v.minLength(1), v.maxLength(20))

export type VpcSubnets = v.InferOutput<typeof VpcSubnetsSchema>

export const CreateGameServerGroupInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'An identifier for the new game server group. This value is used to generate unique ARN identifiers for the Amazon EC2 Auto Scaling group and the Amazon GameLift FleetIQ game server group. The name must be unique per Region per Amazon Web Services account.',
      ),
    ),
  ]),
  RoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
      ),
    ),
  ]),
  MinSize: v.intersect([
    WholeNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        'The minimum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and Amazon EC2 do not scale down the group below this minimum. In production, this value should be set to at least 1. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
      ),
    ),
  ]),
  MaxSize: v.intersect([
    PositiveIntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and EC2 do not scale up the group above this maximum. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
      ),
    ),
  ]),
  LaunchTemplate: v.intersect([
    LaunchTemplateSpecificationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon EC2 launch template that contains configuration settings and game server code to be deployed to all instances in the game server group. You can specify the template using either the template name or ID. For help with creating a launch template, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a Launch Template for an Auto Scaling Group</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.</p> <note> <p>If you specify network interfaces in your launch template, you must explicitly set the property <code>AssociatePublicIpAddress</code> to "true". If no network interface is specified in the launch template, Amazon GameLift FleetIQ uses your account\'s default VPC.</p> </note>',
      ),
    ),
  ]),
  InstanceDefinitions: v.intersect([
    InstanceDefinitionsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon EC2 instance types and sizes to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
      ),
    ),
  ]),
  AutoScalingPolicy: v.optional(
    v.intersect([
      GameServerGroupAutoScalingPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration settings to define a scaling policy for the Auto Scaling group that is optimized for game hosting. The scaling policy uses the metric <code>"PercentUtilizedGameServers"</code> to maintain a buffer of idle game servers that can immediately accommodate new games and players. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
        ),
      ),
    ]),
  ),
  BalancingStrategy: v.optional(
    v.intersect([
      BalancingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  GameServerProtectionPolicy: v.optional(
    v.intersect([
      GameServerProtectionPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
        ),
      ),
    ]),
  ),
  VpcSubnets: v.optional(
    v.intersect([
      VpcSubnetsSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of virtual private cloud (VPC) subnets to use with instances in the game server group. By default, all Amazon GameLift FleetIQ-supported Availability Zones are used. You can use this parameter to specify VPCs that you've set up. This property cannot be updated after the game server group is created, and the corresponding Auto Scaling group will always use the property value that is set with this request, even if the Auto Scaling group is updated directly.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new game server group resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources is useful for resource management, access management, and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateGameServerGroupInput = v.InferOutput<typeof CreateGameServerGroupInputSchema>

export const GameSessionStatusSchema = v.picklist([
  'ACTIVE',
  'ACTIVATING',
  'TERMINATED',
  'TERMINATING',
  'ERROR',
])

export type GameSessionStatus = v.InferOutput<typeof GameSessionStatusSchema>

export const GameSessionStatusReasonSchema = v.literal('INTERRUPTED')

export type GameSessionStatusReason = v.InferOutput<typeof GameSessionStatusReasonSchema>

export const GamePropertyKeySchema = v.pipe(v.string(), v.maxCodePoints(32))

export type GamePropertyKey = v.InferOutput<typeof GamePropertyKeySchema>

export const GamePropertyValueSchema = v.pipe(v.string(), v.maxCodePoints(96))

export type GamePropertyValue = v.InferOutput<typeof GamePropertyValueSchema>

export const GamePropertySchema = v.pipe(
  v.object({
    Key: v.intersect([
      GamePropertyKeySchema,
      v.pipe(v.any(), v.description('The game property identifier.')),
    ]),
    Value: v.intersect([
      GamePropertyValueSchema,
      v.pipe(v.any(), v.description('The game property value.')),
    ]),
  }),
  v.description(
    'Set of key-value pairs that contain information about a game session. When included in a game session request, these properties communicate details to be used when setting up the new game session. For example, a game property might specify a game mode, level, or map. Game properties are passed to the game server process when initiating a new game session. For more information, see the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-create"> Amazon GameLift Developer Guide</a>.',
  ),
)

export type GameProperty = v.InferOutput<typeof GamePropertySchema>

export const GamePropertyListSchema = v.pipe(v.array(GamePropertySchema), v.maxLength(16))

export type GamePropertyList = v.InferOutput<typeof GamePropertyListSchema>

export const IpAddressSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9A-Fa-f\:\.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const DnsNameSchema = v.string()

export type DnsName = v.InferOutput<typeof DnsNameSchema>

export const PlayerSessionCreationPolicySchema = v.picklist(['ACCEPT_ALL', 'DENY_ALL'])

export type PlayerSessionCreationPolicy = v.InferOutput<typeof PlayerSessionCreationPolicySchema>

export const LargeGameSessionDataSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(262144),
)

export type LargeGameSessionData = v.InferOutput<typeof LargeGameSessionDataSchema>

export const MatchmakerDataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(390000))

export type MatchmakerData = v.InferOutput<typeof MatchmakerDataSchema>

export const GameSessionSchema = v.pipe(
  v.partial(
    v.object({
      GameSessionId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the game session. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>.',
          ),
        ),
      ]),
      Name: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
          ),
        ),
      ]),
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the fleet that the game session is running on.'),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that this game session is running on. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      TerminationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      CurrentPlayerSessionCount: v.intersect([
        WholeNumberSchema,
        v.pipe(v.any(), v.description('Number of players currently in the game session.')),
      ]),
      MaximumPlayerSessionCount: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of players that can be connected simultaneously to the game session.',
          ),
        ),
      ]),
      Status: v.intersect([
        GameSessionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Current status of the game session. A game session must have an <code>ACTIVE</code> status to have player sessions.',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        GameSessionStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides additional information about game session status. <code>INTERRUPTED</code> indicates that the game session was hosted on a spot instance that was reclaimed, causing the active game session to be terminated.',
          ),
        ),
      ]),
      GameProperties: v.intersect([
        GamePropertyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          ),
        ),
      ]),
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          ),
        ),
      ]),
      DnsName: v.intersect([
        DnsNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          ),
        ),
      ]),
      Port: v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          ),
        ),
      ]),
      PlayerSessionCreationPolicy: v.intersect([
        PlayerSessionCreationPolicySchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether or not the game session is accepting new players.'),
        ),
      ]),
      CreatorId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for a player. This ID is used to enforce a resource protection policy (if one exists), that limits the number of game sessions a player can create.',
          ),
        ),
      ]),
      GameSessionData: v.intersect([
        LargeGameSessionDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          ),
        ),
      ]),
      MatchmakerData: v.intersect([
        MatchmakerDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the matchmaking process that was used to create the game session. It is in JSON syntax, formatted as a string. In addition the matchmaking configuration used, it contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>. Matchmaker data is useful when requesting match backfills, and is updated whenever new players are added during a successful backfill (see <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartMatchBackfill.html">StartMatchBackfill</a>). ',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            "The fleet location where the game session is running. This value might specify the fleet's home Region or a remote location. Location is expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Properties describing a game session.</p> <p>A game session in ACTIVE status can host players. When a game session ends, its status is set to <code>TERMINATED</code>. </p> <p>Once the session ends, the game session object is retained for 30 days. This means you can reuse idempotency token values after this time. Game session logs are retained for 14 days.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type GameSession = v.InferOutput<typeof GameSessionSchema>

export const CreateGameSessionOutputSchema = v.partial(
  v.object({
    GameSession: v.intersect([
      GameSessionSchema,
      v.pipe(
        v.any(),
        v.description('Object that describes the newly created game session record.'),
      ),
    ]),
  }),
)

export type CreateGameSessionOutput = v.InferOutput<typeof CreateGameSessionOutputSchema>

export const AliasIdOrArnSchema = v.pipe(v.string(), v.regex(/^alias-\S+|^arn:.*:alias\/alias-\S+/))

export type AliasIdOrArn = v.InferOutput<typeof AliasIdOrArnSchema>

export const IdStringModelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(48),
)

export type IdStringModel = v.InferOutput<typeof IdStringModelSchema>

export const CreateGameSessionInputSchema = v.object({
  FleetId: v.optional(
    v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet to create a game session in. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        ),
      ),
    ]),
  ),
  AliasId: v.optional(
    v.intersect([
      AliasIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the alias associated with the fleet to create a game session in. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        ),
      ),
    ]),
  ),
  MaximumPlayerSessionCount: v.intersect([
    WholeNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum number of players that can be connected simultaneously to the game session.',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        ),
      ),
    ]),
  ),
  GameProperties: v.optional(
    v.intersect([
      GamePropertyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        ),
      ),
    ]),
  ),
  CreatorId: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A unique identifier for a player or entity creating the game session. </p> <p>If you add a resource creation limit policy to a fleet, the <code>CreateGameSession</code> operation requires a <code>CreatorId</code>. Amazon GameLift limits the number of game session creation requests with the same <code>CreatorId</code> in a specified time period.</p> <p>If you your fleet doesn't have a resource creation limit policy and you provide a <code>CreatorId</code> in your <code>CreateGameSession</code> requests, Amazon GameLift limits requests to one request per <code>CreatorId</code> per second.</p> <p>To not limit <code>CreateGameSession</code> requests with the same <code>CreatorId</code>, don't provide a <code>CreatorId</code> in your <code>CreateGameSession</code> request.</p>",
        ),
      ),
    ]),
  ),
  GameSessionId: v.optional(
    v.intersect([
      IdStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p> <i>This parameter is deprecated. Use <code>IdempotencyToken</code> instead.</i> </p> <p>Custom string that uniquely identifies a request for a new game session. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID.</p>",
        ),
      ),
    ]),
  ),
  IdempotencyToken: v.optional(
    v.intersect([
      IdStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          "Custom string that uniquely identifies the new game session request. This is useful for ensuring that game session requests with the same idempotency token are processed only once. Subsequent requests with the same string return the original <code>GameSession</code> object, with an updated status. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>. Idempotency tokens remain in use for 30 days after a game session has ended; game session objects are retained for this time period and then deleted.",
        ),
      ),
    ]),
  ),
  GameSessionData: v.optional(
    v.intersect([
      LargeGameSessionDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        ),
      ),
    ]),
  ),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          "A fleet's remote location to place the new game session in. If this parameter is not set, the new game session is placed in the fleet's home Region. Specify a remote location with an Amazon Web Services Region code such as <code>us-west-2</code>. ",
        ),
      ),
    ]),
  ),
})

export type CreateGameSessionInput = v.InferOutput<typeof CreateGameSessionInputSchema>

export const TerminalRoutingStrategyExceptionSchema = v.any()

export type TerminalRoutingStrategyException = v.InferOutput<
  typeof TerminalRoutingStrategyExceptionSchema
>

export const FleetCapacityExceededExceptionSchema = v.any()

export type FleetCapacityExceededException = v.InferOutput<
  typeof FleetCapacityExceededExceptionSchema
>

export const IdempotentParameterMismatchExceptionSchema = v.any()

export type IdempotentParameterMismatchException = v.InferOutput<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const GameSessionQueueNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type GameSessionQueueName = v.InferOutput<typeof GameSessionQueueNameSchema>

export const GameSessionQueueArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.*:gamesessionqueue\/[a-zA-Z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type GameSessionQueueArn = v.InferOutput<typeof GameSessionQueueArnSchema>

export const PlayerLatencyPolicySchema = v.pipe(
  v.partial(
    v.object({
      MaximumIndividualPlayerLatencyMilliseconds: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum latency value that is allowed for any player, in milliseconds. All policies must have a value set for this property.',
          ),
        ),
      ]),
      PolicyDurationSeconds: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time, in seconds, that the policy is enforced while placing a new game session. A null value for this property means that the policy is enforced until the queue times out.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Sets a latency cap for individual players when placing a game session. With a latency policy in force, a game session cannot be placed in a fleet location where a player reports latency higher than the cap. Latency policies are used only with placement request that provide player latency information. Player latency policies can be stacked to gradually relax latency requirements over time. ',
  ),
)

export type PlayerLatencyPolicy = v.InferOutput<typeof PlayerLatencyPolicySchema>

export const PlayerLatencyPolicyListSchema = v.array(PlayerLatencyPolicySchema)

export type PlayerLatencyPolicyList = v.InferOutput<typeof PlayerLatencyPolicyListSchema>

export const ArnStringModelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:\/-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ArnStringModel = v.InferOutput<typeof ArnStringModelSchema>

export const GameSessionQueueDestinationSchema = v.pipe(
  v.partial(
    v.object({
      DestinationArn: v.intersect([
        ArnStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is assigned to fleet or fleet alias. ARNs, which include a fleet ID or alias ID and a Region name, provide a unique identifier across all Regions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A fleet or alias designated in a game session queue. Queues fulfill requests for new game sessions by placing a new game session on any of the queue's destinations. ",
  ),
)

export type GameSessionQueueDestination = v.InferOutput<typeof GameSessionQueueDestinationSchema>

export const GameSessionQueueDestinationListSchema = v.array(GameSessionQueueDestinationSchema)

export type GameSessionQueueDestinationList = v.InferOutput<
  typeof GameSessionQueueDestinationListSchema
>

export const LocationListSchema = v.pipe(
  v.array(LocationStringModelSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type LocationList = v.InferOutput<typeof LocationListSchema>

export const FilterConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AllowedLocations: v.intersect([
        LocationListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A list of locations to allow game session placement in, in the form of Amazon Web Services Region codes such as <code>us-west-2</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A list of fleet locations where a game session queue can place new game sessions. You can use a filter to temporarily turn off placements for specific locations. For queues that have multi-location fleets, you can use a filter configuration allow placement with some, but not all of these locations.',
  ),
)

export type FilterConfiguration = v.InferOutput<typeof FilterConfigurationSchema>

export const PriorityTypeSchema = v.picklist(['LATENCY', 'COST', 'DESTINATION', 'LOCATION'])

export type PriorityType = v.InferOutput<typeof PriorityTypeSchema>

export const PriorityTypeListSchema = v.pipe(
  v.array(PriorityTypeSchema),
  v.minLength(1),
  v.maxLength(4),
)

export type PriorityTypeList = v.InferOutput<typeof PriorityTypeListSchema>

export const PriorityConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      PriorityOrder: v.intersect([
        PriorityTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The recommended sequence to use when prioritizing where to place new game sessions. Each type can only be listed once.</p> <ul> <li> <p> <code>LATENCY</code> -- FleetIQ prioritizes locations where the average player latency (provided in each game session request) is lowest. </p> </li> <li> <p> <code>COST</code> -- FleetIQ prioritizes destinations with the lowest current hosting costs. Cost is evaluated based on the location, instance type, and fleet type (Spot or On-Demand) for each destination in the queue.</p> </li> <li> <p> <code>DESTINATION</code> -- FleetIQ prioritizes based on the order that destinations are listed in the queue configuration.</p> </li> <li> <p> <code>LOCATION</code> -- FleetIQ prioritizes based on the provided order of locations, as defined in <code>LocationOrder</code>. </p> </li> </ul>',
          ),
        ),
      ]),
      LocationOrder: v.intersect([
        LocationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prioritization order to use for fleet locations, when the <code>PriorityOrder</code> property includes <code>LOCATION</code>. Locations are identified by Amazon Web Services Region codes such as <code>us-west-2</code>. Each location can only be listed once. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Custom prioritization settings for use by a game session queue when placing new game sessions with available game servers. When defined, this configuration replaces the default FleetIQ prioritization process, which is as follows:</p> <ul> <li> <p>If player latency data is included in a game session request, destinations and locations are prioritized first based on lowest average latency (1), then on lowest hosting cost (2), then on destination list order (3), and finally on location (alphabetical) (4). This approach ensures that the queue's top priority is to place game sessions where average player latency is lowest, and--if latency is the same--where the hosting cost is less, etc.</p> </li> <li> <p>If player latency data is not included, destinations and locations are prioritized first on destination list order (1), and then on location (alphabetical) (2). This approach ensures that the queue's top priority is to place game sessions on the first destination fleet listed. If that fleet has multiple locations, the game session is placed on the first location (when listed alphabetically).</p> </li> </ul> <p>Changing the priority order will affect how game sessions are placed.</p>",
  ),
)

export type PriorityConfiguration = v.InferOutput<typeof PriorityConfigurationSchema>

export const QueueCustomEventDataSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type QueueCustomEventData = v.InferOutput<typeof QueueCustomEventDataSchema>

export const QueueSnsArnStringModelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_-]*(\.fifo)?/),
  v.minCodePoints(0),
  v.maxCodePoints(300),
)

export type QueueSnsArnStringModel = v.InferOutput<typeof QueueSnsArnStringModelSchema>

export const GameSessionQueueSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        GameSessionQueueNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
          ),
        ),
      ]),
      GameSessionQueueArn: v.intersect([
        GameSessionQueueArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. In a Amazon GameLift game session queue ARN, the resource ID matches the <i>Name</i> value.',
          ),
        ),
      ]),
      TimeoutInSeconds: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
          ),
        ),
      ]),
      PlayerLatencyPolicies: v.intersect([
        PlayerLatencyPolicyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. ',
          ),
        ),
      ]),
      Destinations: v.intersect([
        GameSessionQueueDestinationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
          ),
        ),
      ]),
      FilterConfiguration: v.intersect([
        FilterConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
          ),
        ),
      ]),
      PriorityConfiguration: v.intersect([
        PriorityConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
          ),
        ),
      ]),
      CustomEventData: v.intersect([
        QueueCustomEventDataSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Information that is added to all events that are related to this game session queue.',
          ),
        ),
      ]),
      NotificationTarget: v.intersect([
        QueueSnsArnStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configuration for a game session placement mechanism that processes requests for new game sessions. A queue can be used on its own or as part of a matchmaking solution.',
  ),
)

export type GameSessionQueue = v.InferOutput<typeof GameSessionQueueSchema>

export const CreateGameSessionQueueOutputSchema = v.partial(
  v.object({
    GameSessionQueue: v.intersect([
      GameSessionQueueSchema,
      v.pipe(
        v.any(),
        v.description('An object that describes the newly created game session queue.'),
      ),
    ]),
  }),
)

export type CreateGameSessionQueueOutput = v.InferOutput<typeof CreateGameSessionQueueOutputSchema>

export const CreateGameSessionQueueInputSchema = v.object({
  Name: v.intersect([
    GameSessionQueueNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
      ),
    ),
  ]),
  TimeoutInSeconds: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
        ),
      ),
    ]),
  ),
  PlayerLatencyPolicies: v.optional(
    v.intersect([
      PlayerLatencyPolicyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value.',
        ),
      ),
    ]),
  ),
  Destinations: v.optional(
    v.intersect([
      GameSessionQueueDestinationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
        ),
      ),
    ]),
  ),
  FilterConfiguration: v.optional(
    v.intersect([
      FilterConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
        ),
      ),
    ]),
  ),
  PriorityConfiguration: v.optional(
    v.intersect([
      PriorityConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
        ),
      ),
    ]),
  ),
  CustomEventData: v.optional(
    v.intersect([
      QueueCustomEventDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information to be added to all events that are related to this game session queue.',
        ),
      ),
    ]),
  ),
  NotificationTarget: v.optional(
    v.intersect([
      QueueSnsArnStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new game session queue resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateGameSessionQueueInput = v.InferOutput<typeof CreateGameSessionQueueInputSchema>

export const LocationArnModelSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.*:location\/custom-\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type LocationArnModel = v.InferOutput<typeof LocationArnModelSchema>

export const LocationModelSchema = v.pipe(
  v.partial(
    v.object({
      LocationName: v.intersect([
        LocationStringModelSchema,
        v.pipe(v.any(), v.description("The location's name.")),
      ]),
      LocationArn: v.intersect([
        LocationArnModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift location resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::location/location-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Properties of a location'),
)

export type LocationModel = v.InferOutput<typeof LocationModelSchema>

export const CreateLocationOutputSchema = v.partial(
  v.object({
    Location: v.intersect([
      LocationModelSchema,
      v.pipe(v.any(), v.description('The details of the custom location you created.')),
    ]),
  }),
)

export type CreateLocationOutput = v.InferOutput<typeof CreateLocationOutputSchema>

export const CustomInputLocationStringModelSchema = v.pipe(
  v.string(),
  v.regex(/^custom-[A-Za-z0-9\-]+/),
  v.minCodePoints(8),
  v.maxCodePoints(64),
)

export type CustomInputLocationStringModel = v.InferOutput<
  typeof CustomInputLocationStringModelSchema
>

export const CreateLocationInputSchema = v.object({
  LocationName: v.intersect([
    CustomInputLocationStringModelSchema,
    v.pipe(v.any(), v.description('A descriptive name for the custom location.')),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Rareference</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateLocationInput = v.InferOutput<typeof CreateLocationInputSchema>

export const MatchmakingConfigurationArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*:matchmakingconfiguration\/[a-zA-Z0-9-\.]*/)),
  v.description('Data type used for Matchmaking Configuration ARN.'),
)

export type MatchmakingConfigurationArn = v.InferOutput<typeof MatchmakingConfigurationArnSchema>

export const QueueArnsListSchema = v.array(ArnStringModelSchema)

export type QueueArnsList = v.InferOutput<typeof QueueArnsListSchema>

export const MatchmakingRequestTimeoutIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(43200),
)

export type MatchmakingRequestTimeoutInteger = v.InferOutput<
  typeof MatchmakingRequestTimeoutIntegerSchema
>

export const MatchmakingAcceptanceTimeoutIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(600),
)

export type MatchmakingAcceptanceTimeoutInteger = v.InferOutput<
  typeof MatchmakingAcceptanceTimeoutIntegerSchema
>

export const BooleanModelSchema = v.boolean()

export type BooleanModel = v.InferOutput<typeof BooleanModelSchema>

export const MatchmakingRuleSetArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*:matchmakingruleset\/[a-zA-Z0-9-\.]*/)),
  v.description('Data type used for Matchmaking RuleSet ARN.'),
)

export type MatchmakingRuleSetArn = v.InferOutput<typeof MatchmakingRuleSetArnSchema>

export const SnsArnStringModelSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9:_\/-]*(.fifo)?/),
  v.minCodePoints(0),
  v.maxCodePoints(300),
)

export type SnsArnStringModel = v.InferOutput<typeof SnsArnStringModelSchema>

export const CustomEventDataSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type CustomEventData = v.InferOutput<typeof CustomEventDataSchema>

export const GameSessionDataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type GameSessionData = v.InferOutput<typeof GameSessionDataSchema>

export const BackfillModeSchema = v.picklist(['AUTOMATIC', 'MANUAL'])

export type BackfillMode = v.InferOutput<typeof BackfillModeSchema>

export const FlexMatchModeSchema = v.picklist(['STANDALONE', 'WITH_QUEUE'])

export type FlexMatchMode = v.InferOutput<typeof FlexMatchModeSchema>

export const MatchmakingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        MatchmakingIdStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
          ),
        ),
      ]),
      ConfigurationArn: v.intersect([
        MatchmakingConfigurationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking configuration resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingconfiguration/&lt;matchmaking configuration name&gt;</code>. In a Amazon GameLift configuration ARN, the resource ID matches the <i>Name</i> value.',
          ),
        ),
      ]),
      Description: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description('A descriptive label that is associated with matchmaking configuration.'),
        ),
      ]),
      GameSessionQueueArns: v.intersect([
        QueueArnsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. This property is not set when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          ),
        ),
      ]),
      RequestTimeoutSeconds: v.intersect([
        MatchmakingRequestTimeoutIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
          ),
        ),
      ]),
      AcceptanceTimeoutSeconds: v.intersect([
        MatchmakingAcceptanceTimeoutIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. If any player rejects the match or fails to accept before the timeout, the ticket continues to look for an acceptable match.',
          ),
        ),
      ]),
      AcceptanceRequired: v.intersect([
        BooleanModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. When this option is enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance.',
          ),
        ),
      ]),
      RuleSetName: v.intersect([
        MatchmakingIdStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the matchmaking rule set to use with this configuration. A matchmaking configuration can only use rule sets that are defined in the same Region.',
          ),
        ),
      ]),
      RuleSetArn: v.intersect([
        MatchmakingRuleSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking rule set resource that this configuration uses.',
          ),
        ),
      ]),
      NotificationTarget: v.intersect([
        SnsArnStringModelSchema,
        v.pipe(
          v.any(),
          v.description('An SNS topic ARN that is set up to receive matchmaking notifications.'),
        ),
      ]),
      AdditionalPlayerCount: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
          ),
        ),
      ]),
      CustomEventData: v.intersect([
        CustomEventDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information to attach to all events related to the matchmaking configuration. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      GameProperties: v.intersect([
        GamePropertyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          ),
        ),
      ]),
      GameSessionData: v.intersect([
        GameSessionDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          ),
        ),
      ]),
      BackfillMode: v.intersect([
        BackfillModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The method used to backfill game sessions created with this matchmaking configuration. MANUAL indicates that the game makes backfill requests or does not use the match backfill feature. AUTOMATIC indicates that GameLift creates backfill requests whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill existing games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          ),
        ),
      ]),
      FlexMatchMode: v.intersect([
        FlexMatchModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Guidelines for use with FlexMatch to match players into games. All matchmaking requests must specify a matchmaking configuration.',
  ),
)

export type MatchmakingConfiguration = v.InferOutput<typeof MatchmakingConfigurationSchema>

export const CreateMatchmakingConfigurationOutputSchema = v.partial(
  v.object({
    Configuration: v.intersect([
      MatchmakingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Object that describes the newly created matchmaking configuration.'),
      ),
    ]),
  }),
)

export type CreateMatchmakingConfigurationOutput = v.InferOutput<
  typeof CreateMatchmakingConfigurationOutputSchema
>

export const MatchmakingRuleSetNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-\.]*|^arn:.*:matchmakingruleset\/[a-zA-Z0-9-\.]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MatchmakingRuleSetName = v.InferOutput<typeof MatchmakingRuleSetNameSchema>

export const CreateMatchmakingConfigurationInputSchema = v.object({
  Name: v.intersect([
    MatchmakingIdStringModelSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description('A human-readable description of the matchmaking configuration. '),
      ),
    ]),
  ),
  GameSessionQueueArns: v.optional(
    v.intersect([
      QueueArnsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter. ',
        ),
      ),
    ]),
  ),
  RequestTimeoutSeconds: v.intersect([
    MatchmakingRequestTimeoutIntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
      ),
    ),
  ]),
  AcceptanceTimeoutSeconds: v.optional(
    v.intersect([
      MatchmakingAcceptanceTimeoutIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. ',
        ),
      ),
    ]),
  ),
  AcceptanceRequired: v.intersect([
    BooleanModelSchema,
    v.pipe(
      v.any(),
      v.description(
        'A flag that determines whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to <code>TRUE</code>. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
      ),
    ),
  ]),
  RuleSetName: v.intersect([
    MatchmakingRuleSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
      ),
    ),
  ]),
  NotificationTarget: v.optional(
    v.intersect([
      SnsArnStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
        ),
      ),
    ]),
  ),
  AdditionalPlayerCount: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
        ),
      ),
    ]),
  ),
  CustomEventData: v.optional(
    v.intersect([
      CustomEventDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information to be added to all events related to this matchmaking configuration. ',
        ),
      ),
    ]),
  ),
  GameProperties: v.optional(
    v.intersect([
      GamePropertyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        ),
      ),
    ]),
  ),
  GameSessionData: v.optional(
    v.intersect([
      GameSessionDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        ),
      ),
    ]),
  ),
  BackfillMode: v.optional(
    v.intersect([
      BackfillModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The method used to backfill game sessions that are created with this matchmaking configuration. Specify <code>MANUAL</code> when your game manages backfill requests manually or does not use the match backfill feature. Specify <code>AUTOMATIC</code> to have Amazon GameLift create a backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html"> Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        ),
      ),
    ]),
  ),
  FlexMatchMode: v.optional(
    v.intersect([
      FlexMatchModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateMatchmakingConfigurationInput = v.InferOutput<
  typeof CreateMatchmakingConfigurationInputSchema
>

export const RuleSetBodySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65535))

export type RuleSetBody = v.InferOutput<typeof RuleSetBodySchema>

export const MatchmakingRuleSetSchema = v.pipe(
  v.object({
    RuleSetName: v.optional(
      v.intersect([
        MatchmakingIdStringModelSchema,
        v.pipe(v.any(), v.description('A unique identifier for the matchmaking rule set')),
      ]),
    ),
    RuleSetArn: v.optional(
      v.intersect([
        MatchmakingRuleSetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking rule set resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingruleset/&lt;ruleset name&gt;</code>. In a GameLift rule set ARN, the resource ID matches the <i>RuleSetName</i> value.',
          ),
        ),
      ]),
    ),
    RuleSetBody: v.intersect([
      RuleSetBodySchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
        ),
      ),
    ]),
    CreationTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Set of rule statements, used with FlexMatch, that determine how to build your player matches. Each rule set describes a type of group to be created and defines the parameters for acceptable player matches.</p> <p>A rule set may define the following elements for a match. For detailed information and examples showing how to construct a rule set, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a FlexMatch rule set</a>. </p> <ul> <li> <p>Teams -- Required. A rule set must define one or multiple teams for the match and set minimum and maximum team sizes. For example, a rule set might describe a 4x4 match that requires all eight slots to be filled. </p> </li> <li> <p>Player attributes -- Optional. These attributes specify a set of player characteristics to evaluate when looking for a match. Matchmaking requests that use a rule set with player attributes must provide the corresponding attribute values. For example, an attribute might specify a player\'s skill or level.</p> </li> <li> <p>Rules -- Optional. Rules define how to evaluate potential players for a match based on player attributes. A rule might specify minimum requirements for individual players, teams, or entire matches. For example, a rule might require each player to meet a certain skill level, each team to have at least one player in a certain role, or the match to have a minimum average skill level. or may describe an entire group--such as all teams must be evenly matched or have at least one player in a certain role. </p> </li> <li> <p>Expansions -- Optional. Expansions allow you to relax the rules after a period of time when no acceptable matches are found. This feature lets you balance getting players into games in a reasonable amount of time instead of making them wait indefinitely for the best possible match. For example, you might use an expansion to increase the maximum skill variance between players after 30 seconds.</p> </li> </ul>',
  ),
)

export type MatchmakingRuleSet = v.InferOutput<typeof MatchmakingRuleSetSchema>

export const CreateMatchmakingRuleSetOutputSchema = v.object({
  RuleSet: v.intersect([
    MatchmakingRuleSetSchema,
    v.pipe(v.any(), v.description('The newly created matchmaking rule set.')),
  ]),
})

export type CreateMatchmakingRuleSetOutput = v.InferOutput<
  typeof CreateMatchmakingRuleSetOutputSchema
>

export const CreateMatchmakingRuleSetInputSchema = v.object({
  Name: v.intersect([
    MatchmakingIdStringModelSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the matchmaking rule set. A matchmaking configuration identifies the rule set it uses by this name value. Note that the rule set name is different from the optional <code>name</code> field in the rule set body.',
      ),
    ),
  ]),
  RuleSetBody: v.intersect([
    RuleSetBodySchema,
    v.pipe(
      v.any(),
      v.description(
        'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new matchmaking rule set resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        ),
      ),
    ]),
  ),
})

export type CreateMatchmakingRuleSetInput = v.InferOutput<
  typeof CreateMatchmakingRuleSetInputSchema
>

export const PlayerSessionIdSchema = v.pipe(v.string(), v.regex(/^psess-\S+/))

export type PlayerSessionId = v.InferOutput<typeof PlayerSessionIdSchema>

export const PlayerSessionStatusSchema = v.picklist(['RESERVED', 'ACTIVE', 'COMPLETED', 'TIMEDOUT'])

export type PlayerSessionStatus = v.InferOutput<typeof PlayerSessionStatusSchema>

export const PlayerDataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type PlayerData = v.InferOutput<typeof PlayerDataSchema>

export const PlayerSessionSchema = v.pipe(
  v.partial(
    v.object({
      PlayerSessionId: v.intersect([
        PlayerSessionIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for a player session.')),
      ]),
      PlayerId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for a player that is associated with this player session.',
          ),
        ),
      ]),
      GameSessionId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the game session that the player session is connected to.',
          ),
        ),
      ]),
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "A unique identifier for the fleet that the player's game session is running on.",
          ),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that the player\'s game session is running on. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      TerminationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      Status: v.intersect([
        PlayerSessionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Current status of the player session.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
          ),
        ),
      ]),
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          ),
        ),
      ]),
      DnsName: v.intersect([
        DnsNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          ),
        ),
      ]),
      Port: v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Port number for the game session. To connect to a Amazon GameLift server process, an app needs both the IP address and port number.',
          ),
        ),
      ]),
      PlayerData: v.intersect([
        PlayerDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a player session. Player sessions are created either for a specific game session, or as part of a game session placement or matchmaking request. A player session can represents a reserved player slot in a game session (when status is <code>RESERVED</code>) or actual player activity in a game session (when status is <code>ACTIVE</code>). A player session object, including player data, is automatically passed to a game session when the player connects to the game session and is validated. After the game session ends, player sessions information is retained for 30 days and then removed.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type PlayerSession = v.InferOutput<typeof PlayerSessionSchema>

export const CreatePlayerSessionOutputSchema = v.partial(
  v.object({
    PlayerSession: v.intersect([
      PlayerSessionSchema,
      v.pipe(
        v.any(),
        v.description('Object that describes the newly created player session record.'),
      ),
    ]),
  }),
)

export type CreatePlayerSessionOutput = v.InferOutput<typeof CreatePlayerSessionOutputSchema>

export const CreatePlayerSessionInputSchema = v.object({
  GameSessionId: v.intersect([
    ArnStringModelSchema,
    v.pipe(v.any(), v.description('A unique identifier for the game session to add a player to.')),
  ]),
  PlayerId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description('A unique identifier for a player. Player IDs are developer-defined.'),
    ),
  ]),
  PlayerData: v.optional(
    v.intersect([
      PlayerDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
        ),
      ),
    ]),
  ),
})

export type CreatePlayerSessionInput = v.InferOutput<typeof CreatePlayerSessionInputSchema>

export const InvalidGameSessionStatusExceptionSchema = v.any()

export type InvalidGameSessionStatusException = v.InferOutput<
  typeof InvalidGameSessionStatusExceptionSchema
>

export const GameSessionFullExceptionSchema = v.any()

export type GameSessionFullException = v.InferOutput<typeof GameSessionFullExceptionSchema>

export const PlayerSessionListSchema = v.array(PlayerSessionSchema)

export type PlayerSessionList = v.InferOutput<typeof PlayerSessionListSchema>

export const CreatePlayerSessionsOutputSchema = v.partial(
  v.object({
    PlayerSessions: v.intersect([
      PlayerSessionListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of player session objects created for the added players.'),
      ),
    ]),
  }),
)

export type CreatePlayerSessionsOutput = v.InferOutput<typeof CreatePlayerSessionsOutputSchema>

export const PlayerIdListSchema = v.pipe(
  v.array(NonZeroAndMaxStringSchema),
  v.minLength(1),
  v.maxLength(25),
)

export type PlayerIdList = v.InferOutput<typeof PlayerIdListSchema>

export const PlayerDataMapSchema = v.record(v.string(), PlayerDataSchema)

export type PlayerDataMap = v.InferOutput<typeof PlayerDataMapSchema>

export const CreatePlayerSessionsInputSchema = v.object({
  GameSessionId: v.intersect([
    ArnStringModelSchema,
    v.pipe(v.any(), v.description('A unique identifier for the game session to add players to.')),
  ]),
  PlayerIds: v.intersect([
    PlayerIdListSchema,
    v.pipe(v.any(), v.description('List of unique identifiers for the players to be added.')),
  ]),
  PlayerDataMap: v.optional(
    v.intersect([
      PlayerDataMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Map of string pairs, each specifying a player ID and a set of developer-defined information related to the player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. Any player data strings for player IDs that are not included in the <code>PlayerIds</code> parameter are ignored. ',
        ),
      ),
    ]),
  ),
})

export type CreatePlayerSessionsInput = v.InferOutput<typeof CreatePlayerSessionsInputSchema>

export const ScriptSchema = v.pipe(
  v.partial(
    v.object({
      ScriptId: v.intersect([
        ScriptIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the Realtime script')),
      ]),
      ScriptArn: v.intersect([
        ScriptArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift script resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift script ARN, the resource ID matches the <i>ScriptId</i> value.',
          ),
        ),
      ]),
      Name: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A descriptive label that is associated with a script. Script names don't need to be unique.",
          ),
        ),
      ]),
      Version: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Version information associated with a build or script. Version strings don't need to be unique.",
          ),
        ),
      ]),
      SizeOnDisk: v.intersect([
        PositiveLongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file size of the uploaded Realtime script, expressed in bytes. When files are uploaded from an S3 location, this value remains at "0".',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      StorageLocation: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Properties describing a Realtime script.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type Script = v.InferOutput<typeof ScriptSchema>

export const CreateScriptOutputSchema = v.partial(
  v.object({
    Script: v.intersect([
      ScriptSchema,
      v.pipe(
        v.any(),
        v.description(
          "The newly created script record with a unique script ID and ARN. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
        ),
      ),
    ]),
  }),
)

export type CreateScriptOutput = v.InferOutput<typeof CreateScriptOutputSchema>

export const ZipBlobSchema = v.pipe(v.string(), v.maxCodePoints(5000000))

export type ZipBlob = v.InferOutput<typeof ZipBlobSchema>

export const CreateScriptInputSchema = v.partial(
  v.object({
    Name: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A descriptive label that is associated with a script. Script names don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
        ),
      ),
    ]),
    Version: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Version information associated with a build or script. Version strings don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
        ),
      ),
    ]),
    StorageLocation: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
        ),
      ),
    ]),
    ZipFile: v.intersect([
      ZipBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of labels to assign to the new script resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
        ),
      ),
    ]),
  }),
)

export type CreateScriptInput = v.InferOutput<typeof CreateScriptInputSchema>

export const VpcPeeringAuthorizationSchema = v.pipe(
  v.partial(
    v.object({
      GameLiftAwsAccountId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
          ),
        ),
      ]),
      PeerVpcAwsAccountId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description("The authorization's peer VPC Amazon Web Services account ID."),
        ),
      ]),
      PeerVpcId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp indicating when this authorization was issued. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      ExpirationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp indicating when this authorization expires (24 hours after issuance). Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents an authorization for a VPC peering connection between the VPC for an Amazon GameLift fleet and another VPC on an account you have access to. This authorization must exist and be valid for the peering connection to be established. Authorizations are valid for 24 hours after they are issued.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type VpcPeeringAuthorization = v.InferOutput<typeof VpcPeeringAuthorizationSchema>

export const CreateVpcPeeringAuthorizationOutputSchema = v.partial(
  v.object({
    VpcPeeringAuthorization: v.intersect([
      VpcPeeringAuthorizationSchema,
      v.pipe(
        v.any(),
        v.description('Details on the requested VPC peering authorization, including expiration.'),
      ),
    ]),
  }),
)

export type CreateVpcPeeringAuthorizationOutput = v.InferOutput<
  typeof CreateVpcPeeringAuthorizationOutputSchema
>

export const CreateVpcPeeringAuthorizationInputSchema = v.object({
  GameLiftAwsAccountId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      ),
    ),
  ]),
  PeerVpcId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      ),
    ),
  ]),
})

export type CreateVpcPeeringAuthorizationInput = v.InferOutput<
  typeof CreateVpcPeeringAuthorizationInputSchema
>

export const CreateVpcPeeringConnectionOutputSchema = v.partial(v.object({}))

export type CreateVpcPeeringConnectionOutput = v.InferOutput<
  typeof CreateVpcPeeringConnectionOutputSchema
>

export const CreateVpcPeeringConnectionInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet. You can use either the fleet ID or ARN value. This tells Amazon GameLift which GameLift VPC to peer with. ',
      ),
    ),
  ]),
  PeerVpcAwsAccountId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the Amazon Web Services account with the VPC that you want to peer your Amazon GameLift fleet with. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      ),
    ),
  ]),
  PeerVpcId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      ),
    ),
  ]),
})

export type CreateVpcPeeringConnectionInput = v.InferOutput<
  typeof CreateVpcPeeringConnectionInputSchema
>

export const DeleteAliasInputSchema = v.object({
  AliasId: v.intersect([
    AliasIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier of the alias that you want to delete. You can use either the alias ID or ARN value.',
      ),
    ),
  ]),
})

export type DeleteAliasInput = v.InferOutput<typeof DeleteAliasInputSchema>

export const DeleteBuildInputSchema = v.object({
  BuildId: v.intersect([
    BuildIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the build to delete. You can use either the build ID or ARN value. ',
      ),
    ),
  ]),
})

export type DeleteBuildInput = v.InferOutput<typeof DeleteBuildInputSchema>

export const DeleteFleetInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
})

export type DeleteFleetInput = v.InferOutput<typeof DeleteFleetInputSchema>

export const DeleteFleetLocationsOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet that location attributes are being deleted for.',
        ),
      ),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
    LocationStates: v.intersect([
      LocationStateListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The remote locations that are being deleted, with each location status set to <code>DELETING</code>.',
        ),
      ),
    ]),
  }),
)

export type DeleteFleetLocationsOutput = v.InferOutput<typeof DeleteFleetLocationsOutputSchema>

export const DeleteFleetLocationsInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to delete locations for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Locations: v.intersect([
    LocationListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The list of fleet locations to delete. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      ),
    ),
  ]),
})

export type DeleteFleetLocationsInput = v.InferOutput<typeof DeleteFleetLocationsInputSchema>

export const DeleteGameServerGroupOutputSchema = v.partial(
  v.object({
    GameServerGroup: v.intersect([
      GameServerGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the deleted game server group resource, with status updated to <code>DELETE_SCHEDULED</code>. ',
        ),
      ),
    ]),
  }),
)

export type DeleteGameServerGroupOutput = v.InferOutput<typeof DeleteGameServerGroupOutputSchema>

export const GameServerGroupDeleteOptionSchema = v.picklist([
  'SAFE_DELETE',
  'FORCE_DELETE',
  'RETAIN',
])

export type GameServerGroupDeleteOption = v.InferOutput<typeof GameServerGroupDeleteOptionSchema>

export const DeleteGameServerGroupInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group. Use either the name or ARN value.',
      ),
    ),
  ]),
  DeleteOption: v.optional(
    v.intersect([
      GameServerGroupDeleteOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of delete to perform. Options include the following:</p> <ul> <li> <p> <code>SAFE_DELETE</code> – (default) Terminates the game server group and Amazon EC2 Auto Scaling group only when it has no game servers that are in <code>UTILIZED</code> status.</p> </li> <li> <p> <code>FORCE_DELETE</code> – Terminates the game server group, including all active game servers regardless of their utilization status, and the Amazon EC2 Auto Scaling group. </p> </li> <li> <p> <code>RETAIN</code> – Does a safe delete of the game server group but retains the Amazon EC2 Auto Scaling group as is.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type DeleteGameServerGroupInput = v.InferOutput<typeof DeleteGameServerGroupInputSchema>

export const DeleteGameSessionQueueOutputSchema = v.partial(v.object({}))

export type DeleteGameSessionQueueOutput = v.InferOutput<typeof DeleteGameSessionQueueOutputSchema>

export const GameSessionQueueNameOrArnSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-]+|^arn:.*:gamesessionqueue\/[a-zA-Z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type GameSessionQueueNameOrArn = v.InferOutput<typeof GameSessionQueueNameOrArnSchema>

export const DeleteGameSessionQueueInputSchema = v.object({
  Name: v.intersect([
    GameSessionQueueNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
      ),
    ),
  ]),
})

export type DeleteGameSessionQueueInput = v.InferOutput<typeof DeleteGameSessionQueueInputSchema>

export const DeleteLocationOutputSchema = v.partial(v.object({}))

export type DeleteLocationOutput = v.InferOutput<typeof DeleteLocationOutputSchema>

export const CustomLocationNameOrArnModelSchema = v.pipe(
  v.string(),
  v.regex(/^custom-[A-Za-z0-9\-]+|^arn:.*:location\/custom-\S+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type CustomLocationNameOrArnModel = v.InferOutput<typeof CustomLocationNameOrArnModelSchema>

export const DeleteLocationInputSchema = v.object({
  LocationName: v.intersect([
    CustomLocationNameOrArnModelSchema,
    v.pipe(v.any(), v.description('The location name of the custom location to be deleted.')),
  ]),
})

export type DeleteLocationInput = v.InferOutput<typeof DeleteLocationInputSchema>

export const DeleteMatchmakingConfigurationOutputSchema = v.partial(v.object({}))

export type DeleteMatchmakingConfigurationOutput = v.InferOutput<
  typeof DeleteMatchmakingConfigurationOutputSchema
>

export const MatchmakingConfigurationNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9-\.]*|^arn:.*:matchmakingconfiguration\/[a-zA-Z0-9-\.]*/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MatchmakingConfigurationName = v.InferOutput<typeof MatchmakingConfigurationNameSchema>

export const DeleteMatchmakingConfigurationInputSchema = v.object({
  Name: v.intersect([
    MatchmakingConfigurationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the matchmaking configuration. You can use either the configuration name or ARN value.',
      ),
    ),
  ]),
})

export type DeleteMatchmakingConfigurationInput = v.InferOutput<
  typeof DeleteMatchmakingConfigurationInputSchema
>

export const DeleteMatchmakingRuleSetOutputSchema = v.partial(v.object({}))

export type DeleteMatchmakingRuleSetOutput = v.InferOutput<
  typeof DeleteMatchmakingRuleSetOutputSchema
>

export const DeleteMatchmakingRuleSetInputSchema = v.object({
  Name: v.intersect([
    MatchmakingRuleSetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the matchmaking rule set to be deleted. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value.',
      ),
    ),
  ]),
})

export type DeleteMatchmakingRuleSetInput = v.InferOutput<
  typeof DeleteMatchmakingRuleSetInputSchema
>

export const DeleteScalingPolicyInputSchema = v.object({
  Name: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
      ),
    ),
  ]),
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
})

export type DeleteScalingPolicyInput = v.InferOutput<typeof DeleteScalingPolicyInputSchema>

export const DeleteScriptInputSchema = v.object({
  ScriptId: v.intersect([
    ScriptIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the Realtime script to delete. You can use either the script ID or ARN value.',
      ),
    ),
  ]),
})

export type DeleteScriptInput = v.InferOutput<typeof DeleteScriptInputSchema>

export const DeleteVpcPeeringAuthorizationOutputSchema = v.partial(v.object({}))

export type DeleteVpcPeeringAuthorizationOutput = v.InferOutput<
  typeof DeleteVpcPeeringAuthorizationOutputSchema
>

export const DeleteVpcPeeringAuthorizationInputSchema = v.object({
  GameLiftAwsAccountId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      ),
    ),
  ]),
  PeerVpcId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      ),
    ),
  ]),
})

export type DeleteVpcPeeringAuthorizationInput = v.InferOutput<
  typeof DeleteVpcPeeringAuthorizationInputSchema
>

export const DeleteVpcPeeringConnectionOutputSchema = v.partial(v.object({}))

export type DeleteVpcPeeringConnectionOutput = v.InferOutput<
  typeof DeleteVpcPeeringConnectionOutputSchema
>

export const DeleteVpcPeeringConnectionInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet. This fleet specified must match the fleet referenced in the VPC peering connection record. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  VpcPeeringConnectionId: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(v.any(), v.description('A unique identifier for a VPC peering connection.')),
  ]),
})

export type DeleteVpcPeeringConnectionInput = v.InferOutput<
  typeof DeleteVpcPeeringConnectionInputSchema
>

export const DeregisterComputeOutputSchema = v.partial(v.object({}))

export type DeregisterComputeOutput = v.InferOutput<typeof DeregisterComputeOutputSchema>

export const ComputeNameOrArnSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\-]+|^arn:.*:compute\/[a-zA-Z0-9\-]+/),
  v.maxCodePoints(1024),
)

export type ComputeNameOrArn = v.InferOutput<typeof ComputeNameOrArnSchema>

export const DeregisterComputeInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description('&gt;A unique identifier for the fleet the compute resource is registered to.'),
    ),
  ]),
  ComputeName: v.intersect([
    ComputeNameOrArnSchema,
    v.pipe(v.any(), v.description('The name of the compute resource you want to delete.')),
  ]),
})

export type DeregisterComputeInput = v.InferOutput<typeof DeregisterComputeInputSchema>

export const DeregisterGameServerInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group where the game server is running.',
      ),
    ),
  ]),
  GameServerId: v.intersect([
    GameServerIdSchema,
    v.pipe(
      v.any(),
      v.description('A custom string that uniquely identifies the game server to deregister.'),
    ),
  ]),
})

export type DeregisterGameServerInput = v.InferOutput<typeof DeregisterGameServerInputSchema>

export const DescribeAliasOutputSchema = v.partial(
  v.object({
    Alias: v.intersect([
      AliasSchema,
      v.pipe(v.any(), v.description('The requested alias resource.')),
    ]),
  }),
)

export type DescribeAliasOutput = v.InferOutput<typeof DescribeAliasOutputSchema>

export const DescribeAliasInputSchema = v.object({
  AliasId: v.intersect([
    AliasIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the fleet alias that you want to retrieve. You can use either the alias ID or ARN value. ',
      ),
    ),
  ]),
})

export type DescribeAliasInput = v.InferOutput<typeof DescribeAliasInputSchema>

export const DescribeBuildOutputSchema = v.partial(
  v.object({
    Build: v.intersect([
      BuildSchema,
      v.pipe(v.any(), v.description('Set of properties describing the requested build.')),
    ]),
  }),
)

export type DescribeBuildOutput = v.InferOutput<typeof DescribeBuildOutputSchema>

export const DescribeBuildInputSchema = v.object({
  BuildId: v.intersect([
    BuildIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the build to retrieve properties for. You can use either the build ID or ARN value. ',
      ),
    ),
  ]),
})

export type DescribeBuildInput = v.InferOutput<typeof DescribeBuildInputSchema>

export const ComputeNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ComputeName = v.InferOutput<typeof ComputeNameSchema>

export const ComputeArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.*:compute\/[a-zA-Z0-9\-]+/),
  v.maxCodePoints(1024),
)

export type ComputeArn = v.InferOutput<typeof ComputeArnSchema>

export const ComputeStatusSchema = v.picklist(['PENDING', 'ACTIVE', 'TERMINATING'])

export type ComputeStatus = v.InferOutput<typeof ComputeStatusSchema>

export const GameLiftServiceSdkEndpointOutputSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type GameLiftServiceSdkEndpointOutput = v.InferOutput<
  typeof GameLiftServiceSdkEndpointOutputSchema
>

export const ComputeSchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the fleet that the compute is registered to.'),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the fleet that the compute is registered to.',
          ),
        ),
      ]),
      ComputeName: v.intersect([
        ComputeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label that is associated with the compute resource registered to your fleet.',
          ),
        ),
      ]),
      ComputeArn: v.intersect([
        ComputeArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN that is assigned to the compute resource and uniquely identifies it. ARNs are unique across locations.',
          ),
        ),
      ]),
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
          ),
        ),
      ]),
      DnsName: v.intersect([
        DnsNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
          ),
        ),
      ]),
      ComputeStatus: v.intersect([
        ComputeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Current status of the compute. A compute must have an <code>ACTIVE</code> status to host game sessions.',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the custom location you added to the fleet that this compute resource resides in.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(v.any(), v.description('The type of operating system on your compute resource.')),
      ]),
      Type: v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compute type that the fleet uses. A fleet can use Anywhere compute resources that you own, or use managed Amazon EC2 instances.',
          ),
        ),
      ]),
      GameLiftServiceSdkEndpoint: v.intersect([
        GameLiftServiceSdkEndpointOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint connection details of the Amazon GameLift SDK endpoint that your game server connects to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Resources used to host your game servers. A compute resource can be managed Amazon GameLift Amazon EC2 instances or your own resources.',
  ),
)

export type Compute = v.InferOutput<typeof ComputeSchema>

export const DescribeComputeOutputSchema = v.partial(
  v.object({
    Compute: v.intersect([
      ComputeSchema,
      v.pipe(
        v.any(),
        v.description('The details of the compute resource you registered to the specified fleet.'),
      ),
    ]),
  }),
)

export type DescribeComputeOutput = v.InferOutput<typeof DescribeComputeOutputSchema>

export const DescribeComputeInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description('A unique identifier for the fleet the compute is registered to.'),
    ),
  ]),
  ComputeName: v.intersect([
    ComputeNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive label that is associated with the compute resource registered to your fleet.',
      ),
    ),
  ]),
})

export type DescribeComputeInput = v.InferOutput<typeof DescribeComputeInputSchema>

export const EC2InstanceLimitSchema = v.pipe(
  v.partial(
    v.object({
      EC2InstanceType: v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an Amazon EC2 instance type. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions. ',
          ),
        ),
      ]),
      CurrentInstances: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of instances for the specified type and location that are currently being used by the Amazon Web Services account. ',
          ),
        ),
      ]),
      InstanceLimit: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of instances that is allowed for the specified instance type and location.',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(
          v.any(),
          v.description('An Amazon Web Services Region code, such as <code>us-west-2</code>. '),
        ),
      ]),
    }),
  ),
  v.description(
    'The Amazon GameLift service limits for an Amazon EC2 instance type and current utilization. Amazon GameLift allows Amazon Web Services accounts a maximum number of instances, per instance type, per Amazon Web Services Region or location, for use with Amazon GameLift. You can request an limit increase for your account by using the <b>Service limits</b> page in the Amazon GameLift console.',
  ),
)

export type EC2InstanceLimit = v.InferOutput<typeof EC2InstanceLimitSchema>

export const EC2InstanceLimitListSchema = v.array(EC2InstanceLimitSchema)

export type EC2InstanceLimitList = v.InferOutput<typeof EC2InstanceLimitListSchema>

export const DescribeEC2InstanceLimitsOutputSchema = v.partial(
  v.object({
    EC2InstanceLimits: v.intersect([
      EC2InstanceLimitListSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of instances for the specified instance type.'),
      ),
    ]),
  }),
)

export type DescribeEC2InstanceLimitsOutput = v.InferOutput<
  typeof DescribeEC2InstanceLimitsOutputSchema
>

export const DescribeEC2InstanceLimitsInputSchema = v.partial(
  v.object({
    EC2InstanceType: v.intersect([
      EC2InstanceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of an Amazon EC2 instance type that is supported in Amazon GameLift. A fleet instance type determines the computing resources of each instance in the fleet, including CPU, memory, storage, and networking capacity. Do not specify a value for this parameter to retrieve limits for all instance types.',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a remote location to request instance limits for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
        ),
      ),
    ]),
  }),
)

export type DescribeEC2InstanceLimitsInput = v.InferOutput<
  typeof DescribeEC2InstanceLimitsInputSchema
>

export const FleetAttributesListSchema = v.array(FleetAttributesSchema)

export type FleetAttributesList = v.InferOutput<typeof FleetAttributesListSchema>

export const DescribeFleetAttributesOutputSchema = v.partial(
  v.object({
    FleetAttributes: v.intersect([
      FleetAttributesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects containing attribute metadata for each requested fleet ID. Attribute objects are returned only for fleets that currently exist.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAttributesOutput = v.InferOutput<
  typeof DescribeFleetAttributesOutputSchema
>

export const FleetIdOrArnListSchema = v.pipe(v.array(FleetIdOrArnSchema), v.minLength(1))

export type FleetIdOrArnList = v.InferOutput<typeof FleetIdOrArnListSchema>

export const DescribeFleetAttributesInputSchema = v.partial(
  v.object({
    FleetIds: v.intersect([
      FleetIdOrArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetAttributesInput = v.InferOutput<typeof DescribeFleetAttributesInputSchema>

export const EC2InstanceCountsSchema = v.pipe(
  v.partial(
    v.object({
      DESIRED: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Ideal number of active instances. GameLift will always try to maintain the desired number of instances. Capacity is scaled up or down by changing the desired instances. ',
          ),
        ),
      ]),
      MINIMUM: v.intersect([
        WholeNumberSchema,
        v.pipe(v.any(), v.description('The minimum instance count value allowed.')),
      ]),
      MAXIMUM: v.intersect([
        WholeNumberSchema,
        v.pipe(v.any(), v.description('The maximum instance count value allowed.')),
      ]),
      PENDING: v.intersect([
        WholeNumberSchema,
        v.pipe(v.any(), v.description('Number of instances that are starting but not yet active.')),
      ]),
      ACTIVE: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description('Actual number of instances that are ready to host game sessions.'),
        ),
      ]),
      IDLE: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of active instances that are not currently hosting a game session.',
          ),
        ),
      ]),
      TERMINATING: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            "Number of instances that are no longer active but haven't yet been terminated.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Resource capacity settings. Fleet capacity is measured in Amazon EC2 instances. Pending and terminating counts are non-zero when the fleet capacity is adjusting to a scaling event or if access to resources is temporarily affected.',
  ),
)

export type EC2InstanceCounts = v.InferOutput<typeof EC2InstanceCountsSchema>

export const FleetCapacitySchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the fleet associated with the location.'),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          ),
        ),
      ]),
      InstanceType: v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon EC2 instance type that is used for all instances in a fleet. The instance type determines the computing resources in use, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
          ),
        ),
      ]),
      InstanceCounts: EC2InstanceCountsSchema,
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fleet location for the instance count information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Current resource capacity settings in a specified fleet or location. The location value might refer to a fleet\'s remote location or its home Region. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetCapacity.html">DescribeFleetCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html">DescribeFleetLocationCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html">UpdateFleetCapacity</a> </p>',
  ),
)

export type FleetCapacity = v.InferOutput<typeof FleetCapacitySchema>

export const FleetCapacityListSchema = v.array(FleetCapacitySchema)

export type FleetCapacityList = v.InferOutput<typeof FleetCapacityListSchema>

export const DescribeFleetCapacityOutputSchema = v.partial(
  v.object({
    FleetCapacity: v.intersect([
      FleetCapacityListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects that contains capacity information for each requested fleet ID. Capacity objects are returned only for fleets that currently exist.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetCapacityOutput = v.InferOutput<typeof DescribeFleetCapacityOutputSchema>

export const DescribeFleetCapacityInputSchema = v.partial(
  v.object({
    FleetIds: v.intersect([
      FleetIdOrArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetCapacityInput = v.InferOutput<typeof DescribeFleetCapacityInputSchema>

export const EventCodeSchema = v.picklist([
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
])

export type EventCode = v.InferOutput<typeof EventCodeSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      EventId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(v.any(), v.description('A unique identifier for a fleet event.')),
      ]),
      ResourceId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for an event resource, such as a fleet ID.'),
        ),
      ]),
      EventCode: v.intersect([
        EventCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of event being logged. </p> <p> <b>Fleet state transition events:</b> </p> <ul> <li> <p>FLEET_CREATED -- A fleet resource was successfully created with a status of <code>NEW</code>. Event messaging includes the fleet ID.</p> </li> <li> <p>FLEET_STATE_DOWNLOADING -- Fleet status changed from <code>NEW</code> to <code>DOWNLOADING</code>. The compressed build has started downloading to a fleet instance for installation.</p> </li> <li> <p>FLEET_STATE_VALIDATING -- Fleet status changed from <code>DOWNLOADING</code> to <code>VALIDATING</code>. Amazon GameLift has successfully downloaded the build and is now validating the build files.</p> </li> <li> <p>FLEET_STATE_BUILDING -- Fleet status changed from <code>VALIDATING</code> to <code>BUILDING</code>. Amazon GameLift has successfully verified the build files and is now running the installation scripts.</p> </li> <li> <p>FLEET_STATE_ACTIVATING -- Fleet status changed from <code>BUILDING</code> to <code>ACTIVATING</code>. Amazon GameLift is trying to launch an instance and test the connectivity between the build and the Amazon GameLift Service via the Server SDK.</p> </li> <li> <p>FLEET_STATE_ACTIVE -- The fleet's status changed from <code>ACTIVATING</code> to <code>ACTIVE</code>. The fleet is now ready to host game sessions.</p> </li> <li> <p>FLEET_STATE_ERROR -- The Fleet's status changed to <code>ERROR</code>. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>Fleet creation events (ordered by fleet creation activity):</b> </p> <ul> <li> <p>FLEET_BINARY_DOWNLOAD_FAILED -- The build failed to download to the fleet instance.</p> </li> <li> <p>FLEET_CREATION_EXTRACTING_BUILD -- The game server build was successfully downloaded to an instance, and the build files are now being extracted from the uploaded build and saved to an instance. Failure at this stage prevents a fleet from moving to ACTIVE status. Logs for this stage display a list of the files that are extracted and saved on the instance. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_RUNNING_INSTALLER -- The game server build files were successfully extracted, and the GameLift is now running the build's install script (if one is included). Failure in this stage prevents a fleet from moving to ACTIVE status. Logs for this stage list the installation steps and whether or not the install completed successfully. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_VALIDATING_RUNTIME_CONFIG -- The build process was successful, and the GameLift is now verifying that the game server launch paths, which are specified in the fleet's runtime configuration, exist. If any listed launch path exists, Amazon GameLift tries to launch a game server process and waits for the process to report ready. Failures in this stage prevent a fleet from moving to <code>ACTIVE</code> status. Logs for this stage list the launch paths in the runtime configuration and indicate whether each is found. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND -- Validation of the runtime configuration failed because the executable specified in a launch path does not exist on the instance.</p> </li> <li> <p>FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE -- Validation of the runtime configuration failed because the executable specified in a launch path failed to run on the fleet instance.</p> </li> <li> <p>FLEET_VALIDATION_TIMED_OUT -- Validation of the fleet at the end of creation timed out. Try fleet creation again.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED -- The fleet failed to successfully complete one of the steps in the fleet activation process. This event code indicates that the game build was successfully downloaded to a fleet instance, built, and validated, but was not able to start a server process. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html#fleets-creating-debug-creation\">Debug Fleet Creation Issues</a>.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED_NO_INSTANCES -- Fleet creation was not able to obtain any instances based on the input fleet attributes. Try again at a different time or choose a different combination of fleet attributes such as fleet type, instance type, etc.</p> </li> <li> <p>FLEET_INITIALIZATION_FAILED -- A generic exception occurred during fleet creation. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>VPC peering events:</b> </p> <ul> <li> <p>FLEET_VPC_PEERING_SUCCEEDED -- A VPC peering connection has been established between the VPC for an Amazon GameLift fleet and a VPC in your Amazon Web Services account.</p> </li> <li> <p>FLEET_VPC_PEERING_FAILED -- A requested VPC peering connection has failed. Event details and status information provide additional detail. A common reason for peering failure is that the two VPCs have overlapping CIDR blocks of IPv4 addresses. To resolve this, change the CIDR block for the VPC in your Amazon Web Services account. For more information on VPC peering failures, see <a href=\"https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html\">https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html</a> </p> </li> <li> <p>FLEET_VPC_PEERING_DELETED -- A VPC peering connection has been successfully deleted.</p> </li> </ul> <p> <b>Spot instance events:</b> </p> <ul> <li> <p> INSTANCE_INTERRUPTED -- A spot instance was interrupted by EC2 with a two-minute notification.</p> </li> </ul> <p> <b>Server process events:</b> </p> <ul> <li> <p>SERVER_PROCESS_INVALID_PATH -- The game server executable or script could not be found based on the Fleet runtime configuration. Check that the launch path is correct based on the operating system of the Fleet.</p> </li> <li> <p>SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT -- The server process did not call InitSDK() within the time expected. Check your game session log to see why InitSDK() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_READY_TIMEOUT -- The server process did not call ProcessReady() within the time expected after calling InitSDK(). Check your game session log to see why ProcessReady() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_CRASHED -- The server process exited without calling ProcessEnding(). Check your game session log to see why ProcessEnding() was not called.</p> </li> <li> <p>SERVER_PROCESS_TERMINATED_UNHEALTHY -- The server process did not report a valid health check for too long and was therefore terminated by GameLift. Check your game session log to see if the thread became stuck processing a synchronous task for too long.</p> </li> <li> <p>SERVER_PROCESS_FORCE_TERMINATED -- The server process did not exit cleanly after OnProcessTerminate() was sent within the time expected. Check your game session log to see why termination took longer than expected.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_EXIT_TIMEOUT -- The server process did not exit cleanly within the time expected after calling ProcessEnding(). Check your game session log to see why termination took longer than expected.</p> </li> </ul> <p> <b>Game session events:</b> </p> <ul> <li> <p>GAME_SESSION_ACTIVATION_TIMEOUT -- GameSession failed to activate within the expected time. Check your game session log to see why ActivateGameSession() took longer to complete than expected.</p> </li> </ul> <p> <b>Other fleet events:</b> </p> <ul> <li> <p>FLEET_SCALING_EVENT -- A change was made to the fleet's capacity settings (desired instances, minimum/maximum scaling limits). Event messaging includes the new capacity settings.</p> </li> <li> <p>FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED -- A change was made to the fleet's game session protection policy setting. Event messaging includes both the old and new policy setting. </p> </li> <li> <p>FLEET_DELETED -- A request to delete a fleet was initiated.</p> </li> <li> <p> GENERIC_EVENT -- An unspecified event has occurred.</p> </li> </ul>",
          ),
        ),
      ]),
      Message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('Additional information related to the event.')),
      ]),
      EventTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp indicating when this event occurred. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      PreSignedLogUrl: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Location of stored logs with additional detail that is related to the event. This is useful for debugging issues. The URL is valid for 15 minutes. You can also access fleet creation logs through the Amazon GameLift console.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Log entry describing an event that involves Amazon GameLift resources (such as a fleet). In addition to tracking activity, event codes and messages can provide additional information for troubleshooting and debugging problems.',
  ),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.array(EventSchema)

export type EventList = v.InferOutput<typeof EventListSchema>

export const DescribeFleetEventsOutputSchema = v.partial(
  v.object({
    Events: v.intersect([
      EventListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects containing event log entries for the specified fleet.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetEventsOutput = v.InferOutput<typeof DescribeFleetEventsOutputSchema>

export const DescribeFleetEventsInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  StartTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
        ),
      ),
    ]),
  ),
  EndTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  ),
})

export type DescribeFleetEventsInput = v.InferOutput<typeof DescribeFleetEventsInputSchema>

export const LocationUpdateStatusSchema = v.literal('PENDING_UPDATE')

export type LocationUpdateStatus = v.InferOutput<typeof LocationUpdateStatusSchema>

export const LocationAttributesSchema = v.pipe(
  v.partial(
    v.object({
      LocationState: v.intersect([
        LocationStateSchema,
        v.pipe(v.any(), v.description('A fleet location and its current life-cycle state.')),
      ]),
      StoppedActions: v.intersect([
        FleetActionListSchema,
        v.pipe(
          v.any(),
          v.description('A list of fleet actions that have been suspended in the fleet location.'),
        ),
      ]),
      UpdateStatus: v.intersect([
        LocationUpdateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of fleet activity updates to the location. The status <code>PENDING_UPDATE</code> indicates that <code>StopFleetActions</code> or <code>StartFleetActions</code> has been requested but the update has not yet been completed for the location.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details about a location in a multi-location fleet.'),
)

export type LocationAttributes = v.InferOutput<typeof LocationAttributesSchema>

export const LocationAttributesListSchema = v.array(LocationAttributesSchema)

export type LocationAttributesList = v.InferOutput<typeof LocationAttributesListSchema>

export const DescribeFleetLocationAttributesOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet that location attributes were requested for.',
        ),
      ),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
    LocationAttributes: v.intersect([
      LocationAttributesListSchema,
      v.pipe(
        v.any(),
        v.description(" Location-specific information on the requested fleet's remote locations."),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetLocationAttributesOutput = v.InferOutput<
  typeof DescribeFleetLocationAttributesOutputSchema
>

export const DescribeFleetLocationAttributesInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Locations: v.optional(
    v.intersect([
      LocationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This limit is not currently enforced.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  ),
})

export type DescribeFleetLocationAttributesInput = v.InferOutput<
  typeof DescribeFleetLocationAttributesInputSchema
>

export const DescribeFleetLocationCapacityOutputSchema = v.partial(
  v.object({
    FleetCapacity: v.intersect([
      FleetCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'Resource capacity information for the requested fleet location. Capacity objects are returned only for fleets and locations that currently exist.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetLocationCapacityOutput = v.InferOutput<
  typeof DescribeFleetLocationCapacityOutputSchema
>

export const DescribeFleetLocationCapacityInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to request location capacity for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Location: v.intersect([
    LocationStringModelSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fleet location to retrieve capacity information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      ),
    ),
  ]),
})

export type DescribeFleetLocationCapacityInput = v.InferOutput<
  typeof DescribeFleetLocationCapacityInputSchema
>

export const FleetUtilizationSchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the fleet associated with the location.'),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          ),
        ),
      ]),
      ActiveServerProcessCount: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of server processes in <code>ACTIVE</code> status that are currently running across all instances in the fleet location. ',
          ),
        ),
      ]),
      ActiveGameSessionCount: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of active game sessions that are currently being hosted across all instances in the fleet location.',
          ),
        ),
      ]),
      CurrentPlayerSessionCount: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of active player sessions that are currently being hosted across all instances in the fleet location.',
          ),
        ),
      ]),
      MaximumPlayerSessionCount: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of players allowed across all game sessions that are currently being hosted across all instances in the fleet location.',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fleet location for the fleet utilization information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Current resource utilization statistics in a specified fleet or location. The location value might refer to a fleet's remote location or its home Region.</p> <p> <b>Related actions</b> </p>",
  ),
)

export type FleetUtilization = v.InferOutput<typeof FleetUtilizationSchema>

export const DescribeFleetLocationUtilizationOutputSchema = v.partial(
  v.object({
    FleetUtilization: v.intersect([
      FleetUtilizationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Utilization information for the requested fleet location. Utilization objects are returned only for fleets and locations that currently exist.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetLocationUtilizationOutput = v.InferOutput<
  typeof DescribeFleetLocationUtilizationOutputSchema
>

export const DescribeFleetLocationUtilizationInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to request location utilization for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Location: v.intersect([
    LocationStringModelSchema,
    v.pipe(
      v.any(),
      v.description(
        'The fleet location to retrieve utilization information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      ),
    ),
  ]),
})

export type DescribeFleetLocationUtilizationInput = v.InferOutput<
  typeof DescribeFleetLocationUtilizationInputSchema
>

export const DescribeFleetPortSettingsOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the fleet that was requested. ')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
    InboundPermissions: v.intersect([
      IpPermissionsListSchema,
      v.pipe(v.any(), v.description('The port settings for the requested fleet ID.')),
    ]),
    UpdateStatus: v.intersect([
      LocationUpdateStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The current status of updates to the fleet's port settings in the requested fleet location. A status of <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
        ),
      ),
    ]),
    Location: v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The requested fleet location, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetPortSettingsOutput = v.InferOutput<
  typeof DescribeFleetPortSettingsOutputSchema
>

export const DescribeFleetPortSettingsInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to retrieve port settings for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A remote location to check for status of port setting updates. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>.',
        ),
      ),
    ]),
  ),
})

export type DescribeFleetPortSettingsInput = v.InferOutput<
  typeof DescribeFleetPortSettingsInputSchema
>

export const FleetUtilizationListSchema = v.array(FleetUtilizationSchema)

export type FleetUtilizationList = v.InferOutput<typeof FleetUtilizationListSchema>

export const DescribeFleetUtilizationOutputSchema = v.partial(
  v.object({
    FleetUtilization: v.intersect([
      FleetUtilizationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects containing utilization information for each requested fleet ID. Utilization objects are returned only for fleets that currently exist.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetUtilizationOutput = v.InferOutput<
  typeof DescribeFleetUtilizationOutputSchema
>

export const DescribeFleetUtilizationInputSchema = v.partial(
  v.object({
    FleetIds: v.intersect([
      FleetIdOrArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        ),
      ),
    ]),
  }),
)

export type DescribeFleetUtilizationInput = v.InferOutput<
  typeof DescribeFleetUtilizationInputSchema
>

export const DescribeGameServerOutputSchema = v.partial(
  v.object({
    GameServer: v.intersect([
      GameServerSchema,
      v.pipe(v.any(), v.description('Object that describes the requested game server.')),
    ]),
  }),
)

export type DescribeGameServerOutput = v.InferOutput<typeof DescribeGameServerOutputSchema>

export const DescribeGameServerInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group where the game server is running.',
      ),
    ),
  ]),
  GameServerId: v.intersect([
    GameServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A custom string that uniquely identifies the game server information to be retrieved.',
      ),
    ),
  ]),
})

export type DescribeGameServerInput = v.InferOutput<typeof DescribeGameServerInputSchema>

export const DescribeGameServerGroupOutputSchema = v.partial(
  v.object({
    GameServerGroup: v.intersect([
      GameServerGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object with the property settings for the requested game server group resource. ',
        ),
      ),
    ]),
  }),
)

export type DescribeGameServerGroupOutput = v.InferOutput<
  typeof DescribeGameServerGroupOutputSchema
>

export const DescribeGameServerGroupInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group. Use either the name or ARN value.',
      ),
    ),
  ]),
})

export type DescribeGameServerGroupInput = v.InferOutput<typeof DescribeGameServerGroupInputSchema>

export const GameServerInstanceStatusSchema = v.picklist(['ACTIVE', 'DRAINING', 'SPOT_TERMINATING'])

export type GameServerInstanceStatus = v.InferOutput<typeof GameServerInstanceStatusSchema>

export const GameServerInstanceSchema = v.pipe(
  v.partial(
    v.object({
      GameServerGroupName: v.intersect([
        GameServerGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A developer-defined identifier for the game server group that includes the game server instance. The name is unique for each Region in each Amazon Web Services account.',
          ),
        ),
      ]),
      GameServerGroupArn: v.intersect([
        GameServerGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'A generated unique identifier for the game server group that includes the game server instance. ',
          ),
        ),
      ]),
      InstanceId: v.intersect([
        GameServerInstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
          ),
        ),
      ]),
      InstanceStatus: v.intersect([
        GameServerInstanceStatusSchema,
        v.pipe(v.any(), v.description('Current status of the game server instance')),
      ]),
    }),
  ),
  v.description(
    '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p> Additional properties, including status, that describe an EC2 instance in a game server group. Instance configurations are set with game server group properties (see <code>DescribeGameServerGroup</code> and with the EC2 launch template that was used when creating the game server group. </p> <p>Retrieve game server instances for a game server group by calling <code>DescribeGameServerInstances</code>. </p>',
  ),
)

export type GameServerInstance = v.InferOutput<typeof GameServerInstanceSchema>

export const GameServerInstancesSchema = v.array(GameServerInstanceSchema)

export type GameServerInstances = v.InferOutput<typeof GameServerInstancesSchema>

export const DescribeGameServerInstancesOutputSchema = v.partial(
  v.object({
    GameServerInstances: v.intersect([
      GameServerInstancesSchema,
      v.pipe(v.any(), v.description('The collection of requested game server instances.')),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeGameServerInstancesOutput = v.InferOutput<
  typeof DescribeGameServerInstancesOutputSchema
>

export const GameServerInstanceIdsSchema = v.pipe(
  v.array(GameServerInstanceIdSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type GameServerInstanceIds = v.InferOutput<typeof GameServerInstanceIdsSchema>

export const DescribeGameServerInstancesInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group. Use either the name or ARN value.',
      ),
    ),
  ]),
  InstanceIds: v.optional(
    v.intersect([
      GameServerInstanceIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  ),
})

export type DescribeGameServerInstancesInput = v.InferOutput<
  typeof DescribeGameServerInstancesInputSchema
>

export const GameSessionDetailSchema = v.pipe(
  v.partial(
    v.object({
      GameSession: v.intersect([
        GameSessionSchema,
        v.pipe(v.any(), v.description('Object that describes a game session.')),
      ]),
      ProtectionPolicy: v.intersect([
        ProtectionPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Current status of protection for the game session.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description("A game session's properties plus the protection policy currently in force."),
)

export type GameSessionDetail = v.InferOutput<typeof GameSessionDetailSchema>

export const GameSessionDetailListSchema = v.array(GameSessionDetailSchema)

export type GameSessionDetailList = v.InferOutput<typeof GameSessionDetailListSchema>

export const DescribeGameSessionDetailsOutputSchema = v.partial(
  v.object({
    GameSessionDetails: v.intersect([
      GameSessionDetailListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of properties for each game session that matches the request.'),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeGameSessionDetailsOutput = v.InferOutput<
  typeof DescribeGameSessionDetailsOutputSchema
>

export const DescribeGameSessionDetailsInputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can use either the fleet ID or ARN value.',
        ),
      ),
    ]),
    GameSessionId: v.intersect([
      ArnStringModelSchema,
      v.pipe(v.any(), v.description('A unique identifier for the game session to retrieve. ')),
    ]),
    AliasId: v.intersect([
      AliasIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the alias associated with the fleet to retrieve all game sessions for. You can use either the alias ID or ARN value.',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          "A fleet location to get game session details for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        ),
      ),
    ]),
    StatusFilter: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Game session status to filter results on. Possible game session statuses include <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code> and <code>TERMINATING</code> (the last two are transitory). ',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type DescribeGameSessionDetailsInput = v.InferOutput<
  typeof DescribeGameSessionDetailsInputSchema
>

export const GameSessionPlacementStateSchema = v.picklist([
  'PENDING',
  'FULFILLED',
  'CANCELLED',
  'TIMED_OUT',
  'FAILED',
])

export type GameSessionPlacementState = v.InferOutput<typeof GameSessionPlacementStateSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const PlayerLatencySchema = v.pipe(
  v.partial(
    v.object({
      PlayerId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for a player associated with the latency data.'),
        ),
      ]),
      RegionIdentifier: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description('Name of the Region that is associated with the latency value.'),
        ),
      ]),
      LatencyInMilliseconds: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amount of time that represents the time lag experienced by the player when connected to the specified Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Regional latency information for a player, used when requesting a new game session. This value indicates the amount of time lag that exists when the player is connected to a fleet in the specified Region. The relative difference between a player's latency values for multiple Regions are used to determine which fleets are best suited to place a new game session for the player. ",
  ),
)

export type PlayerLatency = v.InferOutput<typeof PlayerLatencySchema>

export const PlayerLatencyListSchema = v.array(PlayerLatencySchema)

export type PlayerLatencyList = v.InferOutput<typeof PlayerLatencyListSchema>

export const PlacedPlayerSessionSchema = v.pipe(
  v.partial(
    v.object({
      PlayerId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for a player that is associated with this player session.',
          ),
        ),
      ]),
      PlayerSessionId: v.intersect([
        PlayerSessionIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for a player session.')),
      ]),
    }),
  ),
  v.description(
    'Information about a player session. This object contains only the player ID and player session ID. To retrieve full details on a player session, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribePlayerSessions.html">DescribePlayerSessions</a> with the player session ID.',
  ),
)

export type PlacedPlayerSession = v.InferOutput<typeof PlacedPlayerSessionSchema>

export const PlacedPlayerSessionListSchema = v.array(PlacedPlayerSessionSchema)

export type PlacedPlayerSessionList = v.InferOutput<typeof PlacedPlayerSessionListSchema>

export const GameSessionPlacementSchema = v.pipe(
  v.partial(
    v.object({
      PlacementId: v.intersect([
        IdStringModelSchema,
        v.pipe(v.any(), v.description('A unique identifier for a game session placement.')),
      ]),
      GameSessionQueueName: v.intersect([
        GameSessionQueueNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
          ),
        ),
      ]),
      Status: v.intersect([
        GameSessionPlacementStateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Current status of the game session placement request.</p> <ul> <li> <p> <b>PENDING</b> -- The placement request is currently in the queue waiting to be processed.</p> </li> <li> <p> <b>FULFILLED</b> -- A new game session and player sessions (if requested) have been successfully created. Values for <i>GameSessionArn</i> and <i>GameSessionRegion</i> are available. </p> </li> <li> <p> <b>CANCELLED</b> -- The placement request was canceled.</p> </li> <li> <p> <b>TIMED_OUT</b> -- A new game session was not successfully created before the time limit expired. You can resubmit the placement request as needed.</p> </li> <li> <p> <b>FAILED</b> -- Amazon GameLift is not able to complete the process of placing the game session. Common reasons are the game session terminated before the placement process was completed, or an unexpected internal error.</p> </li> </ul>',
          ),
        ),
      ]),
      GameProperties: v.intersect([
        GamePropertyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          ),
        ),
      ]),
      MaximumPlayerSessionCount: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of players that can be connected simultaneously to the game session.',
          ),
        ),
      ]),
      GameSessionName: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
          ),
        ),
      ]),
      GameSessionId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the game session. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
          ),
        ),
      ]),
      GameSessionArn: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for the game session created by this placement request. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). This identifier is unique across all Regions. You can use this value as a <code>GameSessionId</code> value as needed.',
          ),
        ),
      ]),
      GameSessionRegion: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the Region where the game session created by this placement request is running. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
          ),
        ),
      ]),
      PlayerLatencies: v.intersect([
        PlayerLatencyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp indicating when this request was placed in the queue. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp indicating when this request was completed, canceled, or timed out.',
          ),
        ),
      ]),
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). ',
          ),
        ),
      ]),
      DnsName: v.intersect([
        DnsNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          ),
        ),
      ]),
      Port: v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
          ),
        ),
      ]),
      PlacedPlayerSessions: v.intersect([
        PlacedPlayerSessionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of information on player sessions created in response to the game session placement request. These player sessions are created only once a new game session is successfully placed (placement status is <code>FULFILLED</code>). This information includes the player ID (as provided in the placement request) and the corresponding player session ID.',
          ),
        ),
      ]),
      GameSessionData: v.intersect([
        LargeGameSessionDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          ),
        ),
      ]),
      MatchmakerData: v.intersect([
        MatchmakerDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information on the matchmaking process for this game. Data is in JSON syntax, formatted as a string. It identifies the matchmaking configuration used to create the match, and contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'This object includes the full details of the original request plus the current status and start/end time stamps.',
  ),
)

export type GameSessionPlacement = v.InferOutput<typeof GameSessionPlacementSchema>

export const DescribeGameSessionPlacementOutputSchema = v.partial(
  v.object({
    GameSessionPlacement: v.intersect([
      GameSessionPlacementSchema,
      v.pipe(v.any(), v.description('Object that describes the requested game session placement.')),
    ]),
  }),
)

export type DescribeGameSessionPlacementOutput = v.InferOutput<
  typeof DescribeGameSessionPlacementOutputSchema
>

export const DescribeGameSessionPlacementInputSchema = v.object({
  PlacementId: v.intersect([
    IdStringModelSchema,
    v.pipe(v.any(), v.description('A unique identifier for a game session placement to retrieve.')),
  ]),
})

export type DescribeGameSessionPlacementInput = v.InferOutput<
  typeof DescribeGameSessionPlacementInputSchema
>

export const GameSessionQueueListSchema = v.array(GameSessionQueueSchema)

export type GameSessionQueueList = v.InferOutput<typeof GameSessionQueueListSchema>

export const DescribeGameSessionQueuesOutputSchema = v.partial(
  v.object({
    GameSessionQueues: v.intersect([
      GameSessionQueueListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of objects that describe the requested game session queues.'),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeGameSessionQueuesOutput = v.InferOutput<
  typeof DescribeGameSessionQueuesOutputSchema
>

export const GameSessionQueueNameOrArnListSchema = v.array(GameSessionQueueNameOrArnSchema)

export type GameSessionQueueNameOrArnList = v.InferOutput<
  typeof GameSessionQueueNameOrArnListSchema
>

export const DescribeGameSessionQueuesInputSchema = v.partial(
  v.object({
    Names: v.intersect([
      GameSessionQueueNameOrArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. You can request up to 50 results.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type DescribeGameSessionQueuesInput = v.InferOutput<
  typeof DescribeGameSessionQueuesInputSchema
>

export const GameSessionListSchema = v.array(GameSessionSchema)

export type GameSessionList = v.InferOutput<typeof GameSessionListSchema>

export const DescribeGameSessionsOutputSchema = v.partial(
  v.object({
    GameSessions: v.intersect([
      GameSessionListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of properties for each game session that matches the request.'),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeGameSessionsOutput = v.InferOutput<typeof DescribeGameSessionsOutputSchema>

export const DescribeGameSessionsInputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet to retrieve game sessions for. You can use either the fleet ID or ARN value. ',
        ),
      ),
    ]),
    GameSessionId: v.intersect([
      ArnStringModelSchema,
      v.pipe(v.any(), v.description('A unique identifier for the game session to retrieve. ')),
    ]),
    AliasId: v.intersect([
      AliasIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the alias associated with the fleet to retrieve game sessions for. You can use either the alias ID or ARN value.',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          "A fleet location to get game sessions for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        ),
      ),
    ]),
    StatusFilter: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Game session status to filter results on. You can filter on the following states: <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code>, and <code>TERMINATING</code>. The last two are transitory and used for only very brief periods of time. ',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type DescribeGameSessionsInput = v.InferOutput<typeof DescribeGameSessionsInputSchema>

export const InstanceIdSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9\.-]+/))

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const InstanceStatusSchema = v.picklist(['PENDING', 'ACTIVE', 'TERMINATING'])

export type InstanceStatus = v.InferOutput<typeof InstanceStatusSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the fleet that the instance is in.'),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          ),
        ),
      ]),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the instance.')),
      ]),
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('IP address that is assigned to the instance.')),
      ]),
      DnsName: v.intersect([
        DnsNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          ),
        ),
      ]),
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(v.any(), v.description('Operating system that is running on this instance. ')),
      ]),
      Type: v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon EC2 instance type that defines the computing resources of this instance. ',
          ),
        ),
      ]),
      Status: v.intersect([
        InstanceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Current status of the instance. Possible statuses include the following:</p> <ul> <li> <p> <b>PENDING</b> -- The instance is in the process of being created and launching server processes as defined in the fleet's run-time configuration. </p> </li> <li> <p> <b>ACTIVE</b> -- The instance has been successfully created and at least one server process has successfully launched and reported back to Amazon GameLift that it is ready to host a game session. The instance is now considered ready to host game sessions. </p> </li> <li> <p> <b>TERMINATING</b> -- The instance is in the process of shutting down. This may happen to reduce capacity during a scaling down event or to recycle resources in the event of a problem.</p> </li> </ul>",
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fleet location of the instance, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents an EC2 instance of virtual computing resources that hosts one or more game servers. In Amazon GameLift, a fleet can contain zero or more instances.</p> <p> <b>Related actions</b> </p>',
  ),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstanceListSchema = v.array(InstanceSchema)

export type InstanceList = v.InferOutput<typeof InstanceListSchema>

export const DescribeInstancesOutputSchema = v.partial(
  v.object({
    Instances: v.intersect([
      InstanceListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of objects containing properties for each instance returned.'),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeInstancesOutput = v.InferOutput<typeof DescribeInstancesOutputSchema>

export const DescribeInstancesInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  InstanceId: v.optional(
    v.intersect([
      InstanceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  ),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
        ),
      ),
    ]),
  ),
})

export type DescribeInstancesInput = v.InferOutput<typeof DescribeInstancesInputSchema>

export const MatchmakingConfigurationStatusSchema = v.picklist([
  'CANCELLED',
  'COMPLETED',
  'FAILED',
  'PLACING',
  'QUEUED',
  'REQUIRES_ACCEPTANCE',
  'SEARCHING',
  'TIMED_OUT',
])

export type MatchmakingConfigurationStatus = v.InferOutput<
  typeof MatchmakingConfigurationStatusSchema
>

export const StringModelSchema = v.string()

export type StringModel = v.InferOutput<typeof StringModelSchema>

export const PlayerAttributeStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type PlayerAttributeString = v.InferOutput<typeof PlayerAttributeStringSchema>

export const DoubleObjectSchema = v.number()

export type DoubleObject = v.InferOutput<typeof DoubleObjectSchema>

export const PlayerAttributeStringListSchema = v.array(PlayerAttributeStringSchema)

export type PlayerAttributeStringList = v.InferOutput<typeof PlayerAttributeStringListSchema>

export const PlayerAttributeStringDoubleMapSchema = v.record(v.string(), DoubleObjectSchema)

export type PlayerAttributeStringDoubleMap = v.InferOutput<
  typeof PlayerAttributeStringDoubleMapSchema
>

export const AttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      S: v.intersect([
        PlayerAttributeStringSchema,
        v.pipe(
          v.any(),
          v.description('For single string values. Maximum string length is 100 characters.'),
        ),
      ]),
      N: v.intersect([
        DoubleObjectSchema,
        v.pipe(v.any(), v.description('For number values, expressed as double.')),
      ]),
      SL: v.intersect([
        PlayerAttributeStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a list of up to 100 strings. Maximum length for each string is 100 characters. Duplicate values are not recognized; all occurrences of the repeated value after the first of a repeated value are ignored.',
          ),
        ),
      ]),
      SDM: v.intersect([
        PlayerAttributeStringDoubleMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'For a map of up to 10 data type:value pairs. Maximum length for each string value is 100 characters. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Values for use in player attribute key-value pairs. This object lets you specify an attribute value using any of the valid data types: string, number, string array, or data map. Each <code>AttributeValue</code> object can use only one of the available properties.',
  ),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const PlayerAttributeMapSchema = v.record(v.string(), AttributeValueSchema)

export type PlayerAttributeMap = v.InferOutput<typeof PlayerAttributeMapSchema>

export const LatencyMapSchema = v.record(v.string(), PositiveIntegerSchema)

export type LatencyMap = v.InferOutput<typeof LatencyMapSchema>

export const PlayerSchema = v.pipe(
  v.partial(
    v.object({
      PlayerId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(v.any(), v.description('A unique identifier for a player')),
      ]),
      PlayerAttributes: v.intersect([
        PlayerAttributeMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A collection of key:value pairs containing player information for use in matchmaking. Player attribute keys must match the <i>playerAttributes</i> used in a matchmaking rule set. Example: <code>"PlayerAttributes": {"skill": {"N": "23"}, "gameMode": {"S": "deathmatch"}}</code>.</p> <p>You can provide up to 10 <code>PlayerAttributes</code>.</p>',
          ),
        ),
      ]),
      Team: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the team that the player is assigned to in a match. Team names are defined in a matchmaking rule set.',
          ),
        ),
      ]),
      LatencyInMs: v.intersect([
        LatencyMapSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to @aws; Regions. If this property is present, FlexMatch considers placing the match only in Regions for which latency is reported. </p> <p>If a matchmaker has a rule that evaluates player latency, players must report latency in order to be matched. If no latency is reported in this scenario, FlexMatch assumes that no Regions are available to the player and the ticket is not matchable. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a player in matchmaking. When starting a matchmaking request, a player has a player ID, attributes, and may have latency data. Team information is added after a match has been successfully completed.',
  ),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerListSchema = v.array(PlayerSchema)

export type PlayerList = v.InferOutput<typeof PlayerListSchema>

export const MatchedPlayerSessionSchema = v.pipe(
  v.partial(
    v.object({
      PlayerId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(v.any(), v.description('A unique identifier for a player ')),
      ]),
      PlayerSessionId: v.intersect([
        PlayerSessionIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for a player session')),
      ]),
    }),
  ),
  v.description(
    "<p>Represents a new player session that is created as a result of a successful FlexMatch match. A successful match automatically creates new player sessions for every player ID in the original matchmaking request. </p> <p>When players connect to the match's game session, they must include both player ID and player session ID in order to claim their assigned player slot.</p>",
  ),
)

export type MatchedPlayerSession = v.InferOutput<typeof MatchedPlayerSessionSchema>

export const MatchedPlayerSessionListSchema = v.array(MatchedPlayerSessionSchema)

export type MatchedPlayerSessionList = v.InferOutput<typeof MatchedPlayerSessionListSchema>

export const GameSessionConnectionInfoSchema = v.pipe(
  v.partial(
    v.object({
      GameSessionArn: v.intersect([
        ArnStringModelSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the game session. Use the game session ID.'),
        ),
      ]),
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          ),
        ),
      ]),
      DnsName: v.intersect([
        DnsNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          ),
        ),
      ]),
      Port: v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          ),
        ),
      ]),
      MatchedPlayerSessions: v.intersect([
        MatchedPlayerSessionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of player session IDs, one for each player ID that was included in the original matchmaking request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Connection information for a new game session that is created in response to a start matchmaking request. Once a match is made, the FlexMatch engine creates a new game session for it. This information, including the game session endpoint and player sessions for each player in the original matchmaking request, is added to the matchmaking ticket.',
  ),
)

export type GameSessionConnectionInfo = v.InferOutput<typeof GameSessionConnectionInfoSchema>

export const MatchmakingTicketSchema = v.pipe(
  v.partial(
    v.object({
      TicketId: v.intersect([
        MatchmakingIdStringModelSchema,
        v.pipe(v.any(), v.description('A unique identifier for a matchmaking ticket.')),
      ]),
      ConfigurationName: v.intersect([
        MatchmakingIdStringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the matchmaking configuration that is used with this ticket. Matchmaking configurations determine how players are grouped into a match and how a new game session is created for the match.',
          ),
        ),
      ]),
      ConfigurationArn: v.intersect([
        MatchmakingConfigurationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking configuration resource that is used with this ticket.',
          ),
        ),
      ]),
      Status: v.intersect([
        MatchmakingConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Current status of the matchmaking request.</p> <ul> <li> <p> <b>QUEUED</b> -- The matchmaking request has been received and is currently waiting to be processed.</p> </li> <li> <p> <b>SEARCHING</b> -- The matchmaking request is currently being processed. </p> </li> <li> <p> <b>REQUIRES_ACCEPTANCE</b> -- A match has been proposed and the players must accept the match. This status is used only with requests that use a matchmaking configuration with a player acceptance requirement.</p> </li> <li> <p> <b>PLACING</b> -- The FlexMatch engine has matched players and is in the process of placing a new game session for the match.</p> </li> <li> <p> <b>COMPLETED</b> -- Players have been matched and a game session is ready to host the players. A ticket in this state contains the necessary connection information for players.</p> </li> <li> <p> <b>FAILED</b> -- The matchmaking request was not completed.</p> </li> <li> <p> <b>CANCELLED</b> -- The matchmaking request was canceled. This may be the result of a <code>StopMatchmaking</code> operation or a proposed match that one or more players failed to accept.</p> </li> <li> <p> <b>TIMED_OUT</b> -- The matchmaking request was not successful within the duration specified in the matchmaking configuration. </p> </li> </ul> <note> <p>Matchmaking requests that fail to successfully complete (statuses FAILED, CANCELLED, TIMED_OUT) can be resubmitted as new requests with new ticket IDs.</p> </note>',
          ),
        ),
      ]),
      StatusReason: v.intersect([
        StringModelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Code to explain the current status. For example, a status reason may indicate when a ticket has returned to <code>SEARCHING</code> status after a proposed match fails to receive player acceptances.',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        StringModelSchema,
        v.pipe(v.any(), v.description('Additional information about the current status.')),
      ]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp indicating when this matchmaking request was received. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time stamp indicating when the matchmaking request stopped being processed due to successful completion, timeout, or cancellation. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          ),
        ),
      ]),
      Players: v.intersect([
        PlayerListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of <code>Player</code> objects, each representing a player to find matches for. Players are identified by a unique player ID and may include latency data for use during matchmaking. If the ticket is in status <code>COMPLETED</code>, the <code>Player</code> objects include the team the players were assigned to in the resulting match.',
          ),
        ),
      ]),
      GameSessionConnectionInfo: v.intersect([
        GameSessionConnectionInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Connection information for a new game session. Once a match is made, the FlexMatch engine creates a new game session for it. This information is added to the matchmaking ticket, which you can be retrieve by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeMatchmaking.html">DescribeMatchmaking</a> .',
          ),
        ),
      ]),
      EstimatedWaitTime: v.intersect([
        WholeNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'Average amount of time (in seconds) that players are currently waiting for a match. If there is not enough recent data, this property may be empty.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Ticket generated to track the progress of a matchmaking request. Each ticket is uniquely identified by a ticket ID, supplied by the requester, when creating a matchmaking request.',
  ),
)

export type MatchmakingTicket = v.InferOutput<typeof MatchmakingTicketSchema>

export const MatchmakingTicketListSchema = v.array(MatchmakingTicketSchema)

export type MatchmakingTicketList = v.InferOutput<typeof MatchmakingTicketListSchema>

export const DescribeMatchmakingOutputSchema = v.partial(
  v.object({
    TicketList: v.intersect([
      MatchmakingTicketListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of existing matchmaking ticket objects matching the request.'),
      ),
    ]),
  }),
)

export type DescribeMatchmakingOutput = v.InferOutput<typeof DescribeMatchmakingOutputSchema>

export const MatchmakingIdListSchema = v.array(MatchmakingIdStringModelSchema)

export type MatchmakingIdList = v.InferOutput<typeof MatchmakingIdListSchema>

export const DescribeMatchmakingInputSchema = v.object({
  TicketIds: v.intersect([
    MatchmakingIdListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for a matchmaking ticket. You can include up to 10 ID values. ',
      ),
    ),
  ]),
})

export type DescribeMatchmakingInput = v.InferOutput<typeof DescribeMatchmakingInputSchema>

export const MatchmakingConfigurationListSchema = v.array(MatchmakingConfigurationSchema)

export type MatchmakingConfigurationList = v.InferOutput<typeof MatchmakingConfigurationListSchema>

export const DescribeMatchmakingConfigurationsOutputSchema = v.partial(
  v.object({
    Configurations: v.intersect([
      MatchmakingConfigurationListSchema,
      v.pipe(v.any(), v.description('A collection of requested matchmaking configurations.')),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeMatchmakingConfigurationsOutput = v.InferOutput<
  typeof DescribeMatchmakingConfigurationsOutputSchema
>

export const MatchmakingConfigurationNameListSchema = v.array(MatchmakingConfigurationNameSchema)

export type MatchmakingConfigurationNameList = v.InferOutput<
  typeof MatchmakingConfigurationNameListSchema
>

export const DescribeMatchmakingConfigurationsInputSchema = v.partial(
  v.object({
    Names: v.intersect([
      MatchmakingConfigurationNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the configuration name or ARN value. To request all existing configurations, leave this parameter empty.',
        ),
      ),
    ]),
    RuleSetName: v.intersect([
      MatchmakingRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN value. Use this parameter to retrieve all matchmaking configurations that use this rule set.',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is limited to 10.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type DescribeMatchmakingConfigurationsInput = v.InferOutput<
  typeof DescribeMatchmakingConfigurationsInputSchema
>

export const MatchmakingRuleSetListSchema = v.array(MatchmakingRuleSetSchema)

export type MatchmakingRuleSetList = v.InferOutput<typeof MatchmakingRuleSetListSchema>

export const DescribeMatchmakingRuleSetsOutputSchema = v.object({
  RuleSets: v.intersect([
    MatchmakingRuleSetListSchema,
    v.pipe(v.any(), v.description('A collection of requested matchmaking rule set objects. ')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  ),
})

export type DescribeMatchmakingRuleSetsOutput = v.InferOutput<
  typeof DescribeMatchmakingRuleSetsOutputSchema
>

export const MatchmakingRuleSetNameListSchema = v.pipe(
  v.array(MatchmakingRuleSetNameSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type MatchmakingRuleSetNameList = v.InferOutput<typeof MatchmakingRuleSetNameListSchema>

export const RuleSetLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type RuleSetLimit = v.InferOutput<typeof RuleSetLimitSchema>

export const DescribeMatchmakingRuleSetsInputSchema = v.partial(
  v.object({
    Names: v.intersect([
      MatchmakingRuleSetNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value. ',
        ),
      ),
    ]),
    Limit: v.intersect([
      RuleSetLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type DescribeMatchmakingRuleSetsInput = v.InferOutput<
  typeof DescribeMatchmakingRuleSetsInputSchema
>

export const DescribePlayerSessionsOutputSchema = v.partial(
  v.object({
    PlayerSessions: v.intersect([
      PlayerSessionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects containing properties for each player session that matches the request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribePlayerSessionsOutput = v.InferOutput<typeof DescribePlayerSessionsOutputSchema>

export const DescribePlayerSessionsInputSchema = v.partial(
  v.object({
    GameSessionId: v.intersect([
      ArnStringModelSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier for the game session to retrieve player sessions for.'),
      ),
    ]),
    PlayerId: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier for a player to retrieve player sessions for.'),
      ),
    ]),
    PlayerSessionId: v.intersect([
      PlayerSessionIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for a player session to retrieve.')),
    ]),
    PlayerSessionStatusFilter: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect on the response.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. If a player session ID is specified, this parameter is ignored.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. If a player session ID is specified, this parameter is ignored.',
        ),
      ),
    ]),
  }),
)

export type DescribePlayerSessionsInput = v.InferOutput<typeof DescribePlayerSessionsInputSchema>

export const DescribeRuntimeConfigurationOutputSchema = v.partial(
  v.object({
    RuntimeConfiguration: v.intersect([
      RuntimeConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Instructions that describe how server processes should be launched and maintained on each instance in the fleet.',
        ),
      ),
    ]),
  }),
)

export type DescribeRuntimeConfigurationOutput = v.InferOutput<
  typeof DescribeRuntimeConfigurationOutputSchema
>

export const DescribeRuntimeConfigurationInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to get the runtime configuration for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
})

export type DescribeRuntimeConfigurationInput = v.InferOutput<
  typeof DescribeRuntimeConfigurationInputSchema
>

export const ScalingStatusTypeSchema = v.picklist([
  'ACTIVE',
  'UPDATE_REQUESTED',
  'UPDATING',
  'DELETE_REQUESTED',
  'DELETING',
  'DELETED',
  'ERROR',
])

export type ScalingStatusType = v.InferOutput<typeof ScalingStatusTypeSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ScalingAdjustmentTypeSchema = v.picklist([
  'ChangeInCapacity',
  'ExactCapacity',
  'PercentChangeInCapacity',
])

export type ScalingAdjustmentType = v.InferOutput<typeof ScalingAdjustmentTypeSchema>

export const ComparisonOperatorTypeSchema = v.picklist([
  'GreaterThanOrEqualToThreshold',
  'GreaterThanThreshold',
  'LessThanThreshold',
  'LessThanOrEqualToThreshold',
])

export type ComparisonOperatorType = v.InferOutput<typeof ComparisonOperatorTypeSchema>

export const DoubleSchema = v.number()

export type Double = v.InferOutput<typeof DoubleSchema>

export const MetricNameSchema = v.picklist([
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
])

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const PolicyTypeSchema = v.picklist(['RuleBased', 'TargetBased'])

export type PolicyType = v.InferOutput<typeof PolicyTypeSchema>

export const TargetConfigurationSchema = v.pipe(
  v.object({
    TargetValue: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description(
          "Desired value to use with a target-based scaling policy. The value must be relevant for whatever metric the scaling policy is using. For example, in a policy using the metric PercentAvailableGameSessions, the target value should be the preferred size of the fleet's buffer (the percent of capacity that should be idle and ready for new game sessions).",
        ),
      ),
    ]),
  }),
  v.description(
    'Settings for a target-based scaling policy. A target-based policy tracks a particular fleet metric specifies a target value for the metric. As player usage changes, the policy triggers Amazon GameLift to adjust capacity so that the metric returns to the target value. The target configuration specifies settings as needed for the target based policy, including the target value. ',
  ),
)

export type TargetConfiguration = v.InferOutput<typeof TargetConfigurationSchema>

export const ScalingPolicySchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the fleet that is associated with this scaling policy.',
          ),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          ),
        ),
      ]),
      Name: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
          ),
        ),
      ]),
      Status: v.intersect([
        ScalingStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Current status of the scaling policy. The scaling policy can be in force only when in an <code>ACTIVE</code> status. Scaling policies can be suspended for individual fleets. If the policy is suspended for a fleet, the policy status does not change.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy can be used for auto-scaling a fleet.</p> </li> <li> <p> <b>UPDATE_REQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETE_REQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
          ),
        ),
      ]),
      ScalingAdjustment: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('Amount of adjustment to make, based on the scaling adjustment type.'),
        ),
      ]),
      ScalingAdjustmentType: v.intersect([
        ScalingAdjustmentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type of adjustment to make to a fleet's instance count.</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down.</p> </li> </ul>",
          ),
        ),
      ]),
      ComparisonOperator: v.intersect([
        ComparisonOperatorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Comparison operator to use when measuring a metric against the threshold value.',
          ),
        ),
      ]),
      Threshold: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('Metric value used to trigger a scaling event.')),
      ]),
      EvaluationPeriods: v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
          ),
        ),
      ]),
      MetricName: v.intersect([
        MetricNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
          ),
        ),
      ]),
      PolicyType: v.intersect([
        PolicyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
          ),
        ),
      ]),
      TargetConfiguration: v.intersect([
        TargetConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('An object that contains settings for a target-based scaling policy.'),
        ),
      ]),
      UpdateStatus: v.intersect([
        LocationUpdateStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the fleet's scaling policies in a requested fleet location. The status <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
          ),
        ),
      ]),
      Location: v.intersect([
        LocationStringModelSchema,
        v.pipe(v.any(), v.description(' The fleet location. ')),
      ]),
    }),
  ),
  v.description(
    'Rule that controls how a fleet is scaled. Scaling policies are uniquely identified by the combination of name and fleet ID.',
  ),
)

export type ScalingPolicy = v.InferOutput<typeof ScalingPolicySchema>

export const ScalingPolicyListSchema = v.array(ScalingPolicySchema)

export type ScalingPolicyList = v.InferOutput<typeof ScalingPolicyListSchema>

export const DescribeScalingPoliciesOutputSchema = v.partial(
  v.object({
    ScalingPolicies: v.intersect([
      ScalingPolicyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects containing the scaling policies matching the request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type DescribeScalingPoliciesOutput = v.InferOutput<
  typeof DescribeScalingPoliciesOutputSchema
>

export const DescribeScalingPoliciesInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet for which to retrieve scaling policies. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  StatusFilter: v.optional(
    v.intersect([
      ScalingStatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Scaling policy status to filter results on. A scaling policy is only in force when in an <code>ACTIVE</code> status.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy is currently in force.</p> </li> <li> <p> <b>UPDATEREQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETEREQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  ),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          " The fleet location. If you don't specify this value, the response contains the scaling policies of every location in the fleet. ",
        ),
      ),
    ]),
  ),
})

export type DescribeScalingPoliciesInput = v.InferOutput<typeof DescribeScalingPoliciesInputSchema>

export const DescribeScriptOutputSchema = v.partial(
  v.object({
    Script: v.intersect([
      ScriptSchema,
      v.pipe(v.any(), v.description('A set of properties describing the requested script.')),
    ]),
  }),
)

export type DescribeScriptOutput = v.InferOutput<typeof DescribeScriptOutputSchema>

export const DescribeScriptInputSchema = v.object({
  ScriptId: v.intersect([
    ScriptIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the Realtime script to retrieve properties for. You can use either the script ID or ARN value.',
      ),
    ),
  ]),
})

export type DescribeScriptInput = v.InferOutput<typeof DescribeScriptInputSchema>

export const VpcPeeringAuthorizationListSchema = v.array(VpcPeeringAuthorizationSchema)

export type VpcPeeringAuthorizationList = v.InferOutput<typeof VpcPeeringAuthorizationListSchema>

export const DescribeVpcPeeringAuthorizationsOutputSchema = v.partial(
  v.object({
    VpcPeeringAuthorizations: v.intersect([
      VpcPeeringAuthorizationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects that describe all valid VPC peering operations for the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
)

export type DescribeVpcPeeringAuthorizationsOutput = v.InferOutput<
  typeof DescribeVpcPeeringAuthorizationsOutputSchema
>

export const DescribeVpcPeeringAuthorizationsInputSchema = v.partial(v.object({}))

export type DescribeVpcPeeringAuthorizationsInput = v.InferOutput<
  typeof DescribeVpcPeeringAuthorizationsInputSchema
>

export const VpcPeeringConnectionStatusSchema = v.pipe(
  v.partial(
    v.object({
      Code: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(v.any(), v.description('Code indicating the status of a VPC peering connection.')),
      ]),
      Message: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description('Additional messaging associated with the connection status. '),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents status information for a VPC peering connection. Status codes and messages are provided from EC2 (see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_VpcPeeringConnectionStateReason.html">VpcPeeringConnectionStateReason</a>). Connection status information is also communicated as a fleet event.',
  ),
)

export type VpcPeeringConnectionStatus = v.InferOutput<typeof VpcPeeringConnectionStatusSchema>

export const VpcPeeringConnectionSchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the fleet. This ID determines the ID of the Amazon GameLift VPC for your fleet.',
          ),
        ),
      ]),
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource for this connection. ',
          ),
        ),
      ]),
      IpV4CidrBlock: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'CIDR block of IPv4 addresses assigned to the VPC peering connection for the GameLift VPC. The peered VPC also has an IPv4 CIDR block associated with it; these blocks cannot overlap or the peering connection cannot be created. ',
          ),
        ),
      ]),
      VpcPeeringConnectionId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier that is automatically assigned to the connection record. This ID is referenced in VPC peering connection events, and is used when deleting a connection.',
          ),
        ),
      ]),
      Status: v.intersect([
        VpcPeeringConnectionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status information about the connection. Status indicates if a connection is pending, successful, or failed.',
          ),
        ),
      ]),
      PeerVpcId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
          ),
        ),
      ]),
      GameLiftVpcId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the VPC that contains the Amazon GameLift fleet for this connection. This VPC is managed by Amazon GameLift and does not appear in your Amazon Web Services account. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a peering connection between a VPC on one of your Amazon Web Services accounts and the VPC for your Amazon GameLift fleets. This record may be for an active peering connection or a pending connection that has not yet been established.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  ),
)

export type VpcPeeringConnection = v.InferOutput<typeof VpcPeeringConnectionSchema>

export const VpcPeeringConnectionListSchema = v.array(VpcPeeringConnectionSchema)

export type VpcPeeringConnectionList = v.InferOutput<typeof VpcPeeringConnectionListSchema>

export const DescribeVpcPeeringConnectionsOutputSchema = v.partial(
  v.object({
    VpcPeeringConnections: v.intersect([
      VpcPeeringConnectionListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of VPC peering connection records that match the request.'),
      ),
    ]),
  }),
)

export type DescribeVpcPeeringConnectionsOutput = v.InferOutput<
  typeof DescribeVpcPeeringConnectionsOutputSchema
>

export const DescribeVpcPeeringConnectionsInputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet. You can use either the fleet ID or ARN value.',
        ),
      ),
    ]),
  }),
)

export type DescribeVpcPeeringConnectionsInput = v.InferOutput<
  typeof DescribeVpcPeeringConnectionsInputSchema
>

export const GetComputeAccessOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(v.any(), v.description('The fleet ID of compute resource.')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
    ComputeName: v.intersect([
      ComputeNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description('The name of the compute resource you requested credentials for.'),
      ),
    ]),
    ComputeArn: v.intersect([
      ComputeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
    Credentials: v.intersect([
      AwsCredentialsSchema,
      v.pipe(v.any(), v.description('The access credentials for the compute resource.')),
    ]),
  }),
)

export type GetComputeAccessOutput = v.InferOutput<typeof GetComputeAccessOutputSchema>

export const GetComputeAccessInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet that the compute resource is registered to.',
      ),
    ),
  ]),
  ComputeName: v.intersect([
    ComputeNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description('The name of the compute resource you are requesting credentials for.'),
    ),
  ]),
})

export type GetComputeAccessInput = v.InferOutput<typeof GetComputeAccessInputSchema>

export const ComputeAuthTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ComputeAuthToken = v.InferOutput<typeof ComputeAuthTokenSchema>

export const GetComputeAuthTokenOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier for the fleet that the compute is registered to.'),
      ),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
    ComputeName: v.intersect([
      ComputeNameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the compute resource you are requesting the authentication token for.',
        ),
      ),
    ]),
    ComputeArn: v.intersect([
      ComputeArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code> ',
        ),
      ),
    ]),
    AuthToken: v.intersect([
      ComputeAuthTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication token that your game server uses to authenticate with Amazon GameLift.',
        ),
      ),
    ]),
    ExpirationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time until the authentication token is no longer valid. To continue using the compute resource for game server hosting, renew the authentication token by using this operation again.',
        ),
      ),
    ]),
  }),
)

export type GetComputeAuthTokenOutput = v.InferOutput<typeof GetComputeAuthTokenOutputSchema>

export const GetComputeAuthTokenInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description('A unique identifier for the fleet that the compute is registered to.'),
    ),
  ]),
  ComputeName: v.intersect([
    ComputeNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the compute resource you are requesting the authentication token for.',
      ),
    ),
  ]),
})

export type GetComputeAuthTokenInput = v.InferOutput<typeof GetComputeAuthTokenInputSchema>

export const GetGameSessionLogUrlOutputSchema = v.partial(
  v.object({
    PreSignedUrl: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Location of the requested game session logs, available for download. This URL is valid for 15 minutes, after which S3 will reject any download request using this URL. You can request a new URL any time within the 14-day period that the logs are retained.',
        ),
      ),
    ]),
  }),
)

export type GetGameSessionLogUrlOutput = v.InferOutput<typeof GetGameSessionLogUrlOutputSchema>

export const GetGameSessionLogUrlInputSchema = v.object({
  GameSessionId: v.intersect([
    ArnStringModelSchema,
    v.pipe(v.any(), v.description('A unique identifier for the game session to get logs for. ')),
  ]),
})

export type GetGameSessionLogUrlInput = v.InferOutput<typeof GetGameSessionLogUrlInputSchema>

export const InstanceCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      UserName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('User login string.')),
      ]),
      Secret: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Secret string. For Windows instances, the secret is a password for use with Windows Remote Desktop. For Linux instances, it is a private key (which must be saved as a <code>.pem</code> file) for use with SSH.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Set of credentials required to remotely access a fleet instance.'),
)

export type InstanceCredentials = v.InferOutput<typeof InstanceCredentialsSchema>

export const InstanceAccessSchema = v.pipe(
  v.partial(
    v.object({
      FleetId: v.intersect([
        FleetIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the fleet containing the instance being accessed.',
          ),
        ),
      ]),
      InstanceId: v.intersect([
        InstanceIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the instance being accessed.')),
      ]),
      IpAddress: v.intersect([
        IpAddressSchema,
        v.pipe(v.any(), v.description('IP address that is assigned to the instance.')),
      ]),
      OperatingSystem: v.intersect([
        OperatingSystemSchema,
        v.pipe(v.any(), v.description('Operating system that is running on the instance.')),
      ]),
      Credentials: v.intersect([
        InstanceCredentialsSchema,
        v.pipe(v.any(), v.description('Credentials required to access the instance.')),
      ]),
    }),
  ),
  v.description('Information required to remotely connect to a fleet instance. '),
)

export type InstanceAccess = v.InferOutput<typeof InstanceAccessSchema>

export const GetInstanceAccessOutputSchema = v.partial(
  v.object({
    InstanceAccess: v.intersect([
      InstanceAccessSchema,
      v.pipe(
        v.any(),
        v.description(
          'The connection information for a fleet instance, including IP address and access credentials.',
        ),
      ),
    ]),
  }),
)

export type GetInstanceAccessOutput = v.InferOutput<typeof GetInstanceAccessOutputSchema>

export const GetInstanceAccessInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet that contains the instance you want access to. You can use either the fleet ID or ARN value. The fleet can be in any of the following statuses: <code>ACTIVATING</code>, <code>ACTIVE</code>, or <code>ERROR</code>. Fleets with an <code>ERROR</code> status may be accessible for a short time before they are deleted.',
      ),
    ),
  ]),
  InstanceId: v.intersect([
    InstanceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the instance you want to get access to. You can access an instance in any status.',
      ),
    ),
  ]),
})

export type GetInstanceAccessInput = v.InferOutput<typeof GetInstanceAccessInputSchema>

export const AliasListSchema = v.array(AliasSchema)

export type AliasList = v.InferOutput<typeof AliasListSchema>

export const ListAliasesOutputSchema = v.partial(
  v.object({
    Aliases: v.intersect([
      AliasListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of alias resources that match the request parameters.'),
      ),
    ]),
    NextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type ListAliasesOutput = v.InferOutput<typeof ListAliasesOutputSchema>

export const ListAliasesInputSchema = v.partial(
  v.object({
    RoutingStrategyType: v.intersect([
      RoutingStrategyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The routing type to filter results on. Use this parameter to retrieve only aliases with a certain routing type. To retrieve all aliases, leave this parameter empty.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> -- The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> -- The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RoutingStrategy.html">RoutingStrategy</a> message embedded.</p> </li> </ul>',
        ),
      ),
    ]),
    Name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type ListAliasesInput = v.InferOutput<typeof ListAliasesInputSchema>

export const BuildListSchema = v.array(BuildSchema)

export type BuildList = v.InferOutput<typeof BuildListSchema>

export const ListBuildsOutputSchema = v.partial(
  v.object({
    Builds: v.intersect([
      BuildListSchema,
      v.pipe(v.any(), v.description('A collection of build resources that match the request.')),
    ]),
    NextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type ListBuildsOutput = v.InferOutput<typeof ListBuildsOutputSchema>

export const ListBuildsInputSchema = v.partial(
  v.object({
    Status: v.intersect([
      BuildStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Build status to filter results by. To retrieve all builds, leave this parameter empty.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
        ),
      ),
    ]),
  }),
)

export type ListBuildsInput = v.InferOutput<typeof ListBuildsInputSchema>

export const ComputeListSchema = v.array(ComputeSchema)

export type ComputeList = v.InferOutput<typeof ComputeListSchema>

export const ListComputeOutputSchema = v.partial(
  v.object({
    ComputeList: v.intersect([
      ComputeListSchema,
      v.pipe(
        v.any(),
        v.description('A list of compute resources registered to the fleet you specified.'),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type ListComputeOutput = v.InferOutput<typeof ListComputeOutputSchema>

export const ListComputeInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description('A unique identifier for the fleet the compute resources are registered to.'),
    ),
  ]),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the custom location that the compute resources are assigned to.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  ),
})

export type ListComputeInput = v.InferOutput<typeof ListComputeInputSchema>

export const FleetIdListSchema = v.pipe(v.array(FleetIdSchema), v.minLength(1))

export type FleetIdList = v.InferOutput<typeof FleetIdListSchema>

export const ListFleetsOutputSchema = v.partial(
  v.object({
    FleetIds: v.intersect([
      FleetIdListSchema,
      v.pipe(v.any(), v.description('A set of fleet IDs that match the list request.')),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type ListFleetsOutput = v.InferOutput<typeof ListFleetsOutputSchema>

export const ListFleetsInputSchema = v.partial(
  v.object({
    BuildId: v.intersect([
      BuildIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the build to request fleets for. Use this parameter to return only fleets using a specified build. Use either the build ID or ARN value.',
        ),
      ),
    ]),
    ScriptId: v.intersect([
      ScriptIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the Realtime script to request fleets for. Use this parameter to return only fleets using a specified script. Use either the script ID or ARN value.',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type ListFleetsInput = v.InferOutput<typeof ListFleetsInputSchema>

export const GameServerGroupsSchema = v.array(GameServerGroupSchema)

export type GameServerGroups = v.InferOutput<typeof GameServerGroupsSchema>

export const ListGameServerGroupsOutputSchema = v.partial(
  v.object({
    GameServerGroups: v.intersect([
      GameServerGroupsSchema,
      v.pipe(v.any(), v.description("The game server groups' game server groups.")),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the pagination token from a previous request to retrieve the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListGameServerGroupsOutput = v.InferOutput<typeof ListGameServerGroupsOutputSchema>

export const ListGameServerGroupsInputSchema = v.partial(
  v.object({
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description("The game server groups' limit.")),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specify the pagination token from a previous request to retrieve the next page of results.',
        ),
      ),
    ]),
  }),
)

export type ListGameServerGroupsInput = v.InferOutput<typeof ListGameServerGroupsInputSchema>

export const GameServersSchema = v.array(GameServerSchema)

export type GameServers = v.InferOutput<typeof GameServersSchema>

export const ListGameServersOutputSchema = v.partial(
  v.object({
    GameServers: v.intersect([
      GameServersSchema,
      v.pipe(v.any(), v.description('A collection of game server objects that match the request.')),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type ListGameServersOutput = v.InferOutput<typeof ListGameServersOutputSchema>

export const SortOrderSchema = v.picklist(['ASCENDING', 'DESCENDING'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const ListGameServersInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'An identifier for the game server group to retrieve a list of game servers from. Use either the name or ARN value.',
      ),
    ),
  ]),
  SortOrder: v.optional(
    v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates how to sort the returned data based on game server registration timestamp. Use <code>ASCENDING</code> to retrieve oldest game servers first, or use <code>DESCENDING</code> to retrieve newest game servers first. If this parameter is left empty, game servers are returned in no particular order.',
        ),
      ),
    ]),
  ),
  Limit: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  ),
})

export type ListGameServersInput = v.InferOutput<typeof ListGameServersInputSchema>

export const LocationModelListSchema = v.array(LocationModelSchema)

export type LocationModelList = v.InferOutput<typeof LocationModelListSchema>

export const ListLocationsOutputSchema = v.partial(
  v.object({
    Locations: v.intersect([
      LocationModelListSchema,
      v.pipe(v.any(), v.description('A collection of locations.')),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type ListLocationsOutput = v.InferOutput<typeof ListLocationsOutputSchema>

export const LocationFilterSchema = v.picklist(['AWS', 'CUSTOM'])

export type LocationFilter = v.InferOutput<typeof LocationFilterSchema>

export const LocationFilterListSchema = v.pipe(
  v.array(LocationFilterSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type LocationFilterList = v.InferOutput<typeof LocationFilterListSchema>

export const ListLocationsLimitSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(200),
)

export type ListLocationsLimit = v.InferOutput<typeof ListLocationsLimitSchema>

export const ListLocationsInputSchema = v.partial(
  v.object({
    Filters: v.intersect([
      LocationFilterListSchema,
      v.pipe(
        v.any(),
        v.description('Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.'),
      ),
    ]),
    Limit: v.intersect([
      ListLocationsLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type ListLocationsInput = v.InferOutput<typeof ListLocationsInputSchema>

export const ScriptListSchema = v.array(ScriptSchema)

export type ScriptList = v.InferOutput<typeof ScriptListSchema>

export const ListScriptsOutputSchema = v.partial(
  v.object({
    Scripts: v.intersect([
      ScriptListSchema,
      v.pipe(v.any(), v.description('A set of properties describing the requested script.')),
    ]),
    NextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type ListScriptsOutput = v.InferOutput<typeof ListScriptsOutputSchema>

export const ListScriptsInputSchema = v.partial(
  v.object({
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonEmptyStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
        ),
      ),
    ]),
  }),
)

export type ListScriptsInput = v.InferOutput<typeof ListScriptsInputSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The collection of tags assigned to the resource. ')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to retrieve tags for. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PutScalingPolicyOutputSchema = v.partial(
  v.object({
    Name: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
        ),
      ),
    ]),
  }),
)

export type PutScalingPolicyOutput = v.InferOutput<typeof PutScalingPolicyOutputSchema>

export const PutScalingPolicyInputSchema = v.object({
  Name: v.intersect([
    NonZeroAndMaxStringSchema,
    v.pipe(
      v.any(),
      v.description(
        "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique. A fleet can have only one scaling policy with the same name.",
      ),
    ),
  ]),
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to apply this policy to. You can use either the fleet ID or ARN value. The fleet cannot be in any of the following statuses: ERROR or DELETING.',
      ),
    ),
  ]),
  ScalingAdjustment: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('Amount of adjustment to make, based on the scaling adjustment type.'),
      ),
    ]),
  ),
  ScalingAdjustmentType: v.optional(
    v.intersect([
      ScalingAdjustmentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of adjustment to make to a fleet\'s instance count:</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down; for example, a value of "-10" scales the fleet down by 10%.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Threshold: v.optional(
    v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('Metric value used to trigger a scaling event.')),
    ]),
  ),
  ComparisonOperator: v.optional(
    v.intersect([
      ComparisonOperatorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Comparison operator to use when measuring the metric against the threshold value.',
        ),
      ),
    ]),
  ),
  EvaluationPeriods: v.optional(
    v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
        ),
      ),
    ]),
  ),
  MetricName: v.intersect([
    MetricNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
      ),
    ),
  ]),
  PolicyType: v.optional(
    v.intersect([
      PolicyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
        ),
      ),
    ]),
  ),
  TargetConfiguration: v.optional(
    v.intersect([
      TargetConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('An object that contains settings for a target-based scaling policy.'),
      ),
    ]),
  ),
})

export type PutScalingPolicyInput = v.InferOutput<typeof PutScalingPolicyInputSchema>

export const RegisterComputeOutputSchema = v.partial(
  v.object({
    Compute: v.intersect([
      ComputeSchema,
      v.pipe(
        v.any(),
        v.description('The details of the compute resource you registered to the specified fleet.'),
      ),
    ]),
  }),
)

export type RegisterComputeOutput = v.InferOutput<typeof RegisterComputeOutputSchema>

export const DnsNameInputSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_\-\.]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DnsNameInput = v.InferOutput<typeof DnsNameInputSchema>

export const RegisterComputeInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to register the compute to. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  ComputeName: v.intersect([
    ComputeNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive label that is associated with the compute resource registered to your fleet.',
      ),
    ),
  ]),
  CertificatePath: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The path to the TLS certificate on your compute resource. The path and certificate are not validated by Amazon GameLift.',
        ),
      ),
    ]),
  ),
  DnsName: v.optional(
    v.intersect([
      DnsNameInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        ),
      ),
    ]),
  ),
  IpAddress: v.optional(
    v.intersect([
      IpAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        ),
      ),
    ]),
  ),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the custom location you added to the fleet you are registering this compute resource to.',
        ),
      ),
    ]),
  ),
})

export type RegisterComputeInput = v.InferOutput<typeof RegisterComputeInputSchema>

export const RegisterGameServerOutputSchema = v.partial(
  v.object({
    GameServer: v.intersect([
      GameServerSchema,
      v.pipe(v.any(), v.description('Object that describes the newly registered game server.')),
    ]),
  }),
)

export type RegisterGameServerOutput = v.InferOutput<typeof RegisterGameServerOutputSchema>

export const RegisterGameServerInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group where the game server is running.',
      ),
    ),
  ]),
  GameServerId: v.intersect([
    GameServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A custom string that uniquely identifies the game server to register. Game server IDs are developer-defined and must be unique across all game server groups in your Amazon Web Services account.',
      ),
    ),
  ]),
  InstanceId: v.intersect([
    GameServerInstanceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
      ),
    ),
  ]),
  ConnectionInfo: v.optional(
    v.intersect([
      GameServerConnectionInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information that is needed to make inbound client connections to the game server. This might include the IP address and port, DNS name, and other information.',
        ),
      ),
    ]),
  ),
  GameServerData: v.optional(
    v.intersect([
      GameServerDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        ),
      ),
    ]),
  ),
})

export type RegisterGameServerInput = v.InferOutput<typeof RegisterGameServerInputSchema>

export const RequestUploadCredentialsOutputSchema = v.partial(
  v.object({
    UploadCredentials: v.intersect([
      AwsCredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Web Services credentials required when uploading a game build to the storage location. These credentials have a limited lifespan and are valid only for the build they were issued for.',
        ),
      ),
    ]),
    StorageLocation: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description('Amazon S3 path and key, identifying where the game build files are stored.'),
      ),
    ]),
  }),
)

export type RequestUploadCredentialsOutput = v.InferOutput<
  typeof RequestUploadCredentialsOutputSchema
>

export const RequestUploadCredentialsInputSchema = v.object({
  BuildId: v.intersect([
    BuildIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the build to get credentials for. You can use either the build ID or ARN value. ',
      ),
    ),
  ]),
})

export type RequestUploadCredentialsInput = v.InferOutput<
  typeof RequestUploadCredentialsInputSchema
>

export const ResolveAliasOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(v.any(), v.description('The fleet identifier that the alias is pointing to.')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource that this alias points to. ',
        ),
      ),
    ]),
  }),
)

export type ResolveAliasOutput = v.InferOutput<typeof ResolveAliasOutputSchema>

export const ResolveAliasInputSchema = v.object({
  AliasId: v.intersect([
    AliasIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier of the alias that you want to retrieve a fleet ID for. You can use either the alias ID or ARN value.',
      ),
    ),
  ]),
})

export type ResolveAliasInput = v.InferOutput<typeof ResolveAliasInputSchema>

export const ResumeGameServerGroupOutputSchema = v.partial(
  v.object({
    GameServerGroup: v.intersect([
      GameServerGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the resumed activity.',
        ),
      ),
    ]),
  }),
)

export type ResumeGameServerGroupOutput = v.InferOutput<typeof ResumeGameServerGroupOutputSchema>

export const ResumeGameServerGroupInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group. Use either the name or ARN value.',
      ),
    ),
  ]),
  ResumeActions: v.intersect([
    GameServerGroupActionsSchema,
    v.pipe(v.any(), v.description('The activity to resume for this game server group.')),
  ]),
})

export type ResumeGameServerGroupInput = v.InferOutput<typeof ResumeGameServerGroupInputSchema>

export const SearchGameSessionsOutputSchema = v.partial(
  v.object({
    GameSessions: v.intersect([
      GameSessionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of objects containing game session properties for each session that matches the request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        ),
      ),
    ]),
  }),
)

export type SearchGameSessionsOutput = v.InferOutput<typeof SearchGameSessionsOutputSchema>

export const SearchGameSessionsInputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the fleet to search for active game sessions. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        ),
      ),
    ]),
    AliasId: v.intersect([
      AliasIdOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the alias associated with the fleet to search for active game sessions. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          "A fleet location to search for game sessions. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        ),
      ),
    ]),
    FilterExpression: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>String containing the search criteria for the session search. If no filter expression is included, the request returns results for all game sessions in the fleet that are in <code>ACTIVE</code> status.</p> <p>A filter expression can contain one or multiple conditions. Each condition consists of the following:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Comparator</b> -- Valid comparators are: <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. </p> </li> <li> <p> <b>Value</b> -- Value to be searched for. Values may be numbers, boolean values (true/false) or strings depending on the operand. String values are case sensitive and must be enclosed in single quotes. Special characters must be escaped. Boolean and string values can only be used with the comparators <code>=</code> and <code>&lt;&gt;</code>. For example, the following filter expression searches on <code>gameSessionName</code>: "<code>FilterExpression": "gameSessionName = \'Matt\\\\\'s Awesome Game 1\'"</code>. </p> </li> </ul> <p>To chain multiple conditions in a single expression, use the logical keywords <code>AND</code>, <code>OR</code>, and <code>NOT</code> and parentheses as needed. For example: <code>x AND y AND NOT z</code>, <code>NOT (x OR y)</code>.</p> <p>Session search evaluates conditions from left to right using the following precedence rules:</p> <ol> <li> <p> <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code> </p> </li> <li> <p>Parentheses</p> </li> <li> <p>NOT</p> </li> <li> <p>AND</p> </li> <li> <p>OR</p> </li> </ol> <p>For example, this filter expression retrieves game sessions hosting at least ten players that have an open player slot: <code>"maximumSessions&gt;=10 AND hasAvailablePlayerSessions=true"</code>. </p>',
        ),
      ),
    ]),
    SortExpression: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Instructions on how to sort the search results. If no sort expression is included, the request returns results in random order. A sort expression consists of the following elements:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Order</b> -- Valid sort orders are <code>ASC</code> (ascending) and <code>DESC</code> (descending).</p> </li> </ul> <p>For example, this sort expression returns the oldest active sessions first: <code>"SortExpression": "creationTimeMillis ASC"</code>. Results with a null value for the sort operand are returned at the end of the list.</p>',
        ),
      ),
    ]),
    Limit: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. The maximum number of results returned is 20, even if this value is not set or is set higher than 20. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        ),
      ),
    ]),
  }),
)

export type SearchGameSessionsInput = v.InferOutput<typeof SearchGameSessionsInputSchema>

export const StartFleetActionsOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the fleet to restart actions on.')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
  }),
)

export type StartFleetActionsOutput = v.InferOutput<typeof StartFleetActionsOutputSchema>

export const StartFleetActionsInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to restart actions on. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Actions: v.intersect([
    FleetActionListSchema,
    v.pipe(v.any(), v.description('List of actions to restart on the fleet.')),
  ]),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fleet location to restart fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        ),
      ),
    ]),
  ),
})

export type StartFleetActionsInput = v.InferOutput<typeof StartFleetActionsInputSchema>

export const StartGameSessionPlacementOutputSchema = v.partial(
  v.object({
    GameSessionPlacement: v.intersect([
      GameSessionPlacementSchema,
      v.pipe(
        v.any(),
        v.description(
          'Object that describes the newly created game session placement. This object includes all the information provided in the request, as well as start/end time stamps and placement status. ',
        ),
      ),
    ]),
  }),
)

export type StartGameSessionPlacementOutput = v.InferOutput<
  typeof StartGameSessionPlacementOutputSchema
>

export const DesiredPlayerSessionSchema = v.pipe(
  v.partial(
    v.object({
      PlayerId: v.intersect([
        NonZeroAndMaxStringSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for a player to associate with the player session.'),
        ),
      ]),
      PlayerData: v.intersect([
        PlayerDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Player information for use when creating player sessions using a game session placement request.',
  ),
)

export type DesiredPlayerSession = v.InferOutput<typeof DesiredPlayerSessionSchema>

export const DesiredPlayerSessionListSchema = v.array(DesiredPlayerSessionSchema)

export type DesiredPlayerSessionList = v.InferOutput<typeof DesiredPlayerSessionListSchema>

export const StartGameSessionPlacementInputSchema = v.object({
  PlacementId: v.intersect([
    IdStringModelSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier to assign to the new game session placement. This value is developer-defined. The value must be unique across all Regions and cannot be reused.',
      ),
    ),
  ]),
  GameSessionQueueName: v.intersect([
    GameSessionQueueNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Name of the queue to use to place the new game session. You can use either the queue name or ARN value. ',
      ),
    ),
  ]),
  GameProperties: v.optional(
    v.intersect([
      GamePropertyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        ),
      ),
    ]),
  ),
  MaximumPlayerSessionCount: v.intersect([
    WholeNumberSchema,
    v.pipe(
      v.any(),
      v.description(
        'The maximum number of players that can be connected simultaneously to the game session.',
      ),
    ),
  ]),
  GameSessionName: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        ),
      ),
    ]),
  ),
  PlayerLatencies: v.optional(
    v.intersect([
      PlayerLatencyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions. This information is used to try to place the new game session where it can offer the best possible gameplay experience for the players. ',
        ),
      ),
    ]),
  ),
  DesiredPlayerSessions: v.optional(
    v.intersect([
      DesiredPlayerSessionListSchema,
      v.pipe(
        v.any(),
        v.description('Set of information on each player to create a player session for.'),
      ),
    ]),
  ),
  GameSessionData: v.optional(
    v.intersect([
      LargeGameSessionDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        ),
      ),
    ]),
  ),
})

export type StartGameSessionPlacementInput = v.InferOutput<
  typeof StartGameSessionPlacementInputSchema
>

export const StartMatchBackfillOutputSchema = v.partial(
  v.object({
    MatchmakingTicket: v.intersect([
      MatchmakingTicketSchema,
      v.pipe(
        v.any(),
        v.description(
          'Ticket representing the backfill matchmaking request. This object includes the information in the request, ticket status, and match results as generated during the matchmaking process.',
        ),
      ),
    ]),
  }),
)

export type StartMatchBackfillOutput = v.InferOutput<typeof StartMatchBackfillOutputSchema>

export const StartMatchBackfillInputSchema = v.object({
  TicketId: v.optional(
    v.intersect([
      MatchmakingIdStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the match backfill ticket status and retrieve match results.',
        ),
      ),
    ]),
  ),
  ConfigurationName: v.intersect([
    MatchmakingConfigurationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Name of the matchmaker to use for this request. You can use either the configuration name or ARN value. The ARN of the matchmaker that was used with the original game session is listed in the <code>GameSession</code> object, <code>MatchmakerData</code> property.',
      ),
    ),
  ]),
  GameSessionArn: v.optional(
    v.intersect([
      ArnStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the game session. Use the game session ID. When using FlexMatch as a standalone matchmaking solution, this parameter is not needed. ',
        ),
      ),
    ]),
  ),
  Players: v.intersect([
    PlayerListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Match information on all players that are currently assigned to the game session. This information is used by the matchmaker to find new players and add them to the existing game.</p> <p>You can include up to 199 <code>Players</code> in a <code>StartMatchBackfill</code> request.</p> <ul> <li> <p>PlayerID, PlayerAttributes, Team -- This information is maintained in the <code>GameSession</code> object, <code>MatchmakerData</code> property, for all players who are currently assigned to the game session. The matchmaker data is in JSON syntax, formatted as a string. For more details, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data"> Match Data</a>. </p> <p>The backfill request must specify the team membership for every player. Do not specify team if you are not using backfill.</p> </li> <li> <p>LatencyInMs -- If the matchmaker uses player latency, include a latency value, in milliseconds, for the Region that the game session is currently in. Do not include latency values for any other Region.</p> </li> </ul>',
      ),
    ),
  ]),
})

export type StartMatchBackfillInput = v.InferOutput<typeof StartMatchBackfillInputSchema>

export const StartMatchmakingOutputSchema = v.partial(
  v.object({
    MatchmakingTicket: v.intersect([
      MatchmakingTicketSchema,
      v.pipe(
        v.any(),
        v.description(
          'Ticket representing the matchmaking request. This object include the information included in the request, ticket status, and match results as generated during the matchmaking process.',
        ),
      ),
    ]),
  }),
)

export type StartMatchmakingOutput = v.InferOutput<typeof StartMatchmakingOutputSchema>

export const StartMatchmakingInputSchema = v.object({
  TicketId: v.optional(
    v.intersect([
      MatchmakingIdStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the matchmaking ticket status and retrieve match results.',
        ),
      ),
    ]),
  ),
  ConfigurationName: v.intersect([
    MatchmakingConfigurationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'Name of the matchmaking configuration to use for this request. Matchmaking configurations must exist in the same Region as this request. You can use either the configuration name or ARN value.',
      ),
    ),
  ]),
  Players: v.intersect([
    PlayerListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Information on each player to be matched. This information must include a player ID, and may contain player attributes and latency data to be used in the matchmaking process. After a successful match, <code>Player</code> objects contain the name of the team the player is assigned to.</p> <p>You can include up to 10 <code>Players</code> in a <code>StartMatchmaking</code> request.</p>',
      ),
    ),
  ]),
})

export type StartMatchmakingInput = v.InferOutput<typeof StartMatchmakingInputSchema>

export const StopFleetActionsOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the fleet to stop actions on.')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
  }),
)

export type StopFleetActionsOutput = v.InferOutput<typeof StopFleetActionsOutputSchema>

export const StopFleetActionsInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to stop actions on. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Actions: v.intersect([
    FleetActionListSchema,
    v.pipe(v.any(), v.description('List of actions to suspend on the fleet. ')),
  ]),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fleet location to stop fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        ),
      ),
    ]),
  ),
})

export type StopFleetActionsInput = v.InferOutput<typeof StopFleetActionsInputSchema>

export const StopGameSessionPlacementOutputSchema = v.partial(
  v.object({
    GameSessionPlacement: v.intersect([
      GameSessionPlacementSchema,
      v.pipe(
        v.any(),
        v.description(
          'Object that describes the canceled game session placement, with <code>CANCELLED</code> status and an end time stamp. ',
        ),
      ),
    ]),
  }),
)

export type StopGameSessionPlacementOutput = v.InferOutput<
  typeof StopGameSessionPlacementOutputSchema
>

export const StopGameSessionPlacementInputSchema = v.object({
  PlacementId: v.intersect([
    IdStringModelSchema,
    v.pipe(v.any(), v.description('A unique identifier for a game session placement to stop.')),
  ]),
})

export type StopGameSessionPlacementInput = v.InferOutput<
  typeof StopGameSessionPlacementInputSchema
>

export const StopMatchmakingOutputSchema = v.partial(v.object({}))

export type StopMatchmakingOutput = v.InferOutput<typeof StopMatchmakingOutputSchema>

export const StopMatchmakingInputSchema = v.object({
  TicketId: v.intersect([
    MatchmakingIdStringModelSchema,
    v.pipe(v.any(), v.description('A unique identifier for a matchmaking ticket.')),
  ]),
})

export type StopMatchmakingInput = v.InferOutput<typeof StopMatchmakingInputSchema>

export const SuspendGameServerGroupOutputSchema = v.partial(
  v.object({
    GameServerGroup: v.intersect([
      GameServerGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the suspended activity.',
        ),
      ),
    ]),
  }),
)

export type SuspendGameServerGroupOutput = v.InferOutput<typeof SuspendGameServerGroupOutputSchema>

export const SuspendGameServerGroupInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group. Use either the name or ARN value.',
      ),
    ),
  ]),
  SuspendActions: v.intersect([
    GameServerGroupActionsSchema,
    v.pipe(v.any(), v.description('The activity to suspend for this game server group.')),
  ]),
})

export type SuspendGameServerGroupInput = v.InferOutput<typeof SuspendGameServerGroupInputSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to assign tags to. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of one or more tags to assign to the specified Amazon GameLift resource. Tags are developer-defined and structured as key-value pairs. The maximum tag limit may be lower than stated. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> for tagging limits.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to remove tags from. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of one or more tag keys to remove from the specified Amazon GameLift resource. ',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAliasOutputSchema = v.partial(
  v.object({
    Alias: v.intersect([
      AliasSchema,
      v.pipe(v.any(), v.description('The updated alias resource.')),
    ]),
  }),
)

export type UpdateAliasOutput = v.InferOutput<typeof UpdateAliasOutputSchema>

export const UpdateAliasInputSchema = v.object({
  AliasId: v.intersect([
    AliasIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the alias that you want to update. You can use either the alias ID or ARN value.',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NonBlankAndLengthConstraintStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(v.any(), v.description('A human-readable description of the alias.')),
    ]),
  ),
  RoutingStrategy: v.optional(
    v.intersect([
      RoutingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          'The routing configuration, including routing type and fleet target, for the alias.',
        ),
      ),
    ]),
  ),
})

export type UpdateAliasInput = v.InferOutput<typeof UpdateAliasInputSchema>

export const UpdateBuildOutputSchema = v.partial(
  v.object({
    Build: v.intersect([
      BuildSchema,
      v.pipe(v.any(), v.description('The updated build resource.')),
    ]),
  }),
)

export type UpdateBuildOutput = v.InferOutput<typeof UpdateBuildOutputSchema>

export const UpdateBuildInputSchema = v.object({
  BuildId: v.intersect([
    BuildIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the build to update. You can use either the build ID or ARN value. ',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A descriptive label associated with a build. Build names don't need to be unique. ",
        ),
      ),
    ]),
  ),
  Version: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Version information associated with a build or script. Version strings don't need to be unique.",
        ),
      ),
    ]),
  ),
})

export type UpdateBuildInput = v.InferOutput<typeof UpdateBuildInputSchema>

export const UpdateFleetAttributesOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the fleet that was updated.')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
  }),
)

export type UpdateFleetAttributesOutput = v.InferOutput<typeof UpdateFleetAttributesOutputSchema>

export const UpdateFleetAttributesInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to update attribute metadata for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
        ),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(v.any(), v.description('A human-readable description of a fleet.')),
    ]),
  ),
  NewGameSessionProtectionPolicy: v.optional(
    v.intersect([
      ProtectionPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The game session protection policy to apply to all new instances created in this fleet. Instances that already exist are not affected. You can set protection for individual instances using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a> .</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ResourceCreationLimitPolicy: v.optional(
    v.intersect([
      ResourceCreationLimitPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'Policy settings that limit the number of game sessions an individual player can create over a span of time. ',
        ),
      ),
    ]),
  ),
  MetricGroups: v.optional(
    v.intersect([
      MetricGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a metric group to add this fleet to. Use a metric group in Amazon CloudWatch to aggregate the metrics from multiple fleets. Provide an existing metric group name, or create a new metric group by providing a new name. A fleet can only be in one metric group at a time.',
        ),
      ),
    ]),
  ),
  AnywhereConfiguration: v.optional(
    v.intersect([
      AnywhereConfigurationSchema,
      v.pipe(v.any(), v.description('Amazon GameLift Anywhere configuration options.')),
    ]),
  ),
})

export type UpdateFleetAttributesInput = v.InferOutput<typeof UpdateFleetAttributesInputSchema>

export const UpdateFleetCapacityOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the fleet that was updated.')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
        ),
      ),
    ]),
    Location: v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The remote location being updated, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        ),
      ),
    ]),
  }),
)

export type UpdateFleetCapacityOutput = v.InferOutput<typeof UpdateFleetCapacityOutputSchema>

export const UpdateFleetCapacityInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to update capacity settings for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  DesiredInstances: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of Amazon EC2 instances you want to maintain in the specified fleet location. This value must fall between the minimum and maximum size limits.',
        ),
      ),
    ]),
  ),
  MinSize: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The minimum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 0.',
        ),
      ),
    ]),
  ),
  MaxSize: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 1.',
        ),
      ),
    ]),
  ),
  Location: v.optional(
    v.intersect([
      LocationStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a remote location to update fleet capacity settings for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
        ),
      ),
    ]),
  ),
})

export type UpdateFleetCapacityInput = v.InferOutput<typeof UpdateFleetCapacityInputSchema>

export const UpdateFleetPortSettingsOutputSchema = v.partial(
  v.object({
    FleetId: v.intersect([
      FleetIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the fleet that was updated.')),
    ]),
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        ),
      ),
    ]),
  }),
)

export type UpdateFleetPortSettingsOutput = v.InferOutput<
  typeof UpdateFleetPortSettingsOutputSchema
>

export const UpdateFleetPortSettingsInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to update port settings for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  InboundPermissionAuthorizations: v.optional(
    v.intersect([
      IpPermissionsListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of port settings to be added to the fleet resource.'),
      ),
    ]),
  ),
  InboundPermissionRevocations: v.optional(
    v.intersect([
      IpPermissionsListSchema,
      v.pipe(
        v.any(),
        v.description('A collection of port settings to be removed from the fleet resource.'),
      ),
    ]),
  ),
})

export type UpdateFleetPortSettingsInput = v.InferOutput<typeof UpdateFleetPortSettingsInputSchema>

export const UpdateGameServerOutputSchema = v.partial(
  v.object({
    GameServer: v.intersect([
      GameServerSchema,
      v.pipe(v.any(), v.description('Object that describes the newly updated game server.')),
    ]),
  }),
)

export type UpdateGameServerOutput = v.InferOutput<typeof UpdateGameServerOutputSchema>

export const GameServerHealthCheckSchema = v.literal('HEALTHY')

export type GameServerHealthCheck = v.InferOutput<typeof GameServerHealthCheckSchema>

export const UpdateGameServerInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group where the game server is running.',
      ),
    ),
  ]),
  GameServerId: v.intersect([
    GameServerIdSchema,
    v.pipe(
      v.any(),
      v.description('A custom string that uniquely identifies the game server to update.'),
    ),
  ]),
  GameServerData: v.optional(
    v.intersect([
      GameServerDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        ),
      ),
    ]),
  ),
  UtilizationStatus: v.optional(
    v.intersect([
      GameServerUtilizationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the game server is available or is currently hosting gameplay.',
        ),
      ),
    ]),
  ),
  HealthCheck: v.optional(
    v.intersect([
      GameServerHealthCheckSchema,
      v.pipe(
        v.any(),
        v.description(
          "Indicates health status of the game server. A request that includes this parameter updates the game server's <i>LastHealthCheckTime</i> timestamp. ",
        ),
      ),
    ]),
  ),
})

export type UpdateGameServerInput = v.InferOutput<typeof UpdateGameServerInputSchema>

export const UpdateGameServerGroupOutputSchema = v.partial(
  v.object({
    GameServerGroup: v.intersect([
      GameServerGroupSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that describes the game server group resource with updated properties. ',
        ),
      ),
    ]),
  }),
)

export type UpdateGameServerGroupOutput = v.InferOutput<typeof UpdateGameServerGroupOutputSchema>

export const UpdateGameServerGroupInputSchema = v.object({
  GameServerGroupName: v.intersect([
    GameServerGroupNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the game server group. Use either the name or ARN value.',
      ),
    ),
  ]),
  RoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
        ),
      ),
    ]),
  ),
  InstanceDefinitions: v.optional(
    v.intersect([
      InstanceDefinitionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An updated list of Amazon EC2 instance types to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. This updated list replaces the entire current list of instance definitions for the game server group. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon EC2 User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
        ),
      ),
    ]),
  ),
  GameServerProtectionPolicy: v.optional(
    v.intersect([
      GameServerProtectionPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
        ),
      ),
    ]),
  ),
  BalancingStrategy: v.optional(
    v.intersect([
      BalancingStrategySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateGameServerGroupInput = v.InferOutput<typeof UpdateGameServerGroupInputSchema>

export const UpdateGameSessionOutputSchema = v.partial(
  v.object({
    GameSession: v.intersect([
      GameSessionSchema,
      v.pipe(v.any(), v.description('The updated game session properties.')),
    ]),
  }),
)

export type UpdateGameSessionOutput = v.InferOutput<typeof UpdateGameSessionOutputSchema>

export const UpdateGameSessionInputSchema = v.object({
  GameSessionId: v.intersect([
    ArnStringModelSchema,
    v.pipe(v.any(), v.description('A unique identifier for the game session to update. ')),
  ]),
  MaximumPlayerSessionCount: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of players that can be connected simultaneously to the game session.',
        ),
      ),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        ),
      ),
    ]),
  ),
  PlayerSessionCreationPolicy: v.optional(
    v.intersect([
      PlayerSessionCreationPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'A policy that determines whether the game session is accepting new players.',
        ),
      ),
    ]),
  ),
  ProtectionPolicy: v.optional(
    v.intersect([
      ProtectionPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Game session protection policy to apply to this game session only.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateGameSessionInput = v.InferOutput<typeof UpdateGameSessionInputSchema>

export const UpdateGameSessionQueueOutputSchema = v.partial(
  v.object({
    GameSessionQueue: v.intersect([
      GameSessionQueueSchema,
      v.pipe(
        v.any(),
        v.description('An object that describes the newly updated game session queue.'),
      ),
    ]),
  }),
)

export type UpdateGameSessionQueueOutput = v.InferOutput<typeof UpdateGameSessionQueueOutputSchema>

export const UpdateGameSessionQueueInputSchema = v.object({
  Name: v.intersect([
    GameSessionQueueNameOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
      ),
    ),
  ]),
  TimeoutInSeconds: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
        ),
      ),
    ]),
  ),
  PlayerLatencyPolicies: v.optional(
    v.intersect([
      PlayerLatencyPolicyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. When updating policies, provide a complete collection of policies.',
        ),
      ),
    ]),
  ),
  Destinations: v.optional(
    v.intersect([
      GameSessionQueueDestinationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference. When updating this list, provide a complete list of destinations.',
        ),
      ),
    ]),
  ),
  FilterConfiguration: v.optional(
    v.intersect([
      FilterConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. To remove an existing filter configuration, pass in an empty set.',
        ),
      ),
    ]),
  ),
  PriorityConfiguration: v.optional(
    v.intersect([
      PriorityConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. To remove an existing priority configuration, pass in an empty set.',
        ),
      ),
    ]),
  ),
  CustomEventData: v.optional(
    v.intersect([
      QueueCustomEventDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information to be added to all events that are related to this game session queue.',
        ),
      ),
    ]),
  ),
  NotificationTarget: v.optional(
    v.intersect([
      QueueSnsArnStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
        ),
      ),
    ]),
  ),
})

export type UpdateGameSessionQueueInput = v.InferOutput<typeof UpdateGameSessionQueueInputSchema>

export const UpdateMatchmakingConfigurationOutputSchema = v.partial(
  v.object({
    Configuration: v.intersect([
      MatchmakingConfigurationSchema,
      v.pipe(v.any(), v.description('The updated matchmaking configuration.')),
    ]),
  }),
)

export type UpdateMatchmakingConfigurationOutput = v.InferOutput<
  typeof UpdateMatchmakingConfigurationOutputSchema
>

export const UpdateMatchmakingConfigurationInputSchema = v.object({
  Name: v.intersect([
    MatchmakingConfigurationNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the matchmaking configuration to update. You can use either the configuration name or ARN value. ',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(v.any(), v.description('A description for the matchmaking configuration.')),
    ]),
  ),
  GameSessionQueueArns: v.optional(
    v.intersect([
      QueueArnsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter.',
        ),
      ),
    ]),
  ),
  RequestTimeoutSeconds: v.optional(
    v.intersect([
      MatchmakingRequestTimeoutIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
        ),
      ),
    ]),
  ),
  AcceptanceTimeoutSeconds: v.optional(
    v.intersect([
      MatchmakingAcceptanceTimeoutIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required.',
        ),
      ),
    ]),
  ),
  AcceptanceRequired: v.optional(
    v.intersect([
      BooleanModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
        ),
      ),
    ]),
  ),
  RuleSetName: v.optional(
    v.intersect([
      MatchmakingRuleSetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
        ),
      ),
    ]),
  ),
  NotificationTarget: v.optional(
    v.intersect([
      SnsArnStringModelSchema,
      v.pipe(
        v.any(),
        v.description(
          'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
        ),
      ),
    ]),
  ),
  AdditionalPlayerCount: v.optional(
    v.intersect([
      WholeNumberSchema,
      v.pipe(
        v.any(),
        v.description(
          "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
        ),
      ),
    ]),
  ),
  CustomEventData: v.optional(
    v.intersect([
      CustomEventDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information to add to all events related to the matchmaking configuration. ',
        ),
      ),
    ]),
  ),
  GameProperties: v.optional(
    v.intersect([
      GamePropertyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        ),
      ),
    ]),
  ),
  GameSessionData: v.optional(
    v.intersect([
      GameSessionDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the game session that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        ),
      ),
    ]),
  ),
  BackfillMode: v.optional(
    v.intersect([
      BackfillModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The method that is used to backfill game sessions created with this matchmaking configuration. Specify MANUAL when your game manages backfill requests manually or does not use the match backfill feature. Specify AUTOMATIC to have GameLift create a match backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        ),
      ),
    ]),
  ),
  FlexMatchMode: v.optional(
    v.intersect([
      FlexMatchModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type UpdateMatchmakingConfigurationInput = v.InferOutput<
  typeof UpdateMatchmakingConfigurationInputSchema
>

export const UpdateRuntimeConfigurationOutputSchema = v.partial(
  v.object({
    RuntimeConfiguration: v.intersect([
      RuntimeConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The runtime configuration currently in use by all instances in the fleet. If the update was successful, all property changes are shown. ',
        ),
      ),
    ]),
  }),
)

export type UpdateRuntimeConfigurationOutput = v.InferOutput<
  typeof UpdateRuntimeConfigurationOutputSchema
>

export const UpdateRuntimeConfigurationInputSchema = v.object({
  FleetId: v.intersect([
    FleetIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the fleet to update runtime configuration for. You can use either the fleet ID or ARN value.',
      ),
    ),
  ]),
  RuntimeConfiguration: v.intersect([
    RuntimeConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Instructions for launching server processes on each instance in the fleet. Server processes run either a custom game build executable or a Realtime Servers script. The runtime configuration lists the types of server processes to run on an instance, how to launch them, and the number of processes to run concurrently.',
      ),
    ),
  ]),
})

export type UpdateRuntimeConfigurationInput = v.InferOutput<
  typeof UpdateRuntimeConfigurationInputSchema
>

export const UpdateScriptOutputSchema = v.partial(
  v.object({
    Script: v.intersect([
      ScriptSchema,
      v.pipe(
        v.any(),
        v.description(
          "The newly created script record with a unique script ID. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
        ),
      ),
    ]),
  }),
)

export type UpdateScriptOutput = v.InferOutput<typeof UpdateScriptOutputSchema>

export const UpdateScriptInputSchema = v.object({
  ScriptId: v.intersect([
    ScriptIdOrArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the Realtime script to update. You can use either the script ID or ARN value.',
      ),
    ),
  ]),
  Name: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "A descriptive label that is associated with a script. Script names don't need to be unique.",
        ),
      ),
    ]),
  ),
  Version: v.optional(
    v.intersect([
      NonZeroAndMaxStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "Version information associated with a build or script. Version strings don't need to be unique.",
        ),
      ),
    ]),
  ),
  StorageLocation: v.optional(
    v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
        ),
      ),
    ]),
  ),
  ZipFile: v.optional(
    v.intersect([
      ZipBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateScriptInput = v.InferOutput<typeof UpdateScriptInputSchema>

export const ValidateMatchmakingRuleSetOutputSchema = v.partial(
  v.object({
    Valid: v.intersect([
      BooleanModelSchema,
      v.pipe(v.any(), v.description('A response indicating whether the rule set is valid.')),
    ]),
  }),
)

export type ValidateMatchmakingRuleSetOutput = v.InferOutput<
  typeof ValidateMatchmakingRuleSetOutputSchema
>

export const ValidateMatchmakingRuleSetInputSchema = v.object({
  RuleSetBody: v.intersect([
    RuleSetBodySchema,
    v.pipe(
      v.any(),
      v.description('A collection of matchmaking rules to validate, formatted as a JSON string.'),
    ),
  ]),
})

export type ValidateMatchmakingRuleSetInput = v.InferOutput<
  typeof ValidateMatchmakingRuleSetInputSchema
>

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

export const postXAmzTargetGameLiftAcceptMatchHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.AcceptMatch'),
  }),
  json: AcceptMatchInputSchema,
  response: AcceptMatchOutputSchema,
})

export const postXAmzTargetGameLiftClaimGameServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ClaimGameServer'),
  }),
  json: ClaimGameServerInputSchema,
  response: ClaimGameServerOutputSchema,
})

export const postXAmzTargetGameLiftCreateAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateAlias'),
  }),
  json: CreateAliasInputSchema,
  response: CreateAliasOutputSchema,
})

export const postXAmzTargetGameLiftCreateBuildHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateBuild'),
  }),
  json: CreateBuildInputSchema,
  response: CreateBuildOutputSchema,
})

export const postXAmzTargetGameLiftCreateFleetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateFleet'),
  }),
  json: CreateFleetInputSchema,
  response: CreateFleetOutputSchema,
})

export const postXAmzTargetGameLiftCreateFleetLocationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateFleetLocations'),
  }),
  json: CreateFleetLocationsInputSchema,
  response: CreateFleetLocationsOutputSchema,
})

export const postXAmzTargetGameLiftCreateGameServerGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateGameServerGroup'),
  }),
  json: CreateGameServerGroupInputSchema,
  response: CreateGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftCreateGameSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateGameSession'),
  }),
  json: CreateGameSessionInputSchema,
  response: CreateGameSessionOutputSchema,
})

export const postXAmzTargetGameLiftCreateGameSessionQueueHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateGameSessionQueue'),
  }),
  json: CreateGameSessionQueueInputSchema,
  response: CreateGameSessionQueueOutputSchema,
})

export const postXAmzTargetGameLiftCreateLocationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateLocation'),
  }),
  json: CreateLocationInputSchema,
  response: CreateLocationOutputSchema,
})

export const postXAmzTargetGameLiftCreateMatchmakingConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateMatchmakingConfiguration'),
  }),
  json: CreateMatchmakingConfigurationInputSchema,
  response: CreateMatchmakingConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftCreateMatchmakingRuleSetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateMatchmakingRuleSet'),
  }),
  json: CreateMatchmakingRuleSetInputSchema,
  response: CreateMatchmakingRuleSetOutputSchema,
})

export const postXAmzTargetGameLiftCreatePlayerSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreatePlayerSession'),
  }),
  json: CreatePlayerSessionInputSchema,
  response: CreatePlayerSessionOutputSchema,
})

export const postXAmzTargetGameLiftCreatePlayerSessionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreatePlayerSessions'),
  }),
  json: CreatePlayerSessionsInputSchema,
  response: CreatePlayerSessionsOutputSchema,
})

export const postXAmzTargetGameLiftCreateScriptHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateScript'),
  }),
  json: CreateScriptInputSchema,
  response: CreateScriptOutputSchema,
})

export const postXAmzTargetGameLiftCreateVpcPeeringAuthorizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateVpcPeeringAuthorization'),
  }),
  json: CreateVpcPeeringAuthorizationInputSchema,
  response: CreateVpcPeeringAuthorizationOutputSchema,
})

export const postXAmzTargetGameLiftCreateVpcPeeringConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.CreateVpcPeeringConnection'),
  }),
  json: CreateVpcPeeringConnectionInputSchema,
  response: CreateVpcPeeringConnectionOutputSchema,
})

export const postXAmzTargetGameLiftDeleteAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteAlias'),
  }),
  json: DeleteAliasInputSchema,
})

export const postXAmzTargetGameLiftDeleteBuildHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteBuild'),
  }),
  json: DeleteBuildInputSchema,
})

export const postXAmzTargetGameLiftDeleteFleetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteFleet'),
  }),
  json: DeleteFleetInputSchema,
})

export const postXAmzTargetGameLiftDeleteFleetLocationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteFleetLocations'),
  }),
  json: DeleteFleetLocationsInputSchema,
  response: DeleteFleetLocationsOutputSchema,
})

export const postXAmzTargetGameLiftDeleteGameServerGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteGameServerGroup'),
  }),
  json: DeleteGameServerGroupInputSchema,
  response: DeleteGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftDeleteGameSessionQueueHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteGameSessionQueue'),
  }),
  json: DeleteGameSessionQueueInputSchema,
  response: DeleteGameSessionQueueOutputSchema,
})

export const postXAmzTargetGameLiftDeleteLocationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteLocation'),
  }),
  json: DeleteLocationInputSchema,
  response: DeleteLocationOutputSchema,
})

export const postXAmzTargetGameLiftDeleteMatchmakingConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteMatchmakingConfiguration'),
  }),
  json: DeleteMatchmakingConfigurationInputSchema,
  response: DeleteMatchmakingConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftDeleteMatchmakingRuleSetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteMatchmakingRuleSet'),
  }),
  json: DeleteMatchmakingRuleSetInputSchema,
  response: DeleteMatchmakingRuleSetOutputSchema,
})

export const postXAmzTargetGameLiftDeleteScalingPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteScalingPolicy'),
  }),
  json: DeleteScalingPolicyInputSchema,
})

export const postXAmzTargetGameLiftDeleteScriptHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteScript'),
  }),
  json: DeleteScriptInputSchema,
})

export const postXAmzTargetGameLiftDeleteVpcPeeringAuthorizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteVpcPeeringAuthorization'),
  }),
  json: DeleteVpcPeeringAuthorizationInputSchema,
  response: DeleteVpcPeeringAuthorizationOutputSchema,
})

export const postXAmzTargetGameLiftDeleteVpcPeeringConnectionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeleteVpcPeeringConnection'),
  }),
  json: DeleteVpcPeeringConnectionInputSchema,
  response: DeleteVpcPeeringConnectionOutputSchema,
})

export const postXAmzTargetGameLiftDeregisterComputeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeregisterCompute'),
  }),
  json: DeregisterComputeInputSchema,
  response: DeregisterComputeOutputSchema,
})

export const postXAmzTargetGameLiftDeregisterGameServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DeregisterGameServer'),
  }),
  json: DeregisterGameServerInputSchema,
})

export const postXAmzTargetGameLiftDescribeAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeAlias'),
  }),
  json: DescribeAliasInputSchema,
  response: DescribeAliasOutputSchema,
})

export const postXAmzTargetGameLiftDescribeBuildHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeBuild'),
  }),
  json: DescribeBuildInputSchema,
  response: DescribeBuildOutputSchema,
})

export const postXAmzTargetGameLiftDescribeComputeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeCompute'),
  }),
  json: DescribeComputeInputSchema,
  response: DescribeComputeOutputSchema,
})

export const postXAmzTargetGameLiftDescribeEC2InstanceLimitsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeEC2InstanceLimits'),
  }),
  json: DescribeEC2InstanceLimitsInputSchema,
  response: DescribeEC2InstanceLimitsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetAttributesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetAttributes'),
  }),
  json: DescribeFleetAttributesInputSchema,
  response: DescribeFleetAttributesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetCapacityHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetCapacity'),
  }),
  json: DescribeFleetCapacityInputSchema,
  response: DescribeFleetCapacityOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetEventsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetEvents'),
  }),
  json: DescribeFleetEventsInputSchema,
  response: DescribeFleetEventsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetLocationAttributesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetLocationAttributes'),
  }),
  json: DescribeFleetLocationAttributesInputSchema,
  response: DescribeFleetLocationAttributesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetLocationCapacityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetLocationCapacity'),
  }),
  json: DescribeFleetLocationCapacityInputSchema,
  response: DescribeFleetLocationCapacityOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetLocationUtilizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetLocationUtilization'),
  }),
  json: DescribeFleetLocationUtilizationInputSchema,
  response: DescribeFleetLocationUtilizationOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetPortSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetPortSettings'),
  }),
  json: DescribeFleetPortSettingsInputSchema,
  response: DescribeFleetPortSettingsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetUtilizationHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeFleetUtilization'),
  }),
  json: DescribeFleetUtilizationInputSchema,
  response: DescribeFleetUtilizationOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeGameServer'),
  }),
  json: DescribeGameServerInputSchema,
  response: DescribeGameServerOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameServerGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeGameServerGroup'),
  }),
  json: DescribeGameServerGroupInputSchema,
  response: DescribeGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameServerInstancesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeGameServerInstances'),
  }),
  json: DescribeGameServerInstancesInputSchema,
  response: DescribeGameServerInstancesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionDetailsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeGameSessionDetails'),
  }),
  json: DescribeGameSessionDetailsInputSchema,
  response: DescribeGameSessionDetailsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionPlacementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeGameSessionPlacement'),
  }),
  json: DescribeGameSessionPlacementInputSchema,
  response: DescribeGameSessionPlacementOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionQueuesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeGameSessionQueues'),
  }),
  json: DescribeGameSessionQueuesInputSchema,
  response: DescribeGameSessionQueuesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeGameSessions'),
  }),
  json: DescribeGameSessionsInputSchema,
  response: DescribeGameSessionsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeInstancesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeInstances'),
  }),
  json: DescribeInstancesInputSchema,
  response: DescribeInstancesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeMatchmakingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeMatchmaking'),
  }),
  json: DescribeMatchmakingInputSchema,
  response: DescribeMatchmakingOutputSchema,
})

export const postXAmzTargetGameLiftDescribeMatchmakingConfigurationsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeMatchmakingConfigurations'),
  }),
  json: DescribeMatchmakingConfigurationsInputSchema,
  response: DescribeMatchmakingConfigurationsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeMatchmakingRuleSetsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeMatchmakingRuleSets'),
  }),
  json: DescribeMatchmakingRuleSetsInputSchema,
  response: DescribeMatchmakingRuleSetsOutputSchema,
})

export const postXAmzTargetGameLiftDescribePlayerSessionsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribePlayerSessions'),
  }),
  json: DescribePlayerSessionsInputSchema,
  response: DescribePlayerSessionsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeRuntimeConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeRuntimeConfiguration'),
  }),
  json: DescribeRuntimeConfigurationInputSchema,
  response: DescribeRuntimeConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftDescribeScalingPoliciesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeScalingPolicies'),
  }),
  json: DescribeScalingPoliciesInputSchema,
  response: DescribeScalingPoliciesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeScriptHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeScript'),
  }),
  json: DescribeScriptInputSchema,
  response: DescribeScriptOutputSchema,
})

export const postXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeVpcPeeringAuthorizations'),
  }),
  json: DescribeVpcPeeringAuthorizationsInputSchema,
  response: DescribeVpcPeeringAuthorizationsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeVpcPeeringConnectionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.DescribeVpcPeeringConnections'),
  }),
  json: DescribeVpcPeeringConnectionsInputSchema,
  response: DescribeVpcPeeringConnectionsOutputSchema,
})

export const postXAmzTargetGameLiftGetComputeAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.GetComputeAccess'),
  }),
  json: GetComputeAccessInputSchema,
  response: GetComputeAccessOutputSchema,
})

export const postXAmzTargetGameLiftGetComputeAuthTokenHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.GetComputeAuthToken'),
  }),
  json: GetComputeAuthTokenInputSchema,
  response: GetComputeAuthTokenOutputSchema,
})

export const postXAmzTargetGameLiftGetGameSessionLogUrlHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.GetGameSessionLogUrl'),
  }),
  json: GetGameSessionLogUrlInputSchema,
  response: GetGameSessionLogUrlOutputSchema,
})

export const postXAmzTargetGameLiftGetInstanceAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.GetInstanceAccess'),
  }),
  json: GetInstanceAccessInputSchema,
  response: GetInstanceAccessOutputSchema,
})

export const postXAmzTargetGameLiftListAliasesHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListAliases'),
  }),
  json: ListAliasesInputSchema,
  response: ListAliasesOutputSchema,
})

export const postXAmzTargetGameLiftListBuildsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListBuilds'),
  }),
  json: ListBuildsInputSchema,
  response: ListBuildsOutputSchema,
})

export const postXAmzTargetGameLiftListComputeHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListCompute'),
  }),
  json: ListComputeInputSchema,
  response: ListComputeOutputSchema,
})

export const postXAmzTargetGameLiftListFleetsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListFleets'),
  }),
  json: ListFleetsInputSchema,
  response: ListFleetsOutputSchema,
})

export const postXAmzTargetGameLiftListGameServerGroupsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListGameServerGroups'),
  }),
  json: ListGameServerGroupsInputSchema,
  response: ListGameServerGroupsOutputSchema,
})

export const postXAmzTargetGameLiftListGameServersHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListGameServers'),
  }),
  json: ListGameServersInputSchema,
  response: ListGameServersOutputSchema,
})

export const postXAmzTargetGameLiftListLocationsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListLocations'),
  }),
  json: ListLocationsInputSchema,
  response: ListLocationsOutputSchema,
})

export const postXAmzTargetGameLiftListScriptsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListScripts'),
  }),
  json: ListScriptsInputSchema,
  response: ListScriptsOutputSchema,
})

export const postXAmzTargetGameLiftListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetGameLiftPutScalingPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.PutScalingPolicy'),
  }),
  json: PutScalingPolicyInputSchema,
  response: PutScalingPolicyOutputSchema,
})

export const postXAmzTargetGameLiftRegisterComputeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.RegisterCompute'),
  }),
  json: RegisterComputeInputSchema,
  response: RegisterComputeOutputSchema,
})

export const postXAmzTargetGameLiftRegisterGameServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.RegisterGameServer'),
  }),
  json: RegisterGameServerInputSchema,
  response: RegisterGameServerOutputSchema,
})

export const postXAmzTargetGameLiftRequestUploadCredentialsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.RequestUploadCredentials'),
  }),
  json: RequestUploadCredentialsInputSchema,
  response: RequestUploadCredentialsOutputSchema,
})

export const postXAmzTargetGameLiftResolveAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ResolveAlias'),
  }),
  json: ResolveAliasInputSchema,
  response: ResolveAliasOutputSchema,
})

export const postXAmzTargetGameLiftResumeGameServerGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ResumeGameServerGroup'),
  }),
  json: ResumeGameServerGroupInputSchema,
  response: ResumeGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftSearchGameSessionsHandler = defineHandler({
  query: v.partial(v.object({ Limit: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.SearchGameSessions'),
  }),
  json: SearchGameSessionsInputSchema,
  response: SearchGameSessionsOutputSchema,
})

export const postXAmzTargetGameLiftStartFleetActionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.StartFleetActions'),
  }),
  json: StartFleetActionsInputSchema,
  response: StartFleetActionsOutputSchema,
})

export const postXAmzTargetGameLiftStartGameSessionPlacementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.StartGameSessionPlacement'),
  }),
  json: StartGameSessionPlacementInputSchema,
  response: StartGameSessionPlacementOutputSchema,
})

export const postXAmzTargetGameLiftStartMatchBackfillHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.StartMatchBackfill'),
  }),
  json: StartMatchBackfillInputSchema,
  response: StartMatchBackfillOutputSchema,
})

export const postXAmzTargetGameLiftStartMatchmakingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.StartMatchmaking'),
  }),
  json: StartMatchmakingInputSchema,
  response: StartMatchmakingOutputSchema,
})

export const postXAmzTargetGameLiftStopFleetActionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.StopFleetActions'),
  }),
  json: StopFleetActionsInputSchema,
  response: StopFleetActionsOutputSchema,
})

export const postXAmzTargetGameLiftStopGameSessionPlacementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.StopGameSessionPlacement'),
  }),
  json: StopGameSessionPlacementInputSchema,
  response: StopGameSessionPlacementOutputSchema,
})

export const postXAmzTargetGameLiftStopMatchmakingHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.StopMatchmaking'),
  }),
  json: StopMatchmakingInputSchema,
  response: StopMatchmakingOutputSchema,
})

export const postXAmzTargetGameLiftSuspendGameServerGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.SuspendGameServerGroup'),
  }),
  json: SuspendGameServerGroupInputSchema,
  response: SuspendGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetGameLiftUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetGameLiftUpdateAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateAlias'),
  }),
  json: UpdateAliasInputSchema,
  response: UpdateAliasOutputSchema,
})

export const postXAmzTargetGameLiftUpdateBuildHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateBuild'),
  }),
  json: UpdateBuildInputSchema,
  response: UpdateBuildOutputSchema,
})

export const postXAmzTargetGameLiftUpdateFleetAttributesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateFleetAttributes'),
  }),
  json: UpdateFleetAttributesInputSchema,
  response: UpdateFleetAttributesOutputSchema,
})

export const postXAmzTargetGameLiftUpdateFleetCapacityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateFleetCapacity'),
  }),
  json: UpdateFleetCapacityInputSchema,
  response: UpdateFleetCapacityOutputSchema,
})

export const postXAmzTargetGameLiftUpdateFleetPortSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateFleetPortSettings'),
  }),
  json: UpdateFleetPortSettingsInputSchema,
  response: UpdateFleetPortSettingsOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateGameServer'),
  }),
  json: UpdateGameServerInputSchema,
  response: UpdateGameServerOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameServerGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateGameServerGroup'),
  }),
  json: UpdateGameServerGroupInputSchema,
  response: UpdateGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameSessionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateGameSession'),
  }),
  json: UpdateGameSessionInputSchema,
  response: UpdateGameSessionOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameSessionQueueHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateGameSessionQueue'),
  }),
  json: UpdateGameSessionQueueInputSchema,
  response: UpdateGameSessionQueueOutputSchema,
})

export const postXAmzTargetGameLiftUpdateMatchmakingConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateMatchmakingConfiguration'),
  }),
  json: UpdateMatchmakingConfigurationInputSchema,
  response: UpdateMatchmakingConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftUpdateRuntimeConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateRuntimeConfiguration'),
  }),
  json: UpdateRuntimeConfigurationInputSchema,
  response: UpdateRuntimeConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftUpdateScriptHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.UpdateScript'),
  }),
  json: UpdateScriptInputSchema,
  response: UpdateScriptOutputSchema,
})

export const postXAmzTargetGameLiftValidateMatchmakingRuleSetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GameLift.ValidateMatchmakingRuleSet'),
  }),
  json: ValidateMatchmakingRuleSetInputSchema,
  response: ValidateMatchmakingRuleSetOutputSchema,
})
