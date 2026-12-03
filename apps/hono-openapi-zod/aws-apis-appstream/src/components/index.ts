import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().min(1).meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const ArnSchema = z
  .string()
  .regex(
    /^arn:aws(?:\-cn|\-iso\-b|\-iso|\-us\-gov)?:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.\\-]{0,1023}$/,
  )
  .meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const ApplicationFleetAssociationSchema = z
  .object({
    FleetName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the fleet associated with the application.' }),
    ),
    ApplicationArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the application associated with the fleet.' }),
    ),
  })
  .meta({ description: 'Describes the application fleet association.' })
  .meta({ ref: 'ApplicationFleetAssociation' })

export type ApplicationFleetAssociation = z.infer<typeof ApplicationFleetAssociationSchema>

export const AssociateApplicationFleetResultSchema = z
  .object({
    ApplicationFleetAssociation: z
      .intersection(
        ApplicationFleetAssociationSchema,
        z
          .any()
          .meta({
            description:
              'If fleet name is specified, this returns the list of applications that are associated to it. If application ARN is specified, this returns the list of fleets to which it is associated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateApplicationFleetResult' })

export type AssociateApplicationFleetResult = z.infer<typeof AssociateApplicationFleetResultSchema>

export const NameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$/)
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const AssociateApplicationFleetRequestSchema = z
  .object({
    FleetName: z.intersection(NameSchema, z.any().meta({ description: 'The name of the fleet.' })),
    ApplicationArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the application.' }),
    ),
  })
  .meta({ ref: 'AssociateApplicationFleetRequest' })

export type AssociateApplicationFleetRequest = z.infer<
  typeof AssociateApplicationFleetRequestSchema
>

export const ConcurrentModificationExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentModificationException' })

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidParameterCombinationException' })

export type InvalidParameterCombinationException = z.infer<
  typeof InvalidParameterCombinationExceptionSchema
>

export const OperationNotPermittedExceptionSchema = z
  .any()
  .meta({ ref: 'OperationNotPermittedException' })

export type OperationNotPermittedException = z.infer<typeof OperationNotPermittedExceptionSchema>

export const AssociateApplicationToEntitlementResultSchema = z
  .object({})
  .meta({ ref: 'AssociateApplicationToEntitlementResult' })

export type AssociateApplicationToEntitlementResult = z.infer<
  typeof AssociateApplicationToEntitlementResultSchema
>

export const AssociateApplicationToEntitlementRequestSchema = z
  .object({
    StackName: z.intersection(NameSchema, z.any().meta({ description: 'The name of the stack.' })),
    EntitlementName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the entitlement.' }),
    ),
    ApplicationIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the application.' }),
    ),
  })
  .meta({ ref: 'AssociateApplicationToEntitlementRequest' })

export type AssociateApplicationToEntitlementRequest = z.infer<
  typeof AssociateApplicationToEntitlementRequestSchema
>

export const EntitlementNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'EntitlementNotFoundException' })

export type EntitlementNotFoundException = z.infer<typeof EntitlementNotFoundExceptionSchema>

export const AssociateFleetResultSchema = z.object({}).meta({ ref: 'AssociateFleetResult' })

export type AssociateFleetResult = z.infer<typeof AssociateFleetResultSchema>

export const AssociateFleetRequestSchema = z
  .object({
    FleetName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the fleet. ' }),
    ),
    StackName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the stack.' }),
    ),
  })
  .meta({ ref: 'AssociateFleetRequest' })

export type AssociateFleetRequest = z.infer<typeof AssociateFleetRequestSchema>

export const InvalidAccountStatusExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidAccountStatusException' })

export type InvalidAccountStatusException = z.infer<typeof InvalidAccountStatusExceptionSchema>

export const IncompatibleImageExceptionSchema = z.any().meta({ ref: 'IncompatibleImageException' })

export type IncompatibleImageException = z.infer<typeof IncompatibleImageExceptionSchema>

export const UsernameSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(128)
  .meta({ ref: 'Username' })

export type Username = z.infer<typeof UsernameSchema>

export const AuthenticationTypeSchema = z
  .enum(['API', 'SAML', 'USERPOOL', 'AWS_AD'])
  .meta({ ref: 'AuthenticationType' })

export type AuthenticationType = z.infer<typeof AuthenticationTypeSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const UserStackAssociationSchema = z
  .object({
    StackName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the stack that is associated with the user.' }),
    ),
    UserName: z.intersection(
      UsernameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
        }),
    ),
    AuthenticationType: z.intersection(
      AuthenticationTypeSchema,
      z.any().meta({ description: 'The authentication type for the user.' }),
    ),
    SendEmailNotification: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a welcome email is sent to a user after the user is created in the user pool.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a user in the user pool and the associated stack.' })
  .meta({ ref: 'UserStackAssociation' })

export type UserStackAssociation = z.infer<typeof UserStackAssociationSchema>

export const UserStackAssociationErrorCodeSchema = z
  .enum(['STACK_NOT_FOUND', 'USER_NAME_NOT_FOUND', 'DIRECTORY_NOT_FOUND', 'INTERNAL_ERROR'])
  .meta({ ref: 'UserStackAssociationErrorCode' })

export type UserStackAssociationErrorCode = z.infer<typeof UserStackAssociationErrorCodeSchema>

export const UserStackAssociationErrorSchema = z
  .object({
    UserStackAssociation: z
      .intersection(
        UserStackAssociationSchema,
        z.any().meta({ description: 'Information about the user and associated stack.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        UserStackAssociationErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              'The error code for the error that is returned when a user can’t be associated with or disassociated from a stack.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The error message for the error that is returned when a user can’t be associated with or disassociated from a stack.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the error that is returned when a user can’t be associated with or disassociated from a stack. ',
  })
  .meta({ ref: 'UserStackAssociationError' })

export type UserStackAssociationError = z.infer<typeof UserStackAssociationErrorSchema>

export const UserStackAssociationErrorListSchema = z
  .array(UserStackAssociationErrorSchema)
  .meta({ ref: 'UserStackAssociationErrorList' })

export type UserStackAssociationErrorList = z.infer<typeof UserStackAssociationErrorListSchema>

export const BatchAssociateUserStackResultSchema = z
  .object({
    errors: z
      .intersection(
        UserStackAssociationErrorListSchema,
        z.any().meta({ description: 'The list of UserStackAssociationError objects.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchAssociateUserStackResult' })

export type BatchAssociateUserStackResult = z.infer<typeof BatchAssociateUserStackResultSchema>

export const UserStackAssociationListSchema = z
  .array(UserStackAssociationSchema)
  .min(1)
  .max(25)
  .meta({ ref: 'UserStackAssociationList' })

export type UserStackAssociationList = z.infer<typeof UserStackAssociationListSchema>

export const BatchAssociateUserStackRequestSchema = z
  .object({
    UserStackAssociations: z.intersection(
      UserStackAssociationListSchema,
      z.any().meta({ description: 'The list of UserStackAssociation objects.' }),
    ),
  })
  .meta({ ref: 'BatchAssociateUserStackRequest' })

export type BatchAssociateUserStackRequest = z.infer<typeof BatchAssociateUserStackRequestSchema>

export const BatchDisassociateUserStackResultSchema = z
  .object({
    errors: z
      .intersection(
        UserStackAssociationErrorListSchema,
        z.any().meta({ description: 'The list of UserStackAssociationError objects.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDisassociateUserStackResult' })

export type BatchDisassociateUserStackResult = z.infer<
  typeof BatchDisassociateUserStackResultSchema
>

export const BatchDisassociateUserStackRequestSchema = z
  .object({
    UserStackAssociations: z.intersection(
      UserStackAssociationListSchema,
      z.any().meta({ description: 'The list of UserStackAssociation objects.' }),
    ),
  })
  .meta({ ref: 'BatchDisassociateUserStackRequest' })

export type BatchDisassociateUserStackRequest = z.infer<
  typeof BatchDisassociateUserStackRequestSchema
>

export const CopyImageResponseSchema = z
  .object({
    DestinationImageName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the destination image.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CopyImageResponse' })

export type CopyImageResponse = z.infer<typeof CopyImageResponseSchema>

export const RegionNameSchema = z.string().min(1).max(32).meta({ ref: 'RegionName' })

export type RegionName = z.infer<typeof RegionNameSchema>

export const DescriptionSchema = z.string().max(256).meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const CopyImageRequestSchema = z
  .object({
    SourceImageName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the image to copy.' }),
    ),
    DestinationImageName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description: 'The name that the image will have when it is copied to the destination.',
        }),
    ),
    DestinationRegion: z.intersection(
      RegionNameSchema,
      z
        .any()
        .meta({
          description:
            'The destination region to which the image will be copied. This parameter is required, even if you are copying an image within the same region.',
        }),
    ),
    DestinationImageDescription: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The description that the image will have when it is copied to the destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CopyImageRequest' })

export type CopyImageRequest = z.infer<typeof CopyImageRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceAlreadyExistsException' })

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const ResourceNotAvailableExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceNotAvailableException' })

export type ResourceNotAvailableException = z.infer<typeof ResourceNotAvailableExceptionSchema>

export const S3BucketSchema = z
  .string()
  .regex(/^[0-9a-z\.\-]*(?<!\.)$/)
  .min(3)
  .max(63)
  .meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().min(1).max(1024).meta({ ref: 'S3Key' })

export type S3Key = z.infer<typeof S3KeySchema>

export const S3LocationSchema = z
  .object({
    S3Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The S3 bucket of the S3 object.' }),
    ),
    S3Key: z.intersection(
      S3KeySchema,
      z.any().meta({ description: 'The S3 key of the S3 object.' }),
    ),
  })
  .meta({ description: 'Describes the S3 location.' })
  .meta({ ref: 'S3Location' })

export type S3Location = z.infer<typeof S3LocationSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ScriptDetailsSchema = z
  .object({
    ScriptS3Location: z.intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The S3 object location for the script.' }),
    ),
    ExecutablePath: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The run path for the script.' }),
    ),
    ExecutableParameters: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The runtime parameters passed to the run path for the script.' }),
      )
      .exactOptional(),
    TimeoutInSeconds: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The run timeout, in seconds, for the script.' }),
    ),
  })
  .meta({ description: 'Describes the details of the script.' })
  .meta({ ref: 'ScriptDetails' })

export type ScriptDetails = z.infer<typeof ScriptDetailsSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const AppBlockSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the app block.' })),
    Arn: z.intersection(ArnSchema, z.any().meta({ description: 'The ARN of the app block.' })),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the app block.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The display name of the app block.' }),
      )
      .exactOptional(),
    SourceS3Location: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'The source S3 location of the app block.' }),
      )
      .exactOptional(),
    SetupScriptDetails: z.intersection(
      ScriptDetailsSchema,
      z.any().meta({ description: 'The setup script details of the app block.' }),
    ),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The created time of the app block.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
  })
  .meta({ ref: 'AppBlock' })

export type AppBlock = z.infer<typeof AppBlockSchema>

export const CreateAppBlockResultSchema = z
  .object({
    AppBlock: z
      .intersection(AppBlockSchema, z.any().meta({ description: 'The app block.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateAppBlockResult' })

export type CreateAppBlockResult = z.infer<typeof CreateAppBlockResultSchema>

export const DisplayNameSchema = z.string().max(100).meta({ ref: 'DisplayName' })

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const CreateAppBlockRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the app block.' })),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the app block.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description: 'The display name of the app block. This is not displayed to the user.',
          }),
      )
      .exactOptional(),
    SourceS3Location: z.intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The source S3 location of the app block.' }),
    ),
    SetupScriptDetails: z.intersection(
      ScriptDetailsSchema,
      z.any().meta({ description: 'The setup script details of the app block.' }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags assigned to the app block.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateAppBlockRequest' })

export type CreateAppBlockRequest = z.infer<typeof CreateAppBlockRequestSchema>

export const MetadataSchema = z.record(z.string(), StringSchema).meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const PlatformTypeSchema = z
  .enum(['WINDOWS', 'WINDOWS_SERVER_2016', 'WINDOWS_SERVER_2019', 'AMAZON_LINUX2'])
  .meta({ ref: 'PlatformType' })

export type PlatformType = z.infer<typeof PlatformTypeSchema>

export const PlatformsSchema = z.array(PlatformTypeSchema).max(4).meta({ ref: 'Platforms' })

export type Platforms = z.infer<typeof PlatformsSchema>

export const StringListSchema = z.array(StringSchema).meta({ ref: 'StringList' })

export type StringList = z.infer<typeof StringListSchema>

export const ApplicationSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the application.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The application name to display.' }))
      .exactOptional(),
    IconURL: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The URL for the application icon. This URL might be time-limited.',
          }),
      )
      .exactOptional(),
    LaunchPath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The path to the application executable in the instance.' }),
      )
      .exactOptional(),
    LaunchParameters: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The arguments that are passed to the application at launch.' }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'If there is a problem, the application can be disabled after image creation.',
          }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z.any().meta({ description: 'Additional attributes that describe the application.' }),
      )
      .exactOptional(),
    WorkingDirectory: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The working directory for the application.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the application.' }))
      .exactOptional(),
    AppBlockArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The app block ARN of the application.' }),
      )
      .exactOptional(),
    IconS3Location: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'The S3 location of the application icon.' }),
      )
      .exactOptional(),
    Platforms: z
      .intersection(
        PlatformsSchema,
        z.any().meta({ description: 'The platforms on which the application can run.' }),
      )
      .exactOptional(),
    InstanceFamilies: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The instance families for the application.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time at which the application was created within the app block.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an application in the application catalog.' })
  .meta({ ref: 'Application' })

export type Application = z.infer<typeof ApplicationSchema>

export const CreateApplicationResultSchema = z
  .object({ Application: ApplicationSchema.exactOptional() })
  .meta({ ref: 'CreateApplicationResult' })

export type CreateApplicationResult = z.infer<typeof CreateApplicationResultSchema>

export const CreateApplicationRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application. This name is visible to users when display name is not specified.',
        }),
    ),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The display name of the application. This name is visible to users in the application catalog.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
    IconS3Location: z.intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The location in S3 of the application icon.' }),
    ),
    LaunchPath: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The launch path of the application.' }),
    ),
    WorkingDirectory: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The working directory of the application.' }),
      )
      .exactOptional(),
    LaunchParameters: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The launch parameters of the application.' }),
      )
      .exactOptional(),
    Platforms: z.intersection(
      PlatformsSchema,
      z
        .any()
        .meta({
          description:
            'The platforms the application supports. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets.',
        }),
    ),
    InstanceFamilies: z.intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            'The instance families the application supports. Valid values are GENERAL_PURPOSE and GRAPHICS_G4.',
        }),
    ),
    AppBlockArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The app block ARN to which the application should be associated' }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags assigned to the application.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateApplicationRequest' })

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const DirectoryNameSchema = z.string().meta({ ref: 'DirectoryName' })

export type DirectoryName = z.infer<typeof DirectoryNameSchema>

export const OrganizationalUnitDistinguishedNameSchema = z
  .string()
  .max(2000)
  .meta({ ref: 'OrganizationalUnitDistinguishedName' })

export type OrganizationalUnitDistinguishedName = z.infer<
  typeof OrganizationalUnitDistinguishedNameSchema
>

export const OrganizationalUnitDistinguishedNamesListSchema = z
  .array(OrganizationalUnitDistinguishedNameSchema)
  .meta({ ref: 'OrganizationalUnitDistinguishedNamesList' })

export type OrganizationalUnitDistinguishedNamesList = z.infer<
  typeof OrganizationalUnitDistinguishedNamesListSchema
>

export const AccountNameSchema = z.string().min(1).meta({ ref: 'AccountName' })

export type AccountName = z.infer<typeof AccountNameSchema>

export const AccountPasswordSchema = z.string().min(1).max(127).meta({ ref: 'AccountPassword' })

export type AccountPassword = z.infer<typeof AccountPasswordSchema>

export const ServiceAccountCredentialsSchema = z
  .object({
    AccountName: z.intersection(
      AccountNameSchema,
      z
        .any()
        .meta({
          description:
            'The user name of the account. This account must have the following privileges: create computer objects, join computers to the domain, and change/reset the password on descendant computer objects for the organizational units specified.',
        }),
    ),
    AccountPassword: z.intersection(
      AccountPasswordSchema,
      z.any().meta({ description: 'The password for the account.' }),
    ),
  })
  .meta({
    description:
      'Describes the credentials for the service account used by the fleet or image builder to connect to the directory.',
  })
  .meta({ ref: 'ServiceAccountCredentials' })

export type ServiceAccountCredentials = z.infer<typeof ServiceAccountCredentialsSchema>

export const CertificateBasedAuthStatusSchema = z
  .enum(['DISABLED', 'ENABLED', 'ENABLED_NO_DIRECTORY_LOGIN_FALLBACK'])
  .meta({ ref: 'CertificateBasedAuthStatus' })

export type CertificateBasedAuthStatus = z.infer<typeof CertificateBasedAuthStatusSchema>

export const CertificateBasedAuthPropertiesSchema = z
  .object({
    Status: z
      .intersection(
        CertificateBasedAuthStatusSchema,
        z
          .any()
          .meta({ description: 'The status of the certificate-based authentication properties.' }),
      )
      .exactOptional(),
    CertificateAuthorityArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The ARN of the AWS Certificate Manager Private CA resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
  })
  .meta({ ref: 'CertificateBasedAuthProperties' })

export type CertificateBasedAuthProperties = z.infer<typeof CertificateBasedAuthPropertiesSchema>

export const DirectoryConfigSchema = z
  .object({
    DirectoryName: z.intersection(
      DirectoryNameSchema,
      z
        .any()
        .meta({
          description: 'The fully qualified name of the directory (for example, corp.example.com).',
        }),
    ),
    OrganizationalUnitDistinguishedNames: z
      .intersection(
        OrganizationalUnitDistinguishedNamesListSchema,
        z
          .any()
          .meta({
            description:
              'The distinguished names of the organizational units for computer accounts.',
          }),
      )
      .exactOptional(),
    ServiceAccountCredentials: z
      .intersection(
        ServiceAccountCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'The credentials for the service account used by the fleet or image builder to connect to the directory.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the directory configuration was created.' }),
      )
      .exactOptional(),
    CertificateBasedAuthProperties: z
      .intersection(
        CertificateBasedAuthPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
  })
  .meta({ ref: 'DirectoryConfig' })

export type DirectoryConfig = z.infer<typeof DirectoryConfigSchema>

export const CreateDirectoryConfigResultSchema = z
  .object({
    DirectoryConfig: z
      .intersection(
        DirectoryConfigSchema,
        z.any().meta({ description: 'Information about the directory configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDirectoryConfigResult' })

export type CreateDirectoryConfigResult = z.infer<typeof CreateDirectoryConfigResultSchema>

export const CreateDirectoryConfigRequestSchema = z
  .object({
    DirectoryName: z.intersection(
      DirectoryNameSchema,
      z
        .any()
        .meta({
          description: 'The fully qualified name of the directory (for example, corp.example.com).',
        }),
    ),
    OrganizationalUnitDistinguishedNames: z.intersection(
      OrganizationalUnitDistinguishedNamesListSchema,
      z
        .any()
        .meta({
          description: 'The distinguished names of the organizational units for computer accounts.',
        }),
    ),
    ServiceAccountCredentials: z
      .intersection(
        ServiceAccountCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'The credentials for the service account used by the fleet or image builder to connect to the directory.',
          }),
      )
      .exactOptional(),
    CertificateBasedAuthProperties: z
      .intersection(
        CertificateBasedAuthPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDirectoryConfigRequest' })

export type CreateDirectoryConfigRequest = z.infer<typeof CreateDirectoryConfigRequestSchema>

export const InvalidRoleExceptionSchema = z.any().meta({ ref: 'InvalidRoleException' })

export type InvalidRoleException = z.infer<typeof InvalidRoleExceptionSchema>

export const AppVisibilitySchema = z.enum(['ALL', 'ASSOCIATED']).meta({ ref: 'AppVisibility' })

export type AppVisibility = z.infer<typeof AppVisibilitySchema>

export const EntitlementAttributeSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A supported AWS IAM SAML <code>PrincipalTag</code> attribute that is matched to the associated value when a user identity federates into an Amazon AppStream 2.0 SAML application.</p> <p>The following are valid values:</p> <ul> <li> <p>roles</p> </li> <li> <p>department </p> </li> <li> <p>organization </p> </li> <li> <p>groups </p> </li> <li> <p>title </p> </li> <li> <p>costCenter </p> </li> <li> <p>userType</p> </li> </ul> <p> </p>',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A value that is matched to a supported SAML attribute name when a user identity federates into an Amazon AppStream 2.0 SAML application. ',
        }),
    ),
  })
  .meta({
    description:
      'An attribute associated with an entitlement. Application entitlements work by matching a supported SAML 2.0 attribute name to a value when a user identity federates to an Amazon AppStream 2.0 SAML application.',
  })
  .meta({ ref: 'EntitlementAttribute' })

export type EntitlementAttribute = z.infer<typeof EntitlementAttributeSchema>

export const EntitlementAttributeListSchema = z
  .array(EntitlementAttributeSchema)
  .min(1)
  .meta({ ref: 'EntitlementAttributeList' })

export type EntitlementAttributeList = z.infer<typeof EntitlementAttributeListSchema>

export const EntitlementSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the entitlement.' })),
    StackName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'The name of the stack with which the entitlement is associated.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the entitlement.' }),
      )
      .exactOptional(),
    AppVisibility: z.intersection(
      AppVisibilitySchema,
      z.any().meta({ description: 'Specifies whether all or selected apps are entitled.' }),
    ),
    Attributes: z.intersection(
      EntitlementAttributeListSchema,
      z.any().meta({ description: 'The attributes of the entitlement.' }),
    ),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the entitlement was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the entitlement was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies an entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
  })
  .meta({ ref: 'Entitlement' })

export type Entitlement = z.infer<typeof EntitlementSchema>

export const CreateEntitlementResultSchema = z
  .object({
    Entitlement: z
      .intersection(EntitlementSchema, z.any().meta({ description: 'The entitlement.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateEntitlementResult' })

export type CreateEntitlementResult = z.infer<typeof CreateEntitlementResultSchema>

export const CreateEntitlementRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the entitlement.' })),
    StackName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'The name of the stack with which the entitlement is associated.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the entitlement.' }),
      )
      .exactOptional(),
    AppVisibility: z.intersection(
      AppVisibilitySchema,
      z.any().meta({ description: 'Specifies whether all or selected apps are entitled.' }),
    ),
    Attributes: z.intersection(
      EntitlementAttributeListSchema,
      z.any().meta({ description: 'The attributes of the entitlement.' }),
    ),
  })
  .meta({ ref: 'CreateEntitlementRequest' })

export type CreateEntitlementRequest = z.infer<typeof CreateEntitlementRequestSchema>

export const EntitlementAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'EntitlementAlreadyExistsException' })

export type EntitlementAlreadyExistsException = z.infer<
  typeof EntitlementAlreadyExistsExceptionSchema
>

export const FleetTypeSchema = z
  .enum(['ALWAYS_ON', 'ON_DEMAND', 'ELASTIC'])
  .meta({ ref: 'FleetType' })

export type FleetType = z.infer<typeof FleetTypeSchema>

export const ComputeCapacityStatusSchema = z
  .object({
    Desired: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The desired number of streaming instances.' }),
    ),
    Running: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The total number of simultaneous streaming instances that are running.',
          }),
      )
      .exactOptional(),
    InUse: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of instances in use for streaming.' }),
      )
      .exactOptional(),
    Available: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of currently available instances that can be used to stream sessions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the capacity status for a fleet.' })
  .meta({ ref: 'ComputeCapacityStatus' })

export type ComputeCapacityStatus = z.infer<typeof ComputeCapacityStatusSchema>

export const FleetStateSchema = z
  .enum(['STARTING', 'RUNNING', 'STOPPING', 'STOPPED'])
  .meta({ ref: 'FleetState' })

export type FleetState = z.infer<typeof FleetStateSchema>

export const SubnetIdListSchema = z
  .array(StringSchema)
  .meta({ description: 'The subnet identifiers.' })
  .meta({ ref: 'SubnetIdList' })

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const SecurityGroupIdListSchema = z
  .array(StringSchema)
  .max(5)
  .meta({ description: 'The security group identifiers.' })
  .meta({ ref: 'SecurityGroupIdList' })

export type SecurityGroupIdList = z.infer<typeof SecurityGroupIdListSchema>

export const VpcConfigSchema = z
  .object({
    SubnetIds: z
      .intersection(
        SubnetIdListSchema,
        z
          .any()
          .meta({
            description:
              'The identifiers of the subnets to which a network interface is attached from the fleet instance or image builder instance. Fleet instances use one or more subnets. Image builder instances use one subnet.',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdListSchema,
        z
          .any()
          .meta({
            description: 'The identifiers of the security groups for the fleet or image builder.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes VPC configuration information for fleets and image builders.' })
  .meta({ ref: 'VpcConfig' })

export type VpcConfig = z.infer<typeof VpcConfigSchema>

export const FleetErrorCodeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'FleetErrorCode' })

export type FleetErrorCode = z.infer<typeof FleetErrorCodeSchema>

export const FleetErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(FleetErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a fleet error.' })
  .meta({ ref: 'FleetError' })

export type FleetError = z.infer<typeof FleetErrorSchema>

export const FleetErrorsSchema = z.array(FleetErrorSchema).meta({ ref: 'FleetErrors' })

export type FleetErrors = z.infer<typeof FleetErrorsSchema>

export const BooleanObjectSchema = z.boolean().meta({ ref: 'BooleanObject' })

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const DomainJoinInfoSchema = z
  .object({
    DirectoryName: z
      .intersection(
        DirectoryNameSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified name of the directory (for example, corp.example.com).',
          }),
      )
      .exactOptional(),
    OrganizationalUnitDistinguishedName: z
      .intersection(
        OrganizationalUnitDistinguishedNameSchema,
        z
          .any()
          .meta({
            description: 'The distinguished name of the organizational unit for computer accounts.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
  })
  .meta({ ref: 'DomainJoinInfo' })

export type DomainJoinInfo = z.infer<typeof DomainJoinInfoSchema>

export const StreamViewSchema = z.enum(['APP', 'DESKTOP']).meta({ ref: 'StreamView' })

export type StreamView = z.infer<typeof StreamViewSchema>

export const UsbDeviceFilterStringSchema = z
  .string()
  .regex(
    /^((\w*)\s*(\w*)\s*\,\s*(\w*)\s*\,\s*\*?(\w*)\s*\,\s*\*?(\w*)\s*\,\s*\*?\d*\s*\,\s*\*?\d*\s*\,\s*[0-1]\s*\,\s*[0-1]\s*)$/,
  )
  .min(0)
  .max(100)
  .meta({ ref: 'UsbDeviceFilterString' })

export type UsbDeviceFilterString = z.infer<typeof UsbDeviceFilterStringSchema>

export const UsbDeviceFilterStringsSchema = z
  .array(UsbDeviceFilterStringSchema)
  .meta({ ref: 'UsbDeviceFilterStrings' })

export type UsbDeviceFilterStrings = z.infer<typeof UsbDeviceFilterStringsSchema>

export const FleetSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the fleet.' }),
    ),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the fleet.' })),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The fleet name to display.' }))
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    ImageName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the image used to create the fleet.' }),
      )
      .exactOptional(),
    ImageArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN for the public, private, or shared image.' }),
      )
      .exactOptional(),
    InstanceType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
        }),
    ),
    FleetType: z
      .intersection(
        FleetTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    ComputeCapacityStatus: z.intersection(
      ComputeCapacityStatusSchema,
      z.any().meta({ description: 'The capacity status for the fleet.' }),
    ),
    MaxUserDurationInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance. </p> <p>Specify a value between 600 and 360000.</p>',
          }),
      )
      .exactOptional(),
    DisconnectTimeoutInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time that a streaming session remains active after users disconnect. If they try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance.</p> <p>Specify a value between 60 and 360000.</p>',
          }),
      )
      .exactOptional(),
    State: z.intersection(
      FleetStateSchema,
      z.any().meta({ description: 'The current state for the fleet.' }),
    ),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z.any().meta({ description: 'The VPC configuration for the fleet.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the fleet was created.' }),
      )
      .exactOptional(),
    FleetErrors: z
      .intersection(FleetErrorsSchema, z.any().meta({ description: 'The fleet errors.' }))
      .exactOptional(),
    EnableDefaultInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether default internet access is enabled for the fleet.',
          }),
      )
      .exactOptional(),
    DomainJoinInfo: z
      .intersection(
        DomainJoinInfoSchema,
        z
          .any()
          .meta({
            description:
              'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
          }),
      )
      .exactOptional(),
    IdleDisconnectTimeoutInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that is applied to the fleet. To assume a role, the fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    StreamView: z
      .intersection(
        StreamViewSchema,
        z
          .any()
          .meta({
            description:
              '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
          }),
      )
      .exactOptional(),
    Platform: z
      .intersection(PlatformTypeSchema, z.any().meta({ description: 'The platform of the fleet.' }))
      .exactOptional(),
    MaxConcurrentSessions: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum number of concurrent sessions for the fleet.' }),
      )
      .exactOptional(),
    UsbDeviceFilterStrings: z
      .intersection(
        UsbDeviceFilterStringsSchema,
        z.any().meta({ description: 'The USB device filter strings associated with the fleet.' }),
      )
      .exactOptional(),
    SessionScriptS3Location: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a fleet.' })
  .meta({ ref: 'Fleet' })

export type Fleet = z.infer<typeof FleetSchema>

export const CreateFleetResultSchema = z
  .object({
    Fleet: z
      .intersection(FleetSchema, z.any().meta({ description: 'Information about the fleet.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateFleetResult' })

export type CreateFleetResult = z.infer<typeof CreateFleetResultSchema>

export const ComputeCapacitySchema = z
  .object({
    DesiredInstances: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The desired number of streaming instances.' }),
    ),
  })
  .meta({ description: 'Describes the capacity for a fleet.' })
  .meta({ ref: 'ComputeCapacity' })

export type ComputeCapacity = z.infer<typeof ComputeCapacitySchema>

export const CreateFleetRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'A unique name for the fleet.' })),
    ImageName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the image used to create the fleet.' }),
      )
      .exactOptional(),
    ImageArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the public, private, or shared image to use.' }),
      )
      .exactOptional(),
    InstanceType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
        }),
    ),
    FleetType: z
      .intersection(
        FleetTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    ComputeCapacity: z
      .intersection(
        ComputeCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The desired capacity for the fleet. This is not allowed for Elastic fleets. For Elastic fleets, specify MaxConcurrentSessions instead.',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones.',
          }),
      )
      .exactOptional(),
    MaxUserDurationInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
          }),
      )
      .exactOptional(),
    DisconnectTimeoutInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The fleet name to display.' }))
      .exactOptional(),
    EnableDefaultInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Enables or disables default internet access for the fleet.' }),
      )
      .exactOptional(),
    DomainJoinInfo: z
      .intersection(
        DomainJoinInfoSchema,
        z
          .any()
          .meta({
            description:
              'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. This is not allowed for Elastic fleets. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The tags to associate with the fleet. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    IdleDisconnectTimeoutInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If they try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    StreamView: z
      .intersection(
        StreamViewSchema,
        z
          .any()
          .meta({
            description:
              '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
          }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        PlatformTypeSchema,
        z
          .any()
          .meta({
            description:
              'The fleet platform. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
          }),
      )
      .exactOptional(),
    MaxConcurrentSessions: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum concurrent sessions of the Elastic fleet. This is required for Elastic fleets, and not allowed for other fleet types.',
          }),
      )
      .exactOptional(),
    UsbDeviceFilterStrings: z
      .intersection(
        UsbDeviceFilterStringsSchema,
        z
          .any()
          .meta({
            description:
              'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
          }),
      )
      .exactOptional(),
    SessionScriptS3Location: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateFleetRequest' })

export type CreateFleetRequest = z.infer<typeof CreateFleetRequestSchema>

export const RequestLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'RequestLimitExceededException' })

export type RequestLimitExceededException = z.infer<typeof RequestLimitExceededExceptionSchema>

export const ImageBuilderStateSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ImageBuilderState' })

export type ImageBuilderState = z.infer<typeof ImageBuilderStateSchema>

export const ImageBuilderStateChangeReasonCodeSchema = z
  .enum(['INTERNAL_ERROR', 'IMAGE_UNAVAILABLE'])
  .meta({ ref: 'ImageBuilderStateChangeReasonCode' })

export type ImageBuilderStateChangeReasonCode = z.infer<
  typeof ImageBuilderStateChangeReasonCodeSchema
>

export const ImageBuilderStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        ImageBuilderStateChangeReasonCodeSchema,
        z.any().meta({ description: 'The state change reason code.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The state change reason message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the reason why the last image builder state change occurred.' })
  .meta({ ref: 'ImageBuilderStateChangeReason' })

export type ImageBuilderStateChangeReason = z.infer<typeof ImageBuilderStateChangeReasonSchema>

export const NetworkAccessConfigurationSchema = z
  .object({
    EniPrivateIpAddress: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The private IP address of the elastic network interface that is attached to instances in your VPC.',
          }),
      )
      .exactOptional(),
    EniId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The resource identifier of the elastic network interface that is attached to instances in your VPC. All network interfaces have the eni-xxxxxxxx resource identifier.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the network details of the fleet or image builder instance.' })
  .meta({ ref: 'NetworkAccessConfiguration' })

export type NetworkAccessConfiguration = z.infer<typeof NetworkAccessConfigurationSchema>

export const ResourceErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(FleetErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
    ErrorTimestamp: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The time the error occurred.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource error.' })
  .meta({ ref: 'ResourceError' })

export type ResourceError = z.infer<typeof ResourceErrorSchema>

export const ResourceErrorsSchema = z.array(ResourceErrorSchema).meta({ ref: 'ResourceErrors' })

export type ResourceErrors = z.infer<typeof ResourceErrorsSchema>

export const AppstreamAgentVersionSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'AppstreamAgentVersion' })

export type AppstreamAgentVersion = z.infer<typeof AppstreamAgentVersionSchema>

export const AccessEndpointTypeSchema = z.literal('STREAMING').meta({ ref: 'AccessEndpointType' })

export type AccessEndpointType = z.infer<typeof AccessEndpointTypeSchema>

export const AccessEndpointSchema = z
  .object({
    EndpointType: z.intersection(
      AccessEndpointTypeSchema,
      z.any().meta({ description: 'The type of interface endpoint.' }),
    ),
    VpceId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The identifier (ID) of the VPC in which the interface endpoint is used.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an interface VPC endpoint (interface endpoint) that lets you create a private connection between the virtual private cloud (VPC) that you specify and AppStream 2.0. When you specify an interface endpoint for a stack, users of the stack can connect to AppStream 2.0 only through that endpoint. When you specify an interface endpoint for an image builder, administrators can connect to the image builder only through that endpoint.',
  })
  .meta({ ref: 'AccessEndpoint' })

export type AccessEndpoint = z.infer<typeof AccessEndpointSchema>

export const AccessEndpointListSchema = z
  .array(AccessEndpointSchema)
  .min(1)
  .max(4)
  .meta({ ref: 'AccessEndpointList' })

export type AccessEndpointList = z.infer<typeof AccessEndpointListSchema>

export const ImageBuilderSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the image builder.' }),
    ),
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the image builder.' }))
      .exactOptional(),
    ImageArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the image from which this builder was created.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The image builder name to display.' }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z.any().meta({ description: 'The VPC configuration of the image builder.' }),
      )
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance type for the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        PlatformTypeSchema,
        z.any().meta({ description: 'The operating system platform of the image builder.' }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that is applied to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ImageBuilderStateSchema,
        z.any().meta({ description: 'The state of the image builder.' }),
      )
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        ImageBuilderStateChangeReasonSchema,
        z.any().meta({ description: 'The reason why the last state change occurred.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time stamp when the image builder was created.' }),
      )
      .exactOptional(),
    EnableDefaultInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Enables or disables default internet access for the image builder.',
          }),
      )
      .exactOptional(),
    DomainJoinInfo: z
      .intersection(
        DomainJoinInfoSchema,
        z
          .any()
          .meta({
            description:
              'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
          }),
      )
      .exactOptional(),
    NetworkAccessConfiguration: NetworkAccessConfigurationSchema.exactOptional(),
    ImageBuilderErrors: z
      .intersection(
        ResourceErrorsSchema,
        z.any().meta({ description: 'The image builder errors.' }),
      )
      .exactOptional(),
    AppstreamAgentVersion: z
      .intersection(
        AppstreamAgentVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the AppStream 2.0 agent that is currently being used by the image builder. ',
          }),
      )
      .exactOptional(),
    AccessEndpoints: z
      .intersection(
        AccessEndpointListSchema,
        z
          .any()
          .meta({
            description:
              'The list of virtual private cloud (VPC) interface endpoint objects. Administrators can connect to the image builder only through the specified endpoints.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a virtual machine that is used to create an image. ' })
  .meta({ ref: 'ImageBuilder' })

export type ImageBuilder = z.infer<typeof ImageBuilderSchema>

export const CreateImageBuilderResultSchema = z
  .object({
    ImageBuilder: z
      .intersection(
        ImageBuilderSchema,
        z.any().meta({ description: 'Information about the image builder.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateImageBuilderResult' })

export type CreateImageBuilderResult = z.infer<typeof CreateImageBuilderResultSchema>

export const CreateImageBuilderRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'A unique name for the image builder.' }),
    ),
    ImageName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the image used to create the image builder.' }),
      )
      .exactOptional(),
    ImageArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the public, private, or shared image to use.' }),
      )
      .exactOptional(),
    InstanceType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The instance type to use when launching the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
        }),
    ),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The image builder name to display.' }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              'The VPC configuration for the image builder. You can specify only one subnet.',
          }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    EnableDefaultInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description: 'Enables or disables default internet access for the image builder.',
          }),
      )
      .exactOptional(),
    DomainJoinInfo: z
      .intersection(
        DomainJoinInfoSchema,
        z
          .any()
          .meta({
            description:
              'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
          }),
      )
      .exactOptional(),
    AppstreamAgentVersion: z
      .intersection(
        AppstreamAgentVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The tags to associate with the image builder. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AccessEndpoints: z
      .intersection(
        AccessEndpointListSchema,
        z
          .any()
          .meta({
            description:
              'The list of interface VPC endpoint (interface endpoint) objects. Administrators can connect to the image builder only through the specified endpoints.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateImageBuilderRequest' })

export type CreateImageBuilderRequest = z.infer<typeof CreateImageBuilderRequestSchema>

export const CreateImageBuilderStreamingURLResultSchema = z
  .object({
    StreamingURL: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL to start the AppStream 2.0 streaming session.' }),
      )
      .exactOptional(),
    Expires: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateImageBuilderStreamingURLResult' })

export type CreateImageBuilderStreamingURLResult = z.infer<
  typeof CreateImageBuilderStreamingURLResultSchema
>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const CreateImageBuilderStreamingURLRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the image builder.' }),
    ),
    Validity: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 3600 seconds.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateImageBuilderStreamingURLRequest' })

export type CreateImageBuilderStreamingURLRequest = z.infer<
  typeof CreateImageBuilderStreamingURLRequestSchema
>

export const StorageConnectorTypeSchema = z
  .enum(['HOMEFOLDERS', 'GOOGLE_DRIVE', 'ONE_DRIVE'])
  .meta({ description: 'The type of storage connector.' })
  .meta({ ref: 'StorageConnectorType' })

export type StorageConnectorType = z.infer<typeof StorageConnectorTypeSchema>

export const ResourceIdentifierSchema = z
  .string()
  .min(1)
  .max(2048)
  .meta({ description: 'The ARN of the resource.' })
  .meta({ ref: 'ResourceIdentifier' })

export type ResourceIdentifier = z.infer<typeof ResourceIdentifierSchema>

export const DomainSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ description: 'GSuite domain for GDrive integration.' })
  .meta({ ref: 'Domain' })

export type Domain = z.infer<typeof DomainSchema>

export const DomainListSchema = z.array(DomainSchema).max(50).meta({ ref: 'DomainList' })

export type DomainList = z.infer<typeof DomainListSchema>

export const StorageConnectorSchema = z
  .object({
    ConnectorType: z.intersection(
      StorageConnectorTypeSchema,
      z.any().meta({ description: 'The type of storage connector.' }),
    ),
    ResourceIdentifier: z
      .intersection(
        ResourceIdentifierSchema,
        z.any().meta({ description: 'The ARN of the storage connector.' }),
      )
      .exactOptional(),
    Domains: z
      .intersection(
        DomainListSchema,
        z.any().meta({ description: 'The names of the domains for the account.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a connector that enables persistent storage for users.' })
  .meta({ ref: 'StorageConnector' })

export type StorageConnector = z.infer<typeof StorageConnectorSchema>

export const StorageConnectorListSchema = z
  .array(StorageConnectorSchema)
  .meta({ description: 'The storage connectors.' })
  .meta({ ref: 'StorageConnectorList' })

export type StorageConnectorList = z.infer<typeof StorageConnectorListSchema>

export const RedirectURLSchema = z.string().max(1000).meta({ ref: 'RedirectURL' })

export type RedirectURL = z.infer<typeof RedirectURLSchema>

export const FeedbackURLSchema = z.string().max(1000).meta({ ref: 'FeedbackURL' })

export type FeedbackURL = z.infer<typeof FeedbackURLSchema>

export const StackErrorCodeSchema = z
  .enum(['STORAGE_CONNECTOR_ERROR', 'INTERNAL_SERVICE_ERROR'])
  .meta({ ref: 'StackErrorCode' })

export type StackErrorCode = z.infer<typeof StackErrorCodeSchema>

export const StackErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(StackErrorCodeSchema, z.any().meta({ description: 'The error code.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a stack error.' })
  .meta({ ref: 'StackError' })

export type StackError = z.infer<typeof StackErrorSchema>

export const StackErrorsSchema = z
  .array(StackErrorSchema)
  .meta({ description: 'The stack errors.' })
  .meta({ ref: 'StackErrors' })

export type StackErrors = z.infer<typeof StackErrorsSchema>

export const ActionSchema = z
  .enum([
    'CLIPBOARD_COPY_FROM_LOCAL_DEVICE',
    'CLIPBOARD_COPY_TO_LOCAL_DEVICE',
    'FILE_UPLOAD',
    'FILE_DOWNLOAD',
    'PRINTING_TO_LOCAL_DEVICE',
    'DOMAIN_PASSWORD_SIGNIN',
    'DOMAIN_SMART_CARD_SIGNIN',
  ])
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const PermissionSchema = z.enum(['ENABLED', 'DISABLED']).meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const UserSettingSchema = z
  .object({
    Action: z.intersection(
      ActionSchema,
      z.any().meta({ description: 'The action that is enabled or disabled.' }),
    ),
    Permission: z.intersection(
      PermissionSchema,
      z.any().meta({ description: 'Indicates whether the action is enabled or disabled.' }),
    ),
  })
  .meta({
    description:
      'Describes an action and whether the action is enabled or disabled for users during their streaming sessions.',
  })
  .meta({ ref: 'UserSetting' })

export type UserSetting = z.infer<typeof UserSettingSchema>

export const UserSettingListSchema = z
  .array(UserSettingSchema)
  .min(1)
  .meta({ ref: 'UserSettingList' })

export type UserSettingList = z.infer<typeof UserSettingListSchema>

export const SettingsGroupSchema = z.string().max(100).meta({ ref: 'SettingsGroup' })

export type SettingsGroup = z.infer<typeof SettingsGroupSchema>

export const ApplicationSettingsResponseSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether persistent application settings are enabled for users during their streaming sessions.',
          }),
      )
      .exactOptional(),
    SettingsGroup: z
      .intersection(
        SettingsGroupSchema,
        z
          .any()
          .meta({
            description:
              'The path prefix for the S3 bucket where users’ persistent application settings are stored.',
          }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The S3 bucket where users’ persistent application settings are stored. When persistent application settings are enabled for the first time for an account in an AWS Region, an S3 bucket is created. The bucket is unique to the AWS account and the Region. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the persistent application settings for users of a stack.' })
  .meta({ ref: 'ApplicationSettingsResponse' })

export type ApplicationSettingsResponse = z.infer<typeof ApplicationSettingsResponseSchema>

export const EmbedHostDomainSchema = z
  .string()
  .regex(/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]/)
  .max(128)
  .meta({
    description:
      'Specifies a valid domain that can embed AppStream. Valid examples include: ["testorigin.tt--com", "testingorigin.com.us", "test.com.us"] Invalid examples include: ["test,com", ".com", "h*llo.com". ""]',
  })
  .meta({ ref: 'EmbedHostDomain' })

export type EmbedHostDomain = z.infer<typeof EmbedHostDomainSchema>

export const EmbedHostDomainsSchema = z
  .array(EmbedHostDomainSchema)
  .min(1)
  .max(20)
  .meta({ ref: 'EmbedHostDomains' })

export type EmbedHostDomains = z.infer<typeof EmbedHostDomainsSchema>

export const PreferredProtocolSchema = z.enum(['TCP', 'UDP']).meta({ ref: 'PreferredProtocol' })

export type PreferredProtocol = z.infer<typeof PreferredProtocolSchema>

export const StreamingExperienceSettingsSchema = z
  .object({
    PreferredProtocol: z
      .intersection(
        PreferredProtocolSchema,
        z
          .any()
          .meta({
            description:
              'The preferred protocol that you want to use while streaming your application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
  })
  .meta({ ref: 'StreamingExperienceSettings' })

export type StreamingExperienceSettings = z.infer<typeof StreamingExperienceSettingsSchema>

export const StackSchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the stack.' }))
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the stack.' })),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The stack name to display.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the stack was created.' }),
      )
      .exactOptional(),
    StorageConnectors: z
      .intersection(
        StorageConnectorListSchema,
        z.any().meta({ description: 'The storage connectors to enable.' }),
      )
      .exactOptional(),
    RedirectURL: z
      .intersection(
        RedirectURLSchema,
        z
          .any()
          .meta({
            description: 'The URL that users are redirected to after their streaming session ends.',
          }),
      )
      .exactOptional(),
    FeedbackURL: z
      .intersection(
        FeedbackURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
          }),
      )
      .exactOptional(),
    StackErrors: z
      .intersection(StackErrorsSchema, z.any().meta({ description: 'The errors for the stack.' }))
      .exactOptional(),
    UserSettings: z
      .intersection(
        UserSettingListSchema,
        z
          .any()
          .meta({
            description:
              'The actions that are enabled or disabled for users during their streaming sessions. By default these actions are enabled.',
          }),
      )
      .exactOptional(),
    ApplicationSettings: z
      .intersection(
        ApplicationSettingsResponseSchema,
        z
          .any()
          .meta({ description: 'The persistent application settings for users of the stack.' }),
      )
      .exactOptional(),
    AccessEndpoints: z
      .intersection(
        AccessEndpointListSchema,
        z
          .any()
          .meta({
            description:
              'The list of virtual private cloud (VPC) interface endpoint objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints. ',
          }),
      )
      .exactOptional(),
    EmbedHostDomains: z
      .intersection(
        EmbedHostDomainsSchema,
        z
          .any()
          .meta({
            description:
              'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions.',
          }),
      )
      .exactOptional(),
    StreamingExperienceSettings: z
      .intersection(
        StreamingExperienceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a stack.' })
  .meta({ ref: 'Stack' })

export type Stack = z.infer<typeof StackSchema>

export const CreateStackResultSchema = z
  .object({
    Stack: z
      .intersection(StackSchema, z.any().meta({ description: 'Information about the stack.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateStackResult' })

export type CreateStackResult = z.infer<typeof CreateStackResultSchema>

export const ApplicationSettingsSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Enables or disables persistent application settings for users during their streaming sessions. ',
        }),
    ),
    SettingsGroup: z
      .intersection(
        SettingsGroupSchema,
        z
          .any()
          .meta({
            description:
              'The path prefix for the S3 bucket where users’ persistent application settings are stored. You can allow the same persistent application settings to be used across multiple stacks by specifying the same settings group for each stack. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The persistent application settings for users of a stack.' })
  .meta({ ref: 'ApplicationSettings' })

export type ApplicationSettings = z.infer<typeof ApplicationSettingsSchema>

export const CreateStackRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the stack.' })),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The stack name to display.' }))
      .exactOptional(),
    StorageConnectors: z
      .intersection(
        StorageConnectorListSchema,
        z.any().meta({ description: 'The storage connectors to enable.' }),
      )
      .exactOptional(),
    RedirectURL: z
      .intersection(
        RedirectURLSchema,
        z
          .any()
          .meta({
            description: 'The URL that users are redirected to after their streaming session ends.',
          }),
      )
      .exactOptional(),
    FeedbackURL: z
      .intersection(
        FeedbackURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
          }),
      )
      .exactOptional(),
    UserSettings: z
      .intersection(
        UserSettingListSchema,
        z
          .any()
          .meta({
            description:
              'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled. ',
          }),
      )
      .exactOptional(),
    ApplicationSettings: z
      .intersection(
        ApplicationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The tags to associate with the stack. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    AccessEndpoints: z
      .intersection(
        AccessEndpointListSchema,
        z
          .any()
          .meta({
            description:
              'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
          }),
      )
      .exactOptional(),
    EmbedHostDomains: z
      .intersection(
        EmbedHostDomainsSchema,
        z
          .any()
          .meta({
            description:
              'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
          }),
      )
      .exactOptional(),
    StreamingExperienceSettings: z
      .intersection(
        StreamingExperienceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateStackRequest' })

export type CreateStackRequest = z.infer<typeof CreateStackRequestSchema>

export const CreateStreamingURLResultSchema = z
  .object({
    StreamingURL: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL to start the AppStream 2.0 streaming session.' }),
      )
      .exactOptional(),
    Expires: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateStreamingURLResult' })

export type CreateStreamingURLResult = z.infer<typeof CreateStreamingURLResultSchema>

export const StreamingUrlUserIdSchema = z
  .string()
  .regex(/[\w+=,.@-]*/)
  .min(2)
  .max(32)
  .meta({ ref: 'StreamingUrlUserId' })

export type StreamingUrlUserId = z.infer<typeof StreamingUrlUserIdSchema>

export const CreateStreamingURLRequestSchema = z
  .object({
    StackName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the stack.' }),
    ),
    FleetName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the fleet.' }),
    ),
    UserId: z.intersection(
      StreamingUrlUserIdSchema,
      z.any().meta({ description: 'The identifier of the user.' }),
    ),
    ApplicationId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the application to launch after the session starts. This is the name that you specified as <b>Name</b> in the Image Assistant. If your fleet is enabled for the <b>Desktop</b> stream view, you can also choose to launch directly to the operating system desktop. To do so, specify <b>Desktop</b>.',
          }),
      )
      .exactOptional(),
    Validity: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 60 seconds.',
          }),
      )
      .exactOptional(),
    SessionContext: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The session context. For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/managing-stacks-fleets.html#managing-stacks-fleets-parameters">Session Context</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateStreamingURLRequest' })

export type CreateStreamingURLRequest = z.infer<typeof CreateStreamingURLRequestSchema>

export const ImageStateSchema = z
  .enum(['PENDING', 'AVAILABLE', 'FAILED', 'COPYING', 'DELETING', 'CREATING', 'IMPORTING'])
  .meta({ ref: 'ImageState' })

export type ImageState = z.infer<typeof ImageStateSchema>

export const VisibilityTypeSchema = z
  .enum(['PUBLIC', 'PRIVATE', 'SHARED'])
  .meta({ ref: 'VisibilityType' })

export type VisibilityType = z.infer<typeof VisibilityTypeSchema>

export const ImageStateChangeReasonCodeSchema = z
  .enum(['INTERNAL_ERROR', 'IMAGE_BUILDER_NOT_AVAILABLE', 'IMAGE_COPY_FAILURE'])
  .meta({ ref: 'ImageStateChangeReasonCode' })

export type ImageStateChangeReasonCode = z.infer<typeof ImageStateChangeReasonCodeSchema>

export const ImageStateChangeReasonSchema = z
  .object({
    Code: z
      .intersection(
        ImageStateChangeReasonCodeSchema,
        z.any().meta({ description: 'The state change reason code.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The state change reason message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the reason why the last image state change occurred.' })
  .meta({ ref: 'ImageStateChangeReason' })

export type ImageStateChangeReason = z.infer<typeof ImageStateChangeReasonSchema>

export const ApplicationsSchema = z.array(ApplicationSchema).meta({ ref: 'Applications' })

export type Applications = z.infer<typeof ApplicationsSchema>

export const ImagePermissionsSchema = z
  .object({
    allowFleet: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Indicates whether the image can be used for a fleet.' }),
      )
      .exactOptional(),
    allowImageBuilder: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({ description: 'Indicates whether the image can be used for an image builder.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the permissions for an image. ' })
  .meta({ ref: 'ImagePermissions' })

export type ImagePermissions = z.infer<typeof ImagePermissionsSchema>

export const ImageSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the image.' })),
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the image.' }))
      .exactOptional(),
    BaseImageArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the image from which this image was created.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The image name to display.' }))
      .exactOptional(),
    State: z
      .intersection(
        ImageStateSchema,
        z
          .any()
          .meta({
            description:
              'The image starts in the <code>PENDING</code> state. If image creation succeeds, the state is <code>AVAILABLE</code>. If image creation fails, the state is <code>FAILED</code>.',
          }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilityTypeSchema,
        z.any().meta({ description: 'Indicates whether the image is public or private.' }),
      )
      .exactOptional(),
    ImageBuilderSupported: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether an image builder can be launched from this image.',
          }),
      )
      .exactOptional(),
    ImageBuilderName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the image builder that was used to create the private image. If the image is shared, this value is null.',
          }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        PlatformTypeSchema,
        z.any().meta({ description: 'The operating system platform of the image.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    StateChangeReason: z
      .intersection(
        ImageStateChangeReasonSchema,
        z.any().meta({ description: 'The reason why the last state change occurred.' }),
      )
      .exactOptional(),
    Applications: z
      .intersection(
        ApplicationsSchema,
        z.any().meta({ description: 'The applications associated with the image.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the image was created.' }),
      )
      .exactOptional(),
    PublicBaseImageReleasedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The release date of the public base image. For private images, this date is the release date of the base image from which the image was created.',
          }),
      )
      .exactOptional(),
    AppstreamAgentVersion: z
      .intersection(
        AppstreamAgentVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the AppStream 2.0 agent to use for instances that are launched from this image. ',
          }),
      )
      .exactOptional(),
    ImagePermissions: z
      .intersection(
        ImagePermissionsSchema,
        z
          .any()
          .meta({
            description:
              'The permissions to provide to the destination AWS account for the specified image.',
          }),
      )
      .exactOptional(),
    ImageErrors: z
      .intersection(
        ResourceErrorsSchema,
        z
          .any()
          .meta({
            description:
              "Describes the errors that are returned when a new image can't be created.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an image.' })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const CreateUpdatedImageResultSchema = z
  .object({
    image: ImageSchema.exactOptional(),
    canUpdateImage: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether a new image can be created.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUpdatedImageResult' })

export type CreateUpdatedImageResult = z.infer<typeof CreateUpdatedImageResultSchema>

export const CreateUpdatedImageRequestSchema = z
  .object({
    existingImageName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the image to update.' }),
    ),
    newImageName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the new image. The name must be unique within the AWS account and Region.',
        }),
    ),
    newImageDescription: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description to display for the new image.' }),
      )
      .exactOptional(),
    newImageDisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The name to display for the new image.' }),
      )
      .exactOptional(),
    newImageTags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The tags to associate with the new image. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    dryRun: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to display the status of image update availability before AppStream 2.0 initiates the process of creating a new updated image. If this value is set to <code>true</code>, AppStream 2.0 displays whether image updates are available. If this value is set to <code>false</code>, AppStream 2.0 initiates the process of creating a new updated image without displaying whether image updates are available.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUpdatedImageRequest' })

export type CreateUpdatedImageRequest = z.infer<typeof CreateUpdatedImageRequestSchema>

export const UsageReportScheduleSchema = z.literal('DAILY').meta({ ref: 'UsageReportSchedule' })

export type UsageReportSchedule = z.infer<typeof UsageReportScheduleSchema>

export const CreateUsageReportSubscriptionResultSchema = z
  .object({
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        UsageReportScheduleSchema,
        z.any().meta({ description: 'The schedule for generating usage reports.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUsageReportSubscriptionResult' })

export type CreateUsageReportSubscriptionResult = z.infer<
  typeof CreateUsageReportSubscriptionResultSchema
>

export const CreateUsageReportSubscriptionRequestSchema = z
  .object({})
  .meta({ ref: 'CreateUsageReportSubscriptionRequest' })

export type CreateUsageReportSubscriptionRequest = z.infer<
  typeof CreateUsageReportSubscriptionRequestSchema
>

export const CreateUserResultSchema = z.object({}).meta({ ref: 'CreateUserResult' })

export type CreateUserResult = z.infer<typeof CreateUserResultSchema>

export const MessageActionSchema = z.enum(['SUPPRESS', 'RESEND']).meta({ ref: 'MessageAction' })

export type MessageAction = z.infer<typeof MessageActionSchema>

export const UserAttributeValueSchema = z
  .string()
  .regex(/^[A-Za-z0-9_\-\s]+$/)
  .max(2048)
  .meta({ ref: 'UserAttributeValue' })

export type UserAttributeValue = z.infer<typeof UserAttributeValueSchema>

export const CreateUserRequestSchema = z
  .object({
    UserName: z.intersection(
      UsernameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays.</p> </note>',
        }),
    ),
    MessageAction: z
      .intersection(
        MessageActionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The action to take for the welcome email that is sent to a user after the user is created in the user pool. If you specify SUPPRESS, no email is sent. If you specify RESEND, do not specify the first name or last name of the user. If the value is null, the email is sent. </p> <note> <p>The temporary password in the welcome email is valid for only 7 days. If users don’t set their passwords within 7 days, you must send them a new welcome email.</p> </note>',
          }),
      )
      .exactOptional(),
    FirstName: z
      .intersection(
        UserAttributeValueSchema,
        z.any().meta({ description: 'The first name, or given name, of the user.' }),
      )
      .exactOptional(),
    LastName: z
      .intersection(
        UserAttributeValueSchema,
        z.any().meta({ description: 'The last name, or surname, of the user.' }),
      )
      .exactOptional(),
    AuthenticationType: z.intersection(
      AuthenticationTypeSchema,
      z
        .any()
        .meta({ description: 'The authentication type for the user. You must specify USERPOOL. ' }),
    ),
  })
  .meta({ ref: 'CreateUserRequest' })

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const DeleteAppBlockResultSchema = z.object({}).meta({ ref: 'DeleteAppBlockResult' })

export type DeleteAppBlockResult = z.infer<typeof DeleteAppBlockResultSchema>

export const DeleteAppBlockRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the app block.' })),
  })
  .meta({ ref: 'DeleteAppBlockRequest' })

export type DeleteAppBlockRequest = z.infer<typeof DeleteAppBlockRequestSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const DeleteApplicationResultSchema = z.object({}).meta({ ref: 'DeleteApplicationResult' })

export type DeleteApplicationResult = z.infer<typeof DeleteApplicationResultSchema>

export const DeleteApplicationRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the application.' })),
  })
  .meta({ ref: 'DeleteApplicationRequest' })

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DeleteDirectoryConfigResultSchema = z
  .object({})
  .meta({ ref: 'DeleteDirectoryConfigResult' })

export type DeleteDirectoryConfigResult = z.infer<typeof DeleteDirectoryConfigResultSchema>

export const DeleteDirectoryConfigRequestSchema = z
  .object({
    DirectoryName: z.intersection(
      DirectoryNameSchema,
      z.any().meta({ description: 'The name of the directory configuration.' }),
    ),
  })
  .meta({ ref: 'DeleteDirectoryConfigRequest' })

export type DeleteDirectoryConfigRequest = z.infer<typeof DeleteDirectoryConfigRequestSchema>

export const DeleteEntitlementResultSchema = z.object({}).meta({ ref: 'DeleteEntitlementResult' })

export type DeleteEntitlementResult = z.infer<typeof DeleteEntitlementResultSchema>

export const DeleteEntitlementRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the entitlement.' })),
    StackName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'The name of the stack with which the entitlement is associated.' }),
    ),
  })
  .meta({ ref: 'DeleteEntitlementRequest' })

export type DeleteEntitlementRequest = z.infer<typeof DeleteEntitlementRequestSchema>

export const DeleteFleetResultSchema = z.object({}).meta({ ref: 'DeleteFleetResult' })

export type DeleteFleetResult = z.infer<typeof DeleteFleetResultSchema>

export const DeleteFleetRequestSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the fleet.' })),
  })
  .meta({ ref: 'DeleteFleetRequest' })

export type DeleteFleetRequest = z.infer<typeof DeleteFleetRequestSchema>

export const DeleteImageResultSchema = z
  .object({
    Image: z
      .intersection(ImageSchema, z.any().meta({ description: 'Information about the image.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DeleteImageResult' })

export type DeleteImageResult = z.infer<typeof DeleteImageResultSchema>

export const DeleteImageRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the image.' })),
  })
  .meta({ ref: 'DeleteImageRequest' })

export type DeleteImageRequest = z.infer<typeof DeleteImageRequestSchema>

export const DeleteImageBuilderResultSchema = z
  .object({
    ImageBuilder: z
      .intersection(
        ImageBuilderSchema,
        z.any().meta({ description: 'Information about the image builder.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteImageBuilderResult' })

export type DeleteImageBuilderResult = z.infer<typeof DeleteImageBuilderResultSchema>

export const DeleteImageBuilderRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the image builder.' }),
    ),
  })
  .meta({ ref: 'DeleteImageBuilderRequest' })

export type DeleteImageBuilderRequest = z.infer<typeof DeleteImageBuilderRequestSchema>

export const DeleteImagePermissionsResultSchema = z
  .object({})
  .meta({ ref: 'DeleteImagePermissionsResult' })

export type DeleteImagePermissionsResult = z.infer<typeof DeleteImagePermissionsResultSchema>

export const AwsAccountIdSchema = z.string().regex(/^\d+$/).meta({ ref: 'AwsAccountId' })

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const DeleteImagePermissionsRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the private image.' }),
    ),
    SharedAccountId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The 12-digit identifier of the AWS account for which to delete image permissions.',
        }),
    ),
  })
  .meta({ ref: 'DeleteImagePermissionsRequest' })

export type DeleteImagePermissionsRequest = z.infer<typeof DeleteImagePermissionsRequestSchema>

export const DeleteStackResultSchema = z.object({}).meta({ ref: 'DeleteStackResult' })

export type DeleteStackResult = z.infer<typeof DeleteStackResultSchema>

export const DeleteStackRequestSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the stack.' })),
  })
  .meta({ ref: 'DeleteStackRequest' })

export type DeleteStackRequest = z.infer<typeof DeleteStackRequestSchema>

export const DeleteUsageReportSubscriptionResultSchema = z
  .object({})
  .meta({ ref: 'DeleteUsageReportSubscriptionResult' })

export type DeleteUsageReportSubscriptionResult = z.infer<
  typeof DeleteUsageReportSubscriptionResultSchema
>

export const DeleteUsageReportSubscriptionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteUsageReportSubscriptionRequest' })

export type DeleteUsageReportSubscriptionRequest = z.infer<
  typeof DeleteUsageReportSubscriptionRequestSchema
>

export const DeleteUserResultSchema = z.object({}).meta({ ref: 'DeleteUserResult' })

export type DeleteUserResult = z.infer<typeof DeleteUserResultSchema>

export const DeleteUserRequestSchema = z
  .object({
    UserName: z.intersection(
      UsernameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
        }),
    ),
    AuthenticationType: z.intersection(
      AuthenticationTypeSchema,
      z
        .any()
        .meta({ description: 'The authentication type for the user. You must specify USERPOOL.' }),
    ),
  })
  .meta({ ref: 'DeleteUserRequest' })

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const AppBlocksSchema = z.array(AppBlockSchema).meta({ ref: 'AppBlocks' })

export type AppBlocks = z.infer<typeof AppBlocksSchema>

export const DescribeAppBlocksResultSchema = z
  .object({
    AppBlocks: z
      .intersection(AppBlocksSchema, z.any().meta({ description: 'The app blocks in the list.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAppBlocksResult' })

export type DescribeAppBlocksResult = z.infer<typeof DescribeAppBlocksResultSchema>

export const ArnListSchema = z.array(ArnSchema).meta({ ref: 'ArnList' })

export type ArnList = z.infer<typeof ArnListSchema>

export const DescribeAppBlocksRequestSchema = z
  .object({
    Arns: z
      .intersection(ArnListSchema, z.any().meta({ description: 'The ARNs of the app blocks.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAppBlocksRequest' })

export type DescribeAppBlocksRequest = z.infer<typeof DescribeAppBlocksRequestSchema>

export const ApplicationFleetAssociationListSchema = z
  .array(ApplicationFleetAssociationSchema)
  .min(1)
  .max(25)
  .meta({ ref: 'ApplicationFleetAssociationList' })

export type ApplicationFleetAssociationList = z.infer<typeof ApplicationFleetAssociationListSchema>

export const DescribeApplicationFleetAssociationsResultSchema = z
  .object({
    ApplicationFleetAssociations: z
      .intersection(
        ApplicationFleetAssociationListSchema,
        z.any().meta({ description: 'The application fleet associations in the list.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeApplicationFleetAssociationsResult' })

export type DescribeApplicationFleetAssociationsResult = z.infer<
  typeof DescribeApplicationFleetAssociationsResultSchema
>

export const DescribeApplicationFleetAssociationsRequestSchema = z
  .object({
    FleetName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    ApplicationArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the application.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeApplicationFleetAssociationsRequest' })

export type DescribeApplicationFleetAssociationsRequest = z.infer<
  typeof DescribeApplicationFleetAssociationsRequestSchema
>

export const DescribeApplicationsResultSchema = z
  .object({
    Applications: z
      .intersection(
        ApplicationsSchema,
        z.any().meta({ description: 'The applications in the list.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeApplicationsResult' })

export type DescribeApplicationsResult = z.infer<typeof DescribeApplicationsResultSchema>

export const DescribeApplicationsRequestSchema = z
  .object({
    Arns: z
      .intersection(ArnListSchema, z.any().meta({ description: 'The ARNs for the applications.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeApplicationsRequest' })

export type DescribeApplicationsRequest = z.infer<typeof DescribeApplicationsRequestSchema>

export const DirectoryConfigListSchema = z
  .array(DirectoryConfigSchema)
  .meta({ ref: 'DirectoryConfigList' })

export type DirectoryConfigList = z.infer<typeof DirectoryConfigListSchema>

export const DescribeDirectoryConfigsResultSchema = z
  .object({
    DirectoryConfigs: z
      .intersection(
        DirectoryConfigListSchema,
        z
          .any()
          .meta({
            description:
              'Information about the directory configurations. Note that although the response syntax in this topic includes the account password, this password is not returned in the actual response. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDirectoryConfigsResult' })

export type DescribeDirectoryConfigsResult = z.infer<typeof DescribeDirectoryConfigsResultSchema>

export const DirectoryNameListSchema = z
  .array(DirectoryNameSchema)
  .meta({ ref: 'DirectoryNameList' })

export type DirectoryNameList = z.infer<typeof DirectoryNameListSchema>

export const DescribeDirectoryConfigsRequestSchema = z
  .object({
    DirectoryNames: z
      .intersection(DirectoryNameListSchema, z.any().meta({ description: 'The directory names.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDirectoryConfigsRequest' })

export type DescribeDirectoryConfigsRequest = z.infer<typeof DescribeDirectoryConfigsRequestSchema>

export const EntitlementListSchema = z.array(EntitlementSchema).meta({ ref: 'EntitlementList' })

export type EntitlementList = z.infer<typeof EntitlementListSchema>

export const DescribeEntitlementsResultSchema = z
  .object({
    Entitlements: z
      .intersection(EntitlementListSchema, z.any().meta({ description: 'The entitlements.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeEntitlementsResult' })

export type DescribeEntitlementsResult = z.infer<typeof DescribeEntitlementsResultSchema>

export const DescribeEntitlementsRequestSchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the entitlement.' }))
      .exactOptional(),
    StackName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'The name of the stack with which the entitlement is associated.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeEntitlementsRequest' })

export type DescribeEntitlementsRequest = z.infer<typeof DescribeEntitlementsRequestSchema>

export const FleetListSchema = z
  .array(FleetSchema)
  .meta({ description: 'The fleets.' })
  .meta({ ref: 'FleetList' })

export type FleetList = z.infer<typeof FleetListSchema>

export const DescribeFleetsResultSchema = z
  .object({
    Fleets: z
      .intersection(FleetListSchema, z.any().meta({ description: 'Information about the fleets.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeFleetsResult' })

export type DescribeFleetsResult = z.infer<typeof DescribeFleetsResultSchema>

export const DescribeFleetsRequestSchema = z
  .object({
    Names: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The names of the fleets to describe.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeFleetsRequest' })

export type DescribeFleetsRequest = z.infer<typeof DescribeFleetsRequestSchema>

export const ImageBuilderListSchema = z.array(ImageBuilderSchema).meta({ ref: 'ImageBuilderList' })

export type ImageBuilderList = z.infer<typeof ImageBuilderListSchema>

export const DescribeImageBuildersResultSchema = z
  .object({
    ImageBuilders: z
      .intersection(
        ImageBuilderListSchema,
        z.any().meta({ description: 'Information about the image builders.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImageBuildersResult' })

export type DescribeImageBuildersResult = z.infer<typeof DescribeImageBuildersResultSchema>

export const DescribeImageBuildersRequestSchema = z
  .object({
    Names: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The names of the image builders to describe.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImageBuildersRequest' })

export type DescribeImageBuildersRequest = z.infer<typeof DescribeImageBuildersRequestSchema>

export const SharedImagePermissionsSchema = z
  .object({
    sharedAccountId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description: 'The 12-digit identifier of the AWS account with which the image is shared.',
        }),
    ),
    imagePermissions: z.intersection(
      ImagePermissionsSchema,
      z.any().meta({ description: 'Describes the permissions for a shared image.' }),
    ),
  })
  .meta({
    description:
      'Describes the permissions that are available to the specified AWS account for a shared image.',
  })
  .meta({ ref: 'SharedImagePermissions' })

export type SharedImagePermissions = z.infer<typeof SharedImagePermissionsSchema>

export const SharedImagePermissionsListSchema = z
  .array(SharedImagePermissionsSchema)
  .meta({ ref: 'SharedImagePermissionsList' })

export type SharedImagePermissionsList = z.infer<typeof SharedImagePermissionsListSchema>

export const DescribeImagePermissionsResultSchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the private image.' }))
      .exactOptional(),
    SharedImagePermissionsList: z
      .intersection(
        SharedImagePermissionsListSchema,
        z.any().meta({ description: 'The permissions for a private image that you own. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImagePermissionsResult' })

export type DescribeImagePermissionsResult = z.infer<typeof DescribeImagePermissionsResultSchema>

export const MaxResultsSchema = z.int().min(0).max(500).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const AwsAccountIdListSchema = z
  .array(AwsAccountIdSchema)
  .min(1)
  .max(5)
  .meta({ ref: 'AwsAccountIdList' })

export type AwsAccountIdList = z.infer<typeof AwsAccountIdListSchema>

export const DescribeImagePermissionsRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the private image for which to describe permissions. The image must be one that you own. ',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
    SharedAwsAccountIds: z
      .intersection(
        AwsAccountIdListSchema,
        z
          .any()
          .meta({
            description:
              'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImagePermissionsRequest' })

export type DescribeImagePermissionsRequest = z.infer<typeof DescribeImagePermissionsRequestSchema>

export const ImageListSchema = z.array(ImageSchema).meta({ ref: 'ImageList' })

export type ImageList = z.infer<typeof ImageListSchema>

export const DescribeImagesResultSchema = z
  .object({
    Images: z
      .intersection(ImageListSchema, z.any().meta({ description: 'Information about the images.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImagesResult' })

export type DescribeImagesResult = z.infer<typeof DescribeImagesResultSchema>

export const DescribeImagesMaxResultsSchema = z
  .int()
  .min(0)
  .max(25)
  .meta({ ref: 'DescribeImagesMaxResults' })

export type DescribeImagesMaxResults = z.infer<typeof DescribeImagesMaxResultsSchema>

export const DescribeImagesRequestSchema = z
  .object({
    Names: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The names of the public or private images to describe.' }),
      )
      .exactOptional(),
    Arns: z
      .intersection(
        ArnListSchema,
        z
          .any()
          .meta({ description: 'The ARNs of the public, private, and shared images to describe.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        VisibilityTypeSchema,
        z
          .any()
          .meta({ description: 'The type of image (public, private, or shared) to describe. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        DescribeImagesMaxResultsSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeImagesRequest' })

export type DescribeImagesRequest = z.infer<typeof DescribeImagesRequestSchema>

export const UserIdSchema = z.string().min(2).max(128).meta({ ref: 'UserId' })

export type UserId = z.infer<typeof UserIdSchema>

export const SessionStateSchema = z
  .enum(['ACTIVE', 'PENDING', 'EXPIRED'])
  .meta({ description: 'Possible values for the state of a streaming session.' })
  .meta({ ref: 'SessionState' })

export type SessionState = z.infer<typeof SessionStateSchema>

export const SessionConnectionStateSchema = z
  .enum(['CONNECTED', 'NOT_CONNECTED'])
  .meta({ ref: 'SessionConnectionState' })

export type SessionConnectionState = z.infer<typeof SessionConnectionStateSchema>

export const SessionSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the streaming session.' }),
    ),
    UserId: z.intersection(
      UserIdSchema,
      z.any().meta({ description: 'The identifier of the user for whom the session was created.' }),
    ),
    StackName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the stack for the streaming session.' }),
    ),
    FleetName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the fleet for the streaming session.' }),
    ),
    State: z.intersection(
      SessionStateSchema,
      z.any().meta({ description: 'The current state of the streaming session.' }),
    ),
    ConnectionState: z
      .intersection(
        SessionConnectionStateSchema,
        z
          .any()
          .meta({ description: 'Specifies whether a user is connected to the streaming session.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time when a streaming instance is dedicated for the user.' }),
      )
      .exactOptional(),
    MaxExpirationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the streaming session is set to expire. This time is based on the <code>MaxUserDurationinSeconds</code> value, which determines the maximum length of time that a streaming session can run. A streaming session might end earlier than the time specified in <code>SessionMaxExpirationTime</code>, when the <code>DisconnectTimeOutInSeconds</code> elapses or the user chooses to end his or her session. If the <code>DisconnectTimeOutInSeconds</code> elapses, or the user chooses to end his or her session, the streaming instance is terminated and the streaming session ends.',
          }),
      )
      .exactOptional(),
    AuthenticationType: z
      .intersection(
        AuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authentication method. The user is authenticated using a streaming URL (<code>API</code>) or SAML 2.0 federation (<code>SAML</code>).',
          }),
      )
      .exactOptional(),
    NetworkAccessConfiguration: z
      .intersection(
        NetworkAccessConfigurationSchema,
        z.any().meta({ description: 'The network details for the streaming session.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a streaming session.' })
  .meta({ ref: 'Session' })

export type Session = z.infer<typeof SessionSchema>

export const SessionListSchema = z
  .array(SessionSchema)
  .meta({ description: 'List of sessions.' })
  .meta({ ref: 'SessionList' })

export type SessionList = z.infer<typeof SessionListSchema>

export const DescribeSessionsResultSchema = z
  .object({
    Sessions: z
      .intersection(
        SessionListSchema,
        z.any().meta({ description: 'Information about the streaming sessions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeSessionsResult' })

export type DescribeSessionsResult = z.infer<typeof DescribeSessionsResultSchema>

export const DescribeSessionsRequestSchema = z
  .object({
    StackName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the stack. This value is case-sensitive.' }),
    ),
    FleetName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the fleet. This value is case-sensitive.' }),
    ),
    UserId: z
      .intersection(
        UserIdSchema,
        z
          .any()
          .meta({
            description:
              'The user identifier (ID). If you specify a user ID, you must also specify the authentication type.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The size of each page of results. The default value is 20 and the maximum value is 50.',
          }),
      )
      .exactOptional(),
    AuthenticationType: z
      .intersection(
        AuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authentication method. Specify <code>API</code> for a user authenticated using a streaming URL or <code>SAML</code> for a SAML federated user. The default is to authenticate users using a streaming URL.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeSessionsRequest' })

export type DescribeSessionsRequest = z.infer<typeof DescribeSessionsRequestSchema>

export const StackListSchema = z
  .array(StackSchema)
  .meta({ description: 'The stacks.' })
  .meta({ ref: 'StackList' })

export type StackList = z.infer<typeof StackListSchema>

export const DescribeStacksResultSchema = z
  .object({
    Stacks: z
      .intersection(StackListSchema, z.any().meta({ description: 'Information about the stacks.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeStacksResult' })

export type DescribeStacksResult = z.infer<typeof DescribeStacksResultSchema>

export const DescribeStacksRequestSchema = z
  .object({
    Names: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'The names of the stacks to describe.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeStacksRequest' })

export type DescribeStacksRequest = z.infer<typeof DescribeStacksRequestSchema>

export const UsageReportExecutionErrorCodeSchema = z
  .enum(['RESOURCE_NOT_FOUND', 'ACCESS_DENIED', 'INTERNAL_SERVICE_ERROR'])
  .meta({ ref: 'UsageReportExecutionErrorCode' })

export type UsageReportExecutionErrorCode = z.infer<typeof UsageReportExecutionErrorCodeSchema>

export const LastReportGenerationExecutionErrorSchema = z
  .object({
    ErrorCode: z
      .intersection(
        UsageReportExecutionErrorCodeSchema,
        z
          .any()
          .meta({
            description:
              "The error code for the error that is returned when a usage report can't be generated.",
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The error message for the error that is returned when a usage report can't be generated.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Describes the error that is returned when a usage report can't be generated.",
  })
  .meta({ ref: 'LastReportGenerationExecutionError' })

export type LastReportGenerationExecutionError = z.infer<
  typeof LastReportGenerationExecutionErrorSchema
>

export const LastReportGenerationExecutionErrorsSchema = z
  .array(LastReportGenerationExecutionErrorSchema)
  .meta({ ref: 'LastReportGenerationExecutionErrors' })

export type LastReportGenerationExecutionErrors = z.infer<
  typeof LastReportGenerationExecutionErrorsSchema
>

export const UsageReportSubscriptionSchema = z
  .object({
    S3BucketName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        UsageReportScheduleSchema,
        z.any().meta({ description: 'The schedule for generating usage reports.' }),
      )
      .exactOptional(),
    LastGeneratedReportDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time when the last usage report was generated.' }),
      )
      .exactOptional(),
    SubscriptionErrors: z
      .intersection(
        LastReportGenerationExecutionErrorsSchema,
        z
          .any()
          .meta({
            description: "The errors that were returned if usage reports couldn't be generated.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes information about the usage report subscription.' })
  .meta({ ref: 'UsageReportSubscription' })

export type UsageReportSubscription = z.infer<typeof UsageReportSubscriptionSchema>

export const UsageReportSubscriptionListSchema = z
  .array(UsageReportSubscriptionSchema)
  .meta({ ref: 'UsageReportSubscriptionList' })

export type UsageReportSubscriptionList = z.infer<typeof UsageReportSubscriptionListSchema>

export const DescribeUsageReportSubscriptionsResultSchema = z
  .object({
    UsageReportSubscriptions: z
      .intersection(
        UsageReportSubscriptionListSchema,
        z.any().meta({ description: 'Information about the usage report subscription.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUsageReportSubscriptionsResult' })

export type DescribeUsageReportSubscriptionsResult = z.infer<
  typeof DescribeUsageReportSubscriptionsResultSchema
>

export const DescribeUsageReportSubscriptionsRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUsageReportSubscriptionsRequest' })

export type DescribeUsageReportSubscriptionsRequest = z.infer<
  typeof DescribeUsageReportSubscriptionsRequestSchema
>

export const DescribeUserStackAssociationsResultSchema = z
  .object({
    UserStackAssociations: z
      .intersection(
        UserStackAssociationListSchema,
        z.any().meta({ description: 'The UserStackAssociation objects.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUserStackAssociationsResult' })

export type DescribeUserStackAssociationsResult = z.infer<
  typeof DescribeUserStackAssociationsResultSchema
>

export const DescribeUserStackAssociationsRequestSchema = z
  .object({
    StackName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the stack that is associated with the user.' }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        UsernameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
          }),
      )
      .exactOptional(),
    AuthenticationType: z
      .intersection(
        AuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The authentication type for the user who is associated with the stack. You must specify USERPOOL.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUserStackAssociationsRequest' })

export type DescribeUserStackAssociationsRequest = z.infer<
  typeof DescribeUserStackAssociationsRequestSchema
>

export const UserSchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the user.' }))
      .exactOptional(),
    UserName: z
      .intersection(
        UsernameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Specifies whether the user in the user pool is enabled.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the user in the user pool. The status can be one of the following:</p> <ul> <li> <p>UNCONFIRMED – The user is created but not confirmed.</p> </li> <li> <p>CONFIRMED – The user is confirmed.</p> </li> <li> <p>ARCHIVED – The user is no longer active.</p> </li> <li> <p>COMPROMISED – The user is disabled because of a potential security threat.</p> </li> <li> <p>UNKNOWN – The user status is not known.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FirstName: z
      .intersection(
        UserAttributeValueSchema,
        z.any().meta({ description: 'The first name, or given name, of the user.' }),
      )
      .exactOptional(),
    LastName: z
      .intersection(
        UserAttributeValueSchema,
        z.any().meta({ description: 'The last name, or surname, of the user.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time the user was created in the user pool.' }),
      )
      .exactOptional(),
    AuthenticationType: z.intersection(
      AuthenticationTypeSchema,
      z.any().meta({ description: 'The authentication type for the user.' }),
    ),
  })
  .meta({ description: 'Describes a user in the user pool.' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserListSchema = z.array(UserSchema).meta({ ref: 'UserList' })

export type UserList = z.infer<typeof UserListSchema>

export const DescribeUsersResultSchema = z
  .object({
    Users: z
      .intersection(
        UserListSchema,
        z.any().meta({ description: 'Information about users in the user pool.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUsersResult' })

export type DescribeUsersResult = z.infer<typeof DescribeUsersResultSchema>

export const DescribeUsersRequestSchema = z
  .object({
    AuthenticationType: z.intersection(
      AuthenticationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The authentication type for the users in the user pool to describe. You must specify USERPOOL.',
        }),
    ),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUsersRequest' })

export type DescribeUsersRequest = z.infer<typeof DescribeUsersRequestSchema>

export const DisableUserResultSchema = z.object({}).meta({ ref: 'DisableUserResult' })

export type DisableUserResult = z.infer<typeof DisableUserResultSchema>

export const DisableUserRequestSchema = z
  .object({
    UserName: z.intersection(
      UsernameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
        }),
    ),
    AuthenticationType: z.intersection(
      AuthenticationTypeSchema,
      z
        .any()
        .meta({ description: 'The authentication type for the user. You must specify USERPOOL.' }),
    ),
  })
  .meta({ ref: 'DisableUserRequest' })

export type DisableUserRequest = z.infer<typeof DisableUserRequestSchema>

export const DisassociateApplicationFleetResultSchema = z
  .object({})
  .meta({ ref: 'DisassociateApplicationFleetResult' })

export type DisassociateApplicationFleetResult = z.infer<
  typeof DisassociateApplicationFleetResultSchema
>

export const DisassociateApplicationFleetRequestSchema = z
  .object({
    FleetName: z.intersection(NameSchema, z.any().meta({ description: 'The name of the fleet.' })),
    ApplicationArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the application.' }),
    ),
  })
  .meta({ ref: 'DisassociateApplicationFleetRequest' })

export type DisassociateApplicationFleetRequest = z.infer<
  typeof DisassociateApplicationFleetRequestSchema
>

export const DisassociateApplicationFromEntitlementResultSchema = z
  .object({})
  .meta({ ref: 'DisassociateApplicationFromEntitlementResult' })

export type DisassociateApplicationFromEntitlementResult = z.infer<
  typeof DisassociateApplicationFromEntitlementResultSchema
>

export const DisassociateApplicationFromEntitlementRequestSchema = z
  .object({
    StackName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'The name of the stack with which the entitlement is associated.' }),
    ),
    EntitlementName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the entitlement.' }),
    ),
    ApplicationIdentifier: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The identifier of the application to remove from the entitlement.' }),
    ),
  })
  .meta({ ref: 'DisassociateApplicationFromEntitlementRequest' })

export type DisassociateApplicationFromEntitlementRequest = z.infer<
  typeof DisassociateApplicationFromEntitlementRequestSchema
>

export const DisassociateFleetResultSchema = z.object({}).meta({ ref: 'DisassociateFleetResult' })

export type DisassociateFleetResult = z.infer<typeof DisassociateFleetResultSchema>

export const DisassociateFleetRequestSchema = z
  .object({
    FleetName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the fleet.' }),
    ),
    StackName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the stack.' }),
    ),
  })
  .meta({ ref: 'DisassociateFleetRequest' })

export type DisassociateFleetRequest = z.infer<typeof DisassociateFleetRequestSchema>

export const EnableUserResultSchema = z.object({}).meta({ ref: 'EnableUserResult' })

export type EnableUserResult = z.infer<typeof EnableUserResultSchema>

export const EnableUserRequestSchema = z
  .object({
    UserName: z.intersection(
      UsernameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays. </p> </note>',
        }),
    ),
    AuthenticationType: z.intersection(
      AuthenticationTypeSchema,
      z
        .any()
        .meta({ description: 'The authentication type for the user. You must specify USERPOOL.' }),
    ),
  })
  .meta({ ref: 'EnableUserRequest' })

export type EnableUserRequest = z.infer<typeof EnableUserRequestSchema>

export const ExpireSessionResultSchema = z.object({}).meta({ ref: 'ExpireSessionResult' })

export type ExpireSessionResult = z.infer<typeof ExpireSessionResultSchema>

export const ExpireSessionRequestSchema = z
  .object({
    SessionId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the streaming session.' }),
    ),
  })
  .meta({ ref: 'ExpireSessionRequest' })

export type ExpireSessionRequest = z.infer<typeof ExpireSessionRequestSchema>

export const ListAssociatedFleetsResultSchema = z
  .object({
    Names: z
      .intersection(StringListSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociatedFleetsResult' })

export type ListAssociatedFleetsResult = z.infer<typeof ListAssociatedFleetsResultSchema>

export const ListAssociatedFleetsRequestSchema = z
  .object({
    StackName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the stack.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociatedFleetsRequest' })

export type ListAssociatedFleetsRequest = z.infer<typeof ListAssociatedFleetsRequestSchema>

export const ListAssociatedStacksResultSchema = z
  .object({
    Names: z
      .intersection(StringListSchema, z.any().meta({ description: 'The name of the stack.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociatedStacksResult' })

export type ListAssociatedStacksResult = z.infer<typeof ListAssociatedStacksResultSchema>

export const ListAssociatedStacksRequestSchema = z
  .object({
    FleetName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the fleet.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociatedStacksRequest' })

export type ListAssociatedStacksRequest = z.infer<typeof ListAssociatedStacksRequestSchema>

export const EntitledApplicationSchema = z
  .object({
    ApplicationIdentifier: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the application.' }),
    ),
  })
  .meta({
    description:
      'The application associated to an entitlement. Access is controlled based on user attributes.',
  })
  .meta({ ref: 'EntitledApplication' })

export type EntitledApplication = z.infer<typeof EntitledApplicationSchema>

export const EntitledApplicationListSchema = z
  .array(EntitledApplicationSchema)
  .meta({ ref: 'EntitledApplicationList' })

export type EntitledApplicationList = z.infer<typeof EntitledApplicationListSchema>

export const ListEntitledApplicationsResultSchema = z
  .object({
    EntitledApplications: z
      .intersection(
        EntitledApplicationListSchema,
        z.any().meta({ description: 'The entitled applications.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEntitledApplicationsResult' })

export type ListEntitledApplicationsResult = z.infer<typeof ListEntitledApplicationsResultSchema>

export const ListEntitledApplicationsRequestSchema = z
  .object({
    StackName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'The name of the stack with which the entitlement is associated.' }),
    ),
    EntitlementName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the entitlement.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum size of each page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListEntitledApplicationsRequest' })

export type ListEntitledApplicationsRequest = z.infer<typeof ListEntitledApplicationsRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'The information about the tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartFleetResultSchema = z.object({}).meta({ ref: 'StartFleetResult' })

export type StartFleetResult = z.infer<typeof StartFleetResultSchema>

export const StartFleetRequestSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the fleet.' })),
  })
  .meta({ ref: 'StartFleetRequest' })

export type StartFleetRequest = z.infer<typeof StartFleetRequestSchema>

export const StartImageBuilderResultSchema = z
  .object({
    ImageBuilder: z
      .intersection(
        ImageBuilderSchema,
        z.any().meta({ description: 'Information about the image builder.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartImageBuilderResult' })

export type StartImageBuilderResult = z.infer<typeof StartImageBuilderResultSchema>

export const StartImageBuilderRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the image builder.' }),
    ),
    AppstreamAgentVersion: z
      .intersection(
        AppstreamAgentVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartImageBuilderRequest' })

export type StartImageBuilderRequest = z.infer<typeof StartImageBuilderRequestSchema>

export const StopFleetResultSchema = z.object({}).meta({ ref: 'StopFleetResult' })

export type StopFleetResult = z.infer<typeof StopFleetResultSchema>

export const StopFleetRequestSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the fleet.' })),
  })
  .meta({ ref: 'StopFleetRequest' })

export type StopFleetRequest = z.infer<typeof StopFleetRequestSchema>

export const StopImageBuilderResultSchema = z
  .object({
    ImageBuilder: z
      .intersection(
        ImageBuilderSchema,
        z.any().meta({ description: 'Information about the image builder.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopImageBuilderResult' })

export type StopImageBuilderResult = z.infer<typeof StopImageBuilderResultSchema>

export const StopImageBuilderRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the image builder.' }),
    ),
  })
  .meta({ ref: 'StopImageBuilderRequest' })

export type StopImageBuilderRequest = z.infer<typeof StopImageBuilderRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The tags to associate. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p>',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(^(?!aws:).[\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'The tag keys for the tags to disassociate.' }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationResultSchema = z
  .object({ Application: ApplicationSchema.exactOptional() })
  .meta({ ref: 'UpdateApplicationResult' })

export type UpdateApplicationResult = z.infer<typeof UpdateApplicationResultSchema>

export const ApplicationAttributeSchema = z
  .enum(['LAUNCH_PARAMETERS', 'WORKING_DIRECTORY'])
  .meta({ ref: 'ApplicationAttribute' })

export type ApplicationAttribute = z.infer<typeof ApplicationAttributeSchema>

export const ApplicationAttributesSchema = z
  .array(ApplicationAttributeSchema)
  .max(2)
  .meta({ ref: 'ApplicationAttributes' })

export type ApplicationAttributes = z.infer<typeof ApplicationAttributesSchema>

export const UpdateApplicationRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application. This name is visible to users when display name is not specified.',
        }),
    ),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The display name of the application. This name is visible to users in the application catalog.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
    IconS3Location: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'The icon S3 location of the application.' }),
      )
      .exactOptional(),
    LaunchPath: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The launch path of the application.' }),
      )
      .exactOptional(),
    WorkingDirectory: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The working directory of the application.' }),
      )
      .exactOptional(),
    LaunchParameters: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The launch parameters of the application.' }),
      )
      .exactOptional(),
    AppBlockArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the app block.' }))
      .exactOptional(),
    AttributesToDelete: z
      .intersection(
        ApplicationAttributesSchema,
        z.any().meta({ description: 'The attributes to delete for an application.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateApplicationRequest' })

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const UpdateDirectoryConfigResultSchema = z
  .object({
    DirectoryConfig: z
      .intersection(
        DirectoryConfigSchema,
        z.any().meta({ description: 'Information about the Directory Config object.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDirectoryConfigResult' })

export type UpdateDirectoryConfigResult = z.infer<typeof UpdateDirectoryConfigResultSchema>

export const UpdateDirectoryConfigRequestSchema = z
  .object({
    DirectoryName: z.intersection(
      DirectoryNameSchema,
      z.any().meta({ description: 'The name of the Directory Config object.' }),
    ),
    OrganizationalUnitDistinguishedNames: z
      .intersection(
        OrganizationalUnitDistinguishedNamesListSchema,
        z
          .any()
          .meta({
            description:
              'The distinguished names of the organizational units for computer accounts.',
          }),
      )
      .exactOptional(),
    ServiceAccountCredentials: z
      .intersection(
        ServiceAccountCredentialsSchema,
        z
          .any()
          .meta({
            description:
              'The credentials for the service account used by the fleet or image builder to connect to the directory.',
          }),
      )
      .exactOptional(),
    CertificateBasedAuthProperties: z
      .intersection(
        CertificateBasedAuthPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDirectoryConfigRequest' })

export type UpdateDirectoryConfigRequest = z.infer<typeof UpdateDirectoryConfigRequestSchema>

export const UpdateEntitlementResultSchema = z
  .object({
    Entitlement: z
      .intersection(EntitlementSchema, z.any().meta({ description: 'The entitlement.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateEntitlementResult' })

export type UpdateEntitlementResult = z.infer<typeof UpdateEntitlementResultSchema>

export const UpdateEntitlementRequestSchema = z
  .object({
    Name: z.intersection(NameSchema, z.any().meta({ description: 'The name of the entitlement.' })),
    StackName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({ description: 'The name of the stack with which the entitlement is associated.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the entitlement.' }),
      )
      .exactOptional(),
    AppVisibility: z
      .intersection(
        AppVisibilitySchema,
        z.any().meta({ description: 'Specifies whether all or only selected apps are entitled.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        EntitlementAttributeListSchema,
        z.any().meta({ description: 'The attributes of the entitlement.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateEntitlementRequest' })

export type UpdateEntitlementRequest = z.infer<typeof UpdateEntitlementRequestSchema>

export const UpdateFleetResultSchema = z
  .object({
    Fleet: z
      .intersection(FleetSchema, z.any().meta({ description: 'Information about the fleet.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFleetResult' })

export type UpdateFleetResult = z.infer<typeof UpdateFleetResultSchema>

export const FleetAttributeSchema = z
  .enum([
    'VPC_CONFIGURATION',
    'VPC_CONFIGURATION_SECURITY_GROUP_IDS',
    'DOMAIN_JOIN_INFO',
    'IAM_ROLE_ARN',
    'USB_DEVICE_FILTER_STRINGS',
    'SESSION_SCRIPT_S3_LOCATION',
  ])
  .meta({ description: 'The fleet attribute.' })
  .meta({ ref: 'FleetAttribute' })

export type FleetAttribute = z.infer<typeof FleetAttributeSchema>

export const FleetAttributesSchema = z
  .array(FleetAttributeSchema)
  .meta({ description: 'The fleet attributes.' })
  .meta({ ref: 'FleetAttributes' })

export type FleetAttributes = z.infer<typeof FleetAttributesSchema>

export const UpdateFleetRequestSchema = z
  .object({
    ImageName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the image used to create the fleet.' }),
      )
      .exactOptional(),
    ImageArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the public, private, or shared image to use.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'A unique name for the fleet.' }))
      .exactOptional(),
    InstanceType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ComputeCapacity: z
      .intersection(
        ComputeCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The desired capacity for the fleet. This is not allowed for Elastic fleets.',
          }),
      )
      .exactOptional(),
    VpcConfig: z
      .intersection(
        VpcConfigSchema,
        z
          .any()
          .meta({
            description:
              'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones. ',
          }),
      )
      .exactOptional(),
    MaxUserDurationInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
          }),
      )
      .exactOptional(),
    DisconnectTimeoutInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
          }),
      )
      .exactOptional(),
    DeleteVpcConfig: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Deletes the VPC association for the specified fleet.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The fleet name to display.' }))
      .exactOptional(),
    EnableDefaultInternetAccess: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Enables or disables default internet access for the fleet.' }),
      )
      .exactOptional(),
    DomainJoinInfo: z
      .intersection(
        DomainJoinInfoSchema,
        z
          .any()
          .meta({
            description:
              'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
          }),
      )
      .exactOptional(),
    IdleDisconnectTimeoutInSeconds: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected. </p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
          }),
      )
      .exactOptional(),
    AttributesToDelete: z
      .intersection(
        FleetAttributesSchema,
        z.any().meta({ description: 'The fleet attributes to delete.' }),
      )
      .exactOptional(),
    IamRoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    StreamView: z
      .intersection(
        StreamViewSchema,
        z
          .any()
          .meta({
            description:
              '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
          }),
      )
      .exactOptional(),
    Platform: z
      .intersection(
        PlatformTypeSchema,
        z
          .any()
          .meta({
            description:
              'The platform of the fleet. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
          }),
      )
      .exactOptional(),
    MaxConcurrentSessions: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum number of concurrent sessions for a fleet.' }),
      )
      .exactOptional(),
    UsbDeviceFilterStrings: z
      .intersection(
        UsbDeviceFilterStringsSchema,
        z
          .any()
          .meta({
            description:
              'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
          }),
      )
      .exactOptional(),
    SessionScriptS3Location: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFleetRequest' })

export type UpdateFleetRequest = z.infer<typeof UpdateFleetRequestSchema>

export const UpdateImagePermissionsResultSchema = z
  .object({})
  .meta({ ref: 'UpdateImagePermissionsResult' })

export type UpdateImagePermissionsResult = z.infer<typeof UpdateImagePermissionsResultSchema>

export const UpdateImagePermissionsRequestSchema = z
  .object({
    Name: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the private image.' }),
    ),
    SharedAccountId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The 12-digit identifier of the AWS account for which you want add or update image permissions.',
        }),
    ),
    ImagePermissions: z.intersection(
      ImagePermissionsSchema,
      z.any().meta({ description: 'The permissions for the image.' }),
    ),
  })
  .meta({ ref: 'UpdateImagePermissionsRequest' })

export type UpdateImagePermissionsRequest = z.infer<typeof UpdateImagePermissionsRequestSchema>

export const UpdateStackResultSchema = z
  .object({
    Stack: z
      .intersection(StackSchema, z.any().meta({ description: 'Information about the stack.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateStackResult' })

export type UpdateStackResult = z.infer<typeof UpdateStackResultSchema>

export const StackAttributeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'StackAttribute' })

export type StackAttribute = z.infer<typeof StackAttributeSchema>

export const StackAttributesSchema = z.array(StackAttributeSchema).meta({ ref: 'StackAttributes' })

export type StackAttributes = z.infer<typeof StackAttributesSchema>

export const UpdateStackRequestSchema = z
  .object({
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The stack name to display.' }))
      .exactOptional(),
    Description: z
      .intersection(DescriptionSchema, z.any().meta({ description: 'The description to display.' }))
      .exactOptional(),
    Name: z.intersection(StringSchema, z.any().meta({ description: 'The name of the stack.' })),
    StorageConnectors: z
      .intersection(
        StorageConnectorListSchema,
        z.any().meta({ description: 'The storage connectors to enable.' }),
      )
      .exactOptional(),
    DeleteStorageConnectors: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Deletes the storage connectors currently enabled for the stack.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    RedirectURL: z
      .intersection(
        RedirectURLSchema,
        z
          .any()
          .meta({
            description: 'The URL that users are redirected to after their streaming session ends.',
          }),
      )
      .exactOptional(),
    FeedbackURL: z
      .intersection(
        FeedbackURLSchema,
        z
          .any()
          .meta({
            description:
              'The URL that users are redirected to after they choose the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
          }),
      )
      .exactOptional(),
    AttributesToDelete: z
      .intersection(
        StackAttributesSchema,
        z.any().meta({ description: 'The stack attributes to delete.' }),
      )
      .exactOptional(),
    UserSettings: z
      .intersection(
        UserSettingListSchema,
        z
          .any()
          .meta({
            description:
              'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled.',
          }),
      )
      .exactOptional(),
    ApplicationSettings: z
      .intersection(
        ApplicationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
          }),
      )
      .exactOptional(),
    AccessEndpoints: z
      .intersection(
        AccessEndpointListSchema,
        z
          .any()
          .meta({
            description:
              'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
          }),
      )
      .exactOptional(),
    EmbedHostDomains: z
      .intersection(
        EmbedHostDomainsSchema,
        z
          .any()
          .meta({
            description:
              'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
          }),
      )
      .exactOptional(),
    StreamingExperienceSettings: z
      .intersection(
        StreamingExperienceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateStackRequest' })

export type UpdateStackRequest = z.infer<typeof UpdateStackRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
