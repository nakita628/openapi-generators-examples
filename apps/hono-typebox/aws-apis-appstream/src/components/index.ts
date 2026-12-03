import { Type, type Static } from 'typebox'

export const StringSchema = Type.String({ minLength: 1 })

export type String = Static<typeof StringSchema>

export const ArnSchema = Type.String({
  pattern:
    '^arn:aws(?:\\-cn|\\-iso\\-b|\\-iso|\\-us\\-gov)?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.\\\\-]{0,1023}$',
})

export type Arn = Static<typeof ArnSchema>

export const ApplicationFleetAssociationSchema = Type.Object(
  {
    FleetName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the fleet associated with the application.' }),
    ]),
    ApplicationArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the application associated with the fleet.' }),
    ]),
  },
  { description: 'Describes the application fleet association.' },
)

export type ApplicationFleetAssociation = Static<typeof ApplicationFleetAssociationSchema>

export const AssociateApplicationFleetResultSchema = Type.Object({
  ApplicationFleetAssociation: Type.Optional(
    Type.Intersect([
      ApplicationFleetAssociationSchema,
      Type.Any({
        description:
          'If fleet name is specified, this returns the list of applications that are associated to it. If application ARN is specified, this returns the list of fleets to which it is associated.',
      }),
    ]),
  ),
})

export type AssociateApplicationFleetResult = Static<typeof AssociateApplicationFleetResultSchema>

export const NameSchema = Type.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$' })

export type Name = Static<typeof NameSchema>

export const AssociateApplicationFleetRequestSchema = Type.Object({
  FleetName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the fleet.' })]),
  ApplicationArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the application.' }),
  ]),
})

export type AssociateApplicationFleetRequest = Static<typeof AssociateApplicationFleetRequestSchema>

export const ConcurrentModificationExceptionSchema = Type.Any()

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidParameterCombinationExceptionSchema = Type.Any()

export type InvalidParameterCombinationException = Static<
  typeof InvalidParameterCombinationExceptionSchema
>

export const OperationNotPermittedExceptionSchema = Type.Any()

export type OperationNotPermittedException = Static<typeof OperationNotPermittedExceptionSchema>

export const AssociateApplicationToEntitlementResultSchema = Type.Object({})

export type AssociateApplicationToEntitlementResult = Static<
  typeof AssociateApplicationToEntitlementResultSchema
>

export const AssociateApplicationToEntitlementRequestSchema = Type.Object({
  StackName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the stack.' })]),
  EntitlementName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the entitlement.' }),
  ]),
  ApplicationIdentifier: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The identifier of the application.' }),
  ]),
})

export type AssociateApplicationToEntitlementRequest = Static<
  typeof AssociateApplicationToEntitlementRequestSchema
>

export const EntitlementNotFoundExceptionSchema = Type.Any()

export type EntitlementNotFoundException = Static<typeof EntitlementNotFoundExceptionSchema>

export const AssociateFleetResultSchema = Type.Object({})

export type AssociateFleetResult = Static<typeof AssociateFleetResultSchema>

export const AssociateFleetRequestSchema = Type.Object({
  FleetName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet. ' })]),
  StackName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the stack.' })]),
})

export type AssociateFleetRequest = Static<typeof AssociateFleetRequestSchema>

export const InvalidAccountStatusExceptionSchema = Type.Any()

export type InvalidAccountStatusException = Static<typeof InvalidAccountStatusExceptionSchema>

export const IncompatibleImageExceptionSchema = Type.Any()

export type IncompatibleImageException = Static<typeof IncompatibleImageExceptionSchema>

export const UsernameSchema = Type.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export type Username = Static<typeof UsernameSchema>

export const AuthenticationTypeSchema = Type.Union([
  Type.Literal('API'),
  Type.Literal('SAML'),
  Type.Literal('USERPOOL'),
  Type.Literal('AWS_AD'),
])

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const UserStackAssociationSchema = Type.Object(
  {
    StackName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the stack that is associated with the user.' }),
    ]),
    UserName: Type.Intersect([
      UsernameSchema,
      Type.Any({
        description:
          "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
      }),
    ]),
    AuthenticationType: Type.Intersect([
      AuthenticationTypeSchema,
      Type.Any({ description: 'The authentication type for the user.' }),
    ]),
    SendEmailNotification: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether a welcome email is sent to a user after the user is created in the user pool.',
        }),
      ]),
    ),
  },
  { description: 'Describes a user in the user pool and the associated stack.' },
)

export type UserStackAssociation = Static<typeof UserStackAssociationSchema>

export const UserStackAssociationErrorCodeSchema = Type.Union([
  Type.Literal('STACK_NOT_FOUND'),
  Type.Literal('USER_NAME_NOT_FOUND'),
  Type.Literal('DIRECTORY_NOT_FOUND'),
  Type.Literal('INTERNAL_ERROR'),
])

export type UserStackAssociationErrorCode = Static<typeof UserStackAssociationErrorCodeSchema>

export const UserStackAssociationErrorSchema = Type.Object(
  {
    UserStackAssociation: Type.Optional(
      Type.Intersect([
        UserStackAssociationSchema,
        Type.Any({ description: 'Information about the user and associated stack.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        UserStackAssociationErrorCodeSchema,
        Type.Any({
          description:
            'The error code for the error that is returned when a user can’t be associated with or disassociated from a stack.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The error message for the error that is returned when a user can’t be associated with or disassociated from a stack.',
        }),
      ]),
    ),
  },
  {
    description:
      'Describes the error that is returned when a user can’t be associated with or disassociated from a stack. ',
  },
)

export type UserStackAssociationError = Static<typeof UserStackAssociationErrorSchema>

export const UserStackAssociationErrorListSchema = Type.Array(UserStackAssociationErrorSchema)

export type UserStackAssociationErrorList = Static<typeof UserStackAssociationErrorListSchema>

export const BatchAssociateUserStackResultSchema = Type.Object({
  errors: Type.Optional(
    Type.Intersect([
      UserStackAssociationErrorListSchema,
      Type.Any({ description: 'The list of UserStackAssociationError objects.' }),
    ]),
  ),
})

export type BatchAssociateUserStackResult = Static<typeof BatchAssociateUserStackResultSchema>

export const UserStackAssociationListSchema = Type.Array(UserStackAssociationSchema, {
  minItems: 1,
  maxItems: 25,
})

export type UserStackAssociationList = Static<typeof UserStackAssociationListSchema>

export const BatchAssociateUserStackRequestSchema = Type.Object({
  UserStackAssociations: Type.Intersect([
    UserStackAssociationListSchema,
    Type.Any({ description: 'The list of UserStackAssociation objects.' }),
  ]),
})

export type BatchAssociateUserStackRequest = Static<typeof BatchAssociateUserStackRequestSchema>

export const BatchDisassociateUserStackResultSchema = Type.Object({
  errors: Type.Optional(
    Type.Intersect([
      UserStackAssociationErrorListSchema,
      Type.Any({ description: 'The list of UserStackAssociationError objects.' }),
    ]),
  ),
})

export type BatchDisassociateUserStackResult = Static<typeof BatchDisassociateUserStackResultSchema>

export const BatchDisassociateUserStackRequestSchema = Type.Object({
  UserStackAssociations: Type.Intersect([
    UserStackAssociationListSchema,
    Type.Any({ description: 'The list of UserStackAssociation objects.' }),
  ]),
})

export type BatchDisassociateUserStackRequest = Static<
  typeof BatchDisassociateUserStackRequestSchema
>

export const CopyImageResponseSchema = Type.Object({
  DestinationImageName: Type.Optional(
    Type.Intersect([NameSchema, Type.Any({ description: 'The name of the destination image.' })]),
  ),
})

export type CopyImageResponse = Static<typeof CopyImageResponseSchema>

export const RegionNameSchema = Type.String({ minLength: 1, maxLength: 32 })

export type RegionName = Static<typeof RegionNameSchema>

export const DescriptionSchema = Type.String({ maxLength: 256 })

export type Description = Static<typeof DescriptionSchema>

export const CopyImageRequestSchema = Type.Object({
  SourceImageName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the image to copy.' }),
  ]),
  DestinationImageName: Type.Intersect([
    NameSchema,
    Type.Any({
      description: 'The name that the image will have when it is copied to the destination.',
    }),
  ]),
  DestinationRegion: Type.Intersect([
    RegionNameSchema,
    Type.Any({
      description:
        'The destination region to which the image will be copied. This parameter is required, even if you are copying an image within the same region.',
    }),
  ]),
  DestinationImageDescription: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({
        description:
          'The description that the image will have when it is copied to the destination.',
      }),
    ]),
  ),
})

export type CopyImageRequest = Static<typeof CopyImageRequestSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any()

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const ResourceNotAvailableExceptionSchema = Type.Any()

export type ResourceNotAvailableException = Static<typeof ResourceNotAvailableExceptionSchema>

export const S3BucketSchema = Type.String({
  pattern: '^[0-9a-z\\.\\-]*(?<!\\.)$',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({ minLength: 1, maxLength: 1024 })

export type S3Key = Static<typeof S3KeySchema>

export const S3LocationSchema = Type.Object(
  {
    S3Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The S3 bucket of the S3 object.' }),
    ]),
    S3Key: Type.Intersect([S3KeySchema, Type.Any({ description: 'The S3 key of the S3 object.' })]),
  },
  { description: 'Describes the S3 location.' },
)

export type S3Location = Static<typeof S3LocationSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const ScriptDetailsSchema = Type.Object(
  {
    ScriptS3Location: Type.Intersect([
      S3LocationSchema,
      Type.Any({ description: 'The S3 object location for the script.' }),
    ]),
    ExecutablePath: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The run path for the script.' }),
    ]),
    ExecutableParameters: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The runtime parameters passed to the run path for the script.' }),
      ]),
    ),
    TimeoutInSeconds: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The run timeout, in seconds, for the script.' }),
    ]),
  },
  { description: 'Describes the details of the script.' },
)

export type ScriptDetails = Static<typeof ScriptDetailsSchema>

export const TimestampSchema = Type.String({ format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AppBlockSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the app block.' })]),
    Arn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the app block.' })]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the app block.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The display name of the app block.' }),
      ]),
    ),
    SourceS3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The source S3 location of the app block.' }),
      ]),
    ),
    SetupScriptDetails: Type.Intersect([
      ScriptDetailsSchema,
      Type.Any({ description: 'The setup script details of the app block.' }),
    ]),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The created time of the app block.' }),
      ]),
    ),
  },
  {
    description:
      '<p>Describes an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
  },
)

export type AppBlock = Static<typeof AppBlockSchema>

export const CreateAppBlockResultSchema = Type.Object({
  AppBlock: Type.Optional(
    Type.Intersect([AppBlockSchema, Type.Any({ description: 'The app block.' })]),
  ),
})

export type CreateAppBlockResult = Static<typeof CreateAppBlockResultSchema>

export const DisplayNameSchema = Type.String({ maxLength: 100 })

export type DisplayName = Static<typeof DisplayNameSchema>

export const TagValueSchema = Type.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagsSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type Tags = Static<typeof TagsSchema>

export const CreateAppBlockRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the app block.' })]),
  Description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the app block.' }),
    ]),
  ),
  DisplayName: Type.Optional(
    Type.Intersect([
      DisplayNameSchema,
      Type.Any({
        description: 'The display name of the app block. This is not displayed to the user.',
      }),
    ]),
  ),
  SourceS3Location: Type.Intersect([
    S3LocationSchema,
    Type.Any({ description: 'The source S3 location of the app block.' }),
  ]),
  SetupScriptDetails: Type.Intersect([
    ScriptDetailsSchema,
    Type.Any({ description: 'The setup script details of the app block.' }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'The tags assigned to the app block.' })]),
  ),
})

export type CreateAppBlockRequest = Static<typeof CreateAppBlockRequestSchema>

export const MetadataSchema = Type.Record(Type.String(), StringSchema)

export type Metadata = Static<typeof MetadataSchema>

export const PlatformTypeSchema = Type.Union([
  Type.Literal('WINDOWS'),
  Type.Literal('WINDOWS_SERVER_2016'),
  Type.Literal('WINDOWS_SERVER_2019'),
  Type.Literal('AMAZON_LINUX2'),
])

export type PlatformType = Static<typeof PlatformTypeSchema>

export const PlatformsSchema = Type.Array(PlatformTypeSchema, { maxItems: 4 })

export type Platforms = Static<typeof PlatformsSchema>

export const StringListSchema = Type.Array(StringSchema)

export type StringList = Static<typeof StringListSchema>

export const ApplicationSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the application.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The application name to display.' })]),
    ),
    IconURL: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The URL for the application icon. This URL might be time-limited.',
        }),
      ]),
    ),
    LaunchPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path to the application executable in the instance.' }),
      ]),
    ),
    LaunchParameters: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The arguments that are passed to the application at launch.' }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If there is a problem, the application can be disabled after image creation.',
        }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({ description: 'Additional attributes that describe the application.' }),
      ]),
    ),
    WorkingDirectory: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The working directory for the application.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The description of the application.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the application.' })]),
    ),
    AppBlockArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The app block ARN of the application.' }),
      ]),
    ),
    IconS3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The S3 location of the application icon.' }),
      ]),
    ),
    Platforms: Type.Optional(
      Type.Intersect([
        PlatformsSchema,
        Type.Any({ description: 'The platforms on which the application can run.' }),
      ]),
    ),
    InstanceFamilies: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'The instance families for the application.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time at which the application was created within the app block.',
        }),
      ]),
    ),
  },
  { description: 'Describes an application in the application catalog.' },
)

export type Application = Static<typeof ApplicationSchema>

export const CreateApplicationResultSchema = Type.Object({
  Application: Type.Optional(ApplicationSchema),
})

export type CreateApplicationResult = Static<typeof CreateApplicationResultSchema>

export const CreateApplicationRequestSchema = Type.Object({
  Name: Type.Intersect([
    NameSchema,
    Type.Any({
      description:
        'The name of the application. This name is visible to users when display name is not specified.',
    }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      DisplayNameSchema,
      Type.Any({
        description:
          'The display name of the application. This name is visible to users in the application catalog.',
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the application.' }),
    ]),
  ),
  IconS3Location: Type.Intersect([
    S3LocationSchema,
    Type.Any({ description: 'The location in S3 of the application icon.' }),
  ]),
  LaunchPath: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The launch path of the application.' }),
  ]),
  WorkingDirectory: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The working directory of the application.' }),
    ]),
  ),
  LaunchParameters: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The launch parameters of the application.' }),
    ]),
  ),
  Platforms: Type.Intersect([
    PlatformsSchema,
    Type.Any({
      description:
        'The platforms the application supports. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets.',
    }),
  ]),
  InstanceFamilies: Type.Intersect([
    StringListSchema,
    Type.Any({
      description:
        'The instance families the application supports. Valid values are GENERAL_PURPOSE and GRAPHICS_G4.',
    }),
  ]),
  AppBlockArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The app block ARN to which the application should be associated' }),
  ]),
  Tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'The tags assigned to the application.' }),
    ]),
  ),
})

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const DirectoryNameSchema = Type.String()

export type DirectoryName = Static<typeof DirectoryNameSchema>

export const OrganizationalUnitDistinguishedNameSchema = Type.String({ maxLength: 2000 })

export type OrganizationalUnitDistinguishedName = Static<
  typeof OrganizationalUnitDistinguishedNameSchema
>

export const OrganizationalUnitDistinguishedNamesListSchema = Type.Array(
  OrganizationalUnitDistinguishedNameSchema,
)

export type OrganizationalUnitDistinguishedNamesList = Static<
  typeof OrganizationalUnitDistinguishedNamesListSchema
>

export const AccountNameSchema = Type.String({ minLength: 1 })

export type AccountName = Static<typeof AccountNameSchema>

export const AccountPasswordSchema = Type.String({ minLength: 1, maxLength: 127 })

export type AccountPassword = Static<typeof AccountPasswordSchema>

export const ServiceAccountCredentialsSchema = Type.Object(
  {
    AccountName: Type.Intersect([
      AccountNameSchema,
      Type.Any({
        description:
          'The user name of the account. This account must have the following privileges: create computer objects, join computers to the domain, and change/reset the password on descendant computer objects for the organizational units specified.',
      }),
    ]),
    AccountPassword: Type.Intersect([
      AccountPasswordSchema,
      Type.Any({ description: 'The password for the account.' }),
    ]),
  },
  {
    description:
      'Describes the credentials for the service account used by the fleet or image builder to connect to the directory.',
  },
)

export type ServiceAccountCredentials = Static<typeof ServiceAccountCredentialsSchema>

export const CertificateBasedAuthStatusSchema = Type.Union([
  Type.Literal('DISABLED'),
  Type.Literal('ENABLED'),
  Type.Literal('ENABLED_NO_DIRECTORY_LOGIN_FALLBACK'),
])

export type CertificateBasedAuthStatus = Static<typeof CertificateBasedAuthStatusSchema>

export const CertificateBasedAuthPropertiesSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        CertificateBasedAuthStatusSchema,
        Type.Any({ description: 'The status of the certificate-based authentication properties.' }),
      ]),
    ),
    CertificateAuthorityArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the AWS Certificate Manager Private CA resource.' }),
      ]),
    ),
  },
  {
    description:
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
  },
)

export type CertificateBasedAuthProperties = Static<typeof CertificateBasedAuthPropertiesSchema>

export const DirectoryConfigSchema = Type.Object(
  {
    DirectoryName: Type.Intersect([
      DirectoryNameSchema,
      Type.Any({
        description: 'The fully qualified name of the directory (for example, corp.example.com).',
      }),
    ]),
    OrganizationalUnitDistinguishedNames: Type.Optional(
      Type.Intersect([
        OrganizationalUnitDistinguishedNamesListSchema,
        Type.Any({
          description: 'The distinguished names of the organizational units for computer accounts.',
        }),
      ]),
    ),
    ServiceAccountCredentials: Type.Optional(
      Type.Intersect([
        ServiceAccountCredentialsSchema,
        Type.Any({
          description:
            'The credentials for the service account used by the fleet or image builder to connect to the directory.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the directory configuration was created.' }),
      ]),
    ),
    CertificateBasedAuthProperties: Type.Optional(
      Type.Intersect([
        CertificateBasedAuthPropertiesSchema,
        Type.Any({
          description:
            'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
        }),
      ]),
    ),
  },
  {
    description:
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
  },
)

export type DirectoryConfig = Static<typeof DirectoryConfigSchema>

export const CreateDirectoryConfigResultSchema = Type.Object({
  DirectoryConfig: Type.Optional(
    Type.Intersect([
      DirectoryConfigSchema,
      Type.Any({ description: 'Information about the directory configuration.' }),
    ]),
  ),
})

export type CreateDirectoryConfigResult = Static<typeof CreateDirectoryConfigResultSchema>

export const CreateDirectoryConfigRequestSchema = Type.Object({
  DirectoryName: Type.Intersect([
    DirectoryNameSchema,
    Type.Any({
      description: 'The fully qualified name of the directory (for example, corp.example.com).',
    }),
  ]),
  OrganizationalUnitDistinguishedNames: Type.Intersect([
    OrganizationalUnitDistinguishedNamesListSchema,
    Type.Any({
      description: 'The distinguished names of the organizational units for computer accounts.',
    }),
  ]),
  ServiceAccountCredentials: Type.Optional(
    Type.Intersect([
      ServiceAccountCredentialsSchema,
      Type.Any({
        description:
          'The credentials for the service account used by the fleet or image builder to connect to the directory.',
      }),
    ]),
  ),
  CertificateBasedAuthProperties: Type.Optional(
    Type.Intersect([
      CertificateBasedAuthPropertiesSchema,
      Type.Any({
        description:
          'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
      }),
    ]),
  ),
})

export type CreateDirectoryConfigRequest = Static<typeof CreateDirectoryConfigRequestSchema>

export const InvalidRoleExceptionSchema = Type.Any()

export type InvalidRoleException = Static<typeof InvalidRoleExceptionSchema>

export const AppVisibilitySchema = Type.Union([Type.Literal('ALL'), Type.Literal('ASSOCIATED')])

export type AppVisibility = Static<typeof AppVisibilitySchema>

export const EntitlementAttributeSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A supported AWS IAM SAML <code>PrincipalTag</code> attribute that is matched to the associated value when a user identity federates into an Amazon AppStream 2.0 SAML application.</p> <p>The following are valid values:</p> <ul> <li> <p>roles</p> </li> <li> <p>department </p> </li> <li> <p>organization </p> </li> <li> <p>groups </p> </li> <li> <p>title </p> </li> <li> <p>costCenter </p> </li> <li> <p>userType</p> </li> </ul> <p> </p>',
      }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A value that is matched to a supported SAML attribute name when a user identity federates into an Amazon AppStream 2.0 SAML application. ',
      }),
    ]),
  },
  {
    description:
      'An attribute associated with an entitlement. Application entitlements work by matching a supported SAML 2.0 attribute name to a value when a user identity federates to an Amazon AppStream 2.0 SAML application.',
  },
)

export type EntitlementAttribute = Static<typeof EntitlementAttributeSchema>

export const EntitlementAttributeListSchema = Type.Array(EntitlementAttributeSchema, {
  minItems: 1,
})

export type EntitlementAttributeList = Static<typeof EntitlementAttributeListSchema>

export const EntitlementSchema = Type.Object(
  {
    Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the entitlement.' })]),
    StackName: Type.Intersect([
      NameSchema,
      Type.Any({ description: 'The name of the stack with which the entitlement is associated.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the entitlement.' }),
      ]),
    ),
    AppVisibility: Type.Intersect([
      AppVisibilitySchema,
      Type.Any({ description: 'Specifies whether all or selected apps are entitled.' }),
    ]),
    Attributes: Type.Intersect([
      EntitlementAttributeListSchema,
      Type.Any({ description: 'The attributes of the entitlement.' }),
    ]),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the entitlement was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the entitlement was last modified.' }),
      ]),
    ),
  },
  {
    description:
      "Specifies an entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
  },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const CreateEntitlementResultSchema = Type.Object({
  Entitlement: Type.Optional(
    Type.Intersect([EntitlementSchema, Type.Any({ description: 'The entitlement.' })]),
  ),
})

export type CreateEntitlementResult = Static<typeof CreateEntitlementResultSchema>

export const CreateEntitlementRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the entitlement.' })]),
  StackName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the stack with which the entitlement is associated.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the entitlement.' }),
    ]),
  ),
  AppVisibility: Type.Intersect([
    AppVisibilitySchema,
    Type.Any({ description: 'Specifies whether all or selected apps are entitled.' }),
  ]),
  Attributes: Type.Intersect([
    EntitlementAttributeListSchema,
    Type.Any({ description: 'The attributes of the entitlement.' }),
  ]),
})

export type CreateEntitlementRequest = Static<typeof CreateEntitlementRequestSchema>

export const EntitlementAlreadyExistsExceptionSchema = Type.Any()

export type EntitlementAlreadyExistsException = Static<
  typeof EntitlementAlreadyExistsExceptionSchema
>

export const FleetTypeSchema = Type.Union([
  Type.Literal('ALWAYS_ON'),
  Type.Literal('ON_DEMAND'),
  Type.Literal('ELASTIC'),
])

export type FleetType = Static<typeof FleetTypeSchema>

export const ComputeCapacityStatusSchema = Type.Object(
  {
    Desired: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The desired number of streaming instances.' }),
    ]),
    Running: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The total number of simultaneous streaming instances that are running.',
        }),
      ]),
    ),
    InUse: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of instances in use for streaming.' }),
      ]),
    ),
    Available: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of currently available instances that can be used to stream sessions.',
        }),
      ]),
    ),
  },
  { description: 'Describes the capacity status for a fleet.' },
)

export type ComputeCapacityStatus = Static<typeof ComputeCapacityStatusSchema>

export const FleetStateSchema = Type.Union([
  Type.Literal('STARTING'),
  Type.Literal('RUNNING'),
  Type.Literal('STOPPING'),
  Type.Literal('STOPPED'),
])

export type FleetState = Static<typeof FleetStateSchema>

export const SubnetIdListSchema = Type.Array(StringSchema, {
  description: 'The subnet identifiers.',
})

export type SubnetIdList = Static<typeof SubnetIdListSchema>

export const SecurityGroupIdListSchema = Type.Array(StringSchema, {
  maxItems: 5,
  description: 'The security group identifiers.',
})

export type SecurityGroupIdList = Static<typeof SecurityGroupIdListSchema>

export const VpcConfigSchema = Type.Object(
  {
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdListSchema,
        Type.Any({
          description:
            'The identifiers of the subnets to which a network interface is attached from the fleet instance or image builder instance. Fleet instances use one or more subnets. Image builder instances use one subnet.',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdListSchema,
        Type.Any({
          description: 'The identifiers of the security groups for the fleet or image builder.',
        }),
      ]),
    ),
  },
  { description: 'Describes VPC configuration information for fleets and image builders.' },
)

export type VpcConfig = Static<typeof VpcConfigSchema>

export const FleetErrorCodeSchema = Type.Union([
  Type.Literal('IAM_SERVICE_ROLE_MISSING_ENI_DESCRIBE_ACTION'),
  Type.Literal('IAM_SERVICE_ROLE_MISSING_ENI_CREATE_ACTION'),
  Type.Literal('IAM_SERVICE_ROLE_MISSING_ENI_DELETE_ACTION'),
  Type.Literal('NETWORK_INTERFACE_LIMIT_EXCEEDED'),
  Type.Literal('INTERNAL_SERVICE_ERROR'),
  Type.Literal('IAM_SERVICE_ROLE_IS_MISSING'),
  Type.Literal('MACHINE_ROLE_IS_MISSING'),
  Type.Literal('STS_DISABLED_IN_REGION'),
  Type.Literal('SUBNET_HAS_INSUFFICIENT_IP_ADDRESSES'),
  Type.Literal('IAM_SERVICE_ROLE_MISSING_DESCRIBE_SUBNET_ACTION'),
  Type.Literal('SUBNET_NOT_FOUND'),
  Type.Literal('IMAGE_NOT_FOUND'),
  Type.Literal('INVALID_SUBNET_CONFIGURATION'),
  Type.Literal('SECURITY_GROUPS_NOT_FOUND'),
  Type.Literal('IGW_NOT_ATTACHED'),
  Type.Literal('IAM_SERVICE_ROLE_MISSING_DESCRIBE_SECURITY_GROUPS_ACTION'),
  Type.Literal('FLEET_STOPPED'),
  Type.Literal('FLEET_INSTANCE_PROVISIONING_FAILURE'),
  Type.Literal('DOMAIN_JOIN_ERROR_FILE_NOT_FOUND'),
  Type.Literal('DOMAIN_JOIN_ERROR_ACCESS_DENIED'),
  Type.Literal('DOMAIN_JOIN_ERROR_LOGON_FAILURE'),
  Type.Literal('DOMAIN_JOIN_ERROR_INVALID_PARAMETER'),
  Type.Literal('DOMAIN_JOIN_ERROR_MORE_DATA'),
  Type.Literal('DOMAIN_JOIN_ERROR_NO_SUCH_DOMAIN'),
  Type.Literal('DOMAIN_JOIN_ERROR_NOT_SUPPORTED'),
  Type.Literal('DOMAIN_JOIN_NERR_INVALID_WORKGROUP_NAME'),
  Type.Literal('DOMAIN_JOIN_NERR_WORKSTATION_NOT_STARTED'),
  Type.Literal('DOMAIN_JOIN_ERROR_DS_MACHINE_ACCOUNT_QUOTA_EXCEEDED'),
  Type.Literal('DOMAIN_JOIN_NERR_PASSWORD_EXPIRED'),
  Type.Literal('DOMAIN_JOIN_INTERNAL_SERVICE_ERROR'),
])

export type FleetErrorCode = Static<typeof FleetErrorCodeSchema>

export const FleetErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([FleetErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  { description: 'Describes a fleet error.' },
)

export type FleetError = Static<typeof FleetErrorSchema>

export const FleetErrorsSchema = Type.Array(FleetErrorSchema)

export type FleetErrors = Static<typeof FleetErrorsSchema>

export const BooleanObjectSchema = Type.Boolean()

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const DomainJoinInfoSchema = Type.Object(
  {
    DirectoryName: Type.Optional(
      Type.Intersect([
        DirectoryNameSchema,
        Type.Any({
          description: 'The fully qualified name of the directory (for example, corp.example.com).',
        }),
      ]),
    ),
    OrganizationalUnitDistinguishedName: Type.Optional(
      Type.Intersect([
        OrganizationalUnitDistinguishedNameSchema,
        Type.Any({
          description: 'The distinguished name of the organizational unit for computer accounts.',
        }),
      ]),
    ),
  },
  {
    description:
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
  },
)

export type DomainJoinInfo = Static<typeof DomainJoinInfoSchema>

export const StreamViewSchema = Type.Union([Type.Literal('APP'), Type.Literal('DESKTOP')])

export type StreamView = Static<typeof StreamViewSchema>

export const UsbDeviceFilterStringSchema = Type.String({
  pattern:
    '^((\\w*)\\s*(\\w*)\\s*\\,\\s*(\\w*)\\s*\\,\\s*\\*?(\\w*)\\s*\\,\\s*\\*?(\\w*)\\s*\\,\\s*\\*?\\d*\\s*\\,\\s*\\*?\\d*\\s*\\,\\s*[0-1]\\s*\\,\\s*[0-1]\\s*)$',
  minLength: 0,
  maxLength: 100,
})

export type UsbDeviceFilterString = Static<typeof UsbDeviceFilterStringSchema>

export const UsbDeviceFilterStringsSchema = Type.Array(UsbDeviceFilterStringSchema)

export type UsbDeviceFilterStrings = Static<typeof UsbDeviceFilterStringsSchema>

export const FleetSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the fleet.' }),
    ]),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet.' })]),
    DisplayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The fleet name to display.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description to display.' })]),
    ),
    ImageName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the image used to create the fleet.' }),
      ]),
    ),
    ImageArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN for the public, private, or shared image.' }),
      ]),
    ),
    InstanceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
      }),
    ]),
    FleetType: Type.Optional(
      Type.Intersect([
        FleetTypeSchema,
        Type.Any({
          description:
            '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
        }),
      ]),
    ),
    ComputeCapacityStatus: Type.Intersect([
      ComputeCapacityStatusSchema,
      Type.Any({ description: 'The capacity status for the fleet.' }),
    ]),
    MaxUserDurationInSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance. </p> <p>Specify a value between 600 and 360000.</p>',
        }),
      ]),
    ),
    DisconnectTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The amount of time that a streaming session remains active after users disconnect. If they try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance.</p> <p>Specify a value between 60 and 360000.</p>',
        }),
      ]),
    ),
    State: Type.Intersect([
      FleetStateSchema,
      Type.Any({ description: 'The current state for the fleet.' }),
    ]),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({ description: 'The VPC configuration for the fleet.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the fleet was created.' }),
      ]),
    ),
    FleetErrors: Type.Optional(
      Type.Intersect([FleetErrorsSchema, Type.Any({ description: 'The fleet errors.' })]),
    ),
    EnableDefaultInternetAccess: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Indicates whether default internet access is enabled for the fleet.',
        }),
      ]),
    ),
    DomainJoinInfo: Type.Optional(
      Type.Intersect([
        DomainJoinInfoSchema,
        Type.Any({
          description:
            'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
        }),
      ]),
    ),
    IdleDisconnectTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
        }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that is applied to the fleet. To assume a role, the fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
        }),
      ]),
    ),
    StreamView: Type.Optional(
      Type.Intersect([
        StreamViewSchema,
        Type.Any({
          description:
            '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
        }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([PlatformTypeSchema, Type.Any({ description: 'The platform of the fleet.' })]),
    ),
    MaxConcurrentSessions: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of concurrent sessions for the fleet.' }),
      ]),
    ),
    UsbDeviceFilterStrings: Type.Optional(
      Type.Intersect([
        UsbDeviceFilterStringsSchema,
        Type.Any({ description: 'The USB device filter strings associated with the fleet.' }),
      ]),
    ),
    SessionScriptS3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
        }),
      ]),
    ),
  },
  { description: 'Describes a fleet.' },
)

export type Fleet = Static<typeof FleetSchema>

export const CreateFleetResultSchema = Type.Object({
  Fleet: Type.Optional(
    Type.Intersect([FleetSchema, Type.Any({ description: 'Information about the fleet.' })]),
  ),
})

export type CreateFleetResult = Static<typeof CreateFleetResultSchema>

export const ComputeCapacitySchema = Type.Object(
  {
    DesiredInstances: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The desired number of streaming instances.' }),
    ]),
  },
  { description: 'Describes the capacity for a fleet.' },
)

export type ComputeCapacity = Static<typeof ComputeCapacitySchema>

export const CreateFleetRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'A unique name for the fleet.' })]),
  ImageName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the image used to create the fleet.' }),
    ]),
  ),
  ImageArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the public, private, or shared image to use.' }),
    ]),
  ),
  InstanceType: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
    }),
  ]),
  FleetType: Type.Optional(
    Type.Intersect([
      FleetTypeSchema,
      Type.Any({
        description:
          '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
      }),
    ]),
  ),
  ComputeCapacity: Type.Optional(
    Type.Intersect([
      ComputeCapacitySchema,
      Type.Any({
        description:
          'The desired capacity for the fleet. This is not allowed for Elastic fleets. For Elastic fleets, specify MaxConcurrentSessions instead.',
      }),
    ]),
  ),
  VpcConfig: Type.Optional(
    Type.Intersect([
      VpcConfigSchema,
      Type.Any({
        description:
          'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones.',
      }),
    ]),
  ),
  MaxUserDurationInSeconds: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
      }),
    ]),
  ),
  DisconnectTimeoutInSeconds: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description to display.' })]),
  ),
  DisplayName: Type.Optional(
    Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The fleet name to display.' })]),
  ),
  EnableDefaultInternetAccess: Type.Optional(
    Type.Intersect([
      BooleanObjectSchema,
      Type.Any({ description: 'Enables or disables default internet access for the fleet.' }),
    ]),
  ),
  DomainJoinInfo: Type.Optional(
    Type.Intersect([
      DomainJoinInfoSchema,
      Type.Any({
        description:
          'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. This is not allowed for Elastic fleets. ',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          '<p>The tags to associate with the fleet. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      }),
    ]),
  ),
  IdleDisconnectTimeoutInSeconds: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If they try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
      }),
    ]),
  ),
  IamRoleArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      }),
    ]),
  ),
  StreamView: Type.Optional(
    Type.Intersect([
      StreamViewSchema,
      Type.Any({
        description:
          '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
      }),
    ]),
  ),
  Platform: Type.Optional(
    Type.Intersect([
      PlatformTypeSchema,
      Type.Any({
        description:
          'The fleet platform. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
      }),
    ]),
  ),
  MaxConcurrentSessions: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The maximum concurrent sessions of the Elastic fleet. This is required for Elastic fleets, and not allowed for other fleet types.',
      }),
    ]),
  ),
  UsbDeviceFilterStrings: Type.Optional(
    Type.Intersect([
      UsbDeviceFilterStringsSchema,
      Type.Any({
        description:
          'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
      }),
    ]),
  ),
  SessionScriptS3Location: Type.Optional(
    Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
      }),
    ]),
  ),
})

export type CreateFleetRequest = Static<typeof CreateFleetRequestSchema>

export const RequestLimitExceededExceptionSchema = Type.Any()

export type RequestLimitExceededException = Static<typeof RequestLimitExceededExceptionSchema>

export const ImageBuilderStateSchema = Type.Union([
  Type.Literal('PENDING'),
  Type.Literal('UPDATING_AGENT'),
  Type.Literal('RUNNING'),
  Type.Literal('STOPPING'),
  Type.Literal('STOPPED'),
  Type.Literal('REBOOTING'),
  Type.Literal('SNAPSHOTTING'),
  Type.Literal('DELETING'),
  Type.Literal('FAILED'),
  Type.Literal('UPDATING'),
  Type.Literal('PENDING_QUALIFICATION'),
])

export type ImageBuilderState = Static<typeof ImageBuilderStateSchema>

export const ImageBuilderStateChangeReasonCodeSchema = Type.Union([
  Type.Literal('INTERNAL_ERROR'),
  Type.Literal('IMAGE_UNAVAILABLE'),
])

export type ImageBuilderStateChangeReasonCode = Static<
  typeof ImageBuilderStateChangeReasonCodeSchema
>

export const ImageBuilderStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        ImageBuilderStateChangeReasonCodeSchema,
        Type.Any({ description: 'The state change reason code.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The state change reason message.' })]),
    ),
  },
  { description: 'Describes the reason why the last image builder state change occurred.' },
)

export type ImageBuilderStateChangeReason = Static<typeof ImageBuilderStateChangeReasonSchema>

export const NetworkAccessConfigurationSchema = Type.Object(
  {
    EniPrivateIpAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The private IP address of the elastic network interface that is attached to instances in your VPC.',
        }),
      ]),
    ),
    EniId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The resource identifier of the elastic network interface that is attached to instances in your VPC. All network interfaces have the eni-xxxxxxxx resource identifier.',
        }),
      ]),
    ),
  },
  { description: 'Describes the network details of the fleet or image builder instance.' },
)

export type NetworkAccessConfiguration = Static<typeof NetworkAccessConfigurationSchema>

export const ResourceErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([FleetErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
    ErrorTimestamp: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'The time the error occurred.' })]),
    ),
  },
  { description: 'Describes a resource error.' },
)

export type ResourceError = Static<typeof ResourceErrorSchema>

export const ResourceErrorsSchema = Type.Array(ResourceErrorSchema)

export type ResourceErrors = Static<typeof ResourceErrorsSchema>

export const AppstreamAgentVersionSchema = Type.String({ minLength: 1, maxLength: 100 })

export type AppstreamAgentVersion = Static<typeof AppstreamAgentVersionSchema>

export const AccessEndpointTypeSchema = Type.Literal('STREAMING')

export type AccessEndpointType = Static<typeof AccessEndpointTypeSchema>

export const AccessEndpointSchema = Type.Object(
  {
    EndpointType: Type.Intersect([
      AccessEndpointTypeSchema,
      Type.Any({ description: 'The type of interface endpoint.' }),
    ]),
    VpceId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier (ID) of the VPC in which the interface endpoint is used.',
        }),
      ]),
    ),
  },
  {
    description:
      'Describes an interface VPC endpoint (interface endpoint) that lets you create a private connection between the virtual private cloud (VPC) that you specify and AppStream 2.0. When you specify an interface endpoint for a stack, users of the stack can connect to AppStream 2.0 only through that endpoint. When you specify an interface endpoint for an image builder, administrators can connect to the image builder only through that endpoint.',
  },
)

export type AccessEndpoint = Static<typeof AccessEndpointSchema>

export const AccessEndpointListSchema = Type.Array(AccessEndpointSchema, {
  minItems: 1,
  maxItems: 4,
})

export type AccessEndpointList = Static<typeof AccessEndpointListSchema>

export const ImageBuilderSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the image builder.' }),
    ]),
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN for the image builder.' })]),
    ),
    ImageArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the image from which this builder was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description to display.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The image builder name to display.' }),
      ]),
    ),
    VpcConfig: Type.Optional(
      Type.Intersect([
        VpcConfigSchema,
        Type.Any({ description: 'The VPC configuration of the image builder.' }),
      ]),
    ),
    InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The instance type for the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
        }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([
        PlatformTypeSchema,
        Type.Any({ description: 'The operating system platform of the image builder.' }),
      ]),
    ),
    IamRoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that is applied to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ImageBuilderStateSchema,
        Type.Any({ description: 'The state of the image builder.' }),
      ]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        ImageBuilderStateChangeReasonSchema,
        Type.Any({ description: 'The reason why the last state change occurred.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time stamp when the image builder was created.' }),
      ]),
    ),
    EnableDefaultInternetAccess: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description: 'Enables or disables default internet access for the image builder.',
        }),
      ]),
    ),
    DomainJoinInfo: Type.Optional(
      Type.Intersect([
        DomainJoinInfoSchema,
        Type.Any({
          description:
            'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
        }),
      ]),
    ),
    NetworkAccessConfiguration: Type.Optional(NetworkAccessConfigurationSchema),
    ImageBuilderErrors: Type.Optional(
      Type.Intersect([
        ResourceErrorsSchema,
        Type.Any({ description: 'The image builder errors.' }),
      ]),
    ),
    AppstreamAgentVersion: Type.Optional(
      Type.Intersect([
        AppstreamAgentVersionSchema,
        Type.Any({
          description:
            'The version of the AppStream 2.0 agent that is currently being used by the image builder. ',
        }),
      ]),
    ),
    AccessEndpoints: Type.Optional(
      Type.Intersect([
        AccessEndpointListSchema,
        Type.Any({
          description:
            'The list of virtual private cloud (VPC) interface endpoint objects. Administrators can connect to the image builder only through the specified endpoints.',
        }),
      ]),
    ),
  },
  { description: 'Describes a virtual machine that is used to create an image. ' },
)

export type ImageBuilder = Static<typeof ImageBuilderSchema>

export const CreateImageBuilderResultSchema = Type.Object({
  ImageBuilder: Type.Optional(
    Type.Intersect([
      ImageBuilderSchema,
      Type.Any({ description: 'Information about the image builder.' }),
    ]),
  ),
})

export type CreateImageBuilderResult = Static<typeof CreateImageBuilderResultSchema>

export const CreateImageBuilderRequestSchema = Type.Object({
  Name: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'A unique name for the image builder.' }),
  ]),
  ImageName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the image used to create the image builder.' }),
    ]),
  ),
  ImageArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the public, private, or shared image to use.' }),
    ]),
  ),
  InstanceType: Type.Intersect([
    StringSchema,
    Type.Any({
      description:
        '<p>The instance type to use when launching the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
    }),
  ]),
  Description: Type.Optional(
    Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description to display.' })]),
  ),
  DisplayName: Type.Optional(
    Type.Intersect([
      DisplayNameSchema,
      Type.Any({ description: 'The image builder name to display.' }),
    ]),
  ),
  VpcConfig: Type.Optional(
    Type.Intersect([
      VpcConfigSchema,
      Type.Any({
        description:
          'The VPC configuration for the image builder. You can specify only one subnet.',
      }),
    ]),
  ),
  IamRoleArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      }),
    ]),
  ),
  EnableDefaultInternetAccess: Type.Optional(
    Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description: 'Enables or disables default internet access for the image builder.',
      }),
    ]),
  ),
  DomainJoinInfo: Type.Optional(
    Type.Intersect([
      DomainJoinInfoSchema,
      Type.Any({
        description:
          'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
      }),
    ]),
  ),
  AppstreamAgentVersion: Type.Optional(
    Type.Intersect([
      AppstreamAgentVersionSchema,
      Type.Any({
        description:
          'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          '<p>The tags to associate with the image builder. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      }),
    ]),
  ),
  AccessEndpoints: Type.Optional(
    Type.Intersect([
      AccessEndpointListSchema,
      Type.Any({
        description:
          'The list of interface VPC endpoint (interface endpoint) objects. Administrators can connect to the image builder only through the specified endpoints.',
      }),
    ]),
  ),
})

export type CreateImageBuilderRequest = Static<typeof CreateImageBuilderRequestSchema>

export const CreateImageBuilderStreamingURLResultSchema = Type.Object({
  StreamingURL: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The URL to start the AppStream 2.0 streaming session.' }),
    ]),
  ),
  Expires: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
      }),
    ]),
  ),
})

export type CreateImageBuilderStreamingURLResult = Static<
  typeof CreateImageBuilderStreamingURLResultSchema
>

export const LongSchema = Type.Integer()

export type Long = Static<typeof LongSchema>

export const CreateImageBuilderStreamingURLRequestSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the image builder.' })]),
  Validity: Type.Optional(
    Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 3600 seconds.',
      }),
    ]),
  ),
})

export type CreateImageBuilderStreamingURLRequest = Static<
  typeof CreateImageBuilderStreamingURLRequestSchema
>

export const StorageConnectorTypeSchema = Type.Union(
  [Type.Literal('HOMEFOLDERS'), Type.Literal('GOOGLE_DRIVE'), Type.Literal('ONE_DRIVE')],
  { description: 'The type of storage connector.' },
)

export type StorageConnectorType = Static<typeof StorageConnectorTypeSchema>

export const ResourceIdentifierSchema = Type.String({
  minLength: 1,
  maxLength: 2048,
  description: 'The ARN of the resource.',
})

export type ResourceIdentifier = Static<typeof ResourceIdentifierSchema>

export const DomainSchema = Type.String({
  minLength: 1,
  maxLength: 64,
  description: 'GSuite domain for GDrive integration.',
})

export type Domain = Static<typeof DomainSchema>

export const DomainListSchema = Type.Array(DomainSchema, { maxItems: 50 })

export type DomainList = Static<typeof DomainListSchema>

export const StorageConnectorSchema = Type.Object(
  {
    ConnectorType: Type.Intersect([
      StorageConnectorTypeSchema,
      Type.Any({ description: 'The type of storage connector.' }),
    ]),
    ResourceIdentifier: Type.Optional(
      Type.Intersect([
        ResourceIdentifierSchema,
        Type.Any({ description: 'The ARN of the storage connector.' }),
      ]),
    ),
    Domains: Type.Optional(
      Type.Intersect([
        DomainListSchema,
        Type.Any({ description: 'The names of the domains for the account.' }),
      ]),
    ),
  },
  { description: 'Describes a connector that enables persistent storage for users.' },
)

export type StorageConnector = Static<typeof StorageConnectorSchema>

export const StorageConnectorListSchema = Type.Array(StorageConnectorSchema, {
  description: 'The storage connectors.',
})

export type StorageConnectorList = Static<typeof StorageConnectorListSchema>

export const RedirectURLSchema = Type.String({ maxLength: 1000 })

export type RedirectURL = Static<typeof RedirectURLSchema>

export const FeedbackURLSchema = Type.String({ maxLength: 1000 })

export type FeedbackURL = Static<typeof FeedbackURLSchema>

export const StackErrorCodeSchema = Type.Union([
  Type.Literal('STORAGE_CONNECTOR_ERROR'),
  Type.Literal('INTERNAL_SERVICE_ERROR'),
])

export type StackErrorCode = Static<typeof StackErrorCodeSchema>

export const StackErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([StackErrorCodeSchema, Type.Any({ description: 'The error code.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The error message.' })]),
    ),
  },
  { description: 'Describes a stack error.' },
)

export type StackError = Static<typeof StackErrorSchema>

export const StackErrorsSchema = Type.Array(StackErrorSchema, { description: 'The stack errors.' })

export type StackErrors = Static<typeof StackErrorsSchema>

export const ActionSchema = Type.Union([
  Type.Literal('CLIPBOARD_COPY_FROM_LOCAL_DEVICE'),
  Type.Literal('CLIPBOARD_COPY_TO_LOCAL_DEVICE'),
  Type.Literal('FILE_UPLOAD'),
  Type.Literal('FILE_DOWNLOAD'),
  Type.Literal('PRINTING_TO_LOCAL_DEVICE'),
  Type.Literal('DOMAIN_PASSWORD_SIGNIN'),
  Type.Literal('DOMAIN_SMART_CARD_SIGNIN'),
])

export type Action = Static<typeof ActionSchema>

export const PermissionSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])

export type Permission = Static<typeof PermissionSchema>

export const UserSettingSchema = Type.Object(
  {
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({ description: 'The action that is enabled or disabled.' }),
    ]),
    Permission: Type.Intersect([
      PermissionSchema,
      Type.Any({ description: 'Indicates whether the action is enabled or disabled.' }),
    ]),
  },
  {
    description:
      'Describes an action and whether the action is enabled or disabled for users during their streaming sessions.',
  },
)

export type UserSetting = Static<typeof UserSettingSchema>

export const UserSettingListSchema = Type.Array(UserSettingSchema, { minItems: 1 })

export type UserSettingList = Static<typeof UserSettingListSchema>

export const SettingsGroupSchema = Type.String({ maxLength: 100 })

export type SettingsGroup = Static<typeof SettingsGroupSchema>

export const ApplicationSettingsResponseSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether persistent application settings are enabled for users during their streaming sessions.',
        }),
      ]),
    ),
    SettingsGroup: Type.Optional(
      Type.Intersect([
        SettingsGroupSchema,
        Type.Any({
          description:
            'The path prefix for the S3 bucket where users’ persistent application settings are stored.',
        }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The S3 bucket where users’ persistent application settings are stored. When persistent application settings are enabled for the first time for an account in an AWS Region, an S3 bucket is created. The bucket is unique to the AWS account and the Region. ',
        }),
      ]),
    ),
  },
  { description: 'Describes the persistent application settings for users of a stack.' },
)

export type ApplicationSettingsResponse = Static<typeof ApplicationSettingsResponseSchema>

export const EmbedHostDomainSchema = Type.String({
  pattern: '(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]',
  maxLength: 128,
  description:
    'Specifies a valid domain that can embed AppStream. Valid examples include: ["testorigin.tt--com", "testingorigin.com.us", "test.com.us"] Invalid examples include: ["test,com", ".com", "h*llo.com". ""]',
})

export type EmbedHostDomain = Static<typeof EmbedHostDomainSchema>

export const EmbedHostDomainsSchema = Type.Array(EmbedHostDomainSchema, {
  minItems: 1,
  maxItems: 20,
})

export type EmbedHostDomains = Static<typeof EmbedHostDomainsSchema>

export const PreferredProtocolSchema = Type.Union([Type.Literal('TCP'), Type.Literal('UDP')])

export type PreferredProtocol = Static<typeof PreferredProtocolSchema>

export const StreamingExperienceSettingsSchema = Type.Object(
  {
    PreferredProtocol: Type.Optional(
      Type.Intersect([
        PreferredProtocolSchema,
        Type.Any({
          description:
            'The preferred protocol that you want to use while streaming your application.',
        }),
      ]),
    ),
  },
  {
    description:
      'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
  },
)

export type StreamingExperienceSettings = Static<typeof StreamingExperienceSettingsSchema>

export const StackSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the stack.' })]),
    ),
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the stack.' })]),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description to display.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stack name to display.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the stack was created.' }),
      ]),
    ),
    StorageConnectors: Type.Optional(
      Type.Intersect([
        StorageConnectorListSchema,
        Type.Any({ description: 'The storage connectors to enable.' }),
      ]),
    ),
    RedirectURL: Type.Optional(
      Type.Intersect([
        RedirectURLSchema,
        Type.Any({
          description: 'The URL that users are redirected to after their streaming session ends.',
        }),
      ]),
    ),
    FeedbackURL: Type.Optional(
      Type.Intersect([
        FeedbackURLSchema,
        Type.Any({
          description:
            'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
        }),
      ]),
    ),
    StackErrors: Type.Optional(
      Type.Intersect([StackErrorsSchema, Type.Any({ description: 'The errors for the stack.' })]),
    ),
    UserSettings: Type.Optional(
      Type.Intersect([
        UserSettingListSchema,
        Type.Any({
          description:
            'The actions that are enabled or disabled for users during their streaming sessions. By default these actions are enabled.',
        }),
      ]),
    ),
    ApplicationSettings: Type.Optional(
      Type.Intersect([
        ApplicationSettingsResponseSchema,
        Type.Any({ description: 'The persistent application settings for users of the stack.' }),
      ]),
    ),
    AccessEndpoints: Type.Optional(
      Type.Intersect([
        AccessEndpointListSchema,
        Type.Any({
          description:
            'The list of virtual private cloud (VPC) interface endpoint objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints. ',
        }),
      ]),
    ),
    EmbedHostDomains: Type.Optional(
      Type.Intersect([
        EmbedHostDomainsSchema,
        Type.Any({
          description:
            'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions.',
        }),
      ]),
    ),
    StreamingExperienceSettings: Type.Optional(
      Type.Intersect([
        StreamingExperienceSettingsSchema,
        Type.Any({
          description:
            'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
        }),
      ]),
    ),
  },
  { description: 'Describes a stack.' },
)

export type Stack = Static<typeof StackSchema>

export const CreateStackResultSchema = Type.Object({
  Stack: Type.Optional(
    Type.Intersect([StackSchema, Type.Any({ description: 'Information about the stack.' })]),
  ),
})

export type CreateStackResult = Static<typeof CreateStackResultSchema>

export const ApplicationSettingsSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Enables or disables persistent application settings for users during their streaming sessions. ',
      }),
    ]),
    SettingsGroup: Type.Optional(
      Type.Intersect([
        SettingsGroupSchema,
        Type.Any({
          description:
            'The path prefix for the S3 bucket where users’ persistent application settings are stored. You can allow the same persistent application settings to be used across multiple stacks by specifying the same settings group for each stack. ',
        }),
      ]),
    ),
  },
  { description: 'The persistent application settings for users of a stack.' },
)

export type ApplicationSettings = Static<typeof ApplicationSettingsSchema>

export const CreateStackRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the stack.' })]),
  Description: Type.Optional(
    Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description to display.' })]),
  ),
  DisplayName: Type.Optional(
    Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The stack name to display.' })]),
  ),
  StorageConnectors: Type.Optional(
    Type.Intersect([
      StorageConnectorListSchema,
      Type.Any({ description: 'The storage connectors to enable.' }),
    ]),
  ),
  RedirectURL: Type.Optional(
    Type.Intersect([
      RedirectURLSchema,
      Type.Any({
        description: 'The URL that users are redirected to after their streaming session ends.',
      }),
    ]),
  ),
  FeedbackURL: Type.Optional(
    Type.Intersect([
      FeedbackURLSchema,
      Type.Any({
        description:
          'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
      }),
    ]),
  ),
  UserSettings: Type.Optional(
    Type.Intersect([
      UserSettingListSchema,
      Type.Any({
        description:
          'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled. ',
      }),
    ]),
  ),
  ApplicationSettings: Type.Optional(
    Type.Intersect([
      ApplicationSettingsSchema,
      Type.Any({
        description:
          'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
      }),
    ]),
  ),
  Tags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          '<p>The tags to associate with the stack. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      }),
    ]),
  ),
  AccessEndpoints: Type.Optional(
    Type.Intersect([
      AccessEndpointListSchema,
      Type.Any({
        description:
          'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
      }),
    ]),
  ),
  EmbedHostDomains: Type.Optional(
    Type.Intersect([
      EmbedHostDomainsSchema,
      Type.Any({
        description:
          'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
      }),
    ]),
  ),
  StreamingExperienceSettings: Type.Optional(
    Type.Intersect([
      StreamingExperienceSettingsSchema,
      Type.Any({
        description:
          'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
      }),
    ]),
  ),
})

export type CreateStackRequest = Static<typeof CreateStackRequestSchema>

export const CreateStreamingURLResultSchema = Type.Object({
  StreamingURL: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The URL to start the AppStream 2.0 streaming session.' }),
    ]),
  ),
  Expires: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
      }),
    ]),
  ),
})

export type CreateStreamingURLResult = Static<typeof CreateStreamingURLResultSchema>

export const StreamingUrlUserIdSchema = Type.String({
  pattern: '[\\w+=,.@-]*',
  minLength: 2,
  maxLength: 32,
})

export type StreamingUrlUserId = Static<typeof StreamingUrlUserIdSchema>

export const CreateStreamingURLRequestSchema = Type.Object({
  StackName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the stack.' })]),
  FleetName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet.' })]),
  UserId: Type.Intersect([
    StreamingUrlUserIdSchema,
    Type.Any({ description: 'The identifier of the user.' }),
  ]),
  ApplicationId: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of the application to launch after the session starts. This is the name that you specified as <b>Name</b> in the Image Assistant. If your fleet is enabled for the <b>Desktop</b> stream view, you can also choose to launch directly to the operating system desktop. To do so, specify <b>Desktop</b>.',
      }),
    ]),
  ),
  Validity: Type.Optional(
    Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 60 seconds.',
      }),
    ]),
  ),
  SessionContext: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The session context. For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/managing-stacks-fleets.html#managing-stacks-fleets-parameters">Session Context</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.',
      }),
    ]),
  ),
})

export type CreateStreamingURLRequest = Static<typeof CreateStreamingURLRequestSchema>

export const ImageStateSchema = Type.Union([
  Type.Literal('PENDING'),
  Type.Literal('AVAILABLE'),
  Type.Literal('FAILED'),
  Type.Literal('COPYING'),
  Type.Literal('DELETING'),
  Type.Literal('CREATING'),
  Type.Literal('IMPORTING'),
])

export type ImageState = Static<typeof ImageStateSchema>

export const VisibilityTypeSchema = Type.Union([
  Type.Literal('PUBLIC'),
  Type.Literal('PRIVATE'),
  Type.Literal('SHARED'),
])

export type VisibilityType = Static<typeof VisibilityTypeSchema>

export const ImageStateChangeReasonCodeSchema = Type.Union([
  Type.Literal('INTERNAL_ERROR'),
  Type.Literal('IMAGE_BUILDER_NOT_AVAILABLE'),
  Type.Literal('IMAGE_COPY_FAILURE'),
])

export type ImageStateChangeReasonCode = Static<typeof ImageStateChangeReasonCodeSchema>

export const ImageStateChangeReasonSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.Intersect([
        ImageStateChangeReasonCodeSchema,
        Type.Any({ description: 'The state change reason code.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The state change reason message.' })]),
    ),
  },
  { description: 'Describes the reason why the last image state change occurred.' },
)

export type ImageStateChangeReason = Static<typeof ImageStateChangeReasonSchema>

export const ApplicationsSchema = Type.Array(ApplicationSchema)

export type Applications = Static<typeof ApplicationsSchema>

export const ImagePermissionsSchema = Type.Object(
  {
    allowFleet: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({ description: 'Indicates whether the image can be used for a fleet.' }),
      ]),
    ),
    allowImageBuilder: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({ description: 'Indicates whether the image can be used for an image builder.' }),
      ]),
    ),
  },
  { description: 'Describes the permissions for an image. ' },
)

export type ImagePermissions = Static<typeof ImagePermissionsSchema>

export const ImageSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the image.' })]),
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the image.' })]),
    ),
    BaseImageArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the image from which this image was created.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The image name to display.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ImageStateSchema,
        Type.Any({
          description:
            'The image starts in the <code>PENDING</code> state. If image creation succeeds, the state is <code>AVAILABLE</code>. If image creation fails, the state is <code>FAILED</code>.',
        }),
      ]),
    ),
    Visibility: Type.Optional(
      Type.Intersect([
        VisibilityTypeSchema,
        Type.Any({ description: 'Indicates whether the image is public or private.' }),
      ]),
    ),
    ImageBuilderSupported: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether an image builder can be launched from this image.',
        }),
      ]),
    ),
    ImageBuilderName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the image builder that was used to create the private image. If the image is shared, this value is null.',
        }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([
        PlatformTypeSchema,
        Type.Any({ description: 'The operating system platform of the image.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description to display.' })]),
    ),
    StateChangeReason: Type.Optional(
      Type.Intersect([
        ImageStateChangeReasonSchema,
        Type.Any({ description: 'The reason why the last state change occurred.' }),
      ]),
    ),
    Applications: Type.Optional(
      Type.Intersect([
        ApplicationsSchema,
        Type.Any({ description: 'The applications associated with the image.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the image was created.' }),
      ]),
    ),
    PublicBaseImageReleasedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The release date of the public base image. For private images, this date is the release date of the base image from which the image was created.',
        }),
      ]),
    ),
    AppstreamAgentVersion: Type.Optional(
      Type.Intersect([
        AppstreamAgentVersionSchema,
        Type.Any({
          description:
            'The version of the AppStream 2.0 agent to use for instances that are launched from this image. ',
        }),
      ]),
    ),
    ImagePermissions: Type.Optional(
      Type.Intersect([
        ImagePermissionsSchema,
        Type.Any({
          description:
            'The permissions to provide to the destination AWS account for the specified image.',
        }),
      ]),
    ),
    ImageErrors: Type.Optional(
      Type.Intersect([
        ResourceErrorsSchema,
        Type.Any({
          description: "Describes the errors that are returned when a new image can't be created.",
        }),
      ]),
    ),
  },
  { description: 'Describes an image.' },
)

export type Image = Static<typeof ImageSchema>

export const CreateUpdatedImageResultSchema = Type.Object({
  image: Type.Optional(ImageSchema),
  canUpdateImage: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Indicates whether a new image can be created.' }),
    ]),
  ),
})

export type CreateUpdatedImageResult = Static<typeof CreateUpdatedImageResultSchema>

export const CreateUpdatedImageRequestSchema = Type.Object({
  existingImageName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the image to update.' }),
  ]),
  newImageName: Type.Intersect([
    NameSchema,
    Type.Any({
      description:
        'The name of the new image. The name must be unique within the AWS account and Region.',
    }),
  ]),
  newImageDescription: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description to display for the new image.' }),
    ]),
  ),
  newImageDisplayName: Type.Optional(
    Type.Intersect([
      DisplayNameSchema,
      Type.Any({ description: 'The name to display for the new image.' }),
    ]),
  ),
  newImageTags: Type.Optional(
    Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          '<p>The tags to associate with the new image. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      }),
    ]),
  ),
  dryRun: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Indicates whether to display the status of image update availability before AppStream 2.0 initiates the process of creating a new updated image. If this value is set to <code>true</code>, AppStream 2.0 displays whether image updates are available. If this value is set to <code>false</code>, AppStream 2.0 initiates the process of creating a new updated image without displaying whether image updates are available.',
      }),
    ]),
  ),
})

export type CreateUpdatedImageRequest = Static<typeof CreateUpdatedImageRequestSchema>

export const UsageReportScheduleSchema = Type.Literal('DAILY')

export type UsageReportSchedule = Static<typeof UsageReportScheduleSchema>

export const CreateUsageReportSubscriptionResultSchema = Type.Object({
  S3BucketName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
      }),
    ]),
  ),
  Schedule: Type.Optional(
    Type.Intersect([
      UsageReportScheduleSchema,
      Type.Any({ description: 'The schedule for generating usage reports.' }),
    ]),
  ),
})

export type CreateUsageReportSubscriptionResult = Static<
  typeof CreateUsageReportSubscriptionResultSchema
>

export const CreateUsageReportSubscriptionRequestSchema = Type.Object({})

export type CreateUsageReportSubscriptionRequest = Static<
  typeof CreateUsageReportSubscriptionRequestSchema
>

export const CreateUserResultSchema = Type.Object({})

export type CreateUserResult = Static<typeof CreateUserResultSchema>

export const MessageActionSchema = Type.Union([Type.Literal('SUPPRESS'), Type.Literal('RESEND')])

export type MessageAction = Static<typeof MessageActionSchema>

export const UserAttributeValueSchema = Type.String({
  pattern: '^[A-Za-z0-9_\\-\\s]+$',
  maxLength: 2048,
})

export type UserAttributeValue = Static<typeof UserAttributeValueSchema>

export const CreateUserRequestSchema = Type.Object({
  UserName: Type.Intersect([
    UsernameSchema,
    Type.Any({
      description:
        '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays.</p> </note>',
    }),
  ]),
  MessageAction: Type.Optional(
    Type.Intersect([
      MessageActionSchema,
      Type.Any({
        description:
          '<p>The action to take for the welcome email that is sent to a user after the user is created in the user pool. If you specify SUPPRESS, no email is sent. If you specify RESEND, do not specify the first name or last name of the user. If the value is null, the email is sent. </p> <note> <p>The temporary password in the welcome email is valid for only 7 days. If users don’t set their passwords within 7 days, you must send them a new welcome email.</p> </note>',
      }),
    ]),
  ),
  FirstName: Type.Optional(
    Type.Intersect([
      UserAttributeValueSchema,
      Type.Any({ description: 'The first name, or given name, of the user.' }),
    ]),
  ),
  LastName: Type.Optional(
    Type.Intersect([
      UserAttributeValueSchema,
      Type.Any({ description: 'The last name, or surname, of the user.' }),
    ]),
  ),
  AuthenticationType: Type.Intersect([
    AuthenticationTypeSchema,
    Type.Any({ description: 'The authentication type for the user. You must specify USERPOOL. ' }),
  ]),
})

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const DeleteAppBlockResultSchema = Type.Object({})

export type DeleteAppBlockResult = Static<typeof DeleteAppBlockResultSchema>

export const DeleteAppBlockRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the app block.' })]),
})

export type DeleteAppBlockRequest = Static<typeof DeleteAppBlockRequestSchema>

export const ResourceInUseExceptionSchema = Type.Any()

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const DeleteApplicationResultSchema = Type.Object({})

export type DeleteApplicationResult = Static<typeof DeleteApplicationResultSchema>

export const DeleteApplicationRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the application.' })]),
})

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DeleteDirectoryConfigResultSchema = Type.Object({})

export type DeleteDirectoryConfigResult = Static<typeof DeleteDirectoryConfigResultSchema>

export const DeleteDirectoryConfigRequestSchema = Type.Object({
  DirectoryName: Type.Intersect([
    DirectoryNameSchema,
    Type.Any({ description: 'The name of the directory configuration.' }),
  ]),
})

export type DeleteDirectoryConfigRequest = Static<typeof DeleteDirectoryConfigRequestSchema>

export const DeleteEntitlementResultSchema = Type.Object({})

export type DeleteEntitlementResult = Static<typeof DeleteEntitlementResultSchema>

export const DeleteEntitlementRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the entitlement.' })]),
  StackName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the stack with which the entitlement is associated.' }),
  ]),
})

export type DeleteEntitlementRequest = Static<typeof DeleteEntitlementRequestSchema>

export const DeleteFleetResultSchema = Type.Object({})

export type DeleteFleetResult = Static<typeof DeleteFleetResultSchema>

export const DeleteFleetRequestSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet.' })]),
})

export type DeleteFleetRequest = Static<typeof DeleteFleetRequestSchema>

export const DeleteImageResultSchema = Type.Object({
  Image: Type.Optional(
    Type.Intersect([ImageSchema, Type.Any({ description: 'Information about the image.' })]),
  ),
})

export type DeleteImageResult = Static<typeof DeleteImageResultSchema>

export const DeleteImageRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the image.' })]),
})

export type DeleteImageRequest = Static<typeof DeleteImageRequestSchema>

export const DeleteImageBuilderResultSchema = Type.Object({
  ImageBuilder: Type.Optional(
    Type.Intersect([
      ImageBuilderSchema,
      Type.Any({ description: 'Information about the image builder.' }),
    ]),
  ),
})

export type DeleteImageBuilderResult = Static<typeof DeleteImageBuilderResultSchema>

export const DeleteImageBuilderRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the image builder.' })]),
})

export type DeleteImageBuilderRequest = Static<typeof DeleteImageBuilderRequestSchema>

export const DeleteImagePermissionsResultSchema = Type.Object({})

export type DeleteImagePermissionsResult = Static<typeof DeleteImagePermissionsResultSchema>

export const AwsAccountIdSchema = Type.String({ pattern: '^\\d+$' })

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const DeleteImagePermissionsRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the private image.' })]),
  SharedAccountId: Type.Intersect([
    AwsAccountIdSchema,
    Type.Any({
      description:
        'The 12-digit identifier of the AWS account for which to delete image permissions.',
    }),
  ]),
})

export type DeleteImagePermissionsRequest = Static<typeof DeleteImagePermissionsRequestSchema>

export const DeleteStackResultSchema = Type.Object({})

export type DeleteStackResult = Static<typeof DeleteStackResultSchema>

export const DeleteStackRequestSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the stack.' })]),
})

export type DeleteStackRequest = Static<typeof DeleteStackRequestSchema>

export const DeleteUsageReportSubscriptionResultSchema = Type.Object({})

export type DeleteUsageReportSubscriptionResult = Static<
  typeof DeleteUsageReportSubscriptionResultSchema
>

export const DeleteUsageReportSubscriptionRequestSchema = Type.Object({})

export type DeleteUsageReportSubscriptionRequest = Static<
  typeof DeleteUsageReportSubscriptionRequestSchema
>

export const DeleteUserResultSchema = Type.Object({})

export type DeleteUserResult = Static<typeof DeleteUserResultSchema>

export const DeleteUserRequestSchema = Type.Object({
  UserName: Type.Intersect([
    UsernameSchema,
    Type.Any({
      description:
        "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
    }),
  ]),
  AuthenticationType: Type.Intersect([
    AuthenticationTypeSchema,
    Type.Any({ description: 'The authentication type for the user. You must specify USERPOOL.' }),
  ]),
})

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const AppBlocksSchema = Type.Array(AppBlockSchema)

export type AppBlocks = Static<typeof AppBlocksSchema>

export const DescribeAppBlocksResultSchema = Type.Object({
  AppBlocks: Type.Optional(
    Type.Intersect([AppBlocksSchema, Type.Any({ description: 'The app blocks in the list.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
})

export type DescribeAppBlocksResult = Static<typeof DescribeAppBlocksResultSchema>

export const ArnListSchema = Type.Array(ArnSchema)

export type ArnList = Static<typeof ArnListSchema>

export const DescribeAppBlocksRequestSchema = Type.Object({
  Arns: Type.Optional(
    Type.Intersect([ArnListSchema, Type.Any({ description: 'The ARNs of the app blocks.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
})

export type DescribeAppBlocksRequest = Static<typeof DescribeAppBlocksRequestSchema>

export const ApplicationFleetAssociationListSchema = Type.Array(ApplicationFleetAssociationSchema, {
  minItems: 1,
  maxItems: 25,
})

export type ApplicationFleetAssociationList = Static<typeof ApplicationFleetAssociationListSchema>

export const DescribeApplicationFleetAssociationsResultSchema = Type.Object({
  ApplicationFleetAssociations: Type.Optional(
    Type.Intersect([
      ApplicationFleetAssociationListSchema,
      Type.Any({ description: 'The application fleet associations in the list.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
})

export type DescribeApplicationFleetAssociationsResult = Static<
  typeof DescribeApplicationFleetAssociationsResultSchema
>

export const DescribeApplicationFleetAssociationsRequestSchema = Type.Object({
  FleetName: Type.Optional(
    Type.Intersect([NameSchema, Type.Any({ description: 'The name of the fleet.' })]),
  ),
  ApplicationArn: Type.Optional(
    Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the application.' })]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
})

export type DescribeApplicationFleetAssociationsRequest = Static<
  typeof DescribeApplicationFleetAssociationsRequestSchema
>

export const DescribeApplicationsResultSchema = Type.Object({
  Applications: Type.Optional(
    Type.Intersect([
      ApplicationsSchema,
      Type.Any({ description: 'The applications in the list.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
})

export type DescribeApplicationsResult = Static<typeof DescribeApplicationsResultSchema>

export const DescribeApplicationsRequestSchema = Type.Object({
  Arns: Type.Optional(
    Type.Intersect([ArnListSchema, Type.Any({ description: 'The ARNs for the applications.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
})

export type DescribeApplicationsRequest = Static<typeof DescribeApplicationsRequestSchema>

export const DirectoryConfigListSchema = Type.Array(DirectoryConfigSchema)

export type DirectoryConfigList = Static<typeof DirectoryConfigListSchema>

export const DescribeDirectoryConfigsResultSchema = Type.Object({
  DirectoryConfigs: Type.Optional(
    Type.Intersect([
      DirectoryConfigListSchema,
      Type.Any({
        description:
          'Information about the directory configurations. Note that although the response syntax in this topic includes the account password, this password is not returned in the actual response. ',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeDirectoryConfigsResult = Static<typeof DescribeDirectoryConfigsResultSchema>

export const DirectoryNameListSchema = Type.Array(DirectoryNameSchema)

export type DirectoryNameList = Static<typeof DirectoryNameListSchema>

export const DescribeDirectoryConfigsRequestSchema = Type.Object({
  DirectoryNames: Type.Optional(
    Type.Intersect([DirectoryNameListSchema, Type.Any({ description: 'The directory names.' })]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeDirectoryConfigsRequest = Static<typeof DescribeDirectoryConfigsRequestSchema>

export const EntitlementListSchema = Type.Array(EntitlementSchema)

export type EntitlementList = Static<typeof EntitlementListSchema>

export const DescribeEntitlementsResultSchema = Type.Object({
  Entitlements: Type.Optional(
    Type.Intersect([EntitlementListSchema, Type.Any({ description: 'The entitlements.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
})

export type DescribeEntitlementsResult = Static<typeof DescribeEntitlementsResultSchema>

export const DescribeEntitlementsRequestSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([NameSchema, Type.Any({ description: 'The name of the entitlement.' })]),
  ),
  StackName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the stack with which the entitlement is associated.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
})

export type DescribeEntitlementsRequest = Static<typeof DescribeEntitlementsRequestSchema>

export const FleetListSchema = Type.Array(FleetSchema, { description: 'The fleets.' })

export type FleetList = Static<typeof FleetListSchema>

export const DescribeFleetsResultSchema = Type.Object({
  Fleets: Type.Optional(
    Type.Intersect([FleetListSchema, Type.Any({ description: 'Information about the fleets.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeFleetsResult = Static<typeof DescribeFleetsResultSchema>

export const DescribeFleetsRequestSchema = Type.Object({
  Names: Type.Optional(
    Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The names of the fleets to describe.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeFleetsRequest = Static<typeof DescribeFleetsRequestSchema>

export const ImageBuilderListSchema = Type.Array(ImageBuilderSchema)

export type ImageBuilderList = Static<typeof ImageBuilderListSchema>

export const DescribeImageBuildersResultSchema = Type.Object({
  ImageBuilders: Type.Optional(
    Type.Intersect([
      ImageBuilderListSchema,
      Type.Any({ description: 'Information about the image builders.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeImageBuildersResult = Static<typeof DescribeImageBuildersResultSchema>

export const DescribeImageBuildersRequestSchema = Type.Object({
  Names: Type.Optional(
    Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The names of the image builders to describe.' }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeImageBuildersRequest = Static<typeof DescribeImageBuildersRequestSchema>

export const SharedImagePermissionsSchema = Type.Object(
  {
    sharedAccountId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({
        description: 'The 12-digit identifier of the AWS account with which the image is shared.',
      }),
    ]),
    imagePermissions: Type.Intersect([
      ImagePermissionsSchema,
      Type.Any({ description: 'Describes the permissions for a shared image.' }),
    ]),
  },
  {
    description:
      'Describes the permissions that are available to the specified AWS account for a shared image.',
  },
)

export type SharedImagePermissions = Static<typeof SharedImagePermissionsSchema>

export const SharedImagePermissionsListSchema = Type.Array(SharedImagePermissionsSchema)

export type SharedImagePermissionsList = Static<typeof SharedImagePermissionsListSchema>

export const DescribeImagePermissionsResultSchema = Type.Object({
  Name: Type.Optional(
    Type.Intersect([NameSchema, Type.Any({ description: 'The name of the private image.' })]),
  ),
  SharedImagePermissionsList: Type.Optional(
    Type.Intersect([
      SharedImagePermissionsListSchema,
      Type.Any({ description: 'The permissions for a private image that you own. ' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeImagePermissionsResult = Static<typeof DescribeImagePermissionsResultSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 0, maximum: 500 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const AwsAccountIdListSchema = Type.Array(AwsAccountIdSchema, { minItems: 1, maxItems: 5 })

export type AwsAccountIdList = Static<typeof AwsAccountIdListSchema>

export const DescribeImagePermissionsRequestSchema = Type.Object({
  Name: Type.Intersect([
    NameSchema,
    Type.Any({
      description:
        'The name of the private image for which to describe permissions. The image must be one that you own. ',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
  SharedAwsAccountIds: Type.Optional(
    Type.Intersect([
      AwsAccountIdListSchema,
      Type.Any({
        description:
          'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeImagePermissionsRequest = Static<typeof DescribeImagePermissionsRequestSchema>

export const ImageListSchema = Type.Array(ImageSchema)

export type ImageList = Static<typeof ImageListSchema>

export const DescribeImagesResultSchema = Type.Object({
  Images: Type.Optional(
    Type.Intersect([ImageListSchema, Type.Any({ description: 'Information about the images.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeImagesResult = Static<typeof DescribeImagesResultSchema>

export const DescribeImagesMaxResultsSchema = Type.Integer({ minimum: 0, maximum: 25 })

export type DescribeImagesMaxResults = Static<typeof DescribeImagesMaxResultsSchema>

export const DescribeImagesRequestSchema = Type.Object({
  Names: Type.Optional(
    Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The names of the public or private images to describe.' }),
    ]),
  ),
  Arns: Type.Optional(
    Type.Intersect([
      ArnListSchema,
      Type.Any({ description: 'The ARNs of the public, private, and shared images to describe.' }),
    ]),
  ),
  Type: Type.Optional(
    Type.Intersect([
      VisibilityTypeSchema,
      Type.Any({ description: 'The type of image (public, private, or shared) to describe. ' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      DescribeImagesMaxResultsSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
})

export type DescribeImagesRequest = Static<typeof DescribeImagesRequestSchema>

export const UserIdSchema = Type.String({ minLength: 2, maxLength: 128 })

export type UserId = Static<typeof UserIdSchema>

export const SessionStateSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('PENDING'), Type.Literal('EXPIRED')],
  { description: 'Possible values for the state of a streaming session.' },
)

export type SessionState = Static<typeof SessionStateSchema>

export const SessionConnectionStateSchema = Type.Union([
  Type.Literal('CONNECTED'),
  Type.Literal('NOT_CONNECTED'),
])

export type SessionConnectionState = Static<typeof SessionConnectionStateSchema>

export const SessionSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the streaming session.' }),
    ]),
    UserId: Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'The identifier of the user for whom the session was created.' }),
    ]),
    StackName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the stack for the streaming session.' }),
    ]),
    FleetName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the fleet for the streaming session.' }),
    ]),
    State: Type.Intersect([
      SessionStateSchema,
      Type.Any({ description: 'The current state of the streaming session.' }),
    ]),
    ConnectionState: Type.Optional(
      Type.Intersect([
        SessionConnectionStateSchema,
        Type.Any({
          description: 'Specifies whether a user is connected to the streaming session.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when a streaming instance is dedicated for the user.' }),
      ]),
    ),
    MaxExpirationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time when the streaming session is set to expire. This time is based on the <code>MaxUserDurationinSeconds</code> value, which determines the maximum length of time that a streaming session can run. A streaming session might end earlier than the time specified in <code>SessionMaxExpirationTime</code>, when the <code>DisconnectTimeOutInSeconds</code> elapses or the user chooses to end his or her session. If the <code>DisconnectTimeOutInSeconds</code> elapses, or the user chooses to end his or her session, the streaming instance is terminated and the streaming session ends.',
        }),
      ]),
    ),
    AuthenticationType: Type.Optional(
      Type.Intersect([
        AuthenticationTypeSchema,
        Type.Any({
          description:
            'The authentication method. The user is authenticated using a streaming URL (<code>API</code>) or SAML 2.0 federation (<code>SAML</code>).',
        }),
      ]),
    ),
    NetworkAccessConfiguration: Type.Optional(
      Type.Intersect([
        NetworkAccessConfigurationSchema,
        Type.Any({ description: 'The network details for the streaming session.' }),
      ]),
    ),
  },
  { description: 'Describes a streaming session.' },
)

export type Session = Static<typeof SessionSchema>

export const SessionListSchema = Type.Array(SessionSchema, { description: 'List of sessions.' })

export type SessionList = Static<typeof SessionListSchema>

export const DescribeSessionsResultSchema = Type.Object({
  Sessions: Type.Optional(
    Type.Intersect([
      SessionListSchema,
      Type.Any({ description: 'Information about the streaming sessions.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeSessionsResult = Static<typeof DescribeSessionsResultSchema>

export const DescribeSessionsRequestSchema = Type.Object({
  StackName: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The name of the stack. This value is case-sensitive.' }),
  ]),
  FleetName: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The name of the fleet. This value is case-sensitive.' }),
  ]),
  UserId: Type.Optional(
    Type.Intersect([
      UserIdSchema,
      Type.Any({
        description:
          'The user identifier (ID). If you specify a user ID, you must also specify the authentication type.',
      }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
  Limit: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The size of each page of results. The default value is 20 and the maximum value is 50.',
      }),
    ]),
  ),
  AuthenticationType: Type.Optional(
    Type.Intersect([
      AuthenticationTypeSchema,
      Type.Any({
        description:
          'The authentication method. Specify <code>API</code> for a user authenticated using a streaming URL or <code>SAML</code> for a SAML federated user. The default is to authenticate users using a streaming URL.',
      }),
    ]),
  ),
})

export type DescribeSessionsRequest = Static<typeof DescribeSessionsRequestSchema>

export const StackListSchema = Type.Array(StackSchema, { description: 'The stacks.' })

export type StackList = Static<typeof StackListSchema>

export const DescribeStacksResultSchema = Type.Object({
  Stacks: Type.Optional(
    Type.Intersect([StackListSchema, Type.Any({ description: 'Information about the stacks.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeStacksResult = Static<typeof DescribeStacksResultSchema>

export const DescribeStacksRequestSchema = Type.Object({
  Names: Type.Optional(
    Type.Intersect([
      StringListSchema,
      Type.Any({ description: 'The names of the stacks to describe.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeStacksRequest = Static<typeof DescribeStacksRequestSchema>

export const UsageReportExecutionErrorCodeSchema = Type.Union([
  Type.Literal('RESOURCE_NOT_FOUND'),
  Type.Literal('ACCESS_DENIED'),
  Type.Literal('INTERNAL_SERVICE_ERROR'),
])

export type UsageReportExecutionErrorCode = Static<typeof UsageReportExecutionErrorCodeSchema>

export const LastReportGenerationExecutionErrorSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        UsageReportExecutionErrorCodeSchema,
        Type.Any({
          description:
            "The error code for the error that is returned when a usage report can't be generated.",
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The error message for the error that is returned when a usage report can't be generated.",
        }),
      ]),
    ),
  },
  { description: "Describes the error that is returned when a usage report can't be generated." },
)

export type LastReportGenerationExecutionError = Static<
  typeof LastReportGenerationExecutionErrorSchema
>

export const LastReportGenerationExecutionErrorsSchema = Type.Array(
  LastReportGenerationExecutionErrorSchema,
)

export type LastReportGenerationExecutionErrors = Static<
  typeof LastReportGenerationExecutionErrorsSchema
>

export const UsageReportSubscriptionSchema = Type.Object(
  {
    S3BucketName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        UsageReportScheduleSchema,
        Type.Any({ description: 'The schedule for generating usage reports.' }),
      ]),
    ),
    LastGeneratedReportDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time when the last usage report was generated.' }),
      ]),
    ),
    SubscriptionErrors: Type.Optional(
      Type.Intersect([
        LastReportGenerationExecutionErrorsSchema,
        Type.Any({
          description: "The errors that were returned if usage reports couldn't be generated.",
        }),
      ]),
    ),
  },
  { description: 'Describes information about the usage report subscription.' },
)

export type UsageReportSubscription = Static<typeof UsageReportSubscriptionSchema>

export const UsageReportSubscriptionListSchema = Type.Array(UsageReportSubscriptionSchema)

export type UsageReportSubscriptionList = Static<typeof UsageReportSubscriptionListSchema>

export const DescribeUsageReportSubscriptionsResultSchema = Type.Object({
  UsageReportSubscriptions: Type.Optional(
    Type.Intersect([
      UsageReportSubscriptionListSchema,
      Type.Any({ description: 'Information about the usage report subscription.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeUsageReportSubscriptionsResult = Static<
  typeof DescribeUsageReportSubscriptionsResultSchema
>

export const DescribeUsageReportSubscriptionsRequestSchema = Type.Object({
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeUsageReportSubscriptionsRequest = Static<
  typeof DescribeUsageReportSubscriptionsRequestSchema
>

export const DescribeUserStackAssociationsResultSchema = Type.Object({
  UserStackAssociations: Type.Optional(
    Type.Intersect([
      UserStackAssociationListSchema,
      Type.Any({ description: 'The UserStackAssociation objects.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeUserStackAssociationsResult = Static<
  typeof DescribeUserStackAssociationsResultSchema
>

export const DescribeUserStackAssociationsRequestSchema = Type.Object({
  StackName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the stack that is associated with the user.' }),
    ]),
  ),
  UserName: Type.Optional(
    Type.Intersect([
      UsernameSchema,
      Type.Any({
        description:
          "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
      }),
    ]),
  ),
  AuthenticationType: Type.Optional(
    Type.Intersect([
      AuthenticationTypeSchema,
      Type.Any({
        description:
          'The authentication type for the user who is associated with the stack. You must specify USERPOOL.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeUserStackAssociationsRequest = Static<
  typeof DescribeUserStackAssociationsRequestSchema
>

export const UserSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the user.' })]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({
          description:
            "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Specifies whether the user in the user pool is enabled.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The status of the user in the user pool. The status can be one of the following:</p> <ul> <li> <p>UNCONFIRMED – The user is created but not confirmed.</p> </li> <li> <p>CONFIRMED – The user is confirmed.</p> </li> <li> <p>ARCHIVED – The user is no longer active.</p> </li> <li> <p>COMPROMISED – The user is disabled because of a potential security threat.</p> </li> <li> <p>UNKNOWN – The user status is not known.</p> </li> </ul>',
        }),
      ]),
    ),
    FirstName: Type.Optional(
      Type.Intersect([
        UserAttributeValueSchema,
        Type.Any({ description: 'The first name, or given name, of the user.' }),
      ]),
    ),
    LastName: Type.Optional(
      Type.Intersect([
        UserAttributeValueSchema,
        Type.Any({ description: 'The last name, or surname, of the user.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time the user was created in the user pool.' }),
      ]),
    ),
    AuthenticationType: Type.Intersect([
      AuthenticationTypeSchema,
      Type.Any({ description: 'The authentication type for the user.' }),
    ]),
  },
  { description: 'Describes a user in the user pool.' },
)

export type User = Static<typeof UserSchema>

export const UserListSchema = Type.Array(UserSchema)

export type UserList = Static<typeof UserListSchema>

export const DescribeUsersResultSchema = Type.Object({
  Users: Type.Optional(
    Type.Intersect([
      UserListSchema,
      Type.Any({ description: 'Information about users in the user pool.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type DescribeUsersResult = Static<typeof DescribeUsersResultSchema>

export const DescribeUsersRequestSchema = Type.Object({
  AuthenticationType: Type.Intersect([
    AuthenticationTypeSchema,
    Type.Any({
      description:
        'The authentication type for the users in the user pool to describe. You must specify USERPOOL.',
    }),
  ]),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type DescribeUsersRequest = Static<typeof DescribeUsersRequestSchema>

export const DisableUserResultSchema = Type.Object({})

export type DisableUserResult = Static<typeof DisableUserResultSchema>

export const DisableUserRequestSchema = Type.Object({
  UserName: Type.Intersect([
    UsernameSchema,
    Type.Any({
      description:
        "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
    }),
  ]),
  AuthenticationType: Type.Intersect([
    AuthenticationTypeSchema,
    Type.Any({ description: 'The authentication type for the user. You must specify USERPOOL.' }),
  ]),
})

export type DisableUserRequest = Static<typeof DisableUserRequestSchema>

export const DisassociateApplicationFleetResultSchema = Type.Object({})

export type DisassociateApplicationFleetResult = Static<
  typeof DisassociateApplicationFleetResultSchema
>

export const DisassociateApplicationFleetRequestSchema = Type.Object({
  FleetName: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the fleet.' })]),
  ApplicationArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The ARN of the application.' }),
  ]),
})

export type DisassociateApplicationFleetRequest = Static<
  typeof DisassociateApplicationFleetRequestSchema
>

export const DisassociateApplicationFromEntitlementResultSchema = Type.Object({})

export type DisassociateApplicationFromEntitlementResult = Static<
  typeof DisassociateApplicationFromEntitlementResultSchema
>

export const DisassociateApplicationFromEntitlementRequestSchema = Type.Object({
  StackName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the stack with which the entitlement is associated.' }),
  ]),
  EntitlementName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the entitlement.' }),
  ]),
  ApplicationIdentifier: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The identifier of the application to remove from the entitlement.' }),
  ]),
})

export type DisassociateApplicationFromEntitlementRequest = Static<
  typeof DisassociateApplicationFromEntitlementRequestSchema
>

export const DisassociateFleetResultSchema = Type.Object({})

export type DisassociateFleetResult = Static<typeof DisassociateFleetResultSchema>

export const DisassociateFleetRequestSchema = Type.Object({
  FleetName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet.' })]),
  StackName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the stack.' })]),
})

export type DisassociateFleetRequest = Static<typeof DisassociateFleetRequestSchema>

export const EnableUserResultSchema = Type.Object({})

export type EnableUserResult = Static<typeof EnableUserResultSchema>

export const EnableUserRequestSchema = Type.Object({
  UserName: Type.Intersect([
    UsernameSchema,
    Type.Any({
      description:
        '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays. </p> </note>',
    }),
  ]),
  AuthenticationType: Type.Intersect([
    AuthenticationTypeSchema,
    Type.Any({ description: 'The authentication type for the user. You must specify USERPOOL.' }),
  ]),
})

export type EnableUserRequest = Static<typeof EnableUserRequestSchema>

export const ExpireSessionResultSchema = Type.Object({})

export type ExpireSessionResult = Static<typeof ExpireSessionResultSchema>

export const ExpireSessionRequestSchema = Type.Object({
  SessionId: Type.Intersect([
    StringSchema,
    Type.Any({ description: 'The identifier of the streaming session.' }),
  ]),
})

export type ExpireSessionRequest = Static<typeof ExpireSessionRequestSchema>

export const ListAssociatedFleetsResultSchema = Type.Object({
  Names: Type.Optional(
    Type.Intersect([StringListSchema, Type.Any({ description: 'The name of the fleet.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type ListAssociatedFleetsResult = Static<typeof ListAssociatedFleetsResultSchema>

export const ListAssociatedFleetsRequestSchema = Type.Object({
  StackName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the stack.' })]),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type ListAssociatedFleetsRequest = Static<typeof ListAssociatedFleetsRequestSchema>

export const ListAssociatedStacksResultSchema = Type.Object({
  Names: Type.Optional(
    Type.Intersect([StringListSchema, Type.Any({ description: 'The name of the stack.' })]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
      }),
    ]),
  ),
})

export type ListAssociatedStacksResult = Static<typeof ListAssociatedStacksResultSchema>

export const ListAssociatedStacksRequestSchema = Type.Object({
  FleetName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet.' })]),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ]),
  ),
})

export type ListAssociatedStacksRequest = Static<typeof ListAssociatedStacksRequestSchema>

export const EntitledApplicationSchema = Type.Object(
  {
    ApplicationIdentifier: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the application.' }),
    ]),
  },
  {
    description:
      'The application associated to an entitlement. Access is controlled based on user attributes.',
  },
)

export type EntitledApplication = Static<typeof EntitledApplicationSchema>

export const EntitledApplicationListSchema = Type.Array(EntitledApplicationSchema)

export type EntitledApplicationList = Static<typeof EntitledApplicationListSchema>

export const ListEntitledApplicationsResultSchema = Type.Object({
  EntitledApplications: Type.Optional(
    Type.Intersect([
      EntitledApplicationListSchema,
      Type.Any({ description: 'The entitled applications.' }),
    ]),
  ),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
})

export type ListEntitledApplicationsResult = Static<typeof ListEntitledApplicationsResultSchema>

export const ListEntitledApplicationsRequestSchema = Type.Object({
  StackName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the stack with which the entitlement is associated.' }),
  ]),
  EntitlementName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the entitlement.' }),
  ]),
  NextToken: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The pagination token used to retrieve the next page of results for this operation.',
      }),
    ]),
  ),
  MaxResults: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum size of each page of results.' }),
    ]),
  ),
})

export type ListEntitledApplicationsRequest = Static<typeof ListEntitledApplicationsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([TagsSchema, Type.Any({ description: 'The information about the tags.' })]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  ResourceArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ]),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartFleetResultSchema = Type.Object({})

export type StartFleetResult = Static<typeof StartFleetResultSchema>

export const StartFleetRequestSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet.' })]),
})

export type StartFleetRequest = Static<typeof StartFleetRequestSchema>

export const StartImageBuilderResultSchema = Type.Object({
  ImageBuilder: Type.Optional(
    Type.Intersect([
      ImageBuilderSchema,
      Type.Any({ description: 'Information about the image builder.' }),
    ]),
  ),
})

export type StartImageBuilderResult = Static<typeof StartImageBuilderResultSchema>

export const StartImageBuilderRequestSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the image builder.' })]),
  AppstreamAgentVersion: Type.Optional(
    Type.Intersect([
      AppstreamAgentVersionSchema,
      Type.Any({
        description:
          'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
      }),
    ]),
  ),
})

export type StartImageBuilderRequest = Static<typeof StartImageBuilderRequestSchema>

export const StopFleetResultSchema = Type.Object({})

export type StopFleetResult = Static<typeof StopFleetResultSchema>

export const StopFleetRequestSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the fleet.' })]),
})

export type StopFleetRequest = Static<typeof StopFleetRequestSchema>

export const StopImageBuilderResultSchema = Type.Object({
  ImageBuilder: Type.Optional(
    Type.Intersect([
      ImageBuilderSchema,
      Type.Any({ description: 'Information about the image builder.' }),
    ]),
  ),
})

export type StopImageBuilderResult = Static<typeof StopImageBuilderResultSchema>

export const StopImageBuilderRequestSchema = Type.Object({
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the image builder.' })]),
})

export type StopImageBuilderRequest = Static<typeof StopImageBuilderRequestSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object({
  ResourceArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ]),
  Tags: Type.Intersect([
    TagsSchema,
    Type.Any({
      description:
        '<p>The tags to associate. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p>',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^(^(?!aws:).[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object({
  ResourceArn: Type.Intersect([
    ArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ]),
  TagKeys: Type.Intersect([
    TagKeyListSchema,
    Type.Any({ description: 'The tag keys for the tags to disassociate.' }),
  ]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationResultSchema = Type.Object({
  Application: Type.Optional(ApplicationSchema),
})

export type UpdateApplicationResult = Static<typeof UpdateApplicationResultSchema>

export const ApplicationAttributeSchema = Type.Union([
  Type.Literal('LAUNCH_PARAMETERS'),
  Type.Literal('WORKING_DIRECTORY'),
])

export type ApplicationAttribute = Static<typeof ApplicationAttributeSchema>

export const ApplicationAttributesSchema = Type.Array(ApplicationAttributeSchema, { maxItems: 2 })

export type ApplicationAttributes = Static<typeof ApplicationAttributesSchema>

export const UpdateApplicationRequestSchema = Type.Object({
  Name: Type.Intersect([
    NameSchema,
    Type.Any({
      description:
        'The name of the application. This name is visible to users when display name is not specified.',
    }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([
      DisplayNameSchema,
      Type.Any({
        description:
          'The display name of the application. This name is visible to users in the application catalog.',
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the application.' }),
    ]),
  ),
  IconS3Location: Type.Optional(
    Type.Intersect([
      S3LocationSchema,
      Type.Any({ description: 'The icon S3 location of the application.' }),
    ]),
  ),
  LaunchPath: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The launch path of the application.' }),
    ]),
  ),
  WorkingDirectory: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The working directory of the application.' }),
    ]),
  ),
  LaunchParameters: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The launch parameters of the application.' }),
    ]),
  ),
  AppBlockArn: Type.Optional(
    Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the app block.' })]),
  ),
  AttributesToDelete: Type.Optional(
    Type.Intersect([
      ApplicationAttributesSchema,
      Type.Any({ description: 'The attributes to delete for an application.' }),
    ]),
  ),
})

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const UpdateDirectoryConfigResultSchema = Type.Object({
  DirectoryConfig: Type.Optional(
    Type.Intersect([
      DirectoryConfigSchema,
      Type.Any({ description: 'Information about the Directory Config object.' }),
    ]),
  ),
})

export type UpdateDirectoryConfigResult = Static<typeof UpdateDirectoryConfigResultSchema>

export const UpdateDirectoryConfigRequestSchema = Type.Object({
  DirectoryName: Type.Intersect([
    DirectoryNameSchema,
    Type.Any({ description: 'The name of the Directory Config object.' }),
  ]),
  OrganizationalUnitDistinguishedNames: Type.Optional(
    Type.Intersect([
      OrganizationalUnitDistinguishedNamesListSchema,
      Type.Any({
        description: 'The distinguished names of the organizational units for computer accounts.',
      }),
    ]),
  ),
  ServiceAccountCredentials: Type.Optional(
    Type.Intersect([
      ServiceAccountCredentialsSchema,
      Type.Any({
        description:
          'The credentials for the service account used by the fleet or image builder to connect to the directory.',
      }),
    ]),
  ),
  CertificateBasedAuthProperties: Type.Optional(
    Type.Intersect([
      CertificateBasedAuthPropertiesSchema,
      Type.Any({
        description:
          'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
      }),
    ]),
  ),
})

export type UpdateDirectoryConfigRequest = Static<typeof UpdateDirectoryConfigRequestSchema>

export const UpdateEntitlementResultSchema = Type.Object({
  Entitlement: Type.Optional(
    Type.Intersect([EntitlementSchema, Type.Any({ description: 'The entitlement.' })]),
  ),
})

export type UpdateEntitlementResult = Static<typeof UpdateEntitlementResultSchema>

export const UpdateEntitlementRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the entitlement.' })]),
  StackName: Type.Intersect([
    NameSchema,
    Type.Any({ description: 'The name of the stack with which the entitlement is associated.' }),
  ]),
  Description: Type.Optional(
    Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'The description of the entitlement.' }),
    ]),
  ),
  AppVisibility: Type.Optional(
    Type.Intersect([
      AppVisibilitySchema,
      Type.Any({ description: 'Specifies whether all or only selected apps are entitled.' }),
    ]),
  ),
  Attributes: Type.Optional(
    Type.Intersect([
      EntitlementAttributeListSchema,
      Type.Any({ description: 'The attributes of the entitlement.' }),
    ]),
  ),
})

export type UpdateEntitlementRequest = Static<typeof UpdateEntitlementRequestSchema>

export const UpdateFleetResultSchema = Type.Object({
  Fleet: Type.Optional(
    Type.Intersect([FleetSchema, Type.Any({ description: 'Information about the fleet.' })]),
  ),
})

export type UpdateFleetResult = Static<typeof UpdateFleetResultSchema>

export const FleetAttributeSchema = Type.Union(
  [
    Type.Literal('VPC_CONFIGURATION'),
    Type.Literal('VPC_CONFIGURATION_SECURITY_GROUP_IDS'),
    Type.Literal('DOMAIN_JOIN_INFO'),
    Type.Literal('IAM_ROLE_ARN'),
    Type.Literal('USB_DEVICE_FILTER_STRINGS'),
    Type.Literal('SESSION_SCRIPT_S3_LOCATION'),
  ],
  { description: 'The fleet attribute.' },
)

export type FleetAttribute = Static<typeof FleetAttributeSchema>

export const FleetAttributesSchema = Type.Array(FleetAttributeSchema, {
  description: 'The fleet attributes.',
})

export type FleetAttributes = Static<typeof FleetAttributesSchema>

export const UpdateFleetRequestSchema = Type.Object({
  ImageName: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the image used to create the fleet.' }),
    ]),
  ),
  ImageArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the public, private, or shared image to use.' }),
    ]),
  ),
  Name: Type.Optional(
    Type.Intersect([StringSchema, Type.Any({ description: 'A unique name for the fleet.' })]),
  ),
  InstanceType: Type.Optional(
    Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
      }),
    ]),
  ),
  ComputeCapacity: Type.Optional(
    Type.Intersect([
      ComputeCapacitySchema,
      Type.Any({
        description: 'The desired capacity for the fleet. This is not allowed for Elastic fleets.',
      }),
    ]),
  ),
  VpcConfig: Type.Optional(
    Type.Intersect([
      VpcConfigSchema,
      Type.Any({
        description:
          'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones. ',
      }),
    ]),
  ),
  MaxUserDurationInSeconds: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
      }),
    ]),
  ),
  DisconnectTimeoutInSeconds: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
      }),
    ]),
  ),
  DeleteVpcConfig: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Deletes the VPC association for the specified fleet.',
        deprecated: true,
      }),
    ]),
  ),
  Description: Type.Optional(
    Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description to display.' })]),
  ),
  DisplayName: Type.Optional(
    Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The fleet name to display.' })]),
  ),
  EnableDefaultInternetAccess: Type.Optional(
    Type.Intersect([
      BooleanObjectSchema,
      Type.Any({ description: 'Enables or disables default internet access for the fleet.' }),
    ]),
  ),
  DomainJoinInfo: Type.Optional(
    Type.Intersect([
      DomainJoinInfoSchema,
      Type.Any({
        description:
          'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
      }),
    ]),
  ),
  IdleDisconnectTimeoutInSeconds: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected. </p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
      }),
    ]),
  ),
  AttributesToDelete: Type.Optional(
    Type.Intersect([
      FleetAttributesSchema,
      Type.Any({ description: 'The fleet attributes to delete.' }),
    ]),
  ),
  IamRoleArn: Type.Optional(
    Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      }),
    ]),
  ),
  StreamView: Type.Optional(
    Type.Intersect([
      StreamViewSchema,
      Type.Any({
        description:
          '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
      }),
    ]),
  ),
  Platform: Type.Optional(
    Type.Intersect([
      PlatformTypeSchema,
      Type.Any({
        description:
          'The platform of the fleet. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
      }),
    ]),
  ),
  MaxConcurrentSessions: Type.Optional(
    Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of concurrent sessions for a fleet.' }),
    ]),
  ),
  UsbDeviceFilterStrings: Type.Optional(
    Type.Intersect([
      UsbDeviceFilterStringsSchema,
      Type.Any({
        description:
          'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
      }),
    ]),
  ),
  SessionScriptS3Location: Type.Optional(
    Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets. ',
      }),
    ]),
  ),
})

export type UpdateFleetRequest = Static<typeof UpdateFleetRequestSchema>

export const UpdateImagePermissionsResultSchema = Type.Object({})

export type UpdateImagePermissionsResult = Static<typeof UpdateImagePermissionsResultSchema>

export const UpdateImagePermissionsRequestSchema = Type.Object({
  Name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the private image.' })]),
  SharedAccountId: Type.Intersect([
    AwsAccountIdSchema,
    Type.Any({
      description:
        'The 12-digit identifier of the AWS account for which you want add or update image permissions.',
    }),
  ]),
  ImagePermissions: Type.Intersect([
    ImagePermissionsSchema,
    Type.Any({ description: 'The permissions for the image.' }),
  ]),
})

export type UpdateImagePermissionsRequest = Static<typeof UpdateImagePermissionsRequestSchema>

export const UpdateStackResultSchema = Type.Object({
  Stack: Type.Optional(
    Type.Intersect([StackSchema, Type.Any({ description: 'Information about the stack.' })]),
  ),
})

export type UpdateStackResult = Static<typeof UpdateStackResultSchema>

export const StackAttributeSchema = Type.Union([
  Type.Literal('STORAGE_CONNECTORS'),
  Type.Literal('STORAGE_CONNECTOR_HOMEFOLDERS'),
  Type.Literal('STORAGE_CONNECTOR_GOOGLE_DRIVE'),
  Type.Literal('STORAGE_CONNECTOR_ONE_DRIVE'),
  Type.Literal('REDIRECT_URL'),
  Type.Literal('FEEDBACK_URL'),
  Type.Literal('THEME_NAME'),
  Type.Literal('USER_SETTINGS'),
  Type.Literal('EMBED_HOST_DOMAINS'),
  Type.Literal('IAM_ROLE_ARN'),
  Type.Literal('ACCESS_ENDPOINTS'),
  Type.Literal('STREAMING_EXPERIENCE_SETTINGS'),
])

export type StackAttribute = Static<typeof StackAttributeSchema>

export const StackAttributesSchema = Type.Array(StackAttributeSchema)

export type StackAttributes = Static<typeof StackAttributesSchema>

export const UpdateStackRequestSchema = Type.Object({
  DisplayName: Type.Optional(
    Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The stack name to display.' })]),
  ),
  Description: Type.Optional(
    Type.Intersect([DescriptionSchema, Type.Any({ description: 'The description to display.' })]),
  ),
  Name: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the stack.' })]),
  StorageConnectors: Type.Optional(
    Type.Intersect([
      StorageConnectorListSchema,
      Type.Any({ description: 'The storage connectors to enable.' }),
    ]),
  ),
  DeleteStorageConnectors: Type.Optional(
    Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Deletes the storage connectors currently enabled for the stack.',
        deprecated: true,
      }),
    ]),
  ),
  RedirectURL: Type.Optional(
    Type.Intersect([
      RedirectURLSchema,
      Type.Any({
        description: 'The URL that users are redirected to after their streaming session ends.',
      }),
    ]),
  ),
  FeedbackURL: Type.Optional(
    Type.Intersect([
      FeedbackURLSchema,
      Type.Any({
        description:
          'The URL that users are redirected to after they choose the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
      }),
    ]),
  ),
  AttributesToDelete: Type.Optional(
    Type.Intersect([
      StackAttributesSchema,
      Type.Any({ description: 'The stack attributes to delete.' }),
    ]),
  ),
  UserSettings: Type.Optional(
    Type.Intersect([
      UserSettingListSchema,
      Type.Any({
        description:
          'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled.',
      }),
    ]),
  ),
  ApplicationSettings: Type.Optional(
    Type.Intersect([
      ApplicationSettingsSchema,
      Type.Any({
        description:
          'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
      }),
    ]),
  ),
  AccessEndpoints: Type.Optional(
    Type.Intersect([
      AccessEndpointListSchema,
      Type.Any({
        description:
          'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
      }),
    ]),
  ),
  EmbedHostDomains: Type.Optional(
    Type.Intersect([
      EmbedHostDomainsSchema,
      Type.Any({
        description:
          'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
      }),
    ]),
  ),
  StreamingExperienceSettings: Type.Optional(
    Type.Intersect([
      StreamingExperienceSettingsSchema,
      Type.Any({
        description:
          'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
      }),
    ]),
  ),
})

export type UpdateStackRequest = Static<typeof UpdateStackRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
