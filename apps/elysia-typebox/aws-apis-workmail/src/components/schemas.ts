import { t } from 'elysia'

export const AssociateDelegateToResourceResponseSchema = t.Object({})

export const OrganizationIdSchema = t.String({
  pattern: '^m-[0-9a-f]{32}$',
  minLength: 34,
  maxLength: 34,
})

export const ResourceIdSchema = t.String({
  pattern: '^r-[0-9a-f]{32}$',
  minLength: 34,
  maxLength: 34,
})

export const WorkMailIdentifierSchema = t.String({ minLength: 12, maxLength: 256 })

export const AssociateDelegateToResourceRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'AssociateDelegateToResourceRequest' },
)

export const EntityNotFoundExceptionSchema = t.Unknown()

export const EntityStateExceptionSchema = t.Unknown()

export const InvalidParameterExceptionSchema = t.Unknown()

export const OrganizationNotFoundExceptionSchema = t.Unknown()

export const OrganizationStateExceptionSchema = t.Unknown()

export const AssociateMemberToGroupResponseSchema = t.Object({})

export const AssociateMemberToGroupRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    GroupId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    MemberId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'AssociateMemberToGroupRequest' },
)

export const DirectoryServiceAuthenticationFailedExceptionSchema = t.Unknown()

export const DirectoryUnavailableExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const ImpersonationTokenSchema = t.String({
  pattern: '[\\x21-\\x7e]+',
  minLength: 1,
  maxLength: 256,
})

export const ExpiresInSchema = t.Integer({ maximum: 9007199254740991 })

export const AssumeImpersonationRoleResponseSchema = t.Object({
  Token: t.Optional(t.Intersect([ImpersonationTokenSchema, t.Unknown()])),
  ExpiresIn: t.Optional(t.Intersect([ExpiresInSchema, t.Unknown()])),
})

export const ImpersonationRoleIdSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export const AssumeImpersonationRoleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ImpersonationRoleId: t.Intersect([ImpersonationRoleIdSchema, t.Unknown()]),
  },
  { title: 'AssumeImpersonationRoleRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const CancelMailboxExportJobResponseSchema = t.Object({})

export const IdempotencyClientTokenSchema = t.String({
  pattern: '[\\x21-\\x7e]+',
  minLength: 1,
  maxLength: 128,
})

export const MailboxExportJobIdSchema = t.String({
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 63,
})

export const CancelMailboxExportJobRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([IdempotencyClientTokenSchema, t.Unknown()]),
    JobId: t.Intersect([MailboxExportJobIdSchema, t.Unknown()]),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
  },
  { title: 'CancelMailboxExportJobRequest' },
)

export const CreateAliasResponseSchema = t.Object({})

export const EmailAddressSchema = t.String({
  pattern: '[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\\.[a-zA-Z-]{2,}',
  minLength: 1,
  maxLength: 254,
})

export const CreateAliasRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    Alias: t.Intersect([EmailAddressSchema, t.Unknown()]),
  },
  { title: 'CreateAliasRequest' },
)

export const EmailAddressInUseExceptionSchema = t.Unknown()

export const MailDomainNotFoundExceptionSchema = t.Unknown()

export const MailDomainStateExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const CreateAvailabilityConfigurationResponseSchema = t.Object({})

export const DomainNameSchema = t.String({
  pattern: '[a-zA-Z0-9.-]+\\.[a-zA-Z-]{2,}',
  minLength: 3,
  maxLength: 255,
})

export const UrlSchema = t.String({
  pattern: 'https?://[A-Za-z0-9.-]+(:[0-9]+)?/.*',
  maxLength: 256,
})

export const ExternalUserNameSchema = t.String({ pattern: '[\\u0020-\\u00FF]+', maxLength: 256 })

export const PasswordSchema = t.String({ pattern: '[\\u0020-\\u00FF]+', maxLength: 256 })

export const EwsAvailabilityProviderSchema = t.Object(
  {
    EwsEndpoint: t.Intersect([UrlSchema, t.Unknown()]),
    EwsUsername: t.Intersect([ExternalUserNameSchema, t.Unknown()]),
    EwsPassword: t.Intersect([PasswordSchema, t.Unknown()]),
  },
  {
    description:
      'Describes an EWS based availability provider. This is only used as input to the service.',
  },
)

export const LambdaArnSchema = t.String({
  pattern:
    'arn:aws:lambda:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9\\-_\\.]+(:(\\$LATEST|[a-zA-Z0-9\\-_]+))?',
  minLength: 49,
  maxLength: 256,
})

export const LambdaAvailabilityProviderSchema = t.Object(
  { LambdaArn: t.Intersect([LambdaArnSchema, t.Unknown()]) },
  { description: 'Describes a Lambda based availability provider.' },
)

export const CreateAvailabilityConfigurationRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([IdempotencyClientTokenSchema, t.Unknown()])),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    EwsProvider: t.Optional(t.Intersect([EwsAvailabilityProviderSchema, t.Unknown()])),
    LambdaProvider: t.Optional(t.Intersect([LambdaAvailabilityProviderSchema, t.Unknown()])),
  },
  { title: 'CreateAvailabilityConfigurationRequest' },
)

export const NameAvailabilityExceptionSchema = t.Unknown()

export const CreateGroupResponseSchema = t.Object({
  GroupId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
})

export const GroupNameSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export const CreateGroupRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Name: t.Intersect([GroupNameSchema, t.Unknown()]),
  },
  { title: 'CreateGroupRequest' },
)

export const ReservedNameExceptionSchema = t.Unknown()

export const CreateImpersonationRoleResponseSchema = t.Object({
  ImpersonationRoleId: t.Optional(t.Intersect([ImpersonationRoleIdSchema, t.Unknown()])),
})

export const ImpersonationRoleNameSchema = t.String({
  pattern: '[^\\x00-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 64,
})

export const ImpersonationRoleTypeSchema = t.UnionEnum(['FULL_ACCESS', 'READ_ONLY'], {
  default: undefined,
})

export const ImpersonationRoleDescriptionSchema = t.String({
  pattern: '[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 256,
})

export const ImpersonationRuleIdSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export const ImpersonationRuleNameSchema = t.String({
  pattern: '[^\\x00-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 64,
})

export const ImpersonationRuleDescriptionSchema = t.String({
  pattern: '[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 256,
})

export const AccessEffectSchema = t.UnionEnum(['ALLOW', 'DENY'], { default: undefined })

export const EntityIdentifierSchema = t.String({
  pattern: '[a-zA-Z0-9._%+@-]+',
  minLength: 1,
  maxLength: 256,
})

export const TargetUsersSchema = t.Array(EntityIdentifierSchema, { minItems: 1, maxItems: 10 })

export const ImpersonationRuleSchema = t.Object(
  {
    ImpersonationRuleId: t.Intersect([ImpersonationRuleIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ImpersonationRuleNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([ImpersonationRuleDescriptionSchema, t.Unknown()])),
    Effect: t.Intersect([AccessEffectSchema, t.Unknown()]),
    TargetUsers: t.Optional(t.Intersect([TargetUsersSchema, t.Unknown()])),
    NotTargetUsers: t.Optional(t.Intersect([TargetUsersSchema, t.Unknown()])),
  },
  { description: 'The rules for the given impersonation role.' },
)

export const ImpersonationRuleListSchema = t.Array(ImpersonationRuleSchema, {
  minItems: 0,
  maxItems: 10,
})

export const CreateImpersonationRoleRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([IdempotencyClientTokenSchema, t.Unknown()])),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Name: t.Intersect([ImpersonationRoleNameSchema, t.Unknown()]),
    Type: t.Intersect([ImpersonationRoleTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ImpersonationRoleDescriptionSchema, t.Unknown()])),
    Rules: t.Intersect([ImpersonationRuleListSchema, t.Unknown()]),
  },
  { title: 'CreateImpersonationRoleRequest' },
)

export const MobileDeviceAccessRuleIdSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export const CreateMobileDeviceAccessRuleResponseSchema = t.Object({
  MobileDeviceAccessRuleId: t.Optional(t.Intersect([MobileDeviceAccessRuleIdSchema, t.Unknown()])),
})

export const MobileDeviceAccessRuleNameSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 64,
})

export const MobileDeviceAccessRuleDescriptionSchema = t.String({
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 256,
})

export const MobileDeviceAccessRuleEffectSchema = t.UnionEnum(['ALLOW', 'DENY'], {
  default: undefined,
})

export const DeviceTypeSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export const DeviceTypeListSchema = t.Array(DeviceTypeSchema, { minItems: 1, maxItems: 10 })

export const DeviceModelSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export const DeviceModelListSchema = t.Array(DeviceModelSchema, { minItems: 1, maxItems: 10 })

export const DeviceOperatingSystemSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export const DeviceOperatingSystemListSchema = t.Array(DeviceOperatingSystemSchema, {
  minItems: 1,
  maxItems: 10,
})

export const DeviceUserAgentSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export const DeviceUserAgentListSchema = t.Array(DeviceUserAgentSchema, {
  minItems: 1,
  maxItems: 10,
})

export const CreateMobileDeviceAccessRuleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([IdempotencyClientTokenSchema, t.Unknown()])),
    Name: t.Intersect([MobileDeviceAccessRuleNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([MobileDeviceAccessRuleDescriptionSchema, t.Unknown()])),
    Effect: t.Intersect([MobileDeviceAccessRuleEffectSchema, t.Unknown()]),
    DeviceTypes: t.Optional(t.Intersect([DeviceTypeListSchema, t.Unknown()])),
    NotDeviceTypes: t.Optional(t.Intersect([DeviceTypeListSchema, t.Unknown()])),
    DeviceModels: t.Optional(t.Intersect([DeviceModelListSchema, t.Unknown()])),
    NotDeviceModels: t.Optional(t.Intersect([DeviceModelListSchema, t.Unknown()])),
    DeviceOperatingSystems: t.Optional(t.Intersect([DeviceOperatingSystemListSchema, t.Unknown()])),
    NotDeviceOperatingSystems: t.Optional(
      t.Intersect([DeviceOperatingSystemListSchema, t.Unknown()]),
    ),
    DeviceUserAgents: t.Optional(t.Intersect([DeviceUserAgentListSchema, t.Unknown()])),
    NotDeviceUserAgents: t.Optional(t.Intersect([DeviceUserAgentListSchema, t.Unknown()])),
  },
  { title: 'CreateMobileDeviceAccessRuleRequest' },
)

export const CreateOrganizationResponseSchema = t.Object({
  OrganizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
})

export const DirectoryIdSchema = t.String({
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export const OrganizationNameSchema = t.String({
  pattern: '^(?!d-)([\\da-zA-Z]+)([-][\\da-zA-Z]+)*',
  minLength: 1,
  maxLength: 62,
})

export const HostedZoneIdSchema = t.String({ pattern: '[\\S\\s]*', minLength: 1, maxLength: 32 })

export const DomainSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    HostedZoneId: t.Optional(t.Intersect([HostedZoneIdSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The domain to associate with an WorkMail organization.</p> <p>When you configure a domain hosted in Amazon Route 53 (Route 53), all recommended DNS records are added to the organization when you create it. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> in the <i>WorkMail Administrator Guide</i>.</p>',
  },
)

export const DomainsSchema = t.Array(DomainSchema, { minItems: 0, maxItems: 5 })

export const KmsKeyArnSchema = t.String({
  pattern: 'arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}',
  minLength: 20,
  maxLength: 2048,
})

export const BooleanSchema = t.Boolean()

export const CreateOrganizationRequestSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    Alias: t.Intersect([OrganizationNameSchema, t.Unknown()]),
    ClientToken: t.Optional(t.Intersect([IdempotencyClientTokenSchema, t.Unknown()])),
    Domains: t.Optional(t.Intersect([DomainsSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    EnableInteroperability: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CreateOrganizationRequest' },
)

export const DirectoryInUseExceptionSchema = t.Unknown()

export const CreateResourceResponseSchema = t.Object({
  ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
})

export const ResourceNameSchema = t.String({
  pattern: '[\\w\\-.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z0-9-]{2,})?',
  minLength: 1,
  maxLength: 20,
})

export const ResourceTypeSchema = t.UnionEnum(['ROOM', 'EQUIPMENT'], { default: undefined })

export const CreateResourceRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    Type: t.Intersect([ResourceTypeSchema, t.Unknown()]),
  },
  { title: 'CreateResourceRequest' },
)

export const CreateUserResponseSchema = t.Object({
  UserId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
})

export const UserNameSchema = t.String({
  pattern: '[\\w\\-.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z0-9-]{2,})?',
  minLength: 1,
  maxLength: 64,
})

export const StringSchema = t.String({ maxLength: 256 })

export const CreateUserRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Name: t.Intersect([UserNameSchema, t.Unknown()]),
    DisplayName: t.Intersect([StringSchema, t.Unknown()]),
    Password: t.Intersect([PasswordSchema, t.Unknown()]),
  },
  { title: 'CreateUserRequest' },
)

export const InvalidPasswordExceptionSchema = t.Unknown()

export const DeleteAccessControlRuleResponseSchema = t.Object({})

export const AccessControlRuleNameSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export const DeleteAccessControlRuleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Name: t.Intersect([AccessControlRuleNameSchema, t.Unknown()]),
  },
  { title: 'DeleteAccessControlRuleRequest' },
)

export const DeleteAliasResponseSchema = t.Object({})

export const DeleteAliasRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    Alias: t.Intersect([EmailAddressSchema, t.Unknown()]),
  },
  { title: 'DeleteAliasRequest' },
)

export const DeleteAvailabilityConfigurationResponseSchema = t.Object({})

export const DeleteAvailabilityConfigurationRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
  },
  { title: 'DeleteAvailabilityConfigurationRequest' },
)

export const DeleteEmailMonitoringConfigurationResponseSchema = t.Object({})

export const DeleteEmailMonitoringConfigurationRequestSchema = t.Object(
  { OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]) },
  { title: 'DeleteEmailMonitoringConfigurationRequest' },
)

export const DeleteGroupResponseSchema = t.Object({})

export const DeleteGroupRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    GroupId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DeleteGroupRequest' },
)

export const DeleteImpersonationRoleResponseSchema = t.Object({})

export const DeleteImpersonationRoleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ImpersonationRoleId: t.Intersect([ImpersonationRoleIdSchema, t.Unknown()]),
  },
  { title: 'DeleteImpersonationRoleRequest' },
)

export const DeleteMailboxPermissionsResponseSchema = t.Object({})

export const DeleteMailboxPermissionsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    GranteeId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DeleteMailboxPermissionsRequest' },
)

export const DeleteMobileDeviceAccessOverrideResponseSchema = t.Object({})

export const DeviceIdSchema = t.String({ pattern: '[A-Za-z0-9]+', minLength: 1, maxLength: 32 })

export const DeleteMobileDeviceAccessOverrideRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([EntityIdentifierSchema, t.Unknown()]),
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteMobileDeviceAccessOverrideRequest' },
)

export const DeleteMobileDeviceAccessRuleResponseSchema = t.Object({})

export const DeleteMobileDeviceAccessRuleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    MobileDeviceAccessRuleId: t.Intersect([MobileDeviceAccessRuleIdSchema, t.Unknown()]),
  },
  { title: 'DeleteMobileDeviceAccessRuleRequest' },
)

export const DeleteOrganizationResponseSchema = t.Object({
  OrganizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteOrganizationRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([IdempotencyClientTokenSchema, t.Unknown()])),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DeleteDirectory: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'DeleteOrganizationRequest' },
)

export const DeleteResourceResponseSchema = t.Object({})

export const DeleteResourceRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DeleteResourceRequest' },
)

export const DeleteRetentionPolicyResponseSchema = t.Object({})

export const ShortStringSchema = t.String({
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export const DeleteRetentionPolicyRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Id: t.Intersect([ShortStringSchema, t.Unknown()]),
  },
  { title: 'DeleteRetentionPolicyRequest' },
)

export const DeleteUserResponseSchema = t.Object({})

export const DeleteUserRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DeleteUserRequest' },
)

export const DeregisterFromWorkMailResponseSchema = t.Object({})

export const DeregisterFromWorkMailRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DeregisterFromWorkMailRequest' },
)

export const DeregisterMailDomainResponseSchema = t.Object({})

export const WorkMailDomainNameSchema = t.String({
  pattern: '[a-zA-Z0-9.-]+\\.[a-zA-Z-]{2,}',
  minLength: 3,
  maxLength: 209,
})

export const DeregisterMailDomainRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Intersect([WorkMailDomainNameSchema, t.Unknown()]),
  },
  { title: 'DeregisterMailDomainRequest' },
)

export const MailDomainInUseExceptionSchema = t.Unknown()

export const InvalidCustomSesConfigurationExceptionSchema = t.Unknown()

export const RoleArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const LogGroupArnSchema = t.String({
  pattern: 'arn:aws:logs:[a-z\\-0-9]*:[0-9]{12}:log-group:([\\.\\-_/#A-Za-z0-9]+):\\*$',
  minLength: 47,
  maxLength: 562,
})

export const DescribeEmailMonitoringConfigurationResponseSchema = t.Object({
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  LogGroupArn: t.Optional(t.Intersect([LogGroupArnSchema, t.Unknown()])),
})

export const DescribeEmailMonitoringConfigurationRequestSchema = t.Object(
  { OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]) },
  { title: 'DescribeEmailMonitoringConfigurationRequest' },
)

export const EntityStateSchema = t.UnionEnum(['ENABLED', 'DISABLED', 'DELETED'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const DescribeGroupResponseSchema = t.Object({
  GroupId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
  Email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([EntityStateSchema, t.Unknown()])),
  EnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DisabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeGroupRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    GroupId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DescribeGroupRequest' },
)

export const DescribeInboundDmarcSettingsResponseSchema = t.Object({
  Enforced: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DescribeInboundDmarcSettingsRequestSchema = t.Object(
  { OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]) },
  { title: 'DescribeInboundDmarcSettingsRequest' },
)

export const DescriptionSchema = t.String({ pattern: '[\\S\\s]*', minLength: 0, maxLength: 1023 })

export const S3BucketNameSchema = t.String({
  pattern: '[A-Za-z0-9.-]+',
  minLength: 1,
  maxLength: 63,
})

export const S3ObjectKeySchema = t.String({
  pattern: "[A-Za-z0-9!_.*'()/-]+",
  minLength: 1,
  maxLength: 1023,
})

export const PercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const MailboxExportJobStateSchema = t.UnionEnum(
  ['RUNNING', 'COMPLETED', 'FAILED', 'CANCELLED'],
  { default: undefined },
)

export const MailboxExportErrorInfoSchema = t.String({
  pattern: '[\\S\\s]*',
  minLength: 1,
  maxLength: 1024,
})

export const DescribeMailboxExportJobResponseSchema = t.Object({
  EntityId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
  S3Prefix: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  S3Path: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
  EstimatedProgress: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([MailboxExportJobStateSchema, t.Unknown()])),
  ErrorInfo: t.Optional(t.Intersect([MailboxExportErrorInfoSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeMailboxExportJobRequestSchema = t.Object(
  {
    JobId: t.Intersect([MailboxExportJobIdSchema, t.Unknown()]),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
  },
  { title: 'DescribeMailboxExportJobRequest' },
)

export const AmazonResourceNameSchema = t.String({ minLength: 1, maxLength: 1011 })

export const DescribeOrganizationResponseSchema = t.Object({
  OrganizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
  Alias: t.Optional(t.Intersect([OrganizationNameSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DirectoryId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DirectoryType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  DefaultMailDomain: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CompletedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ARN: t.Optional(t.Intersect([AmazonResourceNameSchema, t.Unknown()])),
})

export const DescribeOrganizationRequestSchema = t.Object(
  { OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]) },
  { title: 'DescribeOrganizationRequest' },
)

export const BookingOptionsSchema = t.Object(
  {
    AutoAcceptRequests: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoDeclineRecurringRequests: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AutoDeclineConflictingRequests: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'At least one delegate must be associated to the resource to disable automatic replies from the resource.',
  },
)

export const DescribeResourceResponseSchema = t.Object({
  ResourceId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
  Email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
  BookingOptions: t.Optional(t.Intersect([BookingOptionsSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([EntityStateSchema, t.Unknown()])),
  EnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DisabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeResourceRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
  },
  { title: 'DescribeResourceRequest' },
)

export const UserRoleSchema = t.UnionEnum(['USER', 'RESOURCE', 'SYSTEM_USER'], {
  default: undefined,
})

export const DescribeUserResponseSchema = t.Object({
  UserId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
  Email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([EntityStateSchema, t.Unknown()])),
  UserRole: t.Optional(t.Intersect([UserRoleSchema, t.Unknown()])),
  EnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DisabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeUserRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DescribeUserRequest' },
)

export const DisassociateDelegateFromResourceResponseSchema = t.Object({})

export const DisassociateDelegateFromResourceRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DisassociateDelegateFromResourceRequest' },
)

export const DisassociateMemberFromGroupResponseSchema = t.Object({})

export const DisassociateMemberFromGroupRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    GroupId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    MemberId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'DisassociateMemberFromGroupRequest' },
)

export const AccessControlRuleEffectSchema = t.UnionEnum(['ALLOW', 'DENY'], { default: undefined })

export const AccessControlRuleNameListSchema = t.Array(AccessControlRuleNameSchema, {
  minItems: 0,
  maxItems: 10,
})

export const GetAccessControlEffectResponseSchema = t.Object({
  Effect: t.Optional(t.Intersect([AccessControlRuleEffectSchema, t.Unknown()])),
  MatchedRules: t.Optional(t.Intersect([AccessControlRuleNameListSchema, t.Unknown()])),
})

export const IpAddressSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$',
  minLength: 1,
  maxLength: 15,
})

export const AccessControlRuleActionSchema = t.String({
  pattern: '[a-zA-Z]+',
  minLength: 1,
  maxLength: 64,
})

export const GetAccessControlEffectRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    IpAddress: t.Intersect([IpAddressSchema, t.Unknown()]),
    Action: t.Intersect([AccessControlRuleActionSchema, t.Unknown()]),
    UserId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
    ImpersonationRoleId: t.Optional(t.Intersect([ImpersonationRoleIdSchema, t.Unknown()])),
  },
  { title: 'GetAccessControlEffectRequest' },
)

export const FolderNameSchema = t.UnionEnum(
  ['INBOX', 'DELETED_ITEMS', 'SENT_ITEMS', 'DRAFTS', 'JUNK_EMAIL'],
  { default: undefined },
)

export const RetentionActionSchema = t.UnionEnum(['NONE', 'DELETE', 'PERMANENTLY_DELETE'], {
  default: undefined,
})

export const RetentionPeriodSchema = t.Integer({ minimum: 1, maximum: 730 })

export const FolderConfigurationSchema = t.Object(
  {
    Name: t.Intersect([FolderNameSchema, t.Unknown()]),
    Action: t.Intersect([RetentionActionSchema, t.Unknown()]),
    Period: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
  },
  {
    description: "The configuration applied to an organization's folders by its retention policy.",
  },
)

export const FolderConfigurationsSchema = t.Array(FolderConfigurationSchema)

export const GetDefaultRetentionPolicyResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([ShortStringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ShortStringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  FolderConfigurations: t.Optional(t.Intersect([FolderConfigurationsSchema, t.Unknown()])),
})

export const GetDefaultRetentionPolicyRequestSchema = t.Object(
  { OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]) },
  { title: 'GetDefaultRetentionPolicyRequest' },
)

export const GetImpersonationRoleResponseSchema = t.Object({
  ImpersonationRoleId: t.Optional(t.Intersect([ImpersonationRoleIdSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([ImpersonationRoleNameSchema, t.Unknown()])),
  Type: t.Optional(t.Intersect([ImpersonationRoleTypeSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([ImpersonationRoleDescriptionSchema, t.Unknown()])),
  Rules: t.Optional(t.Intersect([ImpersonationRuleListSchema, t.Unknown()])),
  DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetImpersonationRoleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ImpersonationRoleId: t.Intersect([ImpersonationRoleIdSchema, t.Unknown()]),
  },
  { title: 'GetImpersonationRoleRequest' },
)

export const ImpersonationMatchedRuleSchema = t.Object(
  {
    ImpersonationRuleId: t.Optional(t.Intersect([ImpersonationRuleIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ImpersonationRuleNameSchema, t.Unknown()])),
  },
  { description: 'The impersonation rule that matched the input.' },
)

export const ImpersonationMatchedRuleListSchema = t.Array(ImpersonationMatchedRuleSchema, {
  minItems: 0,
  maxItems: 10,
})

export const GetImpersonationRoleEffectResponseSchema = t.Object({
  Type: t.Optional(t.Intersect([ImpersonationRoleTypeSchema, t.Unknown()])),
  Effect: t.Optional(t.Intersect([AccessEffectSchema, t.Unknown()])),
  MatchedRules: t.Optional(t.Intersect([ImpersonationMatchedRuleListSchema, t.Unknown()])),
})

export const GetImpersonationRoleEffectRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ImpersonationRoleId: t.Intersect([ImpersonationRoleIdSchema, t.Unknown()]),
    TargetUser: t.Intersect([EntityIdentifierSchema, t.Unknown()]),
  },
  { title: 'GetImpersonationRoleEffectRequest' },
)

export const DnsRecordSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Hostname: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A DNS record uploaded to your DNS provider.' },
)

export const DnsRecordsSchema = t.Array(DnsRecordSchema)

export const DnsRecordVerificationStatusSchema = t.UnionEnum(['PENDING', 'VERIFIED', 'FAILED'], {
  default: undefined,
})

export const GetMailDomainResponseSchema = t.Object({
  Records: t.Optional(t.Intersect([DnsRecordsSchema, t.Unknown()])),
  IsTestDomain: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  IsDefault: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  OwnershipVerificationStatus: t.Optional(
    t.Intersect([DnsRecordVerificationStatusSchema, t.Unknown()]),
  ),
  DkimVerificationStatus: t.Optional(t.Intersect([DnsRecordVerificationStatusSchema, t.Unknown()])),
})

export const GetMailDomainRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Intersect([WorkMailDomainNameSchema, t.Unknown()]),
  },
  { title: 'GetMailDomainRequest' },
)

export const MailboxQuotaSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MailboxSizeSchema = t.Number({ format: 'double', minimum: 0 })

export const GetMailboxDetailsResponseSchema = t.Object({
  MailboxQuota: t.Optional(t.Intersect([MailboxQuotaSchema, t.Unknown()])),
  MailboxSize: t.Optional(t.Intersect([MailboxSizeSchema, t.Unknown()])),
})

export const GetMailboxDetailsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
  },
  { title: 'GetMailboxDetailsRequest' },
)

export const MobileDeviceAccessMatchedRuleSchema = t.Object(
  {
    MobileDeviceAccessRuleId: t.Optional(
      t.Intersect([MobileDeviceAccessRuleIdSchema, t.Unknown()]),
    ),
    Name: t.Optional(t.Intersect([MobileDeviceAccessRuleNameSchema, t.Unknown()])),
  },
  { description: 'The rule that a simulated user matches.' },
)

export const MobileDeviceAccessMatchedRuleListSchema = t.Array(
  MobileDeviceAccessMatchedRuleSchema,
  { minItems: 0, maxItems: 10 },
)

export const GetMobileDeviceAccessEffectResponseSchema = t.Object({
  Effect: t.Optional(t.Intersect([MobileDeviceAccessRuleEffectSchema, t.Unknown()])),
  MatchedRules: t.Optional(t.Intersect([MobileDeviceAccessMatchedRuleListSchema, t.Unknown()])),
})

export const GetMobileDeviceAccessEffectRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DeviceType: t.Optional(t.Intersect([DeviceTypeSchema, t.Unknown()])),
    DeviceModel: t.Optional(t.Intersect([DeviceModelSchema, t.Unknown()])),
    DeviceOperatingSystem: t.Optional(t.Intersect([DeviceOperatingSystemSchema, t.Unknown()])),
    DeviceUserAgent: t.Optional(t.Intersect([DeviceUserAgentSchema, t.Unknown()])),
  },
  { title: 'GetMobileDeviceAccessEffectRequest' },
)

export const GetMobileDeviceAccessOverrideResponseSchema = t.Object({
  UserId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
  DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
  Effect: t.Optional(t.Intersect([MobileDeviceAccessRuleEffectSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([MobileDeviceAccessRuleDescriptionSchema, t.Unknown()])),
  DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetMobileDeviceAccessOverrideRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([EntityIdentifierSchema, t.Unknown()]),
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
  },
  { title: 'GetMobileDeviceAccessOverrideRequest' },
)

export const AccessControlRuleDescriptionSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 0,
  maxLength: 255,
})

export const IpRangeSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])/([0-9]|[12][0-9]|3[0-2])$',
  minLength: 1,
  maxLength: 18,
})

export const IpRangeListSchema = t.Array(IpRangeSchema, { minItems: 0, maxItems: 1024 })

export const ActionsListSchema = t.Array(AccessControlRuleActionSchema, {
  minItems: 0,
  maxItems: 10,
})

export const UserIdListSchema = t.Array(WorkMailIdentifierSchema, { minItems: 0, maxItems: 10 })

export const ImpersonationRoleIdListSchema = t.Array(ImpersonationRoleIdSchema, {
  minItems: 0,
  maxItems: 10,
})

export const AccessControlRuleSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AccessControlRuleNameSchema, t.Unknown()])),
    Effect: t.Optional(t.Intersect([AccessControlRuleEffectSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([AccessControlRuleDescriptionSchema, t.Unknown()])),
    IpRanges: t.Optional(t.Intersect([IpRangeListSchema, t.Unknown()])),
    NotIpRanges: t.Optional(t.Intersect([IpRangeListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionsListSchema, t.Unknown()])),
    NotActions: t.Optional(t.Intersect([ActionsListSchema, t.Unknown()])),
    UserIds: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
    NotUserIds: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ImpersonationRoleIds: t.Optional(t.Intersect([ImpersonationRoleIdListSchema, t.Unknown()])),
    NotImpersonationRoleIds: t.Optional(t.Intersect([ImpersonationRoleIdListSchema, t.Unknown()])),
  },
  { description: 'A rule that controls access to an WorkMail organization.' },
)

export const AccessControlRulesListSchema = t.Array(AccessControlRuleSchema, {
  minItems: 0,
  maxItems: 10,
})

export const ListAccessControlRulesResponseSchema = t.Object({
  Rules: t.Optional(t.Intersect([AccessControlRulesListSchema, t.Unknown()])),
})

export const ListAccessControlRulesRequestSchema = t.Object(
  { OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]) },
  { title: 'ListAccessControlRulesRequest' },
)

export const AliasesSchema = t.Array(EmailAddressSchema)

export const NextTokenSchema = t.String({
  pattern: '[\\S\\s]*|[a-zA-Z0-9/+=]{1,1024}',
  minLength: 1,
  maxLength: 1024,
})

export const ListAliasesResponseSchema = t.Object({
  Aliases: t.Optional(t.Intersect([AliasesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAliasesRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAliasesRequest' },
)

export const AvailabilityProviderTypeSchema = t.UnionEnum(['EWS', 'LAMBDA'], { default: undefined })

export const RedactedEwsAvailabilityProviderSchema = t.Object(
  {
    EwsEndpoint: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    EwsUsername: t.Optional(t.Intersect([ExternalUserNameSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an EWS based availability provider when returned from the service. It does not contain the password of the endpoint.',
  },
)

export const AvailabilityConfigurationSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    ProviderType: t.Optional(t.Intersect([AvailabilityProviderTypeSchema, t.Unknown()])),
    EwsProvider: t.Optional(t.Intersect([RedactedEwsAvailabilityProviderSchema, t.Unknown()])),
    LambdaProvider: t.Optional(t.Intersect([LambdaAvailabilityProviderSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
  },
)

export const AvailabilityConfigurationListSchema = t.Array(AvailabilityConfigurationSchema)

export const ListAvailabilityConfigurationsResponseSchema = t.Object({
  AvailabilityConfigurations: t.Optional(
    t.Intersect([AvailabilityConfigurationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListAvailabilityConfigurationsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAvailabilityConfigurationsRequest' },
)

export const MemberTypeSchema = t.UnionEnum(['GROUP', 'USER'], { default: undefined })

export const MemberSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([MemberTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EntityStateSchema, t.Unknown()])),
    EnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DisabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The representation of a user or group.' },
)

export const MembersSchema = t.Array(MemberSchema)

export const ListGroupMembersResponseSchema = t.Object({
  Members: t.Optional(t.Intersect([MembersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListGroupMembersRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    GroupId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListGroupMembersRequest' },
)

export const GroupSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GroupNameSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EntityStateSchema, t.Unknown()])),
    EnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DisabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The representation of an WorkMail group.' },
)

export const GroupsSchema = t.Array(GroupSchema)

export const ListGroupsResponseSchema = t.Object({
  Groups: t.Optional(t.Intersect([GroupsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListGroupsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListGroupsRequest' },
)

export const ImpersonationRoleSchema = t.Object(
  {
    ImpersonationRoleId: t.Optional(t.Intersect([ImpersonationRoleIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ImpersonationRoleNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ImpersonationRoleTypeSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'An impersonation role for the given WorkMail organization.' },
)

export const ImpersonationRoleListSchema = t.Array(ImpersonationRoleSchema, {
  minItems: 0,
  maxItems: 20,
})

export const ListImpersonationRolesResponseSchema = t.Object({
  Roles: t.Optional(t.Intersect([ImpersonationRoleListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListImpersonationRolesRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListImpersonationRolesRequest' },
)

export const MailDomainSummarySchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    DefaultDomain: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'The data for a given domain.' },
)

export const MailDomainsSchema = t.Array(MailDomainSummarySchema)

export const ListMailDomainsResponseSchema = t.Object({
  MailDomains: t.Optional(t.Intersect([MailDomainsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMailDomainsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListMailDomainsRequest' },
)

export const MailboxExportJobSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([MailboxExportJobIdSchema, t.Unknown()])),
    EntityId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    S3BucketName: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    S3Path: t.Optional(t.Intersect([S3ObjectKeySchema, t.Unknown()])),
    EstimatedProgress: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([MailboxExportJobStateSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The details of a mailbox export job, including the user or resource ID associated with the mailbox and the S3 bucket that the mailbox contents are exported to.',
  },
)

export const JobsSchema = t.Array(MailboxExportJobSchema)

export const ListMailboxExportJobsResponseSchema = t.Object({
  Jobs: t.Optional(t.Intersect([JobsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMailboxExportJobsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMailboxExportJobsRequest' },
)

export const PermissionTypeSchema = t.UnionEnum(['FULL_ACCESS', 'SEND_AS', 'SEND_ON_BEHALF'], {
  default: undefined,
})

export const PermissionValuesSchema = t.Array(PermissionTypeSchema)

export const PermissionSchema = t.Object(
  {
    GranteeId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    GranteeType: t.Intersect([MemberTypeSchema, t.Unknown()]),
    PermissionValues: t.Intersect([PermissionValuesSchema, t.Unknown()]),
  },
  {
    description:
      'Permission granted to a user, group, or resource to access a certain aspect of another user, group, or resource mailbox.',
  },
)

export const PermissionsSchema = t.Array(PermissionSchema)

export const ListMailboxPermissionsResponseSchema = t.Object({
  Permissions: t.Optional(t.Intersect([PermissionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMailboxPermissionsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMailboxPermissionsRequest' },
)

export const MobileDeviceAccessOverrideSchema = t.Object(
  {
    UserId: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    Effect: t.Optional(t.Intersect([MobileDeviceAccessRuleEffectSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MobileDeviceAccessRuleDescriptionSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The override object.' },
)

export const MobileDeviceAccessOverridesListSchema = t.Array(MobileDeviceAccessOverrideSchema)

export const ListMobileDeviceAccessOverridesResponseSchema = t.Object({
  Overrides: t.Optional(t.Intersect([MobileDeviceAccessOverridesListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListMobileDeviceAccessOverridesRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Optional(t.Intersect([EntityIdentifierSchema, t.Unknown()])),
    DeviceId: t.Optional(t.Intersect([DeviceIdSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMobileDeviceAccessOverridesRequest' },
)

export const MobileDeviceAccessRuleSchema = t.Object(
  {
    MobileDeviceAccessRuleId: t.Optional(
      t.Intersect([MobileDeviceAccessRuleIdSchema, t.Unknown()]),
    ),
    Name: t.Optional(t.Intersect([MobileDeviceAccessRuleNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([MobileDeviceAccessRuleDescriptionSchema, t.Unknown()])),
    Effect: t.Optional(t.Intersect([MobileDeviceAccessRuleEffectSchema, t.Unknown()])),
    DeviceTypes: t.Optional(t.Intersect([DeviceTypeListSchema, t.Unknown()])),
    NotDeviceTypes: t.Optional(t.Intersect([DeviceTypeListSchema, t.Unknown()])),
    DeviceModels: t.Optional(t.Intersect([DeviceModelListSchema, t.Unknown()])),
    NotDeviceModels: t.Optional(t.Intersect([DeviceModelListSchema, t.Unknown()])),
    DeviceOperatingSystems: t.Optional(t.Intersect([DeviceOperatingSystemListSchema, t.Unknown()])),
    NotDeviceOperatingSystems: t.Optional(
      t.Intersect([DeviceOperatingSystemListSchema, t.Unknown()]),
    ),
    DeviceUserAgents: t.Optional(t.Intersect([DeviceUserAgentListSchema, t.Unknown()])),
    NotDeviceUserAgents: t.Optional(t.Intersect([DeviceUserAgentListSchema, t.Unknown()])),
    DateCreated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DateModified: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A rule that controls access to mobile devices for an WorkMail group.' },
)

export const MobileDeviceAccessRulesListSchema = t.Array(MobileDeviceAccessRuleSchema, {
  minItems: 0,
  maxItems: 10,
})

export const ListMobileDeviceAccessRulesResponseSchema = t.Object({
  Rules: t.Optional(t.Intersect([MobileDeviceAccessRulesListSchema, t.Unknown()])),
})

export const ListMobileDeviceAccessRulesRequestSchema = t.Object(
  { OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]) },
  { title: 'ListMobileDeviceAccessRulesRequest' },
)

export const OrganizationSummarySchema = t.Object(
  {
    OrganizationId: t.Optional(t.Intersect([OrganizationIdSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([OrganizationNameSchema, t.Unknown()])),
    DefaultMailDomain: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The representation of an organization.' },
)

export const OrganizationSummariesSchema = t.Array(OrganizationSummarySchema)

export const ListOrganizationsResponseSchema = t.Object({
  OrganizationSummaries: t.Optional(t.Intersect([OrganizationSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListOrganizationsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListOrganizationsRequest' },
)

export const DelegateSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Type: t.Intersect([MemberTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The name of the attribute, which is one of the values defined in the UserAttribute enumeration.',
  },
)

export const ResourceDelegatesSchema = t.Array(DelegateSchema)

export const ListResourceDelegatesResponseSchema = t.Object({
  Delegates: t.Optional(t.Intersect([ResourceDelegatesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListResourceDelegatesRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourceDelegatesRequest' },
)

export const ResourceSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EntityStateSchema, t.Unknown()])),
    EnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DisabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The representation of a resource.' },
)

export const ResourcesSchema = t.Array(ResourceSchema)

export const ListResourcesResponseSchema = t.Object({
  Resources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListResourcesRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListResourcesRequest' },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'Describes a tag applied to a resource.' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const UserSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([WorkMailIdentifierSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([EntityStateSchema, t.Unknown()])),
    UserRole: t.Optional(t.Intersect([UserRoleSchema, t.Unknown()])),
    EnabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DisabledDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The representation of an WorkMail user.' },
)

export const UsersSchema = t.Array(UserSchema)

export const ListUsersResponseSchema = t.Object({
  Users: t.Optional(t.Intersect([UsersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListUsersRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListUsersRequest' },
)

export const PutAccessControlRuleResponseSchema = t.Object({})

export const PutAccessControlRuleRequestSchema = t.Object(
  {
    Name: t.Intersect([AccessControlRuleNameSchema, t.Unknown()]),
    Effect: t.Intersect([AccessControlRuleEffectSchema, t.Unknown()]),
    Description: t.Intersect([AccessControlRuleDescriptionSchema, t.Unknown()]),
    IpRanges: t.Optional(t.Intersect([IpRangeListSchema, t.Unknown()])),
    NotIpRanges: t.Optional(t.Intersect([IpRangeListSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionsListSchema, t.Unknown()])),
    NotActions: t.Optional(t.Intersect([ActionsListSchema, t.Unknown()])),
    UserIds: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
    NotUserIds: t.Optional(t.Intersect([UserIdListSchema, t.Unknown()])),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ImpersonationRoleIds: t.Optional(t.Intersect([ImpersonationRoleIdListSchema, t.Unknown()])),
    NotImpersonationRoleIds: t.Optional(t.Intersect([ImpersonationRoleIdListSchema, t.Unknown()])),
  },
  { title: 'PutAccessControlRuleRequest' },
)

export const PutEmailMonitoringConfigurationResponseSchema = t.Object({})

export const PutEmailMonitoringConfigurationRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    LogGroupArn: t.Intersect([LogGroupArnSchema, t.Unknown()]),
  },
  { title: 'PutEmailMonitoringConfigurationRequest' },
)

export const PutInboundDmarcSettingsResponseSchema = t.Object({})

export const BooleanObjectSchema = t.Boolean()

export const PutInboundDmarcSettingsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Enforced: t.Intersect([BooleanObjectSchema, t.Unknown()]),
  },
  { title: 'PutInboundDmarcSettingsRequest' },
)

export const PutMailboxPermissionsResponseSchema = t.Object({})

export const PutMailboxPermissionsRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    GranteeId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    PermissionValues: t.Intersect([PermissionValuesSchema, t.Unknown()]),
  },
  { title: 'PutMailboxPermissionsRequest' },
)

export const PutMobileDeviceAccessOverrideResponseSchema = t.Object({})

export const PutMobileDeviceAccessOverrideRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([EntityIdentifierSchema, t.Unknown()]),
    DeviceId: t.Intersect([DeviceIdSchema, t.Unknown()]),
    Effect: t.Intersect([MobileDeviceAccessRuleEffectSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([MobileDeviceAccessRuleDescriptionSchema, t.Unknown()])),
  },
  { title: 'PutMobileDeviceAccessOverrideRequest' },
)

export const PutRetentionPolicyResponseSchema = t.Object({})

export const PolicyDescriptionSchema = t.String({
  pattern: "[\\w\\d\\s\\S\\-!?=,.;:'_]+",
  maxLength: 256,
})

export const PutRetentionPolicyRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    Id: t.Optional(t.Intersect([ShortStringSchema, t.Unknown()])),
    Name: t.Intersect([ShortStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([PolicyDescriptionSchema, t.Unknown()])),
    FolderConfigurations: t.Intersect([FolderConfigurationsSchema, t.Unknown()]),
  },
  { title: 'PutRetentionPolicyRequest' },
)

export const RegisterMailDomainResponseSchema = t.Object({})

export const RegisterMailDomainRequestSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([IdempotencyClientTokenSchema, t.Unknown()])),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Intersect([WorkMailDomainNameSchema, t.Unknown()]),
  },
  { title: 'RegisterMailDomainRequest' },
)

export const RegisterToWorkMailResponseSchema = t.Object({})

export const RegisterToWorkMailRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    Email: t.Intersect([EmailAddressSchema, t.Unknown()]),
  },
  { title: 'RegisterToWorkMailRequest' },
)

export const EntityAlreadyRegisteredExceptionSchema = t.Unknown()

export const ResetPasswordResponseSchema = t.Object({})

export const ResetPasswordRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    Password: t.Intersect([PasswordSchema, t.Unknown()]),
  },
  { title: 'ResetPasswordRequest' },
)

export const StartMailboxExportJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([MailboxExportJobIdSchema, t.Unknown()])),
})

export const StartMailboxExportJobRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([IdempotencyClientTokenSchema, t.Unknown()]),
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    KmsKeyArn: t.Intersect([KmsKeyArnSchema, t.Unknown()]),
    S3BucketName: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    S3Prefix: t.Intersect([S3ObjectKeySchema, t.Unknown()]),
  },
  { title: 'StartMailboxExportJobRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TooManyTagsExceptionSchema = t.Unknown()

export const TestAvailabilityConfigurationResponseSchema = t.Object({
  TestPassed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const TestAvailabilityConfigurationRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    EwsProvider: t.Optional(EwsAvailabilityProviderSchema),
    LambdaProvider: t.Optional(LambdaAvailabilityProviderSchema),
  },
  { title: 'TestAvailabilityConfigurationRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([AmazonResourceNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAvailabilityConfigurationResponseSchema = t.Object({})

export const UpdateAvailabilityConfigurationRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    EwsProvider: t.Optional(t.Intersect([EwsAvailabilityProviderSchema, t.Unknown()])),
    LambdaProvider: t.Optional(t.Intersect([LambdaAvailabilityProviderSchema, t.Unknown()])),
  },
  { title: 'UpdateAvailabilityConfigurationRequest' },
)

export const UpdateDefaultMailDomainResponseSchema = t.Object({})

export const UpdateDefaultMailDomainRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    DomainName: t.Intersect([WorkMailDomainNameSchema, t.Unknown()]),
  },
  { title: 'UpdateDefaultMailDomainRequest' },
)

export const UpdateImpersonationRoleResponseSchema = t.Object({})

export const UpdateImpersonationRoleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ImpersonationRoleId: t.Intersect([ImpersonationRoleIdSchema, t.Unknown()]),
    Name: t.Intersect([ImpersonationRoleNameSchema, t.Unknown()]),
    Type: t.Intersect([ImpersonationRoleTypeSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([ImpersonationRoleDescriptionSchema, t.Unknown()])),
    Rules: t.Intersect([ImpersonationRuleListSchema, t.Unknown()]),
  },
  { title: 'UpdateImpersonationRoleRequest' },
)

export const UpdateMailboxQuotaResponseSchema = t.Object({})

export const UpdateMailboxQuotaRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    UserId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    MailboxQuota: t.Intersect([MailboxQuotaSchema, t.Unknown()]),
  },
  { title: 'UpdateMailboxQuotaRequest' },
)

export const UpdateMobileDeviceAccessRuleResponseSchema = t.Object({})

export const UpdateMobileDeviceAccessRuleRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    MobileDeviceAccessRuleId: t.Intersect([MobileDeviceAccessRuleIdSchema, t.Unknown()]),
    Name: t.Intersect([MobileDeviceAccessRuleNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([MobileDeviceAccessRuleDescriptionSchema, t.Unknown()])),
    Effect: t.Intersect([MobileDeviceAccessRuleEffectSchema, t.Unknown()]),
    DeviceTypes: t.Optional(t.Intersect([DeviceTypeListSchema, t.Unknown()])),
    NotDeviceTypes: t.Optional(t.Intersect([DeviceTypeListSchema, t.Unknown()])),
    DeviceModels: t.Optional(t.Intersect([DeviceModelListSchema, t.Unknown()])),
    NotDeviceModels: t.Optional(t.Intersect([DeviceModelListSchema, t.Unknown()])),
    DeviceOperatingSystems: t.Optional(t.Intersect([DeviceOperatingSystemListSchema, t.Unknown()])),
    NotDeviceOperatingSystems: t.Optional(
      t.Intersect([DeviceOperatingSystemListSchema, t.Unknown()]),
    ),
    DeviceUserAgents: t.Optional(t.Intersect([DeviceUserAgentListSchema, t.Unknown()])),
    NotDeviceUserAgents: t.Optional(t.Intersect([DeviceUserAgentListSchema, t.Unknown()])),
  },
  { title: 'UpdateMobileDeviceAccessRuleRequest' },
)

export const UpdatePrimaryEmailAddressResponseSchema = t.Object({})

export const UpdatePrimaryEmailAddressRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    EntityId: t.Intersect([WorkMailIdentifierSchema, t.Unknown()]),
    Email: t.Intersect([EmailAddressSchema, t.Unknown()]),
  },
  { title: 'UpdatePrimaryEmailAddressRequest' },
)

export const UpdateResourceResponseSchema = t.Object({})

export const UpdateResourceRequestSchema = t.Object(
  {
    OrganizationId: t.Intersect([OrganizationIdSchema, t.Unknown()]),
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    BookingOptions: t.Optional(t.Intersect([BookingOptionsSchema, t.Unknown()])),
  },
  { title: 'UpdateResourceRequest' },
)

export const InvalidConfigurationExceptionSchema = t.Unknown()
