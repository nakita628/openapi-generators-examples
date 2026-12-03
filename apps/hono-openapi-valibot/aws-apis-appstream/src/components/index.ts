import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'String' }),
)

export type String = v.InferOutput<typeof StringSchema>

export const ArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^arn:aws(?:\-cn|\-iso\-b|\-iso|\-us\-gov)?:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.\\-]{0,1023}$/,
    ),
  ),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const ApplicationFleetAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      FleetName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the fleet associated with the application.')),
      ]),
      ApplicationArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the application associated with the fleet.')),
      ]),
    }),
    v.description('Describes the application fleet association.'),
  ),
  v.metadata({ ref: 'ApplicationFleetAssociation' }),
)

export type ApplicationFleetAssociation = v.InferOutput<typeof ApplicationFleetAssociationSchema>

export const AssociateApplicationFleetResultSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationFleetAssociation: v.intersect([
        ApplicationFleetAssociationSchema,
        v.pipe(
          v.any(),
          v.description(
            'If fleet name is specified, this returns the list of applications that are associated to it. If application ARN is specified, this returns the list of fleets to which it is associated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateApplicationFleetResult' }),
)

export type AssociateApplicationFleetResult = v.InferOutput<
  typeof AssociateApplicationFleetResultSchema
>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$/)),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const AssociateApplicationFleetRequestSchema = v.pipe(
  v.object({
    FleetName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
    ApplicationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the application.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateApplicationFleetRequest' }),
)

export type AssociateApplicationFleetRequest = v.InferOutput<
  typeof AssociateApplicationFleetRequestSchema
>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidParameterCombinationException' }),
)

export type InvalidParameterCombinationException = v.InferOutput<
  typeof InvalidParameterCombinationExceptionSchema
>

export const OperationNotPermittedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OperationNotPermittedException' }),
)

export type OperationNotPermittedException = v.InferOutput<
  typeof OperationNotPermittedExceptionSchema
>

export const AssociateApplicationToEntitlementResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateApplicationToEntitlementResult' }),
)

export type AssociateApplicationToEntitlementResult = v.InferOutput<
  typeof AssociateApplicationToEntitlementResultSchema
>

export const AssociateApplicationToEntitlementRequestSchema = v.pipe(
  v.object({
    StackName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the stack.'))]),
    EntitlementName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the entitlement.')),
    ]),
    ApplicationIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the application.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateApplicationToEntitlementRequest' }),
)

export type AssociateApplicationToEntitlementRequest = v.InferOutput<
  typeof AssociateApplicationToEntitlementRequestSchema
>

export const EntitlementNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EntitlementNotFoundException' }),
)

export type EntitlementNotFoundException = v.InferOutput<typeof EntitlementNotFoundExceptionSchema>

export const AssociateFleetResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateFleetResult' }),
)

export type AssociateFleetResult = v.InferOutput<typeof AssociateFleetResultSchema>

export const AssociateFleetRequestSchema = v.pipe(
  v.object({
    FleetName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the fleet. ')),
    ]),
    StackName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the stack.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateFleetRequest' }),
)

export type AssociateFleetRequest = v.InferOutput<typeof AssociateFleetRequestSchema>

export const InvalidAccountStatusExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidAccountStatusException' }),
)

export type InvalidAccountStatusException = v.InferOutput<
  typeof InvalidAccountStatusExceptionSchema
>

export const IncompatibleImageExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IncompatibleImageException' }),
)

export type IncompatibleImageException = v.InferOutput<typeof IncompatibleImageExceptionSchema>

export const UsernameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'Username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const AuthenticationTypeSchema = v.pipe(
  v.picklist(['API', 'SAML', 'USERPOOL', 'AWS_AD']),
  v.metadata({ ref: 'AuthenticationType' }),
)

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const UserStackAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      StackName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the stack that is associated with the user.')),
      ]),
      UserName: v.intersect([
        UsernameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
          ),
        ),
      ]),
      AuthenticationType: v.intersect([
        AuthenticationTypeSchema,
        v.pipe(v.any(), v.description('The authentication type for the user.')),
      ]),
      SendEmailNotification: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether a welcome email is sent to a user after the user is created in the user pool.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes a user in the user pool and the associated stack.'),
  ),
  v.metadata({ ref: 'UserStackAssociation' }),
)

export type UserStackAssociation = v.InferOutput<typeof UserStackAssociationSchema>

export const UserStackAssociationErrorCodeSchema = v.pipe(
  v.picklist(['STACK_NOT_FOUND', 'USER_NAME_NOT_FOUND', 'DIRECTORY_NOT_FOUND', 'INTERNAL_ERROR']),
  v.metadata({ ref: 'UserStackAssociationErrorCode' }),
)

export type UserStackAssociationErrorCode = v.InferOutput<
  typeof UserStackAssociationErrorCodeSchema
>

export const UserStackAssociationErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserStackAssociation: v.intersect([
          UserStackAssociationSchema,
          v.pipe(v.any(), v.description('Information about the user and associated stack.')),
        ]),
        ErrorCode: v.intersect([
          UserStackAssociationErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error code for the error that is returned when a user can’t be associated with or disassociated from a stack.',
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The error message for the error that is returned when a user can’t be associated with or disassociated from a stack.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the error that is returned when a user can’t be associated with or disassociated from a stack. ',
    ),
  ),
  v.metadata({ ref: 'UserStackAssociationError' }),
)

export type UserStackAssociationError = v.InferOutput<typeof UserStackAssociationErrorSchema>

export const UserStackAssociationErrorListSchema = v.pipe(
  v.array(UserStackAssociationErrorSchema),
  v.metadata({ ref: 'UserStackAssociationErrorList' }),
)

export type UserStackAssociationErrorList = v.InferOutput<
  typeof UserStackAssociationErrorListSchema
>

export const BatchAssociateUserStackResultSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.intersect([
        UserStackAssociationErrorListSchema,
        v.pipe(v.any(), v.description('The list of UserStackAssociationError objects.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchAssociateUserStackResult' }),
)

export type BatchAssociateUserStackResult = v.InferOutput<
  typeof BatchAssociateUserStackResultSchema
>

export const UserStackAssociationListSchema = v.pipe(
  v.pipe(v.array(UserStackAssociationSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'UserStackAssociationList' }),
)

export type UserStackAssociationList = v.InferOutput<typeof UserStackAssociationListSchema>

export const BatchAssociateUserStackRequestSchema = v.pipe(
  v.object({
    UserStackAssociations: v.intersect([
      UserStackAssociationListSchema,
      v.pipe(v.any(), v.description('The list of UserStackAssociation objects.')),
    ]),
  }),
  v.metadata({ ref: 'BatchAssociateUserStackRequest' }),
)

export type BatchAssociateUserStackRequest = v.InferOutput<
  typeof BatchAssociateUserStackRequestSchema
>

export const BatchDisassociateUserStackResultSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.intersect([
        UserStackAssociationErrorListSchema,
        v.pipe(v.any(), v.description('The list of UserStackAssociationError objects.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'BatchDisassociateUserStackResult' }),
)

export type BatchDisassociateUserStackResult = v.InferOutput<
  typeof BatchDisassociateUserStackResultSchema
>

export const BatchDisassociateUserStackRequestSchema = v.pipe(
  v.object({
    UserStackAssociations: v.intersect([
      UserStackAssociationListSchema,
      v.pipe(v.any(), v.description('The list of UserStackAssociation objects.')),
    ]),
  }),
  v.metadata({ ref: 'BatchDisassociateUserStackRequest' }),
)

export type BatchDisassociateUserStackRequest = v.InferOutput<
  typeof BatchDisassociateUserStackRequestSchema
>

export const CopyImageResponseSchema = v.pipe(
  v.partial(
    v.object({
      DestinationImageName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the destination image.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CopyImageResponse' }),
)

export type CopyImageResponse = v.InferOutput<typeof CopyImageResponseSchema>

export const RegionNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'RegionName' }),
)

export type RegionName = v.InferOutput<typeof RegionNameSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const CopyImageRequestSchema = v.pipe(
  v.object({
    SourceImageName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the image to copy.')),
    ]),
    DestinationImageName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name that the image will have when it is copied to the destination.'),
      ),
    ]),
    DestinationRegion: v.intersect([
      RegionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The destination region to which the image will be copied. This parameter is required, even if you are copying an image within the same region.',
        ),
      ),
    ]),
    DestinationImageDescription: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description that the image will have when it is copied to the destination.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CopyImageRequest' }),
)

export type CopyImageRequest = v.InferOutput<typeof CopyImageRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const ResourceNotAvailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotAvailableException' }),
)

export type ResourceNotAvailableException = v.InferOutput<
  typeof ResourceNotAvailableExceptionSchema
>

export const S3BucketSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-z\.\-]*(?<!\.)$/), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3Bucket' }),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'S3Key' }),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3LocationSchema = v.pipe(
  v.pipe(
    v.object({
      S3Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('The S3 bucket of the S3 object.')),
      ]),
      S3Key: v.intersect([
        S3KeySchema,
        v.pipe(v.any(), v.description('The S3 key of the S3 object.')),
      ]),
    }),
    v.description('Describes the S3 location.'),
  ),
  v.metadata({ ref: 'S3Location' }),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ScriptDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      ScriptS3Location: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The S3 object location for the script.')),
      ]),
      ExecutablePath: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The run path for the script.')),
      ]),
      ExecutableParameters: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The runtime parameters passed to the run path for the script.'),
          ),
        ]),
      ),
      TimeoutInSeconds: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The run timeout, in seconds, for the script.')),
      ]),
    }),
    v.description('Describes the details of the script.'),
  ),
  v.metadata({ ref: 'ScriptDetails' }),
)

export type ScriptDetails = v.InferOutput<typeof ScriptDetailsSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const AppBlockSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the app block.')),
      ]),
      Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the app block.'))]),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the app block.')),
        ]),
      ),
      DisplayName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The display name of the app block.')),
        ]),
      ),
      SourceS3Location: v.optional(
        v.intersect([
          S3LocationSchema,
          v.pipe(v.any(), v.description('The source S3 location of the app block.')),
        ]),
      ),
      SetupScriptDetails: v.intersect([
        ScriptDetailsSchema,
        v.pipe(v.any(), v.description('The setup script details of the app block.')),
      ]),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The created time of the app block.')),
        ]),
      ),
    }),
    v.description(
      '<p>Describes an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
    ),
  ),
  v.metadata({ ref: 'AppBlock' }),
)

export type AppBlock = v.InferOutput<typeof AppBlockSchema>

export const CreateAppBlockResultSchema = v.pipe(
  v.partial(
    v.object({
      AppBlock: v.intersect([AppBlockSchema, v.pipe(v.any(), v.description('The app block.'))]),
    }),
  ),
  v.metadata({ ref: 'CreateAppBlockResult' }),
)

export type CreateAppBlockResult = v.InferOutput<typeof CreateAppBlockResultSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'DisplayName' }),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsSchema = v.pipe(v.record(v.string(), TagValueSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateAppBlockRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the app block.'))]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the app block.')),
      ]),
    ),
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description('The display name of the app block. This is not displayed to the user.'),
        ),
      ]),
    ),
    SourceS3Location: v.intersect([
      S3LocationSchema,
      v.pipe(v.any(), v.description('The source S3 location of the app block.')),
    ]),
    SetupScriptDetails: v.intersect([
      ScriptDetailsSchema,
      v.pipe(v.any(), v.description('The setup script details of the app block.')),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags assigned to the app block.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAppBlockRequest' }),
)

export type CreateAppBlockRequest = v.InferOutput<typeof CreateAppBlockRequestSchema>

export const MetadataSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const PlatformTypeSchema = v.pipe(
  v.picklist(['WINDOWS', 'WINDOWS_SERVER_2016', 'WINDOWS_SERVER_2019', 'AMAZON_LINUX2']),
  v.metadata({ ref: 'PlatformType' }),
)

export type PlatformType = v.InferOutput<typeof PlatformTypeSchema>

export const PlatformsSchema = v.pipe(
  v.pipe(v.array(PlatformTypeSchema), v.maxLength(4)),
  v.metadata({ ref: 'Platforms' }),
)

export type Platforms = v.InferOutput<typeof PlatformsSchema>

export const StringListSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'StringList' }))

export type StringList = v.InferOutput<typeof StringListSchema>

export const ApplicationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the application.')),
        ]),
        DisplayName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The application name to display.')),
        ]),
        IconURL: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The URL for the application icon. This URL might be time-limited.'),
          ),
        ]),
        LaunchPath: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The path to the application executable in the instance.')),
        ]),
        LaunchParameters: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The arguments that are passed to the application at launch.'),
          ),
        ]),
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there is a problem, the application can be disabled after image creation.',
            ),
          ),
        ]),
        Metadata: v.intersect([
          MetadataSchema,
          v.pipe(v.any(), v.description('Additional attributes that describe the application.')),
        ]),
        WorkingDirectory: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The working directory for the application.')),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description of the application.')),
        ]),
        Arn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the application.')),
        ]),
        AppBlockArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The app block ARN of the application.')),
        ]),
        IconS3Location: v.intersect([
          S3LocationSchema,
          v.pipe(v.any(), v.description('The S3 location of the application icon.')),
        ]),
        Platforms: v.intersect([
          PlatformsSchema,
          v.pipe(v.any(), v.description('The platforms on which the application can run.')),
        ]),
        InstanceFamilies: v.intersect([
          StringListSchema,
          v.pipe(v.any(), v.description('The instance families for the application.')),
        ]),
        CreatedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time at which the application was created within the app block.'),
          ),
        ]),
      }),
    ),
    v.description('Describes an application in the application catalog.'),
  ),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const CreateApplicationResultSchema = v.pipe(
  v.partial(v.object({ Application: ApplicationSchema })),
  v.metadata({ ref: 'CreateApplicationResult' }),
)

export type CreateApplicationResult = v.InferOutput<typeof CreateApplicationResultSchema>

export const CreateApplicationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application. This name is visible to users when display name is not specified.',
        ),
      ),
    ]),
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The display name of the application. This name is visible to users in the application catalog.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
    ),
    IconS3Location: v.intersect([
      S3LocationSchema,
      v.pipe(v.any(), v.description('The location in S3 of the application icon.')),
    ]),
    LaunchPath: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The launch path of the application.')),
    ]),
    WorkingDirectory: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The working directory of the application.')),
      ]),
    ),
    LaunchParameters: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The launch parameters of the application.')),
      ]),
    ),
    Platforms: v.intersect([
      PlatformsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The platforms the application supports. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets.',
        ),
      ),
    ]),
    InstanceFamilies: v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The instance families the application supports. Valid values are GENERAL_PURPOSE and GRAPHICS_G4.',
        ),
      ),
    ]),
    AppBlockArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The app block ARN to which the application should be associated'),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The tags assigned to the application.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateApplicationRequest' }),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const DirectoryNameSchema = v.pipe(v.string(), v.metadata({ ref: 'DirectoryName' }))

export type DirectoryName = v.InferOutput<typeof DirectoryNameSchema>

export const OrganizationalUnitDistinguishedNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2000)),
  v.metadata({ ref: 'OrganizationalUnitDistinguishedName' }),
)

export type OrganizationalUnitDistinguishedName = v.InferOutput<
  typeof OrganizationalUnitDistinguishedNameSchema
>

export const OrganizationalUnitDistinguishedNamesListSchema = v.pipe(
  v.array(OrganizationalUnitDistinguishedNameSchema),
  v.metadata({ ref: 'OrganizationalUnitDistinguishedNamesList' }),
)

export type OrganizationalUnitDistinguishedNamesList = v.InferOutput<
  typeof OrganizationalUnitDistinguishedNamesListSchema
>

export const AccountNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'AccountName' }),
)

export type AccountName = v.InferOutput<typeof AccountNameSchema>

export const AccountPasswordSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
  v.metadata({ ref: 'AccountPassword' }),
)

export type AccountPassword = v.InferOutput<typeof AccountPasswordSchema>

export const ServiceAccountCredentialsSchema = v.pipe(
  v.pipe(
    v.object({
      AccountName: v.intersect([
        AccountNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user name of the account. This account must have the following privileges: create computer objects, join computers to the domain, and change/reset the password on descendant computer objects for the organizational units specified.',
          ),
        ),
      ]),
      AccountPassword: v.intersect([
        AccountPasswordSchema,
        v.pipe(v.any(), v.description('The password for the account.')),
      ]),
    }),
    v.description(
      'Describes the credentials for the service account used by the fleet or image builder to connect to the directory.',
    ),
  ),
  v.metadata({ ref: 'ServiceAccountCredentials' }),
)

export type ServiceAccountCredentials = v.InferOutput<typeof ServiceAccountCredentialsSchema>

export const CertificateBasedAuthStatusSchema = v.pipe(
  v.picklist(['DISABLED', 'ENABLED', 'ENABLED_NO_DIRECTORY_LOGIN_FALLBACK']),
  v.metadata({ ref: 'CertificateBasedAuthStatus' }),
)

export type CertificateBasedAuthStatus = v.InferOutput<typeof CertificateBasedAuthStatusSchema>

export const CertificateBasedAuthPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Status: v.intersect([
          CertificateBasedAuthStatusSchema,
          v.pipe(
            v.any(),
            v.description('The status of the certificate-based authentication properties.'),
          ),
        ]),
        CertificateAuthorityArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the AWS Certificate Manager Private CA resource.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
    ),
  ),
  v.metadata({ ref: 'CertificateBasedAuthProperties' }),
)

export type CertificateBasedAuthProperties = v.InferOutput<
  typeof CertificateBasedAuthPropertiesSchema
>

export const DirectoryConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DirectoryName: v.intersect([
        DirectoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified name of the directory (for example, corp.example.com).',
          ),
        ),
      ]),
      OrganizationalUnitDistinguishedNames: v.optional(
        v.intersect([
          OrganizationalUnitDistinguishedNamesListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The distinguished names of the organizational units for computer accounts.',
            ),
          ),
        ]),
      ),
      ServiceAccountCredentials: v.optional(
        v.intersect([
          ServiceAccountCredentialsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The credentials for the service account used by the fleet or image builder to connect to the directory.',
            ),
          ),
        ]),
      ),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the directory configuration was created.')),
        ]),
      ),
      CertificateBasedAuthProperties: v.optional(
        v.intersect([
          CertificateBasedAuthPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
    ),
  ),
  v.metadata({ ref: 'DirectoryConfig' }),
)

export type DirectoryConfig = v.InferOutput<typeof DirectoryConfigSchema>

export const CreateDirectoryConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryConfig: v.intersect([
        DirectoryConfigSchema,
        v.pipe(v.any(), v.description('Information about the directory configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDirectoryConfigResult' }),
)

export type CreateDirectoryConfigResult = v.InferOutput<typeof CreateDirectoryConfigResultSchema>

export const CreateDirectoryConfigRequestSchema = v.pipe(
  v.object({
    DirectoryName: v.intersect([
      DirectoryNameSchema,
      v.pipe(
        v.any(),
        v.description('The fully qualified name of the directory (for example, corp.example.com).'),
      ),
    ]),
    OrganizationalUnitDistinguishedNames: v.intersect([
      OrganizationalUnitDistinguishedNamesListSchema,
      v.pipe(
        v.any(),
        v.description('The distinguished names of the organizational units for computer accounts.'),
      ),
    ]),
    ServiceAccountCredentials: v.optional(
      v.intersect([
        ServiceAccountCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The credentials for the service account used by the fleet or image builder to connect to the directory.',
          ),
        ),
      ]),
    ),
    CertificateBasedAuthProperties: v.optional(
      v.intersect([
        CertificateBasedAuthPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDirectoryConfigRequest' }),
)

export type CreateDirectoryConfigRequest = v.InferOutput<typeof CreateDirectoryConfigRequestSchema>

export const InvalidRoleExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRoleException' }),
)

export type InvalidRoleException = v.InferOutput<typeof InvalidRoleExceptionSchema>

export const AppVisibilitySchema = v.pipe(
  v.picklist(['ALL', 'ASSOCIATED']),
  v.metadata({ ref: 'AppVisibility' }),
)

export type AppVisibility = v.InferOutput<typeof AppVisibilitySchema>

export const EntitlementAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A supported AWS IAM SAML <code>PrincipalTag</code> attribute that is matched to the associated value when a user identity federates into an Amazon AppStream 2.0 SAML application.</p> <p>The following are valid values:</p> <ul> <li> <p>roles</p> </li> <li> <p>department </p> </li> <li> <p>organization </p> </li> <li> <p>groups </p> </li> <li> <p>title </p> </li> <li> <p>costCenter </p> </li> <li> <p>userType</p> </li> </ul> <p> </p>',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that is matched to a supported SAML attribute name when a user identity federates into an Amazon AppStream 2.0 SAML application. ',
          ),
        ),
      ]),
    }),
    v.description(
      'An attribute associated with an entitlement. Application entitlements work by matching a supported SAML 2.0 attribute name to a value when a user identity federates to an Amazon AppStream 2.0 SAML application.',
    ),
  ),
  v.metadata({ ref: 'EntitlementAttribute' }),
)

export type EntitlementAttribute = v.InferOutput<typeof EntitlementAttributeSchema>

export const EntitlementAttributeListSchema = v.pipe(
  v.pipe(v.array(EntitlementAttributeSchema), v.minLength(1)),
  v.metadata({ ref: 'EntitlementAttributeList' }),
)

export type EntitlementAttributeList = v.InferOutput<typeof EntitlementAttributeListSchema>

export const EntitlementSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the entitlement.')),
      ]),
      StackName: v.intersect([
        NameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the stack with which the entitlement is associated.'),
        ),
      ]),
      Description: v.optional(
        v.intersect([
          DescriptionSchema,
          v.pipe(v.any(), v.description('The description of the entitlement.')),
        ]),
      ),
      AppVisibility: v.intersect([
        AppVisibilitySchema,
        v.pipe(v.any(), v.description('Specifies whether all or selected apps are entitled.')),
      ]),
      Attributes: v.intersect([
        EntitlementAttributeListSchema,
        v.pipe(v.any(), v.description('The attributes of the entitlement.')),
      ]),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time when the entitlement was created.')),
        ]),
      ),
      LastModifiedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time when the entitlement was last modified.')),
        ]),
      ),
    }),
    v.description(
      "Specifies an entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
    ),
  ),
  v.metadata({ ref: 'Entitlement' }),
)

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const CreateEntitlementResultSchema = v.pipe(
  v.partial(
    v.object({
      Entitlement: v.intersect([
        EntitlementSchema,
        v.pipe(v.any(), v.description('The entitlement.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateEntitlementResult' }),
)

export type CreateEntitlementResult = v.InferOutput<typeof CreateEntitlementResultSchema>

export const CreateEntitlementRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the entitlement.'))]),
    StackName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stack with which the entitlement is associated.'),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the entitlement.')),
      ]),
    ),
    AppVisibility: v.intersect([
      AppVisibilitySchema,
      v.pipe(v.any(), v.description('Specifies whether all or selected apps are entitled.')),
    ]),
    Attributes: v.intersect([
      EntitlementAttributeListSchema,
      v.pipe(v.any(), v.description('The attributes of the entitlement.')),
    ]),
  }),
  v.metadata({ ref: 'CreateEntitlementRequest' }),
)

export type CreateEntitlementRequest = v.InferOutput<typeof CreateEntitlementRequestSchema>

export const EntitlementAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EntitlementAlreadyExistsException' }),
)

export type EntitlementAlreadyExistsException = v.InferOutput<
  typeof EntitlementAlreadyExistsExceptionSchema
>

export const FleetTypeSchema = v.pipe(
  v.picklist(['ALWAYS_ON', 'ON_DEMAND', 'ELASTIC']),
  v.metadata({ ref: 'FleetType' }),
)

export type FleetType = v.InferOutput<typeof FleetTypeSchema>

export const ComputeCapacityStatusSchema = v.pipe(
  v.pipe(
    v.object({
      Desired: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The desired number of streaming instances.')),
      ]),
      Running: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The total number of simultaneous streaming instances that are running.'),
          ),
        ]),
      ),
      InUse: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The number of instances in use for streaming.')),
        ]),
      ),
      Available: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of currently available instances that can be used to stream sessions.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes the capacity status for a fleet.'),
  ),
  v.metadata({ ref: 'ComputeCapacityStatus' }),
)

export type ComputeCapacityStatus = v.InferOutput<typeof ComputeCapacityStatusSchema>

export const FleetStateSchema = v.pipe(
  v.picklist(['STARTING', 'RUNNING', 'STOPPING', 'STOPPED']),
  v.metadata({ ref: 'FleetState' }),
)

export type FleetState = v.InferOutput<typeof FleetStateSchema>

export const SubnetIdListSchema = v.pipe(
  v.pipe(v.array(StringSchema), v.description('The subnet identifiers.')),
  v.metadata({ ref: 'SubnetIdList' }),
)

export type SubnetIdList = v.InferOutput<typeof SubnetIdListSchema>

export const SecurityGroupIdListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(StringSchema), v.maxLength(5)),
    v.description('The security group identifiers.'),
  ),
  v.metadata({ ref: 'SecurityGroupIdList' }),
)

export type SecurityGroupIdList = v.InferOutput<typeof SecurityGroupIdListSchema>

export const VpcConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SubnetIds: v.intersect([
          SubnetIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers of the subnets to which a network interface is attached from the fleet instance or image builder instance. Fleet instances use one or more subnets. Image builder instances use one subnet.',
            ),
          ),
        ]),
        SecurityGroupIds: v.intersect([
          SecurityGroupIdListSchema,
          v.pipe(
            v.any(),
            v.description('The identifiers of the security groups for the fleet or image builder.'),
          ),
        ]),
      }),
    ),
    v.description('Describes VPC configuration information for fleets and image builders.'),
  ),
  v.metadata({ ref: 'VpcConfig' }),
)

export type VpcConfig = v.InferOutput<typeof VpcConfigSchema>

export const FleetErrorCodeSchema = v.pipe(
  v.picklist([
    'IAM_SERVICE_ROLE_MISSING_ENI_DESCRIBE_ACTION',
    'IAM_SERVICE_ROLE_MISSING_ENI_CREATE_ACTION',
    'IAM_SERVICE_ROLE_MISSING_ENI_DELETE_ACTION',
    'NETWORK_INTERFACE_LIMIT_EXCEEDED',
    'INTERNAL_SERVICE_ERROR',
    'IAM_SERVICE_ROLE_IS_MISSING',
    'MACHINE_ROLE_IS_MISSING',
    'STS_DISABLED_IN_REGION',
    'SUBNET_HAS_INSUFFICIENT_IP_ADDRESSES',
    'IAM_SERVICE_ROLE_MISSING_DESCRIBE_SUBNET_ACTION',
    'SUBNET_NOT_FOUND',
    'IMAGE_NOT_FOUND',
    'INVALID_SUBNET_CONFIGURATION',
    'SECURITY_GROUPS_NOT_FOUND',
    'IGW_NOT_ATTACHED',
    'IAM_SERVICE_ROLE_MISSING_DESCRIBE_SECURITY_GROUPS_ACTION',
    'FLEET_STOPPED',
    'FLEET_INSTANCE_PROVISIONING_FAILURE',
    'DOMAIN_JOIN_ERROR_FILE_NOT_FOUND',
    'DOMAIN_JOIN_ERROR_ACCESS_DENIED',
    'DOMAIN_JOIN_ERROR_LOGON_FAILURE',
    'DOMAIN_JOIN_ERROR_INVALID_PARAMETER',
    'DOMAIN_JOIN_ERROR_MORE_DATA',
    'DOMAIN_JOIN_ERROR_NO_SUCH_DOMAIN',
    'DOMAIN_JOIN_ERROR_NOT_SUPPORTED',
    'DOMAIN_JOIN_NERR_INVALID_WORKGROUP_NAME',
    'DOMAIN_JOIN_NERR_WORKSTATION_NOT_STARTED',
    'DOMAIN_JOIN_ERROR_DS_MACHINE_ACCOUNT_QUOTA_EXCEEDED',
    'DOMAIN_JOIN_NERR_PASSWORD_EXPIRED',
    'DOMAIN_JOIN_INTERNAL_SERVICE_ERROR',
  ]),
  v.metadata({ ref: 'FleetErrorCode' }),
)

export type FleetErrorCode = v.InferOutput<typeof FleetErrorCodeSchema>

export const FleetErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          FleetErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description('Describes a fleet error.'),
  ),
  v.metadata({ ref: 'FleetError' }),
)

export type FleetError = v.InferOutput<typeof FleetErrorSchema>

export const FleetErrorsSchema = v.pipe(
  v.array(FleetErrorSchema),
  v.metadata({ ref: 'FleetErrors' }),
)

export type FleetErrors = v.InferOutput<typeof FleetErrorsSchema>

export const BooleanObjectSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanObject' }))

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const DomainJoinInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DirectoryName: v.intersect([
          DirectoryNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The fully qualified name of the directory (for example, corp.example.com).',
            ),
          ),
        ]),
        OrganizationalUnitDistinguishedName: v.intersect([
          OrganizationalUnitDistinguishedNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The distinguished name of the organizational unit for computer accounts.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
    ),
  ),
  v.metadata({ ref: 'DomainJoinInfo' }),
)

export type DomainJoinInfo = v.InferOutput<typeof DomainJoinInfoSchema>

export const StreamViewSchema = v.pipe(
  v.picklist(['APP', 'DESKTOP']),
  v.metadata({ ref: 'StreamView' }),
)

export type StreamView = v.InferOutput<typeof StreamViewSchema>

export const UsbDeviceFilterStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^((\w*)\s*(\w*)\s*\,\s*(\w*)\s*\,\s*\*?(\w*)\s*\,\s*\*?(\w*)\s*\,\s*\*?\d*\s*\,\s*\*?\d*\s*\,\s*[0-1]\s*\,\s*[0-1]\s*)$/,
    ),
    v.minCodePoints(0),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'UsbDeviceFilterString' }),
)

export type UsbDeviceFilterString = v.InferOutput<typeof UsbDeviceFilterStringSchema>

export const UsbDeviceFilterStringsSchema = v.pipe(
  v.array(UsbDeviceFilterStringSchema),
  v.metadata({ ref: 'UsbDeviceFilterStrings' }),
)

export type UsbDeviceFilterStrings = v.InferOutput<typeof UsbDeviceFilterStringsSchema>

export const FleetSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the fleet.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
      DisplayName: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The fleet name to display.'))]),
      ),
      Description: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The description to display.'))]),
      ),
      ImageName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the image used to create the fleet.')),
        ]),
      ),
      ImageArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN for the public, private, or shared image.')),
        ]),
      ),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
          ),
        ),
      ]),
      FleetType: v.optional(
        v.intersect([
          FleetTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
            ),
          ),
        ]),
      ),
      ComputeCapacityStatus: v.intersect([
        ComputeCapacityStatusSchema,
        v.pipe(v.any(), v.description('The capacity status for the fleet.')),
      ]),
      MaxUserDurationInSeconds: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance. </p> <p>Specify a value between 600 and 360000.</p>',
            ),
          ),
        ]),
      ),
      DisconnectTimeoutInSeconds: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The amount of time that a streaming session remains active after users disconnect. If they try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance.</p> <p>Specify a value between 60 and 360000.</p>',
            ),
          ),
        ]),
      ),
      State: v.intersect([
        FleetStateSchema,
        v.pipe(v.any(), v.description('The current state for the fleet.')),
      ]),
      VpcConfig: v.optional(
        v.intersect([
          VpcConfigSchema,
          v.pipe(v.any(), v.description('The VPC configuration for the fleet.')),
        ]),
      ),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the fleet was created.')),
        ]),
      ),
      FleetErrors: v.optional(
        v.intersect([FleetErrorsSchema, v.pipe(v.any(), v.description('The fleet errors.'))]),
      ),
      EnableDefaultInternetAccess: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether default internet access is enabled for the fleet.'),
          ),
        ]),
      ),
      DomainJoinInfo: v.optional(
        v.intersect([
          DomainJoinInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
            ),
          ),
        ]),
      ),
      IdleDisconnectTimeoutInSeconds: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
            ),
          ),
        ]),
      ),
      IamRoleArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that is applied to the fleet. To assume a role, the fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      StreamView: v.optional(
        v.intersect([
          StreamViewSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
            ),
          ),
        ]),
      ),
      Platform: v.optional(
        v.intersect([
          PlatformTypeSchema,
          v.pipe(v.any(), v.description('The platform of the fleet.')),
        ]),
      ),
      MaxConcurrentSessions: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The maximum number of concurrent sessions for the fleet.'),
          ),
        ]),
      ),
      UsbDeviceFilterStrings: v.optional(
        v.intersect([
          UsbDeviceFilterStringsSchema,
          v.pipe(
            v.any(),
            v.description('The USB device filter strings associated with the fleet.'),
          ),
        ]),
      ),
      SessionScriptS3Location: v.optional(
        v.intersect([
          S3LocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes a fleet.'),
  ),
  v.metadata({ ref: 'Fleet' }),
)

export type Fleet = v.InferOutput<typeof FleetSchema>

export const CreateFleetResultSchema = v.pipe(
  v.partial(
    v.object({
      Fleet: v.intersect([
        FleetSchema,
        v.pipe(v.any(), v.description('Information about the fleet.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFleetResult' }),
)

export type CreateFleetResult = v.InferOutput<typeof CreateFleetResultSchema>

export const ComputeCapacitySchema = v.pipe(
  v.pipe(
    v.object({
      DesiredInstances: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The desired number of streaming instances.')),
      ]),
    }),
    v.description('Describes the capacity for a fleet.'),
  ),
  v.metadata({ ref: 'ComputeCapacity' }),
)

export type ComputeCapacity = v.InferOutput<typeof ComputeCapacitySchema>

export const CreateFleetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('A unique name for the fleet.'))]),
    ImageName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the image used to create the fleet.')),
      ]),
    ),
    ImageArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the public, private, or shared image to use.')),
      ]),
    ),
    InstanceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
        ),
      ),
    ]),
    FleetType: v.optional(
      v.intersect([
        FleetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
          ),
        ),
      ]),
    ),
    ComputeCapacity: v.optional(
      v.intersect([
        ComputeCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired capacity for the fleet. This is not allowed for Elastic fleets. For Elastic fleets, specify MaxConcurrentSessions instead.',
          ),
        ),
      ]),
    ),
    VpcConfig: v.optional(
      v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones.',
          ),
        ),
      ]),
    ),
    MaxUserDurationInSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
          ),
        ),
      ]),
    ),
    DisconnectTimeoutInSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description to display.')),
      ]),
    ),
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The fleet name to display.')),
      ]),
    ),
    EnableDefaultInternetAccess: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description('Enables or disables default internet access for the fleet.'),
        ),
      ]),
    ),
    DomainJoinInfo: v.optional(
      v.intersect([
        DomainJoinInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. This is not allowed for Elastic fleets. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tags to associate with the fleet. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    IdleDisconnectTimeoutInSeconds: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If they try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
          ),
        ),
      ]),
    ),
    IamRoleArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    StreamView: v.optional(
      v.intersect([
        StreamViewSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
          ),
        ),
      ]),
    ),
    Platform: v.optional(
      v.intersect([
        PlatformTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fleet platform. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
          ),
        ),
      ]),
    ),
    MaxConcurrentSessions: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum concurrent sessions of the Elastic fleet. This is required for Elastic fleets, and not allowed for other fleet types.',
          ),
        ),
      ]),
    ),
    UsbDeviceFilterStrings: v.optional(
      v.intersect([
        UsbDeviceFilterStringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
          ),
        ),
      ]),
    ),
    SessionScriptS3Location: v.optional(
      v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFleetRequest' }),
)

export type CreateFleetRequest = v.InferOutput<typeof CreateFleetRequestSchema>

export const RequestLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestLimitExceededException' }),
)

export type RequestLimitExceededException = v.InferOutput<
  typeof RequestLimitExceededExceptionSchema
>

export const ImageBuilderStateSchema = v.pipe(
  v.picklist([
    'PENDING',
    'UPDATING_AGENT',
    'RUNNING',
    'STOPPING',
    'STOPPED',
    'REBOOTING',
    'SNAPSHOTTING',
    'DELETING',
    'FAILED',
    'UPDATING',
    'PENDING_QUALIFICATION',
  ]),
  v.metadata({ ref: 'ImageBuilderState' }),
)

export type ImageBuilderState = v.InferOutput<typeof ImageBuilderStateSchema>

export const ImageBuilderStateChangeReasonCodeSchema = v.pipe(
  v.picklist(['INTERNAL_ERROR', 'IMAGE_UNAVAILABLE']),
  v.metadata({ ref: 'ImageBuilderStateChangeReasonCode' }),
)

export type ImageBuilderStateChangeReasonCode = v.InferOutput<
  typeof ImageBuilderStateChangeReasonCodeSchema
>

export const ImageBuilderStateChangeReasonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          ImageBuilderStateChangeReasonCodeSchema,
          v.pipe(v.any(), v.description('The state change reason code.')),
        ]),
        Message: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The state change reason message.')),
        ]),
      }),
    ),
    v.description('Describes the reason why the last image builder state change occurred.'),
  ),
  v.metadata({ ref: 'ImageBuilderStateChangeReason' }),
)

export type ImageBuilderStateChangeReason = v.InferOutput<
  typeof ImageBuilderStateChangeReasonSchema
>

export const NetworkAccessConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EniPrivateIpAddress: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The private IP address of the elastic network interface that is attached to instances in your VPC.',
            ),
          ),
        ]),
        EniId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The resource identifier of the elastic network interface that is attached to instances in your VPC. All network interfaces have the eni-xxxxxxxx resource identifier.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the network details of the fleet or image builder instance.'),
  ),
  v.metadata({ ref: 'NetworkAccessConfiguration' }),
)

export type NetworkAccessConfiguration = v.InferOutput<typeof NetworkAccessConfigurationSchema>

export const ResourceErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          FleetErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
        ErrorTimestamp: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the error occurred.')),
        ]),
      }),
    ),
    v.description('Describes a resource error.'),
  ),
  v.metadata({ ref: 'ResourceError' }),
)

export type ResourceError = v.InferOutput<typeof ResourceErrorSchema>

export const ResourceErrorsSchema = v.pipe(
  v.array(ResourceErrorSchema),
  v.metadata({ ref: 'ResourceErrors' }),
)

export type ResourceErrors = v.InferOutput<typeof ResourceErrorsSchema>

export const AppstreamAgentVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'AppstreamAgentVersion' }),
)

export type AppstreamAgentVersion = v.InferOutput<typeof AppstreamAgentVersionSchema>

export const AccessEndpointTypeSchema = v.pipe(
  v.literal('STREAMING'),
  v.metadata({ ref: 'AccessEndpointType' }),
)

export type AccessEndpointType = v.InferOutput<typeof AccessEndpointTypeSchema>

export const AccessEndpointSchema = v.pipe(
  v.pipe(
    v.object({
      EndpointType: v.intersect([
        AccessEndpointTypeSchema,
        v.pipe(v.any(), v.description('The type of interface endpoint.')),
      ]),
      VpceId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier (ID) of the VPC in which the interface endpoint is used.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes an interface VPC endpoint (interface endpoint) that lets you create a private connection between the virtual private cloud (VPC) that you specify and AppStream 2.0. When you specify an interface endpoint for a stack, users of the stack can connect to AppStream 2.0 only through that endpoint. When you specify an interface endpoint for an image builder, administrators can connect to the image builder only through that endpoint.',
    ),
  ),
  v.metadata({ ref: 'AccessEndpoint' }),
)

export type AccessEndpoint = v.InferOutput<typeof AccessEndpointSchema>

export const AccessEndpointListSchema = v.pipe(
  v.pipe(v.array(AccessEndpointSchema), v.minLength(1), v.maxLength(4)),
  v.metadata({ ref: 'AccessEndpointList' }),
)

export type AccessEndpointList = v.InferOutput<typeof AccessEndpointListSchema>

export const ImageBuilderSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the image builder.')),
      ]),
      Arn: v.optional(
        v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the image builder.'))]),
      ),
      ImageArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the image from which this builder was created.'),
          ),
        ]),
      ),
      Description: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The description to display.'))]),
      ),
      DisplayName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The image builder name to display.')),
        ]),
      ),
      VpcConfig: v.optional(
        v.intersect([
          VpcConfigSchema,
          v.pipe(v.any(), v.description('The VPC configuration of the image builder.')),
        ]),
      ),
      InstanceType: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The instance type for the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      Platform: v.optional(
        v.intersect([
          PlatformTypeSchema,
          v.pipe(v.any(), v.description('The operating system platform of the image builder.')),
        ]),
      ),
      IamRoleArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that is applied to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      State: v.optional(
        v.intersect([
          ImageBuilderStateSchema,
          v.pipe(v.any(), v.description('The state of the image builder.')),
        ]),
      ),
      StateChangeReason: v.optional(
        v.intersect([
          ImageBuilderStateChangeReasonSchema,
          v.pipe(v.any(), v.description('The reason why the last state change occurred.')),
        ]),
      ),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time stamp when the image builder was created.')),
        ]),
      ),
      EnableDefaultInternetAccess: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Enables or disables default internet access for the image builder.'),
          ),
        ]),
      ),
      DomainJoinInfo: v.optional(
        v.intersect([
          DomainJoinInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
            ),
          ),
        ]),
      ),
      NetworkAccessConfiguration: v.optional(NetworkAccessConfigurationSchema),
      ImageBuilderErrors: v.optional(
        v.intersect([
          ResourceErrorsSchema,
          v.pipe(v.any(), v.description('The image builder errors.')),
        ]),
      ),
      AppstreamAgentVersion: v.optional(
        v.intersect([
          AppstreamAgentVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version of the AppStream 2.0 agent that is currently being used by the image builder. ',
            ),
          ),
        ]),
      ),
      AccessEndpoints: v.optional(
        v.intersect([
          AccessEndpointListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of virtual private cloud (VPC) interface endpoint objects. Administrators can connect to the image builder only through the specified endpoints.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes a virtual machine that is used to create an image. '),
  ),
  v.metadata({ ref: 'ImageBuilder' }),
)

export type ImageBuilder = v.InferOutput<typeof ImageBuilderSchema>

export const CreateImageBuilderResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageBuilder: v.intersect([
        ImageBuilderSchema,
        v.pipe(v.any(), v.description('Information about the image builder.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateImageBuilderResult' }),
)

export type CreateImageBuilderResult = v.InferOutput<typeof CreateImageBuilderResultSchema>

export const CreateImageBuilderRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('A unique name for the image builder.')),
    ]),
    ImageName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the image used to create the image builder.')),
      ]),
    ),
    ImageArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the public, private, or shared image to use.')),
      ]),
    ),
    InstanceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The instance type to use when launching the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
        ),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description to display.')),
      ]),
    ),
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The image builder name to display.')),
      ]),
    ),
    VpcConfig: v.optional(
      v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC configuration for the image builder. You can specify only one subnet.',
          ),
        ),
      ]),
    ),
    IamRoleArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    EnableDefaultInternetAccess: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description('Enables or disables default internet access for the image builder.'),
        ),
      ]),
    ),
    DomainJoinInfo: v.optional(
      v.intersect([
        DomainJoinInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
          ),
        ),
      ]),
    ),
    AppstreamAgentVersion: v.optional(
      v.intersect([
        AppstreamAgentVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tags to associate with the image builder. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    AccessEndpoints: v.optional(
      v.intersect([
        AccessEndpointListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of interface VPC endpoint (interface endpoint) objects. Administrators can connect to the image builder only through the specified endpoints.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateImageBuilderRequest' }),
)

export type CreateImageBuilderRequest = v.InferOutput<typeof CreateImageBuilderRequestSchema>

export const CreateImageBuilderStreamingURLResultSchema = v.pipe(
  v.partial(
    v.object({
      StreamingURL: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL to start the AppStream 2.0 streaming session.')),
      ]),
      Expires: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateImageBuilderStreamingURLResult' }),
)

export type CreateImageBuilderStreamingURLResult = v.InferOutput<
  typeof CreateImageBuilderStreamingURLResultSchema
>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const CreateImageBuilderStreamingURLRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the image builder.')),
    ]),
    Validity: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 3600 seconds.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateImageBuilderStreamingURLRequest' }),
)

export type CreateImageBuilderStreamingURLRequest = v.InferOutput<
  typeof CreateImageBuilderStreamingURLRequestSchema
>

export const StorageConnectorTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['HOMEFOLDERS', 'GOOGLE_DRIVE', 'ONE_DRIVE']),
    v.description('The type of storage connector.'),
  ),
  v.metadata({ ref: 'StorageConnectorType' }),
)

export type StorageConnectorType = v.InferOutput<typeof StorageConnectorTypeSchema>

export const ResourceIdentifierSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description('The ARN of the resource.'),
  ),
  v.metadata({ ref: 'ResourceIdentifier' }),
)

export type ResourceIdentifier = v.InferOutput<typeof ResourceIdentifierSchema>

export const DomainSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    v.description('GSuite domain for GDrive integration.'),
  ),
  v.metadata({ ref: 'Domain' }),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const DomainListSchema = v.pipe(
  v.pipe(v.array(DomainSchema), v.maxLength(50)),
  v.metadata({ ref: 'DomainList' }),
)

export type DomainList = v.InferOutput<typeof DomainListSchema>

export const StorageConnectorSchema = v.pipe(
  v.pipe(
    v.object({
      ConnectorType: v.intersect([
        StorageConnectorTypeSchema,
        v.pipe(v.any(), v.description('The type of storage connector.')),
      ]),
      ResourceIdentifier: v.optional(
        v.intersect([
          ResourceIdentifierSchema,
          v.pipe(v.any(), v.description('The ARN of the storage connector.')),
        ]),
      ),
      Domains: v.optional(
        v.intersect([
          DomainListSchema,
          v.pipe(v.any(), v.description('The names of the domains for the account.')),
        ]),
      ),
    }),
    v.description('Describes a connector that enables persistent storage for users.'),
  ),
  v.metadata({ ref: 'StorageConnector' }),
)

export type StorageConnector = v.InferOutput<typeof StorageConnectorSchema>

export const StorageConnectorListSchema = v.pipe(
  v.pipe(v.array(StorageConnectorSchema), v.description('The storage connectors.')),
  v.metadata({ ref: 'StorageConnectorList' }),
)

export type StorageConnectorList = v.InferOutput<typeof StorageConnectorListSchema>

export const RedirectURLSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'RedirectURL' }),
)

export type RedirectURL = v.InferOutput<typeof RedirectURLSchema>

export const FeedbackURLSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'FeedbackURL' }),
)

export type FeedbackURL = v.InferOutput<typeof FeedbackURLSchema>

export const StackErrorCodeSchema = v.pipe(
  v.picklist(['STORAGE_CONNECTOR_ERROR', 'INTERNAL_SERVICE_ERROR']),
  v.metadata({ ref: 'StackErrorCode' }),
)

export type StackErrorCode = v.InferOutput<typeof StackErrorCodeSchema>

export const StackErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          StackErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code.')),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The error message.')),
        ]),
      }),
    ),
    v.description('Describes a stack error.'),
  ),
  v.metadata({ ref: 'StackError' }),
)

export type StackError = v.InferOutput<typeof StackErrorSchema>

export const StackErrorsSchema = v.pipe(
  v.pipe(v.array(StackErrorSchema), v.description('The stack errors.')),
  v.metadata({ ref: 'StackErrors' }),
)

export type StackErrors = v.InferOutput<typeof StackErrorsSchema>

export const ActionSchema = v.pipe(
  v.picklist([
    'CLIPBOARD_COPY_FROM_LOCAL_DEVICE',
    'CLIPBOARD_COPY_TO_LOCAL_DEVICE',
    'FILE_UPLOAD',
    'FILE_DOWNLOAD',
    'PRINTING_TO_LOCAL_DEVICE',
    'DOMAIN_PASSWORD_SIGNIN',
    'DOMAIN_SMART_CARD_SIGNIN',
  ]),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const PermissionSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'Permission' }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const UserSettingSchema = v.pipe(
  v.pipe(
    v.object({
      Action: v.intersect([
        ActionSchema,
        v.pipe(v.any(), v.description('The action that is enabled or disabled.')),
      ]),
      Permission: v.intersect([
        PermissionSchema,
        v.pipe(v.any(), v.description('Indicates whether the action is enabled or disabled.')),
      ]),
    }),
    v.description(
      'Describes an action and whether the action is enabled or disabled for users during their streaming sessions.',
    ),
  ),
  v.metadata({ ref: 'UserSetting' }),
)

export type UserSetting = v.InferOutput<typeof UserSettingSchema>

export const UserSettingListSchema = v.pipe(
  v.pipe(v.array(UserSettingSchema), v.minLength(1)),
  v.metadata({ ref: 'UserSettingList' }),
)

export type UserSettingList = v.InferOutput<typeof UserSettingListSchema>

export const SettingsGroupSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'SettingsGroup' }),
)

export type SettingsGroup = v.InferOutput<typeof SettingsGroupSchema>

export const ApplicationSettingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether persistent application settings are enabled for users during their streaming sessions.',
            ),
          ),
        ]),
        SettingsGroup: v.intersect([
          SettingsGroupSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path prefix for the S3 bucket where users’ persistent application settings are stored.',
            ),
          ),
        ]),
        S3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 bucket where users’ persistent application settings are stored. When persistent application settings are enabled for the first time for an account in an AWS Region, an S3 bucket is created. The bucket is unique to the AWS account and the Region. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the persistent application settings for users of a stack.'),
  ),
  v.metadata({ ref: 'ApplicationSettingsResponse' }),
)

export type ApplicationSettingsResponse = v.InferOutput<typeof ApplicationSettingsResponseSchema>

export const EmbedHostDomainSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]/),
      v.maxCodePoints(128),
    ),
    v.description(
      'Specifies a valid domain that can embed AppStream. Valid examples include: ["testorigin.tt--com", "testingorigin.com.us", "test.com.us"] Invalid examples include: ["test,com", ".com", "h*llo.com". ""]',
    ),
  ),
  v.metadata({ ref: 'EmbedHostDomain' }),
)

export type EmbedHostDomain = v.InferOutput<typeof EmbedHostDomainSchema>

export const EmbedHostDomainsSchema = v.pipe(
  v.pipe(v.array(EmbedHostDomainSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'EmbedHostDomains' }),
)

export type EmbedHostDomains = v.InferOutput<typeof EmbedHostDomainsSchema>

export const PreferredProtocolSchema = v.pipe(
  v.picklist(['TCP', 'UDP']),
  v.metadata({ ref: 'PreferredProtocol' }),
)

export type PreferredProtocol = v.InferOutput<typeof PreferredProtocolSchema>

export const StreamingExperienceSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PreferredProtocol: v.intersect([
          PreferredProtocolSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred protocol that you want to use while streaming your application.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
    ),
  ),
  v.metadata({ ref: 'StreamingExperienceSettings' }),
)

export type StreamingExperienceSettings = v.InferOutput<typeof StreamingExperienceSettingsSchema>

export const StackSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.optional(
        v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the stack.'))]),
      ),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the stack.'))]),
      Description: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The description to display.'))]),
      ),
      DisplayName: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The stack name to display.'))]),
      ),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the stack was created.')),
        ]),
      ),
      StorageConnectors: v.optional(
        v.intersect([
          StorageConnectorListSchema,
          v.pipe(v.any(), v.description('The storage connectors to enable.')),
        ]),
      ),
      RedirectURL: v.optional(
        v.intersect([
          RedirectURLSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL that users are redirected to after their streaming session ends.',
            ),
          ),
        ]),
      ),
      FeedbackURL: v.optional(
        v.intersect([
          FeedbackURLSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
            ),
          ),
        ]),
      ),
      StackErrors: v.optional(
        v.intersect([
          StackErrorsSchema,
          v.pipe(v.any(), v.description('The errors for the stack.')),
        ]),
      ),
      UserSettings: v.optional(
        v.intersect([
          UserSettingListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The actions that are enabled or disabled for users during their streaming sessions. By default these actions are enabled.',
            ),
          ),
        ]),
      ),
      ApplicationSettings: v.optional(
        v.intersect([
          ApplicationSettingsResponseSchema,
          v.pipe(
            v.any(),
            v.description('The persistent application settings for users of the stack.'),
          ),
        ]),
      ),
      AccessEndpoints: v.optional(
        v.intersect([
          AccessEndpointListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of virtual private cloud (VPC) interface endpoint objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints. ',
            ),
          ),
        ]),
      ),
      EmbedHostDomains: v.optional(
        v.intersect([
          EmbedHostDomainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions.',
            ),
          ),
        ]),
      ),
      StreamingExperienceSettings: v.optional(
        v.intersect([
          StreamingExperienceSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes a stack.'),
  ),
  v.metadata({ ref: 'Stack' }),
)

export type Stack = v.InferOutput<typeof StackSchema>

export const CreateStackResultSchema = v.pipe(
  v.partial(
    v.object({
      Stack: v.intersect([
        StackSchema,
        v.pipe(v.any(), v.description('Information about the stack.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateStackResult' }),
)

export type CreateStackResult = v.InferOutput<typeof CreateStackResultSchema>

export const ApplicationSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables or disables persistent application settings for users during their streaming sessions. ',
          ),
        ),
      ]),
      SettingsGroup: v.optional(
        v.intersect([
          SettingsGroupSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path prefix for the S3 bucket where users’ persistent application settings are stored. You can allow the same persistent application settings to be used across multiple stacks by specifying the same settings group for each stack. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('The persistent application settings for users of a stack.'),
  ),
  v.metadata({ ref: 'ApplicationSettings' }),
)

export type ApplicationSettings = v.InferOutput<typeof ApplicationSettingsSchema>

export const CreateStackRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the stack.'))]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description to display.')),
      ]),
    ),
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The stack name to display.')),
      ]),
    ),
    StorageConnectors: v.optional(
      v.intersect([
        StorageConnectorListSchema,
        v.pipe(v.any(), v.description('The storage connectors to enable.')),
      ]),
    ),
    RedirectURL: v.optional(
      v.intersect([
        RedirectURLSchema,
        v.pipe(
          v.any(),
          v.description('The URL that users are redirected to after their streaming session ends.'),
        ),
      ]),
    ),
    FeedbackURL: v.optional(
      v.intersect([
        FeedbackURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
          ),
        ),
      ]),
    ),
    UserSettings: v.optional(
      v.intersect([
        UserSettingListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled. ',
          ),
        ),
      ]),
    ),
    ApplicationSettings: v.optional(
      v.intersect([
        ApplicationSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tags to associate with the stack. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    AccessEndpoints: v.optional(
      v.intersect([
        AccessEndpointListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
          ),
        ),
      ]),
    ),
    EmbedHostDomains: v.optional(
      v.intersect([
        EmbedHostDomainsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
          ),
        ),
      ]),
    ),
    StreamingExperienceSettings: v.optional(
      v.intersect([
        StreamingExperienceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateStackRequest' }),
)

export type CreateStackRequest = v.InferOutput<typeof CreateStackRequestSchema>

export const CreateStreamingURLResultSchema = v.pipe(
  v.partial(
    v.object({
      StreamingURL: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL to start the AppStream 2.0 streaming session.')),
      ]),
      Expires: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateStreamingURLResult' }),
)

export type CreateStreamingURLResult = v.InferOutput<typeof CreateStreamingURLResultSchema>

export const StreamingUrlUserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w+=,.@-]*/), v.minCodePoints(2), v.maxCodePoints(32)),
  v.metadata({ ref: 'StreamingUrlUserId' }),
)

export type StreamingUrlUserId = v.InferOutput<typeof StreamingUrlUserIdSchema>

export const CreateStreamingURLRequestSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the stack.')),
    ]),
    FleetName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the fleet.')),
    ]),
    UserId: v.intersect([
      StreamingUrlUserIdSchema,
      v.pipe(v.any(), v.description('The identifier of the user.')),
    ]),
    ApplicationId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the application to launch after the session starts. This is the name that you specified as <b>Name</b> in the Image Assistant. If your fleet is enabled for the <b>Desktop</b> stream view, you can also choose to launch directly to the operating system desktop. To do so, specify <b>Desktop</b>.',
          ),
        ),
      ]),
    ),
    Validity: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 60 seconds.',
          ),
        ),
      ]),
    ),
    SessionContext: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The session context. For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/managing-stacks-fleets.html#managing-stacks-fleets-parameters">Session Context</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateStreamingURLRequest' }),
)

export type CreateStreamingURLRequest = v.InferOutput<typeof CreateStreamingURLRequestSchema>

export const ImageStateSchema = v.pipe(
  v.picklist(['PENDING', 'AVAILABLE', 'FAILED', 'COPYING', 'DELETING', 'CREATING', 'IMPORTING']),
  v.metadata({ ref: 'ImageState' }),
)

export type ImageState = v.InferOutput<typeof ImageStateSchema>

export const VisibilityTypeSchema = v.pipe(
  v.picklist(['PUBLIC', 'PRIVATE', 'SHARED']),
  v.metadata({ ref: 'VisibilityType' }),
)

export type VisibilityType = v.InferOutput<typeof VisibilityTypeSchema>

export const ImageStateChangeReasonCodeSchema = v.pipe(
  v.picklist(['INTERNAL_ERROR', 'IMAGE_BUILDER_NOT_AVAILABLE', 'IMAGE_COPY_FAILURE']),
  v.metadata({ ref: 'ImageStateChangeReasonCode' }),
)

export type ImageStateChangeReasonCode = v.InferOutput<typeof ImageStateChangeReasonCodeSchema>

export const ImageStateChangeReasonSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Code: v.intersect([
          ImageStateChangeReasonCodeSchema,
          v.pipe(v.any(), v.description('The state change reason code.')),
        ]),
        Message: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The state change reason message.')),
        ]),
      }),
    ),
    v.description('Describes the reason why the last image state change occurred.'),
  ),
  v.metadata({ ref: 'ImageStateChangeReason' }),
)

export type ImageStateChangeReason = v.InferOutput<typeof ImageStateChangeReasonSchema>

export const ApplicationsSchema = v.pipe(
  v.array(ApplicationSchema),
  v.metadata({ ref: 'Applications' }),
)

export type Applications = v.InferOutput<typeof ApplicationsSchema>

export const ImagePermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowFleet: v.intersect([
          BooleanObjectSchema,
          v.pipe(v.any(), v.description('Indicates whether the image can be used for a fleet.')),
        ]),
        allowImageBuilder: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether the image can be used for an image builder.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the permissions for an image. '),
  ),
  v.metadata({ ref: 'ImagePermissions' }),
)

export type ImagePermissions = v.InferOutput<typeof ImagePermissionsSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the image.'))]),
      Arn: v.optional(
        v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the image.'))]),
      ),
      BaseImageArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the image from which this image was created.')),
        ]),
      ),
      DisplayName: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The image name to display.'))]),
      ),
      State: v.optional(
        v.intersect([
          ImageStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'The image starts in the <code>PENDING</code> state. If image creation succeeds, the state is <code>AVAILABLE</code>. If image creation fails, the state is <code>FAILED</code>.',
            ),
          ),
        ]),
      ),
      Visibility: v.optional(
        v.intersect([
          VisibilityTypeSchema,
          v.pipe(v.any(), v.description('Indicates whether the image is public or private.')),
        ]),
      ),
      ImageBuilderSupported: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Indicates whether an image builder can be launched from this image.'),
          ),
        ]),
      ),
      ImageBuilderName: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the image builder that was used to create the private image. If the image is shared, this value is null.',
            ),
          ),
        ]),
      ),
      Platform: v.optional(
        v.intersect([
          PlatformTypeSchema,
          v.pipe(v.any(), v.description('The operating system platform of the image.')),
        ]),
      ),
      Description: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The description to display.'))]),
      ),
      StateChangeReason: v.optional(
        v.intersect([
          ImageStateChangeReasonSchema,
          v.pipe(v.any(), v.description('The reason why the last state change occurred.')),
        ]),
      ),
      Applications: v.optional(
        v.intersect([
          ApplicationsSchema,
          v.pipe(v.any(), v.description('The applications associated with the image.')),
        ]),
      ),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time the image was created.')),
        ]),
      ),
      PublicBaseImageReleasedDate: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The release date of the public base image. For private images, this date is the release date of the base image from which the image was created.',
            ),
          ),
        ]),
      ),
      AppstreamAgentVersion: v.optional(
        v.intersect([
          AppstreamAgentVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version of the AppStream 2.0 agent to use for instances that are launched from this image. ',
            ),
          ),
        ]),
      ),
      ImagePermissions: v.optional(
        v.intersect([
          ImagePermissionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The permissions to provide to the destination AWS account for the specified image.',
            ),
          ),
        ]),
      ),
      ImageErrors: v.optional(
        v.intersect([
          ResourceErrorsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes the errors that are returned when a new image can't be created.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes an image.'),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const CreateUpdatedImageResultSchema = v.pipe(
  v.partial(
    v.object({
      image: ImageSchema,
      canUpdateImage: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether a new image can be created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUpdatedImageResult' }),
)

export type CreateUpdatedImageResult = v.InferOutput<typeof CreateUpdatedImageResultSchema>

export const CreateUpdatedImageRequestSchema = v.pipe(
  v.object({
    existingImageName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the image to update.')),
    ]),
    newImageName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the new image. The name must be unique within the AWS account and Region.',
        ),
      ),
    ]),
    newImageDescription: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description to display for the new image.')),
      ]),
    ),
    newImageDisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The name to display for the new image.')),
      ]),
    ),
    newImageTags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The tags to associate with the new image. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    dryRun: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to display the status of image update availability before AppStream 2.0 initiates the process of creating a new updated image. If this value is set to <code>true</code>, AppStream 2.0 displays whether image updates are available. If this value is set to <code>false</code>, AppStream 2.0 initiates the process of creating a new updated image without displaying whether image updates are available.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateUpdatedImageRequest' }),
)

export type CreateUpdatedImageRequest = v.InferOutput<typeof CreateUpdatedImageRequestSchema>

export const UsageReportScheduleSchema = v.pipe(
  v.literal('DAILY'),
  v.metadata({ ref: 'UsageReportSchedule' }),
)

export type UsageReportSchedule = v.InferOutput<typeof UsageReportScheduleSchema>

export const CreateUsageReportSubscriptionResultSchema = v.pipe(
  v.partial(
    v.object({
      S3BucketName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
          ),
        ),
      ]),
      Schedule: v.intersect([
        UsageReportScheduleSchema,
        v.pipe(v.any(), v.description('The schedule for generating usage reports.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateUsageReportSubscriptionResult' }),
)

export type CreateUsageReportSubscriptionResult = v.InferOutput<
  typeof CreateUsageReportSubscriptionResultSchema
>

export const CreateUsageReportSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateUsageReportSubscriptionRequest' }),
)

export type CreateUsageReportSubscriptionRequest = v.InferOutput<
  typeof CreateUsageReportSubscriptionRequestSchema
>

export const CreateUserResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateUserResult' }),
)

export type CreateUserResult = v.InferOutput<typeof CreateUserResultSchema>

export const MessageActionSchema = v.pipe(
  v.picklist(['SUPPRESS', 'RESEND']),
  v.metadata({ ref: 'MessageAction' }),
)

export type MessageAction = v.InferOutput<typeof MessageActionSchema>

export const UserAttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9_\-\s]+$/), v.maxCodePoints(2048)),
  v.metadata({ ref: 'UserAttributeValue' }),
)

export type UserAttributeValue = v.InferOutput<typeof UserAttributeValueSchema>

export const CreateUserRequestSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UsernameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays.</p> </note>',
        ),
      ),
    ]),
    MessageAction: v.optional(
      v.intersect([
        MessageActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action to take for the welcome email that is sent to a user after the user is created in the user pool. If you specify SUPPRESS, no email is sent. If you specify RESEND, do not specify the first name or last name of the user. If the value is null, the email is sent. </p> <note> <p>The temporary password in the welcome email is valid for only 7 days. If users don’t set their passwords within 7 days, you must send them a new welcome email.</p> </note>',
          ),
        ),
      ]),
    ),
    FirstName: v.optional(
      v.intersect([
        UserAttributeValueSchema,
        v.pipe(v.any(), v.description('The first name, or given name, of the user.')),
      ]),
    ),
    LastName: v.optional(
      v.intersect([
        UserAttributeValueSchema,
        v.pipe(v.any(), v.description('The last name, or surname, of the user.')),
      ]),
    ),
    AuthenticationType: v.intersect([
      AuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description('The authentication type for the user. You must specify USERPOOL. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateUserRequest' }),
)

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const DeleteAppBlockResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteAppBlockResult' }),
)

export type DeleteAppBlockResult = v.InferOutput<typeof DeleteAppBlockResultSchema>

export const DeleteAppBlockRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the app block.'))]),
  }),
  v.metadata({ ref: 'DeleteAppBlockRequest' }),
)

export type DeleteAppBlockRequest = v.InferOutput<typeof DeleteAppBlockRequestSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const DeleteApplicationResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationResult' }),
)

export type DeleteApplicationResult = v.InferOutput<typeof DeleteApplicationResultSchema>

export const DeleteApplicationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the application.'))]),
  }),
  v.metadata({ ref: 'DeleteApplicationRequest' }),
)

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteDirectoryConfigResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDirectoryConfigResult' }),
)

export type DeleteDirectoryConfigResult = v.InferOutput<typeof DeleteDirectoryConfigResultSchema>

export const DeleteDirectoryConfigRequestSchema = v.pipe(
  v.object({
    DirectoryName: v.intersect([
      DirectoryNameSchema,
      v.pipe(v.any(), v.description('The name of the directory configuration.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteDirectoryConfigRequest' }),
)

export type DeleteDirectoryConfigRequest = v.InferOutput<typeof DeleteDirectoryConfigRequestSchema>

export const DeleteEntitlementResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteEntitlementResult' }),
)

export type DeleteEntitlementResult = v.InferOutput<typeof DeleteEntitlementResultSchema>

export const DeleteEntitlementRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the entitlement.'))]),
    StackName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stack with which the entitlement is associated.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteEntitlementRequest' }),
)

export type DeleteEntitlementRequest = v.InferOutput<typeof DeleteEntitlementRequestSchema>

export const DeleteFleetResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFleetResult' }),
)

export type DeleteFleetResult = v.InferOutput<typeof DeleteFleetResultSchema>

export const DeleteFleetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
  }),
  v.metadata({ ref: 'DeleteFleetRequest' }),
)

export type DeleteFleetRequest = v.InferOutput<typeof DeleteFleetRequestSchema>

export const DeleteImageResultSchema = v.pipe(
  v.partial(
    v.object({
      Image: v.intersect([
        ImageSchema,
        v.pipe(v.any(), v.description('Information about the image.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteImageResult' }),
)

export type DeleteImageResult = v.InferOutput<typeof DeleteImageResultSchema>

export const DeleteImageRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the image.'))]),
  }),
  v.metadata({ ref: 'DeleteImageRequest' }),
)

export type DeleteImageRequest = v.InferOutput<typeof DeleteImageRequestSchema>

export const DeleteImageBuilderResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageBuilder: v.intersect([
        ImageBuilderSchema,
        v.pipe(v.any(), v.description('Information about the image builder.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteImageBuilderResult' }),
)

export type DeleteImageBuilderResult = v.InferOutput<typeof DeleteImageBuilderResultSchema>

export const DeleteImageBuilderRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the image builder.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteImageBuilderRequest' }),
)

export type DeleteImageBuilderRequest = v.InferOutput<typeof DeleteImageBuilderRequestSchema>

export const DeleteImagePermissionsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteImagePermissionsResult' }),
)

export type DeleteImagePermissionsResult = v.InferOutput<typeof DeleteImagePermissionsResultSchema>

export const AwsAccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ ref: 'AwsAccountId' }),
)

export type AwsAccountId = v.InferOutput<typeof AwsAccountIdSchema>

export const DeleteImagePermissionsRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the private image.')),
    ]),
    SharedAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The 12-digit identifier of the AWS account for which to delete image permissions.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteImagePermissionsRequest' }),
)

export type DeleteImagePermissionsRequest = v.InferOutput<
  typeof DeleteImagePermissionsRequestSchema
>

export const DeleteStackResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteStackResult' }),
)

export type DeleteStackResult = v.InferOutput<typeof DeleteStackResultSchema>

export const DeleteStackRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the stack.'))]),
  }),
  v.metadata({ ref: 'DeleteStackRequest' }),
)

export type DeleteStackRequest = v.InferOutput<typeof DeleteStackRequestSchema>

export const DeleteUsageReportSubscriptionResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUsageReportSubscriptionResult' }),
)

export type DeleteUsageReportSubscriptionResult = v.InferOutput<
  typeof DeleteUsageReportSubscriptionResultSchema
>

export const DeleteUsageReportSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUsageReportSubscriptionRequest' }),
)

export type DeleteUsageReportSubscriptionRequest = v.InferOutput<
  typeof DeleteUsageReportSubscriptionRequestSchema
>

export const DeleteUserResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteUserResult' }),
)

export type DeleteUserResult = v.InferOutput<typeof DeleteUserResultSchema>

export const DeleteUserRequestSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UsernameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
        ),
      ),
    ]),
    AuthenticationType: v.intersect([
      AuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description('The authentication type for the user. You must specify USERPOOL.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteUserRequest' }),
)

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const AppBlocksSchema = v.pipe(v.array(AppBlockSchema), v.metadata({ ref: 'AppBlocks' }))

export type AppBlocks = v.InferOutput<typeof AppBlocksSchema>

export const DescribeAppBlocksResultSchema = v.pipe(
  v.partial(
    v.object({
      AppBlocks: v.intersect([
        AppBlocksSchema,
        v.pipe(v.any(), v.description('The app blocks in the list.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAppBlocksResult' }),
)

export type DescribeAppBlocksResult = v.InferOutput<typeof DescribeAppBlocksResultSchema>

export const ArnListSchema = v.pipe(v.array(ArnSchema), v.metadata({ ref: 'ArnList' }))

export type ArnList = v.InferOutput<typeof ArnListSchema>

export const DescribeAppBlocksRequestSchema = v.pipe(
  v.partial(
    v.object({
      Arns: v.intersect([
        ArnListSchema,
        v.pipe(v.any(), v.description('The ARNs of the app blocks.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAppBlocksRequest' }),
)

export type DescribeAppBlocksRequest = v.InferOutput<typeof DescribeAppBlocksRequestSchema>

export const ApplicationFleetAssociationListSchema = v.pipe(
  v.pipe(v.array(ApplicationFleetAssociationSchema), v.minLength(1), v.maxLength(25)),
  v.metadata({ ref: 'ApplicationFleetAssociationList' }),
)

export type ApplicationFleetAssociationList = v.InferOutput<
  typeof ApplicationFleetAssociationListSchema
>

export const DescribeApplicationFleetAssociationsResultSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationFleetAssociations: v.intersect([
        ApplicationFleetAssociationListSchema,
        v.pipe(v.any(), v.description('The application fleet associations in the list.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeApplicationFleetAssociationsResult' }),
)

export type DescribeApplicationFleetAssociationsResult = v.InferOutput<
  typeof DescribeApplicationFleetAssociationsResultSchema
>

export const DescribeApplicationFleetAssociationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      FleetName: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the fleet.')),
      ]),
      ApplicationArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the application.')),
      ]),
      MaxResults: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeApplicationFleetAssociationsRequest' }),
)

export type DescribeApplicationFleetAssociationsRequest = v.InferOutput<
  typeof DescribeApplicationFleetAssociationsRequestSchema
>

export const DescribeApplicationsResultSchema = v.pipe(
  v.partial(
    v.object({
      Applications: v.intersect([
        ApplicationsSchema,
        v.pipe(v.any(), v.description('The applications in the list.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeApplicationsResult' }),
)

export type DescribeApplicationsResult = v.InferOutput<typeof DescribeApplicationsResultSchema>

export const DescribeApplicationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Arns: v.intersect([
        ArnListSchema,
        v.pipe(v.any(), v.description('The ARNs for the applications.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeApplicationsRequest' }),
)

export type DescribeApplicationsRequest = v.InferOutput<typeof DescribeApplicationsRequestSchema>

export const DirectoryConfigListSchema = v.pipe(
  v.array(DirectoryConfigSchema),
  v.metadata({ ref: 'DirectoryConfigList' }),
)

export type DirectoryConfigList = v.InferOutput<typeof DirectoryConfigListSchema>

export const DescribeDirectoryConfigsResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryConfigs: v.intersect([
        DirectoryConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the directory configurations. Note that although the response syntax in this topic includes the account password, this password is not returned in the actual response. ',
          ),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDirectoryConfigsResult' }),
)

export type DescribeDirectoryConfigsResult = v.InferOutput<
  typeof DescribeDirectoryConfigsResultSchema
>

export const DirectoryNameListSchema = v.pipe(
  v.array(DirectoryNameSchema),
  v.metadata({ ref: 'DirectoryNameList' }),
)

export type DirectoryNameList = v.InferOutput<typeof DirectoryNameListSchema>

export const DescribeDirectoryConfigsRequestSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryNames: v.intersect([
        DirectoryNameListSchema,
        v.pipe(v.any(), v.description('The directory names.')),
      ]),
      MaxResults: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeDirectoryConfigsRequest' }),
)

export type DescribeDirectoryConfigsRequest = v.InferOutput<
  typeof DescribeDirectoryConfigsRequestSchema
>

export const EntitlementListSchema = v.pipe(
  v.array(EntitlementSchema),
  v.metadata({ ref: 'EntitlementList' }),
)

export type EntitlementList = v.InferOutput<typeof EntitlementListSchema>

export const DescribeEntitlementsResultSchema = v.pipe(
  v.partial(
    v.object({
      Entitlements: v.intersect([
        EntitlementListSchema,
        v.pipe(v.any(), v.description('The entitlements.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEntitlementsResult' }),
)

export type DescribeEntitlementsResult = v.InferOutput<typeof DescribeEntitlementsResultSchema>

export const DescribeEntitlementsRequestSchema = v.pipe(
  v.object({
    Name: v.optional(
      v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the entitlement.'))]),
    ),
    StackName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stack with which the entitlement is associated.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeEntitlementsRequest' }),
)

export type DescribeEntitlementsRequest = v.InferOutput<typeof DescribeEntitlementsRequestSchema>

export const FleetListSchema = v.pipe(
  v.pipe(v.array(FleetSchema), v.description('The fleets.')),
  v.metadata({ ref: 'FleetList' }),
)

export type FleetList = v.InferOutput<typeof FleetListSchema>

export const DescribeFleetsResultSchema = v.pipe(
  v.partial(
    v.object({
      Fleets: v.intersect([
        FleetListSchema,
        v.pipe(v.any(), v.description('Information about the fleets.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFleetsResult' }),
)

export type DescribeFleetsResult = v.InferOutput<typeof DescribeFleetsResultSchema>

export const DescribeFleetsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Names: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The names of the fleets to describe.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFleetsRequest' }),
)

export type DescribeFleetsRequest = v.InferOutput<typeof DescribeFleetsRequestSchema>

export const ImageBuilderListSchema = v.pipe(
  v.array(ImageBuilderSchema),
  v.metadata({ ref: 'ImageBuilderList' }),
)

export type ImageBuilderList = v.InferOutput<typeof ImageBuilderListSchema>

export const DescribeImageBuildersResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageBuilders: v.intersect([
        ImageBuilderListSchema,
        v.pipe(v.any(), v.description('Information about the image builders.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImageBuildersResult' }),
)

export type DescribeImageBuildersResult = v.InferOutput<typeof DescribeImageBuildersResultSchema>

export const DescribeImageBuildersRequestSchema = v.pipe(
  v.partial(
    v.object({
      Names: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The names of the image builders to describe.')),
      ]),
      MaxResults: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImageBuildersRequest' }),
)

export type DescribeImageBuildersRequest = v.InferOutput<typeof DescribeImageBuildersRequestSchema>

export const SharedImagePermissionsSchema = v.pipe(
  v.pipe(
    v.object({
      sharedAccountId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 12-digit identifier of the AWS account with which the image is shared.',
          ),
        ),
      ]),
      imagePermissions: v.intersect([
        ImagePermissionsSchema,
        v.pipe(v.any(), v.description('Describes the permissions for a shared image.')),
      ]),
    }),
    v.description(
      'Describes the permissions that are available to the specified AWS account for a shared image.',
    ),
  ),
  v.metadata({ ref: 'SharedImagePermissions' }),
)

export type SharedImagePermissions = v.InferOutput<typeof SharedImagePermissionsSchema>

export const SharedImagePermissionsListSchema = v.pipe(
  v.array(SharedImagePermissionsSchema),
  v.metadata({ ref: 'SharedImagePermissionsList' }),
)

export type SharedImagePermissionsList = v.InferOutput<typeof SharedImagePermissionsListSchema>

export const DescribeImagePermissionsResultSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NameSchema,
        v.pipe(v.any(), v.description('The name of the private image.')),
      ]),
      SharedImagePermissionsList: v.intersect([
        SharedImagePermissionsListSchema,
        v.pipe(v.any(), v.description('The permissions for a private image that you own. ')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImagePermissionsResult' }),
)

export type DescribeImagePermissionsResult = v.InferOutput<
  typeof DescribeImagePermissionsResultSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const AwsAccountIdListSchema = v.pipe(
  v.pipe(v.array(AwsAccountIdSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'AwsAccountIdList' }),
)

export type AwsAccountIdList = v.InferOutput<typeof AwsAccountIdListSchema>

export const DescribeImagePermissionsRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the private image for which to describe permissions. The image must be one that you own. ',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
    ),
    SharedAwsAccountIds: v.optional(
      v.intersect([
        AwsAccountIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeImagePermissionsRequest' }),
)

export type DescribeImagePermissionsRequest = v.InferOutput<
  typeof DescribeImagePermissionsRequestSchema
>

export const ImageListSchema = v.pipe(v.array(ImageSchema), v.metadata({ ref: 'ImageList' }))

export type ImageList = v.InferOutput<typeof ImageListSchema>

export const DescribeImagesResultSchema = v.pipe(
  v.partial(
    v.object({
      Images: v.intersect([
        ImageListSchema,
        v.pipe(v.any(), v.description('Information about the images.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImagesResult' }),
)

export type DescribeImagesResult = v.InferOutput<typeof DescribeImagesResultSchema>

export const DescribeImagesMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(25)),
  v.metadata({ ref: 'DescribeImagesMaxResults' }),
)

export type DescribeImagesMaxResults = v.InferOutput<typeof DescribeImagesMaxResultsSchema>

export const DescribeImagesRequestSchema = v.pipe(
  v.partial(
    v.object({
      Names: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The names of the public or private images to describe.')),
      ]),
      Arns: v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description('The ARNs of the public, private, and shared images to describe.'),
        ),
      ]),
      Type: v.intersect([
        VisibilityTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type of image (public, private, or shared) to describe. '),
        ),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        DescribeImagesMaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImagesRequest' }),
)

export type DescribeImagesRequest = v.InferOutput<typeof DescribeImagesRequestSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(128)),
  v.metadata({ ref: 'UserId' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const SessionStateSchema = v.pipe(
  v.pipe(
    v.picklist(['ACTIVE', 'PENDING', 'EXPIRED']),
    v.description('Possible values for the state of a streaming session.'),
  ),
  v.metadata({ ref: 'SessionState' }),
)

export type SessionState = v.InferOutput<typeof SessionStateSchema>

export const SessionConnectionStateSchema = v.pipe(
  v.picklist(['CONNECTED', 'NOT_CONNECTED']),
  v.metadata({ ref: 'SessionConnectionState' }),
)

export type SessionConnectionState = v.InferOutput<typeof SessionConnectionStateSchema>

export const SessionSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the streaming session.')),
      ]),
      UserId: v.intersect([
        UserIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the user for whom the session was created.'),
        ),
      ]),
      StackName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the stack for the streaming session.')),
      ]),
      FleetName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the fleet for the streaming session.')),
      ]),
      State: v.intersect([
        SessionStateSchema,
        v.pipe(v.any(), v.description('The current state of the streaming session.')),
      ]),
      ConnectionState: v.optional(
        v.intersect([
          SessionConnectionStateSchema,
          v.pipe(
            v.any(),
            v.description('Specifies whether a user is connected to the streaming session.'),
          ),
        ]),
      ),
      StartTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The time when a streaming instance is dedicated for the user.'),
          ),
        ]),
      ),
      MaxExpirationTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time when the streaming session is set to expire. This time is based on the <code>MaxUserDurationinSeconds</code> value, which determines the maximum length of time that a streaming session can run. A streaming session might end earlier than the time specified in <code>SessionMaxExpirationTime</code>, when the <code>DisconnectTimeOutInSeconds</code> elapses or the user chooses to end his or her session. If the <code>DisconnectTimeOutInSeconds</code> elapses, or the user chooses to end his or her session, the streaming instance is terminated and the streaming session ends.',
            ),
          ),
        ]),
      ),
      AuthenticationType: v.optional(
        v.intersect([
          AuthenticationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The authentication method. The user is authenticated using a streaming URL (<code>API</code>) or SAML 2.0 federation (<code>SAML</code>).',
            ),
          ),
        ]),
      ),
      NetworkAccessConfiguration: v.optional(
        v.intersect([
          NetworkAccessConfigurationSchema,
          v.pipe(v.any(), v.description('The network details for the streaming session.')),
        ]),
      ),
    }),
    v.description('Describes a streaming session.'),
  ),
  v.metadata({ ref: 'Session' }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SessionListSchema = v.pipe(
  v.pipe(v.array(SessionSchema), v.description('List of sessions.')),
  v.metadata({ ref: 'SessionList' }),
)

export type SessionList = v.InferOutput<typeof SessionListSchema>

export const DescribeSessionsResultSchema = v.pipe(
  v.partial(
    v.object({
      Sessions: v.intersect([
        SessionListSchema,
        v.pipe(v.any(), v.description('Information about the streaming sessions.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSessionsResult' }),
)

export type DescribeSessionsResult = v.InferOutput<typeof DescribeSessionsResultSchema>

export const DescribeSessionsRequestSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the stack. This value is case-sensitive.')),
    ]),
    FleetName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the fleet. This value is case-sensitive.')),
    ]),
    UserId: v.optional(
      v.intersect([
        UserIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user identifier (ID). If you specify a user ID, you must also specify the authentication type.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of each page of results. The default value is 20 and the maximum value is 50.',
          ),
        ),
      ]),
    ),
    AuthenticationType: v.optional(
      v.intersect([
        AuthenticationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication method. Specify <code>API</code> for a user authenticated using a streaming URL or <code>SAML</code> for a SAML federated user. The default is to authenticate users using a streaming URL.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeSessionsRequest' }),
)

export type DescribeSessionsRequest = v.InferOutput<typeof DescribeSessionsRequestSchema>

export const StackListSchema = v.pipe(
  v.pipe(v.array(StackSchema), v.description('The stacks.')),
  v.metadata({ ref: 'StackList' }),
)

export type StackList = v.InferOutput<typeof StackListSchema>

export const DescribeStacksResultSchema = v.pipe(
  v.partial(
    v.object({
      Stacks: v.intersect([
        StackListSchema,
        v.pipe(v.any(), v.description('Information about the stacks.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeStacksResult' }),
)

export type DescribeStacksResult = v.InferOutput<typeof DescribeStacksResultSchema>

export const DescribeStacksRequestSchema = v.pipe(
  v.partial(
    v.object({
      Names: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The names of the stacks to describe.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeStacksRequest' }),
)

export type DescribeStacksRequest = v.InferOutput<typeof DescribeStacksRequestSchema>

export const UsageReportExecutionErrorCodeSchema = v.pipe(
  v.picklist(['RESOURCE_NOT_FOUND', 'ACCESS_DENIED', 'INTERNAL_SERVICE_ERROR']),
  v.metadata({ ref: 'UsageReportExecutionErrorCode' }),
)

export type UsageReportExecutionErrorCode = v.InferOutput<
  typeof UsageReportExecutionErrorCodeSchema
>

export const LastReportGenerationExecutionErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ErrorCode: v.intersect([
          UsageReportExecutionErrorCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The error code for the error that is returned when a usage report can't be generated.",
            ),
          ),
        ]),
        ErrorMessage: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The error message for the error that is returned when a usage report can't be generated.",
            ),
          ),
        ]),
      }),
    ),
    v.description("Describes the error that is returned when a usage report can't be generated."),
  ),
  v.metadata({ ref: 'LastReportGenerationExecutionError' }),
)

export type LastReportGenerationExecutionError = v.InferOutput<
  typeof LastReportGenerationExecutionErrorSchema
>

export const LastReportGenerationExecutionErrorsSchema = v.pipe(
  v.array(LastReportGenerationExecutionErrorSchema),
  v.metadata({ ref: 'LastReportGenerationExecutionErrors' }),
)

export type LastReportGenerationExecutionErrors = v.InferOutput<
  typeof LastReportGenerationExecutionErrorsSchema
>

export const UsageReportSubscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3BucketName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
            ),
          ),
        ]),
        Schedule: v.intersect([
          UsageReportScheduleSchema,
          v.pipe(v.any(), v.description('The schedule for generating usage reports.')),
        ]),
        LastGeneratedReportDate: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time when the last usage report was generated.')),
        ]),
        SubscriptionErrors: v.intersect([
          LastReportGenerationExecutionErrorsSchema,
          v.pipe(
            v.any(),
            v.description("The errors that were returned if usage reports couldn't be generated."),
          ),
        ]),
      }),
    ),
    v.description('Describes information about the usage report subscription.'),
  ),
  v.metadata({ ref: 'UsageReportSubscription' }),
)

export type UsageReportSubscription = v.InferOutput<typeof UsageReportSubscriptionSchema>

export const UsageReportSubscriptionListSchema = v.pipe(
  v.array(UsageReportSubscriptionSchema),
  v.metadata({ ref: 'UsageReportSubscriptionList' }),
)

export type UsageReportSubscriptionList = v.InferOutput<typeof UsageReportSubscriptionListSchema>

export const DescribeUsageReportSubscriptionsResultSchema = v.pipe(
  v.partial(
    v.object({
      UsageReportSubscriptions: v.intersect([
        UsageReportSubscriptionListSchema,
        v.pipe(v.any(), v.description('Information about the usage report subscription.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUsageReportSubscriptionsResult' }),
)

export type DescribeUsageReportSubscriptionsResult = v.InferOutput<
  typeof DescribeUsageReportSubscriptionsResultSchema
>

export const DescribeUsageReportSubscriptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUsageReportSubscriptionsRequest' }),
)

export type DescribeUsageReportSubscriptionsRequest = v.InferOutput<
  typeof DescribeUsageReportSubscriptionsRequestSchema
>

export const DescribeUserStackAssociationsResultSchema = v.pipe(
  v.partial(
    v.object({
      UserStackAssociations: v.intersect([
        UserStackAssociationListSchema,
        v.pipe(v.any(), v.description('The UserStackAssociation objects.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUserStackAssociationsResult' }),
)

export type DescribeUserStackAssociationsResult = v.InferOutput<
  typeof DescribeUserStackAssociationsResultSchema
>

export const DescribeUserStackAssociationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      StackName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the stack that is associated with the user.')),
      ]),
      UserName: v.intersect([
        UsernameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
          ),
        ),
      ]),
      AuthenticationType: v.intersect([
        AuthenticationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authentication type for the user who is associated with the stack. You must specify USERPOOL.',
          ),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUserStackAssociationsRequest' }),
)

export type DescribeUserStackAssociationsRequest = v.InferOutput<
  typeof DescribeUserStackAssociationsRequestSchema
>

export const UserSchema = v.pipe(
  v.pipe(
    v.object({
      Arn: v.optional(
        v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the user.'))]),
      ),
      UserName: v.optional(
        v.intersect([
          UsernameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
            ),
          ),
        ]),
      ),
      Enabled: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Specifies whether the user in the user pool is enabled.')),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The status of the user in the user pool. The status can be one of the following:</p> <ul> <li> <p>UNCONFIRMED – The user is created but not confirmed.</p> </li> <li> <p>CONFIRMED – The user is confirmed.</p> </li> <li> <p>ARCHIVED – The user is no longer active.</p> </li> <li> <p>COMPROMISED – The user is disabled because of a potential security threat.</p> </li> <li> <p>UNKNOWN – The user status is not known.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      FirstName: v.optional(
        v.intersect([
          UserAttributeValueSchema,
          v.pipe(v.any(), v.description('The first name, or given name, of the user.')),
        ]),
      ),
      LastName: v.optional(
        v.intersect([
          UserAttributeValueSchema,
          v.pipe(v.any(), v.description('The last name, or surname, of the user.')),
        ]),
      ),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time the user was created in the user pool.'),
          ),
        ]),
      ),
      AuthenticationType: v.intersect([
        AuthenticationTypeSchema,
        v.pipe(v.any(), v.description('The authentication type for the user.')),
      ]),
    }),
    v.description('Describes a user in the user pool.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserListSchema = v.pipe(v.array(UserSchema), v.metadata({ ref: 'UserList' }))

export type UserList = v.InferOutput<typeof UserListSchema>

export const DescribeUsersResultSchema = v.pipe(
  v.partial(
    v.object({
      Users: v.intersect([
        UserListSchema,
        v.pipe(v.any(), v.description('Information about users in the user pool.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeUsersResult' }),
)

export type DescribeUsersResult = v.InferOutput<typeof DescribeUsersResultSchema>

export const DescribeUsersRequestSchema = v.pipe(
  v.object({
    AuthenticationType: v.intersect([
      AuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The authentication type for the users in the user pool to describe. You must specify USERPOOL.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeUsersRequest' }),
)

export type DescribeUsersRequest = v.InferOutput<typeof DescribeUsersRequestSchema>

export const DisableUserResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisableUserResult' }),
)

export type DisableUserResult = v.InferOutput<typeof DisableUserResultSchema>

export const DisableUserRequestSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UsernameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
        ),
      ),
    ]),
    AuthenticationType: v.intersect([
      AuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description('The authentication type for the user. You must specify USERPOOL.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisableUserRequest' }),
)

export type DisableUserRequest = v.InferOutput<typeof DisableUserRequestSchema>

export const DisassociateApplicationFleetResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateApplicationFleetResult' }),
)

export type DisassociateApplicationFleetResult = v.InferOutput<
  typeof DisassociateApplicationFleetResultSchema
>

export const DisassociateApplicationFleetRequestSchema = v.pipe(
  v.object({
    FleetName: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
    ApplicationArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the application.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateApplicationFleetRequest' }),
)

export type DisassociateApplicationFleetRequest = v.InferOutput<
  typeof DisassociateApplicationFleetRequestSchema
>

export const DisassociateApplicationFromEntitlementResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateApplicationFromEntitlementResult' }),
)

export type DisassociateApplicationFromEntitlementResult = v.InferOutput<
  typeof DisassociateApplicationFromEntitlementResultSchema
>

export const DisassociateApplicationFromEntitlementRequestSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stack with which the entitlement is associated.'),
      ),
    ]),
    EntitlementName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the entitlement.')),
    ]),
    ApplicationIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the application to remove from the entitlement.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisassociateApplicationFromEntitlementRequest' }),
)

export type DisassociateApplicationFromEntitlementRequest = v.InferOutput<
  typeof DisassociateApplicationFromEntitlementRequestSchema
>

export const DisassociateFleetResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateFleetResult' }),
)

export type DisassociateFleetResult = v.InferOutput<typeof DisassociateFleetResultSchema>

export const DisassociateFleetRequestSchema = v.pipe(
  v.object({
    FleetName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the fleet.')),
    ]),
    StackName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the stack.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateFleetRequest' }),
)

export type DisassociateFleetRequest = v.InferOutput<typeof DisassociateFleetRequestSchema>

export const EnableUserResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'EnableUserResult' }),
)

export type EnableUserResult = v.InferOutput<typeof EnableUserResultSchema>

export const EnableUserRequestSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UsernameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays. </p> </note>',
        ),
      ),
    ]),
    AuthenticationType: v.intersect([
      AuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description('The authentication type for the user. You must specify USERPOOL.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'EnableUserRequest' }),
)

export type EnableUserRequest = v.InferOutput<typeof EnableUserRequestSchema>

export const ExpireSessionResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ExpireSessionResult' }),
)

export type ExpireSessionResult = v.InferOutput<typeof ExpireSessionResultSchema>

export const ExpireSessionRequestSchema = v.pipe(
  v.object({
    SessionId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the streaming session.')),
    ]),
  }),
  v.metadata({ ref: 'ExpireSessionRequest' }),
)

export type ExpireSessionRequest = v.InferOutput<typeof ExpireSessionRequestSchema>

export const ListAssociatedFleetsResultSchema = v.pipe(
  v.partial(
    v.object({
      Names: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The name of the fleet.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssociatedFleetsResult' }),
)

export type ListAssociatedFleetsResult = v.InferOutput<typeof ListAssociatedFleetsResultSchema>

export const ListAssociatedFleetsRequestSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the stack.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAssociatedFleetsRequest' }),
)

export type ListAssociatedFleetsRequest = v.InferOutput<typeof ListAssociatedFleetsRequestSchema>

export const ListAssociatedStacksResultSchema = v.pipe(
  v.partial(
    v.object({
      Names: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('The name of the stack.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAssociatedStacksResult' }),
)

export type ListAssociatedStacksResult = v.InferOutput<typeof ListAssociatedStacksResultSchema>

export const ListAssociatedStacksRequestSchema = v.pipe(
  v.object({
    FleetName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the fleet.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListAssociatedStacksRequest' }),
)

export type ListAssociatedStacksRequest = v.InferOutput<typeof ListAssociatedStacksRequestSchema>

export const EntitledApplicationSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the application.')),
      ]),
    }),
    v.description(
      'The application associated to an entitlement. Access is controlled based on user attributes.',
    ),
  ),
  v.metadata({ ref: 'EntitledApplication' }),
)

export type EntitledApplication = v.InferOutput<typeof EntitledApplicationSchema>

export const EntitledApplicationListSchema = v.pipe(
  v.array(EntitledApplicationSchema),
  v.metadata({ ref: 'EntitledApplicationList' }),
)

export type EntitledApplicationList = v.InferOutput<typeof EntitledApplicationListSchema>

export const ListEntitledApplicationsResultSchema = v.pipe(
  v.partial(
    v.object({
      EntitledApplications: v.intersect([
        EntitledApplicationListSchema,
        v.pipe(v.any(), v.description('The entitled applications.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEntitledApplicationsResult' }),
)

export type ListEntitledApplicationsResult = v.InferOutput<
  typeof ListEntitledApplicationsResultSchema
>

export const ListEntitledApplicationsRequestSchema = v.pipe(
  v.object({
    StackName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stack with which the entitlement is associated.'),
      ),
    ]),
    EntitlementName: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the entitlement.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token used to retrieve the next page of results for this operation.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum size of each page of results.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEntitledApplicationsRequest' }),
)

export type ListEntitledApplicationsRequest = v.InferOutput<
  typeof ListEntitledApplicationsRequestSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The information about the tags.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartFleetResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartFleetResult' }),
)

export type StartFleetResult = v.InferOutput<typeof StartFleetResultSchema>

export const StartFleetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
  }),
  v.metadata({ ref: 'StartFleetRequest' }),
)

export type StartFleetRequest = v.InferOutput<typeof StartFleetRequestSchema>

export const StartImageBuilderResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageBuilder: v.intersect([
        ImageBuilderSchema,
        v.pipe(v.any(), v.description('Information about the image builder.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartImageBuilderResult' }),
)

export type StartImageBuilderResult = v.InferOutput<typeof StartImageBuilderResultSchema>

export const StartImageBuilderRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the image builder.')),
    ]),
    AppstreamAgentVersion: v.optional(
      v.intersect([
        AppstreamAgentVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartImageBuilderRequest' }),
)

export type StartImageBuilderRequest = v.InferOutput<typeof StartImageBuilderRequestSchema>

export const StopFleetResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopFleetResult' }),
)

export type StopFleetResult = v.InferOutput<typeof StopFleetResultSchema>

export const StopFleetRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the fleet.'))]),
  }),
  v.metadata({ ref: 'StopFleetRequest' }),
)

export type StopFleetRequest = v.InferOutput<typeof StopFleetRequestSchema>

export const StopImageBuilderResultSchema = v.pipe(
  v.partial(
    v.object({
      ImageBuilder: v.intersect([
        ImageBuilderSchema,
        v.pipe(v.any(), v.description('Information about the image builder.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'StopImageBuilderResult' }),
)

export type StopImageBuilderResult = v.InferOutput<typeof StopImageBuilderResultSchema>

export const StopImageBuilderRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the image builder.')),
    ]),
  }),
  v.metadata({ ref: 'StopImageBuilderRequest' }),
)

export type StopImageBuilderRequest = v.InferOutput<typeof StopImageBuilderRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The tags to associate. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(^(?!aws:).[\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The tag keys for the tags to disassociate.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationResultSchema = v.pipe(
  v.partial(v.object({ Application: ApplicationSchema })),
  v.metadata({ ref: 'UpdateApplicationResult' }),
)

export type UpdateApplicationResult = v.InferOutput<typeof UpdateApplicationResultSchema>

export const ApplicationAttributeSchema = v.pipe(
  v.picklist(['LAUNCH_PARAMETERS', 'WORKING_DIRECTORY']),
  v.metadata({ ref: 'ApplicationAttribute' }),
)

export type ApplicationAttribute = v.InferOutput<typeof ApplicationAttributeSchema>

export const ApplicationAttributesSchema = v.pipe(
  v.pipe(v.array(ApplicationAttributeSchema), v.maxLength(2)),
  v.metadata({ ref: 'ApplicationAttributes' }),
)

export type ApplicationAttributes = v.InferOutput<typeof ApplicationAttributesSchema>

export const UpdateApplicationRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application. This name is visible to users when display name is not specified.',
        ),
      ),
    ]),
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The display name of the application. This name is visible to users in the application catalog.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the application.')),
      ]),
    ),
    IconS3Location: v.optional(
      v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The icon S3 location of the application.')),
      ]),
    ),
    LaunchPath: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The launch path of the application.')),
      ]),
    ),
    WorkingDirectory: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The working directory of the application.')),
      ]),
    ),
    LaunchParameters: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The launch parameters of the application.')),
      ]),
    ),
    AppBlockArn: v.optional(
      v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the app block.'))]),
    ),
    AttributesToDelete: v.optional(
      v.intersect([
        ApplicationAttributesSchema,
        v.pipe(v.any(), v.description('The attributes to delete for an application.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateApplicationRequest' }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateDirectoryConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      DirectoryConfig: v.intersect([
        DirectoryConfigSchema,
        v.pipe(v.any(), v.description('Information about the Directory Config object.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDirectoryConfigResult' }),
)

export type UpdateDirectoryConfigResult = v.InferOutput<typeof UpdateDirectoryConfigResultSchema>

export const UpdateDirectoryConfigRequestSchema = v.pipe(
  v.object({
    DirectoryName: v.intersect([
      DirectoryNameSchema,
      v.pipe(v.any(), v.description('The name of the Directory Config object.')),
    ]),
    OrganizationalUnitDistinguishedNames: v.optional(
      v.intersect([
        OrganizationalUnitDistinguishedNamesListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The distinguished names of the organizational units for computer accounts.',
          ),
        ),
      ]),
    ),
    ServiceAccountCredentials: v.optional(
      v.intersect([
        ServiceAccountCredentialsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The credentials for the service account used by the fleet or image builder to connect to the directory.',
          ),
        ),
      ]),
    ),
    CertificateBasedAuthProperties: v.optional(
      v.intersect([
        CertificateBasedAuthPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDirectoryConfigRequest' }),
)

export type UpdateDirectoryConfigRequest = v.InferOutput<typeof UpdateDirectoryConfigRequestSchema>

export const UpdateEntitlementResultSchema = v.pipe(
  v.partial(
    v.object({
      Entitlement: v.intersect([
        EntitlementSchema,
        v.pipe(v.any(), v.description('The entitlement.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEntitlementResult' }),
)

export type UpdateEntitlementResult = v.InferOutput<typeof UpdateEntitlementResultSchema>

export const UpdateEntitlementRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the entitlement.'))]),
    StackName: v.intersect([
      NameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the stack with which the entitlement is associated.'),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the entitlement.')),
      ]),
    ),
    AppVisibility: v.optional(
      v.intersect([
        AppVisibilitySchema,
        v.pipe(v.any(), v.description('Specifies whether all or only selected apps are entitled.')),
      ]),
    ),
    Attributes: v.optional(
      v.intersect([
        EntitlementAttributeListSchema,
        v.pipe(v.any(), v.description('The attributes of the entitlement.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateEntitlementRequest' }),
)

export type UpdateEntitlementRequest = v.InferOutput<typeof UpdateEntitlementRequestSchema>

export const UpdateFleetResultSchema = v.pipe(
  v.partial(
    v.object({
      Fleet: v.intersect([
        FleetSchema,
        v.pipe(v.any(), v.description('Information about the fleet.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFleetResult' }),
)

export type UpdateFleetResult = v.InferOutput<typeof UpdateFleetResultSchema>

export const FleetAttributeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'VPC_CONFIGURATION',
      'VPC_CONFIGURATION_SECURITY_GROUP_IDS',
      'DOMAIN_JOIN_INFO',
      'IAM_ROLE_ARN',
      'USB_DEVICE_FILTER_STRINGS',
      'SESSION_SCRIPT_S3_LOCATION',
    ]),
    v.description('The fleet attribute.'),
  ),
  v.metadata({ ref: 'FleetAttribute' }),
)

export type FleetAttribute = v.InferOutput<typeof FleetAttributeSchema>

export const FleetAttributesSchema = v.pipe(
  v.pipe(v.array(FleetAttributeSchema), v.description('The fleet attributes.')),
  v.metadata({ ref: 'FleetAttributes' }),
)

export type FleetAttributes = v.InferOutput<typeof FleetAttributesSchema>

export const UpdateFleetRequestSchema = v.pipe(
  v.partial(
    v.object({
      ImageName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the image used to create the fleet.')),
      ]),
      ImageArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the public, private, or shared image to use.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique name for the fleet.')),
      ]),
      InstanceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
          ),
        ),
      ]),
      ComputeCapacity: v.intersect([
        ComputeCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The desired capacity for the fleet. This is not allowed for Elastic fleets.',
          ),
        ),
      ]),
      VpcConfig: v.intersect([
        VpcConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones. ',
          ),
        ),
      ]),
      MaxUserDurationInSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
          ),
        ),
      ]),
      DisconnectTimeoutInSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
          ),
        ),
      ]),
      DeleteVpcConfig: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Deletes the VPC association for the specified fleet.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description to display.')),
      ]),
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The fleet name to display.')),
      ]),
      EnableDefaultInternetAccess: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description('Enables or disables default internet access for the fleet.'),
        ),
      ]),
      DomainJoinInfo: v.intersect([
        DomainJoinInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
          ),
        ),
      ]),
      IdleDisconnectTimeoutInSeconds: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected. </p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
          ),
        ),
      ]),
      AttributesToDelete: v.intersect([
        FleetAttributesSchema,
        v.pipe(v.any(), v.description('The fleet attributes to delete.')),
      ]),
      IamRoleArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          ),
        ),
      ]),
      StreamView: v.intersect([
        StreamViewSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
          ),
        ),
      ]),
      Platform: v.intersect([
        PlatformTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The platform of the fleet. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
          ),
        ),
      ]),
      MaxConcurrentSessions: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of concurrent sessions for a fleet.')),
      ]),
      UsbDeviceFilterStrings: v.intersect([
        UsbDeviceFilterStringsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
          ),
        ),
      ]),
      SessionScriptS3Location: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFleetRequest' }),
)

export type UpdateFleetRequest = v.InferOutput<typeof UpdateFleetRequestSchema>

export const UpdateImagePermissionsResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateImagePermissionsResult' }),
)

export type UpdateImagePermissionsResult = v.InferOutput<typeof UpdateImagePermissionsResultSchema>

export const UpdateImagePermissionsRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NameSchema,
      v.pipe(v.any(), v.description('The name of the private image.')),
    ]),
    SharedAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The 12-digit identifier of the AWS account for which you want add or update image permissions.',
        ),
      ),
    ]),
    ImagePermissions: v.intersect([
      ImagePermissionsSchema,
      v.pipe(v.any(), v.description('The permissions for the image.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateImagePermissionsRequest' }),
)

export type UpdateImagePermissionsRequest = v.InferOutput<
  typeof UpdateImagePermissionsRequestSchema
>

export const UpdateStackResultSchema = v.pipe(
  v.partial(
    v.object({
      Stack: v.intersect([
        StackSchema,
        v.pipe(v.any(), v.description('Information about the stack.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateStackResult' }),
)

export type UpdateStackResult = v.InferOutput<typeof UpdateStackResultSchema>

export const StackAttributeSchema = v.pipe(
  v.picklist([
    'STORAGE_CONNECTORS',
    'STORAGE_CONNECTOR_HOMEFOLDERS',
    'STORAGE_CONNECTOR_GOOGLE_DRIVE',
    'STORAGE_CONNECTOR_ONE_DRIVE',
    'REDIRECT_URL',
    'FEEDBACK_URL',
    'THEME_NAME',
    'USER_SETTINGS',
    'EMBED_HOST_DOMAINS',
    'IAM_ROLE_ARN',
    'ACCESS_ENDPOINTS',
    'STREAMING_EXPERIENCE_SETTINGS',
  ]),
  v.metadata({ ref: 'StackAttribute' }),
)

export type StackAttribute = v.InferOutput<typeof StackAttributeSchema>

export const StackAttributesSchema = v.pipe(
  v.array(StackAttributeSchema),
  v.metadata({ ref: 'StackAttributes' }),
)

export type StackAttributes = v.InferOutput<typeof StackAttributesSchema>

export const UpdateStackRequestSchema = v.pipe(
  v.object({
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The stack name to display.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description to display.')),
      ]),
    ),
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the stack.'))]),
    StorageConnectors: v.optional(
      v.intersect([
        StorageConnectorListSchema,
        v.pipe(v.any(), v.description('The storage connectors to enable.')),
      ]),
    ),
    DeleteStorageConnectors: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Deletes the storage connectors currently enabled for the stack.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    RedirectURL: v.optional(
      v.intersect([
        RedirectURLSchema,
        v.pipe(
          v.any(),
          v.description('The URL that users are redirected to after their streaming session ends.'),
        ),
      ]),
    ),
    FeedbackURL: v.optional(
      v.intersect([
        FeedbackURLSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL that users are redirected to after they choose the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
          ),
        ),
      ]),
    ),
    AttributesToDelete: v.optional(
      v.intersect([
        StackAttributesSchema,
        v.pipe(v.any(), v.description('The stack attributes to delete.')),
      ]),
    ),
    UserSettings: v.optional(
      v.intersect([
        UserSettingListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled.',
          ),
        ),
      ]),
    ),
    ApplicationSettings: v.optional(
      v.intersect([
        ApplicationSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
          ),
        ),
      ]),
    ),
    AccessEndpoints: v.optional(
      v.intersect([
        AccessEndpointListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
          ),
        ),
      ]),
    ),
    EmbedHostDomains: v.optional(
      v.intersect([
        EmbedHostDomainsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
          ),
        ),
      ]),
    ),
    StreamingExperienceSettings: v.optional(
      v.intersect([
        StreamingExperienceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateStackRequest' }),
)

export type UpdateStackRequest = v.InferOutput<typeof UpdateStackRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
