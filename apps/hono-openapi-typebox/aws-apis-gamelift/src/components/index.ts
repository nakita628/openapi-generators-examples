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

export const AcceptMatchOutputSchema = Type.Object({}, { ref: 'AcceptMatchOutput' })

export type AcceptMatchOutput = Static<typeof AcceptMatchOutputSchema>

export const MatchmakingIdStringModelSchema = Type.String({
  ref: 'MatchmakingIdStringModel',
  pattern: '[a-zA-Z0-9-\\.]*',
  maxLength: 128,
})

export type MatchmakingIdStringModel = Static<typeof MatchmakingIdStringModelSchema>

export const NonZeroAndMaxStringSchema = Type.String({
  ref: 'NonZeroAndMaxString',
  minLength: 1,
  maxLength: 1024,
})

export type NonZeroAndMaxString = Static<typeof NonZeroAndMaxStringSchema>

export const StringListSchema = Type.Array(NonZeroAndMaxStringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const AcceptanceTypeSchema = Type.Union([Type.Literal('ACCEPT'), Type.Literal('REJECT')], {
  ref: 'AcceptanceType',
})

export type AcceptanceType = Static<typeof AcceptanceTypeSchema>

export const AcceptMatchInputSchema = Type.Object(
  {
    TicketId: Type.Intersect([
      MatchmakingIdStringModelSchema,
      Type.Any({
        description:
          'A unique identifier for a matchmaking ticket. The ticket must be in status <code>REQUIRES_ACCEPTANCE</code>; otherwise this request will fail.',
      }),
    ]),
    PlayerIds: Type.Intersect([
      StringListSchema,
      Type.Any({
        description:
          'A unique identifier for a player delivering the response. This parameter can include one or multiple player IDs.',
      }),
    ]),
    AcceptanceType: Type.Intersect([
      AcceptanceTypeSchema,
      Type.Any({ description: 'Player response to the proposed match.' }),
    ]),
  },
  { ref: 'AcceptMatchInput' },
)

export type AcceptMatchInput = Static<typeof AcceptMatchInputSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const UnsupportedRegionExceptionSchema = Type.Any({ ref: 'UnsupportedRegionException' })

export type UnsupportedRegionException = Static<typeof UnsupportedRegionExceptionSchema>

export const GameServerGroupNameSchema = Type.String({
  ref: 'GameServerGroupName',
  pattern: '[a-zA-Z0-9-\\.]+',
  minLength: 1,
  maxLength: 128,
})

export type GameServerGroupName = Static<typeof GameServerGroupNameSchema>

export const GameServerGroupArnSchema = Type.String({
  ref: 'GameServerGroupArn',
  pattern: '^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]*',
  minLength: 1,
  maxLength: 256,
})

export type GameServerGroupArn = Static<typeof GameServerGroupArnSchema>

export const GameServerIdSchema = Type.String({
  ref: 'GameServerId',
  pattern: '[a-zA-Z0-9-\\.]+',
  minLength: 3,
  maxLength: 128,
})

export type GameServerId = Static<typeof GameServerIdSchema>

export const GameServerInstanceIdSchema = Type.String({
  ref: 'GameServerInstanceId',
  pattern: '^i-[0-9a-zA-Z]{17}$',
  minLength: 19,
  maxLength: 19,
})

export type GameServerInstanceId = Static<typeof GameServerInstanceIdSchema>

export const GameServerConnectionInfoSchema = Type.String({
  ref: 'GameServerConnectionInfo',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 512,
})

export type GameServerConnectionInfo = Static<typeof GameServerConnectionInfoSchema>

export const GameServerDataSchema = Type.String({
  ref: 'GameServerData',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export type GameServerData = Static<typeof GameServerDataSchema>

export const GameServerClaimStatusSchema = Type.Literal('CLAIMED', { ref: 'GameServerClaimStatus' })

export type GameServerClaimStatus = Static<typeof GameServerClaimStatusSchema>

export const GameServerUtilizationStatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('UTILIZED')],
  { ref: 'GameServerUtilizationStatus' },
)

export type GameServerUtilizationStatus = Static<typeof GameServerUtilizationStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const GameServerSchema = Type.Object(
  {
    GameServerGroupName: Type.Optional(
      Type.Intersect([
        GameServerGroupNameSchema,
        Type.Any({
          description:
            'A unique identifier for the game server group where the game server is running.',
        }),
      ]),
    ),
    GameServerGroupArn: Type.Optional(
      Type.Intersect([
        GameServerGroupArnSchema,
        Type.Any({
          description:
            'The ARN identifier for the game server group where the game server is located.',
        }),
      ]),
    ),
    GameServerId: Type.Optional(
      Type.Intersect([
        GameServerIdSchema,
        Type.Any({
          description:
            'A custom string that uniquely identifies the game server. Game server IDs are developer-defined and are unique across all game server groups in an Amazon Web Services account.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        GameServerInstanceIdSchema,
        Type.Any({
          description:
            'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
        }),
      ]),
    ),
    ConnectionInfo: Type.Optional(
      Type.Intersect([
        GameServerConnectionInfoSchema,
        Type.Any({
          description:
            'The port and IP address that must be used to establish a client connection to the game server.',
        }),
      ]),
    ),
    GameServerData: Type.Optional(
      Type.Intersect([
        GameServerDataSchema,
        Type.Any({
          description:
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers.',
        }),
      ]),
    ),
    ClaimStatus: Type.Optional(
      Type.Intersect([
        GameServerClaimStatusSchema,
        Type.Any({
          description:
            'Indicates when an available game server has been reserved for gameplay but has not yet started hosting a game. Once it is claimed, the game server remains in <code>CLAIMED</code> status for a maximum of one minute. During this time, game clients connect to the game server to start the game and trigger the game server to update its utilization status. After one minute, the game server claim status reverts to null.',
        }),
      ]),
    ),
    UtilizationStatus: Type.Optional(
      Type.Intersect([
        GameServerUtilizationStatusSchema,
        Type.Any({
          description:
            '<p>Indicates whether the game server is currently available for new games or is busy. Possible statuses include:</p> <ul> <li> <p> <code>AVAILABLE</code> - The game server is available to be claimed. A game server that has been claimed remains in this status until it reports game hosting activity. </p> </li> <li> <p> <code>UTILIZED</code> - The game server is currently hosting a game session with players. </p> </li> </ul>',
        }),
      ]),
    ),
    RegistrationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Timestamp that indicates when the game server registered. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    LastClaimTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Timestamp that indicates the last time the game server was claimed. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). This value is used to calculate when a claimed game server\'s status should revert to null.',
        }),
      ]),
    ),
    LastHealthCheckTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Timestamp that indicates the last time the game server was updated with health status. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). After game server registration, this property is only changed when a game server update specifies a health check value.',
        }),
      ]),
    ),
  },
  {
    ref: 'GameServer',
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties describing a game server that is running on an instance in a game server group. </p> <p>A game server is created by a successful call to <code>RegisterGameServer</code> and deleted by calling <code>DeregisterGameServer</code>. A game server is claimed to host a game session by calling <code>ClaimGameServer</code>. </p>',
  },
)

export type GameServer = Static<typeof GameServerSchema>

export const ClaimGameServerOutputSchema = Type.Object(
  {
    GameServer: Type.Optional(
      Type.Intersect([
        GameServerSchema,
        Type.Any({ description: 'Object that describes the newly claimed game server.' }),
      ]),
    ),
  },
  { ref: 'ClaimGameServerOutput' },
)

export type ClaimGameServerOutput = Static<typeof ClaimGameServerOutputSchema>

export const GameServerGroupNameOrArnSchema = Type.String({
  ref: 'GameServerGroupNameOrArn',
  pattern: '[a-zA-Z0-9-\\.]+|^arn:.*:gameservergroup\\/[a-zA-Z0-9-\\.]+',
  minLength: 1,
  maxLength: 256,
})

export type GameServerGroupNameOrArn = Static<typeof GameServerGroupNameOrArnSchema>

export const ClaimGameServerInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group where the game server is running. If you are not specifying a game server to claim, this value identifies where you want Amazon GameLift FleetIQ to look for an available game server to claim. ',
      }),
    ]),
    GameServerId: Type.Optional(
      Type.Intersect([
        GameServerIdSchema,
        Type.Any({
          description:
            'A custom string that uniquely identifies the game server to claim. If this parameter is left empty, Amazon GameLift FleetIQ searches for an available game server in the specified game server group.',
        }),
      ]),
    ),
    GameServerData: Type.Optional(
      Type.Intersect([
        GameServerDataSchema,
        Type.Any({
          description:
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        }),
      ]),
    ),
  },
  { ref: 'ClaimGameServerInput' },
)

export type ClaimGameServerInput = Static<typeof ClaimGameServerInputSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const OutOfCapacityExceptionSchema = Type.Any({ ref: 'OutOfCapacityException' })

export type OutOfCapacityException = Static<typeof OutOfCapacityExceptionSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const AliasIdSchema = Type.String({ ref: 'AliasId', pattern: '^alias-\\S+' })

export type AliasId = Static<typeof AliasIdSchema>

export const NonBlankAndLengthConstraintStringSchema = Type.String({
  ref: 'NonBlankAndLengthConstraintString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 1024,
})

export type NonBlankAndLengthConstraintString = Static<
  typeof NonBlankAndLengthConstraintStringSchema
>

export const AliasArnSchema = Type.String({
  ref: 'AliasArn',
  pattern: '^arn:.*:alias\\/alias-\\S+',
})

export type AliasArn = Static<typeof AliasArnSchema>

export const FreeTextSchema = Type.String({ ref: 'FreeText' })

export type FreeText = Static<typeof FreeTextSchema>

export const RoutingStrategyTypeSchema = Type.Union(
  [Type.Literal('SIMPLE'), Type.Literal('TERMINAL')],
  { ref: 'RoutingStrategyType' },
)

export type RoutingStrategyType = Static<typeof RoutingStrategyTypeSchema>

export const FleetIdSchema = Type.String({ ref: 'FleetId', pattern: '^fleet-\\S+' })

export type FleetId = Static<typeof FleetIdSchema>

export const RoutingStrategySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        RoutingStrategyTypeSchema,
        Type.Any({
          description:
            '<p>The type of routing strategy for the alias.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> - The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> - The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the message embedded.</p> </li> </ul>',
        }),
      ]),
    ),
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet that the alias points to. This value is the fleet ID, not the fleet ARN.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        FreeTextSchema,
        Type.Any({ description: 'The message text to be used with a terminal routing strategy.' }),
      ]),
    ),
  },
  {
    ref: 'RoutingStrategy',
    description:
      '<p>The routing configuration for a fleet alias.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type RoutingStrategy = Static<typeof RoutingStrategySchema>

export const AliasSchema = Type.Object(
  {
    AliasId: Type.Optional(
      Type.Intersect([
        AliasIdSchema,
        Type.Any({
          description: 'A unique identifier for the alias. Alias IDs are unique within a Region.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonBlankAndLengthConstraintStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
        }),
      ]),
    ),
    AliasArn: Type.Optional(
      Type.Intersect([
        AliasArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift alias resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::alias/alias-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift alias ARN, the resource ID matches the alias ID value.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        FreeTextSchema,
        Type.Any({ description: 'A human-readable description of an alias.' }),
      ]),
    ),
    RoutingStrategy: Type.Optional(
      Type.Intersect([
        RoutingStrategySchema,
        Type.Any({
          description:
            'The routing configuration, including routing type and fleet target, for the alias. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time that this data object was last modified. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'Alias',
    description:
      '<p>Properties that describe an alias resource.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type Alias = Static<typeof AliasSchema>

export const CreateAliasOutputSchema = Type.Object(
  {
    Alias: Type.Optional(
      Type.Intersect([AliasSchema, Type.Any({ description: 'The newly created alias resource.' })]),
    ),
  },
  { ref: 'CreateAliasOutput' },
)

export type CreateAliasOutput = Static<typeof CreateAliasOutputSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'The key for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The value for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>A label that you can assign to a Amazon GameLift resource. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href="http://aws.amazon.com/answers/account-management/aws-tagging-strategies/"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateAliasInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonBlankAndLengthConstraintStringSchema,
      Type.Any({
        description:
          'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A human-readable description of the alias.' }),
      ]),
    ),
    RoutingStrategy: Type.Intersect([
      RoutingStrategySchema,
      Type.Any({
        description:
          'The routing configuration, including routing type and fleet target, for the alias. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new alias resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAliasInput' },
)

export type CreateAliasInput = Static<typeof CreateAliasInputSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const TaggingFailedExceptionSchema = Type.Any({ ref: 'TaggingFailedException' })

export type TaggingFailedException = Static<typeof TaggingFailedExceptionSchema>

export const BuildIdSchema = Type.String({ ref: 'BuildId', pattern: '^build-\\S+' })

export type BuildId = Static<typeof BuildIdSchema>

export const BuildArnSchema = Type.String({
  ref: 'BuildArn',
  pattern: '^arn:.*:build\\/build-\\S+',
})

export type BuildArn = Static<typeof BuildArnSchema>

export const BuildStatusSchema = Type.Union(
  [Type.Literal('INITIALIZED'), Type.Literal('READY'), Type.Literal('FAILED')],
  { ref: 'BuildStatus' },
)

export type BuildStatus = Static<typeof BuildStatusSchema>

export const PositiveLongSchema = Type.Integer({ ref: 'PositiveLong', minimum: 1 })

export type PositiveLong = Static<typeof PositiveLongSchema>

export const OperatingSystemSchema = Type.Union(
  [
    Type.Literal('WINDOWS_2012'),
    Type.Literal('AMAZON_LINUX'),
    Type.Literal('AMAZON_LINUX_2'),
    Type.Literal('WINDOWS_2016'),
  ],
  { ref: 'OperatingSystem' },
)

export type OperatingSystem = Static<typeof OperatingSystemSchema>

export const ServerSdkVersionSchema = Type.String({
  ref: 'ServerSdkVersion',
  pattern: '^\\d+\\.\\d+\\.\\d+$',
  maxLength: 128,
  description: 'Data type used for server SDK version.',
})

export type ServerSdkVersion = Static<typeof ServerSdkVersionSchema>

export const BuildSchema = Type.Object(
  {
    BuildId: Type.Optional(
      Type.Intersect([
        BuildIdSchema,
        Type.Any({ description: 'A unique identifier for the build.' }),
      ]),
    ),
    BuildArn: Type.Optional(
      Type.Intersect([
        BuildArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) assigned to a Amazon GameLift build resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::build/build-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift build ARN, the resource ID matches the <i>BuildId</i> value.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        FreeTextSchema,
        Type.Any({
          description:
            'A descriptive label associated with a build. Build names don\'t need to be unique. It can be set using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateBuild.html">CreateBuild</a> or <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/UpdateBuild">UpdateBuild</a>.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        FreeTextSchema,
        Type.Any({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        BuildStatusSchema,
        Type.Any({
          description:
            '<p>Current status of the build.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
        }),
      ]),
    ),
    SizeOnDisk: Type.Optional(
      Type.Intersect([
        PositiveLongSchema,
        Type.Any({
          description:
            'File size of the uploaded game build, expressed in bytes. When the build status is <code>INITIALIZED</code> or when using a custom Amazon S3 storage location, this value is 0.',
        }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            'Operating system that the game server binaries are built to run on. This value determines the type of fleet resources that you can use for this build.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    ServerSdkVersion: Type.Optional(
      Type.Intersect([
        ServerSdkVersionSchema,
        Type.Any({
          description: 'The Amazon GameLift Server SDK version used to develop your game server.',
        }),
      ]),
    ),
  },
  {
    ref: 'Build',
    description:
      '<p>Properties describing a custom game build.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type Build = Static<typeof BuildSchema>

export const NonEmptyStringSchema = Type.String({ ref: 'NonEmptyString', minLength: 1 })

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const AwsCredentialsSchema = Type.Object(
  {
    AccessKeyId: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Temporary key allowing access to the Amazon GameLift S3 account.',
        }),
      ]),
    ),
    SecretAccessKey: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'Temporary secret key allowing access to the Amazon GameLift S3 account.',
        }),
      ]),
    ),
    SessionToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Token used to associate a specific build ID with the files uploaded using these credentials.',
        }),
      ]),
    ),
  },
  {
    ref: 'AwsCredentials',
    description:
      'Temporary access credentials used for uploading game build files to Amazon GameLift. They are valid for a limited time. If they expire before you upload your game build, get a new set by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>.',
  },
)

export type AwsCredentials = Static<typeof AwsCredentialsSchema>

export const S3LocationSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "<p>An Amazon S3 bucket identifier. Thename of the S3 bucket.</p> <note> <p>Amazon GameLift doesn't support uploading from Amazon S3 buckets with names that contain a dot (.).</p> </note>",
        }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description: 'The name of the zip file that contains the build files or script files. ',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access the S3 bucket.',
        }),
      ]),
    ),
    ObjectVersion: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'The version of the file, if object versioning is turned on for the bucket. Amazon GameLift uses this information when retrieving files from an S3 bucket that you own. Use this parameter to specify a specific version of the file. If not set, the latest version of the file is retrieved. ',
        }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description:
      'The location in Amazon S3 where build or script files are stored for access by Amazon GameLift.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const CreateBuildOutputSchema = Type.Object(
  {
    Build: Type.Optional(
      Type.Intersect([
        BuildSchema,
        Type.Any({
          description:
            'The newly created build resource, including a unique build IDs and status. ',
        }),
      ]),
    ),
    UploadCredentials: Type.Optional(
      Type.Intersect([
        AwsCredentialsSchema,
        Type.Any({
          description:
            'This element is returned only when the operation is called without a storage location. It contains credentials to use when you are uploading a build file to an Amazon S3 bucket that is owned by Amazon GameLift. Credentials have a limited life span. To refresh these credentials, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>. ',
        }),
      ]),
    ),
    StorageLocation: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'Amazon S3 location for your game build file, including bucket name and key.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBuildOutput' },
)

export type CreateBuildOutput = Static<typeof CreateBuildOutputSchema>

export const CreateBuildInputSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "A descriptive label associated with a build. Build names don't need to be unique. You can change this value later. ",
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique. You can change this value later. ",
        }),
      ]),
    ),
    StorageLocation: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            '<p>Information indicating where your game build files are stored. Use this parameter only when creating a build with files stored in an Amazon S3 bucket that you own. The storage location must specify an Amazon S3 bucket name and key. The location must also specify a role ARN that you set up to allow Amazon GameLift to access your Amazon S3 bucket. The S3 bucket and your new build must be in the same Region.</p> <p>If a <code>StorageLocation</code> is specified, the size of your file can be found in your Amazon S3 bucket. Amazon GameLift will report a <code>SizeOnDisk</code> of 0. </p>',
        }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            "The operating system that you built the game server binaries to run on. This value determines the type of fleet resources that you can use for this build. If your game build contains multiple executables, they all must run on the same operating system. If an operating system isn't specified when creating a build, Amazon GameLift uses the default value (WINDOWS_2012). This value can't be changed later.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new build resource. Tags are developer defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
        }),
      ]),
    ),
    ServerSdkVersion: Type.Optional(
      Type.Intersect([
        ServerSdkVersionSchema,
        Type.Any({
          description:
            'A server SDK version you used when integrating your game server build with Amazon GameLift. For more information see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-custom-intro.html">Integrate games with custom game servers</a>. By default Amazon GameLift sets this value to <code>4.0.2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBuildInput' },
)

export type CreateBuildInput = Static<typeof CreateBuildInputSchema>

export const FleetArnSchema = Type.String({
  ref: 'FleetArn',
  pattern: '^arn:.*:fleet\\/fleet-\\S+',
})

export type FleetArn = Static<typeof FleetArnSchema>

export const FleetTypeSchema = Type.Union([Type.Literal('ON_DEMAND'), Type.Literal('SPOT')], {
  ref: 'FleetType',
})

export type FleetType = Static<typeof FleetTypeSchema>

export const EC2InstanceTypeSchema = Type.Union(
  [
    Type.Literal('t2.micro'),
    Type.Literal('t2.small'),
    Type.Literal('t2.medium'),
    Type.Literal('t2.large'),
    Type.Literal('c3.large'),
    Type.Literal('c3.xlarge'),
    Type.Literal('c3.2xlarge'),
    Type.Literal('c3.4xlarge'),
    Type.Literal('c3.8xlarge'),
    Type.Literal('c4.large'),
    Type.Literal('c4.xlarge'),
    Type.Literal('c4.2xlarge'),
    Type.Literal('c4.4xlarge'),
    Type.Literal('c4.8xlarge'),
    Type.Literal('c5.large'),
    Type.Literal('c5.xlarge'),
    Type.Literal('c5.2xlarge'),
    Type.Literal('c5.4xlarge'),
    Type.Literal('c5.9xlarge'),
    Type.Literal('c5.12xlarge'),
    Type.Literal('c5.18xlarge'),
    Type.Literal('c5.24xlarge'),
    Type.Literal('c5a.large'),
    Type.Literal('c5a.xlarge'),
    Type.Literal('c5a.2xlarge'),
    Type.Literal('c5a.4xlarge'),
    Type.Literal('c5a.8xlarge'),
    Type.Literal('c5a.12xlarge'),
    Type.Literal('c5a.16xlarge'),
    Type.Literal('c5a.24xlarge'),
    Type.Literal('r3.large'),
    Type.Literal('r3.xlarge'),
    Type.Literal('r3.2xlarge'),
    Type.Literal('r3.4xlarge'),
    Type.Literal('r3.8xlarge'),
    Type.Literal('r4.large'),
    Type.Literal('r4.xlarge'),
    Type.Literal('r4.2xlarge'),
    Type.Literal('r4.4xlarge'),
    Type.Literal('r4.8xlarge'),
    Type.Literal('r4.16xlarge'),
    Type.Literal('r5.large'),
    Type.Literal('r5.xlarge'),
    Type.Literal('r5.2xlarge'),
    Type.Literal('r5.4xlarge'),
    Type.Literal('r5.8xlarge'),
    Type.Literal('r5.12xlarge'),
    Type.Literal('r5.16xlarge'),
    Type.Literal('r5.24xlarge'),
    Type.Literal('r5a.large'),
    Type.Literal('r5a.xlarge'),
    Type.Literal('r5a.2xlarge'),
    Type.Literal('r5a.4xlarge'),
    Type.Literal('r5a.8xlarge'),
    Type.Literal('r5a.12xlarge'),
    Type.Literal('r5a.16xlarge'),
    Type.Literal('r5a.24xlarge'),
    Type.Literal('m3.medium'),
    Type.Literal('m3.large'),
    Type.Literal('m3.xlarge'),
    Type.Literal('m3.2xlarge'),
    Type.Literal('m4.large'),
    Type.Literal('m4.xlarge'),
    Type.Literal('m4.2xlarge'),
    Type.Literal('m4.4xlarge'),
    Type.Literal('m4.10xlarge'),
    Type.Literal('m5.large'),
    Type.Literal('m5.xlarge'),
    Type.Literal('m5.2xlarge'),
    Type.Literal('m5.4xlarge'),
    Type.Literal('m5.8xlarge'),
    Type.Literal('m5.12xlarge'),
    Type.Literal('m5.16xlarge'),
    Type.Literal('m5.24xlarge'),
    Type.Literal('m5a.large'),
    Type.Literal('m5a.xlarge'),
    Type.Literal('m5a.2xlarge'),
    Type.Literal('m5a.4xlarge'),
    Type.Literal('m5a.8xlarge'),
    Type.Literal('m5a.12xlarge'),
    Type.Literal('m5a.16xlarge'),
    Type.Literal('m5a.24xlarge'),
    Type.Literal('c5d.large'),
    Type.Literal('c5d.xlarge'),
    Type.Literal('c5d.2xlarge'),
    Type.Literal('c5d.4xlarge'),
    Type.Literal('c5d.9xlarge'),
    Type.Literal('c5d.12xlarge'),
    Type.Literal('c5d.18xlarge'),
    Type.Literal('c5d.24xlarge'),
    Type.Literal('c6a.large'),
    Type.Literal('c6a.xlarge'),
    Type.Literal('c6a.2xlarge'),
    Type.Literal('c6a.4xlarge'),
    Type.Literal('c6a.8xlarge'),
    Type.Literal('c6a.12xlarge'),
    Type.Literal('c6a.16xlarge'),
    Type.Literal('c6a.24xlarge'),
    Type.Literal('c6i.large'),
    Type.Literal('c6i.xlarge'),
    Type.Literal('c6i.2xlarge'),
    Type.Literal('c6i.4xlarge'),
    Type.Literal('c6i.8xlarge'),
    Type.Literal('c6i.12xlarge'),
    Type.Literal('c6i.16xlarge'),
    Type.Literal('c6i.24xlarge'),
    Type.Literal('r5d.large'),
    Type.Literal('r5d.xlarge'),
    Type.Literal('r5d.2xlarge'),
    Type.Literal('r5d.4xlarge'),
    Type.Literal('r5d.8xlarge'),
    Type.Literal('r5d.12xlarge'),
    Type.Literal('r5d.16xlarge'),
    Type.Literal('r5d.24xlarge'),
  ],
  { ref: 'EC2InstanceType' },
)

export type EC2InstanceType = Static<typeof EC2InstanceTypeSchema>

export const FleetStatusSchema = Type.Union(
  [
    Type.Literal('NEW'),
    Type.Literal('DOWNLOADING'),
    Type.Literal('VALIDATING'),
    Type.Literal('BUILDING'),
    Type.Literal('ACTIVATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('ERROR'),
    Type.Literal('TERMINATED'),
    Type.Literal('NOT_FOUND'),
  ],
  { ref: 'FleetStatus' },
)

export type FleetStatus = Static<typeof FleetStatusSchema>

export const ScriptIdSchema = Type.String({ ref: 'ScriptId', pattern: '^script-\\S+' })

export type ScriptId = Static<typeof ScriptIdSchema>

export const ScriptArnSchema = Type.String({
  ref: 'ScriptArn',
  pattern: '^arn:.*:script\\/script-\\S+',
})

export type ScriptArn = Static<typeof ScriptArnSchema>

export const LaunchPathStringModelSchema = Type.String({
  ref: 'LaunchPathStringModel',
  pattern: '[A-Za-z0-9_:.+\\/\\\\\\- ]+',
  minLength: 1,
  maxLength: 1024,
})

export type LaunchPathStringModel = Static<typeof LaunchPathStringModelSchema>

export const LaunchParametersStringModelSchema = Type.String({
  ref: 'LaunchParametersStringModel',
  pattern: '[A-Za-z0-9_:.+\\/\\\\\\- =@;{},?\'\\[\\]"]+',
  minLength: 1,
  maxLength: 1024,
})

export type LaunchParametersStringModel = Static<typeof LaunchParametersStringModelSchema>

export const ProtectionPolicySchema = Type.Union(
  [Type.Literal('NoProtection'), Type.Literal('FullProtection')],
  { ref: 'ProtectionPolicy' },
)

export type ProtectionPolicy = Static<typeof ProtectionPolicySchema>

export const WholeNumberSchema = Type.Integer({ ref: 'WholeNumber', minimum: 0 })

export type WholeNumber = Static<typeof WholeNumberSchema>

export const ResourceCreationLimitPolicySchema = Type.Object(
  {
    NewGameSessionsPerCreator: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
        }),
      ]),
    ),
    PolicyPeriodInMinutes: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description: 'The time span used in evaluating the resource creation limit policy. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceCreationLimitPolicy',
    description:
      "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
  },
)

export type ResourceCreationLimitPolicy = Static<typeof ResourceCreationLimitPolicySchema>

export const MetricGroupSchema = Type.String({ ref: 'MetricGroup', minLength: 1, maxLength: 255 })

export type MetricGroup = Static<typeof MetricGroupSchema>

export const MetricGroupListSchema = Type.Array(MetricGroupSchema, {
  ref: 'MetricGroupList',
  maxItems: 1,
})

export type MetricGroupList = Static<typeof MetricGroupListSchema>

export const FleetActionSchema = Type.Literal('AUTO_SCALING', { ref: 'FleetAction' })

export type FleetAction = Static<typeof FleetActionSchema>

export const FleetActionListSchema = Type.Array(FleetActionSchema, {
  ref: 'FleetActionList',
  minItems: 1,
  maxItems: 1,
})

export type FleetActionList = Static<typeof FleetActionListSchema>

export const CertificateTypeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('GENERATED')],
  { ref: 'CertificateType' },
)

export type CertificateType = Static<typeof CertificateTypeSchema>

export const CertificateConfigurationSchema = Type.Object(
  {
    CertificateType: Type.Intersect([
      CertificateTypeSchema,
      Type.Any({
        description:
          '<p>Indicates whether a TLS/SSL certificate is generated for a fleet. </p> <p>Valid values include: </p> <ul> <li> <p> <b>GENERATED</b> - Generate a TLS/SSL certificate for this fleet.</p> </li> <li> <p> <b>DISABLED</b> - (default) Do not generate a TLS/SSL certificate for this fleet. </p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'CertificateConfiguration',
    description:
      'Determines whether a TLS/SSL certificate is generated for a fleet. This feature must be enabled when creating the fleet. All instances in a fleet share the same certificate. The certificate can be retrieved by calling the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-serversdk.html">Amazon GameLift Server SDK</a> operation <code>GetInstanceCertificate</code>. ',
  },
)

export type CertificateConfiguration = Static<typeof CertificateConfigurationSchema>

export const ComputeTypeSchema = Type.Union([Type.Literal('EC2'), Type.Literal('ANYWHERE')], {
  ref: 'ComputeType',
})

export type ComputeType = Static<typeof ComputeTypeSchema>

export const NonNegativeLimitedLengthDoubleSchema = Type.String({
  ref: 'NonNegativeLimitedLengthDouble',
  pattern: '^\\d{1,5}(?:\\.\\d{1,5})?$',
  minLength: 1,
  maxLength: 11,
})

export type NonNegativeLimitedLengthDouble = Static<typeof NonNegativeLimitedLengthDoubleSchema>

export const AnywhereConfigurationSchema = Type.Object(
  {
    Cost: Type.Intersect([
      NonNegativeLimitedLengthDoubleSchema,
      Type.Any({
        description:
          'The cost to run your fleet per hour. Amazon GameLift uses the provided cost of your fleet to balance usage in queues. For more information about queues, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-intro.html">Setting up queues</a> in the <i>Amazon GameLift Developer Guide</i>.',
      }),
    ]),
  },
  {
    ref: 'AnywhereConfiguration',
    description: 'Amazon GameLift Anywhere configuration options for your Anywhere fleets.',
  },
)

export type AnywhereConfiguration = Static<typeof AnywhereConfigurationSchema>

export const FleetAttributesSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift fleet ARN, the resource ID matches the <code>FleetId</code> value.',
        }),
      ]),
    ),
    FleetType: Type.Optional(
      Type.Intersect([
        FleetTypeSchema,
        Type.Any({
          description:
            'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'The Amazon EC2 instance type that determines the computing resources of each instance in the fleet. Instance type defines the CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A human-readable description of the fleet.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    TerminationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FleetStatusSchema,
        Type.Any({
          description:
            '<p>Current status of the fleet. Possible fleet statuses include the following:</p> <ul> <li> <p> <b>NEW</b> -- A new fleet has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet no longer exists.</p> </li> </ul>',
        }),
      ]),
    ),
    BuildId: Type.Optional(
      Type.Intersect([
        BuildIdSchema,
        Type.Any({
          description:
            'A unique identifier for the build resource that is deployed on instances in this fleet.',
        }),
      ]),
    ),
    BuildArn: Type.Optional(
      Type.Intersect([
        BuildArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the Amazon GameLift build resource that is deployed on instances in this fleet. In a GameLift build ARN, the resource ID matches the <code>BuildId</code> value.',
        }),
      ]),
    ),
    ScriptId: Type.Optional(
      Type.Intersect([
        ScriptIdSchema,
        Type.Any({
          description:
            'A unique identifier for the Realtime script resource that is deployed on instances in this fleet.',
        }),
      ]),
    ),
    ScriptArn: Type.Optional(
      Type.Intersect([
        ScriptArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift script resource that is deployed on instances in this fleet. In a GameLift script ARN, the resource ID matches the <code>ScriptId</code> value.',
        }),
      ]),
    ),
    ServerLaunchPath: Type.Optional(
      Type.Intersect([
        LaunchPathStringModelSchema,
        Type.Any({
          description:
            ' <b>This parameter is no longer used.</b> Server launch paths are now defined using the fleet\'s <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/RuntimeConfiguration.html">RuntimeConfiguration</a> . Requests that use this parameter instead continue to be valid.',
        }),
      ]),
    ),
    ServerLaunchParameters: Type.Optional(
      Type.Intersect([
        LaunchParametersStringModelSchema,
        Type.Any({
          description:
            " <b>This parameter is no longer used.</b> Server launch parameters are now defined using the fleet's runtime configuration . Requests that use this parameter instead continue to be valid.",
        }),
      ]),
    ),
    LogPaths: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            ' <b>This parameter is no longer used.</b> Game session log paths are now defined using the Amazon GameLift server API <code>ProcessReady()</code> <code>logParameters</code>. See more information in the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api-ref.html#gamelift-sdk-server-api-ref-dataypes-process">Server API Reference</a>. ',
        }),
      ]),
    ),
    NewGameSessionProtectionPolicy: Type.Optional(
      Type.Intersect([
        ProtectionPolicySchema,
        Type.Any({
          description:
            '<p>The type of game session protection to set on all new instances that are started in the fleet.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({
          description:
            "The operating system of the fleet's computing resources. A fleet's operating system is determined by the OS of the build or script that is deployed on this fleet.",
        }),
      ]),
    ),
    ResourceCreationLimitPolicy: Type.Optional(ResourceCreationLimitPolicySchema),
    MetricGroups: Type.Optional(
      Type.Intersect([
        MetricGroupListSchema,
        Type.Any({
          description:
            'Name of a metric group that metrics for this fleet are added to. In Amazon CloudWatch, you can view aggregated metrics for fleets that are in a metric group. A fleet can be included in only one metric group at a time.',
        }),
      ]),
    ),
    StoppedActions: Type.Optional(
      Type.Intersect([
        FleetActionListSchema,
        Type.Any({
          description:
            'A list of fleet activity that has been suspended using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html">StopFleetActions</a> . This includes fleet auto-scaling.',
        }),
      ]),
    ),
    InstanceRoleArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>.',
        }),
      ]),
    ),
    CertificateConfiguration: Type.Optional(CertificateConfigurationSchema),
    ComputeType: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({
          description:
            'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift.',
        }),
      ]),
    ),
    AnywhereConfiguration: Type.Optional(AnywhereConfigurationSchema),
  },
  {
    ref: 'FleetAttributes',
    description:
      '<p>Describes a Amazon GameLift fleet of game hosting resources.</p> <p> <b>Related actions</b> </p>',
  },
)

export type FleetAttributes = Static<typeof FleetAttributesSchema>

export const LocationStringModelSchema = Type.String({
  ref: 'LocationStringModel',
  pattern: '^[A-Za-z0-9\\-]+',
  minLength: 1,
  maxLength: 64,
})

export type LocationStringModel = Static<typeof LocationStringModelSchema>

export const LocationStateSchema = Type.Object(
  {
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The fleet location, expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        FleetStatusSchema,
        Type.Any({ description: 'The life-cycle status of a fleet location. ' }),
      ]),
    ),
  },
  {
    ref: 'LocationState',
    description:
      "<p>A fleet location and its life-cycle state. A location state object might be used to describe a fleet's remote location or home Region. Life-cycle state tracks the progress of launching the first instance in a new location and preparing it for game hosting, and then removing all instances and deleting the location from the fleet.</p> <ul> <li> <p> <b>NEW</b> -- A new fleet location has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet location, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet location.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet location request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet location no longer exists.</p> </li> <li> <p> <b>NOT_FOUND</b> -- The fleet location was not found. This could be because the custom location was removed or not created. </p> </li> </ul>",
  },
)

export type LocationState = Static<typeof LocationStateSchema>

export const LocationStateListSchema = Type.Array(LocationStateSchema, { ref: 'LocationStateList' })

export type LocationStateList = Static<typeof LocationStateListSchema>

export const CreateFleetOutputSchema = Type.Object(
  {
    FleetAttributes: Type.Optional(
      Type.Intersect([
        FleetAttributesSchema,
        Type.Any({
          description:
            'The properties for the new fleet, including the current status. All fleets are placed in <code>NEW</code> status on creation. ',
        }),
      ]),
    ),
    LocationStates: Type.Optional(
      Type.Intersect([
        LocationStateListSchema,
        Type.Any({
          description:
            "The fleet's locations and life-cycle status of each location. For new fleets, the status of all locations is set to <code>NEW</code>. During fleet creation, Amazon GameLift updates each location status as instances are deployed there and prepared for game hosting. This list includes an entry for the fleet's home Region. For fleets with no remote locations, only one entry, representing the home Region, is returned.",
        }),
      ]),
    ),
  },
  { ref: 'CreateFleetOutput' },
)

export type CreateFleetOutput = Static<typeof CreateFleetOutputSchema>

export const BuildIdOrArnSchema = Type.String({
  ref: 'BuildIdOrArn',
  pattern: '^build-\\S+|^arn:.*:build\\/build-\\S+',
})

export type BuildIdOrArn = Static<typeof BuildIdOrArnSchema>

export const ScriptIdOrArnSchema = Type.String({
  ref: 'ScriptIdOrArn',
  pattern: '^script-\\S+|^arn:.*:script\\/script-\\S+',
})

export type ScriptIdOrArn = Static<typeof ScriptIdOrArnSchema>

export const PortNumberSchema = Type.Integer({ ref: 'PortNumber', minimum: 1, maximum: 60000 })

export type PortNumber = Static<typeof PortNumberSchema>

export const NonBlankStringSchema = Type.String({ ref: 'NonBlankString', pattern: '[^\\s]+' })

export type NonBlankString = Static<typeof NonBlankStringSchema>

export const IpProtocolSchema = Type.Union([Type.Literal('TCP'), Type.Literal('UDP')], {
  ref: 'IpProtocol',
})

export type IpProtocol = Static<typeof IpProtocolSchema>

export const IpPermissionSchema = Type.Object(
  {
    FromPort: Type.Intersect([
      PortNumberSchema,
      Type.Any({
        description:
          '<p>A starting value for a range of allowed port numbers.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
      }),
    ]),
    ToPort: Type.Intersect([
      PortNumberSchema,
      Type.Any({
        description:
          '<p>An ending value for a range of allowed port numbers. Port numbers are end-inclusive. This value must be equal to or greater than <code>FromPort</code>.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
      }),
    ]),
    IpRange: Type.Intersect([
      NonBlankStringSchema,
      Type.Any({
        description:
          'A range of allowed IP addresses. This value must be expressed in CIDR notation. Example: "<code>000.000.000.000/[subnet mask]</code>" or optionally the shortened version "<code>0.0.0.0/[subnet mask]</code>".',
      }),
    ]),
    Protocol: Type.Intersect([
      IpProtocolSchema,
      Type.Any({ description: 'The network communication protocol used by the fleet.' }),
    ]),
  },
  {
    ref: 'IpPermission',
    description:
      "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an instance in a fleet. New game sessions are assigned an IP address/port number combination, which must fall into the fleet's allowed ranges. Fleets with custom game builds must have permissions explicitly set. For Realtime Servers fleets, Amazon GameLift automatically opens two port ranges, one for TCP messaging and one for UDP.",
  },
)

export type IpPermission = Static<typeof IpPermissionSchema>

export const IpPermissionsListSchema = Type.Array(IpPermissionSchema, {
  ref: 'IpPermissionsList',
  maxItems: 50,
})

export type IpPermissionsList = Static<typeof IpPermissionsListSchema>

export const PositiveIntegerSchema = Type.Integer({ ref: 'PositiveInteger', minimum: 1 })

export type PositiveInteger = Static<typeof PositiveIntegerSchema>

export const ServerProcessSchema = Type.Object(
  {
    LaunchPath: Type.Intersect([
      LaunchPathStringModelSchema,
      Type.Any({
        description:
          '<p>The location of a game build executable or the Realtime script file that contains the <code>Init()</code> function. Game builds and Realtime scripts are installed on instances at the root: </p> <ul> <li> <p>Windows (custom game builds only): <code>C:\\game</code>. Example: "<code>C:\\game\\MyGame\\server.exe</code>" </p> </li> <li> <p>Linux: <code>/local/game</code>. Examples: "<code>/local/game/MyGame/server.exe</code>" or "<code>/local/game/MyRealtimeScript.js</code>"</p> </li> </ul>',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        LaunchParametersStringModelSchema,
        Type.Any({
          description:
            'An optional list of parameters to pass to the server executable or Realtime script on launch.',
        }),
      ]),
    ),
    ConcurrentExecutions: Type.Intersect([
      PositiveIntegerSchema,
      Type.Any({
        description:
          'The number of server processes using this configuration that run concurrently on each instance.',
      }),
    ]),
  },
  {
    ref: 'ServerProcess',
    description:
      "A set of instructions for launching server processes on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Server process configurations are part of a fleet's runtime configuration.",
  },
)

export type ServerProcess = Static<typeof ServerProcessSchema>

export const ServerProcessListSchema = Type.Array(ServerProcessSchema, {
  ref: 'ServerProcessList',
  minItems: 1,
  maxItems: 50,
})

export type ServerProcessList = Static<typeof ServerProcessListSchema>

export const MaxConcurrentGameSessionActivationsSchema = Type.Integer({
  ref: 'MaxConcurrentGameSessionActivations',
  minimum: 1,
  maximum: 2147483647,
})

export type MaxConcurrentGameSessionActivations = Static<
  typeof MaxConcurrentGameSessionActivationsSchema
>

export const GameSessionActivationTimeoutSecondsSchema = Type.Integer({
  ref: 'GameSessionActivationTimeoutSeconds',
  minimum: 1,
  maximum: 600,
})

export type GameSessionActivationTimeoutSeconds = Static<
  typeof GameSessionActivationTimeoutSecondsSchema
>

export const RuntimeConfigurationSchema = Type.Object(
  {
    ServerProcesses: Type.Optional(
      Type.Intersect([
        ServerProcessListSchema,
        Type.Any({
          description:
            'A collection of server process configurations that identify what server processes to run on each instance in a fleet.',
        }),
      ]),
    ),
    MaxConcurrentGameSessionActivations: Type.Optional(
      Type.Intersect([
        MaxConcurrentGameSessionActivationsSchema,
        Type.Any({
          description:
            'The number of game sessions in status <code>ACTIVATING</code> to allow on an instance. This setting limits the instance resources that can be used for new game activations at any one time.',
        }),
      ]),
    ),
    GameSessionActivationTimeoutSeconds: Type.Optional(
      Type.Intersect([
        GameSessionActivationTimeoutSecondsSchema,
        Type.Any({
          description:
            'The maximum amount of time (in seconds) allowed to launch a new game session and have it report ready to host players. During this time, the game session is in status <code>ACTIVATING</code>. If the game session does not become active before the timeout, it is ended and the game session status is changed to <code>TERMINATED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RuntimeConfiguration',
    description:
      '<p>A collection of server process configurations that describe the set of processes to run on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Amazon GameLift launches the configured processes, manages their life cycle, and replaces them as needed. Each instance checks regularly for an updated runtime configuration. </p> <p>A Amazon GameLift instance is limited to 50 processes running concurrently. To calculate the total number of processes in a runtime configuration, add the values of the <code>ConcurrentExecutions</code> parameter for each server process. Learn more about <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-multiprocess.html"> Running Multiple Processes on a Fleet</a>.</p>',
  },
)

export type RuntimeConfiguration = Static<typeof RuntimeConfigurationSchema>

export const LocationConfigurationSchema = Type.Object(
  {
    Location: Type.Intersect([
      LocationStringModelSchema,
      Type.Any({
        description: 'An Amazon Web Services Region code, such as <code>us-west-2</code>. ',
      }),
    ]),
  },
  {
    ref: 'LocationConfiguration',
    description:
      'A remote location where a multi-location fleet can deploy game servers for game hosting. ',
  },
)

export type LocationConfiguration = Static<typeof LocationConfigurationSchema>

export const LocationConfigurationListSchema = Type.Array(LocationConfigurationSchema, {
  ref: 'LocationConfigurationList',
  minItems: 1,
  maxItems: 100,
})

export type LocationConfigurationList = Static<typeof LocationConfigurationListSchema>

export const CreateFleetInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A description for the fleet.' }),
      ]),
    ),
    BuildId: Type.Optional(
      Type.Intersect([
        BuildIdOrArnSchema,
        Type.Any({
          description:
            'The unique identifier for a custom game server build to be deployed on fleet instances. You can use either the build ID or ARN. The build must be uploaded to Amazon GameLift and in <code>READY</code> status. This fleet property cannot be changed later.',
        }),
      ]),
    ),
    ScriptId: Type.Optional(
      Type.Intersect([
        ScriptIdOrArnSchema,
        Type.Any({
          description:
            'The unique identifier for a Realtime configuration script to be deployed on fleet instances. You can use either the script ID or ARN. Scripts must be uploaded to Amazon GameLift prior to creating the fleet. This fleet property cannot be changed later.',
        }),
      ]),
    ),
    ServerLaunchPath: Type.Optional(
      Type.Intersect([
        LaunchPathStringModelSchema,
        Type.Any({
          description:
            ' <b>This parameter is no longer used.</b> Specify a server launch path using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
        }),
      ]),
    ),
    ServerLaunchParameters: Type.Optional(
      Type.Intersect([
        LaunchParametersStringModelSchema,
        Type.Any({
          description:
            ' <b>This parameter is no longer used.</b> Specify server launch parameters using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
        }),
      ]),
    ),
    LogPaths: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            ' <b>This parameter is no longer used.</b> To specify where Amazon GameLift should store log files once a server process shuts down, use the Amazon GameLift server API <code>ProcessReady()</code> and specify one or more directory paths in <code>logParameters</code>. For more information, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-initialize">Initialize the server process</a> in the <i>Amazon GameLift Developer Guide</i>. ',
        }),
      ]),
    ),
    EC2InstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'The Amazon GameLift-supported Amazon EC2 instance type to use for all fleet instances. Instance type determines the computing resources that will be used to host your game servers, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions of Amazon EC2 instance types.',
        }),
      ]),
    ),
    EC2InboundPermissions: Type.Optional(
      Type.Intersect([
        IpPermissionsListSchema,
        Type.Any({
          description:
            'The allowed IP address ranges and port settings that allow inbound traffic to access game sessions on this fleet. If the fleet is hosting a custom game build, this property must be set before players can connect to game sessions. For Realtime Servers fleets, Amazon GameLift automatically sets TCP and UDP ranges. ',
        }),
      ]),
    ),
    NewGameSessionProtectionPolicy: Type.Optional(
      Type.Intersect([
        ProtectionPolicySchema,
        Type.Any({
          description:
            '<p>The status of termination protection for active game sessions on the fleet. By default, this property is set to <code>NoProtection</code>. You can also set game session protection for an individual game session by calling <a href="gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a>.</p> <ul> <li> <p> <b>NoProtection</b> - Game sessions can be terminated during active gameplay as a result of a scale-down event. </p> </li> <li> <p> <b>FullProtection</b> - Game sessions in <code>ACTIVE</code> status cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
      ]),
    ),
    RuntimeConfiguration: Type.Optional(
      Type.Intersect([
        RuntimeConfigurationSchema,
        Type.Any({
          description:
            '<p>Instructions for how to launch and maintain server processes on instances in the fleet. The runtime configuration defines one or more server process configurations, each identifying a build executable or Realtime script file and the number of processes of that type to run concurrently. </p> <note> <p>The <code>RuntimeConfiguration</code> parameter is required unless the fleet is being configured using the older parameters <code>ServerLaunchPath</code> and <code>ServerLaunchParameters</code>, which are still supported for backward compatibility.</p> </note>',
        }),
      ]),
    ),
    ResourceCreationLimitPolicy: Type.Optional(
      Type.Intersect([
        ResourceCreationLimitPolicySchema,
        Type.Any({
          description:
            'A policy that limits the number of game sessions that an individual player can create on instances in this fleet within a specified span of time.',
        }),
      ]),
    ),
    MetricGroups: Type.Optional(
      Type.Intersect([
        MetricGroupListSchema,
        Type.Any({
          description:
            'The name of an Amazon Web Services CloudWatch metric group to add this fleet to. A metric group is used to aggregate the metrics for multiple fleets. You can specify an existing metric group name or set a new name to create a new metric group. A fleet can be included in only one metric group at a time. ',
        }),
      ]),
    ),
    PeerVpcAwsAccountId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Used when peering your Amazon GameLift fleet with a VPC, the unique identifier for the Amazon Web Services account that owns the VPC. You can find your account ID in the Amazon Web Services Management Console under account settings. ',
        }),
      ]),
    ),
    PeerVpcId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
        }),
      ]),
    ),
    FleetType: Type.Optional(
      Type.Intersect([
        FleetTypeSchema,
        Type.Any({
          description:
            'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
        }),
      ]),
    ),
    InstanceRoleArn: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>. This property cannot be changed after the fleet is created.',
        }),
      ]),
    ),
    CertificateConfiguration: Type.Optional(
      Type.Intersect([
        CertificateConfigurationSchema,
        Type.Any({
          description:
            '<p>Prompts Amazon GameLift to generate a TLS/SSL certificate for the fleet. Amazon GameLift uses the certificates to encrypt traffic between game clients and the game servers running on Amazon GameLift. By default, the <code>CertificateConfiguration</code> is <code>DISABLED</code>. You can\'t change this property after you create the fleet. </p> <p>Certificate Manager (ACM) certificates expire after 13 months. Certificate expiration can cause fleets to fail, preventing players from connecting to instances in the fleet. We recommend you replace fleets before 13 months, consider using fleet aliases for a smooth transition.</p> <note> <p>ACM isn\'t available in all Amazon Web Services regions. A fleet creation request with certificate generation enabled in an unsupported Region, fails with a 4xx error. For more information about the supported Regions, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html">Supported Regions</a> in the <i>Certificate Manager User Guide</i>.</p> </note>',
        }),
      ]),
    ),
    Locations: Type.Optional(
      Type.Intersect([
        LocationConfigurationListSchema,
        Type.Any({
          description:
            "<p>A set of remote locations to deploy additional instances to and manage as part of the fleet. This parameter can only be used when creating fleets in Amazon Web Services Regions that support multiple locations. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. To create a fleet with instances in the home Region only, don't use this parameter. </p> <p>To use this parameter, Amazon GameLift requires you to use your home location in the request.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new fleet resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
    ComputeType: Type.Optional(
      Type.Intersect([
        ComputeTypeSchema,
        Type.Any({
          description:
            'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift. By default, this property is set to <code>EC2</code>.',
        }),
      ]),
    ),
    AnywhereConfiguration: Type.Optional(
      Type.Intersect([
        AnywhereConfigurationSchema,
        Type.Any({ description: 'Amazon GameLift Anywhere configuration options.' }),
      ]),
    ),
  },
  { ref: 'CreateFleetInput' },
)

export type CreateFleetInput = Static<typeof CreateFleetInputSchema>

export const FleetIdOrArnSchema = Type.String({
  ref: 'FleetIdOrArn',
  pattern: '^fleet-\\S+|^arn:.*:fleet\\/fleet-\\S+',
})

export type FleetIdOrArn = Static<typeof FleetIdOrArnSchema>

export const CreateFleetLocationsOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description: 'A unique identifier for the fleet that was updated with new locations.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
        }),
      ]),
    ),
    LocationStates: Type.Optional(
      Type.Intersect([
        LocationStateListSchema,
        Type.Any({
          description:
            "The remote locations that are being added to the fleet, and the life-cycle status of each location. For new locations, the status is set to <code>NEW</code>. During location creation, Amazon GameLift updates each location's status as instances are deployed there and prepared for game hosting. This list does not include the fleet home Region or any remote locations that were already added to the fleet.",
        }),
      ]),
    ),
  },
  { ref: 'CreateFleetLocationsOutput' },
)

export type CreateFleetLocationsOutput = Static<typeof CreateFleetLocationsOutputSchema>

export const CreateFleetLocationsInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to add locations to. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Locations: Type.Intersect([
      LocationConfigurationListSchema,
      Type.Any({
        description:
          'A list of locations to deploy additional instances to and manage as part of the fleet. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
      }),
    ]),
  },
  { ref: 'CreateFleetLocationsInput' },
)

export type CreateFleetLocationsInput = Static<typeof CreateFleetLocationsInputSchema>

export const InvalidFleetStatusExceptionSchema = Type.Any({ ref: 'InvalidFleetStatusException' })

export type InvalidFleetStatusException = Static<typeof InvalidFleetStatusExceptionSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: '^arn:.*:role\\/[\\w+=,.@-]+',
  minLength: 1,
  maxLength: 256,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const GameServerGroupInstanceTypeSchema = Type.Union(
  [
    Type.Literal('c4.large'),
    Type.Literal('c4.xlarge'),
    Type.Literal('c4.2xlarge'),
    Type.Literal('c4.4xlarge'),
    Type.Literal('c4.8xlarge'),
    Type.Literal('c5.large'),
    Type.Literal('c5.xlarge'),
    Type.Literal('c5.2xlarge'),
    Type.Literal('c5.4xlarge'),
    Type.Literal('c5.9xlarge'),
    Type.Literal('c5.12xlarge'),
    Type.Literal('c5.18xlarge'),
    Type.Literal('c5.24xlarge'),
    Type.Literal('c5a.large'),
    Type.Literal('c5a.xlarge'),
    Type.Literal('c5a.2xlarge'),
    Type.Literal('c5a.4xlarge'),
    Type.Literal('c5a.8xlarge'),
    Type.Literal('c5a.12xlarge'),
    Type.Literal('c5a.16xlarge'),
    Type.Literal('c5a.24xlarge'),
    Type.Literal('c6g.medium'),
    Type.Literal('c6g.large'),
    Type.Literal('c6g.xlarge'),
    Type.Literal('c6g.2xlarge'),
    Type.Literal('c6g.4xlarge'),
    Type.Literal('c6g.8xlarge'),
    Type.Literal('c6g.12xlarge'),
    Type.Literal('c6g.16xlarge'),
    Type.Literal('r4.large'),
    Type.Literal('r4.xlarge'),
    Type.Literal('r4.2xlarge'),
    Type.Literal('r4.4xlarge'),
    Type.Literal('r4.8xlarge'),
    Type.Literal('r4.16xlarge'),
    Type.Literal('r5.large'),
    Type.Literal('r5.xlarge'),
    Type.Literal('r5.2xlarge'),
    Type.Literal('r5.4xlarge'),
    Type.Literal('r5.8xlarge'),
    Type.Literal('r5.12xlarge'),
    Type.Literal('r5.16xlarge'),
    Type.Literal('r5.24xlarge'),
    Type.Literal('r5a.large'),
    Type.Literal('r5a.xlarge'),
    Type.Literal('r5a.2xlarge'),
    Type.Literal('r5a.4xlarge'),
    Type.Literal('r5a.8xlarge'),
    Type.Literal('r5a.12xlarge'),
    Type.Literal('r5a.16xlarge'),
    Type.Literal('r5a.24xlarge'),
    Type.Literal('r6g.medium'),
    Type.Literal('r6g.large'),
    Type.Literal('r6g.xlarge'),
    Type.Literal('r6g.2xlarge'),
    Type.Literal('r6g.4xlarge'),
    Type.Literal('r6g.8xlarge'),
    Type.Literal('r6g.12xlarge'),
    Type.Literal('r6g.16xlarge'),
    Type.Literal('m4.large'),
    Type.Literal('m4.xlarge'),
    Type.Literal('m4.2xlarge'),
    Type.Literal('m4.4xlarge'),
    Type.Literal('m4.10xlarge'),
    Type.Literal('m5.large'),
    Type.Literal('m5.xlarge'),
    Type.Literal('m5.2xlarge'),
    Type.Literal('m5.4xlarge'),
    Type.Literal('m5.8xlarge'),
    Type.Literal('m5.12xlarge'),
    Type.Literal('m5.16xlarge'),
    Type.Literal('m5.24xlarge'),
    Type.Literal('m5a.large'),
    Type.Literal('m5a.xlarge'),
    Type.Literal('m5a.2xlarge'),
    Type.Literal('m5a.4xlarge'),
    Type.Literal('m5a.8xlarge'),
    Type.Literal('m5a.12xlarge'),
    Type.Literal('m5a.16xlarge'),
    Type.Literal('m5a.24xlarge'),
    Type.Literal('m6g.medium'),
    Type.Literal('m6g.large'),
    Type.Literal('m6g.xlarge'),
    Type.Literal('m6g.2xlarge'),
    Type.Literal('m6g.4xlarge'),
    Type.Literal('m6g.8xlarge'),
    Type.Literal('m6g.12xlarge'),
    Type.Literal('m6g.16xlarge'),
  ],
  { ref: 'GameServerGroupInstanceType' },
)

export type GameServerGroupInstanceType = Static<typeof GameServerGroupInstanceTypeSchema>

export const WeightedCapacitySchema = Type.String({
  ref: 'WeightedCapacity',
  pattern: '^[\\u0031-\\u0039][\\u0030-\\u0039]{0,2}$',
  minLength: 1,
  maxLength: 3,
})

export type WeightedCapacity = Static<typeof WeightedCapacitySchema>

export const InstanceDefinitionSchema = Type.Object(
  {
    InstanceType: Type.Intersect([
      GameServerGroupInstanceTypeSchema,
      Type.Any({ description: 'An Amazon EC2 instance type designation.' }),
    ]),
    WeightedCapacity: Type.Optional(
      Type.Intersect([
        WeightedCapacitySchema,
        Type.Any({
          description:
            'Instance weighting that indicates how much this instance type contributes to the total capacity of a game server group. Instance weights are used by Amazon GameLift FleetIQ to calculate the instance type\'s cost per unit hour and better identify the most cost-effective options. For detailed information on weighting instance capacity, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html">Instance Weighting</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. Default value is "1".',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceDefinition',
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An allowed instance type for a game server group. All game server groups must have at least two instance types defined for it. Amazon GameLift FleetIQ periodically evaluates each defined instance type for viability. It then updates the Auto Scaling group with the list of viable instance types.</p>',
  },
)

export type InstanceDefinition = Static<typeof InstanceDefinitionSchema>

export const InstanceDefinitionsSchema = Type.Array(InstanceDefinitionSchema, {
  ref: 'InstanceDefinitions',
  minItems: 2,
  maxItems: 20,
})

export type InstanceDefinitions = Static<typeof InstanceDefinitionsSchema>

export const BalancingStrategySchema = Type.Union(
  [Type.Literal('SPOT_ONLY'), Type.Literal('SPOT_PREFERRED'), Type.Literal('ON_DEMAND_ONLY')],
  { ref: 'BalancingStrategy' },
)

export type BalancingStrategy = Static<typeof BalancingStrategySchema>

export const GameServerProtectionPolicySchema = Type.Union(
  [Type.Literal('NO_PROTECTION'), Type.Literal('FULL_PROTECTION')],
  { ref: 'GameServerProtectionPolicy' },
)

export type GameServerProtectionPolicy = Static<typeof GameServerProtectionPolicySchema>

export const AutoScalingGroupArnSchema = Type.String({
  ref: 'AutoScalingGroupArn',
  minLength: 0,
  maxLength: 256,
})

export type AutoScalingGroupArn = Static<typeof AutoScalingGroupArnSchema>

export const GameServerGroupStatusSchema = Type.Union(
  [
    Type.Literal('NEW'),
    Type.Literal('ACTIVATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETE_SCHEDULED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'GameServerGroupStatus' },
)

export type GameServerGroupStatus = Static<typeof GameServerGroupStatusSchema>

export const GameServerGroupActionSchema = Type.Literal('REPLACE_INSTANCE_TYPES', {
  ref: 'GameServerGroupAction',
})

export type GameServerGroupAction = Static<typeof GameServerGroupActionSchema>

export const GameServerGroupActionsSchema = Type.Array(GameServerGroupActionSchema, {
  ref: 'GameServerGroupActions',
  minItems: 1,
  maxItems: 1,
})

export type GameServerGroupActions = Static<typeof GameServerGroupActionsSchema>

export const GameServerGroupSchema = Type.Object(
  {
    GameServerGroupName: Type.Optional(
      Type.Intersect([
        GameServerGroupNameSchema,
        Type.Any({
          description:
            'A developer-defined identifier for the game server group. The name is unique for each Region in each Amazon Web Services account.',
        }),
      ]),
    ),
    GameServerGroupArn: Type.Optional(
      Type.Intersect([
        GameServerGroupArnSchema,
        Type.Any({ description: 'A generated unique ID for the game server group.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
        }),
      ]),
    ),
    InstanceDefinitions: Type.Optional(
      Type.Intersect([
        InstanceDefinitionsSchema,
        Type.Any({
          description:
            'The set of Amazon EC2 instance types that Amazon GameLift FleetIQ can use when balancing and automatically scaling instances in the corresponding Auto Scaling group. ',
        }),
      ]),
    ),
    BalancingStrategy: Type.Optional(
      Type.Intersect([
        BalancingStrategySchema,
        Type.Any({
          description:
            '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
        }),
      ]),
    ),
    GameServerProtectionPolicy: Type.Optional(
      Type.Intersect([
        GameServerProtectionPolicySchema,
        Type.Any({
          description:
            'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. ',
        }),
      ]),
    ),
    AutoScalingGroupArn: Type.Optional(
      Type.Intersect([
        AutoScalingGroupArnSchema,
        Type.Any({
          description:
            'A generated unique ID for the Amazon EC2 Auto Scaling group that is associated with this game server group.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        GameServerGroupStatusSchema,
        Type.Any({
          description:
            '<p>The current status of the game server group. Possible statuses include:</p> <ul> <li> <p> <code>NEW</code> - Amazon GameLift FleetIQ has validated the <code>CreateGameServerGroup()</code> request. </p> </li> <li> <p> <code>ACTIVATING</code> - Amazon GameLift FleetIQ is setting up a game server group, which includes creating an Auto Scaling group in your Amazon Web Services account. </p> </li> <li> <p> <code>ACTIVE</code> - The game server group has been successfully created. </p> </li> <li> <p> <code>DELETE_SCHEDULED</code> - A request to delete the game server group has been received. </p> </li> <li> <p> <code>DELETING</code> - Amazon GameLift FleetIQ has received a valid <code>DeleteGameServerGroup()</code> request and is processing it. Amazon GameLift FleetIQ must first complete and release hosts before it deletes the Auto Scaling group and the game server group. </p> </li> <li> <p> <code>DELETED</code> - The game server group has been successfully deleted. </p> </li> <li> <p> <code>ERROR</code> - The asynchronous processes of activating or deleting a game server group has failed, resulting in an error state.</p> </li> </ul>',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Additional information about the current game server group status. This information might provide additional insight on groups that are in <code>ERROR</code> status.',
        }),
      ]),
    ),
    SuspendedActions: Type.Optional(
      Type.Intersect([
        GameServerGroupActionsSchema,
        Type.Any({
          description:
            'A list of activities that are currently suspended for this game server group. If this property is empty, all activities are occurring.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'A timestamp that indicates when this game server group was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'GameServerGroup',
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties that describe a game server group resource. A game server group manages certain properties related to a corresponding Amazon EC2 Auto Scaling group. </p> <p>A game server group is created by a successful call to <code>CreateGameServerGroup</code> and deleted by calling <code>DeleteGameServerGroup</code>. Game server group activity can be temporarily suspended and resumed by calling <code>SuspendGameServerGroup</code> and <code>ResumeGameServerGroup</code>, respectively. </p>',
  },
)

export type GameServerGroup = Static<typeof GameServerGroupSchema>

export const CreateGameServerGroupOutputSchema = Type.Object(
  {
    GameServerGroup: Type.Optional(
      Type.Intersect([
        GameServerGroupSchema,
        Type.Any({
          description:
            "The newly created game server group object, including the new ARN value for the Amazon GameLift FleetIQ game server group and the object's status. The Amazon EC2 Auto Scaling group ARN is initially null, since the group has not yet been created. This value is added once the game server group status reaches <code>ACTIVE</code>. ",
        }),
      ]),
    ),
  },
  { ref: 'CreateGameServerGroupOutput' },
)

export type CreateGameServerGroupOutput = Static<typeof CreateGameServerGroupOutputSchema>

export const LaunchTemplateIdSchema = Type.String({
  ref: 'LaunchTemplateId',
  minLength: 1,
  maxLength: 255,
})

export type LaunchTemplateId = Static<typeof LaunchTemplateIdSchema>

export const LaunchTemplateNameSchema = Type.String({
  ref: 'LaunchTemplateName',
  pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+',
  minLength: 3,
  maxLength: 128,
})

export type LaunchTemplateName = Static<typeof LaunchTemplateNameSchema>

export const LaunchTemplateVersionSchema = Type.String({
  ref: 'LaunchTemplateVersion',
  minLength: 1,
  maxLength: 128,
})

export type LaunchTemplateVersion = Static<typeof LaunchTemplateVersionSchema>

export const LaunchTemplateSpecificationSchema = Type.Object(
  {
    LaunchTemplateId: Type.Optional(
      Type.Intersect([
        LaunchTemplateIdSchema,
        Type.Any({
          description: 'A unique identifier for an existing Amazon EC2 launch template.',
        }),
      ]),
    ),
    LaunchTemplateName: Type.Optional(
      Type.Intersect([
        LaunchTemplateNameSchema,
        Type.Any({
          description: 'A readable identifier for an existing Amazon EC2 launch template. ',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        LaunchTemplateVersionSchema,
        Type.Any({
          description:
            'The version of the Amazon EC2 launch template to use. If no version is specified, the default version will be used. With Amazon EC2, you can specify a default version for a launch template. If none is set, the default is the first version created.',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchTemplateSpecification',
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An Amazon Elastic Compute Cloud launch template that contains configuration settings and game server code to be deployed to all instances in a game server group. The launch template is specified when creating a new game server group. </p>',
  },
)

export type LaunchTemplateSpecification = Static<typeof LaunchTemplateSpecificationSchema>

export const NonNegativeDoubleSchema = Type.Number({ ref: 'NonNegativeDouble', minimum: 0 })

export type NonNegativeDouble = Static<typeof NonNegativeDoubleSchema>

export const TargetTrackingConfigurationSchema = Type.Object(
  {
    TargetValue: Type.Intersect([
      NonNegativeDoubleSchema,
      Type.Any({
        description: 'Desired value to use with a game server group target-based scaling policy. ',
      }),
    ]),
  },
  {
    ref: 'TargetTrackingConfiguration',
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Settings for a target-based scaling policy as part of a <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_GameServerGroupAutoScalingPolicy.html">GameServerGroupAutoScalingPolicy</a> . These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. </p>',
  },
)

export type TargetTrackingConfiguration = Static<typeof TargetTrackingConfigurationSchema>

export const GameServerGroupAutoScalingPolicySchema = Type.Object(
  {
    EstimatedInstanceWarmup: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'Length of time, in seconds, it takes for a new instance to start new game server processes and register with Amazon GameLift FleetIQ. Specifying a warm-up time can be useful, particularly with game servers that take a long time to start up, because it avoids prematurely starting new instances. ',
        }),
      ]),
    ),
    TargetTrackingConfiguration: Type.Intersect([
      TargetTrackingConfigurationSchema,
      Type.Any({
        description:
          'Settings for a target-based scaling policy applied to Auto Scaling group. These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. ',
      }),
    ]),
  },
  {
    ref: 'GameServerGroupAutoScalingPolicy',
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Configuration settings for intelligent automatic scaling that uses target tracking. These settings are used to add an Auto Scaling policy when creating the corresponding Auto Scaling group. After the Auto Scaling group is created, all updates to Auto Scaling policies, including changing this policy and adding or removing other policies, is done directly on the Auto Scaling group. </p>',
  },
)

export type GameServerGroupAutoScalingPolicy = Static<typeof GameServerGroupAutoScalingPolicySchema>

export const VpcSubnetSchema = Type.String({
  ref: 'VpcSubnet',
  pattern: '^subnet-[0-9a-z]+$',
  minLength: 15,
  maxLength: 24,
})

export type VpcSubnet = Static<typeof VpcSubnetSchema>

export const VpcSubnetsSchema = Type.Array(VpcSubnetSchema, {
  ref: 'VpcSubnets',
  minItems: 1,
  maxItems: 20,
})

export type VpcSubnets = Static<typeof VpcSubnetsSchema>

export const CreateGameServerGroupInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameSchema,
      Type.Any({
        description:
          'An identifier for the new game server group. This value is used to generate unique ARN identifiers for the Amazon EC2 Auto Scaling group and the Amazon GameLift FleetIQ game server group. The name must be unique per Region per Amazon Web Services account.',
      }),
    ]),
    RoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
      }),
    ]),
    MinSize: Type.Intersect([
      WholeNumberSchema,
      Type.Any({
        description:
          'The minimum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and Amazon EC2 do not scale down the group below this minimum. In production, this value should be set to at least 1. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
      }),
    ]),
    MaxSize: Type.Intersect([
      PositiveIntegerSchema,
      Type.Any({
        description:
          'The maximum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and EC2 do not scale up the group above this maximum. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
      }),
    ]),
    LaunchTemplate: Type.Intersect([
      LaunchTemplateSpecificationSchema,
      Type.Any({
        description:
          '<p>The Amazon EC2 launch template that contains configuration settings and game server code to be deployed to all instances in the game server group. You can specify the template using either the template name or ID. For help with creating a launch template, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a Launch Template for an Auto Scaling Group</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.</p> <note> <p>If you specify network interfaces in your launch template, you must explicitly set the property <code>AssociatePublicIpAddress</code> to "true". If no network interface is specified in the launch template, Amazon GameLift FleetIQ uses your account\'s default VPC.</p> </note>',
      }),
    ]),
    InstanceDefinitions: Type.Intersect([
      InstanceDefinitionsSchema,
      Type.Any({
        description:
          'The Amazon EC2 instance types and sizes to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
      }),
    ]),
    AutoScalingPolicy: Type.Optional(
      Type.Intersect([
        GameServerGroupAutoScalingPolicySchema,
        Type.Any({
          description:
            'Configuration settings to define a scaling policy for the Auto Scaling group that is optimized for game hosting. The scaling policy uses the metric <code>"PercentUtilizedGameServers"</code> to maintain a buffer of idle game servers that can immediately accommodate new games and players. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
        }),
      ]),
    ),
    BalancingStrategy: Type.Optional(
      Type.Intersect([
        BalancingStrategySchema,
        Type.Any({
          description:
            '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
        }),
      ]),
    ),
    GameServerProtectionPolicy: Type.Optional(
      Type.Intersect([
        GameServerProtectionPolicySchema,
        Type.Any({
          description:
            'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
        }),
      ]),
    ),
    VpcSubnets: Type.Optional(
      Type.Intersect([
        VpcSubnetsSchema,
        Type.Any({
          description:
            "A list of virtual private cloud (VPC) subnets to use with instances in the game server group. By default, all Amazon GameLift FleetIQ-supported Availability Zones are used. You can use this parameter to specify VPCs that you've set up. This property cannot be updated after the game server group is created, and the corresponding Auto Scaling group will always use the property value that is set with this request, even if the Auto Scaling group is updated directly.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new game server group resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources is useful for resource management, access management, and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGameServerGroupInput' },
)

export type CreateGameServerGroupInput = Static<typeof CreateGameServerGroupInputSchema>

export const GameSessionStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('ACTIVATING'),
    Type.Literal('TERMINATED'),
    Type.Literal('TERMINATING'),
    Type.Literal('ERROR'),
  ],
  { ref: 'GameSessionStatus' },
)

export type GameSessionStatus = Static<typeof GameSessionStatusSchema>

export const GameSessionStatusReasonSchema = Type.Literal('INTERRUPTED', {
  ref: 'GameSessionStatusReason',
})

export type GameSessionStatusReason = Static<typeof GameSessionStatusReasonSchema>

export const GamePropertyKeySchema = Type.String({ ref: 'GamePropertyKey', maxLength: 32 })

export type GamePropertyKey = Static<typeof GamePropertyKeySchema>

export const GamePropertyValueSchema = Type.String({ ref: 'GamePropertyValue', maxLength: 96 })

export type GamePropertyValue = Static<typeof GamePropertyValueSchema>

export const GamePropertySchema = Type.Object(
  {
    Key: Type.Intersect([
      GamePropertyKeySchema,
      Type.Any({ description: 'The game property identifier.' }),
    ]),
    Value: Type.Intersect([
      GamePropertyValueSchema,
      Type.Any({ description: 'The game property value.' }),
    ]),
  },
  {
    ref: 'GameProperty',
    description:
      'Set of key-value pairs that contain information about a game session. When included in a game session request, these properties communicate details to be used when setting up the new game session. For example, a game property might specify a game mode, level, or map. Game properties are passed to the game server process when initiating a new game session. For more information, see the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-create"> Amazon GameLift Developer Guide</a>.',
  },
)

export type GameProperty = Static<typeof GamePropertySchema>

export const GamePropertyListSchema = Type.Array(GamePropertySchema, {
  ref: 'GamePropertyList',
  maxItems: 16,
})

export type GamePropertyList = Static<typeof GamePropertyListSchema>

export const IpAddressSchema = Type.String({
  ref: 'IpAddress',
  pattern: '^[0-9A-Fa-f\\:\\.]+',
  minLength: 1,
  maxLength: 128,
})

export type IpAddress = Static<typeof IpAddressSchema>

export const DnsNameSchema = Type.String({ ref: 'DnsName' })

export type DnsName = Static<typeof DnsNameSchema>

export const PlayerSessionCreationPolicySchema = Type.Union(
  [Type.Literal('ACCEPT_ALL'), Type.Literal('DENY_ALL')],
  { ref: 'PlayerSessionCreationPolicy' },
)

export type PlayerSessionCreationPolicy = Static<typeof PlayerSessionCreationPolicySchema>

export const LargeGameSessionDataSchema = Type.String({
  ref: 'LargeGameSessionData',
  minLength: 1,
  maxLength: 262144,
})

export type LargeGameSessionData = Static<typeof LargeGameSessionDataSchema>

export const MatchmakerDataSchema = Type.String({
  ref: 'MatchmakerData',
  minLength: 1,
  maxLength: 390000,
})

export type MatchmakerData = Static<typeof MatchmakerDataSchema>

export const GameSessionSchema = Type.Object(
  {
    GameSessionId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for the game session. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
      ]),
    ),
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description: 'A unique identifier for the fleet that the game session is running on.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that this game session is running on. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    TerminationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    CurrentPlayerSessionCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({ description: 'Number of players currently in the game session.' }),
      ]),
    ),
    MaximumPlayerSessionCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum number of players that can be connected simultaneously to the game session.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        GameSessionStatusSchema,
        Type.Any({
          description:
            'Current status of the game session. A game session must have an <code>ACTIVE</code> status to have player sessions.',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        GameSessionStatusReasonSchema,
        Type.Any({
          description:
            'Provides additional information about game session status. <code>INTERRUPTED</code> indicates that the game session was hosted on a spot instance that was reclaimed, causing the active game session to be terminated.',
        }),
      ]),
    ),
    GameProperties: Type.Optional(
      Type.Intersect([
        GamePropertyListSchema,
        Type.Any({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        DnsNameSchema,
        Type.Any({
          description:
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
        }),
      ]),
    ),
    PlayerSessionCreationPolicy: Type.Optional(
      Type.Intersect([
        PlayerSessionCreationPolicySchema,
        Type.Any({
          description: 'Indicates whether or not the game session is accepting new players.',
        }),
      ]),
    ),
    CreatorId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for a player. This ID is used to enforce a resource protection policy (if one exists), that limits the number of game sessions a player can create.',
        }),
      ]),
    ),
    GameSessionData: Type.Optional(
      Type.Intersect([
        LargeGameSessionDataSchema,
        Type.Any({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
    MatchmakerData: Type.Optional(
      Type.Intersect([
        MatchmakerDataSchema,
        Type.Any({
          description:
            'Information about the matchmaking process that was used to create the game session. It is in JSON syntax, formatted as a string. In addition the matchmaking configuration used, it contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>. Matchmaker data is useful when requesting match backfills, and is updated whenever new players are added during a successful backfill (see <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartMatchBackfill.html">StartMatchBackfill</a>). ',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            "The fleet location where the game session is running. This value might specify the fleet's home Region or a remote location. Location is expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ",
        }),
      ]),
    ),
  },
  {
    ref: 'GameSession',
    description:
      '<p>Properties describing a game session.</p> <p>A game session in ACTIVE status can host players. When a game session ends, its status is set to <code>TERMINATED</code>. </p> <p>Once the session ends, the game session object is retained for 30 days. This means you can reuse idempotency token values after this time. Game session logs are retained for 14 days.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type GameSession = Static<typeof GameSessionSchema>

export const CreateGameSessionOutputSchema = Type.Object(
  {
    GameSession: Type.Optional(
      Type.Intersect([
        GameSessionSchema,
        Type.Any({ description: 'Object that describes the newly created game session record.' }),
      ]),
    ),
  },
  { ref: 'CreateGameSessionOutput' },
)

export type CreateGameSessionOutput = Static<typeof CreateGameSessionOutputSchema>

export const AliasIdOrArnSchema = Type.String({
  ref: 'AliasIdOrArn',
  pattern: '^alias-\\S+|^arn:.*:alias\\/alias-\\S+',
})

export type AliasIdOrArn = Static<typeof AliasIdOrArnSchema>

export const IdStringModelSchema = Type.String({
  ref: 'IdStringModel',
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 48,
})

export type IdStringModel = Static<typeof IdStringModelSchema>

export const CreateGameSessionInputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet to create a game session in. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
      ]),
    ),
    AliasId: Type.Optional(
      Type.Intersect([
        AliasIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the alias associated with the fleet to create a game session in. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
      ]),
    ),
    MaximumPlayerSessionCount: Type.Intersect([
      WholeNumberSchema,
      Type.Any({
        description:
          'The maximum number of players that can be connected simultaneously to the game session.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
      ]),
    ),
    GameProperties: Type.Optional(
      Type.Intersect([
        GamePropertyListSchema,
        Type.Any({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
    CreatorId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "<p>A unique identifier for a player or entity creating the game session. </p> <p>If you add a resource creation limit policy to a fleet, the <code>CreateGameSession</code> operation requires a <code>CreatorId</code>. Amazon GameLift limits the number of game session creation requests with the same <code>CreatorId</code> in a specified time period.</p> <p>If you your fleet doesn't have a resource creation limit policy and you provide a <code>CreatorId</code> in your <code>CreateGameSession</code> requests, Amazon GameLift limits requests to one request per <code>CreatorId</code> per second.</p> <p>To not limit <code>CreateGameSession</code> requests with the same <code>CreatorId</code>, don't provide a <code>CreatorId</code> in your <code>CreateGameSession</code> request.</p>",
        }),
      ]),
    ),
    GameSessionId: Type.Optional(
      Type.Intersect([
        IdStringModelSchema,
        Type.Any({
          description:
            "<p> <i>This parameter is deprecated. Use <code>IdempotencyToken</code> instead.</i> </p> <p>Custom string that uniquely identifies a request for a new game session. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID.</p>",
        }),
      ]),
    ),
    IdempotencyToken: Type.Optional(
      Type.Intersect([
        IdStringModelSchema,
        Type.Any({
          description:
            "Custom string that uniquely identifies the new game session request. This is useful for ensuring that game session requests with the same idempotency token are processed only once. Subsequent requests with the same string return the original <code>GameSession</code> object, with an updated status. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>. Idempotency tokens remain in use for 30 days after a game session has ended; game session objects are retained for this time period and then deleted.",
        }),
      ]),
    ),
    GameSessionData: Type.Optional(
      Type.Intersect([
        LargeGameSessionDataSchema,
        Type.Any({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            "A fleet's remote location to place the new game session in. If this parameter is not set, the new game session is placed in the fleet's home Region. Specify a remote location with an Amazon Web Services Region code such as <code>us-west-2</code>. ",
        }),
      ]),
    ),
  },
  { ref: 'CreateGameSessionInput' },
)

export type CreateGameSessionInput = Static<typeof CreateGameSessionInputSchema>

export const TerminalRoutingStrategyExceptionSchema = Type.Any({
  ref: 'TerminalRoutingStrategyException',
})

export type TerminalRoutingStrategyException = Static<typeof TerminalRoutingStrategyExceptionSchema>

export const FleetCapacityExceededExceptionSchema = Type.Any({
  ref: 'FleetCapacityExceededException',
})

export type FleetCapacityExceededException = Static<typeof FleetCapacityExceededExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = Type.Any({
  ref: 'IdempotentParameterMismatchException',
})

export type IdempotentParameterMismatchException = Static<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const GameSessionQueueNameSchema = Type.String({
  ref: 'GameSessionQueueName',
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 128,
})

export type GameSessionQueueName = Static<typeof GameSessionQueueNameSchema>

export const GameSessionQueueArnSchema = Type.String({
  ref: 'GameSessionQueueArn',
  pattern: '^arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 256,
})

export type GameSessionQueueArn = Static<typeof GameSessionQueueArnSchema>

export const PlayerLatencyPolicySchema = Type.Object(
  {
    MaximumIndividualPlayerLatencyMilliseconds: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum latency value that is allowed for any player, in milliseconds. All policies must have a value set for this property.',
        }),
      ]),
    ),
    PolicyDurationSeconds: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The length of time, in seconds, that the policy is enforced while placing a new game session. A null value for this property means that the policy is enforced until the queue times out.',
        }),
      ]),
    ),
  },
  {
    ref: 'PlayerLatencyPolicy',
    description:
      'Sets a latency cap for individual players when placing a game session. With a latency policy in force, a game session cannot be placed in a fleet location where a player reports latency higher than the cap. Latency policies are used only with placement request that provide player latency information. Player latency policies can be stacked to gradually relax latency requirements over time. ',
  },
)

export type PlayerLatencyPolicy = Static<typeof PlayerLatencyPolicySchema>

export const PlayerLatencyPolicyListSchema = Type.Array(PlayerLatencyPolicySchema, {
  ref: 'PlayerLatencyPolicyList',
})

export type PlayerLatencyPolicyList = Static<typeof PlayerLatencyPolicyListSchema>

export const ArnStringModelSchema = Type.String({
  ref: 'ArnStringModel',
  pattern: '[a-zA-Z0-9:/-]+',
  minLength: 1,
  maxLength: 256,
})

export type ArnStringModel = Static<typeof ArnStringModelSchema>

export const GameSessionQueueDestinationSchema = Type.Object(
  {
    DestinationArn: Type.Optional(
      Type.Intersect([
        ArnStringModelSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is assigned to fleet or fleet alias. ARNs, which include a fleet ID or alias ID and a Region name, provide a unique identifier across all Regions.',
        }),
      ]),
    ),
  },
  {
    ref: 'GameSessionQueueDestination',
    description:
      "A fleet or alias designated in a game session queue. Queues fulfill requests for new game sessions by placing a new game session on any of the queue's destinations. ",
  },
)

export type GameSessionQueueDestination = Static<typeof GameSessionQueueDestinationSchema>

export const GameSessionQueueDestinationListSchema = Type.Array(GameSessionQueueDestinationSchema, {
  ref: 'GameSessionQueueDestinationList',
})

export type GameSessionQueueDestinationList = Static<typeof GameSessionQueueDestinationListSchema>

export const LocationListSchema = Type.Array(LocationStringModelSchema, {
  ref: 'LocationList',
  minItems: 1,
  maxItems: 100,
})

export type LocationList = Static<typeof LocationListSchema>

export const FilterConfigurationSchema = Type.Object(
  {
    AllowedLocations: Type.Optional(
      Type.Intersect([
        LocationListSchema,
        Type.Any({
          description:
            ' A list of locations to allow game session placement in, in the form of Amazon Web Services Region codes such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterConfiguration',
    description:
      'A list of fleet locations where a game session queue can place new game sessions. You can use a filter to temporarily turn off placements for specific locations. For queues that have multi-location fleets, you can use a filter configuration allow placement with some, but not all of these locations.',
  },
)

export type FilterConfiguration = Static<typeof FilterConfigurationSchema>

export const PriorityTypeSchema = Type.Union(
  [
    Type.Literal('LATENCY'),
    Type.Literal('COST'),
    Type.Literal('DESTINATION'),
    Type.Literal('LOCATION'),
  ],
  { ref: 'PriorityType' },
)

export type PriorityType = Static<typeof PriorityTypeSchema>

export const PriorityTypeListSchema = Type.Array(PriorityTypeSchema, {
  ref: 'PriorityTypeList',
  minItems: 1,
  maxItems: 4,
})

export type PriorityTypeList = Static<typeof PriorityTypeListSchema>

export const PriorityConfigurationSchema = Type.Object(
  {
    PriorityOrder: Type.Optional(
      Type.Intersect([
        PriorityTypeListSchema,
        Type.Any({
          description:
            '<p>The recommended sequence to use when prioritizing where to place new game sessions. Each type can only be listed once.</p> <ul> <li> <p> <code>LATENCY</code> -- FleetIQ prioritizes locations where the average player latency (provided in each game session request) is lowest. </p> </li> <li> <p> <code>COST</code> -- FleetIQ prioritizes destinations with the lowest current hosting costs. Cost is evaluated based on the location, instance type, and fleet type (Spot or On-Demand) for each destination in the queue.</p> </li> <li> <p> <code>DESTINATION</code> -- FleetIQ prioritizes based on the order that destinations are listed in the queue configuration.</p> </li> <li> <p> <code>LOCATION</code> -- FleetIQ prioritizes based on the provided order of locations, as defined in <code>LocationOrder</code>. </p> </li> </ul>',
        }),
      ]),
    ),
    LocationOrder: Type.Optional(
      Type.Intersect([
        LocationListSchema,
        Type.Any({
          description:
            'The prioritization order to use for fleet locations, when the <code>PriorityOrder</code> property includes <code>LOCATION</code>. Locations are identified by Amazon Web Services Region codes such as <code>us-west-2</code>. Each location can only be listed once. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PriorityConfiguration',
    description:
      "<p>Custom prioritization settings for use by a game session queue when placing new game sessions with available game servers. When defined, this configuration replaces the default FleetIQ prioritization process, which is as follows:</p> <ul> <li> <p>If player latency data is included in a game session request, destinations and locations are prioritized first based on lowest average latency (1), then on lowest hosting cost (2), then on destination list order (3), and finally on location (alphabetical) (4). This approach ensures that the queue's top priority is to place game sessions where average player latency is lowest, and--if latency is the same--where the hosting cost is less, etc.</p> </li> <li> <p>If player latency data is not included, destinations and locations are prioritized first on destination list order (1), and then on location (alphabetical) (2). This approach ensures that the queue's top priority is to place game sessions on the first destination fleet listed. If that fleet has multiple locations, the game session is placed on the first location (when listed alphabetically).</p> </li> </ul> <p>Changing the priority order will affect how game sessions are placed.</p>",
  },
)

export type PriorityConfiguration = Static<typeof PriorityConfigurationSchema>

export const QueueCustomEventDataSchema = Type.String({
  ref: 'QueueCustomEventData',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 256,
})

export type QueueCustomEventData = Static<typeof QueueCustomEventDataSchema>

export const QueueSnsArnStringModelSchema = Type.String({
  ref: 'QueueSnsArnStringModel',
  pattern: '[a-zA-Z0-9:_-]*(\\.fifo)?',
  minLength: 0,
  maxLength: 300,
})

export type QueueSnsArnStringModel = Static<typeof QueueSnsArnStringModelSchema>

export const GameSessionQueueSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        GameSessionQueueNameSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
        }),
      ]),
    ),
    GameSessionQueueArn: Type.Optional(
      Type.Intersect([
        GameSessionQueueArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. In a Amazon GameLift game session queue ARN, the resource ID matches the <i>Name</i> value.',
        }),
      ]),
    ),
    TimeoutInSeconds: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
        }),
      ]),
    ),
    PlayerLatencyPolicies: Type.Optional(
      Type.Intersect([
        PlayerLatencyPolicyListSchema,
        Type.Any({
          description:
            'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. ',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        GameSessionQueueDestinationListSchema,
        Type.Any({
          description:
            'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
        }),
      ]),
    ),
    FilterConfiguration: Type.Optional(
      Type.Intersect([
        FilterConfigurationSchema,
        Type.Any({
          description:
            'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
        }),
      ]),
    ),
    PriorityConfiguration: Type.Optional(
      Type.Intersect([
        PriorityConfigurationSchema,
        Type.Any({
          description:
            'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
        }),
      ]),
    ),
    CustomEventData: Type.Optional(
      Type.Intersect([
        QueueCustomEventDataSchema,
        Type.Any({
          description:
            ' Information that is added to all events that are related to this game session queue.',
        }),
      ]),
    ),
    NotificationTarget: Type.Optional(
      Type.Intersect([
        QueueSnsArnStringModelSchema,
        Type.Any({
          description:
            'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GameSessionQueue',
    description:
      'Configuration for a game session placement mechanism that processes requests for new game sessions. A queue can be used on its own or as part of a matchmaking solution.',
  },
)

export type GameSessionQueue = Static<typeof GameSessionQueueSchema>

export const CreateGameSessionQueueOutputSchema = Type.Object(
  {
    GameSessionQueue: Type.Optional(
      Type.Intersect([
        GameSessionQueueSchema,
        Type.Any({ description: 'An object that describes the newly created game session queue.' }),
      ]),
    ),
  },
  { ref: 'CreateGameSessionQueueOutput' },
)

export type CreateGameSessionQueueOutput = Static<typeof CreateGameSessionQueueOutputSchema>

export const CreateGameSessionQueueInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      GameSessionQueueNameSchema,
      Type.Any({
        description:
          'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
      }),
    ]),
    TimeoutInSeconds: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
        }),
      ]),
    ),
    PlayerLatencyPolicies: Type.Optional(
      Type.Intersect([
        PlayerLatencyPolicyListSchema,
        Type.Any({
          description:
            'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        GameSessionQueueDestinationListSchema,
        Type.Any({
          description:
            'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
        }),
      ]),
    ),
    FilterConfiguration: Type.Optional(
      Type.Intersect([
        FilterConfigurationSchema,
        Type.Any({
          description:
            'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
        }),
      ]),
    ),
    PriorityConfiguration: Type.Optional(
      Type.Intersect([
        PriorityConfigurationSchema,
        Type.Any({
          description:
            'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
        }),
      ]),
    ),
    CustomEventData: Type.Optional(
      Type.Intersect([
        QueueCustomEventDataSchema,
        Type.Any({
          description:
            'Information to be added to all events that are related to this game session queue.',
        }),
      ]),
    ),
    NotificationTarget: Type.Optional(
      Type.Intersect([
        QueueSnsArnStringModelSchema,
        Type.Any({
          description:
            'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new game session queue resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateGameSessionQueueInput' },
)

export type CreateGameSessionQueueInput = Static<typeof CreateGameSessionQueueInputSchema>

export const LocationArnModelSchema = Type.String({
  ref: 'LocationArnModel',
  pattern: '^arn:.*:location\\/custom-\\S+',
  minLength: 1,
  maxLength: 128,
})

export type LocationArnModel = Static<typeof LocationArnModelSchema>

export const LocationModelSchema = Type.Object(
  {
    LocationName: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({ description: "The location's name." }),
      ]),
    ),
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnModelSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift location resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::location/location-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
  },
  { ref: 'LocationModel', description: 'Properties of a location' },
)

export type LocationModel = Static<typeof LocationModelSchema>

export const CreateLocationOutputSchema = Type.Object(
  {
    Location: Type.Optional(
      Type.Intersect([
        LocationModelSchema,
        Type.Any({ description: 'The details of the custom location you created.' }),
      ]),
    ),
  },
  { ref: 'CreateLocationOutput' },
)

export type CreateLocationOutput = Static<typeof CreateLocationOutputSchema>

export const CustomInputLocationStringModelSchema = Type.String({
  ref: 'CustomInputLocationStringModel',
  pattern: '^custom-[A-Za-z0-9\\-]+',
  minLength: 8,
  maxLength: 64,
})

export type CustomInputLocationStringModel = Static<typeof CustomInputLocationStringModelSchema>

export const CreateLocationInputSchema = Type.Object(
  {
    LocationName: Type.Intersect([
      CustomInputLocationStringModelSchema,
      Type.Any({ description: 'A descriptive name for the custom location.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Rareference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationInput' },
)

export type CreateLocationInput = Static<typeof CreateLocationInputSchema>

export const MatchmakingConfigurationArnSchema = Type.String({
  ref: 'MatchmakingConfigurationArn',
  pattern: '^arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*',
  description: 'Data type used for Matchmaking Configuration ARN.',
})

export type MatchmakingConfigurationArn = Static<typeof MatchmakingConfigurationArnSchema>

export const QueueArnsListSchema = Type.Array(ArnStringModelSchema, { ref: 'QueueArnsList' })

export type QueueArnsList = Static<typeof QueueArnsListSchema>

export const MatchmakingRequestTimeoutIntegerSchema = Type.Integer({
  ref: 'MatchmakingRequestTimeoutInteger',
  minimum: 1,
  maximum: 43200,
})

export type MatchmakingRequestTimeoutInteger = Static<typeof MatchmakingRequestTimeoutIntegerSchema>

export const MatchmakingAcceptanceTimeoutIntegerSchema = Type.Integer({
  ref: 'MatchmakingAcceptanceTimeoutInteger',
  minimum: 1,
  maximum: 600,
})

export type MatchmakingAcceptanceTimeoutInteger = Static<
  typeof MatchmakingAcceptanceTimeoutIntegerSchema
>

export const BooleanModelSchema = Type.Boolean({ ref: 'BooleanModel' })

export type BooleanModel = Static<typeof BooleanModelSchema>

export const MatchmakingRuleSetArnSchema = Type.String({
  ref: 'MatchmakingRuleSetArn',
  pattern: '^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*',
  description: 'Data type used for Matchmaking RuleSet ARN.',
})

export type MatchmakingRuleSetArn = Static<typeof MatchmakingRuleSetArnSchema>

export const SnsArnStringModelSchema = Type.String({
  ref: 'SnsArnStringModel',
  pattern: '[a-zA-Z0-9:_/-]*(.fifo)?',
  minLength: 0,
  maxLength: 300,
})

export type SnsArnStringModel = Static<typeof SnsArnStringModelSchema>

export const CustomEventDataSchema = Type.String({
  ref: 'CustomEventData',
  minLength: 0,
  maxLength: 256,
})

export type CustomEventData = Static<typeof CustomEventDataSchema>

export const GameSessionDataSchema = Type.String({
  ref: 'GameSessionData',
  minLength: 1,
  maxLength: 4096,
})

export type GameSessionData = Static<typeof GameSessionDataSchema>

export const BackfillModeSchema = Type.Union([Type.Literal('AUTOMATIC'), Type.Literal('MANUAL')], {
  ref: 'BackfillMode',
})

export type BackfillMode = Static<typeof BackfillModeSchema>

export const FlexMatchModeSchema = Type.Union(
  [Type.Literal('STANDALONE'), Type.Literal('WITH_QUEUE')],
  { ref: 'FlexMatchMode' },
)

export type FlexMatchMode = Static<typeof FlexMatchModeSchema>

export const MatchmakingConfigurationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        MatchmakingIdStringModelSchema,
        Type.Any({
          description:
            'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
        }),
      ]),
    ),
    ConfigurationArn: Type.Optional(
      Type.Intersect([
        MatchmakingConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking configuration resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingconfiguration/&lt;matchmaking configuration name&gt;</code>. In a Amazon GameLift configuration ARN, the resource ID matches the <i>Name</i> value.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description: 'A descriptive label that is associated with matchmaking configuration.',
        }),
      ]),
    ),
    GameSessionQueueArns: Type.Optional(
      Type.Intersect([
        QueueArnsListSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. This property is not set when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    RequestTimeoutSeconds: Type.Optional(
      Type.Intersect([
        MatchmakingRequestTimeoutIntegerSchema,
        Type.Any({
          description:
            'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
        }),
      ]),
    ),
    AcceptanceTimeoutSeconds: Type.Optional(
      Type.Intersect([
        MatchmakingAcceptanceTimeoutIntegerSchema,
        Type.Any({
          description:
            'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. If any player rejects the match or fails to accept before the timeout, the ticket continues to look for an acceptable match.',
        }),
      ]),
    ),
    AcceptanceRequired: Type.Optional(
      Type.Intersect([
        BooleanModelSchema,
        Type.Any({
          description:
            'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. When this option is enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance.',
        }),
      ]),
    ),
    RuleSetName: Type.Optional(
      Type.Intersect([
        MatchmakingIdStringModelSchema,
        Type.Any({
          description:
            'A unique identifier for the matchmaking rule set to use with this configuration. A matchmaking configuration can only use rule sets that are defined in the same Region.',
        }),
      ]),
    ),
    RuleSetArn: Type.Optional(
      Type.Intersect([
        MatchmakingRuleSetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking rule set resource that this configuration uses.',
        }),
      ]),
    ),
    NotificationTarget: Type.Optional(
      Type.Intersect([
        SnsArnStringModelSchema,
        Type.Any({
          description: 'An SNS topic ARN that is set up to receive matchmaking notifications.',
        }),
      ]),
    ),
    AdditionalPlayerCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
        }),
      ]),
    ),
    CustomEventData: Type.Optional(
      Type.Intersect([
        CustomEventDataSchema,
        Type.Any({
          description:
            'Information to attach to all events related to the matchmaking configuration. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    GameProperties: Type.Optional(
      Type.Intersect([
        GamePropertyListSchema,
        Type.Any({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    GameSessionData: Type.Optional(
      Type.Intersect([
        GameSessionDataSchema,
        Type.Any({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    BackfillMode: Type.Optional(
      Type.Intersect([
        BackfillModeSchema,
        Type.Any({
          description:
            'The method used to backfill game sessions created with this matchmaking configuration. MANUAL indicates that the game makes backfill requests or does not use the match backfill feature. AUTOMATIC indicates that GameLift creates backfill requests whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill existing games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    FlexMatchMode: Type.Optional(
      Type.Intersect([
        FlexMatchModeSchema,
        Type.Any({
          description:
            '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'MatchmakingConfiguration',
    description:
      'Guidelines for use with FlexMatch to match players into games. All matchmaking requests must specify a matchmaking configuration.',
  },
)

export type MatchmakingConfiguration = Static<typeof MatchmakingConfigurationSchema>

export const CreateMatchmakingConfigurationOutputSchema = Type.Object(
  {
    Configuration: Type.Optional(
      Type.Intersect([
        MatchmakingConfigurationSchema,
        Type.Any({
          description: 'Object that describes the newly created matchmaking configuration.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMatchmakingConfigurationOutput' },
)

export type CreateMatchmakingConfigurationOutput = Static<
  typeof CreateMatchmakingConfigurationOutputSchema
>

export const MatchmakingRuleSetNameSchema = Type.String({
  ref: 'MatchmakingRuleSetName',
  pattern: '[a-zA-Z0-9-\\.]*|^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*',
  minLength: 1,
  maxLength: 256,
})

export type MatchmakingRuleSetName = Static<typeof MatchmakingRuleSetNameSchema>

export const CreateMatchmakingConfigurationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MatchmakingIdStringModelSchema,
      Type.Any({
        description:
          'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description: 'A human-readable description of the matchmaking configuration. ',
        }),
      ]),
    ),
    GameSessionQueueArns: Type.Optional(
      Type.Intersect([
        QueueArnsListSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter. ',
        }),
      ]),
    ),
    RequestTimeoutSeconds: Type.Intersect([
      MatchmakingRequestTimeoutIntegerSchema,
      Type.Any({
        description:
          'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
      }),
    ]),
    AcceptanceTimeoutSeconds: Type.Optional(
      Type.Intersect([
        MatchmakingAcceptanceTimeoutIntegerSchema,
        Type.Any({
          description:
            'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. ',
        }),
      ]),
    ),
    AcceptanceRequired: Type.Intersect([
      BooleanModelSchema,
      Type.Any({
        description:
          'A flag that determines whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to <code>TRUE</code>. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
      }),
    ]),
    RuleSetName: Type.Intersect([
      MatchmakingRuleSetNameSchema,
      Type.Any({
        description:
          'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
      }),
    ]),
    NotificationTarget: Type.Optional(
      Type.Intersect([
        SnsArnStringModelSchema,
        Type.Any({
          description:
            'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
        }),
      ]),
    ),
    AdditionalPlayerCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
        }),
      ]),
    ),
    CustomEventData: Type.Optional(
      Type.Intersect([
        CustomEventDataSchema,
        Type.Any({
          description:
            'Information to be added to all events related to this matchmaking configuration. ',
        }),
      ]),
    ),
    GameProperties: Type.Optional(
      Type.Intersect([
        GamePropertyListSchema,
        Type.Any({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    GameSessionData: Type.Optional(
      Type.Intersect([
        GameSessionDataSchema,
        Type.Any({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    BackfillMode: Type.Optional(
      Type.Intersect([
        BackfillModeSchema,
        Type.Any({
          description:
            'The method used to backfill game sessions that are created with this matchmaking configuration. Specify <code>MANUAL</code> when your game manages backfill requests manually or does not use the match backfill feature. Specify <code>AUTOMATIC</code> to have Amazon GameLift create a backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html"> Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    FlexMatchMode: Type.Optional(
      Type.Intersect([
        FlexMatchModeSchema,
        Type.Any({
          description:
            '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMatchmakingConfigurationInput' },
)

export type CreateMatchmakingConfigurationInput = Static<
  typeof CreateMatchmakingConfigurationInputSchema
>

export const RuleSetBodySchema = Type.String({ ref: 'RuleSetBody', minLength: 1, maxLength: 65535 })

export type RuleSetBody = Static<typeof RuleSetBodySchema>

export const MatchmakingRuleSetSchema = Type.Object(
  {
    RuleSetName: Type.Optional(
      Type.Intersect([
        MatchmakingIdStringModelSchema,
        Type.Any({ description: 'A unique identifier for the matchmaking rule set' }),
      ]),
    ),
    RuleSetArn: Type.Optional(
      Type.Intersect([
        MatchmakingRuleSetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking rule set resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingruleset/&lt;ruleset name&gt;</code>. In a GameLift rule set ARN, the resource ID matches the <i>RuleSetName</i> value.',
        }),
      ]),
    ),
    RuleSetBody: Type.Intersect([
      RuleSetBodySchema,
      Type.Any({
        description:
          'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
      }),
    ]),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'MatchmakingRuleSet',
    description:
      '<p>Set of rule statements, used with FlexMatch, that determine how to build your player matches. Each rule set describes a type of group to be created and defines the parameters for acceptable player matches.</p> <p>A rule set may define the following elements for a match. For detailed information and examples showing how to construct a rule set, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a FlexMatch rule set</a>. </p> <ul> <li> <p>Teams -- Required. A rule set must define one or multiple teams for the match and set minimum and maximum team sizes. For example, a rule set might describe a 4x4 match that requires all eight slots to be filled. </p> </li> <li> <p>Player attributes -- Optional. These attributes specify a set of player characteristics to evaluate when looking for a match. Matchmaking requests that use a rule set with player attributes must provide the corresponding attribute values. For example, an attribute might specify a player\'s skill or level.</p> </li> <li> <p>Rules -- Optional. Rules define how to evaluate potential players for a match based on player attributes. A rule might specify minimum requirements for individual players, teams, or entire matches. For example, a rule might require each player to meet a certain skill level, each team to have at least one player in a certain role, or the match to have a minimum average skill level. or may describe an entire group--such as all teams must be evenly matched or have at least one player in a certain role. </p> </li> <li> <p>Expansions -- Optional. Expansions allow you to relax the rules after a period of time when no acceptable matches are found. This feature lets you balance getting players into games in a reasonable amount of time instead of making them wait indefinitely for the best possible match. For example, you might use an expansion to increase the maximum skill variance between players after 30 seconds.</p> </li> </ul>',
  },
)

export type MatchmakingRuleSet = Static<typeof MatchmakingRuleSetSchema>

export const CreateMatchmakingRuleSetOutputSchema = Type.Object(
  {
    RuleSet: Type.Intersect([
      MatchmakingRuleSetSchema,
      Type.Any({ description: 'The newly created matchmaking rule set.' }),
    ]),
  },
  { ref: 'CreateMatchmakingRuleSetOutput' },
)

export type CreateMatchmakingRuleSetOutput = Static<typeof CreateMatchmakingRuleSetOutputSchema>

export const CreateMatchmakingRuleSetInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MatchmakingIdStringModelSchema,
      Type.Any({
        description:
          'A unique identifier for the matchmaking rule set. A matchmaking configuration identifies the rule set it uses by this name value. Note that the rule set name is different from the optional <code>name</code> field in the rule set body.',
      }),
    ]),
    RuleSetBody: Type.Intersect([
      RuleSetBodySchema,
      Type.Any({
        description:
          'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new matchmaking rule set resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMatchmakingRuleSetInput' },
)

export type CreateMatchmakingRuleSetInput = Static<typeof CreateMatchmakingRuleSetInputSchema>

export const PlayerSessionIdSchema = Type.String({ ref: 'PlayerSessionId', pattern: '^psess-\\S+' })

export type PlayerSessionId = Static<typeof PlayerSessionIdSchema>

export const PlayerSessionStatusSchema = Type.Union(
  [
    Type.Literal('RESERVED'),
    Type.Literal('ACTIVE'),
    Type.Literal('COMPLETED'),
    Type.Literal('TIMEDOUT'),
  ],
  { ref: 'PlayerSessionStatus' },
)

export type PlayerSessionStatus = Static<typeof PlayerSessionStatusSchema>

export const PlayerDataSchema = Type.String({ ref: 'PlayerData', minLength: 1, maxLength: 2048 })

export type PlayerData = Static<typeof PlayerDataSchema>

export const PlayerSessionSchema = Type.Object(
  {
    PlayerSessionId: Type.Optional(
      Type.Intersect([
        PlayerSessionIdSchema,
        Type.Any({ description: 'A unique identifier for a player session.' }),
      ]),
    ),
    PlayerId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for a player that is associated with this player session.',
        }),
      ]),
    ),
    GameSessionId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for the game session that the player session is connected to.',
        }),
      ]),
    ),
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description:
            "A unique identifier for the fleet that the player's game session is running on.",
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that the player\'s game session is running on. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    TerminationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        PlayerSessionStatusSchema,
        Type.Any({
          description:
            '<p>Current status of the player session.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
        }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        DnsNameSchema,
        Type.Any({
          description:
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'Port number for the game session. To connect to a Amazon GameLift server process, an app needs both the IP address and port number.',
        }),
      ]),
    ),
    PlayerData: Type.Optional(
      Type.Intersect([
        PlayerDataSchema,
        Type.Any({
          description:
            'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. ',
        }),
      ]),
    ),
  },
  {
    ref: 'PlayerSession',
    description:
      '<p>Represents a player session. Player sessions are created either for a specific game session, or as part of a game session placement or matchmaking request. A player session can represents a reserved player slot in a game session (when status is <code>RESERVED</code>) or actual player activity in a game session (when status is <code>ACTIVE</code>). A player session object, including player data, is automatically passed to a game session when the player connects to the game session and is validated. After the game session ends, player sessions information is retained for 30 days and then removed.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type PlayerSession = Static<typeof PlayerSessionSchema>

export const CreatePlayerSessionOutputSchema = Type.Object(
  {
    PlayerSession: Type.Optional(
      Type.Intersect([
        PlayerSessionSchema,
        Type.Any({ description: 'Object that describes the newly created player session record.' }),
      ]),
    ),
  },
  { ref: 'CreatePlayerSessionOutput' },
)

export type CreatePlayerSessionOutput = Static<typeof CreatePlayerSessionOutputSchema>

export const CreatePlayerSessionInputSchema = Type.Object(
  {
    GameSessionId: Type.Intersect([
      ArnStringModelSchema,
      Type.Any({ description: 'A unique identifier for the game session to add a player to.' }),
    ]),
    PlayerId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description: 'A unique identifier for a player. Player IDs are developer-defined.',
      }),
    ]),
    PlayerData: Type.Optional(
      Type.Intersect([
        PlayerDataSchema,
        Type.Any({
          description:
            'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePlayerSessionInput' },
)

export type CreatePlayerSessionInput = Static<typeof CreatePlayerSessionInputSchema>

export const InvalidGameSessionStatusExceptionSchema = Type.Any({
  ref: 'InvalidGameSessionStatusException',
})

export type InvalidGameSessionStatusException = Static<
  typeof InvalidGameSessionStatusExceptionSchema
>

export const GameSessionFullExceptionSchema = Type.Any({ ref: 'GameSessionFullException' })

export type GameSessionFullException = Static<typeof GameSessionFullExceptionSchema>

export const PlayerSessionListSchema = Type.Array(PlayerSessionSchema, { ref: 'PlayerSessionList' })

export type PlayerSessionList = Static<typeof PlayerSessionListSchema>

export const CreatePlayerSessionsOutputSchema = Type.Object(
  {
    PlayerSessions: Type.Optional(
      Type.Intersect([
        PlayerSessionListSchema,
        Type.Any({
          description: 'A collection of player session objects created for the added players.',
        }),
      ]),
    ),
  },
  { ref: 'CreatePlayerSessionsOutput' },
)

export type CreatePlayerSessionsOutput = Static<typeof CreatePlayerSessionsOutputSchema>

export const PlayerIdListSchema = Type.Array(NonZeroAndMaxStringSchema, {
  ref: 'PlayerIdList',
  minItems: 1,
  maxItems: 25,
})

export type PlayerIdList = Static<typeof PlayerIdListSchema>

export const PlayerDataMapSchema = Type.Record(Type.String(), PlayerDataSchema, {
  ref: 'PlayerDataMap',
})

export type PlayerDataMap = Static<typeof PlayerDataMapSchema>

export const CreatePlayerSessionsInputSchema = Type.Object(
  {
    GameSessionId: Type.Intersect([
      ArnStringModelSchema,
      Type.Any({ description: 'A unique identifier for the game session to add players to.' }),
    ]),
    PlayerIds: Type.Intersect([
      PlayerIdListSchema,
      Type.Any({ description: 'List of unique identifiers for the players to be added.' }),
    ]),
    PlayerDataMap: Type.Optional(
      Type.Intersect([
        PlayerDataMapSchema,
        Type.Any({
          description:
            'Map of string pairs, each specifying a player ID and a set of developer-defined information related to the player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. Any player data strings for player IDs that are not included in the <code>PlayerIds</code> parameter are ignored. ',
        }),
      ]),
    ),
  },
  { ref: 'CreatePlayerSessionsInput' },
)

export type CreatePlayerSessionsInput = Static<typeof CreatePlayerSessionsInputSchema>

export const ScriptSchema = Type.Object(
  {
    ScriptId: Type.Optional(
      Type.Intersect([
        ScriptIdSchema,
        Type.Any({ description: 'A unique identifier for the Realtime script' }),
      ]),
    ),
    ScriptArn: Type.Optional(
      Type.Intersect([
        ScriptArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift script resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift script ARN, the resource ID matches the <i>ScriptId</i> value.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "A descriptive label that is associated with a script. Script names don't need to be unique.",
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique.",
        }),
      ]),
    ),
    SizeOnDisk: Type.Optional(
      Type.Intersect([
        PositiveLongSchema,
        Type.Any({
          description:
            'The file size of the uploaded Realtime script, expressed in bytes. When files are uploaded from an S3 location, this value remains at "0".',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    StorageLocation: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Script',
    description:
      '<p>Properties describing a Realtime script.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type Script = Static<typeof ScriptSchema>

export const CreateScriptOutputSchema = Type.Object(
  {
    Script: Type.Optional(
      Type.Intersect([
        ScriptSchema,
        Type.Any({
          description:
            "The newly created script record with a unique script ID and ARN. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
        }),
      ]),
    ),
  },
  { ref: 'CreateScriptOutput' },
)

export type CreateScriptOutput = Static<typeof CreateScriptOutputSchema>

export const ZipBlobSchema = Type.String({ ref: 'ZipBlob', maxLength: 5000000 })

export type ZipBlob = Static<typeof ZipBlobSchema>

export const CreateScriptInputSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a script. Script names don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Version information associated with a build or script. Version strings don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
        }),
      ]),
    ),
    StorageLocation: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
        }),
      ]),
    ),
    ZipFile: Type.Optional(
      Type.Intersect([
        ZipBlobSchema,
        Type.Any({
          description:
            '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of labels to assign to the new script resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
        }),
      ]),
    ),
  },
  { ref: 'CreateScriptInput' },
)

export type CreateScriptInput = Static<typeof CreateScriptInputSchema>

export const VpcPeeringAuthorizationSchema = Type.Object(
  {
    GameLiftAwsAccountId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
        }),
      ]),
    ),
    PeerVpcAwsAccountId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: "The authorization's peer VPC Amazon Web Services account ID." }),
      ]),
    ),
    PeerVpcId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp indicating when this authorization was issued. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp indicating when this authorization expires (24 hours after issuance). Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcPeeringAuthorization',
    description:
      '<p>Represents an authorization for a VPC peering connection between the VPC for an Amazon GameLift fleet and another VPC on an account you have access to. This authorization must exist and be valid for the peering connection to be established. Authorizations are valid for 24 hours after they are issued.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type VpcPeeringAuthorization = Static<typeof VpcPeeringAuthorizationSchema>

export const CreateVpcPeeringAuthorizationOutputSchema = Type.Object(
  {
    VpcPeeringAuthorization: Type.Optional(
      Type.Intersect([
        VpcPeeringAuthorizationSchema,
        Type.Any({
          description: 'Details on the requested VPC peering authorization, including expiration.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVpcPeeringAuthorizationOutput' },
)

export type CreateVpcPeeringAuthorizationOutput = Static<
  typeof CreateVpcPeeringAuthorizationOutputSchema
>

export const CreateVpcPeeringAuthorizationInputSchema = Type.Object(
  {
    GameLiftAwsAccountId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      }),
    ]),
    PeerVpcId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      }),
    ]),
  },
  { ref: 'CreateVpcPeeringAuthorizationInput' },
)

export type CreateVpcPeeringAuthorizationInput = Static<
  typeof CreateVpcPeeringAuthorizationInputSchema
>

export const CreateVpcPeeringConnectionOutputSchema = Type.Object(
  {},
  { ref: 'CreateVpcPeeringConnectionOutput' },
)

export type CreateVpcPeeringConnectionOutput = Static<typeof CreateVpcPeeringConnectionOutputSchema>

export const CreateVpcPeeringConnectionInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet. You can use either the fleet ID or ARN value. This tells Amazon GameLift which GameLift VPC to peer with. ',
      }),
    ]),
    PeerVpcAwsAccountId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          'A unique identifier for the Amazon Web Services account with the VPC that you want to peer your Amazon GameLift fleet with. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      }),
    ]),
    PeerVpcId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      }),
    ]),
  },
  { ref: 'CreateVpcPeeringConnectionInput' },
)

export type CreateVpcPeeringConnectionInput = Static<typeof CreateVpcPeeringConnectionInputSchema>

export const DeleteAliasInputSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      AliasIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier of the alias that you want to delete. You can use either the alias ID or ARN value.',
      }),
    ]),
  },
  { ref: 'DeleteAliasInput' },
)

export type DeleteAliasInput = Static<typeof DeleteAliasInputSchema>

export const DeleteBuildInputSchema = Type.Object(
  {
    BuildId: Type.Intersect([
      BuildIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the build to delete. You can use either the build ID or ARN value. ',
      }),
    ]),
  },
  { ref: 'DeleteBuildInput' },
)

export type DeleteBuildInput = Static<typeof DeleteBuildInputSchema>

export const DeleteFleetInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
      }),
    ]),
  },
  { ref: 'DeleteFleetInput' },
)

export type DeleteFleetInput = Static<typeof DeleteFleetInputSchema>

export const DeleteFleetLocationsOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet that location attributes are being deleted for.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    LocationStates: Type.Optional(
      Type.Intersect([
        LocationStateListSchema,
        Type.Any({
          description:
            'The remote locations that are being deleted, with each location status set to <code>DELETING</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteFleetLocationsOutput' },
)

export type DeleteFleetLocationsOutput = Static<typeof DeleteFleetLocationsOutputSchema>

export const DeleteFleetLocationsInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to delete locations for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Locations: Type.Intersect([
      LocationListSchema,
      Type.Any({
        description:
          'The list of fleet locations to delete. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      }),
    ]),
  },
  { ref: 'DeleteFleetLocationsInput' },
)

export type DeleteFleetLocationsInput = Static<typeof DeleteFleetLocationsInputSchema>

export const DeleteGameServerGroupOutputSchema = Type.Object(
  {
    GameServerGroup: Type.Optional(
      Type.Intersect([
        GameServerGroupSchema,
        Type.Any({
          description:
            'An object that describes the deleted game server group resource, with status updated to <code>DELETE_SCHEDULED</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DeleteGameServerGroupOutput' },
)

export type DeleteGameServerGroupOutput = Static<typeof DeleteGameServerGroupOutputSchema>

export const GameServerGroupDeleteOptionSchema = Type.Union(
  [Type.Literal('SAFE_DELETE'), Type.Literal('FORCE_DELETE'), Type.Literal('RETAIN')],
  { ref: 'GameServerGroupDeleteOption' },
)

export type GameServerGroupDeleteOption = Static<typeof GameServerGroupDeleteOptionSchema>

export const DeleteGameServerGroupInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
    ]),
    DeleteOption: Type.Optional(
      Type.Intersect([
        GameServerGroupDeleteOptionSchema,
        Type.Any({
          description:
            '<p>The type of delete to perform. Options include the following:</p> <ul> <li> <p> <code>SAFE_DELETE</code> – (default) Terminates the game server group and Amazon EC2 Auto Scaling group only when it has no game servers that are in <code>UTILIZED</code> status.</p> </li> <li> <p> <code>FORCE_DELETE</code> – Terminates the game server group, including all active game servers regardless of their utilization status, and the Amazon EC2 Auto Scaling group. </p> </li> <li> <p> <code>RETAIN</code> – Does a safe delete of the game server group but retains the Amazon EC2 Auto Scaling group as is.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteGameServerGroupInput' },
)

export type DeleteGameServerGroupInput = Static<typeof DeleteGameServerGroupInputSchema>

export const DeleteGameSessionQueueOutputSchema = Type.Object(
  {},
  { ref: 'DeleteGameSessionQueueOutput' },
)

export type DeleteGameSessionQueueOutput = Static<typeof DeleteGameSessionQueueOutputSchema>

export const GameSessionQueueNameOrArnSchema = Type.String({
  ref: 'GameSessionQueueNameOrArn',
  pattern: '[a-zA-Z0-9-]+|^arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 256,
})

export type GameSessionQueueNameOrArn = Static<typeof GameSessionQueueNameOrArnSchema>

export const DeleteGameSessionQueueInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      GameSessionQueueNameOrArnSchema,
      Type.Any({
        description:
          'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
      }),
    ]),
  },
  { ref: 'DeleteGameSessionQueueInput' },
)

export type DeleteGameSessionQueueInput = Static<typeof DeleteGameSessionQueueInputSchema>

export const DeleteLocationOutputSchema = Type.Object({}, { ref: 'DeleteLocationOutput' })

export type DeleteLocationOutput = Static<typeof DeleteLocationOutputSchema>

export const CustomLocationNameOrArnModelSchema = Type.String({
  ref: 'CustomLocationNameOrArnModel',
  pattern: '^custom-[A-Za-z0-9\\-]+|^arn:.*:location\\/custom-\\S+',
  minLength: 1,
  maxLength: 128,
})

export type CustomLocationNameOrArnModel = Static<typeof CustomLocationNameOrArnModelSchema>

export const DeleteLocationInputSchema = Type.Object(
  {
    LocationName: Type.Intersect([
      CustomLocationNameOrArnModelSchema,
      Type.Any({ description: 'The location name of the custom location to be deleted.' }),
    ]),
  },
  { ref: 'DeleteLocationInput' },
)

export type DeleteLocationInput = Static<typeof DeleteLocationInputSchema>

export const DeleteMatchmakingConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'DeleteMatchmakingConfigurationOutput' },
)

export type DeleteMatchmakingConfigurationOutput = Static<
  typeof DeleteMatchmakingConfigurationOutputSchema
>

export const MatchmakingConfigurationNameSchema = Type.String({
  ref: 'MatchmakingConfigurationName',
  pattern: '[a-zA-Z0-9-\\.]*|^arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*',
  minLength: 1,
  maxLength: 256,
})

export type MatchmakingConfigurationName = Static<typeof MatchmakingConfigurationNameSchema>

export const DeleteMatchmakingConfigurationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MatchmakingConfigurationNameSchema,
      Type.Any({
        description:
          'A unique identifier for the matchmaking configuration. You can use either the configuration name or ARN value.',
      }),
    ]),
  },
  { ref: 'DeleteMatchmakingConfigurationInput' },
)

export type DeleteMatchmakingConfigurationInput = Static<
  typeof DeleteMatchmakingConfigurationInputSchema
>

export const DeleteMatchmakingRuleSetOutputSchema = Type.Object(
  {},
  { ref: 'DeleteMatchmakingRuleSetOutput' },
)

export type DeleteMatchmakingRuleSetOutput = Static<typeof DeleteMatchmakingRuleSetOutputSchema>

export const DeleteMatchmakingRuleSetInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MatchmakingRuleSetNameSchema,
      Type.Any({
        description:
          'A unique identifier for the matchmaking rule set to be deleted. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value.',
      }),
    ]),
  },
  { ref: 'DeleteMatchmakingRuleSetInput' },
)

export type DeleteMatchmakingRuleSetInput = Static<typeof DeleteMatchmakingRuleSetInputSchema>

export const DeleteScalingPolicyInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
      }),
    ]),
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
      }),
    ]),
  },
  { ref: 'DeleteScalingPolicyInput' },
)

export type DeleteScalingPolicyInput = Static<typeof DeleteScalingPolicyInputSchema>

export const DeleteScriptInputSchema = Type.Object(
  {
    ScriptId: Type.Intersect([
      ScriptIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the Realtime script to delete. You can use either the script ID or ARN value.',
      }),
    ]),
  },
  { ref: 'DeleteScriptInput' },
)

export type DeleteScriptInput = Static<typeof DeleteScriptInputSchema>

export const DeleteVpcPeeringAuthorizationOutputSchema = Type.Object(
  {},
  { ref: 'DeleteVpcPeeringAuthorizationOutput' },
)

export type DeleteVpcPeeringAuthorizationOutput = Static<
  typeof DeleteVpcPeeringAuthorizationOutputSchema
>

export const DeleteVpcPeeringAuthorizationInputSchema = Type.Object(
  {
    GameLiftAwsAccountId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      }),
    ]),
    PeerVpcId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      }),
    ]),
  },
  { ref: 'DeleteVpcPeeringAuthorizationInput' },
)

export type DeleteVpcPeeringAuthorizationInput = Static<
  typeof DeleteVpcPeeringAuthorizationInputSchema
>

export const DeleteVpcPeeringConnectionOutputSchema = Type.Object(
  {},
  { ref: 'DeleteVpcPeeringConnectionOutput' },
)

export type DeleteVpcPeeringConnectionOutput = Static<typeof DeleteVpcPeeringConnectionOutputSchema>

export const DeleteVpcPeeringConnectionInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet. This fleet specified must match the fleet referenced in the VPC peering connection record. You can use either the fleet ID or ARN value.',
      }),
    ]),
    VpcPeeringConnectionId: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({ description: 'A unique identifier for a VPC peering connection.' }),
    ]),
  },
  { ref: 'DeleteVpcPeeringConnectionInput' },
)

export type DeleteVpcPeeringConnectionInput = Static<typeof DeleteVpcPeeringConnectionInputSchema>

export const DeregisterComputeOutputSchema = Type.Object({}, { ref: 'DeregisterComputeOutput' })

export type DeregisterComputeOutput = Static<typeof DeregisterComputeOutputSchema>

export const ComputeNameOrArnSchema = Type.String({
  ref: 'ComputeNameOrArn',
  pattern: '[a-zA-Z0-9\\-]+|^arn:.*:compute\\/[a-zA-Z0-9\\-]+',
  maxLength: 1024,
})

export type ComputeNameOrArn = Static<typeof ComputeNameOrArnSchema>

export const DeregisterComputeInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description: '&gt;A unique identifier for the fleet the compute resource is registered to.',
      }),
    ]),
    ComputeName: Type.Intersect([
      ComputeNameOrArnSchema,
      Type.Any({ description: 'The name of the compute resource you want to delete.' }),
    ]),
  },
  { ref: 'DeregisterComputeInput' },
)

export type DeregisterComputeInput = Static<typeof DeregisterComputeInputSchema>

export const DeregisterGameServerInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
    ]),
    GameServerId: Type.Intersect([
      GameServerIdSchema,
      Type.Any({
        description: 'A custom string that uniquely identifies the game server to deregister.',
      }),
    ]),
  },
  { ref: 'DeregisterGameServerInput' },
)

export type DeregisterGameServerInput = Static<typeof DeregisterGameServerInputSchema>

export const DescribeAliasOutputSchema = Type.Object(
  {
    Alias: Type.Optional(
      Type.Intersect([AliasSchema, Type.Any({ description: 'The requested alias resource.' })]),
    ),
  },
  { ref: 'DescribeAliasOutput' },
)

export type DescribeAliasOutput = Static<typeof DescribeAliasOutputSchema>

export const DescribeAliasInputSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      AliasIdOrArnSchema,
      Type.Any({
        description:
          'The unique identifier for the fleet alias that you want to retrieve. You can use either the alias ID or ARN value. ',
      }),
    ]),
  },
  { ref: 'DescribeAliasInput' },
)

export type DescribeAliasInput = Static<typeof DescribeAliasInputSchema>

export const DescribeBuildOutputSchema = Type.Object(
  {
    Build: Type.Optional(
      Type.Intersect([
        BuildSchema,
        Type.Any({ description: 'Set of properties describing the requested build.' }),
      ]),
    ),
  },
  { ref: 'DescribeBuildOutput' },
)

export type DescribeBuildOutput = Static<typeof DescribeBuildOutputSchema>

export const DescribeBuildInputSchema = Type.Object(
  {
    BuildId: Type.Intersect([
      BuildIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the build to retrieve properties for. You can use either the build ID or ARN value. ',
      }),
    ]),
  },
  { ref: 'DescribeBuildInput' },
)

export type DescribeBuildInput = Static<typeof DescribeBuildInputSchema>

export const ComputeNameSchema = Type.String({
  ref: 'ComputeName',
  pattern: '^[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 128,
})

export type ComputeName = Static<typeof ComputeNameSchema>

export const ComputeArnSchema = Type.String({
  ref: 'ComputeArn',
  pattern: '^arn:.*:compute\\/[a-zA-Z0-9\\-]+',
  maxLength: 1024,
})

export type ComputeArn = Static<typeof ComputeArnSchema>

export const ComputeStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('ACTIVE'), Type.Literal('TERMINATING')],
  { ref: 'ComputeStatus' },
)

export type ComputeStatus = Static<typeof ComputeStatusSchema>

export const GameLiftServiceSdkEndpointOutputSchema = Type.String({
  ref: 'GameLiftServiceSdkEndpointOutput',
  minLength: 1,
  maxLength: 128,
})

export type GameLiftServiceSdkEndpointOutput = Static<typeof GameLiftServiceSdkEndpointOutputSchema>

export const ComputeSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description: 'A unique identifier for the fleet that the compute is registered to.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the fleet that the compute is registered to.',
        }),
      ]),
    ),
    ComputeName: Type.Optional(
      Type.Intersect([
        ComputeNameSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with the compute resource registered to your fleet.',
        }),
      ]),
    ),
    ComputeArn: Type.Optional(
      Type.Intersect([
        ComputeArnSchema,
        Type.Any({
          description:
            'The ARN that is assigned to the compute resource and uniquely identifies it. ARNs are unique across locations.',
        }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        DnsNameSchema,
        Type.Any({
          description:
            'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        }),
      ]),
    ),
    ComputeStatus: Type.Optional(
      Type.Intersect([
        ComputeStatusSchema,
        Type.Any({
          description:
            'Current status of the compute. A compute must have an <code>ACTIVE</code> status to host game sessions.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The name of the custom location you added to the fleet that this compute resource resides in.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'The type of operating system on your compute resource.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'The compute type that the fleet uses. A fleet can use Anywhere compute resources that you own, or use managed Amazon EC2 instances.',
        }),
      ]),
    ),
    GameLiftServiceSdkEndpoint: Type.Optional(
      Type.Intersect([
        GameLiftServiceSdkEndpointOutputSchema,
        Type.Any({
          description:
            'The endpoint connection details of the Amazon GameLift SDK endpoint that your game server connects to.',
        }),
      ]),
    ),
  },
  {
    ref: 'Compute',
    description:
      'Resources used to host your game servers. A compute resource can be managed Amazon GameLift Amazon EC2 instances or your own resources.',
  },
)

export type Compute = Static<typeof ComputeSchema>

export const DescribeComputeOutputSchema = Type.Object(
  {
    Compute: Type.Optional(
      Type.Intersect([
        ComputeSchema,
        Type.Any({
          description: 'The details of the compute resource you registered to the specified fleet.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeComputeOutput' },
)

export type DescribeComputeOutput = Static<typeof DescribeComputeOutputSchema>

export const DescribeComputeInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({ description: 'A unique identifier for the fleet the compute is registered to.' }),
    ]),
    ComputeName: Type.Intersect([
      ComputeNameOrArnSchema,
      Type.Any({
        description:
          'A descriptive label that is associated with the compute resource registered to your fleet.',
      }),
    ]),
  },
  { ref: 'DescribeComputeInput' },
)

export type DescribeComputeInput = Static<typeof DescribeComputeInputSchema>

export const EC2InstanceLimitSchema = Type.Object(
  {
    EC2InstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'The name of an Amazon EC2 instance type. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions. ',
        }),
      ]),
    ),
    CurrentInstances: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of instances for the specified type and location that are currently being used by the Amazon Web Services account. ',
        }),
      ]),
    ),
    InstanceLimit: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of instances that is allowed for the specified instance type and location.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description: 'An Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EC2InstanceLimit',
    description:
      'The Amazon GameLift service limits for an Amazon EC2 instance type and current utilization. Amazon GameLift allows Amazon Web Services accounts a maximum number of instances, per instance type, per Amazon Web Services Region or location, for use with Amazon GameLift. You can request an limit increase for your account by using the <b>Service limits</b> page in the Amazon GameLift console.',
  },
)

export type EC2InstanceLimit = Static<typeof EC2InstanceLimitSchema>

export const EC2InstanceLimitListSchema = Type.Array(EC2InstanceLimitSchema, {
  ref: 'EC2InstanceLimitList',
})

export type EC2InstanceLimitList = Static<typeof EC2InstanceLimitListSchema>

export const DescribeEC2InstanceLimitsOutputSchema = Type.Object(
  {
    EC2InstanceLimits: Type.Optional(
      Type.Intersect([
        EC2InstanceLimitListSchema,
        Type.Any({
          description: 'The maximum number of instances for the specified instance type.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEC2InstanceLimitsOutput' },
)

export type DescribeEC2InstanceLimitsOutput = Static<typeof DescribeEC2InstanceLimitsOutputSchema>

export const DescribeEC2InstanceLimitsInputSchema = Type.Object(
  {
    EC2InstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'Name of an Amazon EC2 instance type that is supported in Amazon GameLift. A fleet instance type determines the computing resources of each instance in the fleet, including CPU, memory, storage, and networking capacity. Do not specify a value for this parameter to retrieve limits for all instance types.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The name of a remote location to request instance limits for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEC2InstanceLimitsInput' },
)

export type DescribeEC2InstanceLimitsInput = Static<typeof DescribeEC2InstanceLimitsInputSchema>

export const FleetAttributesListSchema = Type.Array(FleetAttributesSchema, {
  ref: 'FleetAttributesList',
})

export type FleetAttributesList = Static<typeof FleetAttributesListSchema>

export const DescribeFleetAttributesOutputSchema = Type.Object(
  {
    FleetAttributes: Type.Optional(
      Type.Intersect([
        FleetAttributesListSchema,
        Type.Any({
          description:
            'A collection of objects containing attribute metadata for each requested fleet ID. Attribute objects are returned only for fleets that currently exist.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAttributesOutput' },
)

export type DescribeFleetAttributesOutput = Static<typeof DescribeFleetAttributesOutputSchema>

export const FleetIdOrArnListSchema = Type.Array(FleetIdOrArnSchema, {
  ref: 'FleetIdOrArnList',
  minItems: 1,
})

export type FleetIdOrArnList = Static<typeof FleetIdOrArnListSchema>

export const DescribeFleetAttributesInputSchema = Type.Object(
  {
    FleetIds: Type.Optional(
      Type.Intersect([
        FleetIdOrArnListSchema,
        Type.Any({
          description:
            'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetAttributesInput' },
)

export type DescribeFleetAttributesInput = Static<typeof DescribeFleetAttributesInputSchema>

export const EC2InstanceCountsSchema = Type.Object(
  {
    DESIRED: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'Ideal number of active instances. GameLift will always try to maintain the desired number of instances. Capacity is scaled up or down by changing the desired instances. ',
        }),
      ]),
    ),
    MINIMUM: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({ description: 'The minimum instance count value allowed.' }),
      ]),
    ),
    MAXIMUM: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({ description: 'The maximum instance count value allowed.' }),
      ]),
    ),
    PENDING: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({ description: 'Number of instances that are starting but not yet active.' }),
      ]),
    ),
    ACTIVE: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description: 'Actual number of instances that are ready to host game sessions.',
        }),
      ]),
    ),
    IDLE: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description: 'Number of active instances that are not currently hosting a game session.',
        }),
      ]),
    ),
    TERMINATING: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            "Number of instances that are no longer active but haven't yet been terminated.",
        }),
      ]),
    ),
  },
  {
    ref: 'EC2InstanceCounts',
    description:
      'Resource capacity settings. Fleet capacity is measured in Amazon EC2 instances. Pending and terminating counts are non-zero when the fleet capacity is adjusting to a scaling event or if access to resources is temporarily affected.',
  },
)

export type EC2InstanceCounts = Static<typeof EC2InstanceCountsSchema>

export const FleetCapacitySchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description: 'A unique identifier for the fleet associated with the location.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'The Amazon EC2 instance type that is used for all instances in a fleet. The instance type determines the computing resources in use, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
        }),
      ]),
    ),
    InstanceCounts: Type.Optional(EC2InstanceCountsSchema),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The fleet location for the instance count information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'FleetCapacity',
    description:
      '<p>Current resource capacity settings in a specified fleet or location. The location value might refer to a fleet\'s remote location or its home Region. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetCapacity.html">DescribeFleetCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html">DescribeFleetLocationCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html">UpdateFleetCapacity</a> </p>',
  },
)

export type FleetCapacity = Static<typeof FleetCapacitySchema>

export const FleetCapacityListSchema = Type.Array(FleetCapacitySchema, { ref: 'FleetCapacityList' })

export type FleetCapacityList = Static<typeof FleetCapacityListSchema>

export const DescribeFleetCapacityOutputSchema = Type.Object(
  {
    FleetCapacity: Type.Optional(
      Type.Intersect([
        FleetCapacityListSchema,
        Type.Any({
          description:
            'A collection of objects that contains capacity information for each requested fleet ID. Capacity objects are returned only for fleets that currently exist.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetCapacityOutput' },
)

export type DescribeFleetCapacityOutput = Static<typeof DescribeFleetCapacityOutputSchema>

export const DescribeFleetCapacityInputSchema = Type.Object(
  {
    FleetIds: Type.Optional(
      Type.Intersect([
        FleetIdOrArnListSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetCapacityInput' },
)

export type DescribeFleetCapacityInput = Static<typeof DescribeFleetCapacityInputSchema>

export const EventCodeSchema = Type.Union(
  [
    Type.Literal('GENERIC_EVENT'),
    Type.Literal('FLEET_CREATED'),
    Type.Literal('FLEET_DELETED'),
    Type.Literal('FLEET_SCALING_EVENT'),
    Type.Literal('FLEET_STATE_DOWNLOADING'),
    Type.Literal('FLEET_STATE_VALIDATING'),
    Type.Literal('FLEET_STATE_BUILDING'),
    Type.Literal('FLEET_STATE_ACTIVATING'),
    Type.Literal('FLEET_STATE_ACTIVE'),
    Type.Literal('FLEET_STATE_ERROR'),
    Type.Literal('FLEET_INITIALIZATION_FAILED'),
    Type.Literal('FLEET_BINARY_DOWNLOAD_FAILED'),
    Type.Literal('FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND'),
    Type.Literal('FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE'),
    Type.Literal('FLEET_VALIDATION_TIMED_OUT'),
    Type.Literal('FLEET_ACTIVATION_FAILED'),
    Type.Literal('FLEET_ACTIVATION_FAILED_NO_INSTANCES'),
    Type.Literal('FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED'),
    Type.Literal('SERVER_PROCESS_INVALID_PATH'),
    Type.Literal('SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT'),
    Type.Literal('SERVER_PROCESS_PROCESS_READY_TIMEOUT'),
    Type.Literal('SERVER_PROCESS_CRASHED'),
    Type.Literal('SERVER_PROCESS_TERMINATED_UNHEALTHY'),
    Type.Literal('SERVER_PROCESS_FORCE_TERMINATED'),
    Type.Literal('SERVER_PROCESS_PROCESS_EXIT_TIMEOUT'),
    Type.Literal('GAME_SESSION_ACTIVATION_TIMEOUT'),
    Type.Literal('FLEET_CREATION_EXTRACTING_BUILD'),
    Type.Literal('FLEET_CREATION_RUNNING_INSTALLER'),
    Type.Literal('FLEET_CREATION_VALIDATING_RUNTIME_CONFIG'),
    Type.Literal('FLEET_VPC_PEERING_SUCCEEDED'),
    Type.Literal('FLEET_VPC_PEERING_FAILED'),
    Type.Literal('FLEET_VPC_PEERING_DELETED'),
    Type.Literal('INSTANCE_INTERRUPTED'),
    Type.Literal('INSTANCE_RECYCLED'),
  ],
  { ref: 'EventCode' },
)

export type EventCode = Static<typeof EventCodeSchema>

export const EventSchema = Type.Object(
  {
    EventId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A unique identifier for a fleet event.' }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A unique identifier for an event resource, such as a fleet ID.' }),
      ]),
    ),
    EventCode: Type.Optional(
      Type.Intersect([
        EventCodeSchema,
        Type.Any({
          description:
            "<p>The type of event being logged. </p> <p> <b>Fleet state transition events:</b> </p> <ul> <li> <p>FLEET_CREATED -- A fleet resource was successfully created with a status of <code>NEW</code>. Event messaging includes the fleet ID.</p> </li> <li> <p>FLEET_STATE_DOWNLOADING -- Fleet status changed from <code>NEW</code> to <code>DOWNLOADING</code>. The compressed build has started downloading to a fleet instance for installation.</p> </li> <li> <p>FLEET_STATE_VALIDATING -- Fleet status changed from <code>DOWNLOADING</code> to <code>VALIDATING</code>. Amazon GameLift has successfully downloaded the build and is now validating the build files.</p> </li> <li> <p>FLEET_STATE_BUILDING -- Fleet status changed from <code>VALIDATING</code> to <code>BUILDING</code>. Amazon GameLift has successfully verified the build files and is now running the installation scripts.</p> </li> <li> <p>FLEET_STATE_ACTIVATING -- Fleet status changed from <code>BUILDING</code> to <code>ACTIVATING</code>. Amazon GameLift is trying to launch an instance and test the connectivity between the build and the Amazon GameLift Service via the Server SDK.</p> </li> <li> <p>FLEET_STATE_ACTIVE -- The fleet's status changed from <code>ACTIVATING</code> to <code>ACTIVE</code>. The fleet is now ready to host game sessions.</p> </li> <li> <p>FLEET_STATE_ERROR -- The Fleet's status changed to <code>ERROR</code>. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>Fleet creation events (ordered by fleet creation activity):</b> </p> <ul> <li> <p>FLEET_BINARY_DOWNLOAD_FAILED -- The build failed to download to the fleet instance.</p> </li> <li> <p>FLEET_CREATION_EXTRACTING_BUILD -- The game server build was successfully downloaded to an instance, and the build files are now being extracted from the uploaded build and saved to an instance. Failure at this stage prevents a fleet from moving to ACTIVE status. Logs for this stage display a list of the files that are extracted and saved on the instance. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_RUNNING_INSTALLER -- The game server build files were successfully extracted, and the GameLift is now running the build's install script (if one is included). Failure in this stage prevents a fleet from moving to ACTIVE status. Logs for this stage list the installation steps and whether or not the install completed successfully. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_VALIDATING_RUNTIME_CONFIG -- The build process was successful, and the GameLift is now verifying that the game server launch paths, which are specified in the fleet's runtime configuration, exist. If any listed launch path exists, Amazon GameLift tries to launch a game server process and waits for the process to report ready. Failures in this stage prevent a fleet from moving to <code>ACTIVE</code> status. Logs for this stage list the launch paths in the runtime configuration and indicate whether each is found. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND -- Validation of the runtime configuration failed because the executable specified in a launch path does not exist on the instance.</p> </li> <li> <p>FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE -- Validation of the runtime configuration failed because the executable specified in a launch path failed to run on the fleet instance.</p> </li> <li> <p>FLEET_VALIDATION_TIMED_OUT -- Validation of the fleet at the end of creation timed out. Try fleet creation again.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED -- The fleet failed to successfully complete one of the steps in the fleet activation process. This event code indicates that the game build was successfully downloaded to a fleet instance, built, and validated, but was not able to start a server process. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html#fleets-creating-debug-creation\">Debug Fleet Creation Issues</a>.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED_NO_INSTANCES -- Fleet creation was not able to obtain any instances based on the input fleet attributes. Try again at a different time or choose a different combination of fleet attributes such as fleet type, instance type, etc.</p> </li> <li> <p>FLEET_INITIALIZATION_FAILED -- A generic exception occurred during fleet creation. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>VPC peering events:</b> </p> <ul> <li> <p>FLEET_VPC_PEERING_SUCCEEDED -- A VPC peering connection has been established between the VPC for an Amazon GameLift fleet and a VPC in your Amazon Web Services account.</p> </li> <li> <p>FLEET_VPC_PEERING_FAILED -- A requested VPC peering connection has failed. Event details and status information provide additional detail. A common reason for peering failure is that the two VPCs have overlapping CIDR blocks of IPv4 addresses. To resolve this, change the CIDR block for the VPC in your Amazon Web Services account. For more information on VPC peering failures, see <a href=\"https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html\">https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html</a> </p> </li> <li> <p>FLEET_VPC_PEERING_DELETED -- A VPC peering connection has been successfully deleted.</p> </li> </ul> <p> <b>Spot instance events:</b> </p> <ul> <li> <p> INSTANCE_INTERRUPTED -- A spot instance was interrupted by EC2 with a two-minute notification.</p> </li> </ul> <p> <b>Server process events:</b> </p> <ul> <li> <p>SERVER_PROCESS_INVALID_PATH -- The game server executable or script could not be found based on the Fleet runtime configuration. Check that the launch path is correct based on the operating system of the Fleet.</p> </li> <li> <p>SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT -- The server process did not call InitSDK() within the time expected. Check your game session log to see why InitSDK() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_READY_TIMEOUT -- The server process did not call ProcessReady() within the time expected after calling InitSDK(). Check your game session log to see why ProcessReady() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_CRASHED -- The server process exited without calling ProcessEnding(). Check your game session log to see why ProcessEnding() was not called.</p> </li> <li> <p>SERVER_PROCESS_TERMINATED_UNHEALTHY -- The server process did not report a valid health check for too long and was therefore terminated by GameLift. Check your game session log to see if the thread became stuck processing a synchronous task for too long.</p> </li> <li> <p>SERVER_PROCESS_FORCE_TERMINATED -- The server process did not exit cleanly after OnProcessTerminate() was sent within the time expected. Check your game session log to see why termination took longer than expected.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_EXIT_TIMEOUT -- The server process did not exit cleanly within the time expected after calling ProcessEnding(). Check your game session log to see why termination took longer than expected.</p> </li> </ul> <p> <b>Game session events:</b> </p> <ul> <li> <p>GAME_SESSION_ACTIVATION_TIMEOUT -- GameSession failed to activate within the expected time. Check your game session log to see why ActivateGameSession() took longer to complete than expected.</p> </li> </ul> <p> <b>Other fleet events:</b> </p> <ul> <li> <p>FLEET_SCALING_EVENT -- A change was made to the fleet's capacity settings (desired instances, minimum/maximum scaling limits). Event messaging includes the new capacity settings.</p> </li> <li> <p>FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED -- A change was made to the fleet's game session protection policy setting. Event messaging includes both the old and new policy setting. </p> </li> <li> <p>FLEET_DELETED -- A request to delete a fleet was initiated.</p> </li> <li> <p> GENERIC_EVENT -- An unspecified event has occurred.</p> </li> </ul>",
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({ description: 'Additional information related to the event.' }),
      ]),
    ),
    EventTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp indicating when this event occurred. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    PreSignedLogUrl: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Location of stored logs with additional detail that is related to the event. This is useful for debugging issues. The URL is valid for 15 minutes. You can also access fleet creation logs through the Amazon GameLift console.',
        }),
      ]),
    ),
  },
  {
    ref: 'Event',
    description:
      'Log entry describing an event that involves Amazon GameLift resources (such as a fleet). In addition to tracking activity, event codes and messages can provide additional information for troubleshooting and debugging problems.',
  },
)

export type Event = Static<typeof EventSchema>

export const EventListSchema = Type.Array(EventSchema, { ref: 'EventList' })

export type EventList = Static<typeof EventListSchema>

export const DescribeFleetEventsOutputSchema = Type.Object(
  {
    Events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({
          description:
            'A collection of objects containing event log entries for the specified fleet.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetEventsOutput' },
)

export type DescribeFleetEventsOutput = Static<typeof DescribeFleetEventsOutputSchema>

export const DescribeFleetEventsInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetEventsInput' },
)

export type DescribeFleetEventsInput = Static<typeof DescribeFleetEventsInputSchema>

export const LocationUpdateStatusSchema = Type.Literal('PENDING_UPDATE', {
  ref: 'LocationUpdateStatus',
})

export type LocationUpdateStatus = Static<typeof LocationUpdateStatusSchema>

export const LocationAttributesSchema = Type.Object(
  {
    LocationState: Type.Optional(
      Type.Intersect([
        LocationStateSchema,
        Type.Any({ description: 'A fleet location and its current life-cycle state.' }),
      ]),
    ),
    StoppedActions: Type.Optional(
      Type.Intersect([
        FleetActionListSchema,
        Type.Any({
          description: 'A list of fleet actions that have been suspended in the fleet location.',
        }),
      ]),
    ),
    UpdateStatus: Type.Optional(
      Type.Intersect([
        LocationUpdateStatusSchema,
        Type.Any({
          description:
            'The status of fleet activity updates to the location. The status <code>PENDING_UPDATE</code> indicates that <code>StopFleetActions</code> or <code>StartFleetActions</code> has been requested but the update has not yet been completed for the location.',
        }),
      ]),
    ),
  },
  { ref: 'LocationAttributes', description: 'Details about a location in a multi-location fleet.' },
)

export type LocationAttributes = Static<typeof LocationAttributesSchema>

export const LocationAttributesListSchema = Type.Array(LocationAttributesSchema, {
  ref: 'LocationAttributesList',
})

export type LocationAttributesList = Static<typeof LocationAttributesListSchema>

export const DescribeFleetLocationAttributesOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet that location attributes were requested for.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    LocationAttributes: Type.Optional(
      Type.Intersect([
        LocationAttributesListSchema,
        Type.Any({
          description: " Location-specific information on the requested fleet's remote locations.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetLocationAttributesOutput' },
)

export type DescribeFleetLocationAttributesOutput = Static<
  typeof DescribeFleetLocationAttributesOutputSchema
>

export const DescribeFleetLocationAttributesInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Locations: Type.Optional(
      Type.Intersect([
        LocationListSchema,
        Type.Any({
          description:
            'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This limit is not currently enforced.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetLocationAttributesInput' },
)

export type DescribeFleetLocationAttributesInput = Static<
  typeof DescribeFleetLocationAttributesInputSchema
>

export const DescribeFleetLocationCapacityOutputSchema = Type.Object(
  {
    FleetCapacity: Type.Optional(
      Type.Intersect([
        FleetCapacitySchema,
        Type.Any({
          description:
            'Resource capacity information for the requested fleet location. Capacity objects are returned only for fleets and locations that currently exist.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetLocationCapacityOutput' },
)

export type DescribeFleetLocationCapacityOutput = Static<
  typeof DescribeFleetLocationCapacityOutputSchema
>

export const DescribeFleetLocationCapacityInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to request location capacity for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Location: Type.Intersect([
      LocationStringModelSchema,
      Type.Any({
        description:
          'The fleet location to retrieve capacity information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      }),
    ]),
  },
  { ref: 'DescribeFleetLocationCapacityInput' },
)

export type DescribeFleetLocationCapacityInput = Static<
  typeof DescribeFleetLocationCapacityInputSchema
>

export const FleetUtilizationSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description: 'A unique identifier for the fleet associated with the location.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    ActiveServerProcessCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of server processes in <code>ACTIVE</code> status that are currently running across all instances in the fleet location. ',
        }),
      ]),
    ),
    ActiveGameSessionCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of active game sessions that are currently being hosted across all instances in the fleet location.',
        }),
      ]),
    ),
    CurrentPlayerSessionCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of active player sessions that are currently being hosted across all instances in the fleet location.',
        }),
      ]),
    ),
    MaximumPlayerSessionCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum number of players allowed across all game sessions that are currently being hosted across all instances in the fleet location.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The fleet location for the fleet utilization information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'FleetUtilization',
    description:
      "<p>Current resource utilization statistics in a specified fleet or location. The location value might refer to a fleet's remote location or its home Region.</p> <p> <b>Related actions</b> </p>",
  },
)

export type FleetUtilization = Static<typeof FleetUtilizationSchema>

export const DescribeFleetLocationUtilizationOutputSchema = Type.Object(
  {
    FleetUtilization: Type.Optional(
      Type.Intersect([
        FleetUtilizationSchema,
        Type.Any({
          description:
            'Utilization information for the requested fleet location. Utilization objects are returned only for fleets and locations that currently exist.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetLocationUtilizationOutput' },
)

export type DescribeFleetLocationUtilizationOutput = Static<
  typeof DescribeFleetLocationUtilizationOutputSchema
>

export const DescribeFleetLocationUtilizationInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to request location utilization for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Location: Type.Intersect([
      LocationStringModelSchema,
      Type.Any({
        description:
          'The fleet location to retrieve utilization information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      }),
    ]),
  },
  { ref: 'DescribeFleetLocationUtilizationInput' },
)

export type DescribeFleetLocationUtilizationInput = Static<
  typeof DescribeFleetLocationUtilizationInputSchema
>

export const DescribeFleetPortSettingsOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet that was requested. ' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    InboundPermissions: Type.Optional(
      Type.Intersect([
        IpPermissionsListSchema,
        Type.Any({ description: 'The port settings for the requested fleet ID.' }),
      ]),
    ),
    UpdateStatus: Type.Optional(
      Type.Intersect([
        LocationUpdateStatusSchema,
        Type.Any({
          description:
            "The current status of updates to the fleet's port settings in the requested fleet location. A status of <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The requested fleet location, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetPortSettingsOutput' },
)

export type DescribeFleetPortSettingsOutput = Static<typeof DescribeFleetPortSettingsOutputSchema>

export const DescribeFleetPortSettingsInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to retrieve port settings for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'A remote location to check for status of port setting updates. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetPortSettingsInput' },
)

export type DescribeFleetPortSettingsInput = Static<typeof DescribeFleetPortSettingsInputSchema>

export const FleetUtilizationListSchema = Type.Array(FleetUtilizationSchema, {
  ref: 'FleetUtilizationList',
})

export type FleetUtilizationList = Static<typeof FleetUtilizationListSchema>

export const DescribeFleetUtilizationOutputSchema = Type.Object(
  {
    FleetUtilization: Type.Optional(
      Type.Intersect([
        FleetUtilizationListSchema,
        Type.Any({
          description:
            'A collection of objects containing utilization information for each requested fleet ID. Utilization objects are returned only for fleets that currently exist.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetUtilizationOutput' },
)

export type DescribeFleetUtilizationOutput = Static<typeof DescribeFleetUtilizationOutputSchema>

export const DescribeFleetUtilizationInputSchema = Type.Object(
  {
    FleetIds: Type.Optional(
      Type.Intersect([
        FleetIdOrArnListSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFleetUtilizationInput' },
)

export type DescribeFleetUtilizationInput = Static<typeof DescribeFleetUtilizationInputSchema>

export const DescribeGameServerOutputSchema = Type.Object(
  {
    GameServer: Type.Optional(
      Type.Intersect([
        GameServerSchema,
        Type.Any({ description: 'Object that describes the requested game server.' }),
      ]),
    ),
  },
  { ref: 'DescribeGameServerOutput' },
)

export type DescribeGameServerOutput = Static<typeof DescribeGameServerOutputSchema>

export const DescribeGameServerInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
    ]),
    GameServerId: Type.Intersect([
      GameServerIdSchema,
      Type.Any({
        description:
          'A custom string that uniquely identifies the game server information to be retrieved.',
      }),
    ]),
  },
  { ref: 'DescribeGameServerInput' },
)

export type DescribeGameServerInput = Static<typeof DescribeGameServerInputSchema>

export const DescribeGameServerGroupOutputSchema = Type.Object(
  {
    GameServerGroup: Type.Optional(
      Type.Intersect([
        GameServerGroupSchema,
        Type.Any({
          description:
            'An object with the property settings for the requested game server group resource. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameServerGroupOutput' },
)

export type DescribeGameServerGroupOutput = Static<typeof DescribeGameServerGroupOutputSchema>

export const DescribeGameServerGroupInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
    ]),
  },
  { ref: 'DescribeGameServerGroupInput' },
)

export type DescribeGameServerGroupInput = Static<typeof DescribeGameServerGroupInputSchema>

export const GameServerInstanceStatusSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('DRAINING'), Type.Literal('SPOT_TERMINATING')],
  { ref: 'GameServerInstanceStatus' },
)

export type GameServerInstanceStatus = Static<typeof GameServerInstanceStatusSchema>

export const GameServerInstanceSchema = Type.Object(
  {
    GameServerGroupName: Type.Optional(
      Type.Intersect([
        GameServerGroupNameSchema,
        Type.Any({
          description:
            'A developer-defined identifier for the game server group that includes the game server instance. The name is unique for each Region in each Amazon Web Services account.',
        }),
      ]),
    ),
    GameServerGroupArn: Type.Optional(
      Type.Intersect([
        GameServerGroupArnSchema,
        Type.Any({
          description:
            'A generated unique identifier for the game server group that includes the game server instance. ',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        GameServerInstanceIdSchema,
        Type.Any({
          description:
            'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
        }),
      ]),
    ),
    InstanceStatus: Type.Optional(
      Type.Intersect([
        GameServerInstanceStatusSchema,
        Type.Any({ description: 'Current status of the game server instance' }),
      ]),
    ),
  },
  {
    ref: 'GameServerInstance',
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p> Additional properties, including status, that describe an EC2 instance in a game server group. Instance configurations are set with game server group properties (see <code>DescribeGameServerGroup</code> and with the EC2 launch template that was used when creating the game server group. </p> <p>Retrieve game server instances for a game server group by calling <code>DescribeGameServerInstances</code>. </p>',
  },
)

export type GameServerInstance = Static<typeof GameServerInstanceSchema>

export const GameServerInstancesSchema = Type.Array(GameServerInstanceSchema, {
  ref: 'GameServerInstances',
})

export type GameServerInstances = Static<typeof GameServerInstancesSchema>

export const DescribeGameServerInstancesOutputSchema = Type.Object(
  {
    GameServerInstances: Type.Optional(
      Type.Intersect([
        GameServerInstancesSchema,
        Type.Any({ description: 'The collection of requested game server instances.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameServerInstancesOutput' },
)

export type DescribeGameServerInstancesOutput = Static<
  typeof DescribeGameServerInstancesOutputSchema
>

export const GameServerInstanceIdsSchema = Type.Array(GameServerInstanceIdSchema, {
  ref: 'GameServerInstanceIds',
  minItems: 1,
  maxItems: 20,
})

export type GameServerInstanceIds = Static<typeof GameServerInstanceIdsSchema>

export const DescribeGameServerInstancesInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
    ]),
    InstanceIds: Type.Optional(
      Type.Intersect([
        GameServerInstanceIdsSchema,
        Type.Any({
          description:
            'The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameServerInstancesInput' },
)

export type DescribeGameServerInstancesInput = Static<typeof DescribeGameServerInstancesInputSchema>

export const GameSessionDetailSchema = Type.Object(
  {
    GameSession: Type.Optional(
      Type.Intersect([
        GameSessionSchema,
        Type.Any({ description: 'Object that describes a game session.' }),
      ]),
    ),
    ProtectionPolicy: Type.Optional(
      Type.Intersect([
        ProtectionPolicySchema,
        Type.Any({
          description:
            '<p>Current status of protection for the game session.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GameSessionDetail',
    description: "A game session's properties plus the protection policy currently in force.",
  },
)

export type GameSessionDetail = Static<typeof GameSessionDetailSchema>

export const GameSessionDetailListSchema = Type.Array(GameSessionDetailSchema, {
  ref: 'GameSessionDetailList',
})

export type GameSessionDetailList = Static<typeof GameSessionDetailListSchema>

export const DescribeGameSessionDetailsOutputSchema = Type.Object(
  {
    GameSessionDetails: Type.Optional(
      Type.Intersect([
        GameSessionDetailListSchema,
        Type.Any({
          description: 'A collection of properties for each game session that matches the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameSessionDetailsOutput' },
)

export type DescribeGameSessionDetailsOutput = Static<typeof DescribeGameSessionDetailsOutputSchema>

export const DescribeGameSessionDetailsInputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can use either the fleet ID or ARN value.',
        }),
      ]),
    ),
    GameSessionId: Type.Optional(
      Type.Intersect([
        ArnStringModelSchema,
        Type.Any({ description: 'A unique identifier for the game session to retrieve. ' }),
      ]),
    ),
    AliasId: Type.Optional(
      Type.Intersect([
        AliasIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the alias associated with the fleet to retrieve all game sessions for. You can use either the alias ID or ARN value.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            "A fleet location to get game session details for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        }),
      ]),
    ),
    StatusFilter: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Game session status to filter results on. Possible game session statuses include <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code> and <code>TERMINATING</code> (the last two are transitory). ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameSessionDetailsInput' },
)

export type DescribeGameSessionDetailsInput = Static<typeof DescribeGameSessionDetailsInputSchema>

export const GameSessionPlacementStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('FULFILLED'),
    Type.Literal('CANCELLED'),
    Type.Literal('TIMED_OUT'),
    Type.Literal('FAILED'),
  ],
  { ref: 'GameSessionPlacementState' },
)

export type GameSessionPlacementState = Static<typeof GameSessionPlacementStateSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const PlayerLatencySchema = Type.Object(
  {
    PlayerId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description: 'A unique identifier for a player associated with the latency data.',
        }),
      ]),
    ),
    RegionIdentifier: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'Name of the Region that is associated with the latency value.' }),
      ]),
    ),
    LatencyInMilliseconds: Type.Optional(
      Type.Intersect([
        FloatSchema,
        Type.Any({
          description:
            'Amount of time that represents the time lag experienced by the player when connected to the specified Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'PlayerLatency',
    description:
      "Regional latency information for a player, used when requesting a new game session. This value indicates the amount of time lag that exists when the player is connected to a fleet in the specified Region. The relative difference between a player's latency values for multiple Regions are used to determine which fleets are best suited to place a new game session for the player. ",
  },
)

export type PlayerLatency = Static<typeof PlayerLatencySchema>

export const PlayerLatencyListSchema = Type.Array(PlayerLatencySchema, { ref: 'PlayerLatencyList' })

export type PlayerLatencyList = Static<typeof PlayerLatencyListSchema>

export const PlacedPlayerSessionSchema = Type.Object(
  {
    PlayerId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for a player that is associated with this player session.',
        }),
      ]),
    ),
    PlayerSessionId: Type.Optional(
      Type.Intersect([
        PlayerSessionIdSchema,
        Type.Any({ description: 'A unique identifier for a player session.' }),
      ]),
    ),
  },
  {
    ref: 'PlacedPlayerSession',
    description:
      'Information about a player session. This object contains only the player ID and player session ID. To retrieve full details on a player session, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribePlayerSessions.html">DescribePlayerSessions</a> with the player session ID.',
  },
)

export type PlacedPlayerSession = Static<typeof PlacedPlayerSessionSchema>

export const PlacedPlayerSessionListSchema = Type.Array(PlacedPlayerSessionSchema, {
  ref: 'PlacedPlayerSessionList',
})

export type PlacedPlayerSessionList = Static<typeof PlacedPlayerSessionListSchema>

export const GameSessionPlacementSchema = Type.Object(
  {
    PlacementId: Type.Optional(
      Type.Intersect([
        IdStringModelSchema,
        Type.Any({ description: 'A unique identifier for a game session placement.' }),
      ]),
    ),
    GameSessionQueueName: Type.Optional(
      Type.Intersect([
        GameSessionQueueNameSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        GameSessionPlacementStateSchema,
        Type.Any({
          description:
            '<p>Current status of the game session placement request.</p> <ul> <li> <p> <b>PENDING</b> -- The placement request is currently in the queue waiting to be processed.</p> </li> <li> <p> <b>FULFILLED</b> -- A new game session and player sessions (if requested) have been successfully created. Values for <i>GameSessionArn</i> and <i>GameSessionRegion</i> are available. </p> </li> <li> <p> <b>CANCELLED</b> -- The placement request was canceled.</p> </li> <li> <p> <b>TIMED_OUT</b> -- A new game session was not successfully created before the time limit expired. You can resubmit the placement request as needed.</p> </li> <li> <p> <b>FAILED</b> -- Amazon GameLift is not able to complete the process of placing the game session. Common reasons are the game session terminated before the placement process was completed, or an unexpected internal error.</p> </li> </ul>',
        }),
      ]),
    ),
    GameProperties: Type.Optional(
      Type.Intersect([
        GamePropertyListSchema,
        Type.Any({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
    MaximumPlayerSessionCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum number of players that can be connected simultaneously to the game session.',
        }),
      ]),
    ),
    GameSessionName: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
      ]),
    ),
    GameSessionId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for the game session. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
        }),
      ]),
    ),
    GameSessionArn: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Identifier for the game session created by this placement request. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). This identifier is unique across all Regions. You can use this value as a <code>GameSessionId</code> value as needed.',
        }),
      ]),
    ),
    GameSessionRegion: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Name of the Region where the game session created by this placement request is running. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
        }),
      ]),
    ),
    PlayerLatencies: Type.Optional(
      Type.Intersect([
        PlayerLatencyListSchema,
        Type.Any({
          description:
            'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp indicating when this request was placed in the queue. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp indicating when this request was completed, canceled, or timed out.',
        }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). ',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        DnsNameSchema,
        Type.Any({
          description:
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
        }),
      ]),
    ),
    PlacedPlayerSessions: Type.Optional(
      Type.Intersect([
        PlacedPlayerSessionListSchema,
        Type.Any({
          description:
            'A collection of information on player sessions created in response to the game session placement request. These player sessions are created only once a new game session is successfully placed (placement status is <code>FULFILLED</code>). This information includes the player ID (as provided in the placement request) and the corresponding player session ID.',
        }),
      ]),
    ),
    GameSessionData: Type.Optional(
      Type.Intersect([
        LargeGameSessionDataSchema,
        Type.Any({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
    MatchmakerData: Type.Optional(
      Type.Intersect([
        MatchmakerDataSchema,
        Type.Any({
          description:
            'Information on the matchmaking process for this game. Data is in JSON syntax, formatted as a string. It identifies the matchmaking configuration used to create the match, and contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GameSessionPlacement',
    description:
      'This object includes the full details of the original request plus the current status and start/end time stamps.',
  },
)

export type GameSessionPlacement = Static<typeof GameSessionPlacementSchema>

export const DescribeGameSessionPlacementOutputSchema = Type.Object(
  {
    GameSessionPlacement: Type.Optional(
      Type.Intersect([
        GameSessionPlacementSchema,
        Type.Any({ description: 'Object that describes the requested game session placement.' }),
      ]),
    ),
  },
  { ref: 'DescribeGameSessionPlacementOutput' },
)

export type DescribeGameSessionPlacementOutput = Static<
  typeof DescribeGameSessionPlacementOutputSchema
>

export const DescribeGameSessionPlacementInputSchema = Type.Object(
  {
    PlacementId: Type.Intersect([
      IdStringModelSchema,
      Type.Any({ description: 'A unique identifier for a game session placement to retrieve.' }),
    ]),
  },
  { ref: 'DescribeGameSessionPlacementInput' },
)

export type DescribeGameSessionPlacementInput = Static<
  typeof DescribeGameSessionPlacementInputSchema
>

export const GameSessionQueueListSchema = Type.Array(GameSessionQueueSchema, {
  ref: 'GameSessionQueueList',
})

export type GameSessionQueueList = Static<typeof GameSessionQueueListSchema>

export const DescribeGameSessionQueuesOutputSchema = Type.Object(
  {
    GameSessionQueues: Type.Optional(
      Type.Intersect([
        GameSessionQueueListSchema,
        Type.Any({
          description: 'A collection of objects that describe the requested game session queues.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameSessionQueuesOutput' },
)

export type DescribeGameSessionQueuesOutput = Static<typeof DescribeGameSessionQueuesOutputSchema>

export const GameSessionQueueNameOrArnListSchema = Type.Array(GameSessionQueueNameOrArnSchema, {
  ref: 'GameSessionQueueNameOrArnList',
})

export type GameSessionQueueNameOrArnList = Static<typeof GameSessionQueueNameOrArnListSchema>

export const DescribeGameSessionQueuesInputSchema = Type.Object(
  {
    Names: Type.Optional(
      Type.Intersect([
        GameSessionQueueNameOrArnListSchema,
        Type.Any({
          description:
            'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. You can request up to 50 results.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameSessionQueuesInput' },
)

export type DescribeGameSessionQueuesInput = Static<typeof DescribeGameSessionQueuesInputSchema>

export const GameSessionListSchema = Type.Array(GameSessionSchema, { ref: 'GameSessionList' })

export type GameSessionList = Static<typeof GameSessionListSchema>

export const DescribeGameSessionsOutputSchema = Type.Object(
  {
    GameSessions: Type.Optional(
      Type.Intersect([
        GameSessionListSchema,
        Type.Any({
          description: 'A collection of properties for each game session that matches the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameSessionsOutput' },
)

export type DescribeGameSessionsOutput = Static<typeof DescribeGameSessionsOutputSchema>

export const DescribeGameSessionsInputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet to retrieve game sessions for. You can use either the fleet ID or ARN value. ',
        }),
      ]),
    ),
    GameSessionId: Type.Optional(
      Type.Intersect([
        ArnStringModelSchema,
        Type.Any({ description: 'A unique identifier for the game session to retrieve. ' }),
      ]),
    ),
    AliasId: Type.Optional(
      Type.Intersect([
        AliasIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the alias associated with the fleet to retrieve game sessions for. You can use either the alias ID or ARN value.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            "A fleet location to get game sessions for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        }),
      ]),
    ),
    StatusFilter: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Game session status to filter results on. You can filter on the following states: <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code>, and <code>TERMINATING</code>. The last two are transitory and used for only very brief periods of time. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGameSessionsInput' },
)

export type DescribeGameSessionsInput = Static<typeof DescribeGameSessionsInputSchema>

export const InstanceIdSchema = Type.String({ ref: 'InstanceId', pattern: '[a-zA-Z0-9\\.-]+' })

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('ACTIVE'), Type.Literal('TERMINATING')],
  { ref: 'InstanceStatus' },
)

export type InstanceStatus = Static<typeof InstanceStatusSchema>

export const InstanceSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet that the instance is in.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'A unique identifier for the instance.' }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: 'IP address that is assigned to the instance.' }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        DnsNameSchema,
        Type.Any({
          description:
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
        }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'Operating system that is running on this instance. ' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'Amazon EC2 instance type that defines the computing resources of this instance. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InstanceStatusSchema,
        Type.Any({
          description:
            "<p>Current status of the instance. Possible statuses include the following:</p> <ul> <li> <p> <b>PENDING</b> -- The instance is in the process of being created and launching server processes as defined in the fleet's run-time configuration. </p> </li> <li> <p> <b>ACTIVE</b> -- The instance has been successfully created and at least one server process has successfully launched and reported back to Amazon GameLift that it is ready to host a game session. The instance is now considered ready to host game sessions. </p> </li> <li> <p> <b>TERMINATING</b> -- The instance is in the process of shutting down. This may happen to reduce capacity during a scaling down event or to recycle resources in the event of a problem.</p> </li> </ul>",
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The fleet location of the instance, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Instance',
    description:
      '<p>Represents an EC2 instance of virtual computing resources that hosts one or more game servers. In Amazon GameLift, a fleet can contain zero or more instances.</p> <p> <b>Related actions</b> </p>',
  },
)

export type Instance = Static<typeof InstanceSchema>

export const InstanceListSchema = Type.Array(InstanceSchema, { ref: 'InstanceList' })

export type InstanceList = Static<typeof InstanceListSchema>

export const DescribeInstancesOutputSchema = Type.Object(
  {
    Instances: Type.Optional(
      Type.Intersect([
        InstanceListSchema,
        Type.Any({
          description: 'A collection of objects containing properties for each instance returned.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstancesOutput' },
)

export type DescribeInstancesOutput = Static<typeof DescribeInstancesOutputSchema>

export const DescribeInstancesInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({
          description:
            'A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInstancesInput' },
)

export type DescribeInstancesInput = Static<typeof DescribeInstancesInputSchema>

export const MatchmakingConfigurationStatusSchema = Type.Union(
  [
    Type.Literal('CANCELLED'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('PLACING'),
    Type.Literal('QUEUED'),
    Type.Literal('REQUIRES_ACCEPTANCE'),
    Type.Literal('SEARCHING'),
    Type.Literal('TIMED_OUT'),
  ],
  { ref: 'MatchmakingConfigurationStatus' },
)

export type MatchmakingConfigurationStatus = Static<typeof MatchmakingConfigurationStatusSchema>

export const StringModelSchema = Type.String({ ref: 'StringModel' })

export type StringModel = Static<typeof StringModelSchema>

export const PlayerAttributeStringSchema = Type.String({
  ref: 'PlayerAttributeString',
  minLength: 1,
  maxLength: 100,
})

export type PlayerAttributeString = Static<typeof PlayerAttributeStringSchema>

export const DoubleObjectSchema = Type.Number({ ref: 'DoubleObject' })

export type DoubleObject = Static<typeof DoubleObjectSchema>

export const PlayerAttributeStringListSchema = Type.Array(PlayerAttributeStringSchema, {
  ref: 'PlayerAttributeStringList',
})

export type PlayerAttributeStringList = Static<typeof PlayerAttributeStringListSchema>

export const PlayerAttributeStringDoubleMapSchema = Type.Record(Type.String(), DoubleObjectSchema, {
  ref: 'PlayerAttributeStringDoubleMap',
})

export type PlayerAttributeStringDoubleMap = Static<typeof PlayerAttributeStringDoubleMapSchema>

export const AttributeValueSchema = Type.Object(
  {
    S: Type.Optional(
      Type.Intersect([
        PlayerAttributeStringSchema,
        Type.Any({
          description: 'For single string values. Maximum string length is 100 characters.',
        }),
      ]),
    ),
    N: Type.Optional(
      Type.Intersect([
        DoubleObjectSchema,
        Type.Any({ description: 'For number values, expressed as double.' }),
      ]),
    ),
    SL: Type.Optional(
      Type.Intersect([
        PlayerAttributeStringListSchema,
        Type.Any({
          description:
            'For a list of up to 100 strings. Maximum length for each string is 100 characters. Duplicate values are not recognized; all occurrences of the repeated value after the first of a repeated value are ignored.',
        }),
      ]),
    ),
    SDM: Type.Optional(
      Type.Intersect([
        PlayerAttributeStringDoubleMapSchema,
        Type.Any({
          description:
            'For a map of up to 10 data type:value pairs. Maximum length for each string value is 100 characters. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AttributeValue',
    description:
      'Values for use in player attribute key-value pairs. This object lets you specify an attribute value using any of the valid data types: string, number, string array, or data map. Each <code>AttributeValue</code> object can use only one of the available properties.',
  },
)

export type AttributeValue = Static<typeof AttributeValueSchema>

export const PlayerAttributeMapSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'PlayerAttributeMap',
})

export type PlayerAttributeMap = Static<typeof PlayerAttributeMapSchema>

export const LatencyMapSchema = Type.Record(Type.String(), PositiveIntegerSchema, {
  ref: 'LatencyMap',
})

export type LatencyMap = Static<typeof LatencyMapSchema>

export const PlayerSchema = Type.Object(
  {
    PlayerId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A unique identifier for a player' }),
      ]),
    ),
    PlayerAttributes: Type.Optional(
      Type.Intersect([
        PlayerAttributeMapSchema,
        Type.Any({
          description:
            '<p>A collection of key:value pairs containing player information for use in matchmaking. Player attribute keys must match the <i>playerAttributes</i> used in a matchmaking rule set. Example: <code>"PlayerAttributes": {"skill": {"N": "23"}, "gameMode": {"S": "deathmatch"}}</code>.</p> <p>You can provide up to 10 <code>PlayerAttributes</code>.</p>',
        }),
      ]),
    ),
    Team: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Name of the team that the player is assigned to in a match. Team names are defined in a matchmaking rule set.',
        }),
      ]),
    ),
    LatencyInMs: Type.Optional(
      Type.Intersect([
        LatencyMapSchema,
        Type.Any({
          description:
            '<p>A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to @aws; Regions. If this property is present, FlexMatch considers placing the match only in Regions for which latency is reported. </p> <p>If a matchmaker has a rule that evaluates player latency, players must report latency in order to be matched. If no latency is reported in this scenario, FlexMatch assumes that no Regions are available to the player and the ticket is not matchable. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Player',
    description:
      'Represents a player in matchmaking. When starting a matchmaking request, a player has a player ID, attributes, and may have latency data. Team information is added after a match has been successfully completed.',
  },
)

export type Player = Static<typeof PlayerSchema>

export const PlayerListSchema = Type.Array(PlayerSchema, { ref: 'PlayerList' })

export type PlayerList = Static<typeof PlayerListSchema>

export const MatchedPlayerSessionSchema = Type.Object(
  {
    PlayerId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A unique identifier for a player ' }),
      ]),
    ),
    PlayerSessionId: Type.Optional(
      Type.Intersect([
        PlayerSessionIdSchema,
        Type.Any({ description: 'A unique identifier for a player session' }),
      ]),
    ),
  },
  {
    ref: 'MatchedPlayerSession',
    description:
      "<p>Represents a new player session that is created as a result of a successful FlexMatch match. A successful match automatically creates new player sessions for every player ID in the original matchmaking request. </p> <p>When players connect to the match's game session, they must include both player ID and player session ID in order to claim their assigned player slot.</p>",
  },
)

export type MatchedPlayerSession = Static<typeof MatchedPlayerSessionSchema>

export const MatchedPlayerSessionListSchema = Type.Array(MatchedPlayerSessionSchema, {
  ref: 'MatchedPlayerSessionList',
})

export type MatchedPlayerSessionList = Static<typeof MatchedPlayerSessionListSchema>

export const GameSessionConnectionInfoSchema = Type.Object(
  {
    GameSessionArn: Type.Optional(
      Type.Intersect([
        ArnStringModelSchema,
        Type.Any({
          description: 'A unique identifier for the game session. Use the game session ID.',
        }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        DnsNameSchema,
        Type.Any({
          description:
            '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
        }),
      ]),
    ),
    MatchedPlayerSessions: Type.Optional(
      Type.Intersect([
        MatchedPlayerSessionListSchema,
        Type.Any({
          description:
            'A collection of player session IDs, one for each player ID that was included in the original matchmaking request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'GameSessionConnectionInfo',
    description:
      'Connection information for a new game session that is created in response to a start matchmaking request. Once a match is made, the FlexMatch engine creates a new game session for it. This information, including the game session endpoint and player sessions for each player in the original matchmaking request, is added to the matchmaking ticket.',
  },
)

export type GameSessionConnectionInfo = Static<typeof GameSessionConnectionInfoSchema>

export const MatchmakingTicketSchema = Type.Object(
  {
    TicketId: Type.Optional(
      Type.Intersect([
        MatchmakingIdStringModelSchema,
        Type.Any({ description: 'A unique identifier for a matchmaking ticket.' }),
      ]),
    ),
    ConfigurationName: Type.Optional(
      Type.Intersect([
        MatchmakingIdStringModelSchema,
        Type.Any({
          description:
            'Name of the matchmaking configuration that is used with this ticket. Matchmaking configurations determine how players are grouped into a match and how a new game session is created for the match.',
        }),
      ]),
    ),
    ConfigurationArn: Type.Optional(
      Type.Intersect([
        MatchmakingConfigurationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking configuration resource that is used with this ticket.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        MatchmakingConfigurationStatusSchema,
        Type.Any({
          description:
            '<p>Current status of the matchmaking request.</p> <ul> <li> <p> <b>QUEUED</b> -- The matchmaking request has been received and is currently waiting to be processed.</p> </li> <li> <p> <b>SEARCHING</b> -- The matchmaking request is currently being processed. </p> </li> <li> <p> <b>REQUIRES_ACCEPTANCE</b> -- A match has been proposed and the players must accept the match. This status is used only with requests that use a matchmaking configuration with a player acceptance requirement.</p> </li> <li> <p> <b>PLACING</b> -- The FlexMatch engine has matched players and is in the process of placing a new game session for the match.</p> </li> <li> <p> <b>COMPLETED</b> -- Players have been matched and a game session is ready to host the players. A ticket in this state contains the necessary connection information for players.</p> </li> <li> <p> <b>FAILED</b> -- The matchmaking request was not completed.</p> </li> <li> <p> <b>CANCELLED</b> -- The matchmaking request was canceled. This may be the result of a <code>StopMatchmaking</code> operation or a proposed match that one or more players failed to accept.</p> </li> <li> <p> <b>TIMED_OUT</b> -- The matchmaking request was not successful within the duration specified in the matchmaking configuration. </p> </li> </ul> <note> <p>Matchmaking requests that fail to successfully complete (statuses FAILED, CANCELLED, TIMED_OUT) can be resubmitted as new requests with new ticket IDs.</p> </note>',
        }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StringModelSchema,
        Type.Any({
          description:
            'Code to explain the current status. For example, a status reason may indicate when a ticket has returned to <code>SEARCHING</code> status after a proposed match fails to receive player acceptances.',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringModelSchema,
        Type.Any({ description: 'Additional information about the current status.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp indicating when this matchmaking request was received. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Time stamp indicating when the matchmaking request stopped being processed due to successful completion, timeout, or cancellation. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
        }),
      ]),
    ),
    Players: Type.Optional(
      Type.Intersect([
        PlayerListSchema,
        Type.Any({
          description:
            'A set of <code>Player</code> objects, each representing a player to find matches for. Players are identified by a unique player ID and may include latency data for use during matchmaking. If the ticket is in status <code>COMPLETED</code>, the <code>Player</code> objects include the team the players were assigned to in the resulting match.',
        }),
      ]),
    ),
    GameSessionConnectionInfo: Type.Optional(
      Type.Intersect([
        GameSessionConnectionInfoSchema,
        Type.Any({
          description:
            'Connection information for a new game session. Once a match is made, the FlexMatch engine creates a new game session for it. This information is added to the matchmaking ticket, which you can be retrieve by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeMatchmaking.html">DescribeMatchmaking</a> .',
        }),
      ]),
    ),
    EstimatedWaitTime: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'Average amount of time (in seconds) that players are currently waiting for a match. If there is not enough recent data, this property may be empty.',
        }),
      ]),
    ),
  },
  {
    ref: 'MatchmakingTicket',
    description:
      'Ticket generated to track the progress of a matchmaking request. Each ticket is uniquely identified by a ticket ID, supplied by the requester, when creating a matchmaking request.',
  },
)

export type MatchmakingTicket = Static<typeof MatchmakingTicketSchema>

export const MatchmakingTicketListSchema = Type.Array(MatchmakingTicketSchema, {
  ref: 'MatchmakingTicketList',
})

export type MatchmakingTicketList = Static<typeof MatchmakingTicketListSchema>

export const DescribeMatchmakingOutputSchema = Type.Object(
  {
    TicketList: Type.Optional(
      Type.Intersect([
        MatchmakingTicketListSchema,
        Type.Any({
          description: 'A collection of existing matchmaking ticket objects matching the request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMatchmakingOutput' },
)

export type DescribeMatchmakingOutput = Static<typeof DescribeMatchmakingOutputSchema>

export const MatchmakingIdListSchema = Type.Array(MatchmakingIdStringModelSchema, {
  ref: 'MatchmakingIdList',
})

export type MatchmakingIdList = Static<typeof MatchmakingIdListSchema>

export const DescribeMatchmakingInputSchema = Type.Object(
  {
    TicketIds: Type.Intersect([
      MatchmakingIdListSchema,
      Type.Any({
        description:
          'A unique identifier for a matchmaking ticket. You can include up to 10 ID values. ',
      }),
    ]),
  },
  { ref: 'DescribeMatchmakingInput' },
)

export type DescribeMatchmakingInput = Static<typeof DescribeMatchmakingInputSchema>

export const MatchmakingConfigurationListSchema = Type.Array(MatchmakingConfigurationSchema, {
  ref: 'MatchmakingConfigurationList',
})

export type MatchmakingConfigurationList = Static<typeof MatchmakingConfigurationListSchema>

export const DescribeMatchmakingConfigurationsOutputSchema = Type.Object(
  {
    Configurations: Type.Optional(
      Type.Intersect([
        MatchmakingConfigurationListSchema,
        Type.Any({ description: 'A collection of requested matchmaking configurations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMatchmakingConfigurationsOutput' },
)

export type DescribeMatchmakingConfigurationsOutput = Static<
  typeof DescribeMatchmakingConfigurationsOutputSchema
>

export const MatchmakingConfigurationNameListSchema = Type.Array(
  MatchmakingConfigurationNameSchema,
  { ref: 'MatchmakingConfigurationNameList' },
)

export type MatchmakingConfigurationNameList = Static<typeof MatchmakingConfigurationNameListSchema>

export const DescribeMatchmakingConfigurationsInputSchema = Type.Object(
  {
    Names: Type.Optional(
      Type.Intersect([
        MatchmakingConfigurationNameListSchema,
        Type.Any({
          description:
            'A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the configuration name or ARN value. To request all existing configurations, leave this parameter empty.',
        }),
      ]),
    ),
    RuleSetName: Type.Optional(
      Type.Intersect([
        MatchmakingRuleSetNameSchema,
        Type.Any({
          description:
            'A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN value. Use this parameter to retrieve all matchmaking configurations that use this rule set.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is limited to 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMatchmakingConfigurationsInput' },
)

export type DescribeMatchmakingConfigurationsInput = Static<
  typeof DescribeMatchmakingConfigurationsInputSchema
>

export const MatchmakingRuleSetListSchema = Type.Array(MatchmakingRuleSetSchema, {
  ref: 'MatchmakingRuleSetList',
})

export type MatchmakingRuleSetList = Static<typeof MatchmakingRuleSetListSchema>

export const DescribeMatchmakingRuleSetsOutputSchema = Type.Object(
  {
    RuleSets: Type.Intersect([
      MatchmakingRuleSetListSchema,
      Type.Any({ description: 'A collection of requested matchmaking rule set objects. ' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMatchmakingRuleSetsOutput' },
)

export type DescribeMatchmakingRuleSetsOutput = Static<
  typeof DescribeMatchmakingRuleSetsOutputSchema
>

export const MatchmakingRuleSetNameListSchema = Type.Array(MatchmakingRuleSetNameSchema, {
  ref: 'MatchmakingRuleSetNameList',
  minItems: 1,
  maxItems: 10,
})

export type MatchmakingRuleSetNameList = Static<typeof MatchmakingRuleSetNameListSchema>

export const RuleSetLimitSchema = Type.Integer({ ref: 'RuleSetLimit', minimum: 1, maximum: 10 })

export type RuleSetLimit = Static<typeof RuleSetLimitSchema>

export const DescribeMatchmakingRuleSetsInputSchema = Type.Object(
  {
    Names: Type.Optional(
      Type.Intersect([
        MatchmakingRuleSetNameListSchema,
        Type.Any({
          description:
            'A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        RuleSetLimitSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMatchmakingRuleSetsInput' },
)

export type DescribeMatchmakingRuleSetsInput = Static<typeof DescribeMatchmakingRuleSetsInputSchema>

export const DescribePlayerSessionsOutputSchema = Type.Object(
  {
    PlayerSessions: Type.Optional(
      Type.Intersect([
        PlayerSessionListSchema,
        Type.Any({
          description:
            'A collection of objects containing properties for each player session that matches the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePlayerSessionsOutput' },
)

export type DescribePlayerSessionsOutput = Static<typeof DescribePlayerSessionsOutputSchema>

export const DescribePlayerSessionsInputSchema = Type.Object(
  {
    GameSessionId: Type.Optional(
      Type.Intersect([
        ArnStringModelSchema,
        Type.Any({
          description: 'A unique identifier for the game session to retrieve player sessions for.',
        }),
      ]),
    ),
    PlayerId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description: 'A unique identifier for a player to retrieve player sessions for.',
        }),
      ]),
    ),
    PlayerSessionId: Type.Optional(
      Type.Intersect([
        PlayerSessionIdSchema,
        Type.Any({ description: 'A unique identifier for a player session to retrieve.' }),
      ]),
    ),
    PlayerSessionStatusFilter: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            '<p>Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect on the response.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. If a player session ID is specified, this parameter is ignored.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. If a player session ID is specified, this parameter is ignored.',
        }),
      ]),
    ),
  },
  { ref: 'DescribePlayerSessionsInput' },
)

export type DescribePlayerSessionsInput = Static<typeof DescribePlayerSessionsInputSchema>

export const DescribeRuntimeConfigurationOutputSchema = Type.Object(
  {
    RuntimeConfiguration: Type.Optional(
      Type.Intersect([
        RuntimeConfigurationSchema,
        Type.Any({
          description:
            'Instructions that describe how server processes should be launched and maintained on each instance in the fleet.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRuntimeConfigurationOutput' },
)

export type DescribeRuntimeConfigurationOutput = Static<
  typeof DescribeRuntimeConfigurationOutputSchema
>

export const DescribeRuntimeConfigurationInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to get the runtime configuration for. You can use either the fleet ID or ARN value.',
      }),
    ]),
  },
  { ref: 'DescribeRuntimeConfigurationInput' },
)

export type DescribeRuntimeConfigurationInput = Static<
  typeof DescribeRuntimeConfigurationInputSchema
>

export const ScalingStatusTypeSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATE_REQUESTED'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETE_REQUESTED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('ERROR'),
  ],
  { ref: 'ScalingStatusType' },
)

export type ScalingStatusType = Static<typeof ScalingStatusTypeSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ScalingAdjustmentTypeSchema = Type.Union(
  [
    Type.Literal('ChangeInCapacity'),
    Type.Literal('ExactCapacity'),
    Type.Literal('PercentChangeInCapacity'),
  ],
  { ref: 'ScalingAdjustmentType' },
)

export type ScalingAdjustmentType = Static<typeof ScalingAdjustmentTypeSchema>

export const ComparisonOperatorTypeSchema = Type.Union(
  [
    Type.Literal('GreaterThanOrEqualToThreshold'),
    Type.Literal('GreaterThanThreshold'),
    Type.Literal('LessThanThreshold'),
    Type.Literal('LessThanOrEqualToThreshold'),
  ],
  { ref: 'ComparisonOperatorType' },
)

export type ComparisonOperatorType = Static<typeof ComparisonOperatorTypeSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const MetricNameSchema = Type.Union(
  [
    Type.Literal('ActivatingGameSessions'),
    Type.Literal('ActiveGameSessions'),
    Type.Literal('ActiveInstances'),
    Type.Literal('AvailableGameSessions'),
    Type.Literal('AvailablePlayerSessions'),
    Type.Literal('CurrentPlayerSessions'),
    Type.Literal('IdleInstances'),
    Type.Literal('PercentAvailableGameSessions'),
    Type.Literal('PercentIdleInstances'),
    Type.Literal('QueueDepth'),
    Type.Literal('WaitTime'),
    Type.Literal('ConcurrentActivatableGameSessions'),
  ],
  { ref: 'MetricName' },
)

export type MetricName = Static<typeof MetricNameSchema>

export const PolicyTypeSchema = Type.Union(
  [Type.Literal('RuleBased'), Type.Literal('TargetBased')],
  { ref: 'PolicyType' },
)

export type PolicyType = Static<typeof PolicyTypeSchema>

export const TargetConfigurationSchema = Type.Object(
  {
    TargetValue: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          "Desired value to use with a target-based scaling policy. The value must be relevant for whatever metric the scaling policy is using. For example, in a policy using the metric PercentAvailableGameSessions, the target value should be the preferred size of the fleet's buffer (the percent of capacity that should be idle and ready for new game sessions).",
      }),
    ]),
  },
  {
    ref: 'TargetConfiguration',
    description:
      'Settings for a target-based scaling policy. A target-based policy tracks a particular fleet metric specifies a target value for the metric. As player usage changes, the policy triggers Amazon GameLift to adjust capacity so that the metric returns to the target value. The target configuration specifies settings as needed for the target based policy, including the target value. ',
  },
)

export type TargetConfiguration = Static<typeof TargetConfigurationSchema>

export const ScalingPolicySchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet that is associated with this scaling policy.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ScalingStatusTypeSchema,
        Type.Any({
          description:
            '<p>Current status of the scaling policy. The scaling policy can be in force only when in an <code>ACTIVE</code> status. Scaling policies can be suspended for individual fleets. If the policy is suspended for a fleet, the policy status does not change.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy can be used for auto-scaling a fleet.</p> </li> <li> <p> <b>UPDATE_REQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETE_REQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
        }),
      ]),
    ),
    ScalingAdjustment: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Amount of adjustment to make, based on the scaling adjustment type.',
        }),
      ]),
    ),
    ScalingAdjustmentType: Type.Optional(
      Type.Intersect([
        ScalingAdjustmentTypeSchema,
        Type.Any({
          description:
            "<p>The type of adjustment to make to a fleet's instance count.</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down.</p> </li> </ul>",
        }),
      ]),
    ),
    ComparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorTypeSchema,
        Type.Any({
          description:
            'Comparison operator to use when measuring a metric against the threshold value.',
        }),
      ]),
    ),
    Threshold: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'Metric value used to trigger a scaling event.' }),
      ]),
    ),
    EvaluationPeriods: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
        }),
      ]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({
          description:
            '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
        }),
      ]),
    ),
    PolicyType: Type.Optional(
      Type.Intersect([
        PolicyTypeSchema,
        Type.Any({
          description:
            "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
        }),
      ]),
    ),
    TargetConfiguration: Type.Optional(
      Type.Intersect([
        TargetConfigurationSchema,
        Type.Any({
          description: 'An object that contains settings for a target-based scaling policy.',
        }),
      ]),
    ),
    UpdateStatus: Type.Optional(
      Type.Intersect([
        LocationUpdateStatusSchema,
        Type.Any({
          description:
            "The current status of the fleet's scaling policies in a requested fleet location. The status <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({ description: ' The fleet location. ' }),
      ]),
    ),
  },
  {
    ref: 'ScalingPolicy',
    description:
      'Rule that controls how a fleet is scaled. Scaling policies are uniquely identified by the combination of name and fleet ID.',
  },
)

export type ScalingPolicy = Static<typeof ScalingPolicySchema>

export const ScalingPolicyListSchema = Type.Array(ScalingPolicySchema, { ref: 'ScalingPolicyList' })

export type ScalingPolicyList = Static<typeof ScalingPolicyListSchema>

export const DescribeScalingPoliciesOutputSchema = Type.Object(
  {
    ScalingPolicies: Type.Optional(
      Type.Intersect([
        ScalingPolicyListSchema,
        Type.Any({
          description:
            'A collection of objects containing the scaling policies matching the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeScalingPoliciesOutput' },
)

export type DescribeScalingPoliciesOutput = Static<typeof DescribeScalingPoliciesOutputSchema>

export const DescribeScalingPoliciesInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet for which to retrieve scaling policies. You can use either the fleet ID or ARN value.',
      }),
    ]),
    StatusFilter: Type.Optional(
      Type.Intersect([
        ScalingStatusTypeSchema,
        Type.Any({
          description:
            '<p>Scaling policy status to filter results on. A scaling policy is only in force when in an <code>ACTIVE</code> status.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy is currently in force.</p> </li> <li> <p> <b>UPDATEREQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETEREQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            " The fleet location. If you don't specify this value, the response contains the scaling policies of every location in the fleet. ",
        }),
      ]),
    ),
  },
  { ref: 'DescribeScalingPoliciesInput' },
)

export type DescribeScalingPoliciesInput = Static<typeof DescribeScalingPoliciesInputSchema>

export const DescribeScriptOutputSchema = Type.Object(
  {
    Script: Type.Optional(
      Type.Intersect([
        ScriptSchema,
        Type.Any({ description: 'A set of properties describing the requested script.' }),
      ]),
    ),
  },
  { ref: 'DescribeScriptOutput' },
)

export type DescribeScriptOutput = Static<typeof DescribeScriptOutputSchema>

export const DescribeScriptInputSchema = Type.Object(
  {
    ScriptId: Type.Intersect([
      ScriptIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the Realtime script to retrieve properties for. You can use either the script ID or ARN value.',
      }),
    ]),
  },
  { ref: 'DescribeScriptInput' },
)

export type DescribeScriptInput = Static<typeof DescribeScriptInputSchema>

export const VpcPeeringAuthorizationListSchema = Type.Array(VpcPeeringAuthorizationSchema, {
  ref: 'VpcPeeringAuthorizationList',
})

export type VpcPeeringAuthorizationList = Static<typeof VpcPeeringAuthorizationListSchema>

export const DescribeVpcPeeringAuthorizationsOutputSchema = Type.Object(
  {
    VpcPeeringAuthorizations: Type.Optional(
      Type.Intersect([
        VpcPeeringAuthorizationListSchema,
        Type.Any({
          description:
            'A collection of objects that describe all valid VPC peering operations for the current Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeVpcPeeringAuthorizationsOutput' },
)

export type DescribeVpcPeeringAuthorizationsOutput = Static<
  typeof DescribeVpcPeeringAuthorizationsOutputSchema
>

export const DescribeVpcPeeringAuthorizationsInputSchema = Type.Object(
  {},
  { ref: 'DescribeVpcPeeringAuthorizationsInput' },
)

export type DescribeVpcPeeringAuthorizationsInput = Static<
  typeof DescribeVpcPeeringAuthorizationsInputSchema
>

export const VpcPeeringConnectionStatusSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'Code indicating the status of a VPC peering connection.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'Additional messaging associated with the connection status. ' }),
      ]),
    ),
  },
  {
    ref: 'VpcPeeringConnectionStatus',
    description:
      'Represents status information for a VPC peering connection. Status codes and messages are provided from EC2 (see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_VpcPeeringConnectionStateReason.html">VpcPeeringConnectionStateReason</a>). Connection status information is also communicated as a fleet event.',
  },
)

export type VpcPeeringConnectionStatus = Static<typeof VpcPeeringConnectionStatusSchema>

export const VpcPeeringConnectionSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet. This ID determines the ID of the Amazon GameLift VPC for your fleet.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource for this connection. ',
        }),
      ]),
    ),
    IpV4CidrBlock: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'CIDR block of IPv4 addresses assigned to the VPC peering connection for the GameLift VPC. The peered VPC also has an IPv4 CIDR block associated with it; these blocks cannot overlap or the peering connection cannot be created. ',
        }),
      ]),
    ),
    VpcPeeringConnectionId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier that is automatically assigned to the connection record. This ID is referenced in VPC peering connection events, and is used when deleting a connection.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        VpcPeeringConnectionStatusSchema,
        Type.Any({
          description:
            'The status information about the connection. Status indicates if a connection is pending, successful, or failed.',
        }),
      ]),
    ),
    PeerVpcId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
        }),
      ]),
    ),
    GameLiftVpcId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A unique identifier for the VPC that contains the Amazon GameLift fleet for this connection. This VPC is managed by Amazon GameLift and does not appear in your Amazon Web Services account. ',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcPeeringConnection',
    description:
      '<p>Represents a peering connection between a VPC on one of your Amazon Web Services accounts and the VPC for your Amazon GameLift fleets. This record may be for an active peering connection or a pending connection that has not yet been established.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  },
)

export type VpcPeeringConnection = Static<typeof VpcPeeringConnectionSchema>

export const VpcPeeringConnectionListSchema = Type.Array(VpcPeeringConnectionSchema, {
  ref: 'VpcPeeringConnectionList',
})

export type VpcPeeringConnectionList = Static<typeof VpcPeeringConnectionListSchema>

export const DescribeVpcPeeringConnectionsOutputSchema = Type.Object(
  {
    VpcPeeringConnections: Type.Optional(
      Type.Intersect([
        VpcPeeringConnectionListSchema,
        Type.Any({
          description: 'A collection of VPC peering connection records that match the request.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeVpcPeeringConnectionsOutput' },
)

export type DescribeVpcPeeringConnectionsOutput = Static<
  typeof DescribeVpcPeeringConnectionsOutputSchema
>

export const DescribeVpcPeeringConnectionsInputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet. You can use either the fleet ID or ARN value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeVpcPeeringConnectionsInput' },
)

export type DescribeVpcPeeringConnectionsInput = Static<
  typeof DescribeVpcPeeringConnectionsInputSchema
>

export const GetComputeAccessOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({ description: 'The fleet ID of compute resource.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    ComputeName: Type.Optional(
      Type.Intersect([
        ComputeNameOrArnSchema,
        Type.Any({
          description: 'The name of the compute resource you requested credentials for.',
        }),
      ]),
    ),
    ComputeArn: Type.Optional(
      Type.Intersect([
        ComputeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    Credentials: Type.Optional(
      Type.Intersect([
        AwsCredentialsSchema,
        Type.Any({ description: 'The access credentials for the compute resource.' }),
      ]),
    ),
  },
  { ref: 'GetComputeAccessOutput' },
)

export type GetComputeAccessOutput = Static<typeof GetComputeAccessOutputSchema>

export const GetComputeAccessInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet that the compute resource is registered to.',
      }),
    ]),
    ComputeName: Type.Intersect([
      ComputeNameOrArnSchema,
      Type.Any({
        description: 'The name of the compute resource you are requesting credentials for.',
      }),
    ]),
  },
  { ref: 'GetComputeAccessInput' },
)

export type GetComputeAccessInput = Static<typeof GetComputeAccessInputSchema>

export const ComputeAuthTokenSchema = Type.String({
  ref: 'ComputeAuthToken',
  pattern: '^[a-zA-Z0-9\\-]+',
  minLength: 1,
  maxLength: 64,
})

export type ComputeAuthToken = Static<typeof ComputeAuthTokenSchema>

export const GetComputeAuthTokenOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description: 'A unique identifier for the fleet that the compute is registered to.',
        }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
    ComputeName: Type.Optional(
      Type.Intersect([
        ComputeNameOrArnSchema,
        Type.Any({
          description:
            'The name of the compute resource you are requesting the authentication token for.',
        }),
      ]),
    ),
    ComputeArn: Type.Optional(
      Type.Intersect([
        ComputeArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code> ',
        }),
      ]),
    ),
    AuthToken: Type.Optional(
      Type.Intersect([
        ComputeAuthTokenSchema,
        Type.Any({
          description:
            'The authentication token that your game server uses to authenticate with Amazon GameLift.',
        }),
      ]),
    ),
    ExpirationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The amount of time until the authentication token is no longer valid. To continue using the compute resource for game server hosting, renew the authentication token by using this operation again.',
        }),
      ]),
    ),
  },
  { ref: 'GetComputeAuthTokenOutput' },
)

export type GetComputeAuthTokenOutput = Static<typeof GetComputeAuthTokenOutputSchema>

export const GetComputeAuthTokenInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description: 'A unique identifier for the fleet that the compute is registered to.',
      }),
    ]),
    ComputeName: Type.Intersect([
      ComputeNameOrArnSchema,
      Type.Any({
        description:
          'The name of the compute resource you are requesting the authentication token for.',
      }),
    ]),
  },
  { ref: 'GetComputeAuthTokenInput' },
)

export type GetComputeAuthTokenInput = Static<typeof GetComputeAuthTokenInputSchema>

export const GetGameSessionLogUrlOutputSchema = Type.Object(
  {
    PreSignedUrl: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Location of the requested game session logs, available for download. This URL is valid for 15 minutes, after which S3 will reject any download request using this URL. You can request a new URL any time within the 14-day period that the logs are retained.',
        }),
      ]),
    ),
  },
  { ref: 'GetGameSessionLogUrlOutput' },
)

export type GetGameSessionLogUrlOutput = Static<typeof GetGameSessionLogUrlOutputSchema>

export const GetGameSessionLogUrlInputSchema = Type.Object(
  {
    GameSessionId: Type.Intersect([
      ArnStringModelSchema,
      Type.Any({ description: 'A unique identifier for the game session to get logs for. ' }),
    ]),
  },
  { ref: 'GetGameSessionLogUrlInput' },
)

export type GetGameSessionLogUrlInput = Static<typeof GetGameSessionLogUrlInputSchema>

export const InstanceCredentialsSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([NonEmptyStringSchema, Type.Any({ description: 'User login string.' })]),
    ),
    Secret: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'Secret string. For Windows instances, the secret is a password for use with Windows Remote Desktop. For Linux instances, it is a private key (which must be saved as a <code>.pem</code> file) for use with SSH.',
        }),
      ]),
    ),
  },
  {
    ref: 'InstanceCredentials',
    description: 'Set of credentials required to remotely access a fleet instance.',
  },
)

export type InstanceCredentials = Static<typeof InstanceCredentialsSchema>

export const InstanceAccessSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({
          description: 'A unique identifier for the fleet containing the instance being accessed.',
        }),
      ]),
    ),
    InstanceId: Type.Optional(
      Type.Intersect([
        InstanceIdSchema,
        Type.Any({ description: 'A unique identifier for the instance being accessed.' }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({ description: 'IP address that is assigned to the instance.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemSchema,
        Type.Any({ description: 'Operating system that is running on the instance.' }),
      ]),
    ),
    Credentials: Type.Optional(
      Type.Intersect([
        InstanceCredentialsSchema,
        Type.Any({ description: 'Credentials required to access the instance.' }),
      ]),
    ),
  },
  {
    ref: 'InstanceAccess',
    description: 'Information required to remotely connect to a fleet instance. ',
  },
)

export type InstanceAccess = Static<typeof InstanceAccessSchema>

export const GetInstanceAccessOutputSchema = Type.Object(
  {
    InstanceAccess: Type.Optional(
      Type.Intersect([
        InstanceAccessSchema,
        Type.Any({
          description:
            'The connection information for a fleet instance, including IP address and access credentials.',
        }),
      ]),
    ),
  },
  { ref: 'GetInstanceAccessOutput' },
)

export type GetInstanceAccessOutput = Static<typeof GetInstanceAccessOutputSchema>

export const GetInstanceAccessInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet that contains the instance you want access to. You can use either the fleet ID or ARN value. The fleet can be in any of the following statuses: <code>ACTIVATING</code>, <code>ACTIVE</code>, or <code>ERROR</code>. Fleets with an <code>ERROR</code> status may be accessible for a short time before they are deleted.',
      }),
    ]),
    InstanceId: Type.Intersect([
      InstanceIdSchema,
      Type.Any({
        description:
          'A unique identifier for the instance you want to get access to. You can access an instance in any status.',
      }),
    ]),
  },
  { ref: 'GetInstanceAccessInput' },
)

export type GetInstanceAccessInput = Static<typeof GetInstanceAccessInputSchema>

export const AliasListSchema = Type.Array(AliasSchema, { ref: 'AliasList' })

export type AliasList = Static<typeof AliasListSchema>

export const ListAliasesOutputSchema = Type.Object(
  {
    Aliases: Type.Optional(
      Type.Intersect([
        AliasListSchema,
        Type.Any({
          description: 'A collection of alias resources that match the request parameters.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListAliasesOutput' },
)

export type ListAliasesOutput = Static<typeof ListAliasesOutputSchema>

export const ListAliasesInputSchema = Type.Object(
  {
    RoutingStrategyType: Type.Optional(
      Type.Intersect([
        RoutingStrategyTypeSchema,
        Type.Any({
          description:
            '<p>The routing type to filter results on. Use this parameter to retrieve only aliases with a certain routing type. To retrieve all aliases, leave this parameter empty.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> -- The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> -- The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RoutingStrategy.html">RoutingStrategy</a> message embedded.</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'ListAliasesInput' },
)

export type ListAliasesInput = Static<typeof ListAliasesInputSchema>

export const BuildListSchema = Type.Array(BuildSchema, { ref: 'BuildList' })

export type BuildList = Static<typeof BuildListSchema>

export const ListBuildsOutputSchema = Type.Object(
  {
    Builds: Type.Optional(
      Type.Intersect([
        BuildListSchema,
        Type.Any({ description: 'A collection of build resources that match the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListBuildsOutput' },
)

export type ListBuildsOutput = Static<typeof ListBuildsOutputSchema>

export const ListBuildsInputSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        BuildStatusSchema,
        Type.Any({
          description:
            '<p>Build status to filter results by. To retrieve all builds, leave this parameter empty.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
        }),
      ]),
    ),
  },
  { ref: 'ListBuildsInput' },
)

export type ListBuildsInput = Static<typeof ListBuildsInputSchema>

export const ComputeListSchema = Type.Array(ComputeSchema, { ref: 'ComputeList' })

export type ComputeList = Static<typeof ComputeListSchema>

export const ListComputeOutputSchema = Type.Object(
  {
    ComputeList: Type.Optional(
      Type.Intersect([
        ComputeListSchema,
        Type.Any({
          description: 'A list of compute resources registered to the fleet you specified.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListComputeOutput' },
)

export type ListComputeOutput = Static<typeof ListComputeOutputSchema>

export const ListComputeInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description: 'A unique identifier for the fleet the compute resources are registered to.',
      }),
    ]),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The name of the custom location that the compute resources are assigned to.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'ListComputeInput' },
)

export type ListComputeInput = Static<typeof ListComputeInputSchema>

export const FleetIdListSchema = Type.Array(FleetIdSchema, { ref: 'FleetIdList', minItems: 1 })

export type FleetIdList = Static<typeof FleetIdListSchema>

export const ListFleetsOutputSchema = Type.Object(
  {
    FleetIds: Type.Optional(
      Type.Intersect([
        FleetIdListSchema,
        Type.Any({ description: 'A set of fleet IDs that match the list request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListFleetsOutput' },
)

export type ListFleetsOutput = Static<typeof ListFleetsOutputSchema>

export const ListFleetsInputSchema = Type.Object(
  {
    BuildId: Type.Optional(
      Type.Intersect([
        BuildIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the build to request fleets for. Use this parameter to return only fleets using a specified build. Use either the build ID or ARN value.',
        }),
      ]),
    ),
    ScriptId: Type.Optional(
      Type.Intersect([
        ScriptIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the Realtime script to request fleets for. Use this parameter to return only fleets using a specified script. Use either the script ID or ARN value.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'ListFleetsInput' },
)

export type ListFleetsInput = Static<typeof ListFleetsInputSchema>

export const GameServerGroupsSchema = Type.Array(GameServerGroupSchema, { ref: 'GameServerGroups' })

export type GameServerGroups = Static<typeof GameServerGroupsSchema>

export const ListGameServerGroupsOutputSchema = Type.Object(
  {
    GameServerGroups: Type.Optional(
      Type.Intersect([
        GameServerGroupsSchema,
        Type.Any({ description: "The game server groups' game server groups." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListGameServerGroupsOutput' },
)

export type ListGameServerGroupsOutput = Static<typeof ListGameServerGroupsOutputSchema>

export const ListGameServerGroupsInputSchema = Type.Object(
  {
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: "The game server groups' limit." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListGameServerGroupsInput' },
)

export type ListGameServerGroupsInput = Static<typeof ListGameServerGroupsInputSchema>

export const GameServersSchema = Type.Array(GameServerSchema, { ref: 'GameServers' })

export type GameServers = Static<typeof GameServersSchema>

export const ListGameServersOutputSchema = Type.Object(
  {
    GameServers: Type.Optional(
      Type.Intersect([
        GameServersSchema,
        Type.Any({ description: 'A collection of game server objects that match the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListGameServersOutput' },
)

export type ListGameServersOutput = Static<typeof ListGameServersOutputSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASCENDING'), Type.Literal('DESCENDING')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const ListGameServersInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'An identifier for the game server group to retrieve a list of game servers from. Use either the name or ARN value.',
      }),
    ]),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description:
            'Indicates how to sort the returned data based on game server registration timestamp. Use <code>ASCENDING</code> to retrieve oldest game servers first, or use <code>DESCENDING</code> to retrieve newest game servers first. If this parameter is left empty, game servers are returned in no particular order.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'ListGameServersInput' },
)

export type ListGameServersInput = Static<typeof ListGameServersInputSchema>

export const LocationModelListSchema = Type.Array(LocationModelSchema, { ref: 'LocationModelList' })

export type LocationModelList = Static<typeof LocationModelListSchema>

export const ListLocationsOutputSchema = Type.Object(
  {
    Locations: Type.Optional(
      Type.Intersect([
        LocationModelListSchema,
        Type.Any({ description: 'A collection of locations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListLocationsOutput' },
)

export type ListLocationsOutput = Static<typeof ListLocationsOutputSchema>

export const LocationFilterSchema = Type.Union([Type.Literal('AWS'), Type.Literal('CUSTOM')], {
  ref: 'LocationFilter',
})

export type LocationFilter = Static<typeof LocationFilterSchema>

export const LocationFilterListSchema = Type.Array(LocationFilterSchema, {
  ref: 'LocationFilterList',
  minItems: 1,
  maxItems: 2,
})

export type LocationFilterList = Static<typeof LocationFilterListSchema>

export const ListLocationsLimitSchema = Type.Integer({
  ref: 'ListLocationsLimit',
  minimum: 1,
  maximum: 200,
})

export type ListLocationsLimit = Static<typeof ListLocationsLimitSchema>

export const ListLocationsInputSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        LocationFilterListSchema,
        Type.Any({
          description: 'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        ListLocationsLimitSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'ListLocationsInput' },
)

export type ListLocationsInput = Static<typeof ListLocationsInputSchema>

export const ScriptListSchema = Type.Array(ScriptSchema, { ref: 'ScriptList' })

export type ScriptList = Static<typeof ScriptListSchema>

export const ListScriptsOutputSchema = Type.Object(
  {
    Scripts: Type.Optional(
      Type.Intersect([
        ScriptListSchema,
        Type.Any({ description: 'A set of properties describing the requested script.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'ListScriptsOutput' },
)

export type ListScriptsOutput = Static<typeof ListScriptsOutputSchema>

export const ListScriptsInputSchema = Type.Object(
  {
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonEmptyStringSchema,
        Type.Any({
          description:
            "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
        }),
      ]),
    ),
  },
  { ref: 'ListScriptsInput' },
)

export type ListScriptsInput = Static<typeof ListScriptsInputSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The collection of tags assigned to the resource. ' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to retrieve tags for. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutScalingPolicyOutputSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
        }),
      ]),
    ),
  },
  { ref: 'PutScalingPolicyOutput' },
)

export type PutScalingPolicyOutput = Static<typeof PutScalingPolicyOutputSchema>

export const PutScalingPolicyInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      NonZeroAndMaxStringSchema,
      Type.Any({
        description:
          "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique. A fleet can have only one scaling policy with the same name.",
      }),
    ]),
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to apply this policy to. You can use either the fleet ID or ARN value. The fleet cannot be in any of the following statuses: ERROR or DELETING.',
      }),
    ]),
    ScalingAdjustment: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'Amount of adjustment to make, based on the scaling adjustment type.',
        }),
      ]),
    ),
    ScalingAdjustmentType: Type.Optional(
      Type.Intersect([
        ScalingAdjustmentTypeSchema,
        Type.Any({
          description:
            '<p>The type of adjustment to make to a fleet\'s instance count:</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down; for example, a value of "-10" scales the fleet down by 10%.</p> </li> </ul>',
        }),
      ]),
    ),
    Threshold: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'Metric value used to trigger a scaling event.' }),
      ]),
    ),
    ComparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorTypeSchema,
        Type.Any({
          description:
            'Comparison operator to use when measuring the metric against the threshold value.',
        }),
      ]),
    ),
    EvaluationPeriods: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
        }),
      ]),
    ),
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({
        description:
          '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
      }),
    ]),
    PolicyType: Type.Optional(
      Type.Intersect([
        PolicyTypeSchema,
        Type.Any({
          description:
            "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
        }),
      ]),
    ),
    TargetConfiguration: Type.Optional(
      Type.Intersect([
        TargetConfigurationSchema,
        Type.Any({
          description: 'An object that contains settings for a target-based scaling policy.',
        }),
      ]),
    ),
  },
  { ref: 'PutScalingPolicyInput' },
)

export type PutScalingPolicyInput = Static<typeof PutScalingPolicyInputSchema>

export const RegisterComputeOutputSchema = Type.Object(
  {
    Compute: Type.Optional(
      Type.Intersect([
        ComputeSchema,
        Type.Any({
          description: 'The details of the compute resource you registered to the specified fleet.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterComputeOutput' },
)

export type RegisterComputeOutput = Static<typeof RegisterComputeOutputSchema>

export const DnsNameInputSchema = Type.String({
  ref: 'DnsNameInput',
  pattern: '^[0-9a-zA-Z_\\-\\.]+',
  minLength: 1,
  maxLength: 256,
})

export type DnsNameInput = Static<typeof DnsNameInputSchema>

export const RegisterComputeInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to register the compute to. You can use either the fleet ID or ARN value.',
      }),
    ]),
    ComputeName: Type.Intersect([
      ComputeNameSchema,
      Type.Any({
        description:
          'A descriptive label that is associated with the compute resource registered to your fleet.',
      }),
    ]),
    CertificatePath: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'The path to the TLS certificate on your compute resource. The path and certificate are not validated by Amazon GameLift.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        DnsNameInputSchema,
        Type.Any({
          description:
            'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        }),
      ]),
    ),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The name of the custom location you added to the fleet you are registering this compute resource to.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterComputeInput' },
)

export type RegisterComputeInput = Static<typeof RegisterComputeInputSchema>

export const RegisterGameServerOutputSchema = Type.Object(
  {
    GameServer: Type.Optional(
      Type.Intersect([
        GameServerSchema,
        Type.Any({ description: 'Object that describes the newly registered game server.' }),
      ]),
    ),
  },
  { ref: 'RegisterGameServerOutput' },
)

export type RegisterGameServerOutput = Static<typeof RegisterGameServerOutputSchema>

export const RegisterGameServerInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
    ]),
    GameServerId: Type.Intersect([
      GameServerIdSchema,
      Type.Any({
        description:
          'A custom string that uniquely identifies the game server to register. Game server IDs are developer-defined and must be unique across all game server groups in your Amazon Web Services account.',
      }),
    ]),
    InstanceId: Type.Intersect([
      GameServerInstanceIdSchema,
      Type.Any({
        description:
          'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
      }),
    ]),
    ConnectionInfo: Type.Optional(
      Type.Intersect([
        GameServerConnectionInfoSchema,
        Type.Any({
          description:
            'Information that is needed to make inbound client connections to the game server. This might include the IP address and port, DNS name, and other information.',
        }),
      ]),
    ),
    GameServerData: Type.Optional(
      Type.Intersect([
        GameServerDataSchema,
        Type.Any({
          description:
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        }),
      ]),
    ),
  },
  { ref: 'RegisterGameServerInput' },
)

export type RegisterGameServerInput = Static<typeof RegisterGameServerInputSchema>

export const RequestUploadCredentialsOutputSchema = Type.Object(
  {
    UploadCredentials: Type.Optional(
      Type.Intersect([
        AwsCredentialsSchema,
        Type.Any({
          description:
            'Amazon Web Services credentials required when uploading a game build to the storage location. These credentials have a limited lifespan and are valid only for the build they were issued for.',
        }),
      ]),
    ),
    StorageLocation: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description: 'Amazon S3 path and key, identifying where the game build files are stored.',
        }),
      ]),
    ),
  },
  { ref: 'RequestUploadCredentialsOutput' },
)

export type RequestUploadCredentialsOutput = Static<typeof RequestUploadCredentialsOutputSchema>

export const RequestUploadCredentialsInputSchema = Type.Object(
  {
    BuildId: Type.Intersect([
      BuildIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the build to get credentials for. You can use either the build ID or ARN value. ',
      }),
    ]),
  },
  { ref: 'RequestUploadCredentialsInput' },
)

export type RequestUploadCredentialsInput = Static<typeof RequestUploadCredentialsInputSchema>

export const ResolveAliasOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'The fleet identifier that the alias is pointing to.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource that this alias points to. ',
        }),
      ]),
    ),
  },
  { ref: 'ResolveAliasOutput' },
)

export type ResolveAliasOutput = Static<typeof ResolveAliasOutputSchema>

export const ResolveAliasInputSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      AliasIdOrArnSchema,
      Type.Any({
        description:
          'The unique identifier of the alias that you want to retrieve a fleet ID for. You can use either the alias ID or ARN value.',
      }),
    ]),
  },
  { ref: 'ResolveAliasInput' },
)

export type ResolveAliasInput = Static<typeof ResolveAliasInputSchema>

export const ResumeGameServerGroupOutputSchema = Type.Object(
  {
    GameServerGroup: Type.Optional(
      Type.Intersect([
        GameServerGroupSchema,
        Type.Any({
          description:
            'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the resumed activity.',
        }),
      ]),
    ),
  },
  { ref: 'ResumeGameServerGroupOutput' },
)

export type ResumeGameServerGroupOutput = Static<typeof ResumeGameServerGroupOutputSchema>

export const ResumeGameServerGroupInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
    ]),
    ResumeActions: Type.Intersect([
      GameServerGroupActionsSchema,
      Type.Any({ description: 'The activity to resume for this game server group.' }),
    ]),
  },
  { ref: 'ResumeGameServerGroupInput' },
)

export type ResumeGameServerGroupInput = Static<typeof ResumeGameServerGroupInputSchema>

export const SearchGameSessionsOutputSchema = Type.Object(
  {
    GameSessions: Type.Optional(
      Type.Intersect([
        GameSessionListSchema,
        Type.Any({
          description:
            'A collection of objects containing game session properties for each session that matches the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
      ]),
    ),
  },
  { ref: 'SearchGameSessionsOutput' },
)

export type SearchGameSessionsOutput = Static<typeof SearchGameSessionsOutputSchema>

export const SearchGameSessionsInputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the fleet to search for active game sessions. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
      ]),
    ),
    AliasId: Type.Optional(
      Type.Intersect([
        AliasIdOrArnSchema,
        Type.Any({
          description:
            'A unique identifier for the alias associated with the fleet to search for active game sessions. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            "A fleet location to search for game sessions. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        }),
      ]),
    ),
    FilterExpression: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            '<p>String containing the search criteria for the session search. If no filter expression is included, the request returns results for all game sessions in the fleet that are in <code>ACTIVE</code> status.</p> <p>A filter expression can contain one or multiple conditions. Each condition consists of the following:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Comparator</b> -- Valid comparators are: <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. </p> </li> <li> <p> <b>Value</b> -- Value to be searched for. Values may be numbers, boolean values (true/false) or strings depending on the operand. String values are case sensitive and must be enclosed in single quotes. Special characters must be escaped. Boolean and string values can only be used with the comparators <code>=</code> and <code>&lt;&gt;</code>. For example, the following filter expression searches on <code>gameSessionName</code>: "<code>FilterExpression": "gameSessionName = \'Matt\\\\\'s Awesome Game 1\'"</code>. </p> </li> </ul> <p>To chain multiple conditions in a single expression, use the logical keywords <code>AND</code>, <code>OR</code>, and <code>NOT</code> and parentheses as needed. For example: <code>x AND y AND NOT z</code>, <code>NOT (x OR y)</code>.</p> <p>Session search evaluates conditions from left to right using the following precedence rules:</p> <ol> <li> <p> <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code> </p> </li> <li> <p>Parentheses</p> </li> <li> <p>NOT</p> </li> <li> <p>AND</p> </li> <li> <p>OR</p> </li> </ol> <p>For example, this filter expression retrieves game sessions hosting at least ten players that have an open player slot: <code>"maximumSessions&gt;=10 AND hasAvailablePlayerSessions=true"</code>. </p>',
        }),
      ]),
    ),
    SortExpression: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            '<p>Instructions on how to sort the search results. If no sort expression is included, the request returns results in random order. A sort expression consists of the following elements:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Order</b> -- Valid sort orders are <code>ASC</code> (ascending) and <code>DESC</code> (descending).</p> </li> </ul> <p>For example, this sort expression returns the oldest active sessions first: <code>"SortExpression": "creationTimeMillis ASC"</code>. Results with a null value for the sort operand are returned at the end of the list.</p>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. The maximum number of results returned is 20, even if this value is not set or is set higher than 20. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
      ]),
    ),
  },
  { ref: 'SearchGameSessionsInput' },
)

export type SearchGameSessionsInput = Static<typeof SearchGameSessionsInputSchema>

export const StartFleetActionsOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet to restart actions on.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartFleetActionsOutput' },
)

export type StartFleetActionsOutput = Static<typeof StartFleetActionsOutputSchema>

export const StartFleetActionsInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to restart actions on. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Actions: Type.Intersect([
      FleetActionListSchema,
      Type.Any({ description: 'List of actions to restart on the fleet.' }),
    ]),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The fleet location to restart fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StartFleetActionsInput' },
)

export type StartFleetActionsInput = Static<typeof StartFleetActionsInputSchema>

export const StartGameSessionPlacementOutputSchema = Type.Object(
  {
    GameSessionPlacement: Type.Optional(
      Type.Intersect([
        GameSessionPlacementSchema,
        Type.Any({
          description:
            'Object that describes the newly created game session placement. This object includes all the information provided in the request, as well as start/end time stamps and placement status. ',
        }),
      ]),
    ),
  },
  { ref: 'StartGameSessionPlacementOutput' },
)

export type StartGameSessionPlacementOutput = Static<typeof StartGameSessionPlacementOutputSchema>

export const DesiredPlayerSessionSchema = Type.Object(
  {
    PlayerId: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description: 'A unique identifier for a player to associate with the player session.',
        }),
      ]),
    ),
    PlayerData: Type.Optional(
      Type.Intersect([
        PlayerDataSchema,
        Type.Any({
          description:
            'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
        }),
      ]),
    ),
  },
  {
    ref: 'DesiredPlayerSession',
    description:
      'Player information for use when creating player sessions using a game session placement request.',
  },
)

export type DesiredPlayerSession = Static<typeof DesiredPlayerSessionSchema>

export const DesiredPlayerSessionListSchema = Type.Array(DesiredPlayerSessionSchema, {
  ref: 'DesiredPlayerSessionList',
})

export type DesiredPlayerSessionList = Static<typeof DesiredPlayerSessionListSchema>

export const StartGameSessionPlacementInputSchema = Type.Object(
  {
    PlacementId: Type.Intersect([
      IdStringModelSchema,
      Type.Any({
        description:
          'A unique identifier to assign to the new game session placement. This value is developer-defined. The value must be unique across all Regions and cannot be reused.',
      }),
    ]),
    GameSessionQueueName: Type.Intersect([
      GameSessionQueueNameOrArnSchema,
      Type.Any({
        description:
          'Name of the queue to use to place the new game session. You can use either the queue name or ARN value. ',
      }),
    ]),
    GameProperties: Type.Optional(
      Type.Intersect([
        GamePropertyListSchema,
        Type.Any({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
    MaximumPlayerSessionCount: Type.Intersect([
      WholeNumberSchema,
      Type.Any({
        description:
          'The maximum number of players that can be connected simultaneously to the game session.',
      }),
    ]),
    GameSessionName: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
      ]),
    ),
    PlayerLatencies: Type.Optional(
      Type.Intersect([
        PlayerLatencyListSchema,
        Type.Any({
          description:
            'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions. This information is used to try to place the new game session where it can offer the best possible gameplay experience for the players. ',
        }),
      ]),
    ),
    DesiredPlayerSessions: Type.Optional(
      Type.Intersect([
        DesiredPlayerSessionListSchema,
        Type.Any({
          description: 'Set of information on each player to create a player session for.',
        }),
      ]),
    ),
    GameSessionData: Type.Optional(
      Type.Intersect([
        LargeGameSessionDataSchema,
        Type.Any({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
      ]),
    ),
  },
  { ref: 'StartGameSessionPlacementInput' },
)

export type StartGameSessionPlacementInput = Static<typeof StartGameSessionPlacementInputSchema>

export const StartMatchBackfillOutputSchema = Type.Object(
  {
    MatchmakingTicket: Type.Optional(
      Type.Intersect([
        MatchmakingTicketSchema,
        Type.Any({
          description:
            'Ticket representing the backfill matchmaking request. This object includes the information in the request, ticket status, and match results as generated during the matchmaking process.',
        }),
      ]),
    ),
  },
  { ref: 'StartMatchBackfillOutput' },
)

export type StartMatchBackfillOutput = Static<typeof StartMatchBackfillOutputSchema>

export const StartMatchBackfillInputSchema = Type.Object(
  {
    TicketId: Type.Optional(
      Type.Intersect([
        MatchmakingIdStringModelSchema,
        Type.Any({
          description:
            'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the match backfill ticket status and retrieve match results.',
        }),
      ]),
    ),
    ConfigurationName: Type.Intersect([
      MatchmakingConfigurationNameSchema,
      Type.Any({
        description:
          'Name of the matchmaker to use for this request. You can use either the configuration name or ARN value. The ARN of the matchmaker that was used with the original game session is listed in the <code>GameSession</code> object, <code>MatchmakerData</code> property.',
      }),
    ]),
    GameSessionArn: Type.Optional(
      Type.Intersect([
        ArnStringModelSchema,
        Type.Any({
          description:
            'A unique identifier for the game session. Use the game session ID. When using FlexMatch as a standalone matchmaking solution, this parameter is not needed. ',
        }),
      ]),
    ),
    Players: Type.Intersect([
      PlayerListSchema,
      Type.Any({
        description:
          '<p>Match information on all players that are currently assigned to the game session. This information is used by the matchmaker to find new players and add them to the existing game.</p> <p>You can include up to 199 <code>Players</code> in a <code>StartMatchBackfill</code> request.</p> <ul> <li> <p>PlayerID, PlayerAttributes, Team -- This information is maintained in the <code>GameSession</code> object, <code>MatchmakerData</code> property, for all players who are currently assigned to the game session. The matchmaker data is in JSON syntax, formatted as a string. For more details, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data"> Match Data</a>. </p> <p>The backfill request must specify the team membership for every player. Do not specify team if you are not using backfill.</p> </li> <li> <p>LatencyInMs -- If the matchmaker uses player latency, include a latency value, in milliseconds, for the Region that the game session is currently in. Do not include latency values for any other Region.</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'StartMatchBackfillInput' },
)

export type StartMatchBackfillInput = Static<typeof StartMatchBackfillInputSchema>

export const StartMatchmakingOutputSchema = Type.Object(
  {
    MatchmakingTicket: Type.Optional(
      Type.Intersect([
        MatchmakingTicketSchema,
        Type.Any({
          description:
            'Ticket representing the matchmaking request. This object include the information included in the request, ticket status, and match results as generated during the matchmaking process.',
        }),
      ]),
    ),
  },
  { ref: 'StartMatchmakingOutput' },
)

export type StartMatchmakingOutput = Static<typeof StartMatchmakingOutputSchema>

export const StartMatchmakingInputSchema = Type.Object(
  {
    TicketId: Type.Optional(
      Type.Intersect([
        MatchmakingIdStringModelSchema,
        Type.Any({
          description:
            'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the matchmaking ticket status and retrieve match results.',
        }),
      ]),
    ),
    ConfigurationName: Type.Intersect([
      MatchmakingConfigurationNameSchema,
      Type.Any({
        description:
          'Name of the matchmaking configuration to use for this request. Matchmaking configurations must exist in the same Region as this request. You can use either the configuration name or ARN value.',
      }),
    ]),
    Players: Type.Intersect([
      PlayerListSchema,
      Type.Any({
        description:
          '<p>Information on each player to be matched. This information must include a player ID, and may contain player attributes and latency data to be used in the matchmaking process. After a successful match, <code>Player</code> objects contain the name of the team the player is assigned to.</p> <p>You can include up to 10 <code>Players</code> in a <code>StartMatchmaking</code> request.</p>',
      }),
    ]),
  },
  { ref: 'StartMatchmakingInput' },
)

export type StartMatchmakingInput = Static<typeof StartMatchmakingInputSchema>

export const StopFleetActionsOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet to stop actions on.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StopFleetActionsOutput' },
)

export type StopFleetActionsOutput = Static<typeof StopFleetActionsOutputSchema>

export const StopFleetActionsInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to stop actions on. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Actions: Type.Intersect([
      FleetActionListSchema,
      Type.Any({ description: 'List of actions to suspend on the fleet. ' }),
    ]),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The fleet location to stop fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'StopFleetActionsInput' },
)

export type StopFleetActionsInput = Static<typeof StopFleetActionsInputSchema>

export const StopGameSessionPlacementOutputSchema = Type.Object(
  {
    GameSessionPlacement: Type.Optional(
      Type.Intersect([
        GameSessionPlacementSchema,
        Type.Any({
          description:
            'Object that describes the canceled game session placement, with <code>CANCELLED</code> status and an end time stamp. ',
        }),
      ]),
    ),
  },
  { ref: 'StopGameSessionPlacementOutput' },
)

export type StopGameSessionPlacementOutput = Static<typeof StopGameSessionPlacementOutputSchema>

export const StopGameSessionPlacementInputSchema = Type.Object(
  {
    PlacementId: Type.Intersect([
      IdStringModelSchema,
      Type.Any({ description: 'A unique identifier for a game session placement to stop.' }),
    ]),
  },
  { ref: 'StopGameSessionPlacementInput' },
)

export type StopGameSessionPlacementInput = Static<typeof StopGameSessionPlacementInputSchema>

export const StopMatchmakingOutputSchema = Type.Object({}, { ref: 'StopMatchmakingOutput' })

export type StopMatchmakingOutput = Static<typeof StopMatchmakingOutputSchema>

export const StopMatchmakingInputSchema = Type.Object(
  {
    TicketId: Type.Intersect([
      MatchmakingIdStringModelSchema,
      Type.Any({ description: 'A unique identifier for a matchmaking ticket.' }),
    ]),
  },
  { ref: 'StopMatchmakingInput' },
)

export type StopMatchmakingInput = Static<typeof StopMatchmakingInputSchema>

export const SuspendGameServerGroupOutputSchema = Type.Object(
  {
    GameServerGroup: Type.Optional(
      Type.Intersect([
        GameServerGroupSchema,
        Type.Any({
          description:
            'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the suspended activity.',
        }),
      ]),
    ),
  },
  { ref: 'SuspendGameServerGroupOutput' },
)

export type SuspendGameServerGroupOutput = Static<typeof SuspendGameServerGroupOutputSchema>

export const SuspendGameServerGroupInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
    ]),
    SuspendActions: Type.Intersect([
      GameServerGroupActionsSchema,
      Type.Any({ description: 'The activity to suspend for this game server group.' }),
    ]),
  },
  { ref: 'SuspendGameServerGroupInput' },
)

export type SuspendGameServerGroupInput = Static<typeof SuspendGameServerGroupInputSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to assign tags to. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of one or more tags to assign to the specified Amazon GameLift resource. Tags are developer-defined and structured as key-value pairs. The maximum tag limit may be lower than stated. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> for tagging limits.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to remove tags from. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A list of one or more tag keys to remove from the specified Amazon GameLift resource. ',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAliasOutputSchema = Type.Object(
  {
    Alias: Type.Optional(
      Type.Intersect([AliasSchema, Type.Any({ description: 'The updated alias resource.' })]),
    ),
  },
  { ref: 'UpdateAliasOutput' },
)

export type UpdateAliasOutput = Static<typeof UpdateAliasOutputSchema>

export const UpdateAliasInputSchema = Type.Object(
  {
    AliasId: Type.Intersect([
      AliasIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the alias that you want to update. You can use either the alias ID or ARN value.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NonBlankAndLengthConstraintStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A human-readable description of the alias.' }),
      ]),
    ),
    RoutingStrategy: Type.Optional(
      Type.Intersect([
        RoutingStrategySchema,
        Type.Any({
          description:
            'The routing configuration, including routing type and fleet target, for the alias.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAliasInput' },
)

export type UpdateAliasInput = Static<typeof UpdateAliasInputSchema>

export const UpdateBuildOutputSchema = Type.Object(
  {
    Build: Type.Optional(
      Type.Intersect([BuildSchema, Type.Any({ description: 'The updated build resource.' })]),
    ),
  },
  { ref: 'UpdateBuildOutput' },
)

export type UpdateBuildOutput = Static<typeof UpdateBuildOutputSchema>

export const UpdateBuildInputSchema = Type.Object(
  {
    BuildId: Type.Intersect([
      BuildIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the build to update. You can use either the build ID or ARN value. ',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "A descriptive label associated with a build. Build names don't need to be unique. ",
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateBuildInput' },
)

export type UpdateBuildInput = Static<typeof UpdateBuildInputSchema>

export const UpdateFleetAttributesOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet that was updated.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFleetAttributesOutput' },
)

export type UpdateFleetAttributesOutput = Static<typeof UpdateFleetAttributesOutputSchema>

export const UpdateFleetAttributesInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to update attribute metadata for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A human-readable description of a fleet.' }),
      ]),
    ),
    NewGameSessionProtectionPolicy: Type.Optional(
      Type.Intersect([
        ProtectionPolicySchema,
        Type.Any({
          description:
            '<p>The game session protection policy to apply to all new instances created in this fleet. Instances that already exist are not affected. You can set protection for individual instances using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a> .</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceCreationLimitPolicy: Type.Optional(
      Type.Intersect([
        ResourceCreationLimitPolicySchema,
        Type.Any({
          description:
            'Policy settings that limit the number of game sessions an individual player can create over a span of time. ',
        }),
      ]),
    ),
    MetricGroups: Type.Optional(
      Type.Intersect([
        MetricGroupListSchema,
        Type.Any({
          description:
            'The name of a metric group to add this fleet to. Use a metric group in Amazon CloudWatch to aggregate the metrics from multiple fleets. Provide an existing metric group name, or create a new metric group by providing a new name. A fleet can only be in one metric group at a time.',
        }),
      ]),
    ),
    AnywhereConfiguration: Type.Optional(
      Type.Intersect([
        AnywhereConfigurationSchema,
        Type.Any({ description: 'Amazon GameLift Anywhere configuration options.' }),
      ]),
    ),
  },
  { ref: 'UpdateFleetAttributesInput' },
)

export type UpdateFleetAttributesInput = Static<typeof UpdateFleetAttributesInputSchema>

export const UpdateFleetCapacityOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet that was updated.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The remote location being updated, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFleetCapacityOutput' },
)

export type UpdateFleetCapacityOutput = Static<typeof UpdateFleetCapacityOutputSchema>

export const UpdateFleetCapacityInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to update capacity settings for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    DesiredInstances: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The number of Amazon EC2 instances you want to maintain in the specified fleet location. This value must fall between the minimum and maximum size limits.',
        }),
      ]),
    ),
    MinSize: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The minimum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 0.',
        }),
      ]),
    ),
    MaxSize: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 1.',
        }),
      ]),
    ),
    Location: Type.Optional(
      Type.Intersect([
        LocationStringModelSchema,
        Type.Any({
          description:
            'The name of a remote location to update fleet capacity settings for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFleetCapacityInput' },
)

export type UpdateFleetCapacityInput = Static<typeof UpdateFleetCapacityInputSchema>

export const UpdateFleetPortSettingsOutputSchema = Type.Object(
  {
    FleetId: Type.Optional(
      Type.Intersect([
        FleetIdSchema,
        Type.Any({ description: 'A unique identifier for the fleet that was updated.' }),
      ]),
    ),
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFleetPortSettingsOutput' },
)

export type UpdateFleetPortSettingsOutput = Static<typeof UpdateFleetPortSettingsOutputSchema>

export const UpdateFleetPortSettingsInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to update port settings for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    InboundPermissionAuthorizations: Type.Optional(
      Type.Intersect([
        IpPermissionsListSchema,
        Type.Any({
          description: 'A collection of port settings to be added to the fleet resource.',
        }),
      ]),
    ),
    InboundPermissionRevocations: Type.Optional(
      Type.Intersect([
        IpPermissionsListSchema,
        Type.Any({
          description: 'A collection of port settings to be removed from the fleet resource.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFleetPortSettingsInput' },
)

export type UpdateFleetPortSettingsInput = Static<typeof UpdateFleetPortSettingsInputSchema>

export const UpdateGameServerOutputSchema = Type.Object(
  {
    GameServer: Type.Optional(
      Type.Intersect([
        GameServerSchema,
        Type.Any({ description: 'Object that describes the newly updated game server.' }),
      ]),
    ),
  },
  { ref: 'UpdateGameServerOutput' },
)

export type UpdateGameServerOutput = Static<typeof UpdateGameServerOutputSchema>

export const GameServerHealthCheckSchema = Type.Literal('HEALTHY', { ref: 'GameServerHealthCheck' })

export type GameServerHealthCheck = Static<typeof GameServerHealthCheckSchema>

export const UpdateGameServerInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
    ]),
    GameServerId: Type.Intersect([
      GameServerIdSchema,
      Type.Any({
        description: 'A custom string that uniquely identifies the game server to update.',
      }),
    ]),
    GameServerData: Type.Optional(
      Type.Intersect([
        GameServerDataSchema,
        Type.Any({
          description:
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        }),
      ]),
    ),
    UtilizationStatus: Type.Optional(
      Type.Intersect([
        GameServerUtilizationStatusSchema,
        Type.Any({
          description:
            'Indicates whether the game server is available or is currently hosting gameplay.',
        }),
      ]),
    ),
    HealthCheck: Type.Optional(
      Type.Intersect([
        GameServerHealthCheckSchema,
        Type.Any({
          description:
            "Indicates health status of the game server. A request that includes this parameter updates the game server's <i>LastHealthCheckTime</i> timestamp. ",
        }),
      ]),
    ),
  },
  { ref: 'UpdateGameServerInput' },
)

export type UpdateGameServerInput = Static<typeof UpdateGameServerInputSchema>

export const UpdateGameServerGroupOutputSchema = Type.Object(
  {
    GameServerGroup: Type.Optional(
      Type.Intersect([
        GameServerGroupSchema,
        Type.Any({
          description:
            'An object that describes the game server group resource with updated properties. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGameServerGroupOutput' },
)

export type UpdateGameServerGroupOutput = Static<typeof UpdateGameServerGroupOutputSchema>

export const UpdateGameServerGroupInputSchema = Type.Object(
  {
    GameServerGroupName: Type.Intersect([
      GameServerGroupNameOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
    ]),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
        }),
      ]),
    ),
    InstanceDefinitions: Type.Optional(
      Type.Intersect([
        InstanceDefinitionsSchema,
        Type.Any({
          description:
            'An updated list of Amazon EC2 instance types to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. This updated list replaces the entire current list of instance definitions for the game server group. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon EC2 User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
        }),
      ]),
    ),
    GameServerProtectionPolicy: Type.Optional(
      Type.Intersect([
        GameServerProtectionPolicySchema,
        Type.Any({
          description:
            'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
        }),
      ]),
    ),
    BalancingStrategy: Type.Optional(
      Type.Intersect([
        BalancingStrategySchema,
        Type.Any({
          description:
            '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGameServerGroupInput' },
)

export type UpdateGameServerGroupInput = Static<typeof UpdateGameServerGroupInputSchema>

export const UpdateGameSessionOutputSchema = Type.Object(
  {
    GameSession: Type.Optional(
      Type.Intersect([
        GameSessionSchema,
        Type.Any({ description: 'The updated game session properties.' }),
      ]),
    ),
  },
  { ref: 'UpdateGameSessionOutput' },
)

export type UpdateGameSessionOutput = Static<typeof UpdateGameSessionOutputSchema>

export const UpdateGameSessionInputSchema = Type.Object(
  {
    GameSessionId: Type.Intersect([
      ArnStringModelSchema,
      Type.Any({ description: 'A unique identifier for the game session to update. ' }),
    ]),
    MaximumPlayerSessionCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum number of players that can be connected simultaneously to the game session.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
      ]),
    ),
    PlayerSessionCreationPolicy: Type.Optional(
      Type.Intersect([
        PlayerSessionCreationPolicySchema,
        Type.Any({
          description:
            'A policy that determines whether the game session is accepting new players.',
        }),
      ]),
    ),
    ProtectionPolicy: Type.Optional(
      Type.Intersect([
        ProtectionPolicySchema,
        Type.Any({
          description:
            '<p>Game session protection policy to apply to this game session only.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGameSessionInput' },
)

export type UpdateGameSessionInput = Static<typeof UpdateGameSessionInputSchema>

export const UpdateGameSessionQueueOutputSchema = Type.Object(
  {
    GameSessionQueue: Type.Optional(
      Type.Intersect([
        GameSessionQueueSchema,
        Type.Any({ description: 'An object that describes the newly updated game session queue.' }),
      ]),
    ),
  },
  { ref: 'UpdateGameSessionQueueOutput' },
)

export type UpdateGameSessionQueueOutput = Static<typeof UpdateGameSessionQueueOutputSchema>

export const UpdateGameSessionQueueInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      GameSessionQueueNameOrArnSchema,
      Type.Any({
        description:
          'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
      }),
    ]),
    TimeoutInSeconds: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
        }),
      ]),
    ),
    PlayerLatencyPolicies: Type.Optional(
      Type.Intersect([
        PlayerLatencyPolicyListSchema,
        Type.Any({
          description:
            'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. When updating policies, provide a complete collection of policies.',
        }),
      ]),
    ),
    Destinations: Type.Optional(
      Type.Intersect([
        GameSessionQueueDestinationListSchema,
        Type.Any({
          description:
            'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference. When updating this list, provide a complete list of destinations.',
        }),
      ]),
    ),
    FilterConfiguration: Type.Optional(
      Type.Intersect([
        FilterConfigurationSchema,
        Type.Any({
          description:
            'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. To remove an existing filter configuration, pass in an empty set.',
        }),
      ]),
    ),
    PriorityConfiguration: Type.Optional(
      Type.Intersect([
        PriorityConfigurationSchema,
        Type.Any({
          description:
            'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. To remove an existing priority configuration, pass in an empty set.',
        }),
      ]),
    ),
    CustomEventData: Type.Optional(
      Type.Intersect([
        QueueCustomEventDataSchema,
        Type.Any({
          description:
            'Information to be added to all events that are related to this game session queue.',
        }),
      ]),
    ),
    NotificationTarget: Type.Optional(
      Type.Intersect([
        QueueSnsArnStringModelSchema,
        Type.Any({
          description:
            'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateGameSessionQueueInput' },
)

export type UpdateGameSessionQueueInput = Static<typeof UpdateGameSessionQueueInputSchema>

export const UpdateMatchmakingConfigurationOutputSchema = Type.Object(
  {
    Configuration: Type.Optional(
      Type.Intersect([
        MatchmakingConfigurationSchema,
        Type.Any({ description: 'The updated matchmaking configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateMatchmakingConfigurationOutput' },
)

export type UpdateMatchmakingConfigurationOutput = Static<
  typeof UpdateMatchmakingConfigurationOutputSchema
>

export const UpdateMatchmakingConfigurationInputSchema = Type.Object(
  {
    Name: Type.Intersect([
      MatchmakingConfigurationNameSchema,
      Type.Any({
        description:
          'A unique identifier for the matchmaking configuration to update. You can use either the configuration name or ARN value. ',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({ description: 'A description for the matchmaking configuration.' }),
      ]),
    ),
    GameSessionQueueArns: Type.Optional(
      Type.Intersect([
        QueueArnsListSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter.',
        }),
      ]),
    ),
    RequestTimeoutSeconds: Type.Optional(
      Type.Intersect([
        MatchmakingRequestTimeoutIntegerSchema,
        Type.Any({
          description:
            'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
        }),
      ]),
    ),
    AcceptanceTimeoutSeconds: Type.Optional(
      Type.Intersect([
        MatchmakingAcceptanceTimeoutIntegerSchema,
        Type.Any({
          description:
            'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required.',
        }),
      ]),
    ),
    AcceptanceRequired: Type.Optional(
      Type.Intersect([
        BooleanModelSchema,
        Type.Any({
          description:
            'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
        }),
      ]),
    ),
    RuleSetName: Type.Optional(
      Type.Intersect([
        MatchmakingRuleSetNameSchema,
        Type.Any({
          description:
            'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
        }),
      ]),
    ),
    NotificationTarget: Type.Optional(
      Type.Intersect([
        SnsArnStringModelSchema,
        Type.Any({
          description:
            'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
        }),
      ]),
    ),
    AdditionalPlayerCount: Type.Optional(
      Type.Intersect([
        WholeNumberSchema,
        Type.Any({
          description:
            "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
        }),
      ]),
    ),
    CustomEventData: Type.Optional(
      Type.Intersect([
        CustomEventDataSchema,
        Type.Any({
          description:
            'Information to add to all events related to the matchmaking configuration. ',
        }),
      ]),
    ),
    GameProperties: Type.Optional(
      Type.Intersect([
        GamePropertyListSchema,
        Type.Any({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    GameSessionData: Type.Optional(
      Type.Intersect([
        GameSessionDataSchema,
        Type.Any({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the game session that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    BackfillMode: Type.Optional(
      Type.Intersect([
        BackfillModeSchema,
        Type.Any({
          description:
            'The method that is used to backfill game sessions created with this matchmaking configuration. Specify MANUAL when your game manages backfill requests manually or does not use the match backfill feature. Specify AUTOMATIC to have GameLift create a match backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
      ]),
    ),
    FlexMatchMode: Type.Optional(
      Type.Intersect([
        FlexMatchModeSchema,
        Type.Any({
          description:
            '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMatchmakingConfigurationInput' },
)

export type UpdateMatchmakingConfigurationInput = Static<
  typeof UpdateMatchmakingConfigurationInputSchema
>

export const UpdateRuntimeConfigurationOutputSchema = Type.Object(
  {
    RuntimeConfiguration: Type.Optional(
      Type.Intersect([
        RuntimeConfigurationSchema,
        Type.Any({
          description:
            'The runtime configuration currently in use by all instances in the fleet. If the update was successful, all property changes are shown. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRuntimeConfigurationOutput' },
)

export type UpdateRuntimeConfigurationOutput = Static<typeof UpdateRuntimeConfigurationOutputSchema>

export const UpdateRuntimeConfigurationInputSchema = Type.Object(
  {
    FleetId: Type.Intersect([
      FleetIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the fleet to update runtime configuration for. You can use either the fleet ID or ARN value.',
      }),
    ]),
    RuntimeConfiguration: Type.Intersect([
      RuntimeConfigurationSchema,
      Type.Any({
        description:
          'Instructions for launching server processes on each instance in the fleet. Server processes run either a custom game build executable or a Realtime Servers script. The runtime configuration lists the types of server processes to run on an instance, how to launch them, and the number of processes to run concurrently.',
      }),
    ]),
  },
  { ref: 'UpdateRuntimeConfigurationInput' },
)

export type UpdateRuntimeConfigurationInput = Static<typeof UpdateRuntimeConfigurationInputSchema>

export const UpdateScriptOutputSchema = Type.Object(
  {
    Script: Type.Optional(
      Type.Intersect([
        ScriptSchema,
        Type.Any({
          description:
            "The newly created script record with a unique script ID. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateScriptOutput' },
)

export type UpdateScriptOutput = Static<typeof UpdateScriptOutputSchema>

export const UpdateScriptInputSchema = Type.Object(
  {
    ScriptId: Type.Intersect([
      ScriptIdOrArnSchema,
      Type.Any({
        description:
          'A unique identifier for the Realtime script to update. You can use either the script ID or ARN value.',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "A descriptive label that is associated with a script. Script names don't need to be unique.",
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        NonZeroAndMaxStringSchema,
        Type.Any({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique.",
        }),
      ]),
    ),
    StorageLocation: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
        }),
      ]),
    ),
    ZipFile: Type.Optional(
      Type.Intersect([
        ZipBlobSchema,
        Type.Any({
          description:
            '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateScriptInput' },
)

export type UpdateScriptInput = Static<typeof UpdateScriptInputSchema>

export const ValidateMatchmakingRuleSetOutputSchema = Type.Object(
  {
    Valid: Type.Optional(
      Type.Intersect([
        BooleanModelSchema,
        Type.Any({ description: 'A response indicating whether the rule set is valid.' }),
      ]),
    ),
  },
  { ref: 'ValidateMatchmakingRuleSetOutput' },
)

export type ValidateMatchmakingRuleSetOutput = Static<typeof ValidateMatchmakingRuleSetOutputSchema>

export const ValidateMatchmakingRuleSetInputSchema = Type.Object(
  {
    RuleSetBody: Type.Intersect([
      RuleSetBodySchema,
      Type.Any({
        description: 'A collection of matchmaking rules to validate, formatted as a JSON string.',
      }),
    ]),
  },
  { ref: 'ValidateMatchmakingRuleSetInput' },
)

export type ValidateMatchmakingRuleSetInput = Static<typeof ValidateMatchmakingRuleSetInputSchema>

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
