import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceptMatchOutputSchema = z.object({})

export type AcceptMatchOutput = z.infer<typeof AcceptMatchOutputSchema>

export const MatchmakingIdStringModelSchema = z
  .string()
  .regex(/[a-zA-Z0-9-\.]*/)
  .max(128)

export type MatchmakingIdStringModel = z.infer<typeof MatchmakingIdStringModelSchema>

export const NonZeroAndMaxStringSchema = z.string().min(1).max(1024)

export type NonZeroAndMaxString = z.infer<typeof NonZeroAndMaxStringSchema>

export const StringListSchema = z.array(NonZeroAndMaxStringSchema)

export type StringList = z.infer<typeof StringListSchema>

export const AcceptanceTypeSchema = z.enum(['ACCEPT', 'REJECT'])

export type AcceptanceType = z.infer<typeof AcceptanceTypeSchema>

export const AcceptMatchInputSchema = z.object({
  TicketId: z.intersection(
    MatchmakingIdStringModelSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for a matchmaking ticket. The ticket must be in status <code>REQUIRES_ACCEPTANCE</code>; otherwise this request will fail.',
      }),
  ),
  PlayerIds: z.intersection(
    StringListSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for a player delivering the response. This parameter can include one or multiple player IDs.',
      }),
  ),
  AcceptanceType: z.intersection(
    AcceptanceTypeSchema,
    z.any().meta({ description: 'Player response to the proposed match.' }),
  ),
})

export type AcceptMatchInput = z.infer<typeof AcceptMatchInputSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const UnsupportedRegionExceptionSchema = z.any()

export type UnsupportedRegionException = z.infer<typeof UnsupportedRegionExceptionSchema>

export const GameServerGroupNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-\.]+/)
  .min(1)
  .max(128)

export type GameServerGroupName = z.infer<typeof GameServerGroupNameSchema>

export const GameServerGroupArnSchema = z
  .string()
  .regex(/^arn:.*:gameservergroup\/[a-zA-Z0-9-\.]*/)
  .min(1)
  .max(256)

export type GameServerGroupArn = z.infer<typeof GameServerGroupArnSchema>

export const GameServerIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9-\.]+/)
  .min(3)
  .max(128)

export type GameServerId = z.infer<typeof GameServerIdSchema>

export const GameServerInstanceIdSchema = z
  .string()
  .regex(/^i-[0-9a-zA-Z]{17}$/)
  .length(19)

export type GameServerInstanceId = z.infer<typeof GameServerInstanceIdSchema>

export const GameServerConnectionInfoSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(512)

export type GameServerConnectionInfo = z.infer<typeof GameServerConnectionInfoSchema>

export const GameServerDataSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type GameServerData = z.infer<typeof GameServerDataSchema>

export const GameServerClaimStatusSchema = z.literal('CLAIMED')

export type GameServerClaimStatus = z.infer<typeof GameServerClaimStatusSchema>

export const GameServerUtilizationStatusSchema = z.enum(['AVAILABLE', 'UTILIZED'])

export type GameServerUtilizationStatus = z.infer<typeof GameServerUtilizationStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const GameServerSchema = z
  .object({
    GameServerGroupName: z
      .intersection(
        GameServerGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the game server group where the game server is running.',
          }),
      )
      .exactOptional(),
    GameServerGroupArn: z
      .intersection(
        GameServerGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN identifier for the game server group where the game server is located.',
          }),
      )
      .exactOptional(),
    GameServerId: z
      .intersection(
        GameServerIdSchema,
        z
          .any()
          .meta({
            description:
              'A custom string that uniquely identifies the game server. Game server IDs are developer-defined and are unique across all game server groups in an Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        GameServerInstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
          }),
      )
      .exactOptional(),
    ConnectionInfo: z
      .intersection(
        GameServerConnectionInfoSchema,
        z
          .any()
          .meta({
            description:
              'The port and IP address that must be used to establish a client connection to the game server.',
          }),
      )
      .exactOptional(),
    GameServerData: z
      .intersection(
        GameServerDataSchema,
        z
          .any()
          .meta({
            description:
              'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers.',
          }),
      )
      .exactOptional(),
    ClaimStatus: z
      .intersection(
        GameServerClaimStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates when an available game server has been reserved for gameplay but has not yet started hosting a game. Once it is claimed, the game server remains in <code>CLAIMED</code> status for a maximum of one minute. During this time, game clients connect to the game server to start the game and trigger the game server to update its utilization status. After one minute, the game server claim status reverts to null.',
          }),
      )
      .exactOptional(),
    UtilizationStatus: z
      .intersection(
        GameServerUtilizationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the game server is currently available for new games or is busy. Possible statuses include:</p> <ul> <li> <p> <code>AVAILABLE</code> - The game server is available to be claimed. A game server that has been claimed remains in this status until it reports game hosting activity. </p> </li> <li> <p> <code>UTILIZED</code> - The game server is currently hosting a game session with players. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    RegistrationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp that indicates when the game server registered. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    LastClaimTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp that indicates the last time the game server was claimed. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). This value is used to calculate when a claimed game server\'s status should revert to null.',
          }),
      )
      .exactOptional(),
    LastHealthCheckTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Timestamp that indicates the last time the game server was updated with health status. The format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>). After game server registration, this property is only changed when a game server update specifies a health check value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties describing a game server that is running on an instance in a game server group. </p> <p>A game server is created by a successful call to <code>RegisterGameServer</code> and deleted by calling <code>DeregisterGameServer</code>. A game server is claimed to host a game session by calling <code>ClaimGameServer</code>. </p>',
  })

export type GameServer = z.infer<typeof GameServerSchema>

export const ClaimGameServerOutputSchema = z.object({
  GameServer: z
    .intersection(
      GameServerSchema,
      z.any().meta({ description: 'Object that describes the newly claimed game server.' }),
    )
    .exactOptional(),
})

export type ClaimGameServerOutput = z.infer<typeof ClaimGameServerOutputSchema>

export const GameServerGroupNameOrArnSchema = z
  .string()
  .regex(/[a-zA-Z0-9-\.]+|^arn:.*:gameservergroup\/[a-zA-Z0-9-\.]+/)
  .min(1)
  .max(256)

export type GameServerGroupNameOrArn = z.infer<typeof GameServerGroupNameOrArnSchema>

export const ClaimGameServerInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group where the game server is running. If you are not specifying a game server to claim, this value identifies where you want Amazon GameLift FleetIQ to look for an available game server to claim. ',
      }),
  ),
  GameServerId: z
    .intersection(
      GameServerIdSchema,
      z
        .any()
        .meta({
          description:
            'A custom string that uniquely identifies the game server to claim. If this parameter is left empty, Amazon GameLift FleetIQ searches for an available game server in the specified game server group.',
        }),
    )
    .exactOptional(),
  GameServerData: z
    .intersection(
      GameServerDataSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        }),
    )
    .exactOptional(),
})

export type ClaimGameServerInput = z.infer<typeof ClaimGameServerInputSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const OutOfCapacityExceptionSchema = z.any()

export type OutOfCapacityException = z.infer<typeof OutOfCapacityExceptionSchema>

export const UnauthorizedExceptionSchema = z.any()

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const AliasIdSchema = z.string().regex(/^alias-\S+/)

export type AliasId = z.infer<typeof AliasIdSchema>

export const NonBlankAndLengthConstraintStringSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type NonBlankAndLengthConstraintString = z.infer<
  typeof NonBlankAndLengthConstraintStringSchema
>

export const AliasArnSchema = z.string().regex(/^arn:.*:alias\/alias-\S+/)

export type AliasArn = z.infer<typeof AliasArnSchema>

export const FreeTextSchema = z.string()

export type FreeText = z.infer<typeof FreeTextSchema>

export const RoutingStrategyTypeSchema = z.enum(['SIMPLE', 'TERMINAL'])

export type RoutingStrategyType = z.infer<typeof RoutingStrategyTypeSchema>

export const FleetIdSchema = z.string().regex(/^fleet-\S+/)

export type FleetId = z.infer<typeof FleetIdSchema>

export const RoutingStrategySchema = z
  .object({
    Type: z
      .intersection(
        RoutingStrategyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of routing strategy for the alias.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> - The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> - The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the message embedded.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the fleet that the alias points to. This value is the fleet ID, not the fleet ARN.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        FreeTextSchema,
        z
          .any()
          .meta({ description: 'The message text to be used with a terminal routing strategy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The routing configuration for a fleet alias.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type RoutingStrategy = z.infer<typeof RoutingStrategySchema>

export const AliasSchema = z
  .object({
    AliasId: z
      .intersection(
        AliasIdSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the alias. Alias IDs are unique within a Region.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NonBlankAndLengthConstraintStringSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
          }),
      )
      .exactOptional(),
    AliasArn: z
      .intersection(
        AliasArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift alias resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::alias/alias-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift alias ARN, the resource ID matches the alias ID value.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        FreeTextSchema,
        z.any().meta({ description: 'A human-readable description of an alias.' }),
      )
      .exactOptional(),
    RoutingStrategy: z
      .intersection(
        RoutingStrategySchema,
        z
          .any()
          .meta({
            description:
              'The routing configuration, including routing type and fleet target, for the alias. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time that this data object was last modified. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Properties that describe an alias resource.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type Alias = z.infer<typeof AliasSchema>

export const CreateAliasOutputSchema = z.object({
  Alias: z
    .intersection(AliasSchema, z.any().meta({ description: 'The newly created alias resource.' }))
    .exactOptional(),
})

export type CreateAliasOutput = z.infer<typeof CreateAliasOutputSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The key for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The value for a developer-defined key value pair for tagging an Amazon Web Services resource. ',
        }),
    ),
  })
  .meta({
    description:
      '<p>A label that you can assign to a Amazon GameLift resource. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i> </p> <p> <a href="http://aws.amazon.com/answers/account-management/aws-tagging-strategies/"> Amazon Web Services Tagging Strategies</a> </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200)

export type TagList = z.infer<typeof TagListSchema>

export const CreateAliasInputSchema = z.object({
  Name: z.intersection(
    NonBlankAndLengthConstraintStringSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
      }),
  ),
  Description: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z.any().meta({ description: 'A human-readable description of the alias.' }),
    )
    .exactOptional(),
  RoutingStrategy: z.intersection(
    RoutingStrategySchema,
    z
      .any()
      .meta({
        description:
          'The routing configuration, including routing type and fleet target, for the alias. ',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new alias resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateAliasInput = z.infer<typeof CreateAliasInputSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const TaggingFailedExceptionSchema = z.any()

export type TaggingFailedException = z.infer<typeof TaggingFailedExceptionSchema>

export const BuildIdSchema = z.string().regex(/^build-\S+/)

export type BuildId = z.infer<typeof BuildIdSchema>

export const BuildArnSchema = z.string().regex(/^arn:.*:build\/build-\S+/)

export type BuildArn = z.infer<typeof BuildArnSchema>

export const BuildStatusSchema = z.enum(['INITIALIZED', 'READY', 'FAILED'])

export type BuildStatus = z.infer<typeof BuildStatusSchema>

export const PositiveLongSchema = z.int().min(1)

export type PositiveLong = z.infer<typeof PositiveLongSchema>

export const OperatingSystemSchema = z.enum([
  'WINDOWS_2012',
  'AMAZON_LINUX',
  'AMAZON_LINUX_2',
  'WINDOWS_2016',
])

export type OperatingSystem = z.infer<typeof OperatingSystemSchema>

export const ServerSdkVersionSchema = z
  .string()
  .regex(/^\d+\.\d+\.\d+$/)
  .max(128)
  .meta({ description: 'Data type used for server SDK version.' })

export type ServerSdkVersion = z.infer<typeof ServerSdkVersionSchema>

export const BuildSchema = z
  .object({
    BuildId: z
      .intersection(
        BuildIdSchema,
        z.any().meta({ description: 'A unique identifier for the build.' }),
      )
      .exactOptional(),
    BuildArn: z
      .intersection(
        BuildArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) assigned to a Amazon GameLift build resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::build/build-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift build ARN, the resource ID matches the <i>BuildId</i> value.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        FreeTextSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label associated with a build. Build names don\'t need to be unique. It can be set using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateBuild.html">CreateBuild</a> or <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/UpdateBuild">UpdateBuild</a>.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        FreeTextSchema,
        z
          .any()
          .meta({
            description:
              "Version information associated with a build or script. Version strings don't need to be unique.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        BuildStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Current status of the build.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SizeOnDisk: z
      .intersection(
        PositiveLongSchema,
        z
          .any()
          .meta({
            description:
              'File size of the uploaded game build, expressed in bytes. When the build status is <code>INITIALIZED</code> or when using a custom Amazon S3 storage location, this value is 0.',
          }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z
          .any()
          .meta({
            description:
              'Operating system that the game server binaries are built to run on. This value determines the type of fleet resources that you can use for this build.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    ServerSdkVersion: z
      .intersection(
        ServerSdkVersionSchema,
        z
          .any()
          .meta({
            description: 'The Amazon GameLift Server SDK version used to develop your game server.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Properties describing a custom game build.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type Build = z.infer<typeof BuildSchema>

export const NonEmptyStringSchema = z.string().min(1)

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const AwsCredentialsSchema = z
  .object({
    AccessKeyId: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'Temporary key allowing access to the Amazon GameLift S3 account.',
          }),
      )
      .exactOptional(),
    SecretAccessKey: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'Temporary secret key allowing access to the Amazon GameLift S3 account.',
          }),
      )
      .exactOptional(),
    SessionToken: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Token used to associate a specific build ID with the files uploaded using these credentials.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Temporary access credentials used for uploading game build files to Amazon GameLift. They are valid for a limited time. If they expire before you upload your game build, get a new set by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>.',
  })

export type AwsCredentials = z.infer<typeof AwsCredentialsSchema>

export const S3LocationSchema = z
  .object({
    Bucket: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              "<p>An Amazon S3 bucket identifier. Thename of the S3 bucket.</p> <note> <p>Amazon GameLift doesn't support uploading from Amazon S3 buckets with names that contain a dot (.).</p> </note>",
          }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the zip file that contains the build files or script files. ',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access the S3 bucket.',
          }),
      )
      .exactOptional(),
    ObjectVersion: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The version of the file, if object versioning is turned on for the bucket. Amazon GameLift uses this information when retrieving files from an S3 bucket that you own. Use this parameter to specify a specific version of the file. If not set, the latest version of the file is retrieved. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The location in Amazon S3 where build or script files are stored for access by Amazon GameLift.',
  })

export type S3Location = z.infer<typeof S3LocationSchema>

export const CreateBuildOutputSchema = z.object({
  Build: z
    .intersection(
      BuildSchema,
      z
        .any()
        .meta({
          description:
            'The newly created build resource, including a unique build IDs and status. ',
        }),
    )
    .exactOptional(),
  UploadCredentials: z
    .intersection(
      AwsCredentialsSchema,
      z
        .any()
        .meta({
          description:
            'This element is returned only when the operation is called without a storage location. It contains credentials to use when you are uploading a build file to an Amazon S3 bucket that is owned by Amazon GameLift. Credentials have a limited life span. To refresh these credentials, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RequestUploadCredentials.html">RequestUploadCredentials</a>. ',
        }),
    )
    .exactOptional(),
  StorageLocation: z
    .intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'Amazon S3 location for your game build file, including bucket name and key.',
        }),
    )
    .exactOptional(),
})

export type CreateBuildOutput = z.infer<typeof CreateBuildOutputSchema>

export const CreateBuildInputSchema = z.object({
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive label associated with a build. Build names don't need to be unique. You can change this value later. ",
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique. You can change this value later. ",
        }),
    )
    .exactOptional(),
  StorageLocation: z
    .intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information indicating where your game build files are stored. Use this parameter only when creating a build with files stored in an Amazon S3 bucket that you own. The storage location must specify an Amazon S3 bucket name and key. The location must also specify a role ARN that you set up to allow Amazon GameLift to access your Amazon S3 bucket. The S3 bucket and your new build must be in the same Region.</p> <p>If a <code>StorageLocation</code> is specified, the size of your file can be found in your Amazon S3 bucket. Amazon GameLift will report a <code>SizeOnDisk</code> of 0. </p>',
        }),
    )
    .exactOptional(),
  OperatingSystem: z
    .intersection(
      OperatingSystemSchema,
      z
        .any()
        .meta({
          description:
            "The operating system that you built the game server binaries to run on. This value determines the type of fleet resources that you can use for this build. If your game build contains multiple executables, they all must run on the same operating system. If an operating system isn't specified when creating a build, Amazon GameLift uses the default value (WINDOWS_2012). This value can't be changed later.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new build resource. Tags are developer defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
        }),
    )
    .exactOptional(),
  ServerSdkVersion: z
    .intersection(
      ServerSdkVersionSchema,
      z
        .any()
        .meta({
          description:
            'A server SDK version you used when integrating your game server build with Amazon GameLift. For more information see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/integration-custom-intro.html">Integrate games with custom game servers</a>. By default Amazon GameLift sets this value to <code>4.0.2</code>.',
        }),
    )
    .exactOptional(),
})

export type CreateBuildInput = z.infer<typeof CreateBuildInputSchema>

export const FleetArnSchema = z.string().regex(/^arn:.*:fleet\/fleet-\S+/)

export type FleetArn = z.infer<typeof FleetArnSchema>

export const FleetTypeSchema = z.enum(['ON_DEMAND', 'SPOT'])

export type FleetType = z.infer<typeof FleetTypeSchema>

export const EC2InstanceTypeSchema = z.enum([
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

export type EC2InstanceType = z.infer<typeof EC2InstanceTypeSchema>

export const FleetStatusSchema = z.enum([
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

export type FleetStatus = z.infer<typeof FleetStatusSchema>

export const ScriptIdSchema = z.string().regex(/^script-\S+/)

export type ScriptId = z.infer<typeof ScriptIdSchema>

export const ScriptArnSchema = z.string().regex(/^arn:.*:script\/script-\S+/)

export type ScriptArn = z.infer<typeof ScriptArnSchema>

export const LaunchPathStringModelSchema = z
  .string()
  .regex(/[A-Za-z0-9_:.+\/\\\- ]+/)
  .min(1)
  .max(1024)

export type LaunchPathStringModel = z.infer<typeof LaunchPathStringModelSchema>

export const LaunchParametersStringModelSchema = z
  .string()
  .regex(/[A-Za-z0-9_:.+\/\\\- =@;{},?'\[\]"]+/)
  .min(1)
  .max(1024)

export type LaunchParametersStringModel = z.infer<typeof LaunchParametersStringModelSchema>

export const ProtectionPolicySchema = z.enum(['NoProtection', 'FullProtection'])

export type ProtectionPolicy = z.infer<typeof ProtectionPolicySchema>

export const WholeNumberSchema = z.int().min(0)

export type WholeNumber = z.infer<typeof WholeNumberSchema>

export const ResourceCreationLimitPolicySchema = z
  .object({
    NewGameSessionsPerCreator: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
          }),
      )
      .exactOptional(),
    PolicyPeriodInMinutes: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description: 'The time span used in evaluating the resource creation limit policy. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A policy that puts limits on the number of game sessions that a player can create within a specified span of time. With this policy, you can control players' ability to consume available resources.</p> <p>The policy is evaluated when a player tries to create a new game session. On receiving a <code>CreateGameSession</code> request, Amazon GameLift checks that the player (identified by <code>CreatorId</code>) has created fewer than game session limit in the specified time period.</p>",
  })

export type ResourceCreationLimitPolicy = z.infer<typeof ResourceCreationLimitPolicySchema>

export const MetricGroupSchema = z.string().min(1).max(255)

export type MetricGroup = z.infer<typeof MetricGroupSchema>

export const MetricGroupListSchema = z.array(MetricGroupSchema).max(1)

export type MetricGroupList = z.infer<typeof MetricGroupListSchema>

export const FleetActionSchema = z.literal('AUTO_SCALING')

export type FleetAction = z.infer<typeof FleetActionSchema>

export const FleetActionListSchema = z.array(FleetActionSchema).length(1)

export type FleetActionList = z.infer<typeof FleetActionListSchema>

export const CertificateTypeSchema = z.enum(['DISABLED', 'GENERATED'])

export type CertificateType = z.infer<typeof CertificateTypeSchema>

export const CertificateConfigurationSchema = z
  .object({
    CertificateType: z.intersection(
      CertificateTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether a TLS/SSL certificate is generated for a fleet. </p> <p>Valid values include: </p> <ul> <li> <p> <b>GENERATED</b> - Generate a TLS/SSL certificate for this fleet.</p> </li> <li> <p> <b>DISABLED</b> - (default) Do not generate a TLS/SSL certificate for this fleet. </p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'Determines whether a TLS/SSL certificate is generated for a fleet. This feature must be enabled when creating the fleet. All instances in a fleet share the same certificate. The certificate can be retrieved by calling the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-serversdk.html">Amazon GameLift Server SDK</a> operation <code>GetInstanceCertificate</code>. ',
  })

export type CertificateConfiguration = z.infer<typeof CertificateConfigurationSchema>

export const ComputeTypeSchema = z.enum(['EC2', 'ANYWHERE'])

export type ComputeType = z.infer<typeof ComputeTypeSchema>

export const NonNegativeLimitedLengthDoubleSchema = z
  .string()
  .regex(/^\d{1,5}(?:\.\d{1,5})?$/)
  .min(1)
  .max(11)

export type NonNegativeLimitedLengthDouble = z.infer<typeof NonNegativeLimitedLengthDoubleSchema>

export const AnywhereConfigurationSchema = z
  .object({
    Cost: z.intersection(
      NonNegativeLimitedLengthDoubleSchema,
      z
        .any()
        .meta({
          description:
            'The cost to run your fleet per hour. Amazon GameLift uses the provided cost of your fleet to balance usage in queues. For more information about queues, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-intro.html">Setting up queues</a> in the <i>Amazon GameLift Developer Guide</i>.',
        }),
    ),
  })
  .meta({ description: 'Amazon GameLift Anywhere configuration options for your Anywhere fleets.' })

export type AnywhereConfiguration = z.infer<typeof AnywhereConfigurationSchema>

export const FleetAttributesSchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z.any().meta({ description: 'A unique identifier for the fleet.' }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. In a GameLift fleet ARN, the resource ID matches the <code>FleetId</code> value.',
          }),
      )
      .exactOptional(),
    FleetType: z
      .intersection(
        FleetTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
          }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 instance type that determines the computing resources of each instance in the fleet. Instance type defines the CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z.any().meta({ description: 'A human-readable description of the fleet.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    TerminationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FleetStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Current status of the fleet. Possible fleet statuses include the following:</p> <ul> <li> <p> <b>NEW</b> -- A new fleet has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet no longer exists.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    BuildId: z
      .intersection(
        BuildIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the build resource that is deployed on instances in this fleet.',
          }),
      )
      .exactOptional(),
    BuildArn: z
      .intersection(
        BuildArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the Amazon GameLift build resource that is deployed on instances in this fleet. In a GameLift build ARN, the resource ID matches the <code>BuildId</code> value.',
          }),
      )
      .exactOptional(),
    ScriptId: z
      .intersection(
        ScriptIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the Realtime script resource that is deployed on instances in this fleet.',
          }),
      )
      .exactOptional(),
    ScriptArn: z
      .intersection(
        ScriptArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift script resource that is deployed on instances in this fleet. In a GameLift script ARN, the resource ID matches the <code>ScriptId</code> value.',
          }),
      )
      .exactOptional(),
    ServerLaunchPath: z
      .intersection(
        LaunchPathStringModelSchema,
        z
          .any()
          .meta({
            description:
              ' <b>This parameter is no longer used.</b> Server launch paths are now defined using the fleet\'s <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/RuntimeConfiguration.html">RuntimeConfiguration</a> . Requests that use this parameter instead continue to be valid.',
          }),
      )
      .exactOptional(),
    ServerLaunchParameters: z
      .intersection(
        LaunchParametersStringModelSchema,
        z
          .any()
          .meta({
            description:
              " <b>This parameter is no longer used.</b> Server launch parameters are now defined using the fleet's runtime configuration . Requests that use this parameter instead continue to be valid.",
          }),
      )
      .exactOptional(),
    LogPaths: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>This parameter is no longer used.</b> Game session log paths are now defined using the Amazon GameLift server API <code>ProcessReady()</code> <code>logParameters</code>. See more information in the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api-ref.html#gamelift-sdk-server-api-ref-dataypes-process">Server API Reference</a>. ',
          }),
      )
      .exactOptional(),
    NewGameSessionProtectionPolicy: z
      .intersection(
        ProtectionPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of game session protection to set on all new instances that are started in the fleet.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z
          .any()
          .meta({
            description:
              "The operating system of the fleet's computing resources. A fleet's operating system is determined by the OS of the build or script that is deployed on this fleet.",
          }),
      )
      .exactOptional(),
    ResourceCreationLimitPolicy: ResourceCreationLimitPolicySchema.exactOptional(),
    MetricGroups: z
      .intersection(
        MetricGroupListSchema,
        z
          .any()
          .meta({
            description:
              'Name of a metric group that metrics for this fleet are added to. In Amazon CloudWatch, you can view aggregated metrics for fleets that are in a metric group. A fleet can be included in only one metric group at a time.',
          }),
      )
      .exactOptional(),
    StoppedActions: z
      .intersection(
        FleetActionListSchema,
        z
          .any()
          .meta({
            description:
              'A list of fleet activity that has been suspended using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html">StopFleetActions</a> . This includes fleet auto-scaling.',
          }),
      )
      .exactOptional(),
    InstanceRoleArn: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>.',
          }),
      )
      .exactOptional(),
    CertificateConfiguration: CertificateConfigurationSchema.exactOptional(),
    ComputeType: z
      .intersection(
        ComputeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift.',
          }),
      )
      .exactOptional(),
    AnywhereConfiguration: AnywhereConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a Amazon GameLift fleet of game hosting resources.</p> <p> <b>Related actions</b> </p>',
  })

export type FleetAttributes = z.infer<typeof FleetAttributesSchema>

export const LocationStringModelSchema = z
  .string()
  .regex(/^[A-Za-z0-9\-]+/)
  .min(1)
  .max(64)

export type LocationStringModel = z.infer<typeof LocationStringModelSchema>

export const LocationStateSchema = z
  .object({
    Location: z
      .intersection(
        LocationStringModelSchema,
        z
          .any()
          .meta({
            description:
              'The fleet location, expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        FleetStatusSchema,
        z.any().meta({ description: 'The life-cycle status of a fleet location. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A fleet location and its life-cycle state. A location state object might be used to describe a fleet's remote location or home Region. Life-cycle state tracks the progress of launching the first instance in a new location and preparing it for game hosting, and then removing all instances and deleting the location from the fleet.</p> <ul> <li> <p> <b>NEW</b> -- A new fleet location has been defined and desired instances is set to 1. </p> </li> <li> <p> <b>DOWNLOADING/VALIDATING/BUILDING/ACTIVATING</b> -- Amazon GameLift is setting up the new fleet location, creating new instances with the game build or Realtime script and starting server processes.</p> </li> <li> <p> <b>ACTIVE</b> -- Hosts can now accept game sessions.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred when downloading, validating, building, or activating the fleet location.</p> </li> <li> <p> <b>DELETING</b> -- Hosts are responding to a delete fleet location request.</p> </li> <li> <p> <b>TERMINATED</b> -- The fleet location no longer exists.</p> </li> <li> <p> <b>NOT_FOUND</b> -- The fleet location was not found. This could be because the custom location was removed or not created. </p> </li> </ul>",
  })

export type LocationState = z.infer<typeof LocationStateSchema>

export const LocationStateListSchema = z.array(LocationStateSchema)

export type LocationStateList = z.infer<typeof LocationStateListSchema>

export const CreateFleetOutputSchema = z.object({
  FleetAttributes: z
    .intersection(
      FleetAttributesSchema,
      z
        .any()
        .meta({
          description:
            'The properties for the new fleet, including the current status. All fleets are placed in <code>NEW</code> status on creation. ',
        }),
    )
    .exactOptional(),
  LocationStates: z
    .intersection(
      LocationStateListSchema,
      z
        .any()
        .meta({
          description:
            "The fleet's locations and life-cycle status of each location. For new fleets, the status of all locations is set to <code>NEW</code>. During fleet creation, Amazon GameLift updates each location status as instances are deployed there and prepared for game hosting. This list includes an entry for the fleet's home Region. For fleets with no remote locations, only one entry, representing the home Region, is returned.",
        }),
    )
    .exactOptional(),
})

export type CreateFleetOutput = z.infer<typeof CreateFleetOutputSchema>

export const BuildIdOrArnSchema = z.string().regex(/^build-\S+|^arn:.*:build\/build-\S+/)

export type BuildIdOrArn = z.infer<typeof BuildIdOrArnSchema>

export const ScriptIdOrArnSchema = z.string().regex(/^script-\S+|^arn:.*:script\/script-\S+/)

export type ScriptIdOrArn = z.infer<typeof ScriptIdOrArnSchema>

export const PortNumberSchema = z.int().min(1).max(60000)

export type PortNumber = z.infer<typeof PortNumberSchema>

export const NonBlankStringSchema = z.string().regex(/[^\s]+/)

export type NonBlankString = z.infer<typeof NonBlankStringSchema>

export const IpProtocolSchema = z.enum(['TCP', 'UDP'])

export type IpProtocol = z.infer<typeof IpProtocolSchema>

export const IpPermissionSchema = z
  .object({
    FromPort: z.intersection(
      PortNumberSchema,
      z
        .any()
        .meta({
          description:
            '<p>A starting value for a range of allowed port numbers.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
        }),
    ),
    ToPort: z.intersection(
      PortNumberSchema,
      z
        .any()
        .meta({
          description:
            '<p>An ending value for a range of allowed port numbers. Port numbers are end-inclusive. This value must be equal to or greater than <code>FromPort</code>.</p> <p>For fleets using Linux builds, only ports <code>22</code> and <code>1026-60000</code> are valid.</p> <p>For fleets using Windows builds, only ports <code>1026-60000</code> are valid.</p>',
        }),
    ),
    IpRange: z.intersection(
      NonBlankStringSchema,
      z
        .any()
        .meta({
          description:
            'A range of allowed IP addresses. This value must be expressed in CIDR notation. Example: "<code>000.000.000.000/[subnet mask]</code>" or optionally the shortened version "<code>0.0.0.0/[subnet mask]</code>".',
        }),
    ),
    Protocol: z.intersection(
      IpProtocolSchema,
      z.any().meta({ description: 'The network communication protocol used by the fleet.' }),
    ),
  })
  .meta({
    description:
      "A range of IP addresses and port settings that allow inbound traffic to connect to server processes on an instance in a fleet. New game sessions are assigned an IP address/port number combination, which must fall into the fleet's allowed ranges. Fleets with custom game builds must have permissions explicitly set. For Realtime Servers fleets, Amazon GameLift automatically opens two port ranges, one for TCP messaging and one for UDP.",
  })

export type IpPermission = z.infer<typeof IpPermissionSchema>

export const IpPermissionsListSchema = z.array(IpPermissionSchema).max(50)

export type IpPermissionsList = z.infer<typeof IpPermissionsListSchema>

export const PositiveIntegerSchema = z.int().min(1)

export type PositiveInteger = z.infer<typeof PositiveIntegerSchema>

export const ServerProcessSchema = z
  .object({
    LaunchPath: z.intersection(
      LaunchPathStringModelSchema,
      z
        .any()
        .meta({
          description:
            '<p>The location of a game build executable or the Realtime script file that contains the <code>Init()</code> function. Game builds and Realtime scripts are installed on instances at the root: </p> <ul> <li> <p>Windows (custom game builds only): <code>C:\\game</code>. Example: "<code>C:\\game\\MyGame\\server.exe</code>" </p> </li> <li> <p>Linux: <code>/local/game</code>. Examples: "<code>/local/game/MyGame/server.exe</code>" or "<code>/local/game/MyRealtimeScript.js</code>"</p> </li> </ul>',
        }),
    ),
    Parameters: z
      .intersection(
        LaunchParametersStringModelSchema,
        z
          .any()
          .meta({
            description:
              'An optional list of parameters to pass to the server executable or Realtime script on launch.',
          }),
      )
      .exactOptional(),
    ConcurrentExecutions: z.intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of server processes using this configuration that run concurrently on each instance.',
        }),
    ),
  })
  .meta({
    description:
      "A set of instructions for launching server processes on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Server process configurations are part of a fleet's runtime configuration.",
  })

export type ServerProcess = z.infer<typeof ServerProcessSchema>

export const ServerProcessListSchema = z.array(ServerProcessSchema).min(1).max(50)

export type ServerProcessList = z.infer<typeof ServerProcessListSchema>

export const MaxConcurrentGameSessionActivationsSchema = z.int().min(1).max(2147483647)

export type MaxConcurrentGameSessionActivations = z.infer<
  typeof MaxConcurrentGameSessionActivationsSchema
>

export const GameSessionActivationTimeoutSecondsSchema = z.int().min(1).max(600)

export type GameSessionActivationTimeoutSeconds = z.infer<
  typeof GameSessionActivationTimeoutSecondsSchema
>

export const RuntimeConfigurationSchema = z
  .object({
    ServerProcesses: z
      .intersection(
        ServerProcessListSchema,
        z
          .any()
          .meta({
            description:
              'A collection of server process configurations that identify what server processes to run on each instance in a fleet.',
          }),
      )
      .exactOptional(),
    MaxConcurrentGameSessionActivations: z
      .intersection(
        MaxConcurrentGameSessionActivationsSchema,
        z
          .any()
          .meta({
            description:
              'The number of game sessions in status <code>ACTIVATING</code> to allow on an instance. This setting limits the instance resources that can be used for new game activations at any one time.',
          }),
      )
      .exactOptional(),
    GameSessionActivationTimeoutSeconds: z
      .intersection(
        GameSessionActivationTimeoutSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of time (in seconds) allowed to launch a new game session and have it report ready to host players. During this time, the game session is in status <code>ACTIVATING</code>. If the game session does not become active before the timeout, it is ended and the game session status is changed to <code>TERMINATED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A collection of server process configurations that describe the set of processes to run on each instance in a fleet. Server processes run either an executable in a custom game build or a Realtime Servers script. Amazon GameLift launches the configured processes, manages their life cycle, and replaces them as needed. Each instance checks regularly for an updated runtime configuration. </p> <p>A Amazon GameLift instance is limited to 50 processes running concurrently. To calculate the total number of processes in a runtime configuration, add the values of the <code>ConcurrentExecutions</code> parameter for each server process. Learn more about <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-multiprocess.html"> Running Multiple Processes on a Fleet</a>.</p>',
  })

export type RuntimeConfiguration = z.infer<typeof RuntimeConfigurationSchema>

export const LocationConfigurationSchema = z
  .object({
    Location: z.intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description: 'An Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        }),
    ),
  })
  .meta({
    description:
      'A remote location where a multi-location fleet can deploy game servers for game hosting. ',
  })

export type LocationConfiguration = z.infer<typeof LocationConfigurationSchema>

export const LocationConfigurationListSchema = z.array(LocationConfigurationSchema).min(1).max(100)

export type LocationConfigurationList = z.infer<typeof LocationConfigurationListSchema>

export const CreateFleetInputSchema = z.object({
  Name: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
      }),
  ),
  Description: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z.any().meta({ description: 'A description for the fleet.' }),
    )
    .exactOptional(),
  BuildId: z
    .intersection(
      BuildIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for a custom game server build to be deployed on fleet instances. You can use either the build ID or ARN. The build must be uploaded to Amazon GameLift and in <code>READY</code> status. This fleet property cannot be changed later.',
        }),
    )
    .exactOptional(),
  ScriptId: z
    .intersection(
      ScriptIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for a Realtime configuration script to be deployed on fleet instances. You can use either the script ID or ARN. Scripts must be uploaded to Amazon GameLift prior to creating the fleet. This fleet property cannot be changed later.',
        }),
    )
    .exactOptional(),
  ServerLaunchPath: z
    .intersection(
      LaunchPathStringModelSchema,
      z
        .any()
        .meta({
          description:
            ' <b>This parameter is no longer used.</b> Specify a server launch path using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
        }),
    )
    .exactOptional(),
  ServerLaunchParameters: z
    .intersection(
      LaunchParametersStringModelSchema,
      z
        .any()
        .meta({
          description:
            ' <b>This parameter is no longer used.</b> Specify server launch parameters using the <code>RuntimeConfiguration</code> parameter. Requests that use this parameter instead continue to be valid.',
        }),
    )
    .exactOptional(),
  LogPaths: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            ' <b>This parameter is no longer used.</b> To specify where Amazon GameLift should store log files once a server process shuts down, use the Amazon GameLift server API <code>ProcessReady()</code> and specify one or more directory paths in <code>logParameters</code>. For more information, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-initialize">Initialize the server process</a> in the <i>Amazon GameLift Developer Guide</i>. ',
        }),
    )
    .exactOptional(),
  EC2InstanceType: z
    .intersection(
      EC2InstanceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon GameLift-supported Amazon EC2 instance type to use for all fleet instances. Instance type determines the computing resources that will be used to host your game servers, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions of Amazon EC2 instance types.',
        }),
    )
    .exactOptional(),
  EC2InboundPermissions: z
    .intersection(
      IpPermissionsListSchema,
      z
        .any()
        .meta({
          description:
            'The allowed IP address ranges and port settings that allow inbound traffic to access game sessions on this fleet. If the fleet is hosting a custom game build, this property must be set before players can connect to game sessions. For Realtime Servers fleets, Amazon GameLift automatically sets TCP and UDP ranges. ',
        }),
    )
    .exactOptional(),
  NewGameSessionProtectionPolicy: z
    .intersection(
      ProtectionPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The status of termination protection for active game sessions on the fleet. By default, this property is set to <code>NoProtection</code>. You can also set game session protection for an individual game session by calling <a href="gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a>.</p> <ul> <li> <p> <b>NoProtection</b> - Game sessions can be terminated during active gameplay as a result of a scale-down event. </p> </li> <li> <p> <b>FullProtection</b> - Game sessions in <code>ACTIVE</code> status cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  RuntimeConfiguration: z
    .intersection(
      RuntimeConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Instructions for how to launch and maintain server processes on instances in the fleet. The runtime configuration defines one or more server process configurations, each identifying a build executable or Realtime script file and the number of processes of that type to run concurrently. </p> <note> <p>The <code>RuntimeConfiguration</code> parameter is required unless the fleet is being configured using the older parameters <code>ServerLaunchPath</code> and <code>ServerLaunchParameters</code>, which are still supported for backward compatibility.</p> </note>',
        }),
    )
    .exactOptional(),
  ResourceCreationLimitPolicy: z
    .intersection(
      ResourceCreationLimitPolicySchema,
      z
        .any()
        .meta({
          description:
            'A policy that limits the number of game sessions that an individual player can create on instances in this fleet within a specified span of time.',
        }),
    )
    .exactOptional(),
  MetricGroups: z
    .intersection(
      MetricGroupListSchema,
      z
        .any()
        .meta({
          description:
            'The name of an Amazon Web Services CloudWatch metric group to add this fleet to. A metric group is used to aggregate the metrics for multiple fleets. You can specify an existing metric group name or set a new name to create a new metric group. A fleet can be included in only one metric group at a time. ',
        }),
    )
    .exactOptional(),
  PeerVpcAwsAccountId: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'Used when peering your Amazon GameLift fleet with a VPC, the unique identifier for the Amazon Web Services account that owns the VPC. You can find your account ID in the Amazon Web Services Management Console under account settings. ',
        }),
    )
    .exactOptional(),
  PeerVpcId: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
        }),
    )
    .exactOptional(),
  FleetType: z
    .intersection(
      FleetTypeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to use On-Demand or Spot instances for this fleet. By default, this property is set to <code>ON_DEMAND</code>. Learn more about when to use <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-ec2-instances.html#gamelift-ec2-instances-spot"> On-Demand versus Spot Instances</a>. This property cannot be changed after the fleet is created.',
        }),
    )
    .exactOptional(),
  InstanceRoleArn: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for an IAM role that manages access to your Amazon Web Services services. With an instance role ARN set, any application that runs on an instance in this fleet can assume the role, including install scripts, server processes, and daemons (background processes). Create a role or look up a role\'s ARN by using the <a href="https://console.aws.amazon.com/iam/">IAM dashboard</a> in the Amazon Web Services Management Console. Learn more about using on-box credentials for your game servers at <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-resources.html"> Access external resources from a game server</a>. This property cannot be changed after the fleet is created.',
        }),
    )
    .exactOptional(),
  CertificateConfiguration: z
    .intersection(
      CertificateConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Prompts Amazon GameLift to generate a TLS/SSL certificate for the fleet. Amazon GameLift uses the certificates to encrypt traffic between game clients and the game servers running on Amazon GameLift. By default, the <code>CertificateConfiguration</code> is <code>DISABLED</code>. You can\'t change this property after you create the fleet. </p> <p>Certificate Manager (ACM) certificates expire after 13 months. Certificate expiration can cause fleets to fail, preventing players from connecting to instances in the fleet. We recommend you replace fleets before 13 months, consider using fleet aliases for a smooth transition.</p> <note> <p>ACM isn\'t available in all Amazon Web Services regions. A fleet creation request with certificate generation enabled in an unsupported Region, fails with a 4xx error. For more information about the supported Regions, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-regions.html">Supported Regions</a> in the <i>Certificate Manager User Guide</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  Locations: z
    .intersection(
      LocationConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A set of remote locations to deploy additional instances to and manage as part of the fleet. This parameter can only be used when creating fleets in Amazon Web Services Regions that support multiple locations. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. To create a fleet with instances in the home Region only, don't use this parameter. </p> <p>To use this parameter, Amazon GameLift requires you to use your home location in the request.</p>",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new fleet resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
    )
    .exactOptional(),
  ComputeType: z
    .intersection(
      ComputeTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of compute resource used to host your game servers. You can use your own compute resources with Amazon GameLift Anywhere or use Amazon EC2 instances with managed Amazon GameLift. By default, this property is set to <code>EC2</code>.',
        }),
    )
    .exactOptional(),
  AnywhereConfiguration: z
    .intersection(
      AnywhereConfigurationSchema,
      z.any().meta({ description: 'Amazon GameLift Anywhere configuration options.' }),
    )
    .exactOptional(),
})

export type CreateFleetInput = z.infer<typeof CreateFleetInputSchema>

export const FleetIdOrArnSchema = z.string().regex(/^fleet-\S+|^arn:.*:fleet\/fleet-\S+/)

export type FleetIdOrArn = z.infer<typeof FleetIdOrArnSchema>

export const CreateFleetLocationsOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description: 'A unique identifier for the fleet that was updated with new locations.',
        }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
        }),
    )
    .exactOptional(),
  LocationStates: z
    .intersection(
      LocationStateListSchema,
      z
        .any()
        .meta({
          description:
            "The remote locations that are being added to the fleet, and the life-cycle status of each location. For new locations, the status is set to <code>NEW</code>. During location creation, Amazon GameLift updates each location's status as instances are deployed there and prepared for game hosting. This list does not include the fleet home Region or any remote locations that were already added to the fleet.",
        }),
    )
    .exactOptional(),
})

export type CreateFleetLocationsOutput = z.infer<typeof CreateFleetLocationsOutputSchema>

export const CreateFleetLocationsInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to add locations to. You can use either the fleet ID or ARN value.',
      }),
  ),
  Locations: z.intersection(
    LocationConfigurationListSchema,
    z
      .any()
      .meta({
        description:
          'A list of locations to deploy additional instances to and manage as part of the fleet. You can add any Amazon GameLift-supported Amazon Web Services Region as a remote location, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
      }),
  ),
})

export type CreateFleetLocationsInput = z.infer<typeof CreateFleetLocationsInputSchema>

export const InvalidFleetStatusExceptionSchema = z.any()

export type InvalidFleetStatusException = z.infer<typeof InvalidFleetStatusExceptionSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/^arn:.*:role\/[\w+=,.@-]+/)
  .min(1)
  .max(256)

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const GameServerGroupInstanceTypeSchema = z.enum([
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

export type GameServerGroupInstanceType = z.infer<typeof GameServerGroupInstanceTypeSchema>

export const WeightedCapacitySchema = z
  .string()
  .regex(/^[\u0031-\u0039][\u0030-\u0039]{0,2}$/)
  .min(1)
  .max(3)

export type WeightedCapacity = z.infer<typeof WeightedCapacitySchema>

export const InstanceDefinitionSchema = z
  .object({
    InstanceType: z.intersection(
      GameServerGroupInstanceTypeSchema,
      z.any().meta({ description: 'An Amazon EC2 instance type designation.' }),
    ),
    WeightedCapacity: z
      .intersection(
        WeightedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'Instance weighting that indicates how much this instance type contributes to the total capacity of a game server group. Instance weights are used by Amazon GameLift FleetIQ to calculate the instance type\'s cost per unit hour and better identify the most cost-effective options. For detailed information on weighting instance capacity, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html">Instance Weighting</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. Default value is "1".',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An allowed instance type for a game server group. All game server groups must have at least two instance types defined for it. Amazon GameLift FleetIQ periodically evaluates each defined instance type for viability. It then updates the Auto Scaling group with the list of viable instance types.</p>',
  })

export type InstanceDefinition = z.infer<typeof InstanceDefinitionSchema>

export const InstanceDefinitionsSchema = z.array(InstanceDefinitionSchema).min(2).max(20)

export type InstanceDefinitions = z.infer<typeof InstanceDefinitionsSchema>

export const BalancingStrategySchema = z.enum(['SPOT_ONLY', 'SPOT_PREFERRED', 'ON_DEMAND_ONLY'])

export type BalancingStrategy = z.infer<typeof BalancingStrategySchema>

export const GameServerProtectionPolicySchema = z.enum(['NO_PROTECTION', 'FULL_PROTECTION'])

export type GameServerProtectionPolicy = z.infer<typeof GameServerProtectionPolicySchema>

export const AutoScalingGroupArnSchema = z.string().min(0).max(256)

export type AutoScalingGroupArn = z.infer<typeof AutoScalingGroupArnSchema>

export const GameServerGroupStatusSchema = z.enum([
  'NEW',
  'ACTIVATING',
  'ACTIVE',
  'DELETE_SCHEDULED',
  'DELETING',
  'DELETED',
  'ERROR',
])

export type GameServerGroupStatus = z.infer<typeof GameServerGroupStatusSchema>

export const GameServerGroupActionSchema = z.literal('REPLACE_INSTANCE_TYPES')

export type GameServerGroupAction = z.infer<typeof GameServerGroupActionSchema>

export const GameServerGroupActionsSchema = z.array(GameServerGroupActionSchema).length(1)

export type GameServerGroupActions = z.infer<typeof GameServerGroupActionsSchema>

export const GameServerGroupSchema = z
  .object({
    GameServerGroupName: z
      .intersection(
        GameServerGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'A developer-defined identifier for the game server group. The name is unique for each Region in each Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    GameServerGroupArn: z
      .intersection(
        GameServerGroupArnSchema,
        z.any().meta({ description: 'A generated unique ID for the game server group.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
          }),
      )
      .exactOptional(),
    InstanceDefinitions: z
      .intersection(
        InstanceDefinitionsSchema,
        z
          .any()
          .meta({
            description:
              'The set of Amazon EC2 instance types that Amazon GameLift FleetIQ can use when balancing and automatically scaling instances in the corresponding Auto Scaling group. ',
          }),
      )
      .exactOptional(),
    BalancingStrategy: z
      .intersection(
        BalancingStrategySchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    GameServerProtectionPolicy: z
      .intersection(
        GameServerProtectionPolicySchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. ',
          }),
      )
      .exactOptional(),
    AutoScalingGroupArn: z
      .intersection(
        AutoScalingGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'A generated unique ID for the Amazon EC2 Auto Scaling group that is associated with this game server group.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        GameServerGroupStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The current status of the game server group. Possible statuses include:</p> <ul> <li> <p> <code>NEW</code> - Amazon GameLift FleetIQ has validated the <code>CreateGameServerGroup()</code> request. </p> </li> <li> <p> <code>ACTIVATING</code> - Amazon GameLift FleetIQ is setting up a game server group, which includes creating an Auto Scaling group in your Amazon Web Services account. </p> </li> <li> <p> <code>ACTIVE</code> - The game server group has been successfully created. </p> </li> <li> <p> <code>DELETE_SCHEDULED</code> - A request to delete the game server group has been received. </p> </li> <li> <p> <code>DELETING</code> - Amazon GameLift FleetIQ has received a valid <code>DeleteGameServerGroup()</code> request and is processing it. Amazon GameLift FleetIQ must first complete and release hosts before it deletes the Auto Scaling group and the game server group. </p> </li> <li> <p> <code>DELETED</code> - The game server group has been successfully deleted. </p> </li> <li> <p> <code>ERROR</code> - The asynchronous processes of activating or deleting a game server group has failed, resulting in an error state.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'Additional information about the current game server group status. This information might provide additional insight on groups that are in <code>ERROR</code> status.',
          }),
      )
      .exactOptional(),
    SuspendedActions: z
      .intersection(
        GameServerGroupActionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of activities that are currently suspended for this game server group. If this property is empty, all activities are occurring.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'A timestamp that indicates when this game server group was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Properties that describe a game server group resource. A game server group manages certain properties related to a corresponding Amazon EC2 Auto Scaling group. </p> <p>A game server group is created by a successful call to <code>CreateGameServerGroup</code> and deleted by calling <code>DeleteGameServerGroup</code>. Game server group activity can be temporarily suspended and resumed by calling <code>SuspendGameServerGroup</code> and <code>ResumeGameServerGroup</code>, respectively. </p>',
  })

export type GameServerGroup = z.infer<typeof GameServerGroupSchema>

export const CreateGameServerGroupOutputSchema = z.object({
  GameServerGroup: z
    .intersection(
      GameServerGroupSchema,
      z
        .any()
        .meta({
          description:
            "The newly created game server group object, including the new ARN value for the Amazon GameLift FleetIQ game server group and the object's status. The Amazon EC2 Auto Scaling group ARN is initially null, since the group has not yet been created. This value is added once the game server group status reaches <code>ACTIVE</code>. ",
        }),
    )
    .exactOptional(),
})

export type CreateGameServerGroupOutput = z.infer<typeof CreateGameServerGroupOutputSchema>

export const LaunchTemplateIdSchema = z.string().min(1).max(255)

export type LaunchTemplateId = z.infer<typeof LaunchTemplateIdSchema>

export const LaunchTemplateNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
  .min(3)
  .max(128)

export type LaunchTemplateName = z.infer<typeof LaunchTemplateNameSchema>

export const LaunchTemplateVersionSchema = z.string().min(1).max(128)

export type LaunchTemplateVersion = z.infer<typeof LaunchTemplateVersionSchema>

export const LaunchTemplateSpecificationSchema = z
  .object({
    LaunchTemplateId: z
      .intersection(
        LaunchTemplateIdSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for an existing Amazon EC2 launch template.' }),
      )
      .exactOptional(),
    LaunchTemplateName: z
      .intersection(
        LaunchTemplateNameSchema,
        z
          .any()
          .meta({
            description: 'A readable identifier for an existing Amazon EC2 launch template. ',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        LaunchTemplateVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the Amazon EC2 launch template to use. If no version is specified, the default version will be used. With Amazon EC2, you can specify a default version for a launch template. If none is set, the default is the first version created.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>An Amazon Elastic Compute Cloud launch template that contains configuration settings and game server code to be deployed to all instances in a game server group. The launch template is specified when creating a new game server group. </p>',
  })

export type LaunchTemplateSpecification = z.infer<typeof LaunchTemplateSpecificationSchema>

export const NonNegativeDoubleSchema = z.number().min(0)

export type NonNegativeDouble = z.infer<typeof NonNegativeDoubleSchema>

export const TargetTrackingConfigurationSchema = z
  .object({
    TargetValue: z.intersection(
      NonNegativeDoubleSchema,
      z
        .any()
        .meta({
          description:
            'Desired value to use with a game server group target-based scaling policy. ',
        }),
    ),
  })
  .meta({
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Settings for a target-based scaling policy as part of a <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_GameServerGroupAutoScalingPolicy.html">GameServerGroupAutoScalingPolicy</a> . These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. </p>',
  })

export type TargetTrackingConfiguration = z.infer<typeof TargetTrackingConfigurationSchema>

export const GameServerGroupAutoScalingPolicySchema = z
  .object({
    EstimatedInstanceWarmup: z
      .intersection(
        PositiveIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Length of time, in seconds, it takes for a new instance to start new game server processes and register with Amazon GameLift FleetIQ. Specifying a warm-up time can be useful, particularly with game servers that take a long time to start up, because it avoids prematurely starting new instances. ',
          }),
      )
      .exactOptional(),
    TargetTrackingConfiguration: z.intersection(
      TargetTrackingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Settings for a target-based scaling policy applied to Auto Scaling group. These settings are used to create a target-based policy that tracks the Amazon GameLift FleetIQ metric <code>"PercentUtilizedGameServers"</code> and specifies a target value for the metric. As player usage changes, the policy triggers to adjust the game server group capacity so that the metric returns to the target value. ',
        }),
    ),
  })
  .meta({
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p>Configuration settings for intelligent automatic scaling that uses target tracking. These settings are used to add an Auto Scaling policy when creating the corresponding Auto Scaling group. After the Auto Scaling group is created, all updates to Auto Scaling policies, including changing this policy and adding or removing other policies, is done directly on the Auto Scaling group. </p>',
  })

export type GameServerGroupAutoScalingPolicy = z.infer<
  typeof GameServerGroupAutoScalingPolicySchema
>

export const VpcSubnetSchema = z
  .string()
  .regex(/^subnet-[0-9a-z]+$/)
  .min(15)
  .max(24)

export type VpcSubnet = z.infer<typeof VpcSubnetSchema>

export const VpcSubnetsSchema = z.array(VpcSubnetSchema).min(1).max(20)

export type VpcSubnets = z.infer<typeof VpcSubnetsSchema>

export const CreateGameServerGroupInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameSchema,
    z
      .any()
      .meta({
        description:
          'An identifier for the new game server group. This value is used to generate unique ARN identifiers for the Amazon EC2 Auto Scaling group and the Amazon GameLift FleetIQ game server group. The name must be unique per Region per Amazon Web Services account.',
      }),
  ),
  RoleArn: z.intersection(
    IamRoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
      }),
  ),
  MinSize: z.intersection(
    WholeNumberSchema,
    z
      .any()
      .meta({
        description:
          'The minimum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and Amazon EC2 do not scale down the group below this minimum. In production, this value should be set to at least 1. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
      }),
  ),
  MaxSize: z.intersection(
    PositiveIntegerSchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of instances allowed in the Amazon EC2 Auto Scaling group. During automatic scaling events, Amazon GameLift FleetIQ and EC2 do not scale up the group above this maximum. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
      }),
  ),
  LaunchTemplate: z.intersection(
    LaunchTemplateSpecificationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon EC2 launch template that contains configuration settings and game server code to be deployed to all instances in the game server group. You can specify the template using either the template name or ID. For help with creating a launch template, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/create-launch-template.html">Creating a Launch Template for an Auto Scaling Group</a> in the <i>Amazon Elastic Compute Cloud Auto Scaling User Guide</i>. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.</p> <note> <p>If you specify network interfaces in your launch template, you must explicitly set the property <code>AssociatePublicIpAddress</code> to "true". If no network interface is specified in the launch template, Amazon GameLift FleetIQ uses your account\'s default VPC.</p> </note>',
      }),
  ),
  InstanceDefinitions: z.intersection(
    InstanceDefinitionsSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon EC2 instance types and sizes to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
      }),
  ),
  AutoScalingPolicy: z
    .intersection(
      GameServerGroupAutoScalingPolicySchema,
      z
        .any()
        .meta({
          description:
            'Configuration settings to define a scaling policy for the Auto Scaling group that is optimized for game hosting. The scaling policy uses the metric <code>"PercentUtilizedGameServers"</code> to maintain a buffer of idle game servers that can immediately accommodate new games and players. After the Auto Scaling group is created, update this value directly in the Auto Scaling group using the Amazon Web Services console or APIs.',
        }),
    )
    .exactOptional(),
  BalancingStrategy: z
    .intersection(
      BalancingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  GameServerProtectionPolicy: z
    .intersection(
      GameServerProtectionPolicySchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
        }),
    )
    .exactOptional(),
  VpcSubnets: z
    .intersection(
      VpcSubnetsSchema,
      z
        .any()
        .meta({
          description:
            "A list of virtual private cloud (VPC) subnets to use with instances in the game server group. By default, all Amazon GameLift FleetIQ-supported Availability Zones are used. You can use this parameter to specify VPCs that you've set up. This property cannot be updated after the game server group is created, and the corresponding Auto Scaling group will always use the property value that is set with this request, even if the Auto Scaling group is updated directly.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new game server group resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources is useful for resource management, access management, and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateGameServerGroupInput = z.infer<typeof CreateGameServerGroupInputSchema>

export const GameSessionStatusSchema = z.enum([
  'ACTIVE',
  'ACTIVATING',
  'TERMINATED',
  'TERMINATING',
  'ERROR',
])

export type GameSessionStatus = z.infer<typeof GameSessionStatusSchema>

export const GameSessionStatusReasonSchema = z.literal('INTERRUPTED')

export type GameSessionStatusReason = z.infer<typeof GameSessionStatusReasonSchema>

export const GamePropertyKeySchema = z.string().max(32)

export type GamePropertyKey = z.infer<typeof GamePropertyKeySchema>

export const GamePropertyValueSchema = z.string().max(96)

export type GamePropertyValue = z.infer<typeof GamePropertyValueSchema>

export const GamePropertySchema = z
  .object({
    Key: z.intersection(
      GamePropertyKeySchema,
      z.any().meta({ description: 'The game property identifier.' }),
    ),
    Value: z.intersection(
      GamePropertyValueSchema,
      z.any().meta({ description: 'The game property value.' }),
    ),
  })
  .meta({
    description:
      'Set of key-value pairs that contain information about a game session. When included in a game session request, these properties communicate details to be used when setting up the new game session. For example, a game property might specify a game mode, level, or map. Game properties are passed to the game server process when initiating a new game session. For more information, see the <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-client-api.html#gamelift-sdk-client-api-create"> Amazon GameLift Developer Guide</a>.',
  })

export type GameProperty = z.infer<typeof GamePropertySchema>

export const GamePropertyListSchema = z.array(GamePropertySchema).max(16)

export type GamePropertyList = z.infer<typeof GamePropertyListSchema>

export const IpAddressSchema = z
  .string()
  .regex(/^[0-9A-Fa-f\:\.]+/)
  .min(1)
  .max(128)

export type IpAddress = z.infer<typeof IpAddressSchema>

export const DnsNameSchema = z.string()

export type DnsName = z.infer<typeof DnsNameSchema>

export const PlayerSessionCreationPolicySchema = z.enum(['ACCEPT_ALL', 'DENY_ALL'])

export type PlayerSessionCreationPolicy = z.infer<typeof PlayerSessionCreationPolicySchema>

export const LargeGameSessionDataSchema = z.string().min(1).max(262144)

export type LargeGameSessionData = z.infer<typeof LargeGameSessionDataSchema>

export const MatchmakerDataSchema = z.string().min(1).max(390000)

export type MatchmakerData = z.infer<typeof MatchmakerDataSchema>

export const GameSessionSchema = z
  .object({
    GameSessionId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the game session. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label that is associated with a game session. Session names do not need to be unique.',
          }),
      )
      .exactOptional(),
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the fleet that the game session is running on.',
          }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that this game session is running on. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    TerminationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    CurrentPlayerSessionCount: z
      .intersection(
        WholeNumberSchema,
        z.any().meta({ description: 'Number of players currently in the game session.' }),
      )
      .exactOptional(),
    MaximumPlayerSessionCount: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of players that can be connected simultaneously to the game session.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        GameSessionStatusSchema,
        z
          .any()
          .meta({
            description:
              'Current status of the game session. A game session must have an <code>ACTIVE</code> status to have player sessions.',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        GameSessionStatusReasonSchema,
        z
          .any()
          .meta({
            description:
              'Provides additional information about game session status. <code>INTERRUPTED</code> indicates that the game session was hosted on a spot instance that was reclaimed, causing the active game session to be terminated.',
          }),
      )
      .exactOptional(),
    GameProperties: z
      .intersection(
        GamePropertyListSchema,
        z
          .any()
          .meta({
            description:
              'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        DnsNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          }),
      )
      .exactOptional(),
    PlayerSessionCreationPolicy: z
      .intersection(
        PlayerSessionCreationPolicySchema,
        z
          .any()
          .meta({
            description: 'Indicates whether or not the game session is accepting new players.',
          }),
      )
      .exactOptional(),
    CreatorId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for a player. This ID is used to enforce a resource protection policy (if one exists), that limits the number of game sessions a player can create.',
          }),
      )
      .exactOptional(),
    GameSessionData: z
      .intersection(
        LargeGameSessionDataSchema,
        z
          .any()
          .meta({
            description:
              'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          }),
      )
      .exactOptional(),
    MatchmakerData: z
      .intersection(
        MatchmakerDataSchema,
        z
          .any()
          .meta({
            description:
              'Information about the matchmaking process that was used to create the game session. It is in JSON syntax, formatted as a string. In addition the matchmaking configuration used, it contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>. Matchmaker data is useful when requesting match backfills, and is updated whenever new players are added during a successful backfill (see <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartMatchBackfill.html">StartMatchBackfill</a>). ',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationStringModelSchema,
        z
          .any()
          .meta({
            description:
              "The fleet location where the game session is running. This value might specify the fleet's home Region or a remote location. Location is expressed as an Amazon Web Services Region code such as <code>us-west-2</code>. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Properties describing a game session.</p> <p>A game session in ACTIVE status can host players. When a game session ends, its status is set to <code>TERMINATED</code>. </p> <p>Once the session ends, the game session object is retained for 30 days. This means you can reuse idempotency token values after this time. Game session logs are retained for 14 days.</p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type GameSession = z.infer<typeof GameSessionSchema>

export const CreateGameSessionOutputSchema = z.object({
  GameSession: z
    .intersection(
      GameSessionSchema,
      z.any().meta({ description: 'Object that describes the newly created game session record.' }),
    )
    .exactOptional(),
})

export type CreateGameSessionOutput = z.infer<typeof CreateGameSessionOutputSchema>

export const AliasIdOrArnSchema = z.string().regex(/^alias-\S+|^arn:.*:alias\/alias-\S+/)

export type AliasIdOrArn = z.infer<typeof AliasIdOrArnSchema>

export const IdStringModelSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+/)
  .min(1)
  .max(48)

export type IdStringModel = z.infer<typeof IdStringModelSchema>

export const CreateGameSessionInputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet to create a game session in. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
    )
    .exactOptional(),
  AliasId: z
    .intersection(
      AliasIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the alias associated with the fleet to create a game session in. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
    )
    .exactOptional(),
  MaximumPlayerSessionCount: z.intersection(
    WholeNumberSchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of players that can be connected simultaneously to the game session.',
      }),
  ),
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
    )
    .exactOptional(),
  GameProperties: z
    .intersection(
      GamePropertyListSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
    )
    .exactOptional(),
  CreatorId: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique identifier for a player or entity creating the game session. </p> <p>If you add a resource creation limit policy to a fleet, the <code>CreateGameSession</code> operation requires a <code>CreatorId</code>. Amazon GameLift limits the number of game session creation requests with the same <code>CreatorId</code> in a specified time period.</p> <p>If you your fleet doesn't have a resource creation limit policy and you provide a <code>CreatorId</code> in your <code>CreateGameSession</code> requests, Amazon GameLift limits requests to one request per <code>CreatorId</code> per second.</p> <p>To not limit <code>CreateGameSession</code> requests with the same <code>CreatorId</code>, don't provide a <code>CreatorId</code> in your <code>CreateGameSession</code> request.</p>",
        }),
    )
    .exactOptional(),
  GameSessionId: z
    .intersection(
      IdStringModelSchema,
      z
        .any()
        .meta({
          description:
            "<p> <i>This parameter is deprecated. Use <code>IdempotencyToken</code> instead.</i> </p> <p>Custom string that uniquely identifies a request for a new game session. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID.</p>",
        }),
    )
    .exactOptional(),
  IdempotencyToken: z
    .intersection(
      IdStringModelSchema,
      z
        .any()
        .meta({
          description:
            "Custom string that uniquely identifies the new game session request. This is useful for ensuring that game session requests with the same idempotency token are processed only once. Subsequent requests with the same string return the original <code>GameSession</code> object, with an updated status. Maximum token length is 48 characters. If provided, this string is included in the new game session's ID. A game session ARN has the following format: <code>arn:aws:gamelift:&lt;region&gt;::gamesession/&lt;fleet ID&gt;/&lt;custom ID string or idempotency token&gt;</code>. Idempotency tokens remain in use for 30 days after a game session has ended; game session objects are retained for this time period and then deleted.",
        }),
    )
    .exactOptional(),
  GameSessionData: z
    .intersection(
      LargeGameSessionDataSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            "A fleet's remote location to place the new game session in. If this parameter is not set, the new game session is placed in the fleet's home Region. Specify a remote location with an Amazon Web Services Region code such as <code>us-west-2</code>. ",
        }),
    )
    .exactOptional(),
})

export type CreateGameSessionInput = z.infer<typeof CreateGameSessionInputSchema>

export const TerminalRoutingStrategyExceptionSchema = z.any()

export type TerminalRoutingStrategyException = z.infer<
  typeof TerminalRoutingStrategyExceptionSchema
>

export const FleetCapacityExceededExceptionSchema = z.any()

export type FleetCapacityExceededException = z.infer<typeof FleetCapacityExceededExceptionSchema>

export const IdempotentParameterMismatchExceptionSchema = z.any()

export type IdempotentParameterMismatchException = z.infer<
  typeof IdempotentParameterMismatchExceptionSchema
>

export const GameSessionQueueNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+/)
  .min(1)
  .max(128)

export type GameSessionQueueName = z.infer<typeof GameSessionQueueNameSchema>

export const GameSessionQueueArnSchema = z
  .string()
  .regex(/^arn:.*:gamesessionqueue\/[a-zA-Z0-9-]+/)
  .min(1)
  .max(256)

export type GameSessionQueueArn = z.infer<typeof GameSessionQueueArnSchema>

export const PlayerLatencyPolicySchema = z
  .object({
    MaximumIndividualPlayerLatencyMilliseconds: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The maximum latency value that is allowed for any player, in milliseconds. All policies must have a value set for this property.',
          }),
      )
      .exactOptional(),
    PolicyDurationSeconds: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The length of time, in seconds, that the policy is enforced while placing a new game session. A null value for this property means that the policy is enforced until the queue times out.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Sets a latency cap for individual players when placing a game session. With a latency policy in force, a game session cannot be placed in a fleet location where a player reports latency higher than the cap. Latency policies are used only with placement request that provide player latency information. Player latency policies can be stacked to gradually relax latency requirements over time. ',
  })

export type PlayerLatencyPolicy = z.infer<typeof PlayerLatencyPolicySchema>

export const PlayerLatencyPolicyListSchema = z.array(PlayerLatencyPolicySchema)

export type PlayerLatencyPolicyList = z.infer<typeof PlayerLatencyPolicyListSchema>

export const ArnStringModelSchema = z
  .string()
  .regex(/[a-zA-Z0-9:\/-]+/)
  .min(1)
  .max(256)

export type ArnStringModel = z.infer<typeof ArnStringModelSchema>

export const GameSessionQueueDestinationSchema = z
  .object({
    DestinationArn: z
      .intersection(
        ArnStringModelSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that is assigned to fleet or fleet alias. ARNs, which include a fleet ID or alias ID and a Region name, provide a unique identifier across all Regions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A fleet or alias designated in a game session queue. Queues fulfill requests for new game sessions by placing a new game session on any of the queue's destinations. ",
  })

export type GameSessionQueueDestination = z.infer<typeof GameSessionQueueDestinationSchema>

export const GameSessionQueueDestinationListSchema = z.array(GameSessionQueueDestinationSchema)

export type GameSessionQueueDestinationList = z.infer<typeof GameSessionQueueDestinationListSchema>

export const LocationListSchema = z.array(LocationStringModelSchema).min(1).max(100)

export type LocationList = z.infer<typeof LocationListSchema>

export const FilterConfigurationSchema = z
  .object({
    AllowedLocations: z
      .intersection(
        LocationListSchema,
        z
          .any()
          .meta({
            description:
              ' A list of locations to allow game session placement in, in the form of Amazon Web Services Region codes such as <code>us-west-2</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of fleet locations where a game session queue can place new game sessions. You can use a filter to temporarily turn off placements for specific locations. For queues that have multi-location fleets, you can use a filter configuration allow placement with some, but not all of these locations.',
  })

export type FilterConfiguration = z.infer<typeof FilterConfigurationSchema>

export const PriorityTypeSchema = z.enum(['LATENCY', 'COST', 'DESTINATION', 'LOCATION'])

export type PriorityType = z.infer<typeof PriorityTypeSchema>

export const PriorityTypeListSchema = z.array(PriorityTypeSchema).min(1).max(4)

export type PriorityTypeList = z.infer<typeof PriorityTypeListSchema>

export const PriorityConfigurationSchema = z
  .object({
    PriorityOrder: z
      .intersection(
        PriorityTypeListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The recommended sequence to use when prioritizing where to place new game sessions. Each type can only be listed once.</p> <ul> <li> <p> <code>LATENCY</code> -- FleetIQ prioritizes locations where the average player latency (provided in each game session request) is lowest. </p> </li> <li> <p> <code>COST</code> -- FleetIQ prioritizes destinations with the lowest current hosting costs. Cost is evaluated based on the location, instance type, and fleet type (Spot or On-Demand) for each destination in the queue.</p> </li> <li> <p> <code>DESTINATION</code> -- FleetIQ prioritizes based on the order that destinations are listed in the queue configuration.</p> </li> <li> <p> <code>LOCATION</code> -- FleetIQ prioritizes based on the provided order of locations, as defined in <code>LocationOrder</code>. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LocationOrder: z
      .intersection(
        LocationListSchema,
        z
          .any()
          .meta({
            description:
              'The prioritization order to use for fleet locations, when the <code>PriorityOrder</code> property includes <code>LOCATION</code>. Locations are identified by Amazon Web Services Region codes such as <code>us-west-2</code>. Each location can only be listed once. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Custom prioritization settings for use by a game session queue when placing new game sessions with available game servers. When defined, this configuration replaces the default FleetIQ prioritization process, which is as follows:</p> <ul> <li> <p>If player latency data is included in a game session request, destinations and locations are prioritized first based on lowest average latency (1), then on lowest hosting cost (2), then on destination list order (3), and finally on location (alphabetical) (4). This approach ensures that the queue's top priority is to place game sessions where average player latency is lowest, and--if latency is the same--where the hosting cost is less, etc.</p> </li> <li> <p>If player latency data is not included, destinations and locations are prioritized first on destination list order (1), and then on location (alphabetical) (2). This approach ensures that the queue's top priority is to place game sessions on the first destination fleet listed. If that fleet has multiple locations, the game session is placed on the first location (when listed alphabetically).</p> </li> </ul> <p>Changing the priority order will affect how game sessions are placed.</p>",
  })

export type PriorityConfiguration = z.infer<typeof PriorityConfigurationSchema>

export const QueueCustomEventDataSchema = z
  .string()
  .regex(/[\s\S]*/)
  .min(0)
  .max(256)

export type QueueCustomEventData = z.infer<typeof QueueCustomEventDataSchema>

export const QueueSnsArnStringModelSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_-]*(\.fifo)?/)
  .min(0)
  .max(300)

export type QueueSnsArnStringModel = z.infer<typeof QueueSnsArnStringModelSchema>

export const GameSessionQueueSchema = z
  .object({
    Name: z
      .intersection(
        GameSessionQueueNameSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
          }),
      )
      .exactOptional(),
    GameSessionQueueArn: z
      .intersection(
        GameSessionQueueArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. In a Amazon GameLift game session queue ARN, the resource ID matches the <i>Name</i> value.',
          }),
      )
      .exactOptional(),
    TimeoutInSeconds: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
          }),
      )
      .exactOptional(),
    PlayerLatencyPolicies: z
      .intersection(
        PlayerLatencyPolicyListSchema,
        z
          .any()
          .meta({
            description:
              'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. ',
          }),
      )
      .exactOptional(),
    Destinations: z
      .intersection(
        GameSessionQueueDestinationListSchema,
        z
          .any()
          .meta({
            description:
              'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
          }),
      )
      .exactOptional(),
    FilterConfiguration: z
      .intersection(
        FilterConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
          }),
      )
      .exactOptional(),
    PriorityConfiguration: z
      .intersection(
        PriorityConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
          }),
      )
      .exactOptional(),
    CustomEventData: z
      .intersection(
        QueueCustomEventDataSchema,
        z
          .any()
          .meta({
            description:
              ' Information that is added to all events that are related to this game session queue.',
          }),
      )
      .exactOptional(),
    NotificationTarget: z
      .intersection(
        QueueSnsArnStringModelSchema,
        z
          .any()
          .meta({
            description:
              'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for a game session placement mechanism that processes requests for new game sessions. A queue can be used on its own or as part of a matchmaking solution.',
  })

export type GameSessionQueue = z.infer<typeof GameSessionQueueSchema>

export const CreateGameSessionQueueOutputSchema = z.object({
  GameSessionQueue: z
    .intersection(
      GameSessionQueueSchema,
      z
        .any()
        .meta({ description: 'An object that describes the newly created game session queue.' }),
    )
    .exactOptional(),
})

export type CreateGameSessionQueueOutput = z.infer<typeof CreateGameSessionQueueOutputSchema>

export const CreateGameSessionQueueInputSchema = z.object({
  Name: z.intersection(
    GameSessionQueueNameSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
      }),
  ),
  TimeoutInSeconds: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
        }),
    )
    .exactOptional(),
  PlayerLatencyPolicies: z
    .intersection(
      PlayerLatencyPolicyListSchema,
      z
        .any()
        .meta({
          description:
            'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value.',
        }),
    )
    .exactOptional(),
  Destinations: z
    .intersection(
      GameSessionQueueDestinationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference.',
        }),
    )
    .exactOptional(),
  FilterConfiguration: z
    .intersection(
      FilterConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. ',
        }),
    )
    .exactOptional(),
  PriorityConfiguration: z
    .intersection(
      PriorityConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. ',
        }),
    )
    .exactOptional(),
  CustomEventData: z
    .intersection(
      QueueCustomEventDataSchema,
      z
        .any()
        .meta({
          description:
            'Information to be added to all events that are related to this game session queue.',
        }),
    )
    .exactOptional(),
  NotificationTarget: z
    .intersection(
      QueueSnsArnStringModelSchema,
      z
        .any()
        .meta({
          description:
            'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new game session queue resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateGameSessionQueueInput = z.infer<typeof CreateGameSessionQueueInputSchema>

export const LocationArnModelSchema = z
  .string()
  .regex(/^arn:.*:location\/custom-\S+/)
  .min(1)
  .max(128)

export type LocationArnModel = z.infer<typeof LocationArnModelSchema>

export const LocationModelSchema = z
  .object({
    LocationName: z
      .intersection(
        LocationStringModelSchema,
        z.any().meta({ description: "The location's name." }),
      )
      .exactOptional(),
    LocationArn: z
      .intersection(
        LocationArnModelSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift location resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::location/location-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Properties of a location' })

export type LocationModel = z.infer<typeof LocationModelSchema>

export const CreateLocationOutputSchema = z.object({
  Location: z
    .intersection(
      LocationModelSchema,
      z.any().meta({ description: 'The details of the custom location you created.' }),
    )
    .exactOptional(),
})

export type CreateLocationOutput = z.infer<typeof CreateLocationOutputSchema>

export const CustomInputLocationStringModelSchema = z
  .string()
  .regex(/^custom-[A-Za-z0-9\-]+/)
  .min(8)
  .max(64)

export type CustomInputLocationStringModel = z.infer<typeof CustomInputLocationStringModelSchema>

export const CreateLocationInputSchema = z.object({
  LocationName: z.intersection(
    CustomInputLocationStringModelSchema,
    z.any().meta({ description: 'A descriptive name for the custom location.' }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Rareference</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateLocationInput = z.infer<typeof CreateLocationInputSchema>

export const MatchmakingConfigurationArnSchema = z
  .string()
  .regex(/^arn:.*:matchmakingconfiguration\/[a-zA-Z0-9-\.]*/)
  .meta({ description: 'Data type used for Matchmaking Configuration ARN.' })

export type MatchmakingConfigurationArn = z.infer<typeof MatchmakingConfigurationArnSchema>

export const QueueArnsListSchema = z.array(ArnStringModelSchema)

export type QueueArnsList = z.infer<typeof QueueArnsListSchema>

export const MatchmakingRequestTimeoutIntegerSchema = z.int().min(1).max(43200)

export type MatchmakingRequestTimeoutInteger = z.infer<
  typeof MatchmakingRequestTimeoutIntegerSchema
>

export const MatchmakingAcceptanceTimeoutIntegerSchema = z.int().min(1).max(600)

export type MatchmakingAcceptanceTimeoutInteger = z.infer<
  typeof MatchmakingAcceptanceTimeoutIntegerSchema
>

export const BooleanModelSchema = z.boolean()

export type BooleanModel = z.infer<typeof BooleanModelSchema>

export const MatchmakingRuleSetArnSchema = z
  .string()
  .regex(/^arn:.*:matchmakingruleset\/[a-zA-Z0-9-\.]*/)
  .meta({ description: 'Data type used for Matchmaking RuleSet ARN.' })

export type MatchmakingRuleSetArn = z.infer<typeof MatchmakingRuleSetArnSchema>

export const SnsArnStringModelSchema = z
  .string()
  .regex(/[a-zA-Z0-9:_\/-]*(.fifo)?/)
  .min(0)
  .max(300)

export type SnsArnStringModel = z.infer<typeof SnsArnStringModelSchema>

export const CustomEventDataSchema = z.string().min(0).max(256)

export type CustomEventData = z.infer<typeof CustomEventDataSchema>

export const GameSessionDataSchema = z.string().min(1).max(4096)

export type GameSessionData = z.infer<typeof GameSessionDataSchema>

export const BackfillModeSchema = z.enum(['AUTOMATIC', 'MANUAL'])

export type BackfillMode = z.infer<typeof BackfillModeSchema>

export const FlexMatchModeSchema = z.enum(['STANDALONE', 'WITH_QUEUE'])

export type FlexMatchMode = z.infer<typeof FlexMatchModeSchema>

export const MatchmakingConfigurationSchema = z
  .object({
    Name: z
      .intersection(
        MatchmakingIdStringModelSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
          }),
      )
      .exactOptional(),
    ConfigurationArn: z
      .intersection(
        MatchmakingConfigurationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking configuration resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingconfiguration/&lt;matchmaking configuration name&gt;</code>. In a Amazon GameLift configuration ARN, the resource ID matches the <i>Name</i> value.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description: 'A descriptive label that is associated with matchmaking configuration.',
          }),
      )
      .exactOptional(),
    GameSessionQueueArns: z
      .intersection(
        QueueArnsListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. This property is not set when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          }),
      )
      .exactOptional(),
    RequestTimeoutSeconds: z
      .intersection(
        MatchmakingRequestTimeoutIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
          }),
      )
      .exactOptional(),
    AcceptanceTimeoutSeconds: z
      .intersection(
        MatchmakingAcceptanceTimeoutIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. If any player rejects the match or fails to accept before the timeout, the ticket continues to look for an acceptable match.',
          }),
      )
      .exactOptional(),
    AcceptanceRequired: z
      .intersection(
        BooleanModelSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. When this option is enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance.',
          }),
      )
      .exactOptional(),
    RuleSetName: z
      .intersection(
        MatchmakingIdStringModelSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the matchmaking rule set to use with this configuration. A matchmaking configuration can only use rule sets that are defined in the same Region.',
          }),
      )
      .exactOptional(),
    RuleSetArn: z
      .intersection(
        MatchmakingRuleSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking rule set resource that this configuration uses.',
          }),
      )
      .exactOptional(),
    NotificationTarget: z
      .intersection(
        SnsArnStringModelSchema,
        z
          .any()
          .meta({
            description: 'An SNS topic ARN that is set up to receive matchmaking notifications.',
          }),
      )
      .exactOptional(),
    AdditionalPlayerCount: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
          }),
      )
      .exactOptional(),
    CustomEventData: z
      .intersection(
        CustomEventDataSchema,
        z
          .any()
          .meta({
            description:
              'Information to attach to all events related to the matchmaking configuration. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    GameProperties: z
      .intersection(
        GamePropertyListSchema,
        z
          .any()
          .meta({
            description:
              'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          }),
      )
      .exactOptional(),
    GameSessionData: z
      .intersection(
        GameSessionDataSchema,
        z
          .any()
          .meta({
            description:
              'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          }),
      )
      .exactOptional(),
    BackfillMode: z
      .intersection(
        BackfillModeSchema,
        z
          .any()
          .meta({
            description:
              'The method used to backfill game sessions created with this matchmaking configuration. MANUAL indicates that the game makes backfill requests or does not use the match backfill feature. AUTOMATIC indicates that GameLift creates backfill requests whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill existing games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
          }),
      )
      .exactOptional(),
    FlexMatchMode: z
      .intersection(
        FlexMatchModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Guidelines for use with FlexMatch to match players into games. All matchmaking requests must specify a matchmaking configuration.',
  })

export type MatchmakingConfiguration = z.infer<typeof MatchmakingConfigurationSchema>

export const CreateMatchmakingConfigurationOutputSchema = z.object({
  Configuration: z
    .intersection(
      MatchmakingConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Object that describes the newly created matchmaking configuration.',
        }),
    )
    .exactOptional(),
})

export type CreateMatchmakingConfigurationOutput = z.infer<
  typeof CreateMatchmakingConfigurationOutputSchema
>

export const MatchmakingRuleSetNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-\.]*|^arn:.*:matchmakingruleset\/[a-zA-Z0-9-\.]*/)
  .min(1)
  .max(256)

export type MatchmakingRuleSetName = z.infer<typeof MatchmakingRuleSetNameSchema>

export const CreateMatchmakingConfigurationInputSchema = z.object({
  Name: z.intersection(
    MatchmakingIdStringModelSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the matchmaking configuration. This name is used to identify the configuration associated with a matchmaking request or ticket.',
      }),
  ),
  Description: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({ description: 'A human-readable description of the matchmaking configuration. ' }),
    )
    .exactOptional(),
  GameSessionQueueArns: z
    .intersection(
      QueueArnsListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter. ',
        }),
    )
    .exactOptional(),
  RequestTimeoutSeconds: z.intersection(
    MatchmakingRequestTimeoutIntegerSchema,
    z
      .any()
      .meta({
        description:
          'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
      }),
  ),
  AcceptanceTimeoutSeconds: z
    .intersection(
      MatchmakingAcceptanceTimeoutIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required. ',
        }),
    )
    .exactOptional(),
  AcceptanceRequired: z.intersection(
    BooleanModelSchema,
    z
      .any()
      .meta({
        description:
          'A flag that determines whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to <code>TRUE</code>. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
      }),
  ),
  RuleSetName: z.intersection(
    MatchmakingRuleSetNameSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
      }),
  ),
  NotificationTarget: z
    .intersection(
      SnsArnStringModelSchema,
      z
        .any()
        .meta({
          description:
            'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
        }),
    )
    .exactOptional(),
  AdditionalPlayerCount: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
        }),
    )
    .exactOptional(),
  CustomEventData: z
    .intersection(
      CustomEventDataSchema,
      z
        .any()
        .meta({
          description:
            'Information to be added to all events related to this matchmaking configuration. ',
        }),
    )
    .exactOptional(),
  GameProperties: z
    .intersection(
      GamePropertyListSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
    )
    .exactOptional(),
  GameSessionData: z
    .intersection(
      GameSessionDataSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
    )
    .exactOptional(),
  BackfillMode: z
    .intersection(
      BackfillModeSchema,
      z
        .any()
        .meta({
          description:
            'The method used to backfill game sessions that are created with this matchmaking configuration. Specify <code>MANUAL</code> when your game manages backfill requests manually or does not use the match backfill feature. Specify <code>AUTOMATIC</code> to have Amazon GameLift create a backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html"> Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
    )
    .exactOptional(),
  FlexMatchMode: z
    .intersection(
      FlexMatchModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new matchmaking configuration resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateMatchmakingConfigurationInput = z.infer<
  typeof CreateMatchmakingConfigurationInputSchema
>

export const RuleSetBodySchema = z.string().min(1).max(65535)

export type RuleSetBody = z.infer<typeof RuleSetBodySchema>

export const MatchmakingRuleSetSchema = z
  .object({
    RuleSetName: z
      .intersection(
        MatchmakingIdStringModelSchema,
        z.any().meta({ description: 'A unique identifier for the matchmaking rule set' }),
      )
      .exactOptional(),
    RuleSetArn: z
      .intersection(
        MatchmakingRuleSetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift matchmaking rule set resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::matchmakingruleset/&lt;ruleset name&gt;</code>. In a GameLift rule set ARN, the resource ID matches the <i>RuleSetName</i> value.',
          }),
      )
      .exactOptional(),
    RuleSetBody: z.intersection(
      RuleSetBodySchema,
      z
        .any()
        .meta({
          description:
            'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
        }),
    ),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Set of rule statements, used with FlexMatch, that determine how to build your player matches. Each rule set describes a type of group to be created and defines the parameters for acceptable player matches.</p> <p>A rule set may define the following elements for a match. For detailed information and examples showing how to construct a rule set, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a FlexMatch rule set</a>. </p> <ul> <li> <p>Teams -- Required. A rule set must define one or multiple teams for the match and set minimum and maximum team sizes. For example, a rule set might describe a 4x4 match that requires all eight slots to be filled. </p> </li> <li> <p>Player attributes -- Optional. These attributes specify a set of player characteristics to evaluate when looking for a match. Matchmaking requests that use a rule set with player attributes must provide the corresponding attribute values. For example, an attribute might specify a player\'s skill or level.</p> </li> <li> <p>Rules -- Optional. Rules define how to evaluate potential players for a match based on player attributes. A rule might specify minimum requirements for individual players, teams, or entire matches. For example, a rule might require each player to meet a certain skill level, each team to have at least one player in a certain role, or the match to have a minimum average skill level. or may describe an entire group--such as all teams must be evenly matched or have at least one player in a certain role. </p> </li> <li> <p>Expansions -- Optional. Expansions allow you to relax the rules after a period of time when no acceptable matches are found. This feature lets you balance getting players into games in a reasonable amount of time instead of making them wait indefinitely for the best possible match. For example, you might use an expansion to increase the maximum skill variance between players after 30 seconds.</p> </li> </ul>',
  })

export type MatchmakingRuleSet = z.infer<typeof MatchmakingRuleSetSchema>

export const CreateMatchmakingRuleSetOutputSchema = z.object({
  RuleSet: z.intersection(
    MatchmakingRuleSetSchema,
    z.any().meta({ description: 'The newly created matchmaking rule set.' }),
  ),
})

export type CreateMatchmakingRuleSetOutput = z.infer<typeof CreateMatchmakingRuleSetOutputSchema>

export const CreateMatchmakingRuleSetInputSchema = z.object({
  Name: z.intersection(
    MatchmakingIdStringModelSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the matchmaking rule set. A matchmaking configuration identifies the rule set it uses by this name value. Note that the rule set name is different from the optional <code>name</code> field in the rule set body.',
      }),
  ),
  RuleSetBody: z.intersection(
    RuleSetBodySchema,
    z
      .any()
      .meta({
        description:
          'A collection of matchmaking rules, formatted as a JSON string. Comments are not allowed in JSON, but most elements support a description field.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new matchmaking rule set resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateMatchmakingRuleSetInput = z.infer<typeof CreateMatchmakingRuleSetInputSchema>

export const PlayerSessionIdSchema = z.string().regex(/^psess-\S+/)

export type PlayerSessionId = z.infer<typeof PlayerSessionIdSchema>

export const PlayerSessionStatusSchema = z.enum(['RESERVED', 'ACTIVE', 'COMPLETED', 'TIMEDOUT'])

export type PlayerSessionStatus = z.infer<typeof PlayerSessionStatusSchema>

export const PlayerDataSchema = z.string().min(1).max(2048)

export type PlayerData = z.infer<typeof PlayerDataSchema>

export const PlayerSessionSchema = z
  .object({
    PlayerSessionId: z
      .intersection(
        PlayerSessionIdSchema,
        z.any().meta({ description: 'A unique identifier for a player session.' }),
      )
      .exactOptional(),
    PlayerId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for a player that is associated with this player session.',
          }),
      )
      .exactOptional(),
    GameSessionId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the game session that the player session is connected to.',
          }),
      )
      .exactOptional(),
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for the fleet that the player's game session is running on.",
          }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet that the player\'s game session is running on. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    TerminationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was terminated. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        PlayerSessionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Current status of the player session.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        DnsNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'Port number for the game session. To connect to a Amazon GameLift server process, an app needs both the IP address and port number.',
          }),
      )
      .exactOptional(),
    PlayerData: z
      .intersection(
        PlayerDataSchema,
        z
          .any()
          .meta({
            description:
              'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a player session. Player sessions are created either for a specific game session, or as part of a game session placement or matchmaking request. A player session can represents a reserved player slot in a game session (when status is <code>RESERVED</code>) or actual player activity in a game session (when status is <code>ACTIVE</code>). A player session object, including player data, is automatically passed to a game session when the player connects to the game session and is validated. After the game session ends, player sessions information is retained for 30 days and then removed.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type PlayerSession = z.infer<typeof PlayerSessionSchema>

export const CreatePlayerSessionOutputSchema = z.object({
  PlayerSession: z
    .intersection(
      PlayerSessionSchema,
      z
        .any()
        .meta({ description: 'Object that describes the newly created player session record.' }),
    )
    .exactOptional(),
})

export type CreatePlayerSessionOutput = z.infer<typeof CreatePlayerSessionOutputSchema>

export const CreatePlayerSessionInputSchema = z.object({
  GameSessionId: z.intersection(
    ArnStringModelSchema,
    z.any().meta({ description: 'A unique identifier for the game session to add a player to.' }),
  ),
  PlayerId: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({ description: 'A unique identifier for a player. Player IDs are developer-defined.' }),
  ),
  PlayerData: z
    .intersection(
      PlayerDataSchema,
      z
        .any()
        .meta({
          description:
            'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
        }),
    )
    .exactOptional(),
})

export type CreatePlayerSessionInput = z.infer<typeof CreatePlayerSessionInputSchema>

export const InvalidGameSessionStatusExceptionSchema = z.any()

export type InvalidGameSessionStatusException = z.infer<
  typeof InvalidGameSessionStatusExceptionSchema
>

export const GameSessionFullExceptionSchema = z.any()

export type GameSessionFullException = z.infer<typeof GameSessionFullExceptionSchema>

export const PlayerSessionListSchema = z.array(PlayerSessionSchema)

export type PlayerSessionList = z.infer<typeof PlayerSessionListSchema>

export const CreatePlayerSessionsOutputSchema = z.object({
  PlayerSessions: z
    .intersection(
      PlayerSessionListSchema,
      z
        .any()
        .meta({
          description: 'A collection of player session objects created for the added players.',
        }),
    )
    .exactOptional(),
})

export type CreatePlayerSessionsOutput = z.infer<typeof CreatePlayerSessionsOutputSchema>

export const PlayerIdListSchema = z.array(NonZeroAndMaxStringSchema).min(1).max(25)

export type PlayerIdList = z.infer<typeof PlayerIdListSchema>

export const PlayerDataMapSchema = z.record(z.string(), PlayerDataSchema)

export type PlayerDataMap = z.infer<typeof PlayerDataMapSchema>

export const CreatePlayerSessionsInputSchema = z.object({
  GameSessionId: z.intersection(
    ArnStringModelSchema,
    z.any().meta({ description: 'A unique identifier for the game session to add players to.' }),
  ),
  PlayerIds: z.intersection(
    PlayerIdListSchema,
    z.any().meta({ description: 'List of unique identifiers for the players to be added.' }),
  ),
  PlayerDataMap: z
    .intersection(
      PlayerDataMapSchema,
      z
        .any()
        .meta({
          description:
            'Map of string pairs, each specifying a player ID and a set of developer-defined information related to the player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game. Any player data strings for player IDs that are not included in the <code>PlayerIds</code> parameter are ignored. ',
        }),
    )
    .exactOptional(),
})

export type CreatePlayerSessionsInput = z.infer<typeof CreatePlayerSessionsInputSchema>

export const ScriptSchema = z
  .object({
    ScriptId: z
      .intersection(
        ScriptIdSchema,
        z.any().meta({ description: 'A unique identifier for the Realtime script' }),
      )
      .exactOptional(),
    ScriptArn: z
      .intersection(
        ScriptArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift script resource and uniquely identifies it. ARNs are unique across all Regions. In a GameLift script ARN, the resource ID matches the <i>ScriptId</i> value.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              "A descriptive label that is associated with a script. Script names don't need to be unique.",
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              "Version information associated with a build or script. Version strings don't need to be unique.",
          }),
      )
      .exactOptional(),
    SizeOnDisk: z
      .intersection(
        PositiveLongSchema,
        z
          .any()
          .meta({
            description:
              'The file size of the uploaded Realtime script, expressed in bytes. When files are uploaded from an S3 location, this value remains at "0".',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    StorageLocation: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Properties describing a Realtime script.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type Script = z.infer<typeof ScriptSchema>

export const CreateScriptOutputSchema = z.object({
  Script: z
    .intersection(
      ScriptSchema,
      z
        .any()
        .meta({
          description:
            "The newly created script record with a unique script ID and ARN. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
        }),
    )
    .exactOptional(),
})

export type CreateScriptOutput = z.infer<typeof CreateScriptOutputSchema>

export const ZipBlobSchema = z.string().max(5000000)

export type ZipBlob = z.infer<typeof ZipBlobSchema>

export const CreateScriptInputSchema = z.object({
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive label that is associated with a script. Script names don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'Version information associated with a build or script. Version strings don\'t need to be unique. You can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateScript.html">UpdateScript</a> to change this value later. ',
        }),
    )
    .exactOptional(),
  StorageLocation: z
    .intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
        }),
    )
    .exactOptional(),
  ZipFile: z
    .intersection(
      ZipBlobSchema,
      z
        .any()
        .meta({
          description:
            '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of labels to assign to the new script resource. Tags are developer-defined key-value pairs. Tagging Amazon Web Services resources are useful for resource management, access management and cost allocation. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> in the <i>Amazon Web Services General Reference</i>. Once the resource is created, you can use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_TagResource.html">TagResource</a>, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UntagResource.html">UntagResource</a>, and <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ListTagsForResource.html">ListTagsForResource</a> to add, remove, and view tags. The maximum tag limit may be lower than stated. See the Amazon Web Services General Reference for actual tagging limits.',
        }),
    )
    .exactOptional(),
})

export type CreateScriptInput = z.infer<typeof CreateScriptInputSchema>

export const VpcPeeringAuthorizationSchema = z
  .object({
    GameLiftAwsAccountId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
          }),
      )
      .exactOptional(),
    PeerVpcAwsAccountId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({ description: "The authorization's peer VPC Amazon Web Services account ID." }),
      )
      .exactOptional(),
    PeerVpcId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp indicating when this authorization was issued. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    ExpirationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp indicating when this authorization expires (24 hours after issuance). Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents an authorization for a VPC peering connection between the VPC for an Amazon GameLift fleet and another VPC on an account you have access to. This authorization must exist and be valid for the peering connection to be established. Authorizations are valid for 24 hours after they are issued.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type VpcPeeringAuthorization = z.infer<typeof VpcPeeringAuthorizationSchema>

export const CreateVpcPeeringAuthorizationOutputSchema = z.object({
  VpcPeeringAuthorization: z
    .intersection(
      VpcPeeringAuthorizationSchema,
      z
        .any()
        .meta({
          description: 'Details on the requested VPC peering authorization, including expiration.',
        }),
    )
    .exactOptional(),
})

export type CreateVpcPeeringAuthorizationOutput = z.infer<
  typeof CreateVpcPeeringAuthorizationOutputSchema
>

export const CreateVpcPeeringAuthorizationInputSchema = z.object({
  GameLiftAwsAccountId: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      }),
  ),
  PeerVpcId: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      }),
  ),
})

export type CreateVpcPeeringAuthorizationInput = z.infer<
  typeof CreateVpcPeeringAuthorizationInputSchema
>

export const CreateVpcPeeringConnectionOutputSchema = z.object({})

export type CreateVpcPeeringConnectionOutput = z.infer<
  typeof CreateVpcPeeringConnectionOutputSchema
>

export const CreateVpcPeeringConnectionInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet. You can use either the fleet ID or ARN value. This tells Amazon GameLift which GameLift VPC to peer with. ',
      }),
  ),
  PeerVpcAwsAccountId: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the Amazon Web Services account with the VPC that you want to peer your Amazon GameLift fleet with. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      }),
  ),
  PeerVpcId: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      }),
  ),
})

export type CreateVpcPeeringConnectionInput = z.infer<typeof CreateVpcPeeringConnectionInputSchema>

export const DeleteAliasInputSchema = z.object({
  AliasId: z.intersection(
    AliasIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier of the alias that you want to delete. You can use either the alias ID or ARN value.',
      }),
  ),
})

export type DeleteAliasInput = z.infer<typeof DeleteAliasInputSchema>

export const DeleteBuildInputSchema = z.object({
  BuildId: z.intersection(
    BuildIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the build to delete. You can use either the build ID or ARN value. ',
      }),
  ),
})

export type DeleteBuildInput = z.infer<typeof DeleteBuildInputSchema>

export const DeleteFleetInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
      }),
  ),
})

export type DeleteFleetInput = z.infer<typeof DeleteFleetInputSchema>

export const DeleteFleetLocationsOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet that location attributes are being deleted for.',
        }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
  LocationStates: z
    .intersection(
      LocationStateListSchema,
      z
        .any()
        .meta({
          description:
            'The remote locations that are being deleted, with each location status set to <code>DELETING</code>.',
        }),
    )
    .exactOptional(),
})

export type DeleteFleetLocationsOutput = z.infer<typeof DeleteFleetLocationsOutputSchema>

export const DeleteFleetLocationsInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to delete locations for. You can use either the fleet ID or ARN value.',
      }),
  ),
  Locations: z.intersection(
    LocationListSchema,
    z
      .any()
      .meta({
        description:
          'The list of fleet locations to delete. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      }),
  ),
})

export type DeleteFleetLocationsInput = z.infer<typeof DeleteFleetLocationsInputSchema>

export const DeleteGameServerGroupOutputSchema = z.object({
  GameServerGroup: z
    .intersection(
      GameServerGroupSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the deleted game server group resource, with status updated to <code>DELETE_SCHEDULED</code>. ',
        }),
    )
    .exactOptional(),
})

export type DeleteGameServerGroupOutput = z.infer<typeof DeleteGameServerGroupOutputSchema>

export const GameServerGroupDeleteOptionSchema = z.enum(['SAFE_DELETE', 'FORCE_DELETE', 'RETAIN'])

export type GameServerGroupDeleteOption = z.infer<typeof GameServerGroupDeleteOptionSchema>

export const DeleteGameServerGroupInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
  ),
  DeleteOption: z
    .intersection(
      GameServerGroupDeleteOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of delete to perform. Options include the following:</p> <ul> <li> <p> <code>SAFE_DELETE</code> – (default) Terminates the game server group and Amazon EC2 Auto Scaling group only when it has no game servers that are in <code>UTILIZED</code> status.</p> </li> <li> <p> <code>FORCE_DELETE</code> – Terminates the game server group, including all active game servers regardless of their utilization status, and the Amazon EC2 Auto Scaling group. </p> </li> <li> <p> <code>RETAIN</code> – Does a safe delete of the game server group but retains the Amazon EC2 Auto Scaling group as is.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type DeleteGameServerGroupInput = z.infer<typeof DeleteGameServerGroupInputSchema>

export const DeleteGameSessionQueueOutputSchema = z.object({})

export type DeleteGameSessionQueueOutput = z.infer<typeof DeleteGameSessionQueueOutputSchema>

export const GameSessionQueueNameOrArnSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+|^arn:.*:gamesessionqueue\/[a-zA-Z0-9-]+/)
  .min(1)
  .max(256)

export type GameSessionQueueNameOrArn = z.infer<typeof GameSessionQueueNameOrArnSchema>

export const DeleteGameSessionQueueInputSchema = z.object({
  Name: z.intersection(
    GameSessionQueueNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
      }),
  ),
})

export type DeleteGameSessionQueueInput = z.infer<typeof DeleteGameSessionQueueInputSchema>

export const DeleteLocationOutputSchema = z.object({})

export type DeleteLocationOutput = z.infer<typeof DeleteLocationOutputSchema>

export const CustomLocationNameOrArnModelSchema = z
  .string()
  .regex(/^custom-[A-Za-z0-9\-]+|^arn:.*:location\/custom-\S+/)
  .min(1)
  .max(128)

export type CustomLocationNameOrArnModel = z.infer<typeof CustomLocationNameOrArnModelSchema>

export const DeleteLocationInputSchema = z.object({
  LocationName: z.intersection(
    CustomLocationNameOrArnModelSchema,
    z.any().meta({ description: 'The location name of the custom location to be deleted.' }),
  ),
})

export type DeleteLocationInput = z.infer<typeof DeleteLocationInputSchema>

export const DeleteMatchmakingConfigurationOutputSchema = z.object({})

export type DeleteMatchmakingConfigurationOutput = z.infer<
  typeof DeleteMatchmakingConfigurationOutputSchema
>

export const MatchmakingConfigurationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9-\.]*|^arn:.*:matchmakingconfiguration\/[a-zA-Z0-9-\.]*/)
  .min(1)
  .max(256)

export type MatchmakingConfigurationName = z.infer<typeof MatchmakingConfigurationNameSchema>

export const DeleteMatchmakingConfigurationInputSchema = z.object({
  Name: z.intersection(
    MatchmakingConfigurationNameSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the matchmaking configuration. You can use either the configuration name or ARN value.',
      }),
  ),
})

export type DeleteMatchmakingConfigurationInput = z.infer<
  typeof DeleteMatchmakingConfigurationInputSchema
>

export const DeleteMatchmakingRuleSetOutputSchema = z.object({})

export type DeleteMatchmakingRuleSetOutput = z.infer<typeof DeleteMatchmakingRuleSetOutputSchema>

export const DeleteMatchmakingRuleSetInputSchema = z.object({
  Name: z.intersection(
    MatchmakingRuleSetNameSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the matchmaking rule set to be deleted. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value.',
      }),
  ),
})

export type DeleteMatchmakingRuleSetInput = z.infer<typeof DeleteMatchmakingRuleSetInputSchema>

export const DeleteScalingPolicyInputSchema = z.object({
  Name: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
      }),
  ),
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to be deleted. You can use either the fleet ID or ARN value.',
      }),
  ),
})

export type DeleteScalingPolicyInput = z.infer<typeof DeleteScalingPolicyInputSchema>

export const DeleteScriptInputSchema = z.object({
  ScriptId: z.intersection(
    ScriptIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the Realtime script to delete. You can use either the script ID or ARN value.',
      }),
  ),
})

export type DeleteScriptInput = z.infer<typeof DeleteScriptInputSchema>

export const DeleteVpcPeeringAuthorizationOutputSchema = z.object({})

export type DeleteVpcPeeringAuthorizationOutput = z.infer<
  typeof DeleteVpcPeeringAuthorizationOutputSchema
>

export const DeleteVpcPeeringAuthorizationInputSchema = z.object({
  GameLiftAwsAccountId: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the Amazon Web Services account that you use to manage your Amazon GameLift fleet. You can find your Account ID in the Amazon Web Services Management Console under account settings.',
      }),
  ),
  PeerVpcId: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
      }),
  ),
})

export type DeleteVpcPeeringAuthorizationInput = z.infer<
  typeof DeleteVpcPeeringAuthorizationInputSchema
>

export const DeleteVpcPeeringConnectionOutputSchema = z.object({})

export type DeleteVpcPeeringConnectionOutput = z.infer<
  typeof DeleteVpcPeeringConnectionOutputSchema
>

export const DeleteVpcPeeringConnectionInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet. This fleet specified must match the fleet referenced in the VPC peering connection record. You can use either the fleet ID or ARN value.',
      }),
  ),
  VpcPeeringConnectionId: z.intersection(
    NonZeroAndMaxStringSchema,
    z.any().meta({ description: 'A unique identifier for a VPC peering connection.' }),
  ),
})

export type DeleteVpcPeeringConnectionInput = z.infer<typeof DeleteVpcPeeringConnectionInputSchema>

export const DeregisterComputeOutputSchema = z.object({})

export type DeregisterComputeOutput = z.infer<typeof DeregisterComputeOutputSchema>

export const ComputeNameOrArnSchema = z
  .string()
  .regex(/[a-zA-Z0-9\-]+|^arn:.*:compute\/[a-zA-Z0-9\-]+/)
  .max(1024)

export type ComputeNameOrArn = z.infer<typeof ComputeNameOrArnSchema>

export const DeregisterComputeInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description: '&gt;A unique identifier for the fleet the compute resource is registered to.',
      }),
  ),
  ComputeName: z.intersection(
    ComputeNameOrArnSchema,
    z.any().meta({ description: 'The name of the compute resource you want to delete.' }),
  ),
})

export type DeregisterComputeInput = z.infer<typeof DeregisterComputeInputSchema>

export const DeregisterGameServerInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
  ),
  GameServerId: z.intersection(
    GameServerIdSchema,
    z
      .any()
      .meta({
        description: 'A custom string that uniquely identifies the game server to deregister.',
      }),
  ),
})

export type DeregisterGameServerInput = z.infer<typeof DeregisterGameServerInputSchema>

export const DescribeAliasOutputSchema = z.object({
  Alias: z
    .intersection(AliasSchema, z.any().meta({ description: 'The requested alias resource.' }))
    .exactOptional(),
})

export type DescribeAliasOutput = z.infer<typeof DescribeAliasOutputSchema>

export const DescribeAliasInputSchema = z.object({
  AliasId: z.intersection(
    AliasIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the fleet alias that you want to retrieve. You can use either the alias ID or ARN value. ',
      }),
  ),
})

export type DescribeAliasInput = z.infer<typeof DescribeAliasInputSchema>

export const DescribeBuildOutputSchema = z.object({
  Build: z
    .intersection(
      BuildSchema,
      z.any().meta({ description: 'Set of properties describing the requested build.' }),
    )
    .exactOptional(),
})

export type DescribeBuildOutput = z.infer<typeof DescribeBuildOutputSchema>

export const DescribeBuildInputSchema = z.object({
  BuildId: z.intersection(
    BuildIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the build to retrieve properties for. You can use either the build ID or ARN value. ',
      }),
  ),
})

export type DescribeBuildInput = z.infer<typeof DescribeBuildInputSchema>

export const ComputeNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-]+/)
  .min(1)
  .max(128)

export type ComputeName = z.infer<typeof ComputeNameSchema>

export const ComputeArnSchema = z
  .string()
  .regex(/^arn:.*:compute\/[a-zA-Z0-9\-]+/)
  .max(1024)

export type ComputeArn = z.infer<typeof ComputeArnSchema>

export const ComputeStatusSchema = z.enum(['PENDING', 'ACTIVE', 'TERMINATING'])

export type ComputeStatus = z.infer<typeof ComputeStatusSchema>

export const GameLiftServiceSdkEndpointOutputSchema = z.string().min(1).max(128)

export type GameLiftServiceSdkEndpointOutput = z.infer<
  typeof GameLiftServiceSdkEndpointOutputSchema
>

export const ComputeSchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the fleet that the compute is registered to.',
          }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the fleet that the compute is registered to.',
          }),
      )
      .exactOptional(),
    ComputeName: z
      .intersection(
        ComputeNameSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label that is associated with the compute resource registered to your fleet.',
          }),
      )
      .exactOptional(),
    ComputeArn: z
      .intersection(
        ComputeArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN that is assigned to the compute resource and uniquely identifies it. ARNs are unique across locations.',
          }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        DnsNameSchema,
        z
          .any()
          .meta({
            description:
              'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
          }),
      )
      .exactOptional(),
    ComputeStatus: z
      .intersection(
        ComputeStatusSchema,
        z
          .any()
          .meta({
            description:
              'Current status of the compute. A compute must have an <code>ACTIVE</code> status to host game sessions.',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationStringModelSchema,
        z
          .any()
          .meta({
            description:
              'The name of the custom location you added to the fleet that this compute resource resides in.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z.any().meta({ description: 'The type of operating system on your compute resource.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The compute type that the fleet uses. A fleet can use Anywhere compute resources that you own, or use managed Amazon EC2 instances.',
          }),
      )
      .exactOptional(),
    GameLiftServiceSdkEndpoint: z
      .intersection(
        GameLiftServiceSdkEndpointOutputSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint connection details of the Amazon GameLift SDK endpoint that your game server connects to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Resources used to host your game servers. A compute resource can be managed Amazon GameLift Amazon EC2 instances or your own resources.',
  })

export type Compute = z.infer<typeof ComputeSchema>

export const DescribeComputeOutputSchema = z.object({
  Compute: z
    .intersection(
      ComputeSchema,
      z
        .any()
        .meta({
          description: 'The details of the compute resource you registered to the specified fleet.',
        }),
    )
    .exactOptional(),
})

export type DescribeComputeOutput = z.infer<typeof DescribeComputeOutputSchema>

export const DescribeComputeInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({ description: 'A unique identifier for the fleet the compute is registered to.' }),
  ),
  ComputeName: z.intersection(
    ComputeNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive label that is associated with the compute resource registered to your fleet.',
      }),
  ),
})

export type DescribeComputeInput = z.infer<typeof DescribeComputeInputSchema>

export const EC2InstanceLimitSchema = z
  .object({
    EC2InstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The name of an Amazon EC2 instance type. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions. ',
          }),
      )
      .exactOptional(),
    CurrentInstances: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of instances for the specified type and location that are currently being used by the Amazon Web Services account. ',
          }),
      )
      .exactOptional(),
    InstanceLimit: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of instances that is allowed for the specified instance type and location.',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationStringModelSchema,
        z
          .any()
          .meta({
            description: 'An Amazon Web Services Region code, such as <code>us-west-2</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon GameLift service limits for an Amazon EC2 instance type and current utilization. Amazon GameLift allows Amazon Web Services accounts a maximum number of instances, per instance type, per Amazon Web Services Region or location, for use with Amazon GameLift. You can request an limit increase for your account by using the <b>Service limits</b> page in the Amazon GameLift console.',
  })

export type EC2InstanceLimit = z.infer<typeof EC2InstanceLimitSchema>

export const EC2InstanceLimitListSchema = z.array(EC2InstanceLimitSchema)

export type EC2InstanceLimitList = z.infer<typeof EC2InstanceLimitListSchema>

export const DescribeEC2InstanceLimitsOutputSchema = z.object({
  EC2InstanceLimits: z
    .intersection(
      EC2InstanceLimitListSchema,
      z
        .any()
        .meta({ description: 'The maximum number of instances for the specified instance type.' }),
    )
    .exactOptional(),
})

export type DescribeEC2InstanceLimitsOutput = z.infer<typeof DescribeEC2InstanceLimitsOutputSchema>

export const DescribeEC2InstanceLimitsInputSchema = z.object({
  EC2InstanceType: z
    .intersection(
      EC2InstanceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Name of an Amazon EC2 instance type that is supported in Amazon GameLift. A fleet instance type determines the computing resources of each instance in the fleet, including CPU, memory, storage, and networking capacity. Do not specify a value for this parameter to retrieve limits for all instance types.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The name of a remote location to request instance limits for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEC2InstanceLimitsInput = z.infer<typeof DescribeEC2InstanceLimitsInputSchema>

export const FleetAttributesListSchema = z.array(FleetAttributesSchema)

export type FleetAttributesList = z.infer<typeof FleetAttributesListSchema>

export const DescribeFleetAttributesOutputSchema = z.object({
  FleetAttributes: z
    .intersection(
      FleetAttributesListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects containing attribute metadata for each requested fleet ID. Attribute objects are returned only for fleets that currently exist.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAttributesOutput = z.infer<typeof DescribeFleetAttributesOutputSchema>

export const FleetIdOrArnListSchema = z.array(FleetIdOrArnSchema).min(1)

export type FleetIdOrArnList = z.infer<typeof FleetIdOrArnListSchema>

export const DescribeFleetAttributesInputSchema = z.object({
  FleetIds: z
    .intersection(
      FleetIdOrArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of unique fleet identifiers to retrieve attributes for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetAttributesInput = z.infer<typeof DescribeFleetAttributesInputSchema>

export const EC2InstanceCountsSchema = z
  .object({
    DESIRED: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'Ideal number of active instances. GameLift will always try to maintain the desired number of instances. Capacity is scaled up or down by changing the desired instances. ',
          }),
      )
      .exactOptional(),
    MINIMUM: z
      .intersection(
        WholeNumberSchema,
        z.any().meta({ description: 'The minimum instance count value allowed.' }),
      )
      .exactOptional(),
    MAXIMUM: z
      .intersection(
        WholeNumberSchema,
        z.any().meta({ description: 'The maximum instance count value allowed.' }),
      )
      .exactOptional(),
    PENDING: z
      .intersection(
        WholeNumberSchema,
        z.any().meta({ description: 'Number of instances that are starting but not yet active.' }),
      )
      .exactOptional(),
    ACTIVE: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description: 'Actual number of instances that are ready to host game sessions.',
          }),
      )
      .exactOptional(),
    IDLE: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'Number of active instances that are not currently hosting a game session.',
          }),
      )
      .exactOptional(),
    TERMINATING: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              "Number of instances that are no longer active but haven't yet been terminated.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Resource capacity settings. Fleet capacity is measured in Amazon EC2 instances. Pending and terminating counts are non-zero when the fleet capacity is adjusting to a scaling event or if access to resources is temporarily affected.',
  })

export type EC2InstanceCounts = z.infer<typeof EC2InstanceCountsSchema>

export const FleetCapacitySchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the fleet associated with the location.' }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon EC2 instance type that is used for all instances in a fleet. The instance type determines the computing resources in use, including CPU, memory, storage, and networking capacity. See <a href="http://aws.amazon.com/ec2/instance-types/">Amazon Elastic Compute Cloud Instance Types</a> for detailed descriptions.',
          }),
      )
      .exactOptional(),
    InstanceCounts: EC2InstanceCountsSchema.exactOptional(),
    Location: z
      .intersection(
        LocationStringModelSchema,
        z
          .any()
          .meta({
            description:
              'The fleet location for the instance count information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Current resource capacity settings in a specified fleet or location. The location value might refer to a fleet\'s remote location or its home Region. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetCapacity.html">DescribeFleetCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html">DescribeFleetLocationCapacity</a> | <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html">UpdateFleetCapacity</a> </p>',
  })

export type FleetCapacity = z.infer<typeof FleetCapacitySchema>

export const FleetCapacityListSchema = z.array(FleetCapacitySchema)

export type FleetCapacityList = z.infer<typeof FleetCapacityListSchema>

export const DescribeFleetCapacityOutputSchema = z.object({
  FleetCapacity: z
    .intersection(
      FleetCapacityListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects that contains capacity information for each requested fleet ID. Capacity objects are returned only for fleets that currently exist.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetCapacityOutput = z.infer<typeof DescribeFleetCapacityOutputSchema>

export const DescribeFleetCapacityInputSchema = z.object({
  FleetIds: z
    .intersection(
      FleetIdOrArnListSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet to retrieve capacity information for. You can use either the fleet ID or ARN value. Leave this parameter empty to retrieve capacity information for all fleets.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetCapacityInput = z.infer<typeof DescribeFleetCapacityInputSchema>

export const EventCodeSchema = z.enum([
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

export type EventCode = z.infer<typeof EventCodeSchema>

export const EventSchema = z
  .object({
    EventId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z.any().meta({ description: 'A unique identifier for a fleet event.' }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for an event resource, such as a fleet ID.' }),
      )
      .exactOptional(),
    EventCode: z
      .intersection(
        EventCodeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of event being logged. </p> <p> <b>Fleet state transition events:</b> </p> <ul> <li> <p>FLEET_CREATED -- A fleet resource was successfully created with a status of <code>NEW</code>. Event messaging includes the fleet ID.</p> </li> <li> <p>FLEET_STATE_DOWNLOADING -- Fleet status changed from <code>NEW</code> to <code>DOWNLOADING</code>. The compressed build has started downloading to a fleet instance for installation.</p> </li> <li> <p>FLEET_STATE_VALIDATING -- Fleet status changed from <code>DOWNLOADING</code> to <code>VALIDATING</code>. Amazon GameLift has successfully downloaded the build and is now validating the build files.</p> </li> <li> <p>FLEET_STATE_BUILDING -- Fleet status changed from <code>VALIDATING</code> to <code>BUILDING</code>. Amazon GameLift has successfully verified the build files and is now running the installation scripts.</p> </li> <li> <p>FLEET_STATE_ACTIVATING -- Fleet status changed from <code>BUILDING</code> to <code>ACTIVATING</code>. Amazon GameLift is trying to launch an instance and test the connectivity between the build and the Amazon GameLift Service via the Server SDK.</p> </li> <li> <p>FLEET_STATE_ACTIVE -- The fleet's status changed from <code>ACTIVATING</code> to <code>ACTIVE</code>. The fleet is now ready to host game sessions.</p> </li> <li> <p>FLEET_STATE_ERROR -- The Fleet's status changed to <code>ERROR</code>. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>Fleet creation events (ordered by fleet creation activity):</b> </p> <ul> <li> <p>FLEET_BINARY_DOWNLOAD_FAILED -- The build failed to download to the fleet instance.</p> </li> <li> <p>FLEET_CREATION_EXTRACTING_BUILD -- The game server build was successfully downloaded to an instance, and the build files are now being extracted from the uploaded build and saved to an instance. Failure at this stage prevents a fleet from moving to ACTIVE status. Logs for this stage display a list of the files that are extracted and saved on the instance. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_RUNNING_INSTALLER -- The game server build files were successfully extracted, and the GameLift is now running the build's install script (if one is included). Failure in this stage prevents a fleet from moving to ACTIVE status. Logs for this stage list the installation steps and whether or not the install completed successfully. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_CREATION_VALIDATING_RUNTIME_CONFIG -- The build process was successful, and the GameLift is now verifying that the game server launch paths, which are specified in the fleet's runtime configuration, exist. If any listed launch path exists, Amazon GameLift tries to launch a game server process and waits for the process to report ready. Failures in this stage prevent a fleet from moving to <code>ACTIVE</code> status. Logs for this stage list the launch paths in the runtime configuration and indicate whether each is found. Access the logs by using the URL in <i>PreSignedLogUrl</i>.</p> </li> <li> <p>FLEET_VALIDATION_LAUNCH_PATH_NOT_FOUND -- Validation of the runtime configuration failed because the executable specified in a launch path does not exist on the instance.</p> </li> <li> <p>FLEET_VALIDATION_EXECUTABLE_RUNTIME_FAILURE -- Validation of the runtime configuration failed because the executable specified in a launch path failed to run on the fleet instance.</p> </li> <li> <p>FLEET_VALIDATION_TIMED_OUT -- Validation of the fleet at the end of creation timed out. Try fleet creation again.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED -- The fleet failed to successfully complete one of the steps in the fleet activation process. This event code indicates that the game build was successfully downloaded to a fleet instance, built, and validated, but was not able to start a server process. For more information, see <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-creating-debug.html#fleets-creating-debug-creation\">Debug Fleet Creation Issues</a>.</p> </li> <li> <p>FLEET_ACTIVATION_FAILED_NO_INSTANCES -- Fleet creation was not able to obtain any instances based on the input fleet attributes. Try again at a different time or choose a different combination of fleet attributes such as fleet type, instance type, etc.</p> </li> <li> <p>FLEET_INITIALIZATION_FAILED -- A generic exception occurred during fleet creation. Describe the fleet event message for more details.</p> </li> </ul> <p> <b>VPC peering events:</b> </p> <ul> <li> <p>FLEET_VPC_PEERING_SUCCEEDED -- A VPC peering connection has been established between the VPC for an Amazon GameLift fleet and a VPC in your Amazon Web Services account.</p> </li> <li> <p>FLEET_VPC_PEERING_FAILED -- A requested VPC peering connection has failed. Event details and status information provide additional detail. A common reason for peering failure is that the two VPCs have overlapping CIDR blocks of IPv4 addresses. To resolve this, change the CIDR block for the VPC in your Amazon Web Services account. For more information on VPC peering failures, see <a href=\"https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html\">https://docs.aws.amazon.com/AmazonVPC/latest/PeeringGuide/invalid-peering-configurations.html</a> </p> </li> <li> <p>FLEET_VPC_PEERING_DELETED -- A VPC peering connection has been successfully deleted.</p> </li> </ul> <p> <b>Spot instance events:</b> </p> <ul> <li> <p> INSTANCE_INTERRUPTED -- A spot instance was interrupted by EC2 with a two-minute notification.</p> </li> </ul> <p> <b>Server process events:</b> </p> <ul> <li> <p>SERVER_PROCESS_INVALID_PATH -- The game server executable or script could not be found based on the Fleet runtime configuration. Check that the launch path is correct based on the operating system of the Fleet.</p> </li> <li> <p>SERVER_PROCESS_SDK_INITIALIZATION_TIMEOUT -- The server process did not call InitSDK() within the time expected. Check your game session log to see why InitSDK() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_READY_TIMEOUT -- The server process did not call ProcessReady() within the time expected after calling InitSDK(). Check your game session log to see why ProcessReady() was not called in time.</p> </li> <li> <p>SERVER_PROCESS_CRASHED -- The server process exited without calling ProcessEnding(). Check your game session log to see why ProcessEnding() was not called.</p> </li> <li> <p>SERVER_PROCESS_TERMINATED_UNHEALTHY -- The server process did not report a valid health check for too long and was therefore terminated by GameLift. Check your game session log to see if the thread became stuck processing a synchronous task for too long.</p> </li> <li> <p>SERVER_PROCESS_FORCE_TERMINATED -- The server process did not exit cleanly after OnProcessTerminate() was sent within the time expected. Check your game session log to see why termination took longer than expected.</p> </li> <li> <p>SERVER_PROCESS_PROCESS_EXIT_TIMEOUT -- The server process did not exit cleanly within the time expected after calling ProcessEnding(). Check your game session log to see why termination took longer than expected.</p> </li> </ul> <p> <b>Game session events:</b> </p> <ul> <li> <p>GAME_SESSION_ACTIVATION_TIMEOUT -- GameSession failed to activate within the expected time. Check your game session log to see why ActivateGameSession() took longer to complete than expected.</p> </li> </ul> <p> <b>Other fleet events:</b> </p> <ul> <li> <p>FLEET_SCALING_EVENT -- A change was made to the fleet's capacity settings (desired instances, minimum/maximum scaling limits). Event messaging includes the new capacity settings.</p> </li> <li> <p>FLEET_NEW_GAME_SESSION_PROTECTION_POLICY_UPDATED -- A change was made to the fleet's game session protection policy setting. Event messaging includes both the old and new policy setting. </p> </li> <li> <p>FLEET_DELETED -- A request to delete a fleet was initiated.</p> </li> <li> <p> GENERIC_EVENT -- An unspecified event has occurred.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'Additional information related to the event.' }),
      )
      .exactOptional(),
    EventTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp indicating when this event occurred. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    PreSignedLogUrl: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'Location of stored logs with additional detail that is related to the event. This is useful for debugging issues. The URL is valid for 15 minutes. You can also access fleet creation logs through the Amazon GameLift console.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Log entry describing an event that involves Amazon GameLift resources (such as a fleet). In addition to tracking activity, event codes and messages can provide additional information for troubleshooting and debugging problems.',
  })

export type Event = z.infer<typeof EventSchema>

export const EventListSchema = z.array(EventSchema)

export type EventList = z.infer<typeof EventListSchema>

export const DescribeFleetEventsOutputSchema = z.object({
  Events: z
    .intersection(
      EventListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects containing event log entries for the specified fleet.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetEventsOutput = z.infer<typeof DescribeFleetEventsOutputSchema>

export const DescribeFleetEventsInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to get event logs for. You can use either the fleet ID or ARN value.',
      }),
  ),
  StartTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The earliest date to retrieve event logs for. If no start time is specified, this call returns entries starting from when the fleet was created to the specified end time. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
        }),
    )
    .exactOptional(),
  EndTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The most recent date to retrieve event logs for. If no end time is specified, this call returns entries from the specified start time up to the present. Format is a number expressed in Unix time as milliseconds (ex: "1469498468.057").',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetEventsInput = z.infer<typeof DescribeFleetEventsInputSchema>

export const LocationUpdateStatusSchema = z.literal('PENDING_UPDATE')

export type LocationUpdateStatus = z.infer<typeof LocationUpdateStatusSchema>

export const LocationAttributesSchema = z
  .object({
    LocationState: z
      .intersection(
        LocationStateSchema,
        z.any().meta({ description: 'A fleet location and its current life-cycle state.' }),
      )
      .exactOptional(),
    StoppedActions: z
      .intersection(
        FleetActionListSchema,
        z
          .any()
          .meta({
            description: 'A list of fleet actions that have been suspended in the fleet location.',
          }),
      )
      .exactOptional(),
    UpdateStatus: z
      .intersection(
        LocationUpdateStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of fleet activity updates to the location. The status <code>PENDING_UPDATE</code> indicates that <code>StopFleetActions</code> or <code>StartFleetActions</code> has been requested but the update has not yet been completed for the location.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a location in a multi-location fleet.' })

export type LocationAttributes = z.infer<typeof LocationAttributesSchema>

export const LocationAttributesListSchema = z.array(LocationAttributesSchema)

export type LocationAttributesList = z.infer<typeof LocationAttributesListSchema>

export const DescribeFleetLocationAttributesOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet that location attributes were requested for.',
        }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
  LocationAttributes: z
    .intersection(
      LocationAttributesListSchema,
      z
        .any()
        .meta({
          description: " Location-specific information on the requested fleet's remote locations.",
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetLocationAttributesOutput = z.infer<
  typeof DescribeFleetLocationAttributesOutputSchema
>

export const DescribeFleetLocationAttributesInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to retrieve remote locations for. You can use either the fleet ID or ARN value.',
      }),
  ),
  Locations: z
    .intersection(
      LocationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of fleet locations to retrieve information for. Specify locations in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This limit is not currently enforced.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetLocationAttributesInput = z.infer<
  typeof DescribeFleetLocationAttributesInputSchema
>

export const DescribeFleetLocationCapacityOutputSchema = z.object({
  FleetCapacity: z
    .intersection(
      FleetCapacitySchema,
      z
        .any()
        .meta({
          description:
            'Resource capacity information for the requested fleet location. Capacity objects are returned only for fleets and locations that currently exist.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetLocationCapacityOutput = z.infer<
  typeof DescribeFleetLocationCapacityOutputSchema
>

export const DescribeFleetLocationCapacityInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to request location capacity for. You can use either the fleet ID or ARN value.',
      }),
  ),
  Location: z.intersection(
    LocationStringModelSchema,
    z
      .any()
      .meta({
        description:
          'The fleet location to retrieve capacity information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      }),
  ),
})

export type DescribeFleetLocationCapacityInput = z.infer<
  typeof DescribeFleetLocationCapacityInputSchema
>

export const FleetUtilizationSchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the fleet associated with the location.' }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          }),
      )
      .exactOptional(),
    ActiveServerProcessCount: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of server processes in <code>ACTIVE</code> status that are currently running across all instances in the fleet location. ',
          }),
      )
      .exactOptional(),
    ActiveGameSessionCount: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of active game sessions that are currently being hosted across all instances in the fleet location.',
          }),
      )
      .exactOptional(),
    CurrentPlayerSessionCount: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The number of active player sessions that are currently being hosted across all instances in the fleet location.',
          }),
      )
      .exactOptional(),
    MaximumPlayerSessionCount: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of players allowed across all game sessions that are currently being hosted across all instances in the fleet location.',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationStringModelSchema,
        z
          .any()
          .meta({
            description:
              'The fleet location for the fleet utilization information, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Current resource utilization statistics in a specified fleet or location. The location value might refer to a fleet's remote location or its home Region.</p> <p> <b>Related actions</b> </p>",
  })

export type FleetUtilization = z.infer<typeof FleetUtilizationSchema>

export const DescribeFleetLocationUtilizationOutputSchema = z.object({
  FleetUtilization: z
    .intersection(
      FleetUtilizationSchema,
      z
        .any()
        .meta({
          description:
            'Utilization information for the requested fleet location. Utilization objects are returned only for fleets and locations that currently exist.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetLocationUtilizationOutput = z.infer<
  typeof DescribeFleetLocationUtilizationOutputSchema
>

export const DescribeFleetLocationUtilizationInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to request location utilization for. You can use either the fleet ID or ARN value.',
      }),
  ),
  Location: z.intersection(
    LocationStringModelSchema,
    z
      .any()
      .meta({
        description:
          'The fleet location to retrieve utilization information for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
      }),
  ),
})

export type DescribeFleetLocationUtilizationInput = z.infer<
  typeof DescribeFleetLocationUtilizationInputSchema
>

export const DescribeFleetPortSettingsOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z.any().meta({ description: 'A unique identifier for the fleet that was requested. ' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
  InboundPermissions: z
    .intersection(
      IpPermissionsListSchema,
      z.any().meta({ description: 'The port settings for the requested fleet ID.' }),
    )
    .exactOptional(),
  UpdateStatus: z
    .intersection(
      LocationUpdateStatusSchema,
      z
        .any()
        .meta({
          description:
            "The current status of updates to the fleet's port settings in the requested fleet location. A status of <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The requested fleet location, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetPortSettingsOutput = z.infer<typeof DescribeFleetPortSettingsOutputSchema>

export const DescribeFleetPortSettingsInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to retrieve port settings for. You can use either the fleet ID or ARN value.',
      }),
  ),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'A remote location to check for status of port setting updates. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetPortSettingsInput = z.infer<typeof DescribeFleetPortSettingsInputSchema>

export const FleetUtilizationListSchema = z.array(FleetUtilizationSchema)

export type FleetUtilizationList = z.infer<typeof FleetUtilizationListSchema>

export const DescribeFleetUtilizationOutputSchema = z.object({
  FleetUtilization: z
    .intersection(
      FleetUtilizationListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects containing utilization information for each requested fleet ID. Utilization objects are returned only for fleets that currently exist.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetUtilizationOutput = z.infer<typeof DescribeFleetUtilizationOutputSchema>

export const DescribeFleetUtilizationInputSchema = z.object({
  FleetIds: z
    .intersection(
      FleetIdOrArnListSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet to retrieve utilization data for. You can use either the fleet ID or ARN value. To retrieve attributes for all current fleets, do not include this parameter. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. This parameter is ignored when the request specifies one or a list of fleet IDs.',
        }),
    )
    .exactOptional(),
})

export type DescribeFleetUtilizationInput = z.infer<typeof DescribeFleetUtilizationInputSchema>

export const DescribeGameServerOutputSchema = z.object({
  GameServer: z
    .intersection(
      GameServerSchema,
      z.any().meta({ description: 'Object that describes the requested game server.' }),
    )
    .exactOptional(),
})

export type DescribeGameServerOutput = z.infer<typeof DescribeGameServerOutputSchema>

export const DescribeGameServerInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
  ),
  GameServerId: z.intersection(
    GameServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A custom string that uniquely identifies the game server information to be retrieved.',
      }),
  ),
})

export type DescribeGameServerInput = z.infer<typeof DescribeGameServerInputSchema>

export const DescribeGameServerGroupOutputSchema = z.object({
  GameServerGroup: z
    .intersection(
      GameServerGroupSchema,
      z
        .any()
        .meta({
          description:
            'An object with the property settings for the requested game server group resource. ',
        }),
    )
    .exactOptional(),
})

export type DescribeGameServerGroupOutput = z.infer<typeof DescribeGameServerGroupOutputSchema>

export const DescribeGameServerGroupInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
  ),
})

export type DescribeGameServerGroupInput = z.infer<typeof DescribeGameServerGroupInputSchema>

export const GameServerInstanceStatusSchema = z.enum(['ACTIVE', 'DRAINING', 'SPOT_TERMINATING'])

export type GameServerInstanceStatus = z.infer<typeof GameServerInstanceStatusSchema>

export const GameServerInstanceSchema = z
  .object({
    GameServerGroupName: z
      .intersection(
        GameServerGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'A developer-defined identifier for the game server group that includes the game server instance. The name is unique for each Region in each Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    GameServerGroupArn: z
      .intersection(
        GameServerGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'A generated unique identifier for the game server group that includes the game server instance. ',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        GameServerInstanceIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
          }),
      )
      .exactOptional(),
    InstanceStatus: z
      .intersection(
        GameServerInstanceStatusSchema,
        z.any().meta({ description: 'Current status of the game server instance' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p> <b>This data type is used with the Amazon GameLift FleetIQ and game server groups.</b> </p> <p> Additional properties, including status, that describe an EC2 instance in a game server group. Instance configurations are set with game server group properties (see <code>DescribeGameServerGroup</code> and with the EC2 launch template that was used when creating the game server group. </p> <p>Retrieve game server instances for a game server group by calling <code>DescribeGameServerInstances</code>. </p>',
  })

export type GameServerInstance = z.infer<typeof GameServerInstanceSchema>

export const GameServerInstancesSchema = z.array(GameServerInstanceSchema)

export type GameServerInstances = z.infer<typeof GameServerInstancesSchema>

export const DescribeGameServerInstancesOutputSchema = z.object({
  GameServerInstances: z
    .intersection(
      GameServerInstancesSchema,
      z.any().meta({ description: 'The collection of requested game server instances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameServerInstancesOutput = z.infer<
  typeof DescribeGameServerInstancesOutputSchema
>

export const GameServerInstanceIdsSchema = z.array(GameServerInstanceIdSchema).min(1).max(20)

export type GameServerInstanceIds = z.infer<typeof GameServerInstanceIdsSchema>

export const DescribeGameServerInstancesInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
  ),
  InstanceIds: z
    .intersection(
      GameServerInstanceIdsSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon EC2 instance IDs that you want to retrieve status on. Amazon EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>. To retrieve all instances in the game server group, leave this parameter empty. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameServerInstancesInput = z.infer<
  typeof DescribeGameServerInstancesInputSchema
>

export const GameSessionDetailSchema = z
  .object({
    GameSession: z
      .intersection(
        GameSessionSchema,
        z.any().meta({ description: 'Object that describes a game session.' }),
      )
      .exactOptional(),
    ProtectionPolicy: z
      .intersection(
        ProtectionPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>Current status of protection for the game session.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "A game session's properties plus the protection policy currently in force.",
  })

export type GameSessionDetail = z.infer<typeof GameSessionDetailSchema>

export const GameSessionDetailListSchema = z.array(GameSessionDetailSchema)

export type GameSessionDetailList = z.infer<typeof GameSessionDetailListSchema>

export const DescribeGameSessionDetailsOutputSchema = z.object({
  GameSessionDetails: z
    .intersection(
      GameSessionDetailListSchema,
      z
        .any()
        .meta({
          description: 'A collection of properties for each game session that matches the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameSessionDetailsOutput = z.infer<
  typeof DescribeGameSessionDetailsOutputSchema
>

export const DescribeGameSessionDetailsInputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet to retrieve all game sessions active on the fleet. You can use either the fleet ID or ARN value.',
        }),
    )
    .exactOptional(),
  GameSessionId: z
    .intersection(
      ArnStringModelSchema,
      z.any().meta({ description: 'A unique identifier for the game session to retrieve. ' }),
    )
    .exactOptional(),
  AliasId: z
    .intersection(
      AliasIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the alias associated with the fleet to retrieve all game sessions for. You can use either the alias ID or ARN value.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            "A fleet location to get game session details for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        }),
    )
    .exactOptional(),
  StatusFilter: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'Game session status to filter results on. Possible game session statuses include <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code> and <code>TERMINATING</code> (the last two are transitory). ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameSessionDetailsInput = z.infer<typeof DescribeGameSessionDetailsInputSchema>

export const GameSessionPlacementStateSchema = z.enum([
  'PENDING',
  'FULFILLED',
  'CANCELLED',
  'TIMED_OUT',
  'FAILED',
])

export type GameSessionPlacementState = z.infer<typeof GameSessionPlacementStateSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const PlayerLatencySchema = z
  .object({
    PlayerId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for a player associated with the latency data.',
          }),
      )
      .exactOptional(),
    RegionIdentifier: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({ description: 'Name of the Region that is associated with the latency value.' }),
      )
      .exactOptional(),
    LatencyInMilliseconds: z
      .intersection(
        FloatSchema,
        z
          .any()
          .meta({
            description:
              'Amount of time that represents the time lag experienced by the player when connected to the specified Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Regional latency information for a player, used when requesting a new game session. This value indicates the amount of time lag that exists when the player is connected to a fleet in the specified Region. The relative difference between a player's latency values for multiple Regions are used to determine which fleets are best suited to place a new game session for the player. ",
  })

export type PlayerLatency = z.infer<typeof PlayerLatencySchema>

export const PlayerLatencyListSchema = z.array(PlayerLatencySchema)

export type PlayerLatencyList = z.infer<typeof PlayerLatencyListSchema>

export const PlacedPlayerSessionSchema = z
  .object({
    PlayerId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for a player that is associated with this player session.',
          }),
      )
      .exactOptional(),
    PlayerSessionId: z
      .intersection(
        PlayerSessionIdSchema,
        z.any().meta({ description: 'A unique identifier for a player session.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a player session. This object contains only the player ID and player session ID. To retrieve full details on a player session, call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribePlayerSessions.html">DescribePlayerSessions</a> with the player session ID.',
  })

export type PlacedPlayerSession = z.infer<typeof PlacedPlayerSessionSchema>

export const PlacedPlayerSessionListSchema = z.array(PlacedPlayerSessionSchema)

export type PlacedPlayerSessionList = z.infer<typeof PlacedPlayerSessionListSchema>

export const GameSessionPlacementSchema = z
  .object({
    PlacementId: z
      .intersection(
        IdStringModelSchema,
        z.any().meta({ description: 'A unique identifier for a game session placement.' }),
      )
      .exactOptional(),
    GameSessionQueueName: z
      .intersection(
        GameSessionQueueNameSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label that is associated with game session queue. Queue names must be unique within each Region.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        GameSessionPlacementStateSchema,
        z
          .any()
          .meta({
            description:
              '<p>Current status of the game session placement request.</p> <ul> <li> <p> <b>PENDING</b> -- The placement request is currently in the queue waiting to be processed.</p> </li> <li> <p> <b>FULFILLED</b> -- A new game session and player sessions (if requested) have been successfully created. Values for <i>GameSessionArn</i> and <i>GameSessionRegion</i> are available. </p> </li> <li> <p> <b>CANCELLED</b> -- The placement request was canceled.</p> </li> <li> <p> <b>TIMED_OUT</b> -- A new game session was not successfully created before the time limit expired. You can resubmit the placement request as needed.</p> </li> <li> <p> <b>FAILED</b> -- Amazon GameLift is not able to complete the process of placing the game session. Common reasons are the game session terminated before the placement process was completed, or an unexpected internal error.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    GameProperties: z
      .intersection(
        GamePropertyListSchema,
        z
          .any()
          .meta({
            description:
              'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          }),
      )
      .exactOptional(),
    MaximumPlayerSessionCount: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of players that can be connected simultaneously to the game session.',
          }),
      )
      .exactOptional(),
    GameSessionName: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A descriptive label that is associated with a game session. Session names do not need to be unique.',
          }),
      )
      .exactOptional(),
    GameSessionId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the game session. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
          }),
      )
      .exactOptional(),
    GameSessionArn: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for the game session created by this placement request. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). This identifier is unique across all Regions. You can use this value as a <code>GameSessionId</code> value as needed.',
          }),
      )
      .exactOptional(),
    GameSessionRegion: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'Name of the Region where the game session created by this placement request is running. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
          }),
      )
      .exactOptional(),
    PlayerLatencies: z
      .intersection(
        PlayerLatencyListSchema,
        z
          .any()
          .meta({
            description:
              'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp indicating when this request was placed in the queue. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp indicating when this request was completed, canceled, or timed out.',
          }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>). ',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        DnsNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number. This value is set once the new game session is placed (placement status is <code>FULFILLED</code>).',
          }),
      )
      .exactOptional(),
    PlacedPlayerSessions: z
      .intersection(
        PlacedPlayerSessionListSchema,
        z
          .any()
          .meta({
            description:
              'A collection of information on player sessions created in response to the game session placement request. These player sessions are created only once a new game session is successfully placed (placement status is <code>FULFILLED</code>). This information includes the player ID (as provided in the placement request) and the corresponding player session ID.',
          }),
      )
      .exactOptional(),
    GameSessionData: z
      .intersection(
        LargeGameSessionDataSchema,
        z
          .any()
          .meta({
            description:
              'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
          }),
      )
      .exactOptional(),
    MatchmakerData: z
      .intersection(
        MatchmakerDataSchema,
        z
          .any()
          .meta({
            description:
              'Information on the matchmaking process for this game. Data is in JSON syntax, formatted as a string. It identifies the matchmaking configuration used to create the match, and contains data on all players assigned to the match, including player attributes and team assignments. For more details on matchmaker data, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data">Match Data</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This object includes the full details of the original request plus the current status and start/end time stamps.',
  })

export type GameSessionPlacement = z.infer<typeof GameSessionPlacementSchema>

export const DescribeGameSessionPlacementOutputSchema = z.object({
  GameSessionPlacement: z
    .intersection(
      GameSessionPlacementSchema,
      z.any().meta({ description: 'Object that describes the requested game session placement.' }),
    )
    .exactOptional(),
})

export type DescribeGameSessionPlacementOutput = z.infer<
  typeof DescribeGameSessionPlacementOutputSchema
>

export const DescribeGameSessionPlacementInputSchema = z.object({
  PlacementId: z.intersection(
    IdStringModelSchema,
    z.any().meta({ description: 'A unique identifier for a game session placement to retrieve.' }),
  ),
})

export type DescribeGameSessionPlacementInput = z.infer<
  typeof DescribeGameSessionPlacementInputSchema
>

export const GameSessionQueueListSchema = z.array(GameSessionQueueSchema)

export type GameSessionQueueList = z.infer<typeof GameSessionQueueListSchema>

export const DescribeGameSessionQueuesOutputSchema = z.object({
  GameSessionQueues: z
    .intersection(
      GameSessionQueueListSchema,
      z
        .any()
        .meta({
          description: 'A collection of objects that describe the requested game session queues.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameSessionQueuesOutput = z.infer<typeof DescribeGameSessionQueuesOutputSchema>

export const GameSessionQueueNameOrArnListSchema = z.array(GameSessionQueueNameOrArnSchema)

export type GameSessionQueueNameOrArnList = z.infer<typeof GameSessionQueueNameOrArnListSchema>

export const DescribeGameSessionQueuesInputSchema = z.object({
  Names: z
    .intersection(
      GameSessionQueueNameOrArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. You can request up to 50 results.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameSessionQueuesInput = z.infer<typeof DescribeGameSessionQueuesInputSchema>

export const GameSessionListSchema = z.array(GameSessionSchema)

export type GameSessionList = z.infer<typeof GameSessionListSchema>

export const DescribeGameSessionsOutputSchema = z.object({
  GameSessions: z
    .intersection(
      GameSessionListSchema,
      z
        .any()
        .meta({
          description: 'A collection of properties for each game session that matches the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameSessionsOutput = z.infer<typeof DescribeGameSessionsOutputSchema>

export const DescribeGameSessionsInputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet to retrieve game sessions for. You can use either the fleet ID or ARN value. ',
        }),
    )
    .exactOptional(),
  GameSessionId: z
    .intersection(
      ArnStringModelSchema,
      z.any().meta({ description: 'A unique identifier for the game session to retrieve. ' }),
    )
    .exactOptional(),
  AliasId: z
    .intersection(
      AliasIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the alias associated with the fleet to retrieve game sessions for. You can use either the alias ID or ARN value.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            "A fleet location to get game sessions for. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        }),
    )
    .exactOptional(),
  StatusFilter: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'Game session status to filter results on. You can filter on the following states: <code>ACTIVE</code>, <code>TERMINATED</code>, <code>ACTIVATING</code>, and <code>TERMINATING</code>. The last two are transitory and used for only very brief periods of time. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeGameSessionsInput = z.infer<typeof DescribeGameSessionsInputSchema>

export const InstanceIdSchema = z.string().regex(/[a-zA-Z0-9\.-]+/)

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceStatusSchema = z.enum(['PENDING', 'ACTIVE', 'TERMINATING'])

export type InstanceStatus = z.infer<typeof InstanceStatusSchema>

export const InstanceSchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z.any().meta({ description: 'A unique identifier for the fleet that the instance is in.' }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'A unique identifier for the instance.' }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'IP address that is assigned to the instance.' }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        DnsNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z.any().meta({ description: 'Operating system that is running on this instance. ' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Amazon EC2 instance type that defines the computing resources of this instance. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InstanceStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>Current status of the instance. Possible statuses include the following:</p> <ul> <li> <p> <b>PENDING</b> -- The instance is in the process of being created and launching server processes as defined in the fleet's run-time configuration. </p> </li> <li> <p> <b>ACTIVE</b> -- The instance has been successfully created and at least one server process has successfully launched and reported back to Amazon GameLift that it is ready to host a game session. The instance is now considered ready to host game sessions. </p> </li> <li> <p> <b>TERMINATING</b> -- The instance is in the process of shutting down. This may happen to reduce capacity during a scaling down event or to recycle resources in the event of a problem.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A time stamp indicating when this data object was created. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationStringModelSchema,
        z
          .any()
          .meta({
            description:
              'The fleet location of the instance, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents an EC2 instance of virtual computing resources that hosts one or more game servers. In Amazon GameLift, a fleet can contain zero or more instances.</p> <p> <b>Related actions</b> </p>',
  })

export type Instance = z.infer<typeof InstanceSchema>

export const InstanceListSchema = z.array(InstanceSchema)

export type InstanceList = z.infer<typeof InstanceListSchema>

export const DescribeInstancesOutputSchema = z.object({
  Instances: z
    .intersection(
      InstanceListSchema,
      z
        .any()
        .meta({
          description: 'A collection of objects containing properties for each instance returned.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeInstancesOutput = z.infer<typeof DescribeInstancesOutputSchema>

export const DescribeInstancesInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to retrieve instance information for. You can use either the fleet ID or ARN value.',
      }),
  ),
  InstanceId: z
    .intersection(
      InstanceIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for an instance to retrieve. Specify an instance ID or leave blank to retrieve all instances in the fleet.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The name of a location to retrieve instance information for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>. ',
        }),
    )
    .exactOptional(),
})

export type DescribeInstancesInput = z.infer<typeof DescribeInstancesInputSchema>

export const MatchmakingConfigurationStatusSchema = z.enum([
  'CANCELLED',
  'COMPLETED',
  'FAILED',
  'PLACING',
  'QUEUED',
  'REQUIRES_ACCEPTANCE',
  'SEARCHING',
  'TIMED_OUT',
])

export type MatchmakingConfigurationStatus = z.infer<typeof MatchmakingConfigurationStatusSchema>

export const StringModelSchema = z.string()

export type StringModel = z.infer<typeof StringModelSchema>

export const PlayerAttributeStringSchema = z.string().min(1).max(100)

export type PlayerAttributeString = z.infer<typeof PlayerAttributeStringSchema>

export const DoubleObjectSchema = z.number()

export type DoubleObject = z.infer<typeof DoubleObjectSchema>

export const PlayerAttributeStringListSchema = z.array(PlayerAttributeStringSchema)

export type PlayerAttributeStringList = z.infer<typeof PlayerAttributeStringListSchema>

export const PlayerAttributeStringDoubleMapSchema = z.record(z.string(), DoubleObjectSchema)

export type PlayerAttributeStringDoubleMap = z.infer<typeof PlayerAttributeStringDoubleMapSchema>

export const AttributeValueSchema = z
  .object({
    S: z
      .intersection(
        PlayerAttributeStringSchema,
        z
          .any()
          .meta({
            description: 'For single string values. Maximum string length is 100 characters.',
          }),
      )
      .exactOptional(),
    N: z
      .intersection(
        DoubleObjectSchema,
        z.any().meta({ description: 'For number values, expressed as double.' }),
      )
      .exactOptional(),
    SL: z
      .intersection(
        PlayerAttributeStringListSchema,
        z
          .any()
          .meta({
            description:
              'For a list of up to 100 strings. Maximum length for each string is 100 characters. Duplicate values are not recognized; all occurrences of the repeated value after the first of a repeated value are ignored.',
          }),
      )
      .exactOptional(),
    SDM: z
      .intersection(
        PlayerAttributeStringDoubleMapSchema,
        z
          .any()
          .meta({
            description:
              'For a map of up to 10 data type:value pairs. Maximum length for each string value is 100 characters. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Values for use in player attribute key-value pairs. This object lets you specify an attribute value using any of the valid data types: string, number, string array, or data map. Each <code>AttributeValue</code> object can use only one of the available properties.',
  })

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const PlayerAttributeMapSchema = z.record(z.string(), AttributeValueSchema)

export type PlayerAttributeMap = z.infer<typeof PlayerAttributeMapSchema>

export const LatencyMapSchema = z.record(z.string(), PositiveIntegerSchema)

export type LatencyMap = z.infer<typeof LatencyMapSchema>

export const PlayerSchema = z
  .object({
    PlayerId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z.any().meta({ description: 'A unique identifier for a player' }),
      )
      .exactOptional(),
    PlayerAttributes: z
      .intersection(
        PlayerAttributeMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A collection of key:value pairs containing player information for use in matchmaking. Player attribute keys must match the <i>playerAttributes</i> used in a matchmaking rule set. Example: <code>"PlayerAttributes": {"skill": {"N": "23"}, "gameMode": {"S": "deathmatch"}}</code>.</p> <p>You can provide up to 10 <code>PlayerAttributes</code>.</p>',
          }),
      )
      .exactOptional(),
    Team: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'Name of the team that the player is assigned to in a match. Team names are defined in a matchmaking rule set.',
          }),
      )
      .exactOptional(),
    LatencyInMs: z
      .intersection(
        LatencyMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to @aws; Regions. If this property is present, FlexMatch considers placing the match only in Regions for which latency is reported. </p> <p>If a matchmaker has a rule that evaluates player latency, players must report latency in order to be matched. If no latency is reported in this scenario, FlexMatch assumes that no Regions are available to the player and the ticket is not matchable. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a player in matchmaking. When starting a matchmaking request, a player has a player ID, attributes, and may have latency data. Team information is added after a match has been successfully completed.',
  })

export type Player = z.infer<typeof PlayerSchema>

export const PlayerListSchema = z.array(PlayerSchema)

export type PlayerList = z.infer<typeof PlayerListSchema>

export const MatchedPlayerSessionSchema = z
  .object({
    PlayerId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z.any().meta({ description: 'A unique identifier for a player ' }),
      )
      .exactOptional(),
    PlayerSessionId: z
      .intersection(
        PlayerSessionIdSchema,
        z.any().meta({ description: 'A unique identifier for a player session' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Represents a new player session that is created as a result of a successful FlexMatch match. A successful match automatically creates new player sessions for every player ID in the original matchmaking request. </p> <p>When players connect to the match's game session, they must include both player ID and player session ID in order to claim their assigned player slot.</p>",
  })

export type MatchedPlayerSession = z.infer<typeof MatchedPlayerSessionSchema>

export const MatchedPlayerSessionListSchema = z.array(MatchedPlayerSessionSchema)

export type MatchedPlayerSessionList = z.infer<typeof MatchedPlayerSessionListSchema>

export const GameSessionConnectionInfoSchema = z
  .object({
    GameSessionArn: z
      .intersection(
        ArnStringModelSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the game session. Use the game session ID.',
          }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        DnsNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The DNS identifier assigned to the instance that is running the game session. Values have the following format:</p> <ul> <li> <p>TLS-enabled fleets: <code>&lt;unique identifier&gt;.&lt;region identifier&gt;.amazongamelift.com</code>.</p> </li> <li> <p>Non-TLS-enabled fleets: <code>ec2-&lt;unique identifier&gt;.compute.amazonaws.com</code>. (See <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html#concepts-public-addresses">Amazon EC2 Instance IP Addressing</a>.)</p> </li> </ul> <p>When connecting to a game session that is running on a TLS-enabled fleet, you must use the DNS name, not the IP address.</p>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PositiveIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The port number for the game session. To connect to a Amazon GameLift game server, an app needs both the IP address and port number.',
          }),
      )
      .exactOptional(),
    MatchedPlayerSessions: z
      .intersection(
        MatchedPlayerSessionListSchema,
        z
          .any()
          .meta({
            description:
              'A collection of player session IDs, one for each player ID that was included in the original matchmaking request. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Connection information for a new game session that is created in response to a start matchmaking request. Once a match is made, the FlexMatch engine creates a new game session for it. This information, including the game session endpoint and player sessions for each player in the original matchmaking request, is added to the matchmaking ticket.',
  })

export type GameSessionConnectionInfo = z.infer<typeof GameSessionConnectionInfoSchema>

export const MatchmakingTicketSchema = z
  .object({
    TicketId: z
      .intersection(
        MatchmakingIdStringModelSchema,
        z.any().meta({ description: 'A unique identifier for a matchmaking ticket.' }),
      )
      .exactOptional(),
    ConfigurationName: z
      .intersection(
        MatchmakingIdStringModelSchema,
        z
          .any()
          .meta({
            description:
              'Name of the matchmaking configuration that is used with this ticket. Matchmaking configurations determine how players are grouped into a match and how a new game session is created for the match.',
          }),
      )
      .exactOptional(),
    ConfigurationArn: z
      .intersection(
        MatchmakingConfigurationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift matchmaking configuration resource that is used with this ticket.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        MatchmakingConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Current status of the matchmaking request.</p> <ul> <li> <p> <b>QUEUED</b> -- The matchmaking request has been received and is currently waiting to be processed.</p> </li> <li> <p> <b>SEARCHING</b> -- The matchmaking request is currently being processed. </p> </li> <li> <p> <b>REQUIRES_ACCEPTANCE</b> -- A match has been proposed and the players must accept the match. This status is used only with requests that use a matchmaking configuration with a player acceptance requirement.</p> </li> <li> <p> <b>PLACING</b> -- The FlexMatch engine has matched players and is in the process of placing a new game session for the match.</p> </li> <li> <p> <b>COMPLETED</b> -- Players have been matched and a game session is ready to host the players. A ticket in this state contains the necessary connection information for players.</p> </li> <li> <p> <b>FAILED</b> -- The matchmaking request was not completed.</p> </li> <li> <p> <b>CANCELLED</b> -- The matchmaking request was canceled. This may be the result of a <code>StopMatchmaking</code> operation or a proposed match that one or more players failed to accept.</p> </li> <li> <p> <b>TIMED_OUT</b> -- The matchmaking request was not successful within the duration specified in the matchmaking configuration. </p> </li> </ul> <note> <p>Matchmaking requests that fail to successfully complete (statuses FAILED, CANCELLED, TIMED_OUT) can be resubmitted as new requests with new ticket IDs.</p> </note>',
          }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        StringModelSchema,
        z
          .any()
          .meta({
            description:
              'Code to explain the current status. For example, a status reason may indicate when a ticket has returned to <code>SEARCHING</code> status after a proposed match fails to receive player acceptances.',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringModelSchema,
        z.any().meta({ description: 'Additional information about the current status.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp indicating when this matchmaking request was received. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time stamp indicating when the matchmaking request stopped being processed due to successful completion, timeout, or cancellation. Format is a number expressed in Unix time as milliseconds (for example <code>"1469498468.057"</code>).',
          }),
      )
      .exactOptional(),
    Players: z
      .intersection(
        PlayerListSchema,
        z
          .any()
          .meta({
            description:
              'A set of <code>Player</code> objects, each representing a player to find matches for. Players are identified by a unique player ID and may include latency data for use during matchmaking. If the ticket is in status <code>COMPLETED</code>, the <code>Player</code> objects include the team the players were assigned to in the resulting match.',
          }),
      )
      .exactOptional(),
    GameSessionConnectionInfo: z
      .intersection(
        GameSessionConnectionInfoSchema,
        z
          .any()
          .meta({
            description:
              'Connection information for a new game session. Once a match is made, the FlexMatch engine creates a new game session for it. This information is added to the matchmaking ticket, which you can be retrieve by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeMatchmaking.html">DescribeMatchmaking</a> .',
          }),
      )
      .exactOptional(),
    EstimatedWaitTime: z
      .intersection(
        WholeNumberSchema,
        z
          .any()
          .meta({
            description:
              'Average amount of time (in seconds) that players are currently waiting for a match. If there is not enough recent data, this property may be empty.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Ticket generated to track the progress of a matchmaking request. Each ticket is uniquely identified by a ticket ID, supplied by the requester, when creating a matchmaking request.',
  })

export type MatchmakingTicket = z.infer<typeof MatchmakingTicketSchema>

export const MatchmakingTicketListSchema = z.array(MatchmakingTicketSchema)

export type MatchmakingTicketList = z.infer<typeof MatchmakingTicketListSchema>

export const DescribeMatchmakingOutputSchema = z.object({
  TicketList: z
    .intersection(
      MatchmakingTicketListSchema,
      z
        .any()
        .meta({
          description: 'A collection of existing matchmaking ticket objects matching the request.',
        }),
    )
    .exactOptional(),
})

export type DescribeMatchmakingOutput = z.infer<typeof DescribeMatchmakingOutputSchema>

export const MatchmakingIdListSchema = z.array(MatchmakingIdStringModelSchema)

export type MatchmakingIdList = z.infer<typeof MatchmakingIdListSchema>

export const DescribeMatchmakingInputSchema = z.object({
  TicketIds: z.intersection(
    MatchmakingIdListSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for a matchmaking ticket. You can include up to 10 ID values. ',
      }),
  ),
})

export type DescribeMatchmakingInput = z.infer<typeof DescribeMatchmakingInputSchema>

export const MatchmakingConfigurationListSchema = z.array(MatchmakingConfigurationSchema)

export type MatchmakingConfigurationList = z.infer<typeof MatchmakingConfigurationListSchema>

export const DescribeMatchmakingConfigurationsOutputSchema = z.object({
  Configurations: z
    .intersection(
      MatchmakingConfigurationListSchema,
      z.any().meta({ description: 'A collection of requested matchmaking configurations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeMatchmakingConfigurationsOutput = z.infer<
  typeof DescribeMatchmakingConfigurationsOutputSchema
>

export const MatchmakingConfigurationNameListSchema = z.array(MatchmakingConfigurationNameSchema)

export type MatchmakingConfigurationNameList = z.infer<
  typeof MatchmakingConfigurationNameListSchema
>

export const DescribeMatchmakingConfigurationsInputSchema = z.object({
  Names: z
    .intersection(
      MatchmakingConfigurationNameListSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the matchmaking configuration(s) to retrieve. You can use either the configuration name or ARN value. To request all existing configurations, leave this parameter empty.',
        }),
    )
    .exactOptional(),
  RuleSetName: z
    .intersection(
      MatchmakingRuleSetNameSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the matchmaking rule set. You can use either the rule set name or ARN value. Use this parameter to retrieve all matchmaking configurations that use this rule set.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. This parameter is limited to 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeMatchmakingConfigurationsInput = z.infer<
  typeof DescribeMatchmakingConfigurationsInputSchema
>

export const MatchmakingRuleSetListSchema = z.array(MatchmakingRuleSetSchema)

export type MatchmakingRuleSetList = z.infer<typeof MatchmakingRuleSetListSchema>

export const DescribeMatchmakingRuleSetsOutputSchema = z.object({
  RuleSets: z.intersection(
    MatchmakingRuleSetListSchema,
    z.any().meta({ description: 'A collection of requested matchmaking rule set objects. ' }),
  ),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeMatchmakingRuleSetsOutput = z.infer<
  typeof DescribeMatchmakingRuleSetsOutputSchema
>

export const MatchmakingRuleSetNameListSchema = z.array(MatchmakingRuleSetNameSchema).min(1).max(10)

export type MatchmakingRuleSetNameList = z.infer<typeof MatchmakingRuleSetNameListSchema>

export const RuleSetLimitSchema = z.int().min(1).max(10)

export type RuleSetLimit = z.infer<typeof RuleSetLimitSchema>

export const DescribeMatchmakingRuleSetsInputSchema = z.object({
  Names: z
    .intersection(
      MatchmakingRuleSetNameListSchema,
      z
        .any()
        .meta({
          description:
            'A list of one or more matchmaking rule set names to retrieve details for. (Note: The rule set name is different from the optional "name" field in the rule set body.) You can use either the rule set name or ARN value. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      RuleSetLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type DescribeMatchmakingRuleSetsInput = z.infer<
  typeof DescribeMatchmakingRuleSetsInputSchema
>

export const DescribePlayerSessionsOutputSchema = z.object({
  PlayerSessions: z
    .intersection(
      PlayerSessionListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects containing properties for each player session that matches the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribePlayerSessionsOutput = z.infer<typeof DescribePlayerSessionsOutputSchema>

export const DescribePlayerSessionsInputSchema = z.object({
  GameSessionId: z
    .intersection(
      ArnStringModelSchema,
      z
        .any()
        .meta({
          description: 'A unique identifier for the game session to retrieve player sessions for.',
        }),
    )
    .exactOptional(),
  PlayerId: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({ description: 'A unique identifier for a player to retrieve player sessions for.' }),
    )
    .exactOptional(),
  PlayerSessionId: z
    .intersection(
      PlayerSessionIdSchema,
      z.any().meta({ description: 'A unique identifier for a player session to retrieve.' }),
    )
    .exactOptional(),
  PlayerSessionStatusFilter: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Player session status to filter results on. Note that when a PlayerSessionId or PlayerId is provided in a DescribePlayerSessions request, then the PlayerSessionStatusFilter has no effect on the response.</p> <p>Possible player session statuses include the following:</p> <ul> <li> <p> <b>RESERVED</b> -- The player session request has been received, but the player has not yet connected to the server process and/or been validated. </p> </li> <li> <p> <b>ACTIVE</b> -- The player has been validated by the server process and is currently connected.</p> </li> <li> <p> <b>COMPLETED</b> -- The player connection has been dropped.</p> </li> <li> <p> <b>TIMEDOUT</b> -- A player session request was received, but the player did not connect and/or was not validated within the timeout limit (60 seconds).</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. If a player session ID is specified, this parameter is ignored.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value. If a player session ID is specified, this parameter is ignored.',
        }),
    )
    .exactOptional(),
})

export type DescribePlayerSessionsInput = z.infer<typeof DescribePlayerSessionsInputSchema>

export const DescribeRuntimeConfigurationOutputSchema = z.object({
  RuntimeConfiguration: z
    .intersection(
      RuntimeConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Instructions that describe how server processes should be launched and maintained on each instance in the fleet.',
        }),
    )
    .exactOptional(),
})

export type DescribeRuntimeConfigurationOutput = z.infer<
  typeof DescribeRuntimeConfigurationOutputSchema
>

export const DescribeRuntimeConfigurationInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to get the runtime configuration for. You can use either the fleet ID or ARN value.',
      }),
  ),
})

export type DescribeRuntimeConfigurationInput = z.infer<
  typeof DescribeRuntimeConfigurationInputSchema
>

export const ScalingStatusTypeSchema = z.enum([
  'ACTIVE',
  'UPDATE_REQUESTED',
  'UPDATING',
  'DELETE_REQUESTED',
  'DELETING',
  'DELETED',
  'ERROR',
])

export type ScalingStatusType = z.infer<typeof ScalingStatusTypeSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const ScalingAdjustmentTypeSchema = z.enum([
  'ChangeInCapacity',
  'ExactCapacity',
  'PercentChangeInCapacity',
])

export type ScalingAdjustmentType = z.infer<typeof ScalingAdjustmentTypeSchema>

export const ComparisonOperatorTypeSchema = z.enum([
  'GreaterThanOrEqualToThreshold',
  'GreaterThanThreshold',
  'LessThanThreshold',
  'LessThanOrEqualToThreshold',
])

export type ComparisonOperatorType = z.infer<typeof ComparisonOperatorTypeSchema>

export const DoubleSchema = z.number()

export type Double = z.infer<typeof DoubleSchema>

export const MetricNameSchema = z.enum([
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

export type MetricName = z.infer<typeof MetricNameSchema>

export const PolicyTypeSchema = z.enum(['RuleBased', 'TargetBased'])

export type PolicyType = z.infer<typeof PolicyTypeSchema>

export const TargetConfigurationSchema = z
  .object({
    TargetValue: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            "Desired value to use with a target-based scaling policy. The value must be relevant for whatever metric the scaling policy is using. For example, in a policy using the metric PercentAvailableGameSessions, the target value should be the preferred size of the fleet's buffer (the percent of capacity that should be idle and ready for new game sessions).",
        }),
    ),
  })
  .meta({
    description:
      'Settings for a target-based scaling policy. A target-based policy tracks a particular fleet metric specifies a target value for the metric. As player usage changes, the policy triggers Amazon GameLift to adjust capacity so that the metric returns to the target value. The target configuration specifies settings as needed for the target based policy, including the target value. ',
  })

export type TargetConfiguration = z.infer<typeof TargetConfigurationSchema>

export const ScalingPolicySchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the fleet that is associated with this scaling policy.',
          }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ScalingStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Current status of the scaling policy. The scaling policy can be in force only when in an <code>ACTIVE</code> status. Scaling policies can be suspended for individual fleets. If the policy is suspended for a fleet, the policy status does not change.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy can be used for auto-scaling a fleet.</p> </li> <li> <p> <b>UPDATE_REQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETE_REQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ScalingAdjustment: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'Amount of adjustment to make, based on the scaling adjustment type.',
          }),
      )
      .exactOptional(),
    ScalingAdjustmentType: z
      .intersection(
        ScalingAdjustmentTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of adjustment to make to a fleet's instance count.</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ComparisonOperator: z
      .intersection(
        ComparisonOperatorTypeSchema,
        z
          .any()
          .meta({
            description:
              'Comparison operator to use when measuring a metric against the threshold value.',
          }),
      )
      .exactOptional(),
    Threshold: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'Metric value used to trigger a scaling event.' }),
      )
      .exactOptional(),
    EvaluationPeriods: z
      .intersection(
        PositiveIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
          }),
      )
      .exactOptional(),
    MetricName: z
      .intersection(
        MetricNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PolicyType: z
      .intersection(
        PolicyTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
          }),
      )
      .exactOptional(),
    TargetConfiguration: z
      .intersection(
        TargetConfigurationSchema,
        z
          .any()
          .meta({
            description: 'An object that contains settings for a target-based scaling policy.',
          }),
      )
      .exactOptional(),
    UpdateStatus: z
      .intersection(
        LocationUpdateStatusSchema,
        z
          .any()
          .meta({
            description:
              "The current status of the fleet's scaling policies in a requested fleet location. The status <code>PENDING_UPDATE</code> indicates that an update was requested for the fleet but has not yet been completed for the location.",
          }),
      )
      .exactOptional(),
    Location: z
      .intersection(
        LocationStringModelSchema,
        z.any().meta({ description: ' The fleet location. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Rule that controls how a fleet is scaled. Scaling policies are uniquely identified by the combination of name and fleet ID.',
  })

export type ScalingPolicy = z.infer<typeof ScalingPolicySchema>

export const ScalingPolicyListSchema = z.array(ScalingPolicySchema)

export type ScalingPolicyList = z.infer<typeof ScalingPolicyListSchema>

export const DescribeScalingPoliciesOutputSchema = z.object({
  ScalingPolicies: z
    .intersection(
      ScalingPolicyListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects containing the scaling policies matching the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type DescribeScalingPoliciesOutput = z.infer<typeof DescribeScalingPoliciesOutputSchema>

export const DescribeScalingPoliciesInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet for which to retrieve scaling policies. You can use either the fleet ID or ARN value.',
      }),
  ),
  StatusFilter: z
    .intersection(
      ScalingStatusTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Scaling policy status to filter results on. A scaling policy is only in force when in an <code>ACTIVE</code> status.</p> <ul> <li> <p> <b>ACTIVE</b> -- The scaling policy is currently in force.</p> </li> <li> <p> <b>UPDATEREQUESTED</b> -- A request to update the scaling policy has been received.</p> </li> <li> <p> <b>UPDATING</b> -- A change is being made to the scaling policy.</p> </li> <li> <p> <b>DELETEREQUESTED</b> -- A request to delete the scaling policy has been received.</p> </li> <li> <p> <b>DELETING</b> -- The scaling policy is being deleted.</p> </li> <li> <p> <b>DELETED</b> -- The scaling policy has been deleted.</p> </li> <li> <p> <b>ERROR</b> -- An error occurred in creating the policy. It should be removed and recreated.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            " The fleet location. If you don't specify this value, the response contains the scaling policies of every location in the fleet. ",
        }),
    )
    .exactOptional(),
})

export type DescribeScalingPoliciesInput = z.infer<typeof DescribeScalingPoliciesInputSchema>

export const DescribeScriptOutputSchema = z.object({
  Script: z
    .intersection(
      ScriptSchema,
      z.any().meta({ description: 'A set of properties describing the requested script.' }),
    )
    .exactOptional(),
})

export type DescribeScriptOutput = z.infer<typeof DescribeScriptOutputSchema>

export const DescribeScriptInputSchema = z.object({
  ScriptId: z.intersection(
    ScriptIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the Realtime script to retrieve properties for. You can use either the script ID or ARN value.',
      }),
  ),
})

export type DescribeScriptInput = z.infer<typeof DescribeScriptInputSchema>

export const VpcPeeringAuthorizationListSchema = z.array(VpcPeeringAuthorizationSchema)

export type VpcPeeringAuthorizationList = z.infer<typeof VpcPeeringAuthorizationListSchema>

export const DescribeVpcPeeringAuthorizationsOutputSchema = z.object({
  VpcPeeringAuthorizations: z
    .intersection(
      VpcPeeringAuthorizationListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects that describe all valid VPC peering operations for the current Amazon Web Services account.',
        }),
    )
    .exactOptional(),
})

export type DescribeVpcPeeringAuthorizationsOutput = z.infer<
  typeof DescribeVpcPeeringAuthorizationsOutputSchema
>

export const DescribeVpcPeeringAuthorizationsInputSchema = z.object({})

export type DescribeVpcPeeringAuthorizationsInput = z.infer<
  typeof DescribeVpcPeeringAuthorizationsInputSchema
>

export const VpcPeeringConnectionStatusSchema = z
  .object({
    Code: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z.any().meta({ description: 'Code indicating the status of a VPC peering connection.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({ description: 'Additional messaging associated with the connection status. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents status information for a VPC peering connection. Status codes and messages are provided from EC2 (see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_VpcPeeringConnectionStateReason.html">VpcPeeringConnectionStateReason</a>). Connection status information is also communicated as a fleet event.',
  })

export type VpcPeeringConnectionStatus = z.infer<typeof VpcPeeringConnectionStatusSchema>

export const VpcPeeringConnectionSchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the fleet. This ID determines the ID of the Amazon GameLift VPC for your fleet.',
          }),
      )
      .exactOptional(),
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource for this connection. ',
          }),
      )
      .exactOptional(),
    IpV4CidrBlock: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'CIDR block of IPv4 addresses assigned to the VPC peering connection for the GameLift VPC. The peered VPC also has an IPv4 CIDR block associated with it; these blocks cannot overlap or the peering connection cannot be created. ',
          }),
      )
      .exactOptional(),
    VpcPeeringConnectionId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier that is automatically assigned to the connection record. This ID is referenced in VPC peering connection events, and is used when deleting a connection.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        VpcPeeringConnectionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status information about the connection. Status indicates if a connection is pending, successful, or failed.',
          }),
      )
      .exactOptional(),
    PeerVpcId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for a VPC with resources to be accessed by your Amazon GameLift fleet. The VPC must be in the same Region as your fleet. To look up a VPC ID, use the <a href="https://console.aws.amazon.com/vpc/">VPC Dashboard</a> in the Amazon Web Services Management Console. Learn more about VPC peering in <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/vpc-peering.html">VPC Peering with Amazon GameLift Fleets</a>.',
          }),
      )
      .exactOptional(),
    GameLiftVpcId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the VPC that contains the Amazon GameLift fleet for this connection. This VPC is managed by Amazon GameLift and does not appear in your Amazon Web Services account. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents a peering connection between a VPC on one of your Amazon Web Services accounts and the VPC for your Amazon GameLift fleets. This record may be for an active peering connection or a pending connection that has not yet been established.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
  })

export type VpcPeeringConnection = z.infer<typeof VpcPeeringConnectionSchema>

export const VpcPeeringConnectionListSchema = z.array(VpcPeeringConnectionSchema)

export type VpcPeeringConnectionList = z.infer<typeof VpcPeeringConnectionListSchema>

export const DescribeVpcPeeringConnectionsOutputSchema = z.object({
  VpcPeeringConnections: z
    .intersection(
      VpcPeeringConnectionListSchema,
      z
        .any()
        .meta({
          description: 'A collection of VPC peering connection records that match the request.',
        }),
    )
    .exactOptional(),
})

export type DescribeVpcPeeringConnectionsOutput = z.infer<
  typeof DescribeVpcPeeringConnectionsOutputSchema
>

export const DescribeVpcPeeringConnectionsInputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet. You can use either the fleet ID or ARN value.',
        }),
    )
    .exactOptional(),
})

export type DescribeVpcPeeringConnectionsInput = z.infer<
  typeof DescribeVpcPeeringConnectionsInputSchema
>

export const GetComputeAccessOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z.any().meta({ description: 'The fleet ID of compute resource.' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
  ComputeName: z
    .intersection(
      ComputeNameOrArnSchema,
      z
        .any()
        .meta({ description: 'The name of the compute resource you requested credentials for.' }),
    )
    .exactOptional(),
  ComputeArn: z
    .intersection(
      ComputeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
  Credentials: z
    .intersection(
      AwsCredentialsSchema,
      z.any().meta({ description: 'The access credentials for the compute resource.' }),
    )
    .exactOptional(),
})

export type GetComputeAccessOutput = z.infer<typeof GetComputeAccessOutputSchema>

export const GetComputeAccessInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet that the compute resource is registered to.',
      }),
  ),
  ComputeName: z.intersection(
    ComputeNameOrArnSchema,
    z
      .any()
      .meta({
        description: 'The name of the compute resource you are requesting credentials for.',
      }),
  ),
})

export type GetComputeAccessInput = z.infer<typeof GetComputeAccessInputSchema>

export const ComputeAuthTokenSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\-]+/)
  .min(1)
  .max(64)

export type ComputeAuthToken = z.infer<typeof ComputeAuthTokenSchema>

export const GetComputeAuthTokenOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description: 'A unique identifier for the fleet that the compute is registered to.',
        }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
  ComputeName: z
    .intersection(
      ComputeNameOrArnSchema,
      z
        .any()
        .meta({
          description:
            'The name of the compute resource you are requesting the authentication token for.',
        }),
    )
    .exactOptional(),
  ComputeArn: z
    .intersection(
      ComputeArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift compute resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::compute/compute-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code> ',
        }),
    )
    .exactOptional(),
  AuthToken: z
    .intersection(
      ComputeAuthTokenSchema,
      z
        .any()
        .meta({
          description:
            'The authentication token that your game server uses to authenticate with Amazon GameLift.',
        }),
    )
    .exactOptional(),
  ExpirationTimestamp: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time until the authentication token is no longer valid. To continue using the compute resource for game server hosting, renew the authentication token by using this operation again.',
        }),
    )
    .exactOptional(),
})

export type GetComputeAuthTokenOutput = z.infer<typeof GetComputeAuthTokenOutputSchema>

export const GetComputeAuthTokenInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description: 'A unique identifier for the fleet that the compute is registered to.',
      }),
  ),
  ComputeName: z.intersection(
    ComputeNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'The name of the compute resource you are requesting the authentication token for.',
      }),
  ),
})

export type GetComputeAuthTokenInput = z.infer<typeof GetComputeAuthTokenInputSchema>

export const GetGameSessionLogUrlOutputSchema = z.object({
  PreSignedUrl: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'Location of the requested game session logs, available for download. This URL is valid for 15 minutes, after which S3 will reject any download request using this URL. You can request a new URL any time within the 14-day period that the logs are retained.',
        }),
    )
    .exactOptional(),
})

export type GetGameSessionLogUrlOutput = z.infer<typeof GetGameSessionLogUrlOutputSchema>

export const GetGameSessionLogUrlInputSchema = z.object({
  GameSessionId: z.intersection(
    ArnStringModelSchema,
    z.any().meta({ description: 'A unique identifier for the game session to get logs for. ' }),
  ),
})

export type GetGameSessionLogUrlInput = z.infer<typeof GetGameSessionLogUrlInputSchema>

export const InstanceCredentialsSchema = z
  .object({
    UserName: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'User login string.' }))
      .exactOptional(),
    Secret: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'Secret string. For Windows instances, the secret is a password for use with Windows Remote Desktop. For Linux instances, it is a private key (which must be saved as a <code>.pem</code> file) for use with SSH.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Set of credentials required to remotely access a fleet instance.' })

export type InstanceCredentials = z.infer<typeof InstanceCredentialsSchema>

export const InstanceAccessSchema = z
  .object({
    FleetId: z
      .intersection(
        FleetIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the fleet containing the instance being accessed.',
          }),
      )
      .exactOptional(),
    InstanceId: z
      .intersection(
        InstanceIdSchema,
        z.any().meta({ description: 'A unique identifier for the instance being accessed.' }),
      )
      .exactOptional(),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z.any().meta({ description: 'IP address that is assigned to the instance.' }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        OperatingSystemSchema,
        z.any().meta({ description: 'Operating system that is running on the instance.' }),
      )
      .exactOptional(),
    Credentials: z
      .intersection(
        InstanceCredentialsSchema,
        z.any().meta({ description: 'Credentials required to access the instance.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information required to remotely connect to a fleet instance. ' })

export type InstanceAccess = z.infer<typeof InstanceAccessSchema>

export const GetInstanceAccessOutputSchema = z.object({
  InstanceAccess: z
    .intersection(
      InstanceAccessSchema,
      z
        .any()
        .meta({
          description:
            'The connection information for a fleet instance, including IP address and access credentials.',
        }),
    )
    .exactOptional(),
})

export type GetInstanceAccessOutput = z.infer<typeof GetInstanceAccessOutputSchema>

export const GetInstanceAccessInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet that contains the instance you want access to. You can use either the fleet ID or ARN value. The fleet can be in any of the following statuses: <code>ACTIVATING</code>, <code>ACTIVE</code>, or <code>ERROR</code>. Fleets with an <code>ERROR</code> status may be accessible for a short time before they are deleted.',
      }),
  ),
  InstanceId: z.intersection(
    InstanceIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the instance you want to get access to. You can access an instance in any status.',
      }),
  ),
})

export type GetInstanceAccessInput = z.infer<typeof GetInstanceAccessInputSchema>

export const AliasListSchema = z.array(AliasSchema)

export type AliasList = z.infer<typeof AliasListSchema>

export const ListAliasesOutputSchema = z.object({
  Aliases: z
    .intersection(
      AliasListSchema,
      z
        .any()
        .meta({
          description: 'A collection of alias resources that match the request parameters.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type ListAliasesOutput = z.infer<typeof ListAliasesOutputSchema>

export const ListAliasesInputSchema = z.object({
  RoutingStrategyType: z
    .intersection(
      RoutingStrategyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The routing type to filter results on. Use this parameter to retrieve only aliases with a certain routing type. To retrieve all aliases, leave this parameter empty.</p> <p>Possible routing types include the following:</p> <ul> <li> <p> <b>SIMPLE</b> -- The alias resolves to one specific fleet. Use this type when routing to active fleets.</p> </li> <li> <p> <b>TERMINAL</b> -- The alias does not resolve to a fleet but instead can be used to display a message to the user. A terminal alias throws a TerminalRoutingStrategyException with the <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_RoutingStrategy.html">RoutingStrategy</a> message embedded.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type ListAliasesInput = z.infer<typeof ListAliasesInputSchema>

export const BuildListSchema = z.array(BuildSchema)

export type BuildList = z.infer<typeof BuildListSchema>

export const ListBuildsOutputSchema = z.object({
  Builds: z
    .intersection(
      BuildListSchema,
      z.any().meta({ description: 'A collection of build resources that match the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type ListBuildsOutput = z.infer<typeof ListBuildsOutputSchema>

export const ListBuildsInputSchema = z.object({
  Status: z
    .intersection(
      BuildStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Build status to filter results by. To retrieve all builds, leave this parameter empty.</p> <p>Possible build statuses include the following:</p> <ul> <li> <p> <b>INITIALIZED</b> -- A new build has been defined, but no files have been uploaded. You cannot create fleets for builds that are in this status. When a build is successfully created, the build status is set to this value. </p> </li> <li> <p> <b>READY</b> -- The game build has been successfully uploaded. You can now create new fleets for this build.</p> </li> <li> <p> <b>FAILED</b> -- The game build upload failed. You cannot create new fleets for this build. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
        }),
    )
    .exactOptional(),
})

export type ListBuildsInput = z.infer<typeof ListBuildsInputSchema>

export const ComputeListSchema = z.array(ComputeSchema)

export type ComputeList = z.infer<typeof ComputeListSchema>

export const ListComputeOutputSchema = z.object({
  ComputeList: z
    .intersection(
      ComputeListSchema,
      z
        .any()
        .meta({
          description: 'A list of compute resources registered to the fleet you specified.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type ListComputeOutput = z.infer<typeof ListComputeOutputSchema>

export const ListComputeInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description: 'A unique identifier for the fleet the compute resources are registered to.',
      }),
  ),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The name of the custom location that the compute resources are assigned to.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type ListComputeInput = z.infer<typeof ListComputeInputSchema>

export const FleetIdListSchema = z.array(FleetIdSchema).min(1)

export type FleetIdList = z.infer<typeof FleetIdListSchema>

export const ListFleetsOutputSchema = z.object({
  FleetIds: z
    .intersection(
      FleetIdListSchema,
      z.any().meta({ description: 'A set of fleet IDs that match the list request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type ListFleetsOutput = z.infer<typeof ListFleetsOutputSchema>

export const ListFleetsInputSchema = z.object({
  BuildId: z
    .intersection(
      BuildIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the build to request fleets for. Use this parameter to return only fleets using a specified build. Use either the build ID or ARN value.',
        }),
    )
    .exactOptional(),
  ScriptId: z
    .intersection(
      ScriptIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the Realtime script to request fleets for. Use this parameter to return only fleets using a specified script. Use either the script ID or ARN value.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type ListFleetsInput = z.infer<typeof ListFleetsInputSchema>

export const GameServerGroupsSchema = z.array(GameServerGroupSchema)

export type GameServerGroups = z.infer<typeof GameServerGroupsSchema>

export const ListGameServerGroupsOutputSchema = z.object({
  GameServerGroups: z
    .intersection(
      GameServerGroupsSchema,
      z.any().meta({ description: "The game server groups' game server groups." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListGameServerGroupsOutput = z.infer<typeof ListGameServerGroupsOutputSchema>

export const ListGameServerGroupsInputSchema = z.object({
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z.any().meta({ description: "The game server groups' limit." }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'Specify the pagination token from a previous request to retrieve the next page of results.',
        }),
    )
    .exactOptional(),
})

export type ListGameServerGroupsInput = z.infer<typeof ListGameServerGroupsInputSchema>

export const GameServersSchema = z.array(GameServerSchema)

export type GameServers = z.infer<typeof GameServersSchema>

export const ListGameServersOutputSchema = z.object({
  GameServers: z
    .intersection(
      GameServersSchema,
      z.any().meta({ description: 'A collection of game server objects that match the request.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type ListGameServersOutput = z.infer<typeof ListGameServersOutputSchema>

export const SortOrderSchema = z.enum(['ASCENDING', 'DESCENDING'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const ListGameServersInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'An identifier for the game server group to retrieve a list of game servers from. Use either the name or ARN value.',
      }),
  ),
  SortOrder: z
    .intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            'Indicates how to sort the returned data based on game server registration timestamp. Use <code>ASCENDING</code> to retrieve oldest game servers first, or use <code>DESCENDING</code> to retrieve newest game servers first. If this parameter is left empty, game servers are returned in no particular order.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type ListGameServersInput = z.infer<typeof ListGameServersInputSchema>

export const LocationModelListSchema = z.array(LocationModelSchema)

export type LocationModelList = z.infer<typeof LocationModelListSchema>

export const ListLocationsOutputSchema = z.object({
  Locations: z
    .intersection(
      LocationModelListSchema,
      z.any().meta({ description: 'A collection of locations.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type ListLocationsOutput = z.infer<typeof ListLocationsOutputSchema>

export const LocationFilterSchema = z.enum(['AWS', 'CUSTOM'])

export type LocationFilter = z.infer<typeof LocationFilterSchema>

export const LocationFilterListSchema = z.array(LocationFilterSchema).min(1).max(2)

export type LocationFilterList = z.infer<typeof LocationFilterListSchema>

export const ListLocationsLimitSchema = z.int().min(1).max(200)

export type ListLocationsLimit = z.infer<typeof ListLocationsLimitSchema>

export const ListLocationsInputSchema = z.object({
  Filters: z
    .intersection(
      LocationFilterListSchema,
      z
        .any()
        .meta({
          description: 'Filters the list for <code>AWS</code> or <code>CUSTOM</code> locations.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      ListLocationsLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type ListLocationsInput = z.infer<typeof ListLocationsInputSchema>

export const ScriptListSchema = z.array(ScriptSchema)

export type ScriptList = z.infer<typeof ScriptListSchema>

export const ListScriptsOutputSchema = z.object({
  Scripts: z
    .intersection(
      ScriptListSchema,
      z.any().meta({ description: 'A set of properties describing the requested script.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type ListScriptsOutput = z.infer<typeof ListScriptsOutputSchema>

export const ListScriptsInputSchema = z.object({
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description:
            "A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, don't specify a value.",
        }),
    )
    .exactOptional(),
})

export type ListScriptsInput = z.infer<typeof ListScriptsInputSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The collection of tags assigned to the resource. ' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceNameSchema = z.string().min(1).max(1011)

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to retrieve tags for. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PutScalingPolicyOutputSchema = z.object({
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique.",
        }),
    )
    .exactOptional(),
})

export type PutScalingPolicyOutput = z.infer<typeof PutScalingPolicyOutputSchema>

export const PutScalingPolicyInputSchema = z.object({
  Name: z.intersection(
    NonZeroAndMaxStringSchema,
    z
      .any()
      .meta({
        description:
          "A descriptive label that is associated with a fleet's scaling policy. Policy names do not need to be unique. A fleet can have only one scaling policy with the same name.",
      }),
  ),
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to apply this policy to. You can use either the fleet ID or ARN value. The fleet cannot be in any of the following statuses: ERROR or DELETING.',
      }),
  ),
  ScalingAdjustment: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'Amount of adjustment to make, based on the scaling adjustment type.',
        }),
    )
    .exactOptional(),
  ScalingAdjustmentType: z
    .intersection(
      ScalingAdjustmentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of adjustment to make to a fleet\'s instance count:</p> <ul> <li> <p> <b>ChangeInCapacity</b> -- add (or subtract) the scaling adjustment value from the current instance count. Positive values scale up while negative values scale down.</p> </li> <li> <p> <b>ExactCapacity</b> -- set the instance count to the scaling adjustment value.</p> </li> <li> <p> <b>PercentChangeInCapacity</b> -- increase or reduce the current instance count by the scaling adjustment, read as a percentage. Positive values scale up while negative values scale down; for example, a value of "-10" scales the fleet down by 10%.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Threshold: z
    .intersection(
      DoubleSchema,
      z.any().meta({ description: 'Metric value used to trigger a scaling event.' }),
    )
    .exactOptional(),
  ComparisonOperator: z
    .intersection(
      ComparisonOperatorTypeSchema,
      z
        .any()
        .meta({
          description:
            'Comparison operator to use when measuring the metric against the threshold value.',
        }),
    )
    .exactOptional(),
  EvaluationPeriods: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'Length of time (in minutes) the metric must be at or beyond the threshold before a scaling event is triggered.',
        }),
    )
    .exactOptional(),
  MetricName: z.intersection(
    MetricNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>Name of the Amazon GameLift-defined metric that is used to trigger a scaling adjustment. For detailed descriptions of fleet metrics, see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html">Monitor Amazon GameLift with Amazon CloudWatch</a>. </p> <ul> <li> <p> <b>ActivatingGameSessions</b> -- Game sessions in the process of being created.</p> </li> <li> <p> <b>ActiveGameSessions</b> -- Game sessions that are currently running.</p> </li> <li> <p> <b>ActiveInstances</b> -- Fleet instances that are currently running at least one game session.</p> </li> <li> <p> <b>AvailableGameSessions</b> -- Additional game sessions that fleet could host simultaneously, given current capacity.</p> </li> <li> <p> <b>AvailablePlayerSessions</b> -- Empty player slots in currently active game sessions. This includes game sessions that are not currently accepting players. Reserved player slots are not included.</p> </li> <li> <p> <b>CurrentPlayerSessions</b> -- Player slots in active game sessions that are being used by a player or are reserved for a player. </p> </li> <li> <p> <b>IdleInstances</b> -- Active instances that are currently hosting zero game sessions. </p> </li> <li> <p> <b>PercentAvailableGameSessions</b> -- Unused percentage of the total number of game sessions that a fleet could host simultaneously, given current capacity. Use this metric for a target-based scaling policy.</p> </li> <li> <p> <b>PercentIdleInstances</b> -- Percentage of the total number of active instances that are hosting zero game sessions.</p> </li> <li> <p> <b>QueueDepth</b> -- Pending game session placement requests, in any queue, where the current fleet is the top-priority destination.</p> </li> <li> <p> <b>WaitTime</b> -- Current wait time for pending game session placement requests, in any queue, where the current fleet is the top-priority destination. </p> </li> </ul>',
      }),
  ),
  PolicyType: z
    .intersection(
      PolicyTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of scaling policy to create. For a target-based policy, set the parameter <i>MetricName</i> to 'PercentAvailableGameSessions' and specify a <i>TargetConfiguration</i>. For a rule-based policy set the following parameters: <i>MetricName</i>, <i>ComparisonOperator</i>, <i>Threshold</i>, <i>EvaluationPeriods</i>, <i>ScalingAdjustmentType</i>, and <i>ScalingAdjustment</i>.",
        }),
    )
    .exactOptional(),
  TargetConfiguration: z
    .intersection(
      TargetConfigurationSchema,
      z
        .any()
        .meta({
          description: 'An object that contains settings for a target-based scaling policy.',
        }),
    )
    .exactOptional(),
})

export type PutScalingPolicyInput = z.infer<typeof PutScalingPolicyInputSchema>

export const RegisterComputeOutputSchema = z.object({
  Compute: z
    .intersection(
      ComputeSchema,
      z
        .any()
        .meta({
          description: 'The details of the compute resource you registered to the specified fleet.',
        }),
    )
    .exactOptional(),
})

export type RegisterComputeOutput = z.infer<typeof RegisterComputeOutputSchema>

export const DnsNameInputSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_\-\.]+/)
  .min(1)
  .max(256)

export type DnsNameInput = z.infer<typeof DnsNameInputSchema>

export const RegisterComputeInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to register the compute to. You can use either the fleet ID or ARN value.',
      }),
  ),
  ComputeName: z.intersection(
    ComputeNameSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive label that is associated with the compute resource registered to your fleet.',
      }),
  ),
  CertificatePath: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'The path to the TLS certificate on your compute resource. The path and certificate are not validated by Amazon GameLift.',
        }),
    )
    .exactOptional(),
  DnsName: z
    .intersection(
      DnsNameInputSchema,
      z
        .any()
        .meta({
          description:
            'The DNS name of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        }),
    )
    .exactOptional(),
  IpAddress: z
    .intersection(
      IpAddressSchema,
      z
        .any()
        .meta({
          description:
            'The IP address of the compute resource. Amazon GameLift requires the DNS name or IP address to manage your compute resource.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The name of the custom location you added to the fleet you are registering this compute resource to.',
        }),
    )
    .exactOptional(),
})

export type RegisterComputeInput = z.infer<typeof RegisterComputeInputSchema>

export const RegisterGameServerOutputSchema = z.object({
  GameServer: z
    .intersection(
      GameServerSchema,
      z.any().meta({ description: 'Object that describes the newly registered game server.' }),
    )
    .exactOptional(),
})

export type RegisterGameServerOutput = z.infer<typeof RegisterGameServerOutputSchema>

export const RegisterGameServerInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
  ),
  GameServerId: z.intersection(
    GameServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A custom string that uniquely identifies the game server to register. Game server IDs are developer-defined and must be unique across all game server groups in your Amazon Web Services account.',
      }),
  ),
  InstanceId: z.intersection(
    GameServerInstanceIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the instance where the game server is running. This ID is available in the instance metadata. EC2 instance IDs use a 17-character format, for example: <code>i-1234567890abcdef0</code>.',
      }),
  ),
  ConnectionInfo: z
    .intersection(
      GameServerConnectionInfoSchema,
      z
        .any()
        .meta({
          description:
            'Information that is needed to make inbound client connections to the game server. This might include the IP address and port, DNS name, and other information.',
        }),
    )
    .exactOptional(),
  GameServerData: z
    .intersection(
      GameServerDataSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        }),
    )
    .exactOptional(),
})

export type RegisterGameServerInput = z.infer<typeof RegisterGameServerInputSchema>

export const RequestUploadCredentialsOutputSchema = z.object({
  UploadCredentials: z
    .intersection(
      AwsCredentialsSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Web Services credentials required when uploading a game build to the storage location. These credentials have a limited lifespan and are valid only for the build they were issued for.',
        }),
    )
    .exactOptional(),
  StorageLocation: z
    .intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description: 'Amazon S3 path and key, identifying where the game build files are stored.',
        }),
    )
    .exactOptional(),
})

export type RequestUploadCredentialsOutput = z.infer<typeof RequestUploadCredentialsOutputSchema>

export const RequestUploadCredentialsInputSchema = z.object({
  BuildId: z.intersection(
    BuildIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the build to get credentials for. You can use either the build ID or ARN value. ',
      }),
  ),
})

export type RequestUploadCredentialsInput = z.infer<typeof RequestUploadCredentialsInputSchema>

export const ResolveAliasOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z.any().meta({ description: 'The fleet identifier that the alias is pointing to.' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) associated with the GameLift fleet resource that this alias points to. ',
        }),
    )
    .exactOptional(),
})

export type ResolveAliasOutput = z.infer<typeof ResolveAliasOutputSchema>

export const ResolveAliasInputSchema = z.object({
  AliasId: z.intersection(
    AliasIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier of the alias that you want to retrieve a fleet ID for. You can use either the alias ID or ARN value.',
      }),
  ),
})

export type ResolveAliasInput = z.infer<typeof ResolveAliasInputSchema>

export const ResumeGameServerGroupOutputSchema = z.object({
  GameServerGroup: z
    .intersection(
      GameServerGroupSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the resumed activity.',
        }),
    )
    .exactOptional(),
})

export type ResumeGameServerGroupOutput = z.infer<typeof ResumeGameServerGroupOutputSchema>

export const ResumeGameServerGroupInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
  ),
  ResumeActions: z.intersection(
    GameServerGroupActionsSchema,
    z.any().meta({ description: 'The activity to resume for this game server group.' }),
  ),
})

export type ResumeGameServerGroupInput = z.infer<typeof ResumeGameServerGroupInputSchema>

export const SearchGameSessionsOutputSchema = z.object({
  GameSessions: z
    .intersection(
      GameSessionListSchema,
      z
        .any()
        .meta({
          description:
            'A collection of objects containing game session properties for each session that matches the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates where to resume retrieving results on the next call to this operation. If no token is returned, these results represent the end of the list.',
        }),
    )
    .exactOptional(),
})

export type SearchGameSessionsOutput = z.infer<typeof SearchGameSessionsOutputSchema>

export const SearchGameSessionsInputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the fleet to search for active game sessions. You can use either the fleet ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
    )
    .exactOptional(),
  AliasId: z
    .intersection(
      AliasIdOrArnSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the alias associated with the fleet to search for active game sessions. You can use either the alias ID or ARN value. Each request must reference either a fleet ID or alias ID, but not both.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            "A fleet location to search for game sessions. You can specify a fleet's home Region or a remote location. Use the Amazon Web Services Region code format, such as <code>us-west-2</code>. ",
        }),
    )
    .exactOptional(),
  FilterExpression: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>String containing the search criteria for the session search. If no filter expression is included, the request returns results for all game sessions in the fleet that are in <code>ACTIVE</code> status.</p> <p>A filter expression can contain one or multiple conditions. Each condition consists of the following:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Comparator</b> -- Valid comparators are: <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. </p> </li> <li> <p> <b>Value</b> -- Value to be searched for. Values may be numbers, boolean values (true/false) or strings depending on the operand. String values are case sensitive and must be enclosed in single quotes. Special characters must be escaped. Boolean and string values can only be used with the comparators <code>=</code> and <code>&lt;&gt;</code>. For example, the following filter expression searches on <code>gameSessionName</code>: "<code>FilterExpression": "gameSessionName = \'Matt\\\\\'s Awesome Game 1\'"</code>. </p> </li> </ul> <p>To chain multiple conditions in a single expression, use the logical keywords <code>AND</code>, <code>OR</code>, and <code>NOT</code> and parentheses as needed. For example: <code>x AND y AND NOT z</code>, <code>NOT (x OR y)</code>.</p> <p>Session search evaluates conditions from left to right using the following precedence rules:</p> <ol> <li> <p> <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code> </p> </li> <li> <p>Parentheses</p> </li> <li> <p>NOT</p> </li> <li> <p>AND</p> </li> <li> <p>OR</p> </li> </ol> <p>For example, this filter expression retrieves game sessions hosting at least ten players that have an open player slot: <code>"maximumSessions&gt;=10 AND hasAvailablePlayerSessions=true"</code>. </p>',
        }),
    )
    .exactOptional(),
  SortExpression: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Instructions on how to sort the search results. If no sort expression is included, the request returns results in random order. A sort expression consists of the following elements:</p> <ul> <li> <p> <b>Operand</b> -- Name of a game session attribute. Valid values are <code>gameSessionName</code>, <code>gameSessionId</code>, <code>gameSessionProperties</code>, <code>maximumSessions</code>, <code>creationTimeMillis</code>, <code>playerSessionCount</code>, <code>hasAvailablePlayerSessions</code>.</p> </li> <li> <p> <b>Order</b> -- Valid sort orders are <code>ASC</code> (ascending) and <code>DESC</code> (descending).</p> </li> </ul> <p>For example, this sort expression returns the oldest active sessions first: <code>"SortExpression": "creationTimeMillis ASC"</code>. Results with a null value for the sort operand are returned at the end of the list.</p>',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return. Use this parameter with <code>NextToken</code> to get results as a set of sequential pages. The maximum number of results returned is 20, even if this value is not set or is set higher than 20. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A token that indicates the start of the next sequential page of results. Use the token that is returned with a previous call to this operation. To start at the beginning of the result set, do not specify a value.',
        }),
    )
    .exactOptional(),
})

export type SearchGameSessionsInput = z.infer<typeof SearchGameSessionsInputSchema>

export const StartFleetActionsOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z.any().meta({ description: 'A unique identifier for the fleet to restart actions on.' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
})

export type StartFleetActionsOutput = z.infer<typeof StartFleetActionsOutputSchema>

export const StartFleetActionsInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to restart actions on. You can use either the fleet ID or ARN value.',
      }),
  ),
  Actions: z.intersection(
    FleetActionListSchema,
    z.any().meta({ description: 'List of actions to restart on the fleet.' }),
  ),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The fleet location to restart fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
    )
    .exactOptional(),
})

export type StartFleetActionsInput = z.infer<typeof StartFleetActionsInputSchema>

export const StartGameSessionPlacementOutputSchema = z.object({
  GameSessionPlacement: z
    .intersection(
      GameSessionPlacementSchema,
      z
        .any()
        .meta({
          description:
            'Object that describes the newly created game session placement. This object includes all the information provided in the request, as well as start/end time stamps and placement status. ',
        }),
    )
    .exactOptional(),
})

export type StartGameSessionPlacementOutput = z.infer<typeof StartGameSessionPlacementOutputSchema>

export const DesiredPlayerSessionSchema = z
  .object({
    PlayerId: z
      .intersection(
        NonZeroAndMaxStringSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for a player to associate with the player session.',
          }),
      )
      .exactOptional(),
    PlayerData: z
      .intersection(
        PlayerDataSchema,
        z
          .any()
          .meta({
            description:
              'Developer-defined information related to a player. Amazon GameLift does not use this data, so it can be formatted as needed for use in the game.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Player information for use when creating player sessions using a game session placement request.',
  })

export type DesiredPlayerSession = z.infer<typeof DesiredPlayerSessionSchema>

export const DesiredPlayerSessionListSchema = z.array(DesiredPlayerSessionSchema)

export type DesiredPlayerSessionList = z.infer<typeof DesiredPlayerSessionListSchema>

export const StartGameSessionPlacementInputSchema = z.object({
  PlacementId: z.intersection(
    IdStringModelSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier to assign to the new game session placement. This value is developer-defined. The value must be unique across all Regions and cannot be reused.',
      }),
  ),
  GameSessionQueueName: z.intersection(
    GameSessionQueueNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'Name of the queue to use to place the new game session. You can use either the queue name or ARN value. ',
      }),
  ),
  GameProperties: z
    .intersection(
      GamePropertyListSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
    )
    .exactOptional(),
  MaximumPlayerSessionCount: z.intersection(
    WholeNumberSchema,
    z
      .any()
      .meta({
        description:
          'The maximum number of players that can be connected simultaneously to the game session.',
      }),
  ),
  GameSessionName: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
    )
    .exactOptional(),
  PlayerLatencies: z
    .intersection(
      PlayerLatencyListSchema,
      z
        .any()
        .meta({
          description:
            'A set of values, expressed in milliseconds, that indicates the amount of latency that a player experiences when connected to Amazon Web Services Regions. This information is used to try to place the new game session where it can offer the best possible gameplay experience for the players. ',
        }),
    )
    .exactOptional(),
  DesiredPlayerSessions: z
    .intersection(
      DesiredPlayerSessionListSchema,
      z
        .any()
        .meta({ description: 'Set of information on each player to create a player session for.' }),
    )
    .exactOptional(),
  GameSessionData: z
    .intersection(
      LargeGameSessionDataSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process in the <code>GameSession</code> object with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>).',
        }),
    )
    .exactOptional(),
})

export type StartGameSessionPlacementInput = z.infer<typeof StartGameSessionPlacementInputSchema>

export const StartMatchBackfillOutputSchema = z.object({
  MatchmakingTicket: z
    .intersection(
      MatchmakingTicketSchema,
      z
        .any()
        .meta({
          description:
            'Ticket representing the backfill matchmaking request. This object includes the information in the request, ticket status, and match results as generated during the matchmaking process.',
        }),
    )
    .exactOptional(),
})

export type StartMatchBackfillOutput = z.infer<typeof StartMatchBackfillOutputSchema>

export const StartMatchBackfillInputSchema = z.object({
  TicketId: z
    .intersection(
      MatchmakingIdStringModelSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the match backfill ticket status and retrieve match results.',
        }),
    )
    .exactOptional(),
  ConfigurationName: z.intersection(
    MatchmakingConfigurationNameSchema,
    z
      .any()
      .meta({
        description:
          'Name of the matchmaker to use for this request. You can use either the configuration name or ARN value. The ARN of the matchmaker that was used with the original game session is listed in the <code>GameSession</code> object, <code>MatchmakerData</code> property.',
      }),
  ),
  GameSessionArn: z
    .intersection(
      ArnStringModelSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the game session. Use the game session ID. When using FlexMatch as a standalone matchmaking solution, this parameter is not needed. ',
        }),
    )
    .exactOptional(),
  Players: z.intersection(
    PlayerListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Match information on all players that are currently assigned to the game session. This information is used by the matchmaker to find new players and add them to the existing game.</p> <p>You can include up to 199 <code>Players</code> in a <code>StartMatchBackfill</code> request.</p> <ul> <li> <p>PlayerID, PlayerAttributes, Team -- This information is maintained in the <code>GameSession</code> object, <code>MatchmakerData</code> property, for all players who are currently assigned to the game session. The matchmaker data is in JSON syntax, formatted as a string. For more details, see <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-server.html#match-server-data"> Match Data</a>. </p> <p>The backfill request must specify the team membership for every player. Do not specify team if you are not using backfill.</p> </li> <li> <p>LatencyInMs -- If the matchmaker uses player latency, include a latency value, in milliseconds, for the Region that the game session is currently in. Do not include latency values for any other Region.</p> </li> </ul>',
      }),
  ),
})

export type StartMatchBackfillInput = z.infer<typeof StartMatchBackfillInputSchema>

export const StartMatchmakingOutputSchema = z.object({
  MatchmakingTicket: z
    .intersection(
      MatchmakingTicketSchema,
      z
        .any()
        .meta({
          description:
            'Ticket representing the matchmaking request. This object include the information included in the request, ticket status, and match results as generated during the matchmaking process.',
        }),
    )
    .exactOptional(),
})

export type StartMatchmakingOutput = z.infer<typeof StartMatchmakingOutputSchema>

export const StartMatchmakingInputSchema = z.object({
  TicketId: z
    .intersection(
      MatchmakingIdStringModelSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for a matchmaking ticket. If no ticket ID is specified here, Amazon GameLift will generate one in the form of a UUID. Use this identifier to track the matchmaking ticket status and retrieve match results.',
        }),
    )
    .exactOptional(),
  ConfigurationName: z.intersection(
    MatchmakingConfigurationNameSchema,
    z
      .any()
      .meta({
        description:
          'Name of the matchmaking configuration to use for this request. Matchmaking configurations must exist in the same Region as this request. You can use either the configuration name or ARN value.',
      }),
  ),
  Players: z.intersection(
    PlayerListSchema,
    z
      .any()
      .meta({
        description:
          '<p>Information on each player to be matched. This information must include a player ID, and may contain player attributes and latency data to be used in the matchmaking process. After a successful match, <code>Player</code> objects contain the name of the team the player is assigned to.</p> <p>You can include up to 10 <code>Players</code> in a <code>StartMatchmaking</code> request.</p>',
      }),
  ),
})

export type StartMatchmakingInput = z.infer<typeof StartMatchmakingInputSchema>

export const StopFleetActionsOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z.any().meta({ description: 'A unique identifier for the fleet to stop actions on.' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
})

export type StopFleetActionsOutput = z.infer<typeof StopFleetActionsOutputSchema>

export const StopFleetActionsInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to stop actions on. You can use either the fleet ID or ARN value.',
      }),
  ),
  Actions: z.intersection(
    FleetActionListSchema,
    z.any().meta({ description: 'List of actions to suspend on the fleet. ' }),
  ),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The fleet location to stop fleet actions for. Specify a location in the form of an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
    )
    .exactOptional(),
})

export type StopFleetActionsInput = z.infer<typeof StopFleetActionsInputSchema>

export const StopGameSessionPlacementOutputSchema = z.object({
  GameSessionPlacement: z
    .intersection(
      GameSessionPlacementSchema,
      z
        .any()
        .meta({
          description:
            'Object that describes the canceled game session placement, with <code>CANCELLED</code> status and an end time stamp. ',
        }),
    )
    .exactOptional(),
})

export type StopGameSessionPlacementOutput = z.infer<typeof StopGameSessionPlacementOutputSchema>

export const StopGameSessionPlacementInputSchema = z.object({
  PlacementId: z.intersection(
    IdStringModelSchema,
    z.any().meta({ description: 'A unique identifier for a game session placement to stop.' }),
  ),
})

export type StopGameSessionPlacementInput = z.infer<typeof StopGameSessionPlacementInputSchema>

export const StopMatchmakingOutputSchema = z.object({})

export type StopMatchmakingOutput = z.infer<typeof StopMatchmakingOutputSchema>

export const StopMatchmakingInputSchema = z.object({
  TicketId: z.intersection(
    MatchmakingIdStringModelSchema,
    z.any().meta({ description: 'A unique identifier for a matchmaking ticket.' }),
  ),
})

export type StopMatchmakingInput = z.infer<typeof StopMatchmakingInputSchema>

export const SuspendGameServerGroupOutputSchema = z.object({
  GameServerGroup: z
    .intersection(
      GameServerGroupSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the game server group resource, with the <code>SuspendedActions</code> property updated to reflect the suspended activity.',
        }),
    )
    .exactOptional(),
})

export type SuspendGameServerGroupOutput = z.infer<typeof SuspendGameServerGroupOutputSchema>

export const SuspendGameServerGroupInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
  ),
  SuspendActions: z.intersection(
    GameServerGroupActionsSchema,
    z.any().meta({ description: 'The activity to suspend for this game server group.' }),
  ),
})

export type SuspendGameServerGroupInput = z.infer<typeof SuspendGameServerGroupInputSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to assign tags to. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of one or more tags to assign to the specified Amazon GameLift resource. Tags are developer-defined and structured as key-value pairs. The maximum tag limit may be lower than stated. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html"> Tagging Amazon Web Services Resources</a> for tagging limits.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    AmazonResourceNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that uniquely identifies the Amazon GameLift resource that you want to remove tags from. Amazon GameLift includes resource ARNs in the data object for the resource. You can retrieve the ARN by calling a <code>List</code> or <code>Describe</code> operation for the resource type. ',
      }),
  ),
  TagKeys: z.intersection(
    TagKeyListSchema,
    z
      .any()
      .meta({
        description:
          'A list of one or more tag keys to remove from the specified Amazon GameLift resource. ',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAliasOutputSchema = z.object({
  Alias: z
    .intersection(AliasSchema, z.any().meta({ description: 'The updated alias resource.' }))
    .exactOptional(),
})

export type UpdateAliasOutput = z.infer<typeof UpdateAliasOutputSchema>

export const UpdateAliasInputSchema = z.object({
  AliasId: z.intersection(
    AliasIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the alias that you want to update. You can use either the alias ID or ARN value.',
      }),
  ),
  Name: z
    .intersection(
      NonBlankAndLengthConstraintStringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive label that is associated with an alias. Alias names do not need to be unique.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z.any().meta({ description: 'A human-readable description of the alias.' }),
    )
    .exactOptional(),
  RoutingStrategy: z
    .intersection(
      RoutingStrategySchema,
      z
        .any()
        .meta({
          description:
            'The routing configuration, including routing type and fleet target, for the alias.',
        }),
    )
    .exactOptional(),
})

export type UpdateAliasInput = z.infer<typeof UpdateAliasInputSchema>

export const UpdateBuildOutputSchema = z.object({
  Build: z
    .intersection(BuildSchema, z.any().meta({ description: 'The updated build resource.' }))
    .exactOptional(),
})

export type UpdateBuildOutput = z.infer<typeof UpdateBuildOutputSchema>

export const UpdateBuildInputSchema = z.object({
  BuildId: z.intersection(
    BuildIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the build to update. You can use either the build ID or ARN value. ',
      }),
  ),
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive label associated with a build. Build names don't need to be unique. ",
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique.",
        }),
    )
    .exactOptional(),
})

export type UpdateBuildInput = z.infer<typeof UpdateBuildInputSchema>

export const UpdateFleetAttributesOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z.any().meta({ description: 'A unique identifier for the fleet that was updated.' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateFleetAttributesOutput = z.infer<typeof UpdateFleetAttributesOutputSchema>

export const UpdateFleetAttributesInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to update attribute metadata for. You can use either the fleet ID or ARN value.',
      }),
  ),
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive label that is associated with a fleet. Fleet names do not need to be unique.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z.any().meta({ description: 'A human-readable description of a fleet.' }),
    )
    .exactOptional(),
  NewGameSessionProtectionPolicy: z
    .intersection(
      ProtectionPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The game session protection policy to apply to all new instances created in this fleet. Instances that already exist are not affected. You can set protection for individual instances using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateGameSession.html">UpdateGameSession</a> .</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ResourceCreationLimitPolicy: z
    .intersection(
      ResourceCreationLimitPolicySchema,
      z
        .any()
        .meta({
          description:
            'Policy settings that limit the number of game sessions an individual player can create over a span of time. ',
        }),
    )
    .exactOptional(),
  MetricGroups: z
    .intersection(
      MetricGroupListSchema,
      z
        .any()
        .meta({
          description:
            'The name of a metric group to add this fleet to. Use a metric group in Amazon CloudWatch to aggregate the metrics from multiple fleets. Provide an existing metric group name, or create a new metric group by providing a new name. A fleet can only be in one metric group at a time.',
        }),
    )
    .exactOptional(),
  AnywhereConfiguration: z
    .intersection(
      AnywhereConfigurationSchema,
      z.any().meta({ description: 'Amazon GameLift Anywhere configuration options.' }),
    )
    .exactOptional(),
})

export type UpdateFleetAttributesInput = z.infer<typeof UpdateFleetAttributesInputSchema>

export const UpdateFleetCapacityOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z.any().meta({ description: 'A unique identifier for the fleet that was updated.' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>. ',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The remote location being updated, expressed as an Amazon Web Services Region code, such as <code>us-west-2</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateFleetCapacityOutput = z.infer<typeof UpdateFleetCapacityOutputSchema>

export const UpdateFleetCapacityInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to update capacity settings for. You can use either the fleet ID or ARN value.',
      }),
  ),
  DesiredInstances: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'The number of Amazon EC2 instances you want to maintain in the specified fleet location. This value must fall between the minimum and maximum size limits.',
        }),
    )
    .exactOptional(),
  MinSize: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'The minimum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 0.',
        }),
    )
    .exactOptional(),
  MaxSize: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of instances that are allowed in the specified fleet location. If this parameter is not set, the default is 1.',
        }),
    )
    .exactOptional(),
  Location: z
    .intersection(
      LocationStringModelSchema,
      z
        .any()
        .meta({
          description:
            'The name of a remote location to update fleet capacity settings for, in the form of an Amazon Web Services Region code such as <code>us-west-2</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateFleetCapacityInput = z.infer<typeof UpdateFleetCapacityInputSchema>

export const UpdateFleetPortSettingsOutputSchema = z.object({
  FleetId: z
    .intersection(
      FleetIdSchema,
      z.any().meta({ description: 'A unique identifier for the fleet that was updated.' }),
    )
    .exactOptional(),
  FleetArn: z
    .intersection(
      FleetArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift fleet resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::fleet/fleet-a1234567-b8c9-0d1e-2fa3-b45c6d7e8912</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateFleetPortSettingsOutput = z.infer<typeof UpdateFleetPortSettingsOutputSchema>

export const UpdateFleetPortSettingsInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to update port settings for. You can use either the fleet ID or ARN value.',
      }),
  ),
  InboundPermissionAuthorizations: z
    .intersection(
      IpPermissionsListSchema,
      z
        .any()
        .meta({ description: 'A collection of port settings to be added to the fleet resource.' }),
    )
    .exactOptional(),
  InboundPermissionRevocations: z
    .intersection(
      IpPermissionsListSchema,
      z
        .any()
        .meta({
          description: 'A collection of port settings to be removed from the fleet resource.',
        }),
    )
    .exactOptional(),
})

export type UpdateFleetPortSettingsInput = z.infer<typeof UpdateFleetPortSettingsInputSchema>

export const UpdateGameServerOutputSchema = z.object({
  GameServer: z
    .intersection(
      GameServerSchema,
      z.any().meta({ description: 'Object that describes the newly updated game server.' }),
    )
    .exactOptional(),
})

export type UpdateGameServerOutput = z.infer<typeof UpdateGameServerOutputSchema>

export const GameServerHealthCheckSchema = z.literal('HEALTHY')

export type GameServerHealthCheck = z.infer<typeof GameServerHealthCheckSchema>

export const UpdateGameServerInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group where the game server is running.',
      }),
  ),
  GameServerId: z.intersection(
    GameServerIdSchema,
    z
      .any()
      .meta({ description: 'A custom string that uniquely identifies the game server to update.' }),
  ),
  GameServerData: z
    .intersection(
      GameServerDataSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom game server properties, formatted as a single string value. This data is passed to a game client or service when it requests information on game servers. ',
        }),
    )
    .exactOptional(),
  UtilizationStatus: z
    .intersection(
      GameServerUtilizationStatusSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the game server is available or is currently hosting gameplay.',
        }),
    )
    .exactOptional(),
  HealthCheck: z
    .intersection(
      GameServerHealthCheckSchema,
      z
        .any()
        .meta({
          description:
            "Indicates health status of the game server. A request that includes this parameter updates the game server's <i>LastHealthCheckTime</i> timestamp. ",
        }),
    )
    .exactOptional(),
})

export type UpdateGameServerInput = z.infer<typeof UpdateGameServerInputSchema>

export const UpdateGameServerGroupOutputSchema = z.object({
  GameServerGroup: z
    .intersection(
      GameServerGroupSchema,
      z
        .any()
        .meta({
          description:
            'An object that describes the game server group resource with updated properties. ',
        }),
    )
    .exactOptional(),
})

export type UpdateGameServerGroupOutput = z.infer<typeof UpdateGameServerGroupOutputSchema>

export const UpdateGameServerGroupInputSchema = z.object({
  GameServerGroupName: z.intersection(
    GameServerGroupNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the game server group. Use either the name or ARN value.',
      }),
  ),
  RoleArn: z
    .intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) for an IAM role that allows Amazon GameLift to access your Amazon EC2 Auto Scaling groups.',
        }),
    )
    .exactOptional(),
  InstanceDefinitions: z
    .intersection(
      InstanceDefinitionsSchema,
      z
        .any()
        .meta({
          description:
            'An updated list of Amazon EC2 instance types to use in the Auto Scaling group. The instance definitions must specify at least two different instance types that are supported by Amazon GameLift FleetIQ. This updated list replaces the entire current list of instance definitions for the game server group. For more information on instance types, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html">EC2 Instance Types</a> in the <i>Amazon EC2 User Guide</i>. You can optionally specify capacity weighting for each instance type. If no weight value is specified for an instance type, it is set to the default value "1". For more information about capacity weighting, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-weighting.html"> Instance Weighting for Amazon EC2 Auto Scaling</a> in the Amazon EC2 Auto Scaling User Guide.',
        }),
    )
    .exactOptional(),
  GameServerProtectionPolicy: z
    .intersection(
      GameServerProtectionPolicySchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether instances in the game server group are protected from early termination. Unprotected instances that have active game servers running might be terminated during a scale-down event, causing players to be dropped from the game. Protected instances cannot be terminated while there are active game servers running except in the event of a forced game server group deletion (see ). An exception to this is with Spot Instances, which can be terminated by Amazon Web Services regardless of protection status. This property is set to <code>NO_PROTECTION</code> by default.',
        }),
    )
    .exactOptional(),
  BalancingStrategy: z
    .intersection(
      BalancingStrategySchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates how Amazon GameLift FleetIQ balances the use of Spot Instances and On-Demand Instances in the game server group. Method options include the following:</p> <ul> <li> <p> <code>SPOT_ONLY</code> - Only Spot Instances are used in the game server group. If Spot Instances are unavailable or not viable for game hosting, the game server group provides no hosting capacity until Spot Instances can again be used. Until then, no new instances are started, and the existing nonviable Spot Instances are terminated (after current gameplay ends) and are not replaced.</p> </li> <li> <p> <code>SPOT_PREFERRED</code> - (default value) Spot Instances are used whenever available in the game server group. If Spot Instances are unavailable, the game server group continues to provide hosting capacity by falling back to On-Demand Instances. Existing nonviable Spot Instances are terminated (after current gameplay ends) and are replaced with new On-Demand Instances.</p> </li> <li> <p> <code>ON_DEMAND_ONLY</code> - Only On-Demand Instances are used in the game server group. No Spot Instances are used, even when available, while this balancing strategy is in force.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateGameServerGroupInput = z.infer<typeof UpdateGameServerGroupInputSchema>

export const UpdateGameSessionOutputSchema = z.object({
  GameSession: z
    .intersection(
      GameSessionSchema,
      z.any().meta({ description: 'The updated game session properties.' }),
    )
    .exactOptional(),
})

export type UpdateGameSessionOutput = z.infer<typeof UpdateGameSessionOutputSchema>

export const UpdateGameSessionInputSchema = z.object({
  GameSessionId: z.intersection(
    ArnStringModelSchema,
    z.any().meta({ description: 'A unique identifier for the game session to update. ' }),
  ),
  MaximumPlayerSessionCount: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of players that can be connected simultaneously to the game session.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            'A descriptive label that is associated with a game session. Session names do not need to be unique.',
        }),
    )
    .exactOptional(),
  PlayerSessionCreationPolicy: z
    .intersection(
      PlayerSessionCreationPolicySchema,
      z
        .any()
        .meta({
          description:
            'A policy that determines whether the game session is accepting new players.',
        }),
    )
    .exactOptional(),
  ProtectionPolicy: z
    .intersection(
      ProtectionPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>Game session protection policy to apply to this game session only.</p> <ul> <li> <p> <b>NoProtection</b> -- The game session can be terminated during a scale-down event.</p> </li> <li> <p> <b>FullProtection</b> -- If the game session is in an <code>ACTIVE</code> status, it cannot be terminated during a scale-down event.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateGameSessionInput = z.infer<typeof UpdateGameSessionInputSchema>

export const UpdateGameSessionQueueOutputSchema = z.object({
  GameSessionQueue: z
    .intersection(
      GameSessionQueueSchema,
      z
        .any()
        .meta({ description: 'An object that describes the newly updated game session queue.' }),
    )
    .exactOptional(),
})

export type UpdateGameSessionQueueOutput = z.infer<typeof UpdateGameSessionQueueOutputSchema>

export const UpdateGameSessionQueueInputSchema = z.object({
  Name: z.intersection(
    GameSessionQueueNameOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A descriptive label that is associated with game session queue. Queue names must be unique within each Region. You can use either the queue ID or ARN value. ',
      }),
  ),
  TimeoutInSeconds: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            'The maximum time, in seconds, that a new game session placement request remains in the queue. When a request exceeds this time, the game session placement changes to a <code>TIMED_OUT</code> status.',
        }),
    )
    .exactOptional(),
  PlayerLatencyPolicies: z
    .intersection(
      PlayerLatencyPolicyListSchema,
      z
        .any()
        .meta({
          description:
            'A set of policies that act as a sliding cap on player latency. FleetIQ works to deliver low latency for most players in a game session. These policies ensure that no individual player can be placed into a game with unreasonably high latency. Use multiple policies to gradually relax latency requirements a step at a time. Multiple policies are applied based on their maximum allowed latency, starting with the lowest value. When updating policies, provide a complete collection of policies.',
        }),
    )
    .exactOptional(),
  Destinations: z
    .intersection(
      GameSessionQueueDestinationListSchema,
      z
        .any()
        .meta({
          description:
            'A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue. Destinations are identified by either a fleet ARN or a fleet alias ARN, and are listed in order of placement preference. When updating this list, provide a complete list of destinations.',
        }),
    )
    .exactOptional(),
  FilterConfiguration: z
    .intersection(
      FilterConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A list of locations where a queue is allowed to place new game sessions. Locations are specified in the form of Amazon Web Services Region codes, such as <code>us-west-2</code>. If this parameter is not set, game sessions can be placed in any queue location. To remove an existing filter configuration, pass in an empty set.',
        }),
    )
    .exactOptional(),
  PriorityConfiguration: z
    .intersection(
      PriorityConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Custom settings to use when prioritizing destinations and locations for game session placements. This configuration replaces the FleetIQ default prioritization process. Priority types that are not explicitly named will be automatically applied at the end of the prioritization process. To remove an existing priority configuration, pass in an empty set.',
        }),
    )
    .exactOptional(),
  CustomEventData: z
    .intersection(
      QueueCustomEventDataSchema,
      z
        .any()
        .meta({
          description:
            'Information to be added to all events that are related to this game session queue.',
        }),
    )
    .exactOptional(),
  NotificationTarget: z
    .intersection(
      QueueSnsArnStringModelSchema,
      z
        .any()
        .meta({
          description:
            'An SNS topic ARN that is set up to receive game session placement notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queue-notification.html"> Setting up notifications for game session placement</a>.',
        }),
    )
    .exactOptional(),
})

export type UpdateGameSessionQueueInput = z.infer<typeof UpdateGameSessionQueueInputSchema>

export const UpdateMatchmakingConfigurationOutputSchema = z.object({
  Configuration: z
    .intersection(
      MatchmakingConfigurationSchema,
      z.any().meta({ description: 'The updated matchmaking configuration.' }),
    )
    .exactOptional(),
})

export type UpdateMatchmakingConfigurationOutput = z.infer<
  typeof UpdateMatchmakingConfigurationOutputSchema
>

export const UpdateMatchmakingConfigurationInputSchema = z.object({
  Name: z.intersection(
    MatchmakingConfigurationNameSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the matchmaking configuration to update. You can use either the configuration name or ARN value. ',
      }),
  ),
  Description: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z.any().meta({ description: 'A description for the matchmaking configuration.' }),
    )
    .exactOptional(),
  GameSessionQueueArns: z
    .intersection(
      QueueArnsListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (<a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/s3-arn-format.html">ARN</a>) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it. ARNs are unique across all Regions. Format is <code>arn:aws:gamelift:&lt;region&gt;::gamesessionqueue/&lt;queue name&gt;</code>. Queues can be located in any Region. Queues are used to start new Amazon GameLift-hosted game sessions for matches that are created with this matchmaking configuration. If <code>FlexMatchMode</code> is set to <code>STANDALONE</code>, do not set this parameter.',
        }),
    )
    .exactOptional(),
  RequestTimeoutSeconds: z
    .intersection(
      MatchmakingRequestTimeoutIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out. Requests that fail due to timing out can be resubmitted as needed.',
        }),
    )
    .exactOptional(),
  AcceptanceTimeoutSeconds: z
    .intersection(
      MatchmakingAcceptanceTimeoutIntegerSchema,
      z
        .any()
        .meta({
          description:
            'The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required.',
        }),
    )
    .exactOptional(),
  AcceptanceRequired: z
    .intersection(
      BooleanModelSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether a match that was created with this configuration must be accepted by the matched players. To require acceptance, set to TRUE. With this option enabled, matchmaking tickets use the status <code>REQUIRES_ACCEPTANCE</code> to indicate when a completed potential match is waiting for player acceptance. ',
        }),
    )
    .exactOptional(),
  RuleSetName: z
    .intersection(
      MatchmakingRuleSetNameSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the matchmaking rule set to use with this configuration. You can use either the rule set name or ARN value. A matchmaking configuration can only use rule sets that are defined in the same Region.',
        }),
    )
    .exactOptional(),
  NotificationTarget: z
    .intersection(
      SnsArnStringModelSchema,
      z
        .any()
        .meta({
          description:
            'An SNS topic ARN that is set up to receive matchmaking notifications. See <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-notification.html"> Setting up notifications for matchmaking</a> for more information.',
        }),
    )
    .exactOptional(),
  AdditionalPlayerCount: z
    .intersection(
      WholeNumberSchema,
      z
        .any()
        .meta({
          description:
            "The number of player slots in a match to keep open for future players. For example, if the configuration's rule set specifies a match for a single 12-person team, and the additional player count is set to 2, only 10 players are selected for the match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.",
        }),
    )
    .exactOptional(),
  CustomEventData: z
    .intersection(
      CustomEventDataSchema,
      z
        .any()
        .meta({
          description:
            'Information to add to all events related to the matchmaking configuration. ',
        }),
    )
    .exactOptional(),
  GameProperties: z
    .intersection(
      GamePropertyListSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom properties for a game session, formatted as key:value pairs. These properties are passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the new <code>GameSession</code> object that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
    )
    .exactOptional(),
  GameSessionData: z
    .intersection(
      GameSessionDataSchema,
      z
        .any()
        .meta({
          description:
            'A set of custom game session properties, formatted as a single string value. This data is passed to a game server process with a request to start a new game session (see <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/gamelift-sdk-server-api.html#gamelift-sdk-server-startsession">Start a Game Session</a>). This information is added to the game session that is created for a successful match. This parameter is not used if <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
    )
    .exactOptional(),
  BackfillMode: z
    .intersection(
      BackfillModeSchema,
      z
        .any()
        .meta({
          description:
            'The method that is used to backfill game sessions created with this matchmaking configuration. Specify MANUAL when your game manages backfill requests manually or does not use the match backfill feature. Specify AUTOMATIC to have GameLift create a match backfill request whenever a game session has one or more open slots. Learn more about manual and automatic backfill in <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-backfill.html">Backfill Existing Games with FlexMatch</a>. Automatic backfill is not available when <code>FlexMatchMode</code> is set to <code>STANDALONE</code>.',
        }),
    )
    .exactOptional(),
  FlexMatchMode: z
    .intersection(
      FlexMatchModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution. </p> <ul> <li> <p> <b>STANDALONE</b> - FlexMatch forms matches and returns match information, including players and team assignments, in a <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-events.html#match-events-matchmakingsucceeded"> MatchmakingSucceeded</a> event.</p> </li> <li> <p> <b>WITH_QUEUE</b> - FlexMatch forms matches and uses the specified Amazon GameLift queue to start a game session for the match. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type UpdateMatchmakingConfigurationInput = z.infer<
  typeof UpdateMatchmakingConfigurationInputSchema
>

export const UpdateRuntimeConfigurationOutputSchema = z.object({
  RuntimeConfiguration: z
    .intersection(
      RuntimeConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The runtime configuration currently in use by all instances in the fleet. If the update was successful, all property changes are shown. ',
        }),
    )
    .exactOptional(),
})

export type UpdateRuntimeConfigurationOutput = z.infer<
  typeof UpdateRuntimeConfigurationOutputSchema
>

export const UpdateRuntimeConfigurationInputSchema = z.object({
  FleetId: z.intersection(
    FleetIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the fleet to update runtime configuration for. You can use either the fleet ID or ARN value.',
      }),
  ),
  RuntimeConfiguration: z.intersection(
    RuntimeConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'Instructions for launching server processes on each instance in the fleet. Server processes run either a custom game build executable or a Realtime Servers script. The runtime configuration lists the types of server processes to run on an instance, how to launch them, and the number of processes to run concurrently.',
      }),
  ),
})

export type UpdateRuntimeConfigurationInput = z.infer<typeof UpdateRuntimeConfigurationInputSchema>

export const UpdateScriptOutputSchema = z.object({
  Script: z
    .intersection(
      ScriptSchema,
      z
        .any()
        .meta({
          description:
            "The newly created script record with a unique script ID. The new script's storage location reflects an Amazon S3 location: (1) If the script was uploaded from an S3 bucket under your account, the storage location reflects the information that was provided in the <i>CreateScript</i> request; (2) If the script file was uploaded from a local zip file, the storage location reflects an S3 location controls by the Amazon GameLift service.",
        }),
    )
    .exactOptional(),
})

export type UpdateScriptOutput = z.infer<typeof UpdateScriptOutputSchema>

export const UpdateScriptInputSchema = z.object({
  ScriptId: z.intersection(
    ScriptIdOrArnSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the Realtime script to update. You can use either the script ID or ARN value.',
      }),
  ),
  Name: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "A descriptive label that is associated with a script. Script names don't need to be unique.",
        }),
    )
    .exactOptional(),
  Version: z
    .intersection(
      NonZeroAndMaxStringSchema,
      z
        .any()
        .meta({
          description:
            "Version information associated with a build or script. Version strings don't need to be unique.",
        }),
    )
    .exactOptional(),
  StorageLocation: z
    .intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'The location of the Amazon S3 bucket where a zipped file containing your Realtime scripts is stored. The storage location must specify the Amazon S3 bucket name, the zip file name (the "key"), and a role ARN that allows Amazon GameLift to access the Amazon S3 storage location. The S3 bucket must be in the same Region where you want to create a new script. By default, Amazon GameLift uploads the latest version of the zip file; if you have S3 object versioning turned on, you can use the <code>ObjectVersion</code> parameter to specify an earlier version. ',
        }),
    )
    .exactOptional(),
  ZipFile: z
    .intersection(
      ZipBlobSchema,
      z
        .any()
        .meta({
          description:
            '<p>A data object containing your Realtime scripts and dependencies as a zip file. The zip file can have one or multiple files. Maximum size of a zip file is 5 MB.</p> <p>When using the Amazon Web Services CLI tool to create a script, this parameter is set to the zip file name. It must be prepended with the string "fileb://" to indicate that the file data is a binary object. For example: <code>--zip-file fileb://myRealtimeScript.zip</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateScriptInput = z.infer<typeof UpdateScriptInputSchema>

export const ValidateMatchmakingRuleSetOutputSchema = z.object({
  Valid: z
    .intersection(
      BooleanModelSchema,
      z.any().meta({ description: 'A response indicating whether the rule set is valid.' }),
    )
    .exactOptional(),
})

export type ValidateMatchmakingRuleSetOutput = z.infer<
  typeof ValidateMatchmakingRuleSetOutputSchema
>

export const ValidateMatchmakingRuleSetInputSchema = z.object({
  RuleSetBody: z.intersection(
    RuleSetBodySchema,
    z
      .any()
      .meta({
        description: 'A collection of matchmaking rules to validate, formatted as a JSON string.',
      }),
  ),
})

export type ValidateMatchmakingRuleSetInput = z.infer<typeof ValidateMatchmakingRuleSetInputSchema>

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

export const postXAmzTargetGameLiftAcceptMatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.AcceptMatch'),
  }),
  json: AcceptMatchInputSchema,
  response: AcceptMatchOutputSchema,
})

export const postXAmzTargetGameLiftClaimGameServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ClaimGameServer'),
  }),
  json: ClaimGameServerInputSchema,
  response: ClaimGameServerOutputSchema,
})

export const postXAmzTargetGameLiftCreateAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateAlias'),
  }),
  json: CreateAliasInputSchema,
  response: CreateAliasOutputSchema,
})

export const postXAmzTargetGameLiftCreateBuildHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateBuild'),
  }),
  json: CreateBuildInputSchema,
  response: CreateBuildOutputSchema,
})

export const postXAmzTargetGameLiftCreateFleetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateFleet'),
  }),
  json: CreateFleetInputSchema,
  response: CreateFleetOutputSchema,
})

export const postXAmzTargetGameLiftCreateFleetLocationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateFleetLocations'),
  }),
  json: CreateFleetLocationsInputSchema,
  response: CreateFleetLocationsOutputSchema,
})

export const postXAmzTargetGameLiftCreateGameServerGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateGameServerGroup'),
  }),
  json: CreateGameServerGroupInputSchema,
  response: CreateGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftCreateGameSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateGameSession'),
  }),
  json: CreateGameSessionInputSchema,
  response: CreateGameSessionOutputSchema,
})

export const postXAmzTargetGameLiftCreateGameSessionQueueHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateGameSessionQueue'),
  }),
  json: CreateGameSessionQueueInputSchema,
  response: CreateGameSessionQueueOutputSchema,
})

export const postXAmzTargetGameLiftCreateLocationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateLocation'),
  }),
  json: CreateLocationInputSchema,
  response: CreateLocationOutputSchema,
})

export const postXAmzTargetGameLiftCreateMatchmakingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateMatchmakingConfiguration'),
  }),
  json: CreateMatchmakingConfigurationInputSchema,
  response: CreateMatchmakingConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftCreateMatchmakingRuleSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateMatchmakingRuleSet'),
  }),
  json: CreateMatchmakingRuleSetInputSchema,
  response: CreateMatchmakingRuleSetOutputSchema,
})

export const postXAmzTargetGameLiftCreatePlayerSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreatePlayerSession'),
  }),
  json: CreatePlayerSessionInputSchema,
  response: CreatePlayerSessionOutputSchema,
})

export const postXAmzTargetGameLiftCreatePlayerSessionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreatePlayerSessions'),
  }),
  json: CreatePlayerSessionsInputSchema,
  response: CreatePlayerSessionsOutputSchema,
})

export const postXAmzTargetGameLiftCreateScriptHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateScript'),
  }),
  json: CreateScriptInputSchema,
  response: CreateScriptOutputSchema,
})

export const postXAmzTargetGameLiftCreateVpcPeeringAuthorizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateVpcPeeringAuthorization'),
  }),
  json: CreateVpcPeeringAuthorizationInputSchema,
  response: CreateVpcPeeringAuthorizationOutputSchema,
})

export const postXAmzTargetGameLiftCreateVpcPeeringConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.CreateVpcPeeringConnection'),
  }),
  json: CreateVpcPeeringConnectionInputSchema,
  response: CreateVpcPeeringConnectionOutputSchema,
})

export const postXAmzTargetGameLiftDeleteAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteAlias'),
  }),
  json: DeleteAliasInputSchema,
})

export const postXAmzTargetGameLiftDeleteBuildHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteBuild'),
  }),
  json: DeleteBuildInputSchema,
})

export const postXAmzTargetGameLiftDeleteFleetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteFleet'),
  }),
  json: DeleteFleetInputSchema,
})

export const postXAmzTargetGameLiftDeleteFleetLocationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteFleetLocations'),
  }),
  json: DeleteFleetLocationsInputSchema,
  response: DeleteFleetLocationsOutputSchema,
})

export const postXAmzTargetGameLiftDeleteGameServerGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteGameServerGroup'),
  }),
  json: DeleteGameServerGroupInputSchema,
  response: DeleteGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftDeleteGameSessionQueueHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteGameSessionQueue'),
  }),
  json: DeleteGameSessionQueueInputSchema,
  response: DeleteGameSessionQueueOutputSchema,
})

export const postXAmzTargetGameLiftDeleteLocationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteLocation'),
  }),
  json: DeleteLocationInputSchema,
  response: DeleteLocationOutputSchema,
})

export const postXAmzTargetGameLiftDeleteMatchmakingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteMatchmakingConfiguration'),
  }),
  json: DeleteMatchmakingConfigurationInputSchema,
  response: DeleteMatchmakingConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftDeleteMatchmakingRuleSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteMatchmakingRuleSet'),
  }),
  json: DeleteMatchmakingRuleSetInputSchema,
  response: DeleteMatchmakingRuleSetOutputSchema,
})

export const postXAmzTargetGameLiftDeleteScalingPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteScalingPolicy'),
  }),
  json: DeleteScalingPolicyInputSchema,
})

export const postXAmzTargetGameLiftDeleteScriptHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteScript'),
  }),
  json: DeleteScriptInputSchema,
})

export const postXAmzTargetGameLiftDeleteVpcPeeringAuthorizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteVpcPeeringAuthorization'),
  }),
  json: DeleteVpcPeeringAuthorizationInputSchema,
  response: DeleteVpcPeeringAuthorizationOutputSchema,
})

export const postXAmzTargetGameLiftDeleteVpcPeeringConnectionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeleteVpcPeeringConnection'),
  }),
  json: DeleteVpcPeeringConnectionInputSchema,
  response: DeleteVpcPeeringConnectionOutputSchema,
})

export const postXAmzTargetGameLiftDeregisterComputeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeregisterCompute'),
  }),
  json: DeregisterComputeInputSchema,
  response: DeregisterComputeOutputSchema,
})

export const postXAmzTargetGameLiftDeregisterGameServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DeregisterGameServer'),
  }),
  json: DeregisterGameServerInputSchema,
})

export const postXAmzTargetGameLiftDescribeAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeAlias'),
  }),
  json: DescribeAliasInputSchema,
  response: DescribeAliasOutputSchema,
})

export const postXAmzTargetGameLiftDescribeBuildHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeBuild'),
  }),
  json: DescribeBuildInputSchema,
  response: DescribeBuildOutputSchema,
})

export const postXAmzTargetGameLiftDescribeComputeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeCompute'),
  }),
  json: DescribeComputeInputSchema,
  response: DescribeComputeOutputSchema,
})

export const postXAmzTargetGameLiftDescribeEC2InstanceLimitsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeEC2InstanceLimits'),
  }),
  json: DescribeEC2InstanceLimitsInputSchema,
  response: DescribeEC2InstanceLimitsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetAttributesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetAttributes'),
  }),
  json: DescribeFleetAttributesInputSchema,
  response: DescribeFleetAttributesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetCapacityHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetCapacity'),
  }),
  json: DescribeFleetCapacityInputSchema,
  response: DescribeFleetCapacityOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetEventsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetEvents'),
  }),
  json: DescribeFleetEventsInputSchema,
  response: DescribeFleetEventsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetLocationAttributesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetLocationAttributes'),
  }),
  json: DescribeFleetLocationAttributesInputSchema,
  response: DescribeFleetLocationAttributesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetLocationCapacityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetLocationCapacity'),
  }),
  json: DescribeFleetLocationCapacityInputSchema,
  response: DescribeFleetLocationCapacityOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetLocationUtilizationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetLocationUtilization'),
  }),
  json: DescribeFleetLocationUtilizationInputSchema,
  response: DescribeFleetLocationUtilizationOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetPortSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetPortSettings'),
  }),
  json: DescribeFleetPortSettingsInputSchema,
  response: DescribeFleetPortSettingsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeFleetUtilizationHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeFleetUtilization'),
  }),
  json: DescribeFleetUtilizationInputSchema,
  response: DescribeFleetUtilizationOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeGameServer'),
  }),
  json: DescribeGameServerInputSchema,
  response: DescribeGameServerOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameServerGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeGameServerGroup'),
  }),
  json: DescribeGameServerGroupInputSchema,
  response: DescribeGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameServerInstancesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeGameServerInstances'),
  }),
  json: DescribeGameServerInstancesInputSchema,
  response: DescribeGameServerInstancesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionDetailsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeGameSessionDetails'),
  }),
  json: DescribeGameSessionDetailsInputSchema,
  response: DescribeGameSessionDetailsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionPlacementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeGameSessionPlacement'),
  }),
  json: DescribeGameSessionPlacementInputSchema,
  response: DescribeGameSessionPlacementOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionQueuesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeGameSessionQueues'),
  }),
  json: DescribeGameSessionQueuesInputSchema,
  response: DescribeGameSessionQueuesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeGameSessionsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeGameSessions'),
  }),
  json: DescribeGameSessionsInputSchema,
  response: DescribeGameSessionsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeInstancesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeInstances'),
  }),
  json: DescribeInstancesInputSchema,
  response: DescribeInstancesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeMatchmakingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeMatchmaking'),
  }),
  json: DescribeMatchmakingInputSchema,
  response: DescribeMatchmakingOutputSchema,
})

export const postXAmzTargetGameLiftDescribeMatchmakingConfigurationsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeMatchmakingConfigurations'),
  }),
  json: DescribeMatchmakingConfigurationsInputSchema,
  response: DescribeMatchmakingConfigurationsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeMatchmakingRuleSetsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeMatchmakingRuleSets'),
  }),
  json: DescribeMatchmakingRuleSetsInputSchema,
  response: DescribeMatchmakingRuleSetsOutputSchema,
})

export const postXAmzTargetGameLiftDescribePlayerSessionsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribePlayerSessions'),
  }),
  json: DescribePlayerSessionsInputSchema,
  response: DescribePlayerSessionsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeRuntimeConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeRuntimeConfiguration'),
  }),
  json: DescribeRuntimeConfigurationInputSchema,
  response: DescribeRuntimeConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftDescribeScalingPoliciesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeScalingPolicies'),
  }),
  json: DescribeScalingPoliciesInputSchema,
  response: DescribeScalingPoliciesOutputSchema,
})

export const postXAmzTargetGameLiftDescribeScriptHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeScript'),
  }),
  json: DescribeScriptInputSchema,
  response: DescribeScriptOutputSchema,
})

export const postXAmzTargetGameLiftDescribeVpcPeeringAuthorizationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeVpcPeeringAuthorizations'),
  }),
  json: DescribeVpcPeeringAuthorizationsInputSchema,
  response: DescribeVpcPeeringAuthorizationsOutputSchema,
})

export const postXAmzTargetGameLiftDescribeVpcPeeringConnectionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.DescribeVpcPeeringConnections'),
  }),
  json: DescribeVpcPeeringConnectionsInputSchema,
  response: DescribeVpcPeeringConnectionsOutputSchema,
})

export const postXAmzTargetGameLiftGetComputeAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.GetComputeAccess'),
  }),
  json: GetComputeAccessInputSchema,
  response: GetComputeAccessOutputSchema,
})

export const postXAmzTargetGameLiftGetComputeAuthTokenHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.GetComputeAuthToken'),
  }),
  json: GetComputeAuthTokenInputSchema,
  response: GetComputeAuthTokenOutputSchema,
})

export const postXAmzTargetGameLiftGetGameSessionLogUrlHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.GetGameSessionLogUrl'),
  }),
  json: GetGameSessionLogUrlInputSchema,
  response: GetGameSessionLogUrlOutputSchema,
})

export const postXAmzTargetGameLiftGetInstanceAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.GetInstanceAccess'),
  }),
  json: GetInstanceAccessInputSchema,
  response: GetInstanceAccessOutputSchema,
})

export const postXAmzTargetGameLiftListAliasesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListAliases'),
  }),
  json: ListAliasesInputSchema,
  response: ListAliasesOutputSchema,
})

export const postXAmzTargetGameLiftListBuildsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListBuilds'),
  }),
  json: ListBuildsInputSchema,
  response: ListBuildsOutputSchema,
})

export const postXAmzTargetGameLiftListComputeHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListCompute'),
  }),
  json: ListComputeInputSchema,
  response: ListComputeOutputSchema,
})

export const postXAmzTargetGameLiftListFleetsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListFleets'),
  }),
  json: ListFleetsInputSchema,
  response: ListFleetsOutputSchema,
})

export const postXAmzTargetGameLiftListGameServerGroupsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListGameServerGroups'),
  }),
  json: ListGameServerGroupsInputSchema,
  response: ListGameServerGroupsOutputSchema,
})

export const postXAmzTargetGameLiftListGameServersHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListGameServers'),
  }),
  json: ListGameServersInputSchema,
  response: ListGameServersOutputSchema,
})

export const postXAmzTargetGameLiftListLocationsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListLocations'),
  }),
  json: ListLocationsInputSchema,
  response: ListLocationsOutputSchema,
})

export const postXAmzTargetGameLiftListScriptsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListScripts'),
  }),
  json: ListScriptsInputSchema,
  response: ListScriptsOutputSchema,
})

export const postXAmzTargetGameLiftListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetGameLiftPutScalingPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.PutScalingPolicy'),
  }),
  json: PutScalingPolicyInputSchema,
  response: PutScalingPolicyOutputSchema,
})

export const postXAmzTargetGameLiftRegisterComputeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.RegisterCompute'),
  }),
  json: RegisterComputeInputSchema,
  response: RegisterComputeOutputSchema,
})

export const postXAmzTargetGameLiftRegisterGameServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.RegisterGameServer'),
  }),
  json: RegisterGameServerInputSchema,
  response: RegisterGameServerOutputSchema,
})

export const postXAmzTargetGameLiftRequestUploadCredentialsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.RequestUploadCredentials'),
  }),
  json: RequestUploadCredentialsInputSchema,
  response: RequestUploadCredentialsOutputSchema,
})

export const postXAmzTargetGameLiftResolveAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ResolveAlias'),
  }),
  json: ResolveAliasInputSchema,
  response: ResolveAliasOutputSchema,
})

export const postXAmzTargetGameLiftResumeGameServerGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ResumeGameServerGroup'),
  }),
  json: ResumeGameServerGroupInputSchema,
  response: ResumeGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftSearchGameSessionsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.SearchGameSessions'),
  }),
  json: SearchGameSessionsInputSchema,
  response: SearchGameSessionsOutputSchema,
})

export const postXAmzTargetGameLiftStartFleetActionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.StartFleetActions'),
  }),
  json: StartFleetActionsInputSchema,
  response: StartFleetActionsOutputSchema,
})

export const postXAmzTargetGameLiftStartGameSessionPlacementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.StartGameSessionPlacement'),
  }),
  json: StartGameSessionPlacementInputSchema,
  response: StartGameSessionPlacementOutputSchema,
})

export const postXAmzTargetGameLiftStartMatchBackfillHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.StartMatchBackfill'),
  }),
  json: StartMatchBackfillInputSchema,
  response: StartMatchBackfillOutputSchema,
})

export const postXAmzTargetGameLiftStartMatchmakingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.StartMatchmaking'),
  }),
  json: StartMatchmakingInputSchema,
  response: StartMatchmakingOutputSchema,
})

export const postXAmzTargetGameLiftStopFleetActionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.StopFleetActions'),
  }),
  json: StopFleetActionsInputSchema,
  response: StopFleetActionsOutputSchema,
})

export const postXAmzTargetGameLiftStopGameSessionPlacementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.StopGameSessionPlacement'),
  }),
  json: StopGameSessionPlacementInputSchema,
  response: StopGameSessionPlacementOutputSchema,
})

export const postXAmzTargetGameLiftStopMatchmakingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.StopMatchmaking'),
  }),
  json: StopMatchmakingInputSchema,
  response: StopMatchmakingOutputSchema,
})

export const postXAmzTargetGameLiftSuspendGameServerGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.SuspendGameServerGroup'),
  }),
  json: SuspendGameServerGroupInputSchema,
  response: SuspendGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetGameLiftUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetGameLiftUpdateAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateAlias'),
  }),
  json: UpdateAliasInputSchema,
  response: UpdateAliasOutputSchema,
})

export const postXAmzTargetGameLiftUpdateBuildHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateBuild'),
  }),
  json: UpdateBuildInputSchema,
  response: UpdateBuildOutputSchema,
})

export const postXAmzTargetGameLiftUpdateFleetAttributesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateFleetAttributes'),
  }),
  json: UpdateFleetAttributesInputSchema,
  response: UpdateFleetAttributesOutputSchema,
})

export const postXAmzTargetGameLiftUpdateFleetCapacityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateFleetCapacity'),
  }),
  json: UpdateFleetCapacityInputSchema,
  response: UpdateFleetCapacityOutputSchema,
})

export const postXAmzTargetGameLiftUpdateFleetPortSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateFleetPortSettings'),
  }),
  json: UpdateFleetPortSettingsInputSchema,
  response: UpdateFleetPortSettingsOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateGameServer'),
  }),
  json: UpdateGameServerInputSchema,
  response: UpdateGameServerOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameServerGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateGameServerGroup'),
  }),
  json: UpdateGameServerGroupInputSchema,
  response: UpdateGameServerGroupOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameSessionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateGameSession'),
  }),
  json: UpdateGameSessionInputSchema,
  response: UpdateGameSessionOutputSchema,
})

export const postXAmzTargetGameLiftUpdateGameSessionQueueHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateGameSessionQueue'),
  }),
  json: UpdateGameSessionQueueInputSchema,
  response: UpdateGameSessionQueueOutputSchema,
})

export const postXAmzTargetGameLiftUpdateMatchmakingConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateMatchmakingConfiguration'),
  }),
  json: UpdateMatchmakingConfigurationInputSchema,
  response: UpdateMatchmakingConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftUpdateRuntimeConfigurationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateRuntimeConfiguration'),
  }),
  json: UpdateRuntimeConfigurationInputSchema,
  response: UpdateRuntimeConfigurationOutputSchema,
})

export const postXAmzTargetGameLiftUpdateScriptHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.UpdateScript'),
  }),
  json: UpdateScriptInputSchema,
  response: UpdateScriptOutputSchema,
})

export const postXAmzTargetGameLiftValidateMatchmakingRuleSetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GameLift.ValidateMatchmakingRuleSet'),
  }),
  json: ValidateMatchmakingRuleSetInputSchema,
  response: ValidateMatchmakingRuleSetOutputSchema,
})
