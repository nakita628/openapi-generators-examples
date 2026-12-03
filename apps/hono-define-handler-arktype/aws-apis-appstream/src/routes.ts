import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type String = typeof StringSchema.infer

export const ArnSchema = type('string').and(
  /^arn:aws(?:\-cn|\-iso\-b|\-iso|\-us\-gov)?:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.\\-]{0,1023}$/,
)

export type Arn = typeof ArnSchema.infer

export const ApplicationFleetAssociationSchema = type({
  FleetName: type(StringSchema).and(
    type('unknown').describe('The name of the fleet associated with the application.'),
  ),
  ApplicationArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the application associated with the fleet.'),
  ),
}).describe('Describes the application fleet association.')

export type ApplicationFleetAssociation = typeof ApplicationFleetAssociationSchema.infer

export const AssociateApplicationFleetResultSchema = type({
  'ApplicationFleetAssociation?': type(ApplicationFleetAssociationSchema).and(
    type('unknown').describe(
      'If fleet name is specified, this returns the list of applications that are associated to it. If application ARN is specified, this returns the list of fleets to which it is associated.',
    ),
  ),
})

export type AssociateApplicationFleetResult = typeof AssociateApplicationFleetResultSchema.infer

export const NameSchema = type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$/)

export type Name = typeof NameSchema.infer

export const AssociateApplicationFleetRequestSchema = type({
  FleetName: type(NameSchema).and(type('unknown').describe('The name of the fleet.')),
  ApplicationArn: type(ArnSchema).and(type('unknown').describe('The ARN of the application.')),
})

export type AssociateApplicationFleetRequest = typeof AssociateApplicationFleetRequestSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidParameterCombinationExceptionSchema = type('unknown')

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationExceptionSchema.infer

export const OperationNotPermittedExceptionSchema = type('unknown')

export type OperationNotPermittedException = typeof OperationNotPermittedExceptionSchema.infer

export const AssociateApplicationToEntitlementResultSchema = type({})

export type AssociateApplicationToEntitlementResult =
  typeof AssociateApplicationToEntitlementResultSchema.infer

export const AssociateApplicationToEntitlementRequestSchema = type({
  StackName: type(NameSchema).and(type('unknown').describe('The name of the stack.')),
  EntitlementName: type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  ApplicationIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the application.'),
  ),
})

export type AssociateApplicationToEntitlementRequest =
  typeof AssociateApplicationToEntitlementRequestSchema.infer

export const EntitlementNotFoundExceptionSchema = type('unknown')

export type EntitlementNotFoundException = typeof EntitlementNotFoundExceptionSchema.infer

export const AssociateFleetResultSchema = type({})

export type AssociateFleetResult = typeof AssociateFleetResultSchema.infer

export const AssociateFleetRequestSchema = type({
  FleetName: type(StringSchema).and(type('unknown').describe('The name of the fleet. ')),
  StackName: type(StringSchema).and(type('unknown').describe('The name of the stack.')),
})

export type AssociateFleetRequest = typeof AssociateFleetRequestSchema.infer

export const InvalidAccountStatusExceptionSchema = type('unknown')

export type InvalidAccountStatusException = typeof InvalidAccountStatusExceptionSchema.infer

export const IncompatibleImageExceptionSchema = type('unknown')

export type IncompatibleImageException = typeof IncompatibleImageExceptionSchema.infer

export const UsernameSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Username = typeof UsernameSchema.infer

export const AuthenticationTypeSchema = type("'API' | 'SAML' | 'USERPOOL' | 'AWS_AD'")

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const UserStackAssociationSchema = type({
  StackName: type(StringSchema).and(
    type('unknown').describe('The name of the stack that is associated with the user.'),
  ),
  UserName: type(UsernameSchema).and(
    type('unknown').describe(
      "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
    ),
  ),
  AuthenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe('The authentication type for the user.'),
  ),
  'SendEmailNotification?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether a welcome email is sent to a user after the user is created in the user pool.',
    ),
  ),
}).describe('Describes a user in the user pool and the associated stack.')

export type UserStackAssociation = typeof UserStackAssociationSchema.infer

export const UserStackAssociationErrorCodeSchema = type(
  "'STACK_NOT_FOUND' | 'USER_NAME_NOT_FOUND' | 'DIRECTORY_NOT_FOUND' | 'INTERNAL_ERROR'",
)

export type UserStackAssociationErrorCode = typeof UserStackAssociationErrorCodeSchema.infer

export const UserStackAssociationErrorSchema = type({
  'UserStackAssociation?': type(UserStackAssociationSchema).and(
    type('unknown').describe('Information about the user and associated stack.'),
  ),
  'ErrorCode?': type(UserStackAssociationErrorCodeSchema).and(
    type('unknown').describe(
      'The error code for the error that is returned when a user can’t be associated with or disassociated from a stack.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The error message for the error that is returned when a user can’t be associated with or disassociated from a stack.',
    ),
  ),
}).describe(
  'Describes the error that is returned when a user can’t be associated with or disassociated from a stack. ',
)

export type UserStackAssociationError = typeof UserStackAssociationErrorSchema.infer

export const UserStackAssociationErrorListSchema = type(UserStackAssociationErrorSchema).array()

export type UserStackAssociationErrorList = typeof UserStackAssociationErrorListSchema.infer

export const BatchAssociateUserStackResultSchema = type({
  'errors?': type(UserStackAssociationErrorListSchema).and(
    type('unknown').describe('The list of UserStackAssociationError objects.'),
  ),
})

export type BatchAssociateUserStackResult = typeof BatchAssociateUserStackResultSchema.infer

export const UserStackAssociationListSchema = type(type(UserStackAssociationSchema).array()).and(
  type('1 <= unknown[] <= 25'),
)

export type UserStackAssociationList = typeof UserStackAssociationListSchema.infer

export const BatchAssociateUserStackRequestSchema = type({
  UserStackAssociations: type(UserStackAssociationListSchema).and(
    type('unknown').describe('The list of UserStackAssociation objects.'),
  ),
})

export type BatchAssociateUserStackRequest = typeof BatchAssociateUserStackRequestSchema.infer

export const BatchDisassociateUserStackResultSchema = type({
  'errors?': type(UserStackAssociationErrorListSchema).and(
    type('unknown').describe('The list of UserStackAssociationError objects.'),
  ),
})

export type BatchDisassociateUserStackResult = typeof BatchDisassociateUserStackResultSchema.infer

export const BatchDisassociateUserStackRequestSchema = type({
  UserStackAssociations: type(UserStackAssociationListSchema).and(
    type('unknown').describe('The list of UserStackAssociation objects.'),
  ),
})

export type BatchDisassociateUserStackRequest = typeof BatchDisassociateUserStackRequestSchema.infer

export const CopyImageResponseSchema = type({
  'DestinationImageName?': type(NameSchema).and(
    type('unknown').describe('The name of the destination image.'),
  ),
})

export type CopyImageResponse = typeof CopyImageResponseSchema.infer

export const RegionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type RegionName = typeof RegionNameSchema.infer

export const DescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type Description = typeof DescriptionSchema.infer

export const CopyImageRequestSchema = type({
  SourceImageName: type(NameSchema).and(type('unknown').describe('The name of the image to copy.')),
  DestinationImageName: type(NameSchema).and(
    type('unknown').describe(
      'The name that the image will have when it is copied to the destination.',
    ),
  ),
  DestinationRegion: type(RegionNameSchema).and(
    type('unknown').describe(
      'The destination region to which the image will be copied. This parameter is required, even if you are copying an image within the same region.',
    ),
  ),
  'DestinationImageDescription?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The description that the image will have when it is copied to the destination.',
    ),
  ),
})

export type CopyImageRequest = typeof CopyImageRequestSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const ResourceNotAvailableExceptionSchema = type('unknown')

export type ResourceNotAvailableException = typeof ResourceNotAvailableExceptionSchema.infer

export const S3BucketSchema = type('string')
  .and(/^[0-9a-z\.\-]*(?<!\.)$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Key = typeof S3KeySchema.infer

export const S3LocationSchema = type({
  S3Bucket: type(S3BucketSchema).and(type('unknown').describe('The S3 bucket of the S3 object.')),
  S3Key: type(S3KeySchema).and(type('unknown').describe('The S3 key of the S3 object.')),
}).describe('Describes the S3 location.')

export type S3Location = typeof S3LocationSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ScriptDetailsSchema = type({
  ScriptS3Location: type(S3LocationSchema).and(
    type('unknown').describe('The S3 object location for the script.'),
  ),
  ExecutablePath: type(StringSchema).and(type('unknown').describe('The run path for the script.')),
  'ExecutableParameters?': type(StringSchema).and(
    type('unknown').describe('The runtime parameters passed to the run path for the script.'),
  ),
  TimeoutInSeconds: type(IntegerSchema).and(
    type('unknown').describe('The run timeout, in seconds, for the script.'),
  ),
}).describe('Describes the details of the script.')

export type ScriptDetails = typeof ScriptDetailsSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AppBlockSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the app block.')),
  Arn: type(ArnSchema).and(type('unknown').describe('The ARN of the app block.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the app block.'),
  ),
  'DisplayName?': type(StringSchema).and(
    type('unknown').describe('The display name of the app block.'),
  ),
  'SourceS3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The source S3 location of the app block.'),
  ),
  SetupScriptDetails: type(ScriptDetailsSchema).and(
    type('unknown').describe('The setup script details of the app block.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The created time of the app block.'),
  ),
}).describe(
  '<p>Describes an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
)

export type AppBlock = typeof AppBlockSchema.infer

export const CreateAppBlockResultSchema = type({
  'AppBlock?': type(AppBlockSchema).and(type('unknown').describe('The app block.')),
})

export type CreateAppBlockResult = typeof CreateAppBlockResultSchema.infer

export const DisplayNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type DisplayName = typeof DisplayNameSchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsSchema = type({ '[string]': TagValueSchema })

export type Tags = typeof TagsSchema.infer

export const CreateAppBlockRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the app block.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the app block.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The display name of the app block. This is not displayed to the user.',
    ),
  ),
  SourceS3Location: type(S3LocationSchema).and(
    type('unknown').describe('The source S3 location of the app block.'),
  ),
  SetupScriptDetails: type(ScriptDetailsSchema).and(
    type('unknown').describe('The setup script details of the app block.'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags assigned to the app block.')),
})

export type CreateAppBlockRequest = typeof CreateAppBlockRequestSchema.infer

export const MetadataSchema = type({ '[string]': StringSchema })

export type Metadata = typeof MetadataSchema.infer

export const PlatformTypeSchema = type(
  "'WINDOWS' | 'WINDOWS_SERVER_2016' | 'WINDOWS_SERVER_2019' | 'AMAZON_LINUX2'",
)

export type PlatformType = typeof PlatformTypeSchema.infer

export const PlatformsSchema = type(type(PlatformTypeSchema).array()).and(type('unknown[] <= 4'))

export type Platforms = typeof PlatformsSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const ApplicationSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the application.')),
  'DisplayName?': type(StringSchema).and(
    type('unknown').describe('The application name to display.'),
  ),
  'IconURL?': type(StringSchema).and(
    type('unknown').describe('The URL for the application icon. This URL might be time-limited.'),
  ),
  'LaunchPath?': type(StringSchema).and(
    type('unknown').describe('The path to the application executable in the instance.'),
  ),
  'LaunchParameters?': type(StringSchema).and(
    type('unknown').describe('The arguments that are passed to the application at launch.'),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'If there is a problem, the application can be disabled after image creation.',
    ),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe('Additional attributes that describe the application.'),
  ),
  'WorkingDirectory?': type(StringSchema).and(
    type('unknown').describe('The working directory for the application.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the application.')),
  'AppBlockArn?': type(ArnSchema).and(
    type('unknown').describe('The app block ARN of the application.'),
  ),
  'IconS3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The S3 location of the application icon.'),
  ),
  'Platforms?': type(PlatformsSchema).and(
    type('unknown').describe('The platforms on which the application can run.'),
  ),
  'InstanceFamilies?': type(StringListSchema).and(
    type('unknown').describe('The instance families for the application.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the application was created within the app block.'),
  ),
}).describe('Describes an application in the application catalog.')

export type Application = typeof ApplicationSchema.infer

export const CreateApplicationResultSchema = type({ 'Application?': ApplicationSchema })

export type CreateApplicationResult = typeof CreateApplicationResultSchema.infer

export const CreateApplicationRequestSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the application. This name is visible to users when display name is not specified.',
    ),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The display name of the application. This name is visible to users in the application catalog.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  IconS3Location: type(S3LocationSchema).and(
    type('unknown').describe('The location in S3 of the application icon.'),
  ),
  LaunchPath: type(StringSchema).and(
    type('unknown').describe('The launch path of the application.'),
  ),
  'WorkingDirectory?': type(StringSchema).and(
    type('unknown').describe('The working directory of the application.'),
  ),
  'LaunchParameters?': type(StringSchema).and(
    type('unknown').describe('The launch parameters of the application.'),
  ),
  Platforms: type(PlatformsSchema).and(
    type('unknown').describe(
      'The platforms the application supports. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets.',
    ),
  ),
  InstanceFamilies: type(StringListSchema).and(
    type('unknown').describe(
      'The instance families the application supports. Valid values are GENERAL_PURPOSE and GRAPHICS_G4.',
    ),
  ),
  AppBlockArn: type(ArnSchema).and(
    type('unknown').describe('The app block ARN to which the application should be associated'),
  ),
  'Tags?': type(TagsSchema).and(type('unknown').describe('The tags assigned to the application.')),
})

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const DirectoryNameSchema = type('string')

export type DirectoryName = typeof DirectoryNameSchema.infer

export const OrganizationalUnitDistinguishedNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
)

export type OrganizationalUnitDistinguishedName =
  typeof OrganizationalUnitDistinguishedNameSchema.infer

export const OrganizationalUnitDistinguishedNamesListSchema = type(
  OrganizationalUnitDistinguishedNameSchema,
).array()

export type OrganizationalUnitDistinguishedNamesList =
  typeof OrganizationalUnitDistinguishedNamesListSchema.infer

export const AccountNameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AccountName = typeof AccountNameSchema.infer

export const AccountPasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type AccountPassword = typeof AccountPasswordSchema.infer

export const ServiceAccountCredentialsSchema = type({
  AccountName: type(AccountNameSchema).and(
    type('unknown').describe(
      'The user name of the account. This account must have the following privileges: create computer objects, join computers to the domain, and change/reset the password on descendant computer objects for the organizational units specified.',
    ),
  ),
  AccountPassword: type(AccountPasswordSchema).and(
    type('unknown').describe('The password for the account.'),
  ),
}).describe(
  'Describes the credentials for the service account used by the fleet or image builder to connect to the directory.',
)

export type ServiceAccountCredentials = typeof ServiceAccountCredentialsSchema.infer

export const CertificateBasedAuthStatusSchema = type(
  "'DISABLED' | 'ENABLED' | 'ENABLED_NO_DIRECTORY_LOGIN_FALLBACK'",
)

export type CertificateBasedAuthStatus = typeof CertificateBasedAuthStatusSchema.infer

export const CertificateBasedAuthPropertiesSchema = type({
  'Status?': type(CertificateBasedAuthStatusSchema).and(
    type('unknown').describe('The status of the certificate-based authentication properties.'),
  ),
  'CertificateAuthorityArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the AWS Certificate Manager Private CA resource.'),
  ),
}).describe(
  'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
)

export type CertificateBasedAuthProperties = typeof CertificateBasedAuthPropertiesSchema.infer

export const DirectoryConfigSchema = type({
  DirectoryName: type(DirectoryNameSchema).and(
    type('unknown').describe(
      'The fully qualified name of the directory (for example, corp.example.com).',
    ),
  ),
  'OrganizationalUnitDistinguishedNames?': type(OrganizationalUnitDistinguishedNamesListSchema).and(
    type('unknown').describe(
      'The distinguished names of the organizational units for computer accounts.',
    ),
  ),
  'ServiceAccountCredentials?': type(ServiceAccountCredentialsSchema).and(
    type('unknown').describe(
      'The credentials for the service account used by the fleet or image builder to connect to the directory.',
    ),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the directory configuration was created.'),
  ),
  'CertificateBasedAuthProperties?': type(CertificateBasedAuthPropertiesSchema).and(
    type('unknown').describe(
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
    ),
  ),
}).describe(
  'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
)

export type DirectoryConfig = typeof DirectoryConfigSchema.infer

export const CreateDirectoryConfigResultSchema = type({
  'DirectoryConfig?': type(DirectoryConfigSchema).and(
    type('unknown').describe('Information about the directory configuration.'),
  ),
})

export type CreateDirectoryConfigResult = typeof CreateDirectoryConfigResultSchema.infer

export const CreateDirectoryConfigRequestSchema = type({
  DirectoryName: type(DirectoryNameSchema).and(
    type('unknown').describe(
      'The fully qualified name of the directory (for example, corp.example.com).',
    ),
  ),
  OrganizationalUnitDistinguishedNames: type(OrganizationalUnitDistinguishedNamesListSchema).and(
    type('unknown').describe(
      'The distinguished names of the organizational units for computer accounts.',
    ),
  ),
  'ServiceAccountCredentials?': type(ServiceAccountCredentialsSchema).and(
    type('unknown').describe(
      'The credentials for the service account used by the fleet or image builder to connect to the directory.',
    ),
  ),
  'CertificateBasedAuthProperties?': type(CertificateBasedAuthPropertiesSchema).and(
    type('unknown').describe(
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
    ),
  ),
})

export type CreateDirectoryConfigRequest = typeof CreateDirectoryConfigRequestSchema.infer

export const InvalidRoleExceptionSchema = type('unknown')

export type InvalidRoleException = typeof InvalidRoleExceptionSchema.infer

export const AppVisibilitySchema = type("'ALL' | 'ASSOCIATED'")

export type AppVisibility = typeof AppVisibilitySchema.infer

export const EntitlementAttributeSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>A supported AWS IAM SAML <code>PrincipalTag</code> attribute that is matched to the associated value when a user identity federates into an Amazon AppStream 2.0 SAML application.</p> <p>The following are valid values:</p> <ul> <li> <p>roles</p> </li> <li> <p>department </p> </li> <li> <p>organization </p> </li> <li> <p>groups </p> </li> <li> <p>title </p> </li> <li> <p>costCenter </p> </li> <li> <p>userType</p> </li> </ul> <p> </p>',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'A value that is matched to a supported SAML attribute name when a user identity federates into an Amazon AppStream 2.0 SAML application. ',
    ),
  ),
}).describe(
  'An attribute associated with an entitlement. Application entitlements work by matching a supported SAML 2.0 attribute name to a value when a user identity federates to an Amazon AppStream 2.0 SAML application.',
)

export type EntitlementAttribute = typeof EntitlementAttributeSchema.infer

export const EntitlementAttributeListSchema = type(type(EntitlementAttributeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type EntitlementAttributeList = typeof EntitlementAttributeListSchema.infer

export const EntitlementSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  StackName: type(NameSchema).and(
    type('unknown').describe('The name of the stack with which the entitlement is associated.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the entitlement.'),
  ),
  AppVisibility: type(AppVisibilitySchema).and(
    type('unknown').describe('Specifies whether all or selected apps are entitled.'),
  ),
  Attributes: type(EntitlementAttributeListSchema).and(
    type('unknown').describe('The attributes of the entitlement.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the entitlement was created.'),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when the entitlement was last modified.'),
  ),
}).describe(
  "Specifies an entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
)

export type Entitlement = typeof EntitlementSchema.infer

export const CreateEntitlementResultSchema = type({
  'Entitlement?': type(EntitlementSchema).and(type('unknown').describe('The entitlement.')),
})

export type CreateEntitlementResult = typeof CreateEntitlementResultSchema.infer

export const CreateEntitlementRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  StackName: type(NameSchema).and(
    type('unknown').describe('The name of the stack with which the entitlement is associated.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the entitlement.'),
  ),
  AppVisibility: type(AppVisibilitySchema).and(
    type('unknown').describe('Specifies whether all or selected apps are entitled.'),
  ),
  Attributes: type(EntitlementAttributeListSchema).and(
    type('unknown').describe('The attributes of the entitlement.'),
  ),
})

export type CreateEntitlementRequest = typeof CreateEntitlementRequestSchema.infer

export const EntitlementAlreadyExistsExceptionSchema = type('unknown')

export type EntitlementAlreadyExistsException = typeof EntitlementAlreadyExistsExceptionSchema.infer

export const FleetTypeSchema = type("'ALWAYS_ON' | 'ON_DEMAND' | 'ELASTIC'")

export type FleetType = typeof FleetTypeSchema.infer

export const ComputeCapacityStatusSchema = type({
  Desired: type(IntegerSchema).and(
    type('unknown').describe('The desired number of streaming instances.'),
  ),
  'Running?': type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of simultaneous streaming instances that are running.',
    ),
  ),
  'InUse?': type(IntegerSchema).and(
    type('unknown').describe('The number of instances in use for streaming.'),
  ),
  'Available?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of currently available instances that can be used to stream sessions.',
    ),
  ),
}).describe('Describes the capacity status for a fleet.')

export type ComputeCapacityStatus = typeof ComputeCapacityStatusSchema.infer

export const FleetStateSchema = type("'STARTING' | 'RUNNING' | 'STOPPING' | 'STOPPED'")

export type FleetState = typeof FleetStateSchema.infer

export const SubnetIdListSchema = type(StringSchema).array().describe('The subnet identifiers.')

export type SubnetIdList = typeof SubnetIdListSchema.infer

export const SecurityGroupIdListSchema = type(type(StringSchema).array())
  .and(type('unknown[] <= 5'))
  .describe('The security group identifiers.')

export type SecurityGroupIdList = typeof SecurityGroupIdListSchema.infer

export const VpcConfigSchema = type({
  'SubnetIds?': type(SubnetIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the subnets to which a network interface is attached from the fleet instance or image builder instance. Fleet instances use one or more subnets. Image builder instances use one subnet.',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The identifiers of the security groups for the fleet or image builder.',
    ),
  ),
}).describe('Describes VPC configuration information for fleets and image builders.')

export type VpcConfig = typeof VpcConfigSchema.infer

export const FleetErrorCodeSchema = type.enumerated(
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
)

export type FleetErrorCode = typeof FleetErrorCodeSchema.infer

export const FleetErrorSchema = type({
  'ErrorCode?': type(FleetErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe('Describes a fleet error.')

export type FleetError = typeof FleetErrorSchema.infer

export const FleetErrorsSchema = type(FleetErrorSchema).array()

export type FleetErrors = typeof FleetErrorsSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const DomainJoinInfoSchema = type({
  'DirectoryName?': type(DirectoryNameSchema).and(
    type('unknown').describe(
      'The fully qualified name of the directory (for example, corp.example.com).',
    ),
  ),
  'OrganizationalUnitDistinguishedName?': type(OrganizationalUnitDistinguishedNameSchema).and(
    type('unknown').describe(
      'The distinguished name of the organizational unit for computer accounts.',
    ),
  ),
}).describe(
  'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
)

export type DomainJoinInfo = typeof DomainJoinInfoSchema.infer

export const StreamViewSchema = type("'APP' | 'DESKTOP'")

export type StreamView = typeof StreamViewSchema.infer

export const UsbDeviceFilterStringSchema = type('string')
  .and(
    /^((\w*)\s*(\w*)\s*\,\s*(\w*)\s*\,\s*\*?(\w*)\s*\,\s*\*?(\w*)\s*\,\s*\*?\d*\s*\,\s*\*?\d*\s*\,\s*[0-1]\s*\,\s*[0-1]\s*)$/,
  )
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type UsbDeviceFilterString = typeof UsbDeviceFilterStringSchema.infer

export const UsbDeviceFilterStringsSchema = type(UsbDeviceFilterStringSchema).array()

export type UsbDeviceFilterStrings = typeof UsbDeviceFilterStringsSchema.infer

export const FleetSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the fleet.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the fleet.')),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('The fleet name to display.')),
  'Description?': type(StringSchema).and(type('unknown').describe('The description to display.')),
  'ImageName?': type(StringSchema).and(
    type('unknown').describe('The name of the image used to create the fleet.'),
  ),
  'ImageArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN for the public, private, or shared image.'),
  ),
  InstanceType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
    ),
  ),
  'FleetType?': type(FleetTypeSchema).and(
    type('unknown').describe(
      '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
    ),
  ),
  ComputeCapacityStatus: type(ComputeCapacityStatusSchema).and(
    type('unknown').describe('The capacity status for the fleet.'),
  ),
  'MaxUserDurationInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance. </p> <p>Specify a value between 600 and 360000.</p>',
    ),
  ),
  'DisconnectTimeoutInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The amount of time that a streaming session remains active after users disconnect. If they try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance.</p> <p>Specify a value between 60 and 360000.</p>',
    ),
  ),
  State: type(FleetStateSchema).and(type('unknown').describe('The current state for the fleet.')),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('The VPC configuration for the fleet.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the fleet was created.'),
  ),
  'FleetErrors?': type(FleetErrorsSchema).and(type('unknown').describe('The fleet errors.')),
  'EnableDefaultInternetAccess?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether default internet access is enabled for the fleet.'),
  ),
  'DomainJoinInfo?': type(DomainJoinInfoSchema).and(
    type('unknown').describe(
      'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
    ),
  ),
  'IdleDisconnectTimeoutInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
    ),
  ),
  'IamRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that is applied to the fleet. To assume a role, the fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'StreamView?': type(StreamViewSchema).and(
    type('unknown').describe(
      '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
    ),
  ),
  'Platform?': type(PlatformTypeSchema).and(type('unknown').describe('The platform of the fleet.')),
  'MaxConcurrentSessions?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of concurrent sessions for the fleet.'),
  ),
  'UsbDeviceFilterStrings?': type(UsbDeviceFilterStringsSchema).and(
    type('unknown').describe('The USB device filter strings associated with the fleet.'),
  ),
  'SessionScriptS3Location?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
    ),
  ),
}).describe('Describes a fleet.')

export type Fleet = typeof FleetSchema.infer

export const CreateFleetResultSchema = type({
  'Fleet?': type(FleetSchema).and(type('unknown').describe('Information about the fleet.')),
})

export type CreateFleetResult = typeof CreateFleetResultSchema.infer

export const ComputeCapacitySchema = type({
  DesiredInstances: type(IntegerSchema).and(
    type('unknown').describe('The desired number of streaming instances.'),
  ),
}).describe('Describes the capacity for a fleet.')

export type ComputeCapacity = typeof ComputeCapacitySchema.infer

export const CreateFleetRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('A unique name for the fleet.')),
  'ImageName?': type(StringSchema).and(
    type('unknown').describe('The name of the image used to create the fleet.'),
  ),
  'ImageArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the public, private, or shared image to use.'),
  ),
  InstanceType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
    ),
  ),
  'FleetType?': type(FleetTypeSchema).and(
    type('unknown').describe(
      '<p>The fleet type.</p> <dl> <dt>ALWAYS_ON</dt> <dd> <p>Provides users with instant-on access to their apps. You are charged for all running instances in your fleet, even if no users are streaming apps.</p> </dd> <dt>ON_DEMAND</dt> <dd> <p>Provide users with access to applications after they connect, which takes one to two minutes. You are charged for instance streaming when users are connected and a small hourly fee for instances that are not streaming apps.</p> </dd> </dl>',
    ),
  ),
  'ComputeCapacity?': type(ComputeCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity for the fleet. This is not allowed for Elastic fleets. For Elastic fleets, specify MaxConcurrentSessions instead.',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones.',
    ),
  ),
  'MaxUserDurationInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
    ),
  ),
  'DisconnectTimeoutInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description to display.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The fleet name to display.'),
  ),
  'EnableDefaultInternetAccess?': type(BooleanObjectSchema).and(
    type('unknown').describe('Enables or disables default internet access for the fleet.'),
  ),
  'DomainJoinInfo?': type(DomainJoinInfoSchema).and(
    type('unknown').describe(
      'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. This is not allowed for Elastic fleets. ',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The tags to associate with the fleet. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'IdleDisconnectTimeoutInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If they try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected.</p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
    ),
  ),
  'IamRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'StreamView?': type(StreamViewSchema).and(
    type('unknown').describe(
      '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
    ),
  ),
  'Platform?': type(PlatformTypeSchema).and(
    type('unknown').describe(
      'The fleet platform. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
    ),
  ),
  'MaxConcurrentSessions?': type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum concurrent sessions of the Elastic fleet. This is required for Elastic fleets, and not allowed for other fleet types.',
    ),
  ),
  'UsbDeviceFilterStrings?': type(UsbDeviceFilterStringsSchema).and(
    type('unknown').describe(
      'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
    ),
  ),
  'SessionScriptS3Location?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets.',
    ),
  ),
})

export type CreateFleetRequest = typeof CreateFleetRequestSchema.infer

export const RequestLimitExceededExceptionSchema = type('unknown')

export type RequestLimitExceededException = typeof RequestLimitExceededExceptionSchema.infer

export const ImageBuilderStateSchema = type(
  "'PENDING' | 'UPDATING_AGENT' | 'RUNNING' | 'STOPPING' | 'STOPPED' | 'REBOOTING' | 'SNAPSHOTTING' | 'DELETING' | 'FAILED' | 'UPDATING' | 'PENDING_QUALIFICATION'",
)

export type ImageBuilderState = typeof ImageBuilderStateSchema.infer

export const ImageBuilderStateChangeReasonCodeSchema = type(
  "'INTERNAL_ERROR' | 'IMAGE_UNAVAILABLE'",
)

export type ImageBuilderStateChangeReasonCode = typeof ImageBuilderStateChangeReasonCodeSchema.infer

export const ImageBuilderStateChangeReasonSchema = type({
  'Code?': type(ImageBuilderStateChangeReasonCodeSchema).and(
    type('unknown').describe('The state change reason code.'),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('The state change reason message.')),
}).describe('Describes the reason why the last image builder state change occurred.')

export type ImageBuilderStateChangeReason = typeof ImageBuilderStateChangeReasonSchema.infer

export const NetworkAccessConfigurationSchema = type({
  'EniPrivateIpAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The private IP address of the elastic network interface that is attached to instances in your VPC.',
    ),
  ),
  'EniId?': type(StringSchema).and(
    type('unknown').describe(
      'The resource identifier of the elastic network interface that is attached to instances in your VPC. All network interfaces have the eni-xxxxxxxx resource identifier.',
    ),
  ),
}).describe('Describes the network details of the fleet or image builder instance.')

export type NetworkAccessConfiguration = typeof NetworkAccessConfigurationSchema.infer

export const ResourceErrorSchema = type({
  'ErrorCode?': type(FleetErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
  'ErrorTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time the error occurred.'),
  ),
}).describe('Describes a resource error.')

export type ResourceError = typeof ResourceErrorSchema.infer

export const ResourceErrorsSchema = type(ResourceErrorSchema).array()

export type ResourceErrors = typeof ResourceErrorsSchema.infer

export const AppstreamAgentVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type AppstreamAgentVersion = typeof AppstreamAgentVersionSchema.infer

export const AccessEndpointTypeSchema = type("'STREAMING'")

export type AccessEndpointType = typeof AccessEndpointTypeSchema.infer

export const AccessEndpointSchema = type({
  EndpointType: type(AccessEndpointTypeSchema).and(
    type('unknown').describe('The type of interface endpoint.'),
  ),
  'VpceId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier (ID) of the VPC in which the interface endpoint is used.',
    ),
  ),
}).describe(
  'Describes an interface VPC endpoint (interface endpoint) that lets you create a private connection between the virtual private cloud (VPC) that you specify and AppStream 2.0. When you specify an interface endpoint for a stack, users of the stack can connect to AppStream 2.0 only through that endpoint. When you specify an interface endpoint for an image builder, administrators can connect to the image builder only through that endpoint.',
)

export type AccessEndpoint = typeof AccessEndpointSchema.infer

export const AccessEndpointListSchema = type(type(AccessEndpointSchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type AccessEndpointList = typeof AccessEndpointListSchema.infer

export const ImageBuilderSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the image builder.')),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the image builder.')),
  'ImageArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the image from which this builder was created.'),
  ),
  'Description?': type(StringSchema).and(type('unknown').describe('The description to display.')),
  'DisplayName?': type(StringSchema).and(
    type('unknown').describe('The image builder name to display.'),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe('The VPC configuration of the image builder.'),
  ),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance type for the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
    ),
  ),
  'Platform?': type(PlatformTypeSchema).and(
    type('unknown').describe('The operating system platform of the image builder.'),
  ),
  'IamRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that is applied to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'State?': type(ImageBuilderStateSchema).and(
    type('unknown').describe('The state of the image builder.'),
  ),
  'StateChangeReason?': type(ImageBuilderStateChangeReasonSchema).and(
    type('unknown').describe('The reason why the last state change occurred.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time stamp when the image builder was created.'),
  ),
  'EnableDefaultInternetAccess?': type(BooleanObjectSchema).and(
    type('unknown').describe('Enables or disables default internet access for the image builder.'),
  ),
  'DomainJoinInfo?': type(DomainJoinInfoSchema).and(
    type('unknown').describe(
      'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
    ),
  ),
  'NetworkAccessConfiguration?': NetworkAccessConfigurationSchema,
  'ImageBuilderErrors?': type(ResourceErrorsSchema).and(
    type('unknown').describe('The image builder errors.'),
  ),
  'AppstreamAgentVersion?': type(AppstreamAgentVersionSchema).and(
    type('unknown').describe(
      'The version of the AppStream 2.0 agent that is currently being used by the image builder. ',
    ),
  ),
  'AccessEndpoints?': type(AccessEndpointListSchema).and(
    type('unknown').describe(
      'The list of virtual private cloud (VPC) interface endpoint objects. Administrators can connect to the image builder only through the specified endpoints.',
    ),
  ),
}).describe('Describes a virtual machine that is used to create an image. ')

export type ImageBuilder = typeof ImageBuilderSchema.infer

export const CreateImageBuilderResultSchema = type({
  'ImageBuilder?': type(ImageBuilderSchema).and(
    type('unknown').describe('Information about the image builder.'),
  ),
})

export type CreateImageBuilderResult = typeof CreateImageBuilderResultSchema.infer

export const CreateImageBuilderRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('A unique name for the image builder.')),
  'ImageName?': type(StringSchema).and(
    type('unknown').describe('The name of the image used to create the image builder.'),
  ),
  'ImageArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the public, private, or shared image to use.'),
  ),
  InstanceType: type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance type to use when launching the image builder. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description to display.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The image builder name to display.'),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'The VPC configuration for the image builder. You can specify only one subnet.',
    ),
  ),
  'IamRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the image builder. To assume a role, the image builder calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'EnableDefaultInternetAccess?': type(BooleanObjectSchema).and(
    type('unknown').describe('Enables or disables default internet access for the image builder.'),
  ),
  'DomainJoinInfo?': type(DomainJoinInfoSchema).and(
    type('unknown').describe(
      'The name of the directory and organizational unit (OU) to use to join the image builder to a Microsoft Active Directory domain. ',
    ),
  ),
  'AppstreamAgentVersion?': type(AppstreamAgentVersionSchema).and(
    type('unknown').describe(
      'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The tags to associate with the image builder. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'AccessEndpoints?': type(AccessEndpointListSchema).and(
    type('unknown').describe(
      'The list of interface VPC endpoint (interface endpoint) objects. Administrators can connect to the image builder only through the specified endpoints.',
    ),
  ),
})

export type CreateImageBuilderRequest = typeof CreateImageBuilderRequestSchema.infer

export const CreateImageBuilderStreamingURLResultSchema = type({
  'StreamingURL?': type(StringSchema).and(
    type('unknown').describe('The URL to start the AppStream 2.0 streaming session.'),
  ),
  'Expires?': type(TimestampSchema).and(
    type('unknown').describe(
      'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
    ),
  ),
})

export type CreateImageBuilderStreamingURLResult =
  typeof CreateImageBuilderStreamingURLResultSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const CreateImageBuilderStreamingURLRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the image builder.')),
  'Validity?': type(LongSchema).and(
    type('unknown').describe(
      'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 3600 seconds.',
    ),
  ),
})

export type CreateImageBuilderStreamingURLRequest =
  typeof CreateImageBuilderStreamingURLRequestSchema.infer

export const StorageConnectorTypeSchema = type(
  "'HOMEFOLDERS' | 'GOOGLE_DRIVE' | 'ONE_DRIVE'",
).describe('The type of storage connector.')

export type StorageConnectorType = typeof StorageConnectorTypeSchema.infer

export const ResourceIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe('The ARN of the resource.')

export type ResourceIdentifier = typeof ResourceIdentifierSchema.infer

export const DomainSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('GSuite domain for GDrive integration.')

export type Domain = typeof DomainSchema.infer

export const DomainListSchema = type(type(DomainSchema).array()).and(type('unknown[] <= 50'))

export type DomainList = typeof DomainListSchema.infer

export const StorageConnectorSchema = type({
  ConnectorType: type(StorageConnectorTypeSchema).and(
    type('unknown').describe('The type of storage connector.'),
  ),
  'ResourceIdentifier?': type(ResourceIdentifierSchema).and(
    type('unknown').describe('The ARN of the storage connector.'),
  ),
  'Domains?': type(DomainListSchema).and(
    type('unknown').describe('The names of the domains for the account.'),
  ),
}).describe('Describes a connector that enables persistent storage for users.')

export type StorageConnector = typeof StorageConnectorSchema.infer

export const StorageConnectorListSchema = type(StorageConnectorSchema)
  .array()
  .describe('The storage connectors.')

export type StorageConnectorList = typeof StorageConnectorListSchema.infer

export const RedirectURLSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type RedirectURL = typeof RedirectURLSchema.infer

export const FeedbackURLSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type FeedbackURL = typeof FeedbackURLSchema.infer

export const StackErrorCodeSchema = type("'STORAGE_CONNECTOR_ERROR' | 'INTERNAL_SERVICE_ERROR'")

export type StackErrorCode = typeof StackErrorCodeSchema.infer

export const StackErrorSchema = type({
  'ErrorCode?': type(StackErrorCodeSchema).and(type('unknown').describe('The error code.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('The error message.')),
}).describe('Describes a stack error.')

export type StackError = typeof StackErrorSchema.infer

export const StackErrorsSchema = type(StackErrorSchema).array().describe('The stack errors.')

export type StackErrors = typeof StackErrorsSchema.infer

export const ActionSchema = type(
  "'CLIPBOARD_COPY_FROM_LOCAL_DEVICE' | 'CLIPBOARD_COPY_TO_LOCAL_DEVICE' | 'FILE_UPLOAD' | 'FILE_DOWNLOAD' | 'PRINTING_TO_LOCAL_DEVICE' | 'DOMAIN_PASSWORD_SIGNIN' | 'DOMAIN_SMART_CARD_SIGNIN'",
)

export type Action = typeof ActionSchema.infer

export const PermissionSchema = type("'ENABLED' | 'DISABLED'")

export type Permission = typeof PermissionSchema.infer

export const UserSettingSchema = type({
  Action: type(ActionSchema).and(
    type('unknown').describe('The action that is enabled or disabled.'),
  ),
  Permission: type(PermissionSchema).and(
    type('unknown').describe('Indicates whether the action is enabled or disabled.'),
  ),
}).describe(
  'Describes an action and whether the action is enabled or disabled for users during their streaming sessions.',
)

export type UserSetting = typeof UserSettingSchema.infer

export const UserSettingListSchema = type(type(UserSettingSchema).array()).and(
  type('unknown[] >= 1'),
)

export type UserSettingList = typeof UserSettingListSchema.infer

export const SettingsGroupSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type SettingsGroup = typeof SettingsGroupSchema.infer

export const ApplicationSettingsResponseSchema = type({
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether persistent application settings are enabled for users during their streaming sessions.',
    ),
  ),
  'SettingsGroup?': type(SettingsGroupSchema).and(
    type('unknown').describe(
      'The path prefix for the S3 bucket where users’ persistent application settings are stored.',
    ),
  ),
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      'The S3 bucket where users’ persistent application settings are stored. When persistent application settings are enabled for the first time for an account in an AWS Region, an S3 bucket is created. The bucket is unique to the AWS account and the Region. ',
    ),
  ),
}).describe('Describes the persistent application settings for users of a stack.')

export type ApplicationSettingsResponse = typeof ApplicationSettingsResponseSchema.infer

export const EmbedHostDomainSchema = type('string')
  .and(/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'Specifies a valid domain that can embed AppStream. Valid examples include: ["testorigin.tt--com", "testingorigin.com.us", "test.com.us"] Invalid examples include: ["test,com", ".com", "h*llo.com". ""]',
  )

export type EmbedHostDomain = typeof EmbedHostDomainSchema.infer

export const EmbedHostDomainsSchema = type(type(EmbedHostDomainSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type EmbedHostDomains = typeof EmbedHostDomainsSchema.infer

export const PreferredProtocolSchema = type("'TCP' | 'UDP'")

export type PreferredProtocol = typeof PreferredProtocolSchema.infer

export const StreamingExperienceSettingsSchema = type({
  'PreferredProtocol?': type(PreferredProtocolSchema).and(
    type('unknown').describe(
      'The preferred protocol that you want to use while streaming your application.',
    ),
  ),
}).describe(
  'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
)

export type StreamingExperienceSettings = typeof StreamingExperienceSettingsSchema.infer

export const StackSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the stack.')),
  Name: type(StringSchema).and(type('unknown').describe('The name of the stack.')),
  'Description?': type(StringSchema).and(type('unknown').describe('The description to display.')),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('The stack name to display.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the stack was created.'),
  ),
  'StorageConnectors?': type(StorageConnectorListSchema).and(
    type('unknown').describe('The storage connectors to enable.'),
  ),
  'RedirectURL?': type(RedirectURLSchema).and(
    type('unknown').describe(
      'The URL that users are redirected to after their streaming session ends.',
    ),
  ),
  'FeedbackURL?': type(FeedbackURLSchema).and(
    type('unknown').describe(
      'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
    ),
  ),
  'StackErrors?': type(StackErrorsSchema).and(
    type('unknown').describe('The errors for the stack.'),
  ),
  'UserSettings?': type(UserSettingListSchema).and(
    type('unknown').describe(
      'The actions that are enabled or disabled for users during their streaming sessions. By default these actions are enabled.',
    ),
  ),
  'ApplicationSettings?': type(ApplicationSettingsResponseSchema).and(
    type('unknown').describe('The persistent application settings for users of the stack.'),
  ),
  'AccessEndpoints?': type(AccessEndpointListSchema).and(
    type('unknown').describe(
      'The list of virtual private cloud (VPC) interface endpoint objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints. ',
    ),
  ),
  'EmbedHostDomains?': type(EmbedHostDomainsSchema).and(
    type('unknown').describe(
      'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions.',
    ),
  ),
  'StreamingExperienceSettings?': type(StreamingExperienceSettingsSchema).and(
    type('unknown').describe(
      'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
    ),
  ),
}).describe('Describes a stack.')

export type Stack = typeof StackSchema.infer

export const CreateStackResultSchema = type({
  'Stack?': type(StackSchema).and(type('unknown').describe('Information about the stack.')),
})

export type CreateStackResult = typeof CreateStackResultSchema.infer

export const ApplicationSettingsSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Enables or disables persistent application settings for users during their streaming sessions. ',
    ),
  ),
  'SettingsGroup?': type(SettingsGroupSchema).and(
    type('unknown').describe(
      'The path prefix for the S3 bucket where users’ persistent application settings are stored. You can allow the same persistent application settings to be used across multiple stacks by specifying the same settings group for each stack. ',
    ),
  ),
}).describe('The persistent application settings for users of a stack.')

export type ApplicationSettings = typeof ApplicationSettingsSchema.infer

export const CreateStackRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the stack.')),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description to display.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The stack name to display.'),
  ),
  'StorageConnectors?': type(StorageConnectorListSchema).and(
    type('unknown').describe('The storage connectors to enable.'),
  ),
  'RedirectURL?': type(RedirectURLSchema).and(
    type('unknown').describe(
      'The URL that users are redirected to after their streaming session ends.',
    ),
  ),
  'FeedbackURL?': type(FeedbackURLSchema).and(
    type('unknown').describe(
      'The URL that users are redirected to after they click the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
    ),
  ),
  'UserSettings?': type(UserSettingListSchema).and(
    type('unknown').describe(
      'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled. ',
    ),
  ),
  'ApplicationSettings?': type(ApplicationSettingsSchema).and(
    type('unknown').describe(
      'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The tags to associate with the stack. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'AccessEndpoints?': type(AccessEndpointListSchema).and(
    type('unknown').describe(
      'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
    ),
  ),
  'EmbedHostDomains?': type(EmbedHostDomainsSchema).and(
    type('unknown').describe(
      'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
    ),
  ),
  'StreamingExperienceSettings?': type(StreamingExperienceSettingsSchema).and(
    type('unknown').describe(
      'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
    ),
  ),
})

export type CreateStackRequest = typeof CreateStackRequestSchema.infer

export const CreateStreamingURLResultSchema = type({
  'StreamingURL?': type(StringSchema).and(
    type('unknown').describe('The URL to start the AppStream 2.0 streaming session.'),
  ),
  'Expires?': type(TimestampSchema).and(
    type('unknown').describe(
      'The elapsed time, in seconds after the Unix epoch, when this URL expires.',
    ),
  ),
})

export type CreateStreamingURLResult = typeof CreateStreamingURLResultSchema.infer

export const StreamingUrlUserIdSchema = type('string')
  .and(/[\w+=,.@-]*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type StreamingUrlUserId = typeof StreamingUrlUserIdSchema.infer

export const CreateStreamingURLRequestSchema = type({
  StackName: type(StringSchema).and(type('unknown').describe('The name of the stack.')),
  FleetName: type(StringSchema).and(type('unknown').describe('The name of the fleet.')),
  UserId: type(StreamingUrlUserIdSchema).and(
    type('unknown').describe('The identifier of the user.'),
  ),
  'ApplicationId?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the application to launch after the session starts. This is the name that you specified as <b>Name</b> in the Image Assistant. If your fleet is enabled for the <b>Desktop</b> stream view, you can also choose to launch directly to the operating system desktop. To do so, specify <b>Desktop</b>.',
    ),
  ),
  'Validity?': type(LongSchema).and(
    type('unknown').describe(
      'The time that the streaming URL will be valid, in seconds. Specify a value between 1 and 604800 seconds. The default is 60 seconds.',
    ),
  ),
  'SessionContext?': type(StringSchema).and(
    type('unknown').describe(
      'The session context. For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/managing-stacks-fleets.html#managing-stacks-fleets-parameters">Session Context</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.',
    ),
  ),
})

export type CreateStreamingURLRequest = typeof CreateStreamingURLRequestSchema.infer

export const ImageStateSchema = type(
  "'PENDING' | 'AVAILABLE' | 'FAILED' | 'COPYING' | 'DELETING' | 'CREATING' | 'IMPORTING'",
)

export type ImageState = typeof ImageStateSchema.infer

export const VisibilityTypeSchema = type("'PUBLIC' | 'PRIVATE' | 'SHARED'")

export type VisibilityType = typeof VisibilityTypeSchema.infer

export const ImageStateChangeReasonCodeSchema = type(
  "'INTERNAL_ERROR' | 'IMAGE_BUILDER_NOT_AVAILABLE' | 'IMAGE_COPY_FAILURE'",
)

export type ImageStateChangeReasonCode = typeof ImageStateChangeReasonCodeSchema.infer

export const ImageStateChangeReasonSchema = type({
  'Code?': type(ImageStateChangeReasonCodeSchema).and(
    type('unknown').describe('The state change reason code.'),
  ),
  'Message?': type(StringSchema).and(type('unknown').describe('The state change reason message.')),
}).describe('Describes the reason why the last image state change occurred.')

export type ImageStateChangeReason = typeof ImageStateChangeReasonSchema.infer

export const ApplicationsSchema = type(ApplicationSchema).array()

export type Applications = typeof ApplicationsSchema.infer

export const ImagePermissionsSchema = type({
  'allowFleet?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether the image can be used for a fleet.'),
  ),
  'allowImageBuilder?': type(BooleanObjectSchema).and(
    type('unknown').describe('Indicates whether the image can be used for an image builder.'),
  ),
}).describe('Describes the permissions for an image. ')

export type ImagePermissions = typeof ImagePermissionsSchema.infer

export const ImageSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the image.')),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the image.')),
  'BaseImageArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the image from which this image was created.'),
  ),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('The image name to display.')),
  'State?': type(ImageStateSchema).and(
    type('unknown').describe(
      'The image starts in the <code>PENDING</code> state. If image creation succeeds, the state is <code>AVAILABLE</code>. If image creation fails, the state is <code>FAILED</code>.',
    ),
  ),
  'Visibility?': type(VisibilityTypeSchema).and(
    type('unknown').describe('Indicates whether the image is public or private.'),
  ),
  'ImageBuilderSupported?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether an image builder can be launched from this image.'),
  ),
  'ImageBuilderName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the image builder that was used to create the private image. If the image is shared, this value is null.',
    ),
  ),
  'Platform?': type(PlatformTypeSchema).and(
    type('unknown').describe('The operating system platform of the image.'),
  ),
  'Description?': type(StringSchema).and(type('unknown').describe('The description to display.')),
  'StateChangeReason?': type(ImageStateChangeReasonSchema).and(
    type('unknown').describe('The reason why the last state change occurred.'),
  ),
  'Applications?': type(ApplicationsSchema).and(
    type('unknown').describe('The applications associated with the image.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the image was created.'),
  ),
  'PublicBaseImageReleasedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The release date of the public base image. For private images, this date is the release date of the base image from which the image was created.',
    ),
  ),
  'AppstreamAgentVersion?': type(AppstreamAgentVersionSchema).and(
    type('unknown').describe(
      'The version of the AppStream 2.0 agent to use for instances that are launched from this image. ',
    ),
  ),
  'ImagePermissions?': type(ImagePermissionsSchema).and(
    type('unknown').describe(
      'The permissions to provide to the destination AWS account for the specified image.',
    ),
  ),
  'ImageErrors?': type(ResourceErrorsSchema).and(
    type('unknown').describe(
      "Describes the errors that are returned when a new image can't be created.",
    ),
  ),
}).describe('Describes an image.')

export type Image = typeof ImageSchema.infer

export const CreateUpdatedImageResultSchema = type({
  'image?': ImageSchema,
  'canUpdateImage?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether a new image can be created.'),
  ),
})

export type CreateUpdatedImageResult = typeof CreateUpdatedImageResultSchema.infer

export const CreateUpdatedImageRequestSchema = type({
  existingImageName: type(NameSchema).and(
    type('unknown').describe('The name of the image to update.'),
  ),
  newImageName: type(NameSchema).and(
    type('unknown').describe(
      'The name of the new image. The name must be unique within the AWS account and Region.',
    ),
  ),
  'newImageDescription?': type(DescriptionSchema).and(
    type('unknown').describe('The description to display for the new image.'),
  ),
  'newImageDisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The name to display for the new image.'),
  ),
  'newImageTags?': type(TagsSchema).and(
    type('unknown').describe(
      '<p>The tags to associate with the new image. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'dryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether to display the status of image update availability before AppStream 2.0 initiates the process of creating a new updated image. If this value is set to <code>true</code>, AppStream 2.0 displays whether image updates are available. If this value is set to <code>false</code>, AppStream 2.0 initiates the process of creating a new updated image without displaying whether image updates are available.',
    ),
  ),
})

export type CreateUpdatedImageRequest = typeof CreateUpdatedImageRequestSchema.infer

export const UsageReportScheduleSchema = type("'DAILY'")

export type UsageReportSchedule = typeof UsageReportScheduleSchema.infer

export const CreateUsageReportSubscriptionResultSchema = type({
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
    ),
  ),
  'Schedule?': type(UsageReportScheduleSchema).and(
    type('unknown').describe('The schedule for generating usage reports.'),
  ),
})

export type CreateUsageReportSubscriptionResult =
  typeof CreateUsageReportSubscriptionResultSchema.infer

export const CreateUsageReportSubscriptionRequestSchema = type({})

export type CreateUsageReportSubscriptionRequest =
  typeof CreateUsageReportSubscriptionRequestSchema.infer

export const CreateUserResultSchema = type({})

export type CreateUserResult = typeof CreateUserResultSchema.infer

export const MessageActionSchema = type("'SUPPRESS' | 'RESEND'")

export type MessageAction = typeof MessageActionSchema.infer

export const UserAttributeValueSchema = type('string')
  .and(/^[A-Za-z0-9_\-\s]+$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type UserAttributeValue = typeof UserAttributeValueSchema.infer

export const CreateUserRequestSchema = type({
  UserName: type(UsernameSchema).and(
    type('unknown').describe(
      '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays.</p> </note>',
    ),
  ),
  'MessageAction?': type(MessageActionSchema).and(
    type('unknown').describe(
      '<p>The action to take for the welcome email that is sent to a user after the user is created in the user pool. If you specify SUPPRESS, no email is sent. If you specify RESEND, do not specify the first name or last name of the user. If the value is null, the email is sent. </p> <note> <p>The temporary password in the welcome email is valid for only 7 days. If users don’t set their passwords within 7 days, you must send them a new welcome email.</p> </note>',
    ),
  ),
  'FirstName?': type(UserAttributeValueSchema).and(
    type('unknown').describe('The first name, or given name, of the user.'),
  ),
  'LastName?': type(UserAttributeValueSchema).and(
    type('unknown').describe('The last name, or surname, of the user.'),
  ),
  AuthenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe('The authentication type for the user. You must specify USERPOOL. '),
  ),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const DeleteAppBlockResultSchema = type({})

export type DeleteAppBlockResult = typeof DeleteAppBlockResultSchema.infer

export const DeleteAppBlockRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the app block.')),
})

export type DeleteAppBlockRequest = typeof DeleteAppBlockRequestSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const DeleteApplicationResultSchema = type({})

export type DeleteApplicationResult = typeof DeleteApplicationResultSchema.infer

export const DeleteApplicationRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the application.')),
})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DeleteDirectoryConfigResultSchema = type({})

export type DeleteDirectoryConfigResult = typeof DeleteDirectoryConfigResultSchema.infer

export const DeleteDirectoryConfigRequestSchema = type({
  DirectoryName: type(DirectoryNameSchema).and(
    type('unknown').describe('The name of the directory configuration.'),
  ),
})

export type DeleteDirectoryConfigRequest = typeof DeleteDirectoryConfigRequestSchema.infer

export const DeleteEntitlementResultSchema = type({})

export type DeleteEntitlementResult = typeof DeleteEntitlementResultSchema.infer

export const DeleteEntitlementRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  StackName: type(NameSchema).and(
    type('unknown').describe('The name of the stack with which the entitlement is associated.'),
  ),
})

export type DeleteEntitlementRequest = typeof DeleteEntitlementRequestSchema.infer

export const DeleteFleetResultSchema = type({})

export type DeleteFleetResult = typeof DeleteFleetResultSchema.infer

export const DeleteFleetRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the fleet.')),
})

export type DeleteFleetRequest = typeof DeleteFleetRequestSchema.infer

export const DeleteImageResultSchema = type({
  'Image?': type(ImageSchema).and(type('unknown').describe('Information about the image.')),
})

export type DeleteImageResult = typeof DeleteImageResultSchema.infer

export const DeleteImageRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the image.')),
})

export type DeleteImageRequest = typeof DeleteImageRequestSchema.infer

export const DeleteImageBuilderResultSchema = type({
  'ImageBuilder?': type(ImageBuilderSchema).and(
    type('unknown').describe('Information about the image builder.'),
  ),
})

export type DeleteImageBuilderResult = typeof DeleteImageBuilderResultSchema.infer

export const DeleteImageBuilderRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the image builder.')),
})

export type DeleteImageBuilderRequest = typeof DeleteImageBuilderRequestSchema.infer

export const DeleteImagePermissionsResultSchema = type({})

export type DeleteImagePermissionsResult = typeof DeleteImagePermissionsResultSchema.infer

export const AwsAccountIdSchema = type('string').and(/^\d+$/)

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const DeleteImagePermissionsRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the private image.')),
  SharedAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit identifier of the AWS account for which to delete image permissions.',
    ),
  ),
})

export type DeleteImagePermissionsRequest = typeof DeleteImagePermissionsRequestSchema.infer

export const DeleteStackResultSchema = type({})

export type DeleteStackResult = typeof DeleteStackResultSchema.infer

export const DeleteStackRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the stack.')),
})

export type DeleteStackRequest = typeof DeleteStackRequestSchema.infer

export const DeleteUsageReportSubscriptionResultSchema = type({})

export type DeleteUsageReportSubscriptionResult =
  typeof DeleteUsageReportSubscriptionResultSchema.infer

export const DeleteUsageReportSubscriptionRequestSchema = type({})

export type DeleteUsageReportSubscriptionRequest =
  typeof DeleteUsageReportSubscriptionRequestSchema.infer

export const DeleteUserResultSchema = type({})

export type DeleteUserResult = typeof DeleteUserResultSchema.infer

export const DeleteUserRequestSchema = type({
  UserName: type(UsernameSchema).and(
    type('unknown').describe(
      "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
    ),
  ),
  AuthenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe('The authentication type for the user. You must specify USERPOOL.'),
  ),
})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const AppBlocksSchema = type(AppBlockSchema).array()

export type AppBlocks = typeof AppBlocksSchema.infer

export const DescribeAppBlocksResultSchema = type({
  'AppBlocks?': type(AppBlocksSchema).and(type('unknown').describe('The app blocks in the list.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
})

export type DescribeAppBlocksResult = typeof DescribeAppBlocksResultSchema.infer

export const ArnListSchema = type(ArnSchema).array()

export type ArnList = typeof ArnListSchema.infer

export const DescribeAppBlocksRequestSchema = type({
  'Arns?': type(ArnListSchema).and(type('unknown').describe('The ARNs of the app blocks.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
})

export type DescribeAppBlocksRequest = typeof DescribeAppBlocksRequestSchema.infer

export const ApplicationFleetAssociationListSchema = type(
  type(ApplicationFleetAssociationSchema).array(),
).and(type('1 <= unknown[] <= 25'))

export type ApplicationFleetAssociationList = typeof ApplicationFleetAssociationListSchema.infer

export const DescribeApplicationFleetAssociationsResultSchema = type({
  'ApplicationFleetAssociations?': type(ApplicationFleetAssociationListSchema).and(
    type('unknown').describe('The application fleet associations in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
})

export type DescribeApplicationFleetAssociationsResult =
  typeof DescribeApplicationFleetAssociationsResultSchema.infer

export const DescribeApplicationFleetAssociationsRequestSchema = type({
  'FleetName?': type(NameSchema).and(type('unknown').describe('The name of the fleet.')),
  'ApplicationArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the application.')),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
})

export type DescribeApplicationFleetAssociationsRequest =
  typeof DescribeApplicationFleetAssociationsRequestSchema.infer

export const DescribeApplicationsResultSchema = type({
  'Applications?': type(ApplicationsSchema).and(
    type('unknown').describe('The applications in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
})

export type DescribeApplicationsResult = typeof DescribeApplicationsResultSchema.infer

export const DescribeApplicationsRequestSchema = type({
  'Arns?': type(ArnListSchema).and(type('unknown').describe('The ARNs for the applications.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
})

export type DescribeApplicationsRequest = typeof DescribeApplicationsRequestSchema.infer

export const DirectoryConfigListSchema = type(DirectoryConfigSchema).array()

export type DirectoryConfigList = typeof DirectoryConfigListSchema.infer

export const DescribeDirectoryConfigsResultSchema = type({
  'DirectoryConfigs?': type(DirectoryConfigListSchema).and(
    type('unknown').describe(
      'Information about the directory configurations. Note that although the response syntax in this topic includes the account password, this password is not returned in the actual response. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeDirectoryConfigsResult = typeof DescribeDirectoryConfigsResultSchema.infer

export const DirectoryNameListSchema = type(DirectoryNameSchema).array()

export type DirectoryNameList = typeof DirectoryNameListSchema.infer

export const DescribeDirectoryConfigsRequestSchema = type({
  'DirectoryNames?': type(DirectoryNameListSchema).and(
    type('unknown').describe('The directory names.'),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeDirectoryConfigsRequest = typeof DescribeDirectoryConfigsRequestSchema.infer

export const EntitlementListSchema = type(EntitlementSchema).array()

export type EntitlementList = typeof EntitlementListSchema.infer

export const DescribeEntitlementsResultSchema = type({
  'Entitlements?': type(EntitlementListSchema).and(type('unknown').describe('The entitlements.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
})

export type DescribeEntitlementsResult = typeof DescribeEntitlementsResultSchema.infer

export const DescribeEntitlementsRequestSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  StackName: type(NameSchema).and(
    type('unknown').describe('The name of the stack with which the entitlement is associated.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
})

export type DescribeEntitlementsRequest = typeof DescribeEntitlementsRequestSchema.infer

export const FleetListSchema = type(FleetSchema).array().describe('The fleets.')

export type FleetList = typeof FleetListSchema.infer

export const DescribeFleetsResultSchema = type({
  'Fleets?': type(FleetListSchema).and(type('unknown').describe('Information about the fleets.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeFleetsResult = typeof DescribeFleetsResultSchema.infer

export const DescribeFleetsRequestSchema = type({
  'Names?': type(StringListSchema).and(
    type('unknown').describe('The names of the fleets to describe.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeFleetsRequest = typeof DescribeFleetsRequestSchema.infer

export const ImageBuilderListSchema = type(ImageBuilderSchema).array()

export type ImageBuilderList = typeof ImageBuilderListSchema.infer

export const DescribeImageBuildersResultSchema = type({
  'ImageBuilders?': type(ImageBuilderListSchema).and(
    type('unknown').describe('Information about the image builders.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeImageBuildersResult = typeof DescribeImageBuildersResultSchema.infer

export const DescribeImageBuildersRequestSchema = type({
  'Names?': type(StringListSchema).and(
    type('unknown').describe('The names of the image builders to describe.'),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeImageBuildersRequest = typeof DescribeImageBuildersRequestSchema.infer

export const SharedImagePermissionsSchema = type({
  sharedAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit identifier of the AWS account with which the image is shared.',
    ),
  ),
  imagePermissions: type(ImagePermissionsSchema).and(
    type('unknown').describe('Describes the permissions for a shared image.'),
  ),
}).describe(
  'Describes the permissions that are available to the specified AWS account for a shared image.',
)

export type SharedImagePermissions = typeof SharedImagePermissionsSchema.infer

export const SharedImagePermissionsListSchema = type(SharedImagePermissionsSchema).array()

export type SharedImagePermissionsList = typeof SharedImagePermissionsListSchema.infer

export const DescribeImagePermissionsResultSchema = type({
  'Name?': type(NameSchema).and(type('unknown').describe('The name of the private image.')),
  'SharedImagePermissionsList?': type(SharedImagePermissionsListSchema).and(
    type('unknown').describe('The permissions for a private image that you own. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeImagePermissionsResult = typeof DescribeImagePermissionsResultSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 500')

export type MaxResults = typeof MaxResultsSchema.infer

export const AwsAccountIdListSchema = type(type(AwsAccountIdSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type AwsAccountIdList = typeof AwsAccountIdListSchema.infer

export const DescribeImagePermissionsRequestSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the private image for which to describe permissions. The image must be one that you own. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
  'SharedAwsAccountIds?': type(AwsAccountIdListSchema).and(
    type('unknown').describe(
      'The 12-digit identifier of one or more AWS accounts with which the image is shared.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeImagePermissionsRequest = typeof DescribeImagePermissionsRequestSchema.infer

export const ImageListSchema = type(ImageSchema).array()

export type ImageList = typeof ImageListSchema.infer

export const DescribeImagesResultSchema = type({
  'Images?': type(ImageListSchema).and(type('unknown').describe('Information about the images.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeImagesResult = typeof DescribeImagesResultSchema.infer

export const DescribeImagesMaxResultsSchema = type('number.integer >= 0 & number.integer <= 25')

export type DescribeImagesMaxResults = typeof DescribeImagesMaxResultsSchema.infer

export const DescribeImagesRequestSchema = type({
  'Names?': type(StringListSchema).and(
    type('unknown').describe('The names of the public or private images to describe.'),
  ),
  'Arns?': type(ArnListSchema).and(
    type('unknown').describe('The ARNs of the public, private, and shared images to describe.'),
  ),
  'Type?': type(VisibilityTypeSchema).and(
    type('unknown').describe('The type of image (public, private, or shared) to describe. '),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'MaxResults?': type(DescribeImagesMaxResultsSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
})

export type DescribeImagesRequest = typeof DescribeImagesRequestSchema.infer

export const UserIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type UserId = typeof UserIdSchema.infer

export const SessionStateSchema = type("'ACTIVE' | 'PENDING' | 'EXPIRED'").describe(
  'Possible values for the state of a streaming session.',
)

export type SessionState = typeof SessionStateSchema.infer

export const SessionConnectionStateSchema = type("'CONNECTED' | 'NOT_CONNECTED'")

export type SessionConnectionState = typeof SessionConnectionStateSchema.infer

export const SessionSchema = type({
  Id: type(StringSchema).and(type('unknown').describe('The identifier of the streaming session.')),
  UserId: type(UserIdSchema).and(
    type('unknown').describe('The identifier of the user for whom the session was created.'),
  ),
  StackName: type(StringSchema).and(
    type('unknown').describe('The name of the stack for the streaming session.'),
  ),
  FleetName: type(StringSchema).and(
    type('unknown').describe('The name of the fleet for the streaming session.'),
  ),
  State: type(SessionStateSchema).and(
    type('unknown').describe('The current state of the streaming session.'),
  ),
  'ConnectionState?': type(SessionConnectionStateSchema).and(
    type('unknown').describe('Specifies whether a user is connected to the streaming session.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The time when a streaming instance is dedicated for the user.'),
  ),
  'MaxExpirationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the streaming session is set to expire. This time is based on the <code>MaxUserDurationinSeconds</code> value, which determines the maximum length of time that a streaming session can run. A streaming session might end earlier than the time specified in <code>SessionMaxExpirationTime</code>, when the <code>DisconnectTimeOutInSeconds</code> elapses or the user chooses to end his or her session. If the <code>DisconnectTimeOutInSeconds</code> elapses, or the user chooses to end his or her session, the streaming instance is terminated and the streaming session ends.',
    ),
  ),
  'AuthenticationType?': type(AuthenticationTypeSchema).and(
    type('unknown').describe(
      'The authentication method. The user is authenticated using a streaming URL (<code>API</code>) or SAML 2.0 federation (<code>SAML</code>).',
    ),
  ),
  'NetworkAccessConfiguration?': type(NetworkAccessConfigurationSchema).and(
    type('unknown').describe('The network details for the streaming session.'),
  ),
}).describe('Describes a streaming session.')

export type Session = typeof SessionSchema.infer

export const SessionListSchema = type(SessionSchema).array().describe('List of sessions.')

export type SessionList = typeof SessionListSchema.infer

export const DescribeSessionsResultSchema = type({
  'Sessions?': type(SessionListSchema).and(
    type('unknown').describe('Information about the streaming sessions.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeSessionsResult = typeof DescribeSessionsResultSchema.infer

export const DescribeSessionsRequestSchema = type({
  StackName: type(StringSchema).and(
    type('unknown').describe('The name of the stack. This value is case-sensitive.'),
  ),
  FleetName: type(StringSchema).and(
    type('unknown').describe('The name of the fleet. This value is case-sensitive.'),
  ),
  'UserId?': type(UserIdSchema).and(
    type('unknown').describe(
      'The user identifier (ID). If you specify a user ID, you must also specify the authentication type.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'Limit?': type(IntegerSchema).and(
    type('unknown').describe(
      'The size of each page of results. The default value is 20 and the maximum value is 50.',
    ),
  ),
  'AuthenticationType?': type(AuthenticationTypeSchema).and(
    type('unknown').describe(
      'The authentication method. Specify <code>API</code> for a user authenticated using a streaming URL or <code>SAML</code> for a SAML federated user. The default is to authenticate users using a streaming URL.',
    ),
  ),
})

export type DescribeSessionsRequest = typeof DescribeSessionsRequestSchema.infer

export const StackListSchema = type(StackSchema).array().describe('The stacks.')

export type StackList = typeof StackListSchema.infer

export const DescribeStacksResultSchema = type({
  'Stacks?': type(StackListSchema).and(type('unknown').describe('Information about the stacks.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeStacksResult = typeof DescribeStacksResultSchema.infer

export const DescribeStacksRequestSchema = type({
  'Names?': type(StringListSchema).and(
    type('unknown').describe('The names of the stacks to describe.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeStacksRequest = typeof DescribeStacksRequestSchema.infer

export const UsageReportExecutionErrorCodeSchema = type(
  "'RESOURCE_NOT_FOUND' | 'ACCESS_DENIED' | 'INTERNAL_SERVICE_ERROR'",
)

export type UsageReportExecutionErrorCode = typeof UsageReportExecutionErrorCodeSchema.infer

export const LastReportGenerationExecutionErrorSchema = type({
  'ErrorCode?': type(UsageReportExecutionErrorCodeSchema).and(
    type('unknown').describe(
      "The error code for the error that is returned when a usage report can't be generated.",
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      "The error message for the error that is returned when a usage report can't be generated.",
    ),
  ),
}).describe("Describes the error that is returned when a usage report can't be generated.")

export type LastReportGenerationExecutionError =
  typeof LastReportGenerationExecutionErrorSchema.infer

export const LastReportGenerationExecutionErrorsSchema = type(
  LastReportGenerationExecutionErrorSchema,
).array()

export type LastReportGenerationExecutionErrors =
  typeof LastReportGenerationExecutionErrorsSchema.infer

export const UsageReportSubscriptionSchema = type({
  'S3BucketName?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The Amazon S3 bucket where generated reports are stored.</p> <p>If you enabled on-instance session scripts and Amazon S3 logging for your session script configuration, AppStream 2.0 created an S3 bucket to store the script output. The bucket is unique to your account and Region. When you enable usage reporting in this case, AppStream 2.0 uses the same bucket to store your usage reports. If you haven't already enabled on-instance session scripts, when you enable usage reports, AppStream 2.0 creates a new S3 bucket.</p>",
    ),
  ),
  'Schedule?': type(UsageReportScheduleSchema).and(
    type('unknown').describe('The schedule for generating usage reports.'),
  ),
  'LastGeneratedReportDate?': type(TimestampSchema).and(
    type('unknown').describe('The time when the last usage report was generated.'),
  ),
  'SubscriptionErrors?': type(LastReportGenerationExecutionErrorsSchema).and(
    type('unknown').describe(
      "The errors that were returned if usage reports couldn't be generated.",
    ),
  ),
}).describe('Describes information about the usage report subscription.')

export type UsageReportSubscription = typeof UsageReportSubscriptionSchema.infer

export const UsageReportSubscriptionListSchema = type(UsageReportSubscriptionSchema).array()

export type UsageReportSubscriptionList = typeof UsageReportSubscriptionListSchema.infer

export const DescribeUsageReportSubscriptionsResultSchema = type({
  'UsageReportSubscriptions?': type(UsageReportSubscriptionListSchema).and(
    type('unknown').describe('Information about the usage report subscription.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeUsageReportSubscriptionsResult =
  typeof DescribeUsageReportSubscriptionsResultSchema.infer

export const DescribeUsageReportSubscriptionsRequestSchema = type({
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeUsageReportSubscriptionsRequest =
  typeof DescribeUsageReportSubscriptionsRequestSchema.infer

export const DescribeUserStackAssociationsResultSchema = type({
  'UserStackAssociations?': type(UserStackAssociationListSchema).and(
    type('unknown').describe('The UserStackAssociation objects.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeUserStackAssociationsResult =
  typeof DescribeUserStackAssociationsResultSchema.infer

export const DescribeUserStackAssociationsRequestSchema = type({
  'StackName?': type(StringSchema).and(
    type('unknown').describe('The name of the stack that is associated with the user.'),
  ),
  'UserName?': type(UsernameSchema).and(
    type('unknown').describe(
      "<p>The email address of the user who is associated with the stack.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
    ),
  ),
  'AuthenticationType?': type(AuthenticationTypeSchema).and(
    type('unknown').describe(
      'The authentication type for the user who is associated with the stack. You must specify USERPOOL.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeUserStackAssociationsRequest =
  typeof DescribeUserStackAssociationsRequestSchema.infer

export const UserSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the user.')),
  'UserName?': type(UsernameSchema).and(
    type('unknown').describe(
      "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe('Specifies whether the user in the user pool is enabled.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The status of the user in the user pool. The status can be one of the following:</p> <ul> <li> <p>UNCONFIRMED – The user is created but not confirmed.</p> </li> <li> <p>CONFIRMED – The user is confirmed.</p> </li> <li> <p>ARCHIVED – The user is no longer active.</p> </li> <li> <p>COMPROMISED – The user is disabled because of a potential security threat.</p> </li> <li> <p>UNKNOWN – The user status is not known.</p> </li> </ul>',
    ),
  ),
  'FirstName?': type(UserAttributeValueSchema).and(
    type('unknown').describe('The first name, or given name, of the user.'),
  ),
  'LastName?': type(UserAttributeValueSchema).and(
    type('unknown').describe('The last name, or surname, of the user.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time the user was created in the user pool.'),
  ),
  AuthenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe('The authentication type for the user.'),
  ),
}).describe('Describes a user in the user pool.')

export type User = typeof UserSchema.infer

export const UserListSchema = type(UserSchema).array()

export type UserList = typeof UserListSchema.infer

export const DescribeUsersResultSchema = type({
  'Users?': type(UserListSchema).and(
    type('unknown').describe('Information about users in the user pool.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type DescribeUsersResult = typeof DescribeUsersResultSchema.infer

export const DescribeUsersRequestSchema = type({
  AuthenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe(
      'The authentication type for the users in the user pool to describe. You must specify USERPOOL.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type DescribeUsersRequest = typeof DescribeUsersRequestSchema.infer

export const DisableUserResultSchema = type({})

export type DisableUserResult = typeof DisableUserResultSchema.infer

export const DisableUserRequestSchema = type({
  UserName: type(UsernameSchema).and(
    type('unknown').describe(
      "<p>The email address of the user.</p> <note> <p>Users' email addresses are case-sensitive.</p> </note>",
    ),
  ),
  AuthenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe('The authentication type for the user. You must specify USERPOOL.'),
  ),
})

export type DisableUserRequest = typeof DisableUserRequestSchema.infer

export const DisassociateApplicationFleetResultSchema = type({})

export type DisassociateApplicationFleetResult =
  typeof DisassociateApplicationFleetResultSchema.infer

export const DisassociateApplicationFleetRequestSchema = type({
  FleetName: type(NameSchema).and(type('unknown').describe('The name of the fleet.')),
  ApplicationArn: type(ArnSchema).and(type('unknown').describe('The ARN of the application.')),
})

export type DisassociateApplicationFleetRequest =
  typeof DisassociateApplicationFleetRequestSchema.infer

export const DisassociateApplicationFromEntitlementResultSchema = type({})

export type DisassociateApplicationFromEntitlementResult =
  typeof DisassociateApplicationFromEntitlementResultSchema.infer

export const DisassociateApplicationFromEntitlementRequestSchema = type({
  StackName: type(NameSchema).and(
    type('unknown').describe('The name of the stack with which the entitlement is associated.'),
  ),
  EntitlementName: type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  ApplicationIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the application to remove from the entitlement.'),
  ),
})

export type DisassociateApplicationFromEntitlementRequest =
  typeof DisassociateApplicationFromEntitlementRequestSchema.infer

export const DisassociateFleetResultSchema = type({})

export type DisassociateFleetResult = typeof DisassociateFleetResultSchema.infer

export const DisassociateFleetRequestSchema = type({
  FleetName: type(StringSchema).and(type('unknown').describe('The name of the fleet.')),
  StackName: type(StringSchema).and(type('unknown').describe('The name of the stack.')),
})

export type DisassociateFleetRequest = typeof DisassociateFleetRequestSchema.infer

export const EnableUserResultSchema = type({})

export type EnableUserResult = typeof EnableUserResultSchema.infer

export const EnableUserRequestSchema = type({
  UserName: type(UsernameSchema).and(
    type('unknown').describe(
      '<p>The email address of the user.</p> <note> <p>Users\' email addresses are case-sensitive. During login, if they specify an email address that doesn\'t use the same capitalization as the email address specified when their user pool account was created, a "user does not exist" error message displays. </p> </note>',
    ),
  ),
  AuthenticationType: type(AuthenticationTypeSchema).and(
    type('unknown').describe('The authentication type for the user. You must specify USERPOOL.'),
  ),
})

export type EnableUserRequest = typeof EnableUserRequestSchema.infer

export const ExpireSessionResultSchema = type({})

export type ExpireSessionResult = typeof ExpireSessionResultSchema.infer

export const ExpireSessionRequestSchema = type({
  SessionId: type(StringSchema).and(
    type('unknown').describe('The identifier of the streaming session.'),
  ),
})

export type ExpireSessionRequest = typeof ExpireSessionRequestSchema.infer

export const ListAssociatedFleetsResultSchema = type({
  'Names?': type(StringListSchema).and(type('unknown').describe('The name of the fleet.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListAssociatedFleetsResult = typeof ListAssociatedFleetsResultSchema.infer

export const ListAssociatedFleetsRequestSchema = type({
  StackName: type(StringSchema).and(type('unknown').describe('The name of the stack.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListAssociatedFleetsRequest = typeof ListAssociatedFleetsRequestSchema.infer

export const ListAssociatedStacksResultSchema = type({
  'Names?': type(StringListSchema).and(type('unknown').describe('The name of the stack.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListAssociatedStacksResult = typeof ListAssociatedStacksResultSchema.infer

export const ListAssociatedStacksRequestSchema = type({
  FleetName: type(StringSchema).and(type('unknown').describe('The name of the fleet.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListAssociatedStacksRequest = typeof ListAssociatedStacksRequestSchema.infer

export const EntitledApplicationSchema = type({
  ApplicationIdentifier: type(StringSchema).and(
    type('unknown').describe('The identifier of the application.'),
  ),
}).describe(
  'The application associated to an entitlement. Access is controlled based on user attributes.',
)

export type EntitledApplication = typeof EntitledApplicationSchema.infer

export const EntitledApplicationListSchema = type(EntitledApplicationSchema).array()

export type EntitledApplicationList = typeof EntitledApplicationListSchema.infer

export const ListEntitledApplicationsResultSchema = type({
  'EntitledApplications?': type(EntitledApplicationListSchema).and(
    type('unknown').describe('The entitled applications.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
})

export type ListEntitledApplicationsResult = typeof ListEntitledApplicationsResultSchema.infer

export const ListEntitledApplicationsRequestSchema = type({
  StackName: type(NameSchema).and(
    type('unknown').describe('The name of the stack with which the entitlement is associated.'),
  ),
  EntitlementName: type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation.',
    ),
  ),
  'MaxResults?': type(IntegerSchema).and(
    type('unknown').describe('The maximum size of each page of results.'),
  ),
})

export type ListEntitledApplicationsRequest = typeof ListEntitledApplicationsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(type('unknown').describe('The information about the tags.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartFleetResultSchema = type({})

export type StartFleetResult = typeof StartFleetResultSchema.infer

export const StartFleetRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the fleet.')),
})

export type StartFleetRequest = typeof StartFleetRequestSchema.infer

export const StartImageBuilderResultSchema = type({
  'ImageBuilder?': type(ImageBuilderSchema).and(
    type('unknown').describe('Information about the image builder.'),
  ),
})

export type StartImageBuilderResult = typeof StartImageBuilderResultSchema.infer

export const StartImageBuilderRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the image builder.')),
  'AppstreamAgentVersion?': type(AppstreamAgentVersionSchema).and(
    type('unknown').describe(
      'The version of the AppStream 2.0 agent to use for this image builder. To use the latest version of the AppStream 2.0 agent, specify [LATEST]. ',
    ),
  ),
})

export type StartImageBuilderRequest = typeof StartImageBuilderRequestSchema.infer

export const StopFleetResultSchema = type({})

export type StopFleetResult = typeof StopFleetResultSchema.infer

export const StopFleetRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the fleet.')),
})

export type StopFleetRequest = typeof StopFleetRequestSchema.infer

export const StopImageBuilderResultSchema = type({
  'ImageBuilder?': type(ImageBuilderSchema).and(
    type('unknown').describe('Information about the image builder.'),
  ),
})

export type StopImageBuilderResult = typeof StopImageBuilderResultSchema.infer

export const StopImageBuilderRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('The name of the image builder.')),
})

export type StopImageBuilderRequest = typeof StopImageBuilderRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      '<p>The tags to associate. A tag is a key-value pair, and the value is optional. For example, Environment=Test. If you do not specify a value, Environment=. </p> <p>If you do not specify a value, the value is set to an empty string.</p> <p>Generally allowed characters are: letters, numbers, and spaces representable in UTF-8, and the following special characters: </p> <p>_ . : / = + \\ - @</p>',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(^(?!aws:).[\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('The tag keys for the tags to disassociate.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationResultSchema = type({ 'Application?': ApplicationSchema })

export type UpdateApplicationResult = typeof UpdateApplicationResultSchema.infer

export const ApplicationAttributeSchema = type("'LAUNCH_PARAMETERS' | 'WORKING_DIRECTORY'")

export type ApplicationAttribute = typeof ApplicationAttributeSchema.infer

export const ApplicationAttributesSchema = type(type(ApplicationAttributeSchema).array()).and(
  type('unknown[] <= 2'),
)

export type ApplicationAttributes = typeof ApplicationAttributesSchema.infer

export const UpdateApplicationRequestSchema = type({
  Name: type(NameSchema).and(
    type('unknown').describe(
      'The name of the application. This name is visible to users when display name is not specified.',
    ),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The display name of the application. This name is visible to users in the application catalog.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  'IconS3Location?': type(S3LocationSchema).and(
    type('unknown').describe('The icon S3 location of the application.'),
  ),
  'LaunchPath?': type(StringSchema).and(
    type('unknown').describe('The launch path of the application.'),
  ),
  'WorkingDirectory?': type(StringSchema).and(
    type('unknown').describe('The working directory of the application.'),
  ),
  'LaunchParameters?': type(StringSchema).and(
    type('unknown').describe('The launch parameters of the application.'),
  ),
  'AppBlockArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the app block.')),
  'AttributesToDelete?': type(ApplicationAttributesSchema).and(
    type('unknown').describe('The attributes to delete for an application.'),
  ),
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const UpdateDirectoryConfigResultSchema = type({
  'DirectoryConfig?': type(DirectoryConfigSchema).and(
    type('unknown').describe('Information about the Directory Config object.'),
  ),
})

export type UpdateDirectoryConfigResult = typeof UpdateDirectoryConfigResultSchema.infer

export const UpdateDirectoryConfigRequestSchema = type({
  DirectoryName: type(DirectoryNameSchema).and(
    type('unknown').describe('The name of the Directory Config object.'),
  ),
  'OrganizationalUnitDistinguishedNames?': type(OrganizationalUnitDistinguishedNamesListSchema).and(
    type('unknown').describe(
      'The distinguished names of the organizational units for computer accounts.',
    ),
  ),
  'ServiceAccountCredentials?': type(ServiceAccountCredentialsSchema).and(
    type('unknown').describe(
      'The credentials for the service account used by the fleet or image builder to connect to the directory.',
    ),
  ),
  'CertificateBasedAuthProperties?': type(CertificateBasedAuthPropertiesSchema).and(
    type('unknown').describe(
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
    ),
  ),
})

export type UpdateDirectoryConfigRequest = typeof UpdateDirectoryConfigRequestSchema.infer

export const UpdateEntitlementResultSchema = type({
  'Entitlement?': type(EntitlementSchema).and(type('unknown').describe('The entitlement.')),
})

export type UpdateEntitlementResult = typeof UpdateEntitlementResultSchema.infer

export const UpdateEntitlementRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the entitlement.')),
  StackName: type(NameSchema).and(
    type('unknown').describe('The name of the stack with which the entitlement is associated.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the entitlement.'),
  ),
  'AppVisibility?': type(AppVisibilitySchema).and(
    type('unknown').describe('Specifies whether all or only selected apps are entitled.'),
  ),
  'Attributes?': type(EntitlementAttributeListSchema).and(
    type('unknown').describe('The attributes of the entitlement.'),
  ),
})

export type UpdateEntitlementRequest = typeof UpdateEntitlementRequestSchema.infer

export const UpdateFleetResultSchema = type({
  'Fleet?': type(FleetSchema).and(type('unknown').describe('Information about the fleet.')),
})

export type UpdateFleetResult = typeof UpdateFleetResultSchema.infer

export const FleetAttributeSchema = type(
  "'VPC_CONFIGURATION' | 'VPC_CONFIGURATION_SECURITY_GROUP_IDS' | 'DOMAIN_JOIN_INFO' | 'IAM_ROLE_ARN' | 'USB_DEVICE_FILTER_STRINGS' | 'SESSION_SCRIPT_S3_LOCATION'",
).describe('The fleet attribute.')

export type FleetAttribute = typeof FleetAttributeSchema.infer

export const FleetAttributesSchema = type(FleetAttributeSchema)
  .array()
  .describe('The fleet attributes.')

export type FleetAttributes = typeof FleetAttributesSchema.infer

export const UpdateFleetRequestSchema = type({
  'ImageName?': type(StringSchema).and(
    type('unknown').describe('The name of the image used to create the fleet.'),
  ),
  'ImageArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the public, private, or shared image to use.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('A unique name for the fleet.')),
  'InstanceType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The instance type to use when launching fleet instances. The following instance types are available:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> <li> <p>stream.compute.large</p> </li> <li> <p>stream.compute.xlarge</p> </li> <li> <p>stream.compute.2xlarge</p> </li> <li> <p>stream.compute.4xlarge</p> </li> <li> <p>stream.compute.8xlarge</p> </li> <li> <p>stream.memory.large</p> </li> <li> <p>stream.memory.xlarge</p> </li> <li> <p>stream.memory.2xlarge</p> </li> <li> <p>stream.memory.4xlarge</p> </li> <li> <p>stream.memory.8xlarge</p> </li> <li> <p>stream.memory.z1d.large</p> </li> <li> <p>stream.memory.z1d.xlarge</p> </li> <li> <p>stream.memory.z1d.2xlarge</p> </li> <li> <p>stream.memory.z1d.3xlarge</p> </li> <li> <p>stream.memory.z1d.6xlarge</p> </li> <li> <p>stream.memory.z1d.12xlarge</p> </li> <li> <p>stream.graphics-design.large</p> </li> <li> <p>stream.graphics-design.xlarge</p> </li> <li> <p>stream.graphics-design.2xlarge</p> </li> <li> <p>stream.graphics-design.4xlarge</p> </li> <li> <p>stream.graphics-desktop.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.xlarge</p> </li> <li> <p>stream.graphics.g4dn.2xlarge</p> </li> <li> <p>stream.graphics.g4dn.4xlarge</p> </li> <li> <p>stream.graphics.g4dn.8xlarge</p> </li> <li> <p>stream.graphics.g4dn.12xlarge</p> </li> <li> <p>stream.graphics.g4dn.16xlarge</p> </li> <li> <p>stream.graphics-pro.4xlarge</p> </li> <li> <p>stream.graphics-pro.8xlarge</p> </li> <li> <p>stream.graphics-pro.16xlarge</p> </li> </ul> <p>The following instance types are available for Elastic fleets:</p> <ul> <li> <p>stream.standard.small</p> </li> <li> <p>stream.standard.medium</p> </li> <li> <p>stream.standard.large</p> </li> <li> <p>stream.standard.xlarge</p> </li> <li> <p>stream.standard.2xlarge</p> </li> </ul>',
    ),
  ),
  'ComputeCapacity?': type(ComputeCapacitySchema).and(
    type('unknown').describe(
      'The desired capacity for the fleet. This is not allowed for Elastic fleets.',
    ),
  ),
  'VpcConfig?': type(VpcConfigSchema).and(
    type('unknown').describe(
      'The VPC configuration for the fleet. This is required for Elastic fleets, but not required for other fleet types. Elastic fleets require that you specify at least two subnets in different availability zones. ',
    ),
  ),
  'MaxUserDurationInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time that a streaming session can remain active, in seconds. If users are still connected to a streaming instance five minutes before this limit is reached, they are prompted to save any open documents before being disconnected. After this time elapses, the instance is terminated and replaced by a new instance.</p> <p>Specify a value between 600 and 360000.</p>',
    ),
  ),
  'DisconnectTimeoutInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The amount of time that a streaming session remains active after users disconnect. If users try to reconnect to the streaming session after a disconnection or network interruption within this time interval, they are connected to their previous session. Otherwise, they are connected to a new session with a new streaming instance. </p> <p>Specify a value between 60 and 360000.</p>',
    ),
  ),
  'DeleteVpcConfig?': type(BooleanSchema).and(
    type('unknown').describe('Deletes the VPC association for the specified fleet.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description to display.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The fleet name to display.'),
  ),
  'EnableDefaultInternetAccess?': type(BooleanObjectSchema).and(
    type('unknown').describe('Enables or disables default internet access for the fleet.'),
  ),
  'DomainJoinInfo?': type(DomainJoinInfoSchema).and(
    type('unknown').describe(
      'The name of the directory and organizational unit (OU) to use to join the fleet to a Microsoft Active Directory domain. ',
    ),
  ),
  'IdleDisconnectTimeoutInSeconds?': type(IntegerSchema).and(
    type('unknown').describe(
      "<p>The amount of time that users can be idle (inactive) before they are disconnected from their streaming session and the <code>DisconnectTimeoutInSeconds</code> time interval begins. Users are notified before they are disconnected due to inactivity. If users try to reconnect to the streaming session before the time interval specified in <code>DisconnectTimeoutInSeconds</code> elapses, they are connected to their previous session. Users are considered idle when they stop providing keyboard or mouse input during their streaming session. File uploads and downloads, audio in, audio out, and pixels changing do not qualify as user activity. If users continue to be idle after the time interval in <code>IdleDisconnectTimeoutInSeconds</code> elapses, they are disconnected. </p> <p>To prevent users from being disconnected due to inactivity, specify a value of 0. Otherwise, specify a value between 60 and 3600. The default value is 0.</p> <note> <p>If you enable this feature, we recommend that you specify a value that corresponds exactly to a whole number of minutes (for example, 60, 120, and 180). If you don't do this, the value is rounded to the nearest minute. For example, if you specify a value of 70, users are disconnected after 1 minute of inactivity. If you specify a value that is at the midpoint between two different minutes, the value is rounded up. For example, if you specify a value of 90, users are disconnected after 2 minutes of inactivity. </p> </note>",
    ),
  ),
  'AttributesToDelete?': type(FleetAttributesSchema).and(
    type('unknown').describe('The fleet attributes to delete.'),
  ),
  'IamRoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the IAM role to apply to the fleet. To assume a role, a fleet instance calls the AWS Security Token Service (STS) <code>AssumeRole</code> API operation and passes the ARN of the role to use. The operation creates a new session with temporary credentials. AppStream 2.0 retrieves the temporary credentials and creates the <b>appstream_machine_role</b> credential profile on the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/using-iam-roles-to-grant-permissions-to-applications-scripts-streaming-instances.html">Using an IAM Role to Grant Permissions to Applications and Scripts Running on AppStream 2.0 Streaming Instances</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
    ),
  ),
  'StreamView?': type(StreamViewSchema).and(
    type('unknown').describe(
      '<p>The AppStream 2.0 view that is displayed to your users when they stream from the fleet. When <code>APP</code> is specified, only the windows of applications opened by users display. When <code>DESKTOP</code> is specified, the standard desktop that is provided by the operating system displays.</p> <p>The default value is <code>APP</code>.</p>',
    ),
  ),
  'Platform?': type(PlatformTypeSchema).and(
    type('unknown').describe(
      'The platform of the fleet. WINDOWS_SERVER_2019 and AMAZON_LINUX2 are supported for Elastic fleets. ',
    ),
  ),
  'MaxConcurrentSessions?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of concurrent sessions for a fleet.'),
  ),
  'UsbDeviceFilterStrings?': type(UsbDeviceFilterStringsSchema).and(
    type('unknown').describe(
      'The USB device filter strings that specify which USB devices a user can redirect to the fleet streaming session, when using the Windows native client. This is allowed but not required for Elastic fleets.',
    ),
  ),
  'SessionScriptS3Location?': type(S3LocationSchema).and(
    type('unknown').describe(
      'The S3 location of the session scripts configuration zip file. This only applies to Elastic fleets. ',
    ),
  ),
})

export type UpdateFleetRequest = typeof UpdateFleetRequestSchema.infer

export const UpdateImagePermissionsResultSchema = type({})

export type UpdateImagePermissionsResult = typeof UpdateImagePermissionsResultSchema.infer

export const UpdateImagePermissionsRequestSchema = type({
  Name: type(NameSchema).and(type('unknown').describe('The name of the private image.')),
  SharedAccountId: type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit identifier of the AWS account for which you want add or update image permissions.',
    ),
  ),
  ImagePermissions: type(ImagePermissionsSchema).and(
    type('unknown').describe('The permissions for the image.'),
  ),
})

export type UpdateImagePermissionsRequest = typeof UpdateImagePermissionsRequestSchema.infer

export const UpdateStackResultSchema = type({
  'Stack?': type(StackSchema).and(type('unknown').describe('Information about the stack.')),
})

export type UpdateStackResult = typeof UpdateStackResultSchema.infer

export const StackAttributeSchema = type(
  "'STORAGE_CONNECTORS' | 'STORAGE_CONNECTOR_HOMEFOLDERS' | 'STORAGE_CONNECTOR_GOOGLE_DRIVE' | 'STORAGE_CONNECTOR_ONE_DRIVE' | 'REDIRECT_URL' | 'FEEDBACK_URL' | 'THEME_NAME' | 'USER_SETTINGS' | 'EMBED_HOST_DOMAINS' | 'IAM_ROLE_ARN' | 'ACCESS_ENDPOINTS' | 'STREAMING_EXPERIENCE_SETTINGS'",
)

export type StackAttribute = typeof StackAttributeSchema.infer

export const StackAttributesSchema = type(StackAttributeSchema).array()

export type StackAttributes = typeof StackAttributesSchema.infer

export const UpdateStackRequestSchema = type({
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The stack name to display.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description to display.'),
  ),
  Name: type(StringSchema).and(type('unknown').describe('The name of the stack.')),
  'StorageConnectors?': type(StorageConnectorListSchema).and(
    type('unknown').describe('The storage connectors to enable.'),
  ),
  'DeleteStorageConnectors?': type(BooleanSchema).and(
    type('unknown').describe('Deletes the storage connectors currently enabled for the stack.'),
  ),
  'RedirectURL?': type(RedirectURLSchema).and(
    type('unknown').describe(
      'The URL that users are redirected to after their streaming session ends.',
    ),
  ),
  'FeedbackURL?': type(FeedbackURLSchema).and(
    type('unknown').describe(
      'The URL that users are redirected to after they choose the Send Feedback link. If no URL is specified, no Send Feedback link is displayed.',
    ),
  ),
  'AttributesToDelete?': type(StackAttributesSchema).and(
    type('unknown').describe('The stack attributes to delete.'),
  ),
  'UserSettings?': type(UserSettingListSchema).and(
    type('unknown').describe(
      'The actions that are enabled or disabled for users during their streaming sessions. By default, these actions are enabled.',
    ),
  ),
  'ApplicationSettings?': type(ApplicationSettingsSchema).and(
    type('unknown').describe(
      'The persistent application settings for users of a stack. When these settings are enabled, changes that users make to applications and Windows settings are automatically saved after each session and applied to the next session.',
    ),
  ),
  'AccessEndpoints?': type(AccessEndpointListSchema).and(
    type('unknown').describe(
      'The list of interface VPC endpoint (interface endpoint) objects. Users of the stack can connect to AppStream 2.0 only through the specified endpoints.',
    ),
  ),
  'EmbedHostDomains?': type(EmbedHostDomainsSchema).and(
    type('unknown').describe(
      'The domains where AppStream 2.0 streaming sessions can be embedded in an iframe. You must approve the domains that you want to host embedded AppStream 2.0 streaming sessions. ',
    ),
  ),
  'StreamingExperienceSettings?': type(StreamingExperienceSettingsSchema).and(
    type('unknown').describe(
      'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
    ),
  ),
})

export type UpdateStackRequest = typeof UpdateStackRequestSchema.infer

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

export const postXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.AssociateApplicationFleet'",
    })['~standard'],
  },
  json: { '~standard': AssociateApplicationFleetRequestSchema['~standard'] },
  response: { '~standard': AssociateApplicationFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.AssociateApplicationToEntitlement'",
      })['~standard'],
    },
    json: { '~standard': AssociateApplicationToEntitlementRequestSchema['~standard'] },
    response: { '~standard': AssociateApplicationToEntitlementResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceAssociateFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.AssociateFleet'",
    })['~standard'],
  },
  json: { '~standard': AssociateFleetRequestSchema['~standard'] },
  response: { '~standard': AssociateFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.BatchAssociateUserStack'",
    })['~standard'],
  },
  json: { '~standard': BatchAssociateUserStackRequestSchema['~standard'] },
  response: { '~standard': BatchAssociateUserStackResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.BatchDisassociateUserStack'",
      })['~standard'],
    },
    json: { '~standard': BatchDisassociateUserStackRequestSchema['~standard'] },
    response: { '~standard': BatchDisassociateUserStackResultSchema['~standard'] },
  },
)

export const postXAmzTargetPhotonAdminProxyServiceCopyImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CopyImage'",
    })['~standard'],
  },
  json: { '~standard': CopyImageRequestSchema['~standard'] },
  response: { '~standard': CopyImageResponseSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateAppBlockHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateAppBlock'",
    })['~standard'],
  },
  json: { '~standard': CreateAppBlockRequestSchema['~standard'] },
  response: { '~standard': CreateAppBlockResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateApplication'",
    })['~standard'],
  },
  json: { '~standard': CreateApplicationRequestSchema['~standard'] },
  response: { '~standard': CreateApplicationResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateDirectoryConfig'",
    })['~standard'],
  },
  json: { '~standard': CreateDirectoryConfigRequestSchema['~standard'] },
  response: { '~standard': CreateDirectoryConfigResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateEntitlementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateEntitlement'",
    })['~standard'],
  },
  json: { '~standard': CreateEntitlementRequestSchema['~standard'] },
  response: { '~standard': CreateEntitlementResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateFleet'",
    })['~standard'],
  },
  json: { '~standard': CreateFleetRequestSchema['~standard'] },
  response: { '~standard': CreateFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateImageBuilder'",
    })['~standard'],
  },
  json: { '~standard': CreateImageBuilderRequestSchema['~standard'] },
  response: { '~standard': CreateImageBuilderResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.CreateImageBuilderStreamingURL'",
      })['~standard'],
    },
    json: { '~standard': CreateImageBuilderStreamingURLRequestSchema['~standard'] },
    response: { '~standard': CreateImageBuilderStreamingURLResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceCreateStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateStack'",
    })['~standard'],
  },
  json: { '~standard': CreateStackRequestSchema['~standard'] },
  response: { '~standard': CreateStackResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateStreamingURLHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateStreamingURL'",
    })['~standard'],
  },
  json: { '~standard': CreateStreamingURLRequestSchema['~standard'] },
  response: { '~standard': CreateStreamingURLResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateUpdatedImage'",
    })['~standard'],
  },
  json: { '~standard': CreateUpdatedImageRequestSchema['~standard'] },
  response: { '~standard': CreateUpdatedImageResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.CreateUsageReportSubscription'",
      })['~standard'],
    },
    json: { '~standard': CreateUsageReportSubscriptionRequestSchema['~standard'] },
    response: { '~standard': CreateUsageReportSubscriptionResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceCreateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.CreateUser'",
    })['~standard'],
  },
  json: { '~standard': CreateUserRequestSchema['~standard'] },
  response: { '~standard': CreateUserResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteAppBlockHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteAppBlock'",
    })['~standard'],
  },
  json: { '~standard': DeleteAppBlockRequestSchema['~standard'] },
  response: { '~standard': DeleteAppBlockResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteApplication'",
    })['~standard'],
  },
  json: { '~standard': DeleteApplicationRequestSchema['~standard'] },
  response: { '~standard': DeleteApplicationResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteDirectoryConfig'",
    })['~standard'],
  },
  json: { '~standard': DeleteDirectoryConfigRequestSchema['~standard'] },
  response: { '~standard': DeleteDirectoryConfigResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteEntitlementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteEntitlement'",
    })['~standard'],
  },
  json: { '~standard': DeleteEntitlementRequestSchema['~standard'] },
  response: { '~standard': DeleteEntitlementResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteFleet'",
    })['~standard'],
  },
  json: { '~standard': DeleteFleetRequestSchema['~standard'] },
  response: { '~standard': DeleteFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteImageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteImage'",
    })['~standard'],
  },
  json: { '~standard': DeleteImageRequestSchema['~standard'] },
  response: { '~standard': DeleteImageResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteImageBuilder'",
    })['~standard'],
  },
  json: { '~standard': DeleteImageBuilderRequestSchema['~standard'] },
  response: { '~standard': DeleteImageBuilderResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteImagePermissions'",
    })['~standard'],
  },
  json: { '~standard': DeleteImagePermissionsRequestSchema['~standard'] },
  response: { '~standard': DeleteImagePermissionsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteStack'",
    })['~standard'],
  },
  json: { '~standard': DeleteStackRequestSchema['~standard'] },
  response: { '~standard': DeleteStackResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.DeleteUsageReportSubscription'",
      })['~standard'],
    },
    json: { '~standard': DeleteUsageReportSubscriptionRequestSchema['~standard'] },
    response: { '~standard': DeleteUsageReportSubscriptionResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DeleteUser'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserRequestSchema['~standard'] },
  response: { '~standard': DeleteUserResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeAppBlocks'",
    })['~standard'],
  },
  json: { '~standard': DescribeAppBlocksRequestSchema['~standard'] },
  response: { '~standard': DescribeAppBlocksResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.DescribeApplicationFleetAssociations'",
      })['~standard'],
    },
    json: { '~standard': DescribeApplicationFleetAssociationsRequestSchema['~standard'] },
    response: { '~standard': DescribeApplicationFleetAssociationsResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceDescribeApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeApplications'",
    })['~standard'],
  },
  json: { '~standard': DescribeApplicationsRequestSchema['~standard'] },
  response: { '~standard': DescribeApplicationsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeDirectoryConfigs'",
    })['~standard'],
  },
  json: { '~standard': DescribeDirectoryConfigsRequestSchema['~standard'] },
  response: { '~standard': DescribeDirectoryConfigsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeEntitlements'",
    })['~standard'],
  },
  json: { '~standard': DescribeEntitlementsRequestSchema['~standard'] },
  response: { '~standard': DescribeEntitlementsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeFleetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeFleets'",
    })['~standard'],
  },
  json: { '~standard': DescribeFleetsRequestSchema['~standard'] },
  response: { '~standard': DescribeFleetsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeImageBuilders'",
    })['~standard'],
  },
  json: { '~standard': DescribeImageBuildersRequestSchema['~standard'] },
  response: { '~standard': DescribeImageBuildersResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeImagePermissions'",
    })['~standard'],
  },
  json: { '~standard': DescribeImagePermissionsRequestSchema['~standard'] },
  response: { '~standard': DescribeImagePermissionsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeImagesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeImages'",
    })['~standard'],
  },
  json: { '~standard': DescribeImagesRequestSchema['~standard'] },
  response: { '~standard': DescribeImagesResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeSessionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeSessions'",
    })['~standard'],
  },
  json: { '~standard': DescribeSessionsRequestSchema['~standard'] },
  response: { '~standard': DescribeSessionsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeStacksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeStacks'",
    })['~standard'],
  },
  json: { '~standard': DescribeStacksRequestSchema['~standard'] },
  response: { '~standard': DescribeStacksResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.DescribeUsageReportSubscriptions'",
      })['~standard'],
    },
    json: { '~standard': DescribeUsageReportSubscriptionsRequestSchema['~standard'] },
    response: { '~standard': DescribeUsageReportSubscriptionsResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.DescribeUserStackAssociations'",
      })['~standard'],
    },
    json: { '~standard': DescribeUserStackAssociationsRequestSchema['~standard'] },
    response: { '~standard': DescribeUserStackAssociationsResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceDescribeUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DescribeUsers'",
    })['~standard'],
  },
  json: { '~standard': DescribeUsersRequestSchema['~standard'] },
  response: { '~standard': DescribeUsersResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDisableUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DisableUser'",
    })['~standard'],
  },
  json: { '~standard': DisableUserRequestSchema['~standard'] },
  response: { '~standard': DisableUserResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.DisassociateApplicationFleet'",
      })['~standard'],
    },
    json: { '~standard': DisassociateApplicationFleetRequestSchema['~standard'] },
    response: { '~standard': DisassociateApplicationFleetResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'PhotonAdminProxyService.DisassociateApplicationFromEntitlement'",
      })['~standard'],
    },
    json: { '~standard': DisassociateApplicationFromEntitlementRequestSchema['~standard'] },
    response: { '~standard': DisassociateApplicationFromEntitlementResultSchema['~standard'] },
  })

export const postXAmzTargetPhotonAdminProxyServiceDisassociateFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.DisassociateFleet'",
    })['~standard'],
  },
  json: { '~standard': DisassociateFleetRequestSchema['~standard'] },
  response: { '~standard': DisassociateFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceEnableUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.EnableUser'",
    })['~standard'],
  },
  json: { '~standard': EnableUserRequestSchema['~standard'] },
  response: { '~standard': EnableUserResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceExpireSessionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.ExpireSession'",
    })['~standard'],
  },
  json: { '~standard': ExpireSessionRequestSchema['~standard'] },
  response: { '~standard': ExpireSessionResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.ListAssociatedFleets'",
    })['~standard'],
  },
  json: { '~standard': ListAssociatedFleetsRequestSchema['~standard'] },
  response: { '~standard': ListAssociatedFleetsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceListAssociatedStacksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.ListAssociatedStacks'",
    })['~standard'],
  },
  json: { '~standard': ListAssociatedStacksRequestSchema['~standard'] },
  response: { '~standard': ListAssociatedStacksResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.ListEntitledApplications'",
    })['~standard'],
  },
  json: { '~standard': ListEntitledApplicationsRequestSchema['~standard'] },
  response: { '~standard': ListEntitledApplicationsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceStartFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.StartFleet'",
    })['~standard'],
  },
  json: { '~standard': StartFleetRequestSchema['~standard'] },
  response: { '~standard': StartFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceStartImageBuilderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.StartImageBuilder'",
    })['~standard'],
  },
  json: { '~standard': StartImageBuilderRequestSchema['~standard'] },
  response: { '~standard': StartImageBuilderResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceStopFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.StopFleet'",
    })['~standard'],
  },
  json: { '~standard': StopFleetRequestSchema['~standard'] },
  response: { '~standard': StopFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceStopImageBuilderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.StopImageBuilder'",
    })['~standard'],
  },
  json: { '~standard': StopImageBuilderRequestSchema['~standard'] },
  response: { '~standard': StopImageBuilderResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceUpdateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.UpdateApplication'",
    })['~standard'],
  },
  json: { '~standard': UpdateApplicationRequestSchema['~standard'] },
  response: { '~standard': UpdateApplicationResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.UpdateDirectoryConfig'",
    })['~standard'],
  },
  json: { '~standard': UpdateDirectoryConfigRequestSchema['~standard'] },
  response: { '~standard': UpdateDirectoryConfigResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceUpdateEntitlementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.UpdateEntitlement'",
    })['~standard'],
  },
  json: { '~standard': UpdateEntitlementRequestSchema['~standard'] },
  response: { '~standard': UpdateEntitlementResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceUpdateFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.UpdateFleet'",
    })['~standard'],
  },
  json: { '~standard': UpdateFleetRequestSchema['~standard'] },
  response: { '~standard': UpdateFleetResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.UpdateImagePermissions'",
    })['~standard'],
  },
  json: { '~standard': UpdateImagePermissionsRequestSchema['~standard'] },
  response: { '~standard': UpdateImagePermissionsResultSchema['~standard'] },
})

export const postXAmzTargetPhotonAdminProxyServiceUpdateStackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.UpdateStack'",
    })['~standard'],
  },
  json: { '~standard': UpdateStackRequestSchema['~standard'] },
  response: { '~standard': UpdateStackResultSchema['~standard'] },
})
