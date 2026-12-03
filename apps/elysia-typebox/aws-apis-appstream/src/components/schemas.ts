import { t } from 'elysia'

export const StringSchema = t.String({ minLength: 1 })

export const ArnSchema = t.String({
  pattern:
    '^arn:aws(?:\\-cn|\\-iso\\-b|\\-iso|\\-us\\-gov)?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.\\\\-]{0,1023}$',
})

export const ApplicationFleetAssociationSchema = t.Object(
  {
    FleetName: t.Intersect([StringSchema, t.Unknown()]),
    ApplicationArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'Describes the application fleet association.' },
)

export const AssociateApplicationFleetResultSchema = t.Object({
  ApplicationFleetAssociation: t.Optional(
    t.Intersect([ApplicationFleetAssociationSchema, t.Unknown()]),
  ),
})

export const NameSchema = t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,100}$' })

export const AssociateApplicationFleetRequestSchema = t.Object(
  {
    FleetName: t.Intersect([NameSchema, t.Unknown()]),
    ApplicationArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'AssociateApplicationFleetRequest' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidParameterCombinationExceptionSchema = t.Unknown()

export const OperationNotPermittedExceptionSchema = t.Unknown()

export const AssociateApplicationToEntitlementResultSchema = t.Object({})

export const AssociateApplicationToEntitlementRequestSchema = t.Object(
  {
    StackName: t.Intersect([NameSchema, t.Unknown()]),
    EntitlementName: t.Intersect([NameSchema, t.Unknown()]),
    ApplicationIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AssociateApplicationToEntitlementRequest' },
)

export const EntitlementNotFoundExceptionSchema = t.Unknown()

export const AssociateFleetResultSchema = t.Object({})

export const AssociateFleetRequestSchema = t.Object(
  {
    FleetName: t.Intersect([StringSchema, t.Unknown()]),
    StackName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'AssociateFleetRequest' },
)

export const InvalidAccountStatusExceptionSchema = t.Unknown()

export const IncompatibleImageExceptionSchema = t.Unknown()

export const UsernameSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 128,
})

export const AuthenticationTypeSchema = t.UnionEnum(['API', 'SAML', 'USERPOOL', 'AWS_AD'], {
  default: undefined,
})

export const BooleanSchema = t.Boolean()

export const UserStackAssociationSchema = t.Object(
  {
    StackName: t.Intersect([StringSchema, t.Unknown()]),
    UserName: t.Intersect([UsernameSchema, t.Unknown()]),
    AuthenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
    SendEmailNotification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a user in the user pool and the associated stack.' },
)

export const UserStackAssociationErrorCodeSchema = t.UnionEnum(
  ['STACK_NOT_FOUND', 'USER_NAME_NOT_FOUND', 'DIRECTORY_NOT_FOUND', 'INTERNAL_ERROR'],
  { default: undefined },
)

export const UserStackAssociationErrorSchema = t.Object(
  {
    UserStackAssociation: t.Optional(t.Intersect([UserStackAssociationSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([UserStackAssociationErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the error that is returned when a user can’t be associated with or disassociated from a stack. ',
  },
)

export const UserStackAssociationErrorListSchema = t.Array(UserStackAssociationErrorSchema)

export const BatchAssociateUserStackResultSchema = t.Object({
  errors: t.Optional(t.Intersect([UserStackAssociationErrorListSchema, t.Unknown()])),
})

export const UserStackAssociationListSchema = t.Array(UserStackAssociationSchema, {
  minItems: 1,
  maxItems: 25,
})

export const BatchAssociateUserStackRequestSchema = t.Object(
  { UserStackAssociations: t.Intersect([UserStackAssociationListSchema, t.Unknown()]) },
  { title: 'BatchAssociateUserStackRequest' },
)

export const BatchDisassociateUserStackResultSchema = t.Object({
  errors: t.Optional(t.Intersect([UserStackAssociationErrorListSchema, t.Unknown()])),
})

export const BatchDisassociateUserStackRequestSchema = t.Object(
  { UserStackAssociations: t.Intersect([UserStackAssociationListSchema, t.Unknown()]) },
  { title: 'BatchDisassociateUserStackRequest' },
)

export const CopyImageResponseSchema = t.Object({
  DestinationImageName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
})

export const RegionNameSchema = t.String({ minLength: 1, maxLength: 32 })

export const DescriptionSchema = t.String({ maxLength: 256 })

export const CopyImageRequestSchema = t.Object(
  {
    SourceImageName: t.Intersect([NameSchema, t.Unknown()]),
    DestinationImageName: t.Intersect([NameSchema, t.Unknown()]),
    DestinationRegion: t.Intersect([RegionNameSchema, t.Unknown()]),
    DestinationImageDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'CopyImageRequest' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const ResourceNotAvailableExceptionSchema = t.Unknown()

export const S3BucketSchema = t.String({
  pattern: '^[0-9a-z\\.\\-]*(?<!\\.)$',
  minLength: 3,
  maxLength: 63,
})

export const S3KeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3LocationSchema = t.Object(
  {
    S3Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    S3Key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { description: 'Describes the S3 location.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ScriptDetailsSchema = t.Object(
  {
    ScriptS3Location: t.Intersect([S3LocationSchema, t.Unknown()]),
    ExecutablePath: t.Intersect([StringSchema, t.Unknown()]),
    ExecutableParameters: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TimeoutInSeconds: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Describes the details of the script.' },
)

export const TimestampSchema = t.Date()

export const AppBlockSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceS3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    SetupScriptDetails: t.Intersect([ScriptDetailsSchema, t.Unknown()]),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
  },
)

export const CreateAppBlockResultSchema = t.Object({
  AppBlock: t.Optional(t.Intersect([AppBlockSchema, t.Unknown()])),
})

export const DisplayNameSchema = t.String({ maxLength: 100 })

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagsSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const CreateAppBlockRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    SourceS3Location: t.Intersect([S3LocationSchema, t.Unknown()]),
    SetupScriptDetails: t.Intersect([ScriptDetailsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateAppBlockRequest' },
)

export const MetadataSchema = t.Record(t.String(), StringSchema)

export const PlatformTypeSchema = t.UnionEnum(
  ['WINDOWS', 'WINDOWS_SERVER_2016', 'WINDOWS_SERVER_2019', 'AMAZON_LINUX2'],
  { default: undefined },
)

export const PlatformsSchema = t.Array(PlatformTypeSchema, { maxItems: 4 })

export const StringListSchema = t.Array(StringSchema)

export const ApplicationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    IconURL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchParameters: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
    WorkingDirectory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AppBlockArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    IconS3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    Platforms: t.Optional(t.Intersect([PlatformsSchema, t.Unknown()])),
    InstanceFamilies: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes an application in the application catalog.' },
)

export const CreateApplicationResultSchema = t.Object({
  Application: t.Optional(ApplicationSchema),
})

export const CreateApplicationRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    IconS3Location: t.Intersect([S3LocationSchema, t.Unknown()]),
    LaunchPath: t.Intersect([StringSchema, t.Unknown()]),
    WorkingDirectory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchParameters: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platforms: t.Intersect([PlatformsSchema, t.Unknown()]),
    InstanceFamilies: t.Intersect([StringListSchema, t.Unknown()]),
    AppBlockArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const DirectoryNameSchema = t.String()

export const OrganizationalUnitDistinguishedNameSchema = t.String({ maxLength: 2000 })

export const OrganizationalUnitDistinguishedNamesListSchema = t.Array(
  OrganizationalUnitDistinguishedNameSchema,
)

export const AccountNameSchema = t.String({ minLength: 1 })

export const AccountPasswordSchema = t.String({ minLength: 1, maxLength: 127 })

export const ServiceAccountCredentialsSchema = t.Object(
  {
    AccountName: t.Intersect([AccountNameSchema, t.Unknown()]),
    AccountPassword: t.Intersect([AccountPasswordSchema, t.Unknown()]),
  },
  {
    description:
      'Describes the credentials for the service account used by the fleet or image builder to connect to the directory.',
  },
)

export const CertificateBasedAuthStatusSchema = t.UnionEnum(
  ['DISABLED', 'ENABLED', 'ENABLED_NO_DIRECTORY_LOGIN_FALLBACK'],
  { default: undefined },
)

export const CertificateBasedAuthPropertiesSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([CertificateBasedAuthStatusSchema, t.Unknown()])),
    CertificateAuthorityArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP) user identities to Active Directory domain-joined streaming instances. Fallback is turned on by default when certificate-based authentication is <b>Enabled</b> . Fallback allows users to log in using their AD domain password if certificate-based authentication is unsuccessful, or to unlock a desktop lock screen. <b>Enabled_no_directory_login_fallback</b> enables certificate-based authentication, but does not allow users to log in using their AD domain password. Users will be disconnected to re-authenticate using certificates.',
  },
)

export const DirectoryConfigSchema = t.Object(
  {
    DirectoryName: t.Intersect([DirectoryNameSchema, t.Unknown()]),
    OrganizationalUnitDistinguishedNames: t.Optional(
      t.Intersect([OrganizationalUnitDistinguishedNamesListSchema, t.Unknown()]),
    ),
    ServiceAccountCredentials: t.Optional(
      t.Intersect([ServiceAccountCredentialsSchema, t.Unknown()]),
    ),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CertificateBasedAuthProperties: t.Optional(
      t.Intersect([CertificateBasedAuthPropertiesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
  },
)

export const CreateDirectoryConfigResultSchema = t.Object({
  DirectoryConfig: t.Optional(t.Intersect([DirectoryConfigSchema, t.Unknown()])),
})

export const CreateDirectoryConfigRequestSchema = t.Object(
  {
    DirectoryName: t.Intersect([DirectoryNameSchema, t.Unknown()]),
    OrganizationalUnitDistinguishedNames: t.Intersect([
      OrganizationalUnitDistinguishedNamesListSchema,
      t.Unknown(),
    ]),
    ServiceAccountCredentials: t.Optional(
      t.Intersect([ServiceAccountCredentialsSchema, t.Unknown()]),
    ),
    CertificateBasedAuthProperties: t.Optional(
      t.Intersect([CertificateBasedAuthPropertiesSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateDirectoryConfigRequest' },
)

export const InvalidRoleExceptionSchema = t.Unknown()

export const AppVisibilitySchema = t.UnionEnum(['ALL', 'ASSOCIATED'], { default: undefined })

export const EntitlementAttributeSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'An attribute associated with an entitlement. Application entitlements work by matching a supported SAML 2.0 attribute name to a value when a user identity federates to an Amazon AppStream 2.0 SAML application.',
  },
)

export const EntitlementAttributeListSchema = t.Array(EntitlementAttributeSchema, { minItems: 1 })

export const EntitlementSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    StackName: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AppVisibility: t.Intersect([AppVisibilitySchema, t.Unknown()]),
    Attributes: t.Intersect([EntitlementAttributeListSchema, t.Unknown()]),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies an entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
  },
)

export const CreateEntitlementResultSchema = t.Object({
  Entitlement: t.Optional(t.Intersect([EntitlementSchema, t.Unknown()])),
})

export const CreateEntitlementRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    StackName: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AppVisibility: t.Intersect([AppVisibilitySchema, t.Unknown()]),
    Attributes: t.Intersect([EntitlementAttributeListSchema, t.Unknown()]),
  },
  { title: 'CreateEntitlementRequest' },
)

export const EntitlementAlreadyExistsExceptionSchema = t.Unknown()

export const FleetTypeSchema = t.UnionEnum(['ALWAYS_ON', 'ON_DEMAND', 'ELASTIC'], {
  default: undefined,
})

export const ComputeCapacityStatusSchema = t.Object(
  {
    Desired: t.Intersect([IntegerSchema, t.Unknown()]),
    Running: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InUse: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Available: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Describes the capacity status for a fleet.' },
)

export const FleetStateSchema = t.UnionEnum(['STARTING', 'RUNNING', 'STOPPING', 'STOPPED'], {
  default: undefined,
})

export const SubnetIdListSchema = t.Array(StringSchema, { description: 'The subnet identifiers.' })

export const SecurityGroupIdListSchema = t.Array(StringSchema, {
  maxItems: 5,
  description: 'The security group identifiers.',
})

export const VpcConfigSchema = t.Object(
  {
    SubnetIds: t.Optional(t.Intersect([SubnetIdListSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
  },
  { description: 'Describes VPC configuration information for fleets and image builders.' },
)

export const FleetErrorCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const FleetErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([FleetErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a fleet error.' },
)

export const FleetErrorsSchema = t.Array(FleetErrorSchema)

export const BooleanObjectSchema = t.Boolean()

export const DomainJoinInfoSchema = t.Object(
  {
    DirectoryName: t.Optional(t.Intersect([DirectoryNameSchema, t.Unknown()])),
    OrganizationalUnitDistinguishedName: t.Optional(
      t.Intersect([OrganizationalUnitDistinguishedNameSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
  },
)

export const StreamViewSchema = t.UnionEnum(['APP', 'DESKTOP'], { default: undefined })

export const UsbDeviceFilterStringSchema = t.String({
  pattern:
    '^((\\w*)\\s*(\\w*)\\s*\\,\\s*(\\w*)\\s*\\,\\s*\\*?(\\w*)\\s*\\,\\s*\\*?(\\w*)\\s*\\,\\s*\\*?\\d*\\s*\\,\\s*\\*?\\d*\\s*\\,\\s*[0-1]\\s*\\,\\s*[0-1]\\s*)$',
  minLength: 0,
  maxLength: 100,
})

export const UsbDeviceFilterStringsSchema = t.Array(UsbDeviceFilterStringSchema)

export const FleetSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    InstanceType: t.Intersect([StringSchema, t.Unknown()]),
    FleetType: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
    ComputeCapacityStatus: t.Intersect([ComputeCapacityStatusSchema, t.Unknown()]),
    MaxUserDurationInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DisconnectTimeoutInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    State: t.Intersect([FleetStateSchema, t.Unknown()]),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    FleetErrors: t.Optional(t.Intersect([FleetErrorsSchema, t.Unknown()])),
    EnableDefaultInternetAccess: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    DomainJoinInfo: t.Optional(t.Intersect([DomainJoinInfoSchema, t.Unknown()])),
    IdleDisconnectTimeoutInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    StreamView: t.Optional(t.Intersect([StreamViewSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformTypeSchema, t.Unknown()])),
    MaxConcurrentSessions: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UsbDeviceFilterStrings: t.Optional(t.Intersect([UsbDeviceFilterStringsSchema, t.Unknown()])),
    SessionScriptS3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  { description: 'Describes a fleet.' },
)

export const CreateFleetResultSchema = t.Object({
  Fleet: t.Optional(t.Intersect([FleetSchema, t.Unknown()])),
})

export const ComputeCapacitySchema = t.Object(
  { DesiredInstances: t.Intersect([IntegerSchema, t.Unknown()]) },
  { description: 'Describes the capacity for a fleet.' },
)

export const CreateFleetRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    ImageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    InstanceType: t.Intersect([StringSchema, t.Unknown()]),
    FleetType: t.Optional(t.Intersect([FleetTypeSchema, t.Unknown()])),
    ComputeCapacity: t.Optional(t.Intersect([ComputeCapacitySchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    MaxUserDurationInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DisconnectTimeoutInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    EnableDefaultInternetAccess: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    DomainJoinInfo: t.Optional(t.Intersect([DomainJoinInfoSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    IdleDisconnectTimeoutInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    StreamView: t.Optional(t.Intersect([StreamViewSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformTypeSchema, t.Unknown()])),
    MaxConcurrentSessions: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UsbDeviceFilterStrings: t.Optional(t.Intersect([UsbDeviceFilterStringsSchema, t.Unknown()])),
    SessionScriptS3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  { title: 'CreateFleetRequest' },
)

export const RequestLimitExceededExceptionSchema = t.Unknown()

export const ImageBuilderStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ImageBuilderStateChangeReasonCodeSchema = t.UnionEnum(
  ['INTERNAL_ERROR', 'IMAGE_UNAVAILABLE'],
  { default: undefined },
)

export const ImageBuilderStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ImageBuilderStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the reason why the last image builder state change occurred.' },
)

export const NetworkAccessConfigurationSchema = t.Object(
  {
    EniPrivateIpAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EniId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the network details of the fleet or image builder instance.' },
)

export const ResourceErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([FleetErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes a resource error.' },
)

export const ResourceErrorsSchema = t.Array(ResourceErrorSchema)

export const AppstreamAgentVersionSchema = t.String({ minLength: 1, maxLength: 100 })

export const AccessEndpointTypeSchema = t.Literal('STREAMING')

export const AccessEndpointSchema = t.Object(
  {
    EndpointType: t.Intersect([AccessEndpointTypeSchema, t.Unknown()]),
    VpceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an interface VPC endpoint (interface endpoint) that lets you create a private connection between the virtual private cloud (VPC) that you specify and AppStream 2.0. When you specify an interface endpoint for a stack, users of the stack can connect to AppStream 2.0 only through that endpoint. When you specify an interface endpoint for an image builder, administrators can connect to the image builder only through that endpoint.',
  },
)

export const AccessEndpointListSchema = t.Array(AccessEndpointSchema, { minItems: 1, maxItems: 4 })

export const ImageBuilderSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ImageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformTypeSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ImageBuilderStateSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([ImageBuilderStateChangeReasonSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EnableDefaultInternetAccess: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    DomainJoinInfo: t.Optional(t.Intersect([DomainJoinInfoSchema, t.Unknown()])),
    NetworkAccessConfiguration: t.Optional(NetworkAccessConfigurationSchema),
    ImageBuilderErrors: t.Optional(t.Intersect([ResourceErrorsSchema, t.Unknown()])),
    AppstreamAgentVersion: t.Optional(t.Intersect([AppstreamAgentVersionSchema, t.Unknown()])),
    AccessEndpoints: t.Optional(t.Intersect([AccessEndpointListSchema, t.Unknown()])),
  },
  { description: 'Describes a virtual machine that is used to create an image. ' },
)

export const CreateImageBuilderResultSchema = t.Object({
  ImageBuilder: t.Optional(t.Intersect([ImageBuilderSchema, t.Unknown()])),
})

export const CreateImageBuilderRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    ImageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    InstanceType: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    EnableDefaultInternetAccess: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    DomainJoinInfo: t.Optional(t.Intersect([DomainJoinInfoSchema, t.Unknown()])),
    AppstreamAgentVersion: t.Optional(t.Intersect([AppstreamAgentVersionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    AccessEndpoints: t.Optional(t.Intersect([AccessEndpointListSchema, t.Unknown()])),
  },
  { title: 'CreateImageBuilderRequest' },
)

export const CreateImageBuilderStreamingURLResultSchema = t.Object({
  StreamingURL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Expires: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const CreateImageBuilderStreamingURLRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Validity: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { title: 'CreateImageBuilderStreamingURLRequest' },
)

export const StorageConnectorTypeSchema = t.UnionEnum(
  ['HOMEFOLDERS', 'GOOGLE_DRIVE', 'ONE_DRIVE'],
  { description: 'The type of storage connector.', default: undefined },
)

export const ResourceIdentifierSchema = t.String({
  minLength: 1,
  maxLength: 2048,
  description: 'The ARN of the resource.',
})

export const DomainSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description: 'GSuite domain for GDrive integration.',
})

export const DomainListSchema = t.Array(DomainSchema, { maxItems: 50 })

export const StorageConnectorSchema = t.Object(
  {
    ConnectorType: t.Intersect([StorageConnectorTypeSchema, t.Unknown()]),
    ResourceIdentifier: t.Optional(t.Intersect([ResourceIdentifierSchema, t.Unknown()])),
    Domains: t.Optional(t.Intersect([DomainListSchema, t.Unknown()])),
  },
  { description: 'Describes a connector that enables persistent storage for users.' },
)

export const StorageConnectorListSchema = t.Array(StorageConnectorSchema, {
  description: 'The storage connectors.',
})

export const RedirectURLSchema = t.String({ maxLength: 1000 })

export const FeedbackURLSchema = t.String({ maxLength: 1000 })

export const StackErrorCodeSchema = t.UnionEnum(
  ['STORAGE_CONNECTOR_ERROR', 'INTERNAL_SERVICE_ERROR'],
  { default: undefined },
)

export const StackErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([StackErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a stack error.' },
)

export const StackErrorsSchema = t.Array(StackErrorSchema, { description: 'The stack errors.' })

export const ActionSchema = t.UnionEnum(
  [
    'CLIPBOARD_COPY_FROM_LOCAL_DEVICE',
    'CLIPBOARD_COPY_TO_LOCAL_DEVICE',
    'FILE_UPLOAD',
    'FILE_DOWNLOAD',
    'PRINTING_TO_LOCAL_DEVICE',
    'DOMAIN_PASSWORD_SIGNIN',
    'DOMAIN_SMART_CARD_SIGNIN',
  ],
  { default: undefined },
)

export const PermissionSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const UserSettingSchema = t.Object(
  {
    Action: t.Intersect([ActionSchema, t.Unknown()]),
    Permission: t.Intersect([PermissionSchema, t.Unknown()]),
  },
  {
    description:
      'Describes an action and whether the action is enabled or disabled for users during their streaming sessions.',
  },
)

export const UserSettingListSchema = t.Array(UserSettingSchema, { minItems: 1 })

export const SettingsGroupSchema = t.String({ maxLength: 100 })

export const ApplicationSettingsResponseSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SettingsGroup: t.Optional(t.Intersect([SettingsGroupSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the persistent application settings for users of a stack.' },
)

export const EmbedHostDomainSchema = t.String({
  pattern: '(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]',
  maxLength: 128,
  description:
    'Specifies a valid domain that can embed AppStream. Valid examples include: ["testorigin.tt--com", "testingorigin.com.us", "test.com.us"] Invalid examples include: ["test,com", ".com", "h*llo.com". ""]',
})

export const EmbedHostDomainsSchema = t.Array(EmbedHostDomainSchema, { minItems: 1, maxItems: 20 })

export const PreferredProtocolSchema = t.UnionEnum(['TCP', 'UDP'], { default: undefined })

export const StreamingExperienceSettingsSchema = t.Object(
  { PreferredProtocol: t.Optional(t.Intersect([PreferredProtocolSchema, t.Unknown()])) },
  {
    description:
      'The streaming protocol you want your stack to prefer. This can be UDP or TCP. Currently, UDP is only supported in the Windows native client.',
  },
)

export const StackSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StorageConnectors: t.Optional(t.Intersect([StorageConnectorListSchema, t.Unknown()])),
    RedirectURL: t.Optional(t.Intersect([RedirectURLSchema, t.Unknown()])),
    FeedbackURL: t.Optional(t.Intersect([FeedbackURLSchema, t.Unknown()])),
    StackErrors: t.Optional(t.Intersect([StackErrorsSchema, t.Unknown()])),
    UserSettings: t.Optional(t.Intersect([UserSettingListSchema, t.Unknown()])),
    ApplicationSettings: t.Optional(t.Intersect([ApplicationSettingsResponseSchema, t.Unknown()])),
    AccessEndpoints: t.Optional(t.Intersect([AccessEndpointListSchema, t.Unknown()])),
    EmbedHostDomains: t.Optional(t.Intersect([EmbedHostDomainsSchema, t.Unknown()])),
    StreamingExperienceSettings: t.Optional(
      t.Intersect([StreamingExperienceSettingsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a stack.' },
)

export const CreateStackResultSchema = t.Object({
  Stack: t.Optional(t.Intersect([StackSchema, t.Unknown()])),
})

export const ApplicationSettingsSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    SettingsGroup: t.Optional(t.Intersect([SettingsGroupSchema, t.Unknown()])),
  },
  { description: 'The persistent application settings for users of a stack.' },
)

export const CreateStackRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    StorageConnectors: t.Optional(t.Intersect([StorageConnectorListSchema, t.Unknown()])),
    RedirectURL: t.Optional(t.Intersect([RedirectURLSchema, t.Unknown()])),
    FeedbackURL: t.Optional(t.Intersect([FeedbackURLSchema, t.Unknown()])),
    UserSettings: t.Optional(t.Intersect([UserSettingListSchema, t.Unknown()])),
    ApplicationSettings: t.Optional(t.Intersect([ApplicationSettingsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    AccessEndpoints: t.Optional(t.Intersect([AccessEndpointListSchema, t.Unknown()])),
    EmbedHostDomains: t.Optional(t.Intersect([EmbedHostDomainsSchema, t.Unknown()])),
    StreamingExperienceSettings: t.Optional(
      t.Intersect([StreamingExperienceSettingsSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateStackRequest' },
)

export const CreateStreamingURLResultSchema = t.Object({
  StreamingURL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Expires: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const StreamingUrlUserIdSchema = t.String({
  pattern: '[\\w+=,.@-]*',
  minLength: 2,
  maxLength: 32,
})

export const CreateStreamingURLRequestSchema = t.Object(
  {
    StackName: t.Intersect([StringSchema, t.Unknown()]),
    FleetName: t.Intersect([StringSchema, t.Unknown()]),
    UserId: t.Intersect([StreamingUrlUserIdSchema, t.Unknown()]),
    ApplicationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Validity: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SessionContext: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateStreamingURLRequest' },
)

export const ImageStateSchema = t.UnionEnum(
  ['PENDING', 'AVAILABLE', 'FAILED', 'COPYING', 'DELETING', 'CREATING', 'IMPORTING'],
  { default: undefined },
)

export const VisibilityTypeSchema = t.UnionEnum(['PUBLIC', 'PRIVATE', 'SHARED'], {
  default: undefined,
})

export const ImageStateChangeReasonCodeSchema = t.UnionEnum(
  ['INTERNAL_ERROR', 'IMAGE_BUILDER_NOT_AVAILABLE', 'IMAGE_COPY_FAILURE'],
  { default: undefined },
)

export const ImageStateChangeReasonSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([ImageStateChangeReasonCodeSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the reason why the last image state change occurred.' },
)

export const ApplicationsSchema = t.Array(ApplicationSchema)

export const ImagePermissionsSchema = t.Object(
  {
    allowFleet: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    allowImageBuilder: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  { description: 'Describes the permissions for an image. ' },
)

export const ImageSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    BaseImageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ImageStateSchema, t.Unknown()])),
    Visibility: t.Optional(t.Intersect([VisibilityTypeSchema, t.Unknown()])),
    ImageBuilderSupported: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ImageBuilderName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StateChangeReason: t.Optional(t.Intersect([ImageStateChangeReasonSchema, t.Unknown()])),
    Applications: t.Optional(t.Intersect([ApplicationsSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    PublicBaseImageReleasedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AppstreamAgentVersion: t.Optional(t.Intersect([AppstreamAgentVersionSchema, t.Unknown()])),
    ImagePermissions: t.Optional(t.Intersect([ImagePermissionsSchema, t.Unknown()])),
    ImageErrors: t.Optional(t.Intersect([ResourceErrorsSchema, t.Unknown()])),
  },
  { description: 'Describes an image.' },
)

export const CreateUpdatedImageResultSchema = t.Object({
  image: t.Optional(ImageSchema),
  canUpdateImage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const CreateUpdatedImageRequestSchema = t.Object(
  {
    existingImageName: t.Intersect([NameSchema, t.Unknown()]),
    newImageName: t.Intersect([NameSchema, t.Unknown()]),
    newImageDescription: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    newImageDisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    newImageTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    dryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateUpdatedImageRequest' },
)

export const UsageReportScheduleSchema = t.Literal('DAILY')

export const CreateUsageReportSubscriptionResultSchema = t.Object({
  S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Schedule: t.Optional(t.Intersect([UsageReportScheduleSchema, t.Unknown()])),
})

export const CreateUsageReportSubscriptionRequestSchema = t.Object(
  {},
  { title: 'CreateUsageReportSubscriptionRequest' },
)

export const CreateUserResultSchema = t.Object({})

export const MessageActionSchema = t.UnionEnum(['SUPPRESS', 'RESEND'], { default: undefined })

export const UserAttributeValueSchema = t.String({
  pattern: '^[A-Za-z0-9_\\-\\s]+$',
  maxLength: 2048,
})

export const CreateUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([UsernameSchema, t.Unknown()]),
    MessageAction: t.Optional(t.Intersect([MessageActionSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([UserAttributeValueSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([UserAttributeValueSchema, t.Unknown()])),
    AuthenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
  },
  { title: 'CreateUserRequest' },
)

export const DeleteAppBlockResultSchema = t.Object({})

export const DeleteAppBlockRequestSchema = t.Object(
  { Name: t.Intersect([NameSchema, t.Unknown()]) },
  { title: 'DeleteAppBlockRequest' },
)

export const ResourceInUseExceptionSchema = t.Unknown()

export const DeleteApplicationResultSchema = t.Object({})

export const DeleteApplicationRequestSchema = t.Object(
  { Name: t.Intersect([NameSchema, t.Unknown()]) },
  { title: 'DeleteApplicationRequest' },
)

export const DeleteDirectoryConfigResultSchema = t.Object({})

export const DeleteDirectoryConfigRequestSchema = t.Object(
  { DirectoryName: t.Intersect([DirectoryNameSchema, t.Unknown()]) },
  { title: 'DeleteDirectoryConfigRequest' },
)

export const DeleteEntitlementResultSchema = t.Object({})

export const DeleteEntitlementRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    StackName: t.Intersect([NameSchema, t.Unknown()]),
  },
  { title: 'DeleteEntitlementRequest' },
)

export const DeleteFleetResultSchema = t.Object({})

export const DeleteFleetRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteFleetRequest' },
)

export const DeleteImageResultSchema = t.Object({
  Image: t.Optional(t.Intersect([ImageSchema, t.Unknown()])),
})

export const DeleteImageRequestSchema = t.Object(
  { Name: t.Intersect([NameSchema, t.Unknown()]) },
  { title: 'DeleteImageRequest' },
)

export const DeleteImageBuilderResultSchema = t.Object({
  ImageBuilder: t.Optional(t.Intersect([ImageBuilderSchema, t.Unknown()])),
})

export const DeleteImageBuilderRequestSchema = t.Object(
  { Name: t.Intersect([NameSchema, t.Unknown()]) },
  { title: 'DeleteImageBuilderRequest' },
)

export const DeleteImagePermissionsResultSchema = t.Object({})

export const AwsAccountIdSchema = t.String({ pattern: '^\\d+$' })

export const DeleteImagePermissionsRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    SharedAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
  },
  { title: 'DeleteImagePermissionsRequest' },
)

export const DeleteStackResultSchema = t.Object({})

export const DeleteStackRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteStackRequest' },
)

export const DeleteUsageReportSubscriptionResultSchema = t.Object({})

export const DeleteUsageReportSubscriptionRequestSchema = t.Object(
  {},
  { title: 'DeleteUsageReportSubscriptionRequest' },
)

export const DeleteUserResultSchema = t.Object({})

export const DeleteUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([UsernameSchema, t.Unknown()]),
    AuthenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
  },
  { title: 'DeleteUserRequest' },
)

export const AppBlocksSchema = t.Array(AppBlockSchema)

export const DescribeAppBlocksResultSchema = t.Object({
  AppBlocks: t.Optional(t.Intersect([AppBlocksSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ArnListSchema = t.Array(ArnSchema)

export const DescribeAppBlocksRequestSchema = t.Object(
  {
    Arns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'DescribeAppBlocksRequest' },
)

export const ApplicationFleetAssociationListSchema = t.Array(ApplicationFleetAssociationSchema, {
  minItems: 1,
  maxItems: 25,
})

export const DescribeApplicationFleetAssociationsResultSchema = t.Object({
  ApplicationFleetAssociations: t.Optional(
    t.Intersect([ApplicationFleetAssociationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeApplicationFleetAssociationsRequestSchema = t.Object(
  {
    FleetName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    ApplicationArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeApplicationFleetAssociationsRequest' },
)

export const DescribeApplicationsResultSchema = t.Object({
  Applications: t.Optional(t.Intersect([ApplicationsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeApplicationsRequestSchema = t.Object(
  {
    Arns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'DescribeApplicationsRequest' },
)

export const DirectoryConfigListSchema = t.Array(DirectoryConfigSchema)

export const DescribeDirectoryConfigsResultSchema = t.Object({
  DirectoryConfigs: t.Optional(t.Intersect([DirectoryConfigListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DirectoryNameListSchema = t.Array(DirectoryNameSchema)

export const DescribeDirectoryConfigsRequestSchema = t.Object(
  {
    DirectoryNames: t.Optional(t.Intersect([DirectoryNameListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeDirectoryConfigsRequest' },
)

export const EntitlementListSchema = t.Array(EntitlementSchema)

export const DescribeEntitlementsResultSchema = t.Object({
  Entitlements: t.Optional(t.Intersect([EntitlementListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeEntitlementsRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    StackName: t.Intersect([NameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'DescribeEntitlementsRequest' },
)

export const FleetListSchema = t.Array(FleetSchema, { description: 'The fleets.' })

export const DescribeFleetsResultSchema = t.Object({
  Fleets: t.Optional(t.Intersect([FleetListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeFleetsRequestSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeFleetsRequest' },
)

export const ImageBuilderListSchema = t.Array(ImageBuilderSchema)

export const DescribeImageBuildersResultSchema = t.Object({
  ImageBuilders: t.Optional(t.Intersect([ImageBuilderListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeImageBuildersRequestSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeImageBuildersRequest' },
)

export const SharedImagePermissionsSchema = t.Object(
  {
    sharedAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    imagePermissions: t.Intersect([ImagePermissionsSchema, t.Unknown()]),
  },
  {
    description:
      'Describes the permissions that are available to the specified AWS account for a shared image.',
  },
)

export const SharedImagePermissionsListSchema = t.Array(SharedImagePermissionsSchema)

export const DescribeImagePermissionsResultSchema = t.Object({
  Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  SharedImagePermissionsList: t.Optional(
    t.Intersect([SharedImagePermissionsListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 500 })

export const AwsAccountIdListSchema = t.Array(AwsAccountIdSchema, { minItems: 1, maxItems: 5 })

export const DescribeImagePermissionsRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    SharedAwsAccountIds: t.Optional(t.Intersect([AwsAccountIdListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeImagePermissionsRequest' },
)

export const ImageListSchema = t.Array(ImageSchema)

export const DescribeImagesResultSchema = t.Object({
  Images: t.Optional(t.Intersect([ImageListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeImagesMaxResultsSchema = t.Integer({ minimum: 0, maximum: 25 })

export const DescribeImagesRequestSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Arns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([VisibilityTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([DescribeImagesMaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeImagesRequest' },
)

export const UserIdSchema = t.String({ minLength: 2, maxLength: 128 })

export const SessionStateSchema = t.UnionEnum(['ACTIVE', 'PENDING', 'EXPIRED'], {
  description: 'Possible values for the state of a streaming session.',
  default: undefined,
})

export const SessionConnectionStateSchema = t.UnionEnum(['CONNECTED', 'NOT_CONNECTED'], {
  default: undefined,
})

export const SessionSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    UserId: t.Intersect([UserIdSchema, t.Unknown()]),
    StackName: t.Intersect([StringSchema, t.Unknown()]),
    FleetName: t.Intersect([StringSchema, t.Unknown()]),
    State: t.Intersect([SessionStateSchema, t.Unknown()]),
    ConnectionState: t.Optional(t.Intersect([SessionConnectionStateSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaxExpirationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AuthenticationType: t.Optional(t.Intersect([AuthenticationTypeSchema, t.Unknown()])),
    NetworkAccessConfiguration: t.Optional(
      t.Intersect([NetworkAccessConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a streaming session.' },
)

export const SessionListSchema = t.Array(SessionSchema, { description: 'List of sessions.' })

export const DescribeSessionsResultSchema = t.Object({
  Sessions: t.Optional(t.Intersect([SessionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeSessionsRequestSchema = t.Object(
  {
    StackName: t.Intersect([StringSchema, t.Unknown()]),
    FleetName: t.Intersect([StringSchema, t.Unknown()]),
    UserId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AuthenticationType: t.Optional(t.Intersect([AuthenticationTypeSchema, t.Unknown()])),
  },
  { title: 'DescribeSessionsRequest' },
)

export const StackListSchema = t.Array(StackSchema, { description: 'The stacks.' })

export const DescribeStacksResultSchema = t.Object({
  Stacks: t.Optional(t.Intersect([StackListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeStacksRequestSchema = t.Object(
  {
    Names: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeStacksRequest' },
)

export const UsageReportExecutionErrorCodeSchema = t.UnionEnum(
  ['RESOURCE_NOT_FOUND', 'ACCESS_DENIED', 'INTERNAL_SERVICE_ERROR'],
  { default: undefined },
)

export const LastReportGenerationExecutionErrorSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([UsageReportExecutionErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Describes the error that is returned when a usage report can't be generated." },
)

export const LastReportGenerationExecutionErrorsSchema = t.Array(
  LastReportGenerationExecutionErrorSchema,
)

export const UsageReportSubscriptionSchema = t.Object(
  {
    S3BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([UsageReportScheduleSchema, t.Unknown()])),
    LastGeneratedReportDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubscriptionErrors: t.Optional(
      t.Intersect([LastReportGenerationExecutionErrorsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes information about the usage report subscription.' },
)

export const UsageReportSubscriptionListSchema = t.Array(UsageReportSubscriptionSchema)

export const DescribeUsageReportSubscriptionsResultSchema = t.Object({
  UsageReportSubscriptions: t.Optional(
    t.Intersect([UsageReportSubscriptionListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeUsageReportSubscriptionsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeUsageReportSubscriptionsRequest' },
)

export const DescribeUserStackAssociationsResultSchema = t.Object({
  UserStackAssociations: t.Optional(t.Intersect([UserStackAssociationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeUserStackAssociationsRequestSchema = t.Object(
  {
    StackName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    AuthenticationType: t.Optional(t.Intersect([AuthenticationTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeUserStackAssociationsRequest' },
)

export const UserSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FirstName: t.Optional(t.Intersect([UserAttributeValueSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([UserAttributeValueSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AuthenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
  },
  { description: 'Describes a user in the user pool.' },
)

export const UserListSchema = t.Array(UserSchema)

export const DescribeUsersResultSchema = t.Object({
  Users: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeUsersRequestSchema = t.Object(
  {
    AuthenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DescribeUsersRequest' },
)

export const DisableUserResultSchema = t.Object({})

export const DisableUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([UsernameSchema, t.Unknown()]),
    AuthenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
  },
  { title: 'DisableUserRequest' },
)

export const DisassociateApplicationFleetResultSchema = t.Object({})

export const DisassociateApplicationFleetRequestSchema = t.Object(
  {
    FleetName: t.Intersect([NameSchema, t.Unknown()]),
    ApplicationArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'DisassociateApplicationFleetRequest' },
)

export const DisassociateApplicationFromEntitlementResultSchema = t.Object({})

export const DisassociateApplicationFromEntitlementRequestSchema = t.Object(
  {
    StackName: t.Intersect([NameSchema, t.Unknown()]),
    EntitlementName: t.Intersect([NameSchema, t.Unknown()]),
    ApplicationIdentifier: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DisassociateApplicationFromEntitlementRequest' },
)

export const DisassociateFleetResultSchema = t.Object({})

export const DisassociateFleetRequestSchema = t.Object(
  {
    FleetName: t.Intersect([StringSchema, t.Unknown()]),
    StackName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DisassociateFleetRequest' },
)

export const EnableUserResultSchema = t.Object({})

export const EnableUserRequestSchema = t.Object(
  {
    UserName: t.Intersect([UsernameSchema, t.Unknown()]),
    AuthenticationType: t.Intersect([AuthenticationTypeSchema, t.Unknown()]),
  },
  { title: 'EnableUserRequest' },
)

export const ExpireSessionResultSchema = t.Object({})

export const ExpireSessionRequestSchema = t.Object(
  { SessionId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'ExpireSessionRequest' },
)

export const ListAssociatedFleetsResultSchema = t.Object({
  Names: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListAssociatedFleetsRequestSchema = t.Object(
  {
    StackName: t.Intersect([StringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListAssociatedFleetsRequest' },
)

export const ListAssociatedStacksResultSchema = t.Object({
  Names: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListAssociatedStacksRequestSchema = t.Object(
  {
    FleetName: t.Intersect([StringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListAssociatedStacksRequest' },
)

export const EntitledApplicationSchema = t.Object(
  { ApplicationIdentifier: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'The application associated to an entitlement. Access is controlled based on user attributes.',
  },
)

export const EntitledApplicationListSchema = t.Array(EntitledApplicationSchema)

export const ListEntitledApplicationsResultSchema = t.Object({
  EntitledApplications: t.Optional(t.Intersect([EntitledApplicationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListEntitledApplicationsRequestSchema = t.Object(
  {
    StackName: t.Intersect([NameSchema, t.Unknown()]),
    EntitlementName: t.Intersect([NameSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { title: 'ListEntitledApplicationsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const StartFleetResultSchema = t.Object({})

export const StartFleetRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StartFleetRequest' },
)

export const StartImageBuilderResultSchema = t.Object({
  ImageBuilder: t.Optional(t.Intersect([ImageBuilderSchema, t.Unknown()])),
})

export const StartImageBuilderRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    AppstreamAgentVersion: t.Optional(t.Intersect([AppstreamAgentVersionSchema, t.Unknown()])),
  },
  { title: 'StartImageBuilderRequest' },
)

export const StopFleetResultSchema = t.Object({})

export const StopFleetRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopFleetRequest' },
)

export const StopImageBuilderResultSchema = t.Object({
  ImageBuilder: t.Optional(t.Intersect([ImageBuilderSchema, t.Unknown()])),
})

export const StopImageBuilderRequestSchema = t.Object(
  { Name: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'StopImageBuilderRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(^(?!aws:).[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateApplicationResultSchema = t.Object({
  Application: t.Optional(ApplicationSchema),
})

export const ApplicationAttributeSchema = t.UnionEnum(['LAUNCH_PARAMETERS', 'WORKING_DIRECTORY'], {
  default: undefined,
})

export const ApplicationAttributesSchema = t.Array(ApplicationAttributeSchema, { maxItems: 2 })

export const UpdateApplicationRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    IconS3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    LaunchPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    WorkingDirectory: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LaunchParameters: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AppBlockArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AttributesToDelete: t.Optional(t.Intersect([ApplicationAttributesSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)

export const UpdateDirectoryConfigResultSchema = t.Object({
  DirectoryConfig: t.Optional(t.Intersect([DirectoryConfigSchema, t.Unknown()])),
})

export const UpdateDirectoryConfigRequestSchema = t.Object(
  {
    DirectoryName: t.Intersect([DirectoryNameSchema, t.Unknown()]),
    OrganizationalUnitDistinguishedNames: t.Optional(
      t.Intersect([OrganizationalUnitDistinguishedNamesListSchema, t.Unknown()]),
    ),
    ServiceAccountCredentials: t.Optional(
      t.Intersect([ServiceAccountCredentialsSchema, t.Unknown()]),
    ),
    CertificateBasedAuthProperties: t.Optional(
      t.Intersect([CertificateBasedAuthPropertiesSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateDirectoryConfigRequest' },
)

export const UpdateEntitlementResultSchema = t.Object({
  Entitlement: t.Optional(t.Intersect([EntitlementSchema, t.Unknown()])),
})

export const UpdateEntitlementRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    StackName: t.Intersect([NameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    AppVisibility: t.Optional(t.Intersect([AppVisibilitySchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([EntitlementAttributeListSchema, t.Unknown()])),
  },
  { title: 'UpdateEntitlementRequest' },
)

export const UpdateFleetResultSchema = t.Object({
  Fleet: t.Optional(t.Intersect([FleetSchema, t.Unknown()])),
})

export const FleetAttributeSchema = t.UnionEnum(
  [
    'VPC_CONFIGURATION',
    'VPC_CONFIGURATION_SECURITY_GROUP_IDS',
    'DOMAIN_JOIN_INFO',
    'IAM_ROLE_ARN',
    'USB_DEVICE_FILTER_STRINGS',
    'SESSION_SCRIPT_S3_LOCATION',
  ],
  { description: 'The fleet attribute.', default: undefined },
)

export const FleetAttributesSchema = t.Array(FleetAttributeSchema, {
  description: 'The fleet attributes.',
})

export const UpdateFleetRequestSchema = t.Object(
  {
    ImageName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ImageArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ComputeCapacity: t.Optional(t.Intersect([ComputeCapacitySchema, t.Unknown()])),
    VpcConfig: t.Optional(t.Intersect([VpcConfigSchema, t.Unknown()])),
    MaxUserDurationInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DisconnectTimeoutInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DeleteVpcConfig: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    EnableDefaultInternetAccess: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    DomainJoinInfo: t.Optional(t.Intersect([DomainJoinInfoSchema, t.Unknown()])),
    IdleDisconnectTimeoutInSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AttributesToDelete: t.Optional(t.Intersect([FleetAttributesSchema, t.Unknown()])),
    IamRoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    StreamView: t.Optional(t.Intersect([StreamViewSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([PlatformTypeSchema, t.Unknown()])),
    MaxConcurrentSessions: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UsbDeviceFilterStrings: t.Optional(t.Intersect([UsbDeviceFilterStringsSchema, t.Unknown()])),
    SessionScriptS3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  { title: 'UpdateFleetRequest' },
)

export const UpdateImagePermissionsResultSchema = t.Object({})

export const UpdateImagePermissionsRequestSchema = t.Object(
  {
    Name: t.Intersect([NameSchema, t.Unknown()]),
    SharedAccountId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    ImagePermissions: t.Intersect([ImagePermissionsSchema, t.Unknown()]),
  },
  { title: 'UpdateImagePermissionsRequest' },
)

export const UpdateStackResultSchema = t.Object({
  Stack: t.Optional(t.Intersect([StackSchema, t.Unknown()])),
})

export const StackAttributeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const StackAttributesSchema = t.Array(StackAttributeSchema)

export const UpdateStackRequestSchema = t.Object(
  {
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    StorageConnectors: t.Optional(t.Intersect([StorageConnectorListSchema, t.Unknown()])),
    DeleteStorageConnectors: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RedirectURL: t.Optional(t.Intersect([RedirectURLSchema, t.Unknown()])),
    FeedbackURL: t.Optional(t.Intersect([FeedbackURLSchema, t.Unknown()])),
    AttributesToDelete: t.Optional(t.Intersect([StackAttributesSchema, t.Unknown()])),
    UserSettings: t.Optional(t.Intersect([UserSettingListSchema, t.Unknown()])),
    ApplicationSettings: t.Optional(t.Intersect([ApplicationSettingsSchema, t.Unknown()])),
    AccessEndpoints: t.Optional(t.Intersect([AccessEndpointListSchema, t.Unknown()])),
    EmbedHostDomains: t.Optional(t.Intersect([EmbedHostDomainsSchema, t.Unknown()])),
    StreamingExperienceSettings: t.Optional(
      t.Intersect([StreamingExperienceSettingsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateStackRequest' },
)
