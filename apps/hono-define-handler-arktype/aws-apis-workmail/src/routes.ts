import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociateDelegateToResourceResponseSchema = type({})

export type AssociateDelegateToResourceResponse =
  typeof AssociateDelegateToResourceResponseSchema.infer

export const OrganizationIdSchema = type('string')
  .and(/^m-[0-9a-f]{32}$/)
  .narrow((data, ctx) => [...data].length === 34 || ctx.mustBe('exactly 34 characters'))

export type OrganizationId = typeof OrganizationIdSchema.infer

export const ResourceIdSchema = type('string')
  .and(/^r-[0-9a-f]{32}$/)
  .narrow((data, ctx) => [...data].length === 34 || ctx.mustBe('exactly 34 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const WorkMailIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type WorkMailIdentifier = typeof WorkMailIdentifierSchema.infer

export const AssociateDelegateToResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the resource exists.'),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The resource for which members (users or groups) are associated.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The member (user or group) to associate to the resource.'),
  ),
})

export type AssociateDelegateToResourceRequest =
  typeof AssociateDelegateToResourceRequestSchema.infer

export const EntityNotFoundExceptionSchema = type('unknown')

export type EntityNotFoundException = typeof EntityNotFoundExceptionSchema.infer

export const EntityStateExceptionSchema = type('unknown')

export type EntityStateException = typeof EntityStateExceptionSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const OrganizationNotFoundExceptionSchema = type('unknown')

export type OrganizationNotFoundException = typeof OrganizationNotFoundExceptionSchema.infer

export const OrganizationStateExceptionSchema = type('unknown')

export type OrganizationStateException = typeof OrganizationStateExceptionSchema.infer

export const AssociateMemberToGroupResponseSchema = type({})

export type AssociateMemberToGroupResponse = typeof AssociateMemberToGroupResponseSchema.infer

export const AssociateMemberToGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The group to which the member (user or group) is associated.'),
  ),
  MemberId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The member (user or group) to associate to the group.'),
  ),
})

export type AssociateMemberToGroupRequest = typeof AssociateMemberToGroupRequestSchema.infer

export const DirectoryServiceAuthenticationFailedExceptionSchema = type('unknown')

export type DirectoryServiceAuthenticationFailedException =
  typeof DirectoryServiceAuthenticationFailedExceptionSchema.infer

export const DirectoryUnavailableExceptionSchema = type('unknown')

export type DirectoryUnavailableException = typeof DirectoryUnavailableExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const ImpersonationTokenSchema = type('string')
  .and(/[\x21-\x7e]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ImpersonationToken = typeof ImpersonationTokenSchema.infer

export const ExpiresInSchema = type('number.integer')

export type ExpiresIn = typeof ExpiresInSchema.infer

export const AssumeImpersonationRoleResponseSchema = type({
  'Token?': type(ImpersonationTokenSchema).and(
    type('unknown').describe('The authentication token for the impersonation role.'),
  ),
  'ExpiresIn?': type(ExpiresInSchema).and(
    type('unknown').describe("The authentication token's validity, in seconds."),
  ),
})

export type AssumeImpersonationRoleResponse = typeof AssumeImpersonationRoleResponseSchema.infer

export const ImpersonationRoleIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRoleId = typeof ImpersonationRoleIdSchema.infer

export const AssumeImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization under which the impersonation role will be assumed.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID to assume.'),
  ),
})

export type AssumeImpersonationRoleRequest = typeof AssumeImpersonationRoleRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const CancelMailboxExportJobResponseSchema = type({})

export type CancelMailboxExportJobResponse = typeof CancelMailboxExportJobResponseSchema.infer

export const IdempotencyClientTokenSchema = type('string')
  .and(/[\x21-\x7e]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IdempotencyClientToken = typeof IdempotencyClientTokenSchema.infer

export const MailboxExportJobIdSchema = type('string')
  .and(/[A-Za-z0-9-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type MailboxExportJobId = typeof MailboxExportJobIdSchema.infer

export const CancelMailboxExportJobRequestSchema = type({
  ClientToken: type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  JobId: type(MailboxExportJobIdSchema).and(type('unknown').describe('The job ID.')),
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
})

export type CancelMailboxExportJobRequest = typeof CancelMailboxExportJobRequestSchema.infer

export const CreateAliasResponseSchema = type({})

export type CreateAliasResponse = typeof CreateAliasResponseSchema.infer

export const EmailAddressSchema = type('string')
  .and(/[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))

export type EmailAddress = typeof EmailAddressSchema.infer

export const CreateAliasRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the member (user or group) exists.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The member (user or group) to which this alias is added.'),
  ),
  Alias: type(EmailAddressSchema).and(
    type('unknown').describe('The alias to add to the member set.'),
  ),
})

export type CreateAliasRequest = typeof CreateAliasRequestSchema.infer

export const EmailAddressInUseExceptionSchema = type('unknown')

export type EmailAddressInUseException = typeof EmailAddressInUseExceptionSchema.infer

export const MailDomainNotFoundExceptionSchema = type('unknown')

export type MailDomainNotFoundException = typeof MailDomainNotFoundExceptionSchema.infer

export const MailDomainStateExceptionSchema = type('unknown')

export type MailDomainStateException = typeof MailDomainStateExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const CreateAvailabilityConfigurationResponseSchema = type({})

export type CreateAvailabilityConfigurationResponse =
  typeof CreateAvailabilityConfigurationResponseSchema.infer

export const DomainNameSchema = type('string')
  .and(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const UrlSchema = type('string')
  .and(/https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?\/.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Url = typeof UrlSchema.infer

export const ExternalUserNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ExternalUserName = typeof ExternalUserNameSchema.infer

export const PasswordSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Password = typeof PasswordSchema.infer

export const EwsAvailabilityProviderSchema = type({
  EwsEndpoint: type(UrlSchema).and(
    type('unknown').describe('The endpoint of the remote EWS server.'),
  ),
  EwsUsername: type(ExternalUserNameSchema).and(
    type('unknown').describe('The username used to authenticate the remote EWS server.'),
  ),
  EwsPassword: type(PasswordSchema).and(
    type('unknown').describe('The password used to authenticate the remote EWS server.'),
  ),
}).describe(
  'Describes an EWS based availability provider. This is only used as input to the service.',
)

export type EwsAvailabilityProvider = typeof EwsAvailabilityProviderSchema.infer

export const LambdaArnSchema = type('string')
  .and(
    /arn:aws:lambda:[a-z]{2}-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9\-_\.]+(:(\$LATEST|[a-zA-Z0-9\-_]+))?/,
  )
  .narrow((data, ctx) => [...data].length >= 49 || ctx.mustBe('at least 49 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LambdaArn = typeof LambdaArnSchema.infer

export const LambdaAvailabilityProviderSchema = type({
  LambdaArn: type(LambdaArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Lambda that acts as the availability provider.',
    ),
  ),
}).describe('Describes a Lambda based availability provider.')

export type LambdaAvailabilityProvider = typeof LambdaAvailabilityProviderSchema.infer

export const CreateAvailabilityConfigurationRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe(
      'An idempotent token that ensures that an API request is executed only once.',
    ),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be created.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The domain to which the provider applies.'),
  ),
  'EwsProvider?': type(EwsAvailabilityProviderSchema).and(
    type('unknown').describe(
      'Exchange Web Services (EWS) availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
    ),
  ),
  'LambdaProvider?': type(LambdaAvailabilityProviderSchema).and(
    type('unknown').describe(
      'Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
    ),
  ),
})

export type CreateAvailabilityConfigurationRequest =
  typeof CreateAvailabilityConfigurationRequestSchema.infer

export const NameAvailabilityExceptionSchema = type('unknown')

export type NameAvailabilityException = typeof NameAvailabilityExceptionSchema.infer

export const CreateGroupResponseSchema = type({
  'GroupId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the group.'),
  ),
})

export type CreateGroupResponse = typeof CreateGroupResponseSchema.infer

export const GroupNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GroupName = typeof GroupNameSchema.infer

export const CreateGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization under which the group is to be created.'),
  ),
  Name: type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
})

export type CreateGroupRequest = typeof CreateGroupRequestSchema.infer

export const ReservedNameExceptionSchema = type('unknown')

export type ReservedNameException = typeof ReservedNameExceptionSchema.infer

export const CreateImpersonationRoleResponseSchema = type({
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The new impersonation role ID.'),
  ),
})

export type CreateImpersonationRoleResponse = typeof CreateImpersonationRoleResponseSchema.infer

export const ImpersonationRoleNameSchema = type('string')
  .and(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRoleName = typeof ImpersonationRoleNameSchema.infer

export const ImpersonationRoleTypeSchema = type("'FULL_ACCESS' | 'READ_ONLY'")

export type ImpersonationRoleType = typeof ImpersonationRoleTypeSchema.infer

export const ImpersonationRoleDescriptionSchema = type('string')
  .and(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ImpersonationRoleDescription = typeof ImpersonationRoleDescriptionSchema.infer

export const ImpersonationRuleIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRuleId = typeof ImpersonationRuleIdSchema.infer

export const ImpersonationRuleNameSchema = type('string')
  .and(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ImpersonationRuleName = typeof ImpersonationRuleNameSchema.infer

export const ImpersonationRuleDescriptionSchema = type('string')
  .and(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ImpersonationRuleDescription = typeof ImpersonationRuleDescriptionSchema.infer

export const AccessEffectSchema = type("'ALLOW' | 'DENY'")

export type AccessEffect = typeof AccessEffectSchema.infer

export const EntityIdentifierSchema = type('string')
  .and(/[a-zA-Z0-9._%+@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EntityIdentifier = typeof EntityIdentifierSchema.infer

export const TargetUsersSchema = type(type(EntityIdentifierSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type TargetUsers = typeof TargetUsersSchema.infer

export const ImpersonationRuleSchema = type({
  ImpersonationRuleId: type(ImpersonationRuleIdSchema).and(
    type('unknown').describe('The identifier of the rule.'),
  ),
  'Name?': type(ImpersonationRuleNameSchema).and(type('unknown').describe('The rule name.')),
  'Description?': type(ImpersonationRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  Effect: type(AccessEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches the input. Allowed effect values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'TargetUsers?': type(TargetUsersSchema).and(
    type('unknown').describe('A list of user IDs that match the rule.'),
  ),
  'NotTargetUsers?': type(TargetUsersSchema).and(
    type('unknown').describe("A list of user IDs that don't match the rule."),
  ),
}).describe('The rules for the given impersonation role.')

export type ImpersonationRule = typeof ImpersonationRuleSchema.infer

export const ImpersonationRuleListSchema = type(type(ImpersonationRuleSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ImpersonationRuleList = typeof ImpersonationRuleListSchema.infer

export const CreateImpersonationRoleRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization to create the new impersonation role within.',
    ),
  ),
  Name: type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The name of the new impersonation role.'),
  ),
  Type: type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe(
      "The impersonation role's type. The available impersonation role types are <code>READ_ONLY</code> or <code>FULL_ACCESS</code>.",
    ),
  ),
  'Description?': type(ImpersonationRoleDescriptionSchema).and(
    type('unknown').describe('The description of the new impersonation role.'),
  ),
  Rules: type(ImpersonationRuleListSchema).and(
    type('unknown').describe('The list of rules for the impersonation role.'),
  ),
})

export type CreateImpersonationRoleRequest = typeof CreateImpersonationRoleRequestSchema.infer

export const MobileDeviceAccessRuleIdSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type MobileDeviceAccessRuleId = typeof MobileDeviceAccessRuleIdSchema.infer

export const CreateMobileDeviceAccessRuleResponseSchema = type({
  'MobileDeviceAccessRuleId?': type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The identifier for the newly created mobile device access rule.'),
  ),
})

export type CreateMobileDeviceAccessRuleResponse =
  typeof CreateMobileDeviceAccessRuleResponseSchema.infer

export const MobileDeviceAccessRuleNameSchema = type('string')
  .and(/[\S\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type MobileDeviceAccessRuleName = typeof MobileDeviceAccessRuleNameSchema.infer

export const MobileDeviceAccessRuleDescriptionSchema = type('string')
  .and(/[\S\s]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MobileDeviceAccessRuleDescription = typeof MobileDeviceAccessRuleDescriptionSchema.infer

export const MobileDeviceAccessRuleEffectSchema = type("'ALLOW' | 'DENY'")

export type MobileDeviceAccessRuleEffect = typeof MobileDeviceAccessRuleEffectSchema.infer

export const DeviceTypeSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceType = typeof DeviceTypeSchema.infer

export const DeviceTypeListSchema = type(type(DeviceTypeSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceTypeList = typeof DeviceTypeListSchema.infer

export const DeviceModelSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceModel = typeof DeviceModelSchema.infer

export const DeviceModelListSchema = type(type(DeviceModelSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceModelList = typeof DeviceModelListSchema.infer

export const DeviceOperatingSystemSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceOperatingSystem = typeof DeviceOperatingSystemSchema.infer

export const DeviceOperatingSystemListSchema = type(type(DeviceOperatingSystemSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceOperatingSystemList = typeof DeviceOperatingSystemListSchema.infer

export const DeviceUserAgentSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceUserAgent = typeof DeviceUserAgentSchema.infer

export const DeviceUserAgentListSchema = type(type(DeviceUserAgentSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DeviceUserAgentList = typeof DeviceUserAgentListSchema.infer

export const CreateMobileDeviceAccessRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization under which the rule will be created.'),
  ),
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  Name: type(MobileDeviceAccessRuleNameSchema).and(type('unknown').describe('The rule name.')),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  Effect: type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'DeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe('Device types that the rule will match.'),
  ),
  'NotDeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe(
      'Device types that the rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe('Device models that the rule will match.'),
  ),
  'NotDeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe(
      'Device models that the rule <b>will not</b> match. All other device models will match.',
    ),
  ),
  'DeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe('Device operating systems that the rule will match.'),
  ),
  'NotDeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe(
      'Device operating systems that the rule <b>will not</b> match. All other device operating systems will match.',
    ),
  ),
  'DeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe('Device user agents that the rule will match.'),
  ),
  'NotDeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe(
      'Device user agents that the rule <b>will not</b> match. All other device user agents will match.',
    ),
  ),
})

export type CreateMobileDeviceAccessRuleRequest =
  typeof CreateMobileDeviceAccessRuleRequestSchema.infer

export const CreateOrganizationResponseSchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The organization ID.'),
  ),
})

export type CreateOrganizationResponse = typeof CreateOrganizationResponseSchema.infer

export const DirectoryIdSchema = type('string')
  .and(/^d-[0-9a-f]{10}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type DirectoryId = typeof DirectoryIdSchema.infer

export const OrganizationNameSchema = type('string')
  .and(/^(?!d-)([\da-zA-Z]+)([-][\da-zA-Z]+)*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 62 || ctx.mustBe('at most 62 characters'))

export type OrganizationName = typeof OrganizationNameSchema.infer

export const HostedZoneIdSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type HostedZoneId = typeof HostedZoneIdSchema.infer

export const DomainSchema = type({
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe('The fully qualified domain name.'),
  ),
  'HostedZoneId?': type(HostedZoneIdSchema).and(
    type('unknown').describe(
      'The hosted zone ID for a domain hosted in Route 53. Required when configuring a domain hosted in Route 53.',
    ),
  ),
}).describe(
  '<p>The domain to associate with an WorkMail organization.</p> <p>When you configure a domain hosted in Amazon Route 53 (Route 53), all recommended DNS records are added to the organization when you create it. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> in the <i>WorkMail Administrator Guide</i>.</p>',
)

export type Domain = typeof DomainSchema.infer

export const DomainsSchema = type(type(DomainSchema).array()).and(type('0 <= unknown[] <= 5'))

export type Domains = typeof DomainsSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CreateOrganizationRequestSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The AWS Directory Service directory ID.'),
  ),
  Alias: type(OrganizationNameSchema).and(type('unknown').describe('The organization alias.')),
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token associated with the request.'),
  ),
  'Domains?': type(DomainsSchema).and(
    type('unknown').describe('The email domains to associate with the organization.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a customer managed key from AWS KMS.',
    ),
  ),
  'EnableInteroperability?': type(BooleanSchema).and(
    type('unknown').describe(
      'When <code>true</code>, allows organization interoperability between WorkMail and Microsoft Exchange. If <code>true</code>, you must include a AD Connector directory ID in the request.',
    ),
  ),
})

export type CreateOrganizationRequest = typeof CreateOrganizationRequestSchema.infer

export const DirectoryInUseExceptionSchema = type('unknown')

export type DirectoryInUseException = typeof DirectoryInUseExceptionSchema.infer

export const CreateResourceResponseSchema = type({
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the new resource.'),
  ),
})

export type CreateResourceResponse = typeof CreateResourceResponseSchema.infer

export const ResourceNameSchema = type('string')
  .and(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const ResourceTypeSchema = type("'ROOM' | 'EQUIPMENT'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const CreateResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization for which the resource is created.',
    ),
  ),
  Name: type(ResourceNameSchema).and(type('unknown').describe('The name of the new resource.')),
  Type: type(ResourceTypeSchema).and(
    type('unknown').describe(
      'The type of the new resource. The available types are <code>equipment</code> and <code>room</code>.',
    ),
  ),
})

export type CreateResourceRequest = typeof CreateResourceRequestSchema.infer

export const CreateUserResponseSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the new user.'),
  ),
})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const UserNameSchema = type('string')
  .and(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UserName = typeof UserNameSchema.infer

export const StringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type String = typeof StringSchema.infer

export const CreateUserRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier of the organization for which the user is created.'),
  ),
  Name: type(UserNameSchema).and(
    type('unknown').describe(
      'The name for the new user. WorkMail directory user names have a maximum length of 64. All others have a maximum length of 20.',
    ),
  ),
  DisplayName: type(StringSchema).and(
    type('unknown').describe('The display name for the new user.'),
  ),
  Password: type(PasswordSchema).and(type('unknown').describe('The password for the new user.')),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const InvalidPasswordExceptionSchema = type('unknown')

export type InvalidPasswordException = typeof InvalidPasswordExceptionSchema.infer

export const DeleteAccessControlRuleResponseSchema = type({})

export type DeleteAccessControlRuleResponse = typeof DeleteAccessControlRuleResponseSchema.infer

export const AccessControlRuleNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AccessControlRuleName = typeof AccessControlRuleNameSchema.infer

export const DeleteAccessControlRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization.'),
  ),
  Name: type(AccessControlRuleNameSchema).and(
    type('unknown').describe('The name of the access control rule.'),
  ),
})

export type DeleteAccessControlRuleRequest = typeof DeleteAccessControlRuleRequestSchema.infer

export const DeleteAliasResponseSchema = type({})

export type DeleteAliasResponse = typeof DeleteAliasResponseSchema.infer

export const DeleteAliasRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the user exists.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier for the member (user or group) from which to have the aliases removed.',
    ),
  ),
  Alias: type(EmailAddressSchema).and(
    type('unknown').describe(
      "The aliases to be removed from the user's set of aliases. Duplicate entries in the list are collapsed into single entries (the list is transformed into a set).",
    ),
  ),
})

export type DeleteAliasRequest = typeof DeleteAliasRequestSchema.infer

export const DeleteAvailabilityConfigurationResponseSchema = type({})

export type DeleteAvailabilityConfigurationResponse =
  typeof DeleteAvailabilityConfigurationResponseSchema.infer

export const DeleteAvailabilityConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be deleted.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain for which the <code>AvailabilityConfiguration</code> will be deleted.',
    ),
  ),
})

export type DeleteAvailabilityConfigurationRequest =
  typeof DeleteAvailabilityConfigurationRequestSchema.infer

export const DeleteEmailMonitoringConfigurationResponseSchema = type({})

export type DeleteEmailMonitoringConfigurationResponse =
  typeof DeleteEmailMonitoringConfigurationResponseSchema.infer

export const DeleteEmailMonitoringConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization from which the email monitoring configuration is deleted.',
    ),
  ),
})

export type DeleteEmailMonitoringConfigurationRequest =
  typeof DeleteEmailMonitoringConfigurationRequestSchema.infer

export const DeleteGroupResponseSchema = type({})

export type DeleteGroupResponse = typeof DeleteGroupResponseSchema.infer

export const DeleteGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization that contains the group.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the group to be deleted.'),
  ),
})

export type DeleteGroupRequest = typeof DeleteGroupRequestSchema.infer

export const DeleteImpersonationRoleResponseSchema = type({})

export type DeleteImpersonationRoleResponse = typeof DeleteImpersonationRoleResponseSchema.infer

export const DeleteImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization from which to delete the impersonation role.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The ID of the impersonation role to delete.'),
  ),
})

export type DeleteImpersonationRoleRequest = typeof DeleteImpersonationRoleRequestSchema.infer

export const DeleteMailboxPermissionsResponseSchema = type({})

export type DeleteMailboxPermissionsResponse = typeof DeleteMailboxPermissionsResponseSchema.infer

export const DeleteMailboxPermissionsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization under which the member (user or group) exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the member (user or group) that owns the mailbox.'),
  ),
  GranteeId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the member (user or group) for which to delete granted permissions.',
    ),
  ),
})

export type DeleteMailboxPermissionsRequest = typeof DeleteMailboxPermissionsRequestSchema.infer

export const DeleteMobileDeviceAccessOverrideResponseSchema = type({})

export type DeleteMobileDeviceAccessOverrideResponse =
  typeof DeleteMobileDeviceAccessOverrideResponseSchema.infer

export const DeviceIdSchema = type('string')
  .and(/[A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type DeviceId = typeof DeviceIdSchema.infer

export const DeleteMobileDeviceAccessOverrideRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the access override will be deleted.',
    ),
  ),
  UserId: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail user for which you want to delete the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  DeviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The mobile device for which you delete the override. <code>DeviceId</code> is case insensitive.',
    ),
  ),
})

export type DeleteMobileDeviceAccessOverrideRequest =
  typeof DeleteMobileDeviceAccessOverrideRequestSchema.infer

export const DeleteMobileDeviceAccessRuleResponseSchema = type({})

export type DeleteMobileDeviceAccessRuleResponse =
  typeof DeleteMobileDeviceAccessRuleResponseSchema.infer

export const DeleteMobileDeviceAccessRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization under which the rule will be deleted.'),
  ),
  MobileDeviceAccessRuleId: type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The identifier of the rule to be deleted.'),
  ),
})

export type DeleteMobileDeviceAccessRuleRequest =
  typeof DeleteMobileDeviceAccessRuleRequestSchema.infer

export const DeleteOrganizationResponseSchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The organization ID.'),
  ),
  'State?': type(StringSchema).and(type('unknown').describe('The state of the organization.')),
})

export type DeleteOrganizationResponse = typeof DeleteOrganizationResponseSchema.infer

export const DeleteOrganizationRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token associated with the request.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  DeleteDirectory: type(BooleanSchema).and(
    type('unknown').describe(
      'If true, deletes the AWS Directory Service directory associated with the organization.',
    ),
  ),
})

export type DeleteOrganizationRequest = typeof DeleteOrganizationRequestSchema.infer

export const DeleteResourceResponseSchema = type({})

export type DeleteResourceResponse = typeof DeleteResourceResponseSchema.infer

export const DeleteResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization from which the resource is deleted.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the resource to be deleted.'),
  ),
})

export type DeleteResourceRequest = typeof DeleteResourceRequestSchema.infer

export const DeleteRetentionPolicyResponseSchema = type({})

export type DeleteRetentionPolicyResponse = typeof DeleteRetentionPolicyResponseSchema.infer

export const ShortStringSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ShortString = typeof ShortStringSchema.infer

export const DeleteRetentionPolicyRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  Id: type(ShortStringSchema).and(type('unknown').describe('The retention policy ID.')),
})

export type DeleteRetentionPolicyRequest = typeof DeleteRetentionPolicyRequestSchema.infer

export const DeleteUserResponseSchema = type({})

export type DeleteUserResponse = typeof DeleteUserResponseSchema.infer

export const DeleteUserRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The organization that contains the user to be deleted.'),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user to be deleted.'),
  ),
})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const DeregisterFromWorkMailResponseSchema = type({})

export type DeregisterFromWorkMailResponse = typeof DeregisterFromWorkMailResponseSchema.infer

export const DeregisterFromWorkMailRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the WorkMail entity exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the member (user or group) to be updated.'),
  ),
})

export type DeregisterFromWorkMailRequest = typeof DeregisterFromWorkMailRequestSchema.infer

export const DeregisterMailDomainResponseSchema = type({})

export type DeregisterMailDomainResponse = typeof DeregisterMailDomainResponseSchema.infer

export const WorkMailDomainNameSchema = type('string')
  .and(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 209 || ctx.mustBe('at most 209 characters'))

export type WorkMailDomainName = typeof WorkMailDomainNameSchema.infer

export const DeregisterMailDomainRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the domain will be deregistered.',
    ),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The domain to deregister in WorkMail and SES.'),
  ),
})

export type DeregisterMailDomainRequest = typeof DeregisterMailDomainRequestSchema.infer

export const MailDomainInUseExceptionSchema = type('unknown')

export type MailDomainInUseException = typeof MailDomainInUseExceptionSchema.infer

export const InvalidCustomSesConfigurationExceptionSchema = type('unknown')

export type InvalidCustomSesConfigurationException =
  typeof InvalidCustomSesConfigurationExceptionSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const LogGroupArnSchema = type('string')
  .and(/arn:aws:logs:[a-z\-0-9]*:[0-9]{12}:log-group:([\.\-_\/#A-Za-z0-9]+):\*$/)
  .narrow((data, ctx) => [...data].length >= 47 || ctx.mustBe('at least 47 characters'))
  .narrow((data, ctx) => [...data].length <= 562 || ctx.mustBe('at most 562 characters'))

export type LogGroupArn = typeof LogGroupArnSchema.infer

export const DescribeEmailMonitoringConfigurationResponseSchema = type({
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
    ),
  ),
  'LogGroupArn?': type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
    ),
  ),
})

export type DescribeEmailMonitoringConfigurationResponse =
  typeof DescribeEmailMonitoringConfigurationResponseSchema.infer

export const DescribeEmailMonitoringConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization for which the email monitoring configuration is described.',
    ),
  ),
})

export type DescribeEmailMonitoringConfigurationRequest =
  typeof DescribeEmailMonitoringConfigurationRequestSchema.infer

export const EntityStateSchema = type("'ENABLED' | 'DISABLED' | 'DELETED'")

export type EntityState = typeof EntityStateSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const DescribeGroupResponseSchema = type({
  'GroupId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the described group.'),
  ),
  'Name?': type(GroupNameSchema).and(type('unknown').describe('The name of the described group.')),
  'Email?': type(EmailAddressSchema).and(
    type('unknown').describe('The email of the described group.'),
  ),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a user was registered to WorkMail, in UNIX epoch time format.',
    ),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a user was deregistered from WorkMail, in UNIX epoch time format.',
    ),
  ),
})

export type DescribeGroupResponse = typeof DescribeGroupResponseSchema.infer

export const DescribeGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the group to be described.'),
  ),
})

export type DescribeGroupRequest = typeof DescribeGroupRequestSchema.infer

export const DescribeInboundDmarcSettingsResponseSchema = type({
  'Enforced?': type(BooleanSchema).and(
    type('unknown').describe('Lists the enforcement setting of the applied policy.'),
  ),
})

export type DescribeInboundDmarcSettingsResponse =
  typeof DescribeInboundDmarcSettingsResponseSchema.infer

export const DescribeInboundDmarcSettingsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('Lists the ID of the given organization.'),
  ),
})

export type DescribeInboundDmarcSettingsRequest =
  typeof DescribeInboundDmarcSettingsRequestSchema.infer

export const DescriptionSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters'))

export type Description = typeof DescriptionSchema.infer

export const S3BucketNameSchema = type('string')
  .and(/[A-Za-z0-9.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3BucketName = typeof S3BucketNameSchema.infer

export const S3ObjectKeySchema = type('string')
  .and(/[A-Za-z0-9!_.*'()\/-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1023 || ctx.mustBe('at most 1023 characters'))

export type S3ObjectKey = typeof S3ObjectKeySchema.infer

export const PercentageSchema = type('number.integer >= 0 & number.integer <= 100')

export type Percentage = typeof PercentageSchema.infer

export const MailboxExportJobStateSchema = type("'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'")

export type MailboxExportJobState = typeof MailboxExportJobStateSchema.infer

export const MailboxExportErrorInfoSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MailboxExportErrorInfo = typeof MailboxExportErrorInfoSchema.infer

export const DescribeMailboxExportJobResponseSchema = type({
  'EntityId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user or resource associated with the mailbox.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The mailbox export job description.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the Amazon Simple Storage Service (Amazon S3) bucket.',
    ),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
    ),
  ),
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket.'),
  ),
  'S3Prefix?': type(S3ObjectKeySchema).and(type('unknown').describe('The S3 bucket prefix.')),
  'S3Path?': type(S3ObjectKeySchema).and(
    type('unknown').describe(
      'The path to the S3 bucket and file that the mailbox export job is exporting to.',
    ),
  ),
  'EstimatedProgress?': type(PercentageSchema).and(
    type('unknown').describe(
      'The estimated progress of the mailbox export job, in percentage points.',
    ),
  ),
  'State?': type(MailboxExportJobStateSchema).and(
    type('unknown').describe('The state of the mailbox export job.'),
  ),
  'ErrorInfo?': type(MailboxExportErrorInfoSchema).and(
    type('unknown').describe('Error information for failed mailbox export jobs.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job start timestamp.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job end timestamp.'),
  ),
})

export type DescribeMailboxExportJobResponse = typeof DescribeMailboxExportJobResponseSchema.infer

export const DescribeMailboxExportJobRequestSchema = type({
  JobId: type(MailboxExportJobIdSchema).and(type('unknown').describe('The mailbox export job ID.')),
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
})

export type DescribeMailboxExportJobRequest = typeof DescribeMailboxExportJobRequestSchema.infer

export const AmazonResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceName = typeof AmazonResourceNameSchema.infer

export const DescribeOrganizationResponseSchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier of an organization.'),
  ),
  'Alias?': type(OrganizationNameSchema).and(
    type('unknown').describe('The alias for an organization.'),
  ),
  'State?': type(StringSchema).and(type('unknown').describe('The state of an organization.')),
  'DirectoryId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the directory associated with an WorkMail organization.',
    ),
  ),
  'DirectoryType?': type(StringSchema).and(
    type('unknown').describe('The type of directory associated with the WorkMail organization.'),
  ),
  'DefaultMailDomain?': type(StringSchema).and(
    type('unknown').describe('The default mail domain associated with the organization.'),
  ),
  'CompletedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date at which the organization became usable in the WorkMail context, in UNIX epoch time format.',
    ),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      '(Optional) The error message indicating if unexpected behavior was encountered with regards to the organization.',
    ),
  ),
  'ARN?': type(AmazonResourceNameSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the organization.'),
  ),
})

export type DescribeOrganizationResponse = typeof DescribeOrganizationResponseSchema.infer

export const DescribeOrganizationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization to be described.'),
  ),
})

export type DescribeOrganizationRequest = typeof DescribeOrganizationRequestSchema.infer

export const BookingOptionsSchema = type({
  'AutoAcceptRequests?': type(BooleanSchema).and(
    type('unknown').describe(
      "The resource's ability to automatically reply to requests. If disabled, delegates must be associated to the resource.",
    ),
  ),
  'AutoDeclineRecurringRequests?': type(BooleanSchema).and(
    type('unknown').describe(
      "The resource's ability to automatically decline any recurring requests.",
    ),
  ),
  'AutoDeclineConflictingRequests?': type(BooleanSchema).and(
    type('unknown').describe(
      "The resource's ability to automatically decline any conflicting requests.",
    ),
  ),
}).describe(
  'At least one delegate must be associated to the resource to disable automatic replies from the resource.',
)

export type BookingOptions = typeof BookingOptionsSchema.infer

export const DescribeResourceResponseSchema = type({
  'ResourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the described resource.'),
  ),
  'Email?': type(EmailAddressSchema).and(
    type('unknown').describe('The email of the described resource.'),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the described resource.'),
  ),
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the described resource.'),
  ),
  'BookingOptions?': type(BookingOptionsSchema).and(
    type('unknown').describe('The booking options for the described resource.'),
  ),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the resource: enabled (registered to WorkMail), disabled (deregistered or never registered to WorkMail), or deleted.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a resource was enabled for WorkMail, in UNIX epoch time format.',
    ),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when a resource was disabled from WorkMail, in UNIX epoch time format.',
    ),
  ),
})

export type DescribeResourceResponse = typeof DescribeResourceResponseSchema.infer

export const DescribeResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization for which the resource is described.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the resource to be described.'),
  ),
})

export type DescribeResourceRequest = typeof DescribeResourceRequestSchema.infer

export const UserRoleSchema = type("'USER' | 'RESOURCE' | 'SYSTEM_USER'")

export type UserRole = typeof UserRoleSchema.infer

export const DescribeUserResponseSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the described user.'),
  ),
  'Name?': type(UserNameSchema).and(type('unknown').describe('The name for the user.')),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the user.')),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('The display name of the user.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of a user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
    ),
  ),
  'UserRole?': type(UserRoleSchema).and(
    type('unknown').describe(
      'In certain cases, other entities are modeled as users. If interoperability is enabled, resources are imported into WorkMail as users. Because different WorkMail organizations rely on different directory types, administrators can distinguish between an unregistered user (account is disabled and has a user role) and the directory administrators. The values are USER, RESOURCE, and SYSTEM_USER.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the user was enabled for WorkMailusage, in UNIX epoch time format.',
    ),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the user was disabled for WorkMail usage, in UNIX epoch time format.',
    ),
  ),
})

export type DescribeUserResponse = typeof DescribeUserResponseSchema.infer

export const DescribeUserRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the user exists.'),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the user to be described.'),
  ),
})

export type DescribeUserRequest = typeof DescribeUserRequestSchema.infer

export const DisassociateDelegateFromResourceResponseSchema = type({})

export type DisassociateDelegateFromResourceResponse =
  typeof DisassociateDelegateFromResourceResponseSchema.infer

export const DisassociateDelegateFromResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the resource exists.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      "The identifier of the resource from which delegates' set members are removed. ",
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      "The identifier for the member (user, group) to be removed from the resource's delegates.",
    ),
  ),
})

export type DisassociateDelegateFromResourceRequest =
  typeof DisassociateDelegateFromResourceRequestSchema.infer

export const DisassociateMemberFromGroupResponseSchema = type({})

export type DisassociateMemberFromGroupResponse =
  typeof DisassociateMemberFromGroupResponseSchema.infer

export const DisassociateMemberFromGroupRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the group from which members are removed.'),
  ),
  MemberId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the member to be removed to the group.'),
  ),
})

export type DisassociateMemberFromGroupRequest =
  typeof DisassociateMemberFromGroupRequestSchema.infer

export const AccessControlRuleEffectSchema = type("'ALLOW' | 'DENY'")

export type AccessControlRuleEffect = typeof AccessControlRuleEffectSchema.infer

export const AccessControlRuleNameListSchema = type(type(AccessControlRuleNameSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AccessControlRuleNameList = typeof AccessControlRuleNameListSchema.infer

export const GetAccessControlEffectResponseSchema = type({
  'Effect?': type(AccessControlRuleEffectSchema).and(type('unknown').describe('The rule effect.')),
  'MatchedRules?': type(AccessControlRuleNameListSchema).and(
    type('unknown').describe('The rules that match the given parameters, resulting in an effect.'),
  ),
})

export type GetAccessControlEffectResponse = typeof GetAccessControlEffectResponseSchema.infer

export const IpAddressSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type IpAddress = typeof IpAddressSchema.infer

export const AccessControlRuleActionSchema = type('string')
  .and(/[a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type AccessControlRuleAction = typeof AccessControlRuleActionSchema.infer

export const GetAccessControlEffectRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization.'),
  ),
  IpAddress: type(IpAddressSchema).and(type('unknown').describe('The IPv4 address.')),
  Action: type(AccessControlRuleActionSchema).and(
    type('unknown').describe(
      'The access protocol action. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'UserId?': type(WorkMailIdentifierSchema).and(type('unknown').describe('The user ID.')),
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID.'),
  ),
})

export type GetAccessControlEffectRequest = typeof GetAccessControlEffectRequestSchema.infer

export const FolderNameSchema = type(
  "'INBOX' | 'DELETED_ITEMS' | 'SENT_ITEMS' | 'DRAFTS' | 'JUNK_EMAIL'",
)

export type FolderName = typeof FolderNameSchema.infer

export const RetentionActionSchema = type("'NONE' | 'DELETE' | 'PERMANENTLY_DELETE'")

export type RetentionAction = typeof RetentionActionSchema.infer

export const RetentionPeriodSchema = type('number.integer >= 1 & number.integer <= 730')

export type RetentionPeriod = typeof RetentionPeriodSchema.infer

export const FolderConfigurationSchema = type({
  Name: type(FolderNameSchema).and(type('unknown').describe('The folder name.')),
  Action: type(RetentionActionSchema).and(
    type('unknown').describe(
      'The action to take on the folder contents at the end of the folder configuration period.',
    ),
  ),
  'Period?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'The number of days for which the folder-configuration action applies.',
    ),
  ),
}).describe("The configuration applied to an organization's folders by its retention policy.")

export type FolderConfiguration = typeof FolderConfigurationSchema.infer

export const FolderConfigurationsSchema = type(FolderConfigurationSchema).array()

export type FolderConfigurations = typeof FolderConfigurationsSchema.infer

export const GetDefaultRetentionPolicyResponseSchema = type({
  'Id?': type(ShortStringSchema).and(type('unknown').describe('The retention policy ID.')),
  'Name?': type(ShortStringSchema).and(type('unknown').describe('The retention policy name.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('The retention policy description.'),
  ),
  'FolderConfigurations?': type(FolderConfigurationsSchema).and(
    type('unknown').describe('The retention policy folder configurations.'),
  ),
})

export type GetDefaultRetentionPolicyResponse = typeof GetDefaultRetentionPolicyResponseSchema.infer

export const GetDefaultRetentionPolicyRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
})

export type GetDefaultRetentionPolicyRequest = typeof GetDefaultRetentionPolicyRequestSchema.infer

export const GetImpersonationRoleResponseSchema = type({
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID.'),
  ),
  'Name?': type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The impersonation role name.'),
  ),
  'Type?': type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The impersonation role type.'),
  ),
  'Description?': type(ImpersonationRoleDescriptionSchema).and(
    type('unknown').describe('The impersonation role description.'),
  ),
  'Rules?': type(ImpersonationRuleListSchema).and(
    type('unknown').describe('The list of rules for the given impersonation role.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was last modified.'),
  ),
})

export type GetImpersonationRoleResponse = typeof GetImpersonationRoleResponseSchema.infer

export const GetImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization from which to retrieve the impersonation role.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID to retrieve.'),
  ),
})

export type GetImpersonationRoleRequest = typeof GetImpersonationRoleRequestSchema.infer

export const ImpersonationMatchedRuleSchema = type({
  'ImpersonationRuleId?': type(ImpersonationRuleIdSchema).and(
    type('unknown').describe('The ID of the rule that matched the input'),
  ),
  'Name?': type(ImpersonationRuleNameSchema).and(
    type('unknown').describe('The name of the rule that matched the input.'),
  ),
}).describe('The impersonation rule that matched the input.')

export type ImpersonationMatchedRule = typeof ImpersonationMatchedRuleSchema.infer

export const ImpersonationMatchedRuleListSchema = type(
  type(ImpersonationMatchedRuleSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type ImpersonationMatchedRuleList = typeof ImpersonationMatchedRuleListSchema.infer

export const GetImpersonationRoleEffectResponseSchema = type({
  'Type?': type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The impersonation role type.'),
  ),
  'Effect?': type(AccessEffectSchema).and(
    type('unknown').describe(
      ' <code/>Effect of the impersonation role on the target user based on its rules. Available effects are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'MatchedRules?': type(ImpersonationMatchedRuleListSchema).and(
    type('unknown').describe(
      'A list of the rules that match the input and produce the configured effect.',
    ),
  ),
})

export type GetImpersonationRoleEffectResponse =
  typeof GetImpersonationRoleEffectResponseSchema.infer

export const GetImpersonationRoleEffectRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization where the impersonation role is defined.'),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The impersonation role ID to test.'),
  ),
  TargetUser: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail organization user chosen to test the impersonation role. The following identity formats are available:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
})

export type GetImpersonationRoleEffectRequest = typeof GetImpersonationRoleEffectRequestSchema.infer

export const DnsRecordSchema = type({
  'Type?': type(StringSchema).and(
    type('unknown').describe(
      'The RFC 1035 record type. Possible values: <code>CNAME</code>, <code>A</code>, <code>MX</code>.',
    ),
  ),
  'Hostname?': type(StringSchema).and(
    type('unknown').describe('The DNS hostname.- For example, <code>domain.example.com</code>.'),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value returned by the DNS for a query to that hostname and record type.',
    ),
  ),
}).describe('A DNS record uploaded to your DNS provider.')

export type DnsRecord = typeof DnsRecordSchema.infer

export const DnsRecordsSchema = type(DnsRecordSchema).array()

export type DnsRecords = typeof DnsRecordsSchema.infer

export const DnsRecordVerificationStatusSchema = type("'PENDING' | 'VERIFIED' | 'FAILED'")

export type DnsRecordVerificationStatus = typeof DnsRecordVerificationStatusSchema.infer

export const GetMailDomainResponseSchema = type({
  'Records?': type(DnsRecordsSchema).and(
    type('unknown').describe(
      'A list of the DNS records that WorkMail recommends adding in your DNS provider for the best user experience. The records configure your domain with DMARC, SPF, DKIM, and direct incoming email traffic to SES. See admin guide for more details.',
    ),
  ),
  'IsTestDomain?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the domain is a test domain provided by WorkMail, or a custom domain.',
    ),
  ),
  'IsDefault?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the domain is the default domain for your organization.',
    ),
  ),
  'OwnershipVerificationStatus?': type(DnsRecordVerificationStatusSchema).and(
    type('unknown').describe(' Indicates the status of the domain ownership verification.'),
  ),
  'DkimVerificationStatus?': type(DnsRecordVerificationStatusSchema).and(
    type('unknown').describe('Indicates the status of a DKIM verification.'),
  ),
})

export type GetMailDomainResponse = typeof GetMailDomainResponseSchema.infer

export const GetMailDomainRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which the domain is retrieved.'),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The domain from which you want to retrieve details.'),
  ),
})

export type GetMailDomainRequest = typeof GetMailDomainRequestSchema.infer

export const MailboxQuotaSchema = type('number.integer >= 1')

export type MailboxQuota = typeof MailboxQuotaSchema.infer

export const MailboxSizeSchema = type('number >= 0')

export type MailboxSize = typeof MailboxSizeSchema.infer

export const GetMailboxDetailsResponseSchema = type({
  'MailboxQuota?': type(MailboxQuotaSchema).and(
    type('unknown').describe('The maximum allowed mailbox size, in MB, for the specified user.'),
  ),
  'MailboxSize?': type(MailboxSizeSchema).and(
    type('unknown').describe('The current mailbox size, in MB, for the specified user.'),
  ),
})

export type GetMailboxDetailsResponse = typeof GetMailboxDetailsResponseSchema.infer

export const GetMailboxDetailsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization that contains the user whose mailbox details are being requested.',
    ),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier for the user whose mailbox details are being requested.',
    ),
  ),
})

export type GetMailboxDetailsRequest = typeof GetMailboxDetailsRequestSchema.infer

export const MobileDeviceAccessMatchedRuleSchema = type({
  'MobileDeviceAccessRuleId?': type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('Identifier of the rule that a simulated user matches.'),
  ),
  'Name?': type(MobileDeviceAccessRuleNameSchema).and(
    type('unknown').describe('Name of a rule that a simulated user matches.'),
  ),
}).describe('The rule that a simulated user matches.')

export type MobileDeviceAccessMatchedRule = typeof MobileDeviceAccessMatchedRuleSchema.infer

export const MobileDeviceAccessMatchedRuleListSchema = type(
  type(MobileDeviceAccessMatchedRuleSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type MobileDeviceAccessMatchedRuleList = typeof MobileDeviceAccessMatchedRuleListSchema.infer

export const GetMobileDeviceAccessEffectResponseSchema = type({
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the simulated access, <code>ALLOW</code> or <code>DENY</code>, after evaluating mobile device access rules in the WorkMail organization for the simulated user parameters.',
    ),
  ),
  'MatchedRules?': type(MobileDeviceAccessMatchedRuleListSchema).and(
    type('unknown').describe(
      'A list of the rules which matched the simulated user input and produced the effect.',
    ),
  ),
})

export type GetMobileDeviceAccessEffectResponse =
  typeof GetMobileDeviceAccessEffectResponseSchema.infer

export const GetMobileDeviceAccessEffectRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization to simulate the access effect for.'),
  ),
  'DeviceType?': type(DeviceTypeSchema).and(
    type('unknown').describe('Device type the simulated user will report.'),
  ),
  'DeviceModel?': type(DeviceModelSchema).and(
    type('unknown').describe('Device model the simulated user will report.'),
  ),
  'DeviceOperatingSystem?': type(DeviceOperatingSystemSchema).and(
    type('unknown').describe('Device operating system the simulated user will report.'),
  ),
  'DeviceUserAgent?': type(DeviceUserAgentSchema).and(
    type('unknown').describe('Device user agent the simulated user will report.'),
  ),
})

export type GetMobileDeviceAccessEffectRequest =
  typeof GetMobileDeviceAccessEffectRequestSchema.infer

export const GetMobileDeviceAccessOverrideResponseSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The WorkMail user to which the access override applies.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The device to which the access override applies.'),
  ),
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('A description of the override.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date the override was first created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date the description was last modified.'),
  ),
})

export type GetMobileDeviceAccessOverrideResponse =
  typeof GetMobileDeviceAccessOverrideResponseSchema.infer

export const GetMobileDeviceAccessOverrideRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization to which you want to apply the override.'),
  ),
  UserId: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>Identifies the WorkMail user for the override. Accepts the following types of user identities: </p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  DeviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The mobile device to which the override applies. <code>DeviceId</code> is case insensitive.',
    ),
  ),
})

export type GetMobileDeviceAccessOverrideRequest =
  typeof GetMobileDeviceAccessOverrideRequestSchema.infer

export const AccessControlRuleDescriptionSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AccessControlRuleDescription = typeof AccessControlRuleDescriptionSchema.infer

export const IpRangeSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\/([0-9]|[12][0-9]|3[0-2])$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))

export type IpRange = typeof IpRangeSchema.infer

export const IpRangeListSchema = type(type(IpRangeSchema).array()).and(
  type('0 <= unknown[] <= 1024'),
)

export type IpRangeList = typeof IpRangeListSchema.infer

export const ActionsListSchema = type(type(AccessControlRuleActionSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ActionsList = typeof ActionsListSchema.infer

export const UserIdListSchema = type(type(WorkMailIdentifierSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type UserIdList = typeof UserIdListSchema.infer

export const ImpersonationRoleIdListSchema = type(type(ImpersonationRoleIdSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ImpersonationRoleIdList = typeof ImpersonationRoleIdListSchema.infer

export const AccessControlRuleSchema = type({
  'Name?': type(AccessControlRuleNameSchema).and(type('unknown').describe('The rule name.')),
  'Effect?': type(AccessControlRuleEffectSchema).and(type('unknown').describe('The rule effect.')),
  'Description?': type(AccessControlRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  'IpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to include in the rule.'),
  ),
  'NotIpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to exclude from the rule.'),
  ),
  'Actions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'NotActions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'UserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to include in the rule.'),
  ),
  'NotUserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to exclude from the rule.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date that the rule was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date that the rule was modified.'),
  ),
  'ImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to include in the rule.'),
  ),
  'NotImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to exclude from the rule.'),
  ),
}).describe('A rule that controls access to an WorkMail organization.')

export type AccessControlRule = typeof AccessControlRuleSchema.infer

export const AccessControlRulesListSchema = type(type(AccessControlRuleSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type AccessControlRulesList = typeof AccessControlRulesListSchema.infer

export const ListAccessControlRulesResponseSchema = type({
  'Rules?': type(AccessControlRulesListSchema).and(
    type('unknown').describe('The access control rules.'),
  ),
})

export type ListAccessControlRulesResponse = typeof ListAccessControlRulesResponseSchema.infer

export const ListAccessControlRulesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization.'),
  ),
})

export type ListAccessControlRulesRequest = typeof ListAccessControlRulesRequestSchema.infer

export const AliasesSchema = type(EmailAddressSchema).array()

export type Aliases = typeof AliasesSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\S\s]*|[a-zA-Z0-9\/+=]{1,1024}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListAliasesResponseSchema = type({
  'Aliases?': type(AliasesSchema).and(type('unknown').describe("The entity's paginated aliases.")),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListAliasesResponse = typeof ListAliasesResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAliasesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the entity exists.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the entity for which to list the aliases.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListAliasesRequest = typeof ListAliasesRequestSchema.infer

export const AvailabilityProviderTypeSchema = type("'EWS' | 'LAMBDA'")

export type AvailabilityProviderType = typeof AvailabilityProviderTypeSchema.infer

export const RedactedEwsAvailabilityProviderSchema = type({
  'EwsEndpoint?': type(UrlSchema).and(
    type('unknown').describe('The endpoint of the remote EWS server.'),
  ),
  'EwsUsername?': type(ExternalUserNameSchema).and(
    type('unknown').describe('The username used to authenticate the remote EWS server.'),
  ),
}).describe(
  'Describes an EWS based availability provider when returned from the service. It does not contain the password of the endpoint.',
)

export type RedactedEwsAvailabilityProvider = typeof RedactedEwsAvailabilityProviderSchema.infer

export const AvailabilityConfigurationSchema = type({
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe('Displays the domain to which the provider applies.'),
  ),
  'ProviderType?': type(AvailabilityProviderTypeSchema).and(
    type('unknown').describe('Displays the provider type that applies to this domain.'),
  ),
  'EwsProvider?': type(RedactedEwsAvailabilityProviderSchema).and(
    type('unknown').describe(
      'If <code>ProviderType</code> is <code>EWS</code>, then this field contains <code>RedactedEwsAvailabilityProvider</code>. Otherwise, it is not required.',
    ),
  ),
  'LambdaProvider?': type(LambdaAvailabilityProviderSchema).and(
    type('unknown').describe(
      'If ProviderType is <code>LAMBDA</code> then this field contains <code>LambdaAvailabilityProvider</code>. Otherwise, it is not required.',
    ),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the availability configuration was created.',
    ),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time at which the availability configuration was last modified.',
    ),
  ),
}).describe(
  "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
)

export type AvailabilityConfiguration = typeof AvailabilityConfigurationSchema.infer

export const AvailabilityConfigurationListSchema = type(AvailabilityConfigurationSchema).array()

export type AvailabilityConfigurationList = typeof AvailabilityConfigurationListSchema.infer

export const ListAvailabilityConfigurationsResponseSchema = type({
  'AvailabilityConfigurations?': type(AvailabilityConfigurationListSchema).and(
    type('unknown').describe(
      "The list of <code>AvailabilityConfiguration</code>'s that exist for the specified WorkMail organization.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no further results to return.',
    ),
  ),
})

export type ListAvailabilityConfigurationsResponse =
  typeof ListAvailabilityConfigurationsResponseSchema.infer

export const ListAvailabilityConfigurationsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not require a token.',
    ),
  ),
})

export type ListAvailabilityConfigurationsRequest =
  typeof ListAvailabilityConfigurationsRequestSchema.infer

export const MemberTypeSchema = type("'GROUP' | 'USER'")

export type MemberType = typeof MemberTypeSchema.infer

export const MemberSchema = type({
  'Id?': type(StringSchema).and(type('unknown').describe('The identifier of the member.')),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the member.')),
  'Type?': type(MemberTypeSchema).and(type('unknown').describe('A member can be a user or group.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the member, which can be ENABLED, DISABLED, or DELETED.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the member was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the member was disabled from WorkMail use.'),
  ),
}).describe('The representation of a user or group.')

export type Member = typeof MemberSchema.infer

export const MembersSchema = type(MemberSchema).array()

export type Members = typeof MembersSchema.infer

export const ListGroupMembersResponseSchema = type({
  'Members?': type(MembersSchema).and(
    type('unknown').describe('The members associated to the group.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
})

export type ListGroupMembersResponse = typeof ListGroupMembersResponseSchema.infer

export const ListGroupMembersRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the group exists.'),
  ),
  GroupId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier for the group to which the members (users or groups) are associated.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListGroupMembersRequest = typeof ListGroupMembersRequestSchema.infer

export const GroupSchema = type({
  'Id?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the group.'),
  ),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the group.')),
  'Name?': type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe('The state of the group, which can be ENABLED, DISABLED, or DELETED.'),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the group was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the group was disabled from WorkMail use.'),
  ),
}).describe('The representation of an WorkMail group.')

export type Group = typeof GroupSchema.infer

export const GroupsSchema = type(GroupSchema).array()

export type Groups = typeof GroupsSchema.infer

export const ListGroupsResponseSchema = type({
  'Groups?': type(GroupsSchema).and(
    type('unknown').describe('The overview of groups for an organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListGroupsResponse = typeof ListGroupsResponseSchema.infer

export const ListGroupsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the groups exist.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListGroupsRequest = typeof ListGroupsRequestSchema.infer

export const ImpersonationRoleSchema = type({
  'ImpersonationRoleId?': type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The identifier of the impersonation role.'),
  ),
  'Name?': type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The impersonation role name.'),
  ),
  'Type?': type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The impersonation role type.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date when the impersonation role was last modified.'),
  ),
}).describe('An impersonation role for the given WorkMail organization.')

export type ImpersonationRole = typeof ImpersonationRoleSchema.infer

export const ImpersonationRoleListSchema = type(type(ImpersonationRoleSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type ImpersonationRoleList = typeof ImpersonationRoleListSchema.infer

export const ListImpersonationRolesResponseSchema = type({
  'Roles?': type(ImpersonationRoleListSchema).and(
    type('unknown').describe(
      'The list of impersonation roles under the given WorkMail organization.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next page of results. The value is <code>null</code> when there are no results to return.',
    ),
  ),
})

export type ListImpersonationRolesResponse = typeof ListImpersonationRolesResponseSchema.infer

export const ListImpersonationRolesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization to which the listed impersonation roles belong.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "The token used to retrieve the next page of results. The first call doesn't require a token.",
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results returned in a single call.'),
  ),
})

export type ListImpersonationRolesRequest = typeof ListImpersonationRolesRequestSchema.infer

export const MailDomainSummarySchema = type({
  'DomainName?': type(DomainNameSchema).and(type('unknown').describe('The domain name.')),
  'DefaultDomain?': type(BooleanSchema).and(
    type('unknown').describe('Whether the domain is default or not.'),
  ),
}).describe('The data for a given domain.')

export type MailDomainSummary = typeof MailDomainSummarySchema.infer

export const MailDomainsSchema = type(MailDomainSummarySchema).array()

export type MailDomains = typeof MailDomainsSchema.infer

export const ListMailDomainsResponseSchema = type({
  'MailDomains?': type(MailDomainsSchema).and(
    type('unknown').describe(
      "The list of mail domain summaries, specifying domains that exist in the specified WorkMail organization, along with the information about whether the domain is or isn't the default.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value becomes <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListMailDomainsResponse = typeof ListMailDomainsResponseSchema.infer

export const ListMailDomainsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which to list domains.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not require a token.',
    ),
  ),
})

export type ListMailDomainsRequest = typeof ListMailDomainsRequestSchema.infer

export const MailboxExportJobSchema = type({
  'JobId?': type(MailboxExportJobIdSchema).and(
    type('unknown').describe('The identifier of the mailbox export job.'),
  ),
  'EntityId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user or resource associated with the mailbox.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The mailbox export job description.'),
  ),
  'S3BucketName?': type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket.'),
  ),
  'S3Path?': type(S3ObjectKeySchema).and(
    type('unknown').describe(
      'The path to the S3 bucket and file that the mailbox export job exports to.',
    ),
  ),
  'EstimatedProgress?': type(PercentageSchema).and(
    type('unknown').describe(
      'The estimated progress of the mailbox export job, in percentage points.',
    ),
  ),
  'State?': type(MailboxExportJobStateSchema).and(
    type('unknown').describe('The state of the mailbox export job.'),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job start timestamp.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The mailbox export job end timestamp.'),
  ),
}).describe(
  'The details of a mailbox export job, including the user or resource ID associated with the mailbox and the S3 bucket that the mailbox contents are exported to.',
)

export type MailboxExportJob = typeof MailboxExportJobSchema.infer

export const JobsSchema = type(MailboxExportJobSchema).array()

export type Jobs = typeof JobsSchema.infer

export const ListMailboxExportJobsResponseSchema = type({
  'Jobs?': type(JobsSchema).and(type('unknown').describe('The mailbox export job details.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
})

export type ListMailboxExportJobsResponse = typeof ListMailboxExportJobsResponseSchema.infer

export const ListMailboxExportJobsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to use to retrieve the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListMailboxExportJobsRequest = typeof ListMailboxExportJobsRequestSchema.infer

export const PermissionTypeSchema = type("'FULL_ACCESS' | 'SEND_AS' | 'SEND_ON_BEHALF'")

export type PermissionType = typeof PermissionTypeSchema.infer

export const PermissionValuesSchema = type(PermissionTypeSchema).array()

export type PermissionValues = typeof PermissionValuesSchema.infer

export const PermissionSchema = type({
  GranteeId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource to which the permissions are granted.',
    ),
  ),
  GranteeType: type(MemberTypeSchema).and(
    type('unknown').describe('The type of user, group, or resource referred to in GranteeId.'),
  ),
  PermissionValues: type(PermissionValuesSchema).and(
    type('unknown').describe(
      'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
    ),
  ),
}).describe(
  'Permission granted to a user, group, or resource to access a certain aspect of another user, group, or resource mailbox.',
)

export type Permission = typeof PermissionSchema.infer

export const PermissionsSchema = type(PermissionSchema).array()

export type Permissions = typeof PermissionsSchema.infer

export const ListMailboxPermissionsResponseSchema = type({
  'Permissions?': type(PermissionsSchema).and(
    type('unknown').describe('One page of the user, group, or resource mailbox permissions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListMailboxPermissionsResponse = typeof ListMailboxPermissionsResponseSchema.infer

export const ListMailboxPermissionsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization under which the user, group, or resource exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource for which to list mailbox permissions.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListMailboxPermissionsRequest = typeof ListMailboxPermissionsRequestSchema.infer

export const MobileDeviceAccessOverrideSchema = type({
  'UserId?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The WorkMail user to which the access override applies.'),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The device to which the override applies.'),
  ),
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('A description of the override.'),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date the override was first created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date the override was last modified.'),
  ),
}).describe('The override object.')

export type MobileDeviceAccessOverride = typeof MobileDeviceAccessOverrideSchema.infer

export const MobileDeviceAccessOverridesListSchema = type(MobileDeviceAccessOverrideSchema).array()

export type MobileDeviceAccessOverridesList = typeof MobileDeviceAccessOverridesListSchema.infer

export const ListMobileDeviceAccessOverridesResponseSchema = type({
  'Overrides?': type(MobileDeviceAccessOverridesListSchema).and(
    type('unknown').describe(
      'The list of mobile device access overrides that exist for the specified WorkMail organization and user.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is “null” when there are no more results to return.',
    ),
  ),
})

export type ListMobileDeviceAccessOverridesResponse =
  typeof ListMobileDeviceAccessOverridesResponseSchema.infer

export const ListMobileDeviceAccessOverridesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization under which to list mobile device access overrides.',
    ),
  ),
  'UserId?': type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  'DeviceId?': type(DeviceIdSchema).and(
    type('unknown').describe('The mobile device to which the access override applies.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not require a token.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListMobileDeviceAccessOverridesRequest =
  typeof ListMobileDeviceAccessOverridesRequestSchema.infer

export const MobileDeviceAccessRuleSchema = type({
  'MobileDeviceAccessRuleId?': type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The ID assigned to a mobile access rule.'),
  ),
  'Name?': type(MobileDeviceAccessRuleNameSchema).and(
    type('unknown').describe('The name of a mobile access rule.'),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('The description of a mobile access rule.'),
  ),
  'Effect?': type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'DeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe('Device types that a rule will match.'),
  ),
  'NotDeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe(
      'Device types that a rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe('Device models that a rule will match.'),
  ),
  'NotDeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe(
      'Device models that a rule <b>will not</b> match. All other device models will match.',
    ),
  ),
  'DeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe('Device operating systems that a rule will match.'),
  ),
  'NotDeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe(
      'Device operating systems that a rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe('Device user agents that a rule will match.'),
  ),
  'NotDeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe(
      'Device user agents that a rule <b>will not</b> match. All other device user agents will match.',
    ),
  ),
  'DateCreated?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which an access rule was created.'),
  ),
  'DateModified?': type(TimestampSchema).and(
    type('unknown').describe('The date and time at which an access rule was modified.'),
  ),
}).describe('A rule that controls access to mobile devices for an WorkMail group.')

export type MobileDeviceAccessRule = typeof MobileDeviceAccessRuleSchema.infer

export const MobileDeviceAccessRulesListSchema = type(
  type(MobileDeviceAccessRuleSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type MobileDeviceAccessRulesList = typeof MobileDeviceAccessRulesListSchema.infer

export const ListMobileDeviceAccessRulesResponseSchema = type({
  'Rules?': type(MobileDeviceAccessRulesListSchema).and(
    type('unknown').describe(
      'The list of mobile device access rules that exist under the specified WorkMail organization.',
    ),
  ),
})

export type ListMobileDeviceAccessRulesResponse =
  typeof ListMobileDeviceAccessRulesResponseSchema.infer

export const ListMobileDeviceAccessRulesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which to list the rules.'),
  ),
})

export type ListMobileDeviceAccessRulesRequest =
  typeof ListMobileDeviceAccessRulesRequestSchema.infer

export const OrganizationSummarySchema = type({
  'OrganizationId?': type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier associated with the organization.'),
  ),
  'Alias?': type(OrganizationNameSchema).and(
    type('unknown').describe('The alias associated with the organization.'),
  ),
  'DefaultMailDomain?': type(DomainNameSchema).and(
    type('unknown').describe('The default email domain associated with the organization.'),
  ),
  'ErrorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The error message associated with the organization. It is only present if unexpected behavior has occurred with regards to the organization. It provides insight or solutions regarding unexpected behavior.',
    ),
  ),
  'State?': type(StringSchema).and(
    type('unknown').describe('The state associated with the organization.'),
  ),
}).describe('The representation of an organization.')

export type OrganizationSummary = typeof OrganizationSummarySchema.infer

export const OrganizationSummariesSchema = type(OrganizationSummarySchema).array()

export type OrganizationSummaries = typeof OrganizationSummariesSchema.infer

export const ListOrganizationsResponseSchema = type({
  'OrganizationSummaries?': type(OrganizationSummariesSchema).and(
    type('unknown').describe(
      'The overview of owned organizations presented as a list of organization summaries.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
    ),
  ),
})

export type ListOrganizationsResponse = typeof ListOrganizationsResponseSchema.infer

export const ListOrganizationsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListOrganizationsRequest = typeof ListOrganizationsRequestSchema.infer

export const DelegateSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      "The identifier for the user or group associated as the resource's delegate.",
    ),
  ),
  Type: type(MemberTypeSchema).and(
    type('unknown').describe('The type of the delegate: user or group.'),
  ),
}).describe(
  'The name of the attribute, which is one of the values defined in the UserAttribute enumeration.',
)

export type Delegate = typeof DelegateSchema.infer

export const ResourceDelegatesSchema = type(DelegateSchema).array()

export type ResourceDelegates = typeof ResourceDelegatesSchema.infer

export const ListResourceDelegatesResponseSchema = type({
  'Delegates?': type(ResourceDelegatesSchema).and(
    type('unknown').describe("One page of the resource's delegates."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate through the delegates associated with a resource. While results are still available, it has an associated value. When the last page is reached, the token is empty.',
    ),
  ),
})

export type ListResourceDelegatesResponse = typeof ListResourceDelegatesResponseSchema.infer

export const ListResourceDelegatesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization that contains the resource for which delegates are listed.',
    ),
  ),
  ResourceId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the resource whose delegates are listed.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token used to paginate through the delegates associated with a resource.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of maximum results in a page.'),
  ),
})

export type ListResourceDelegatesRequest = typeof ListResourceDelegatesRequestSchema.infer

export const ResourceSchema = type({
  'Id?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the resource.'),
  ),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the resource.')),
  'Name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the resource.')),
  'Type?': type(ResourceTypeSchema).and(
    type('unknown').describe('The type of the resource: equipment or room.'),
  ),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe(
      'The state of the resource, which can be ENABLED, DISABLED, or DELETED.',
    ),
  ),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the resource was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date indicating when the resource was disabled from WorkMail use.',
    ),
  ),
}).describe('The representation of a resource.')

export type Resource = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema).array()

export type Resources = typeof ResourcesSchema.infer

export const ListResourcesResponseSchema = type({
  'Resources?': type(ResourcesSchema).and(
    type('unknown').describe("One page of the organization's resource representation."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      " The token used to paginate through all the organization's resources. While results are still available, it has an associated value. When the last page is reached, the token is empty.",
    ),
  ),
})

export type ListResourcesResponse = typeof ListResourcesResponseSchema.infer

export const ListResourcesRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the resources exist.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListResourcesRequest = typeof ListResourcesRequestSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the tag.')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag.')),
}).describe('Describes a tag applied to a resource.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('A list of tag key-value pairs.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const UserSchema = type({
  'Id?': type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user.'),
  ),
  'Email?': type(EmailAddressSchema).and(type('unknown').describe('The email of the user.')),
  'Name?': type(UserNameSchema).and(type('unknown').describe('The name of the user.')),
  'DisplayName?': type(StringSchema).and(type('unknown').describe('The display name of the user.')),
  'State?': type(EntityStateSchema).and(
    type('unknown').describe('The state of the user, which can be ENABLED, DISABLED, or DELETED.'),
  ),
  'UserRole?': type(UserRoleSchema).and(type('unknown').describe('The role of the user.')),
  'EnabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the user was enabled for WorkMail use.'),
  ),
  'DisabledDate?': type(TimestampSchema).and(
    type('unknown').describe('The date indicating when the user was disabled from WorkMail use.'),
  ),
}).describe('The representation of an WorkMail user.')

export type User = typeof UserSchema.infer

export const UsersSchema = type(UserSchema).array()

export type Users = typeof UsersSchema.infer

export const ListUsersResponseSchema = type({
  'Users?': type(UsersSchema).and(
    type('unknown').describe('The overview of users for an organization.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.',
    ),
  ),
})

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const ListUsersRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier for the organization under which the users exist.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return in a single call.'),
  ),
})

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const PutAccessControlRuleResponseSchema = type({})

export type PutAccessControlRuleResponse = typeof PutAccessControlRuleResponseSchema.infer

export const PutAccessControlRuleRequestSchema = type({
  Name: type(AccessControlRuleNameSchema).and(type('unknown').describe('The rule name.')),
  Effect: type(AccessControlRuleEffectSchema).and(type('unknown').describe('The rule effect.')),
  Description: type(AccessControlRuleDescriptionSchema).and(
    type('unknown').describe('The rule description.'),
  ),
  'IpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to include in the rule.'),
  ),
  'NotIpRanges?': type(IpRangeListSchema).and(
    type('unknown').describe('IPv4 CIDR ranges to exclude from the rule.'),
  ),
  'Actions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'NotActions?': type(ActionsListSchema).and(
    type('unknown').describe(
      'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
    ),
  ),
  'UserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to include in the rule.'),
  ),
  'NotUserIds?': type(UserIdListSchema).and(
    type('unknown').describe('User IDs to exclude from the rule.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier of the organization.'),
  ),
  'ImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to include in the rule.'),
  ),
  'NotImpersonationRoleIds?': type(ImpersonationRoleIdListSchema).and(
    type('unknown').describe('Impersonation role IDs to exclude from the rule.'),
  ),
})

export type PutAccessControlRuleRequest = typeof PutAccessControlRuleRequestSchema.infer

export const PutEmailMonitoringConfigurationResponseSchema = type({})

export type PutEmailMonitoringConfigurationResponse =
  typeof PutEmailMonitoringConfigurationResponseSchema.infer

export const PutEmailMonitoringConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization for which the email monitoring configuration is set.',
    ),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
    ),
  ),
  LogGroupArn: type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
    ),
  ),
})

export type PutEmailMonitoringConfigurationRequest =
  typeof PutEmailMonitoringConfigurationRequestSchema.infer

export const PutInboundDmarcSettingsResponseSchema = type({})

export type PutInboundDmarcSettingsResponse = typeof PutInboundDmarcSettingsResponseSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const PutInboundDmarcSettingsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The ID of the organization that you are applying the DMARC policy to.',
    ),
  ),
  Enforced: type(BooleanObjectSchema).and(
    type('unknown').describe("Enforces or suspends a policy after it's applied."),
  ),
})

export type PutInboundDmarcSettingsRequest = typeof PutInboundDmarcSettingsRequestSchema.infer

export const PutMailboxPermissionsResponseSchema = type({})

export type PutMailboxPermissionsResponse = typeof PutMailboxPermissionsResponseSchema.infer

export const PutMailboxPermissionsRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization under which the user, group, or resource exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource for which to update mailbox permissions.',
    ),
  ),
  GranteeId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe(
      'The identifier of the user, group, or resource to which to grant the permissions.',
    ),
  ),
  PermissionValues: type(PermissionValuesSchema).and(
    type('unknown').describe(
      'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
    ),
  ),
})

export type PutMailboxPermissionsRequest = typeof PutMailboxPermissionsRequestSchema.infer

export const PutMobileDeviceAccessOverrideResponseSchema = type({})

export type PutMobileDeviceAccessOverrideResponse =
  typeof PutMobileDeviceAccessOverrideResponseSchema.infer

export const PutMobileDeviceAccessOverrideRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'Identifies the WorkMail organization for which you create the override.',
    ),
  ),
  UserId: type(EntityIdentifierSchema).and(
    type('unknown').describe(
      '<p>The WorkMail user for which you create the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
    ),
  ),
  DeviceId: type(DeviceIdSchema).and(
    type('unknown').describe(
      'The mobile device for which you create the override. <code>DeviceId</code> is case insensitive.',
    ),
  ),
  Effect: type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('A description of the override.'),
  ),
})

export type PutMobileDeviceAccessOverrideRequest =
  typeof PutMobileDeviceAccessOverrideRequestSchema.infer

export const PutRetentionPolicyResponseSchema = type({})

export type PutRetentionPolicyResponse = typeof PutRetentionPolicyResponseSchema.infer

export const PolicyDescriptionSchema = type('string')
  .and(/[\w\d\s\S\-!?=,.;:'_]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PolicyDescription = typeof PolicyDescriptionSchema.infer

export const PutRetentionPolicyRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(type('unknown').describe('The organization ID.')),
  'Id?': type(ShortStringSchema).and(type('unknown').describe('The retention policy ID.')),
  Name: type(ShortStringSchema).and(type('unknown').describe('The retention policy name.')),
  'Description?': type(PolicyDescriptionSchema).and(
    type('unknown').describe('The retention policy description.'),
  ),
  FolderConfigurations: type(FolderConfigurationsSchema).and(
    type('unknown').describe('The retention policy folder configurations.'),
  ),
})

export type PutRetentionPolicyRequest = typeof PutRetentionPolicyRequestSchema.infer

export const RegisterMailDomainResponseSchema = type({})

export type RegisterMailDomainResponse = typeof RegisterMailDomainResponseSchema.infer

export const RegisterMailDomainRequestSchema = type({
  'ClientToken?': type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('Idempotency token used when retrying requests.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe("The WorkMail organization under which you're creating the domain."),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The name of the mail domain to create in WorkMail and SES.'),
  ),
})

export type RegisterMailDomainRequest = typeof RegisterMailDomainRequestSchema.infer

export const RegisterToWorkMailResponseSchema = type({})

export type RegisterToWorkMailResponse = typeof RegisterToWorkMailResponseSchema.infer

export const RegisterToWorkMailRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization under which the user, group, or resource exists.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier for the user, group, or resource to be updated.'),
  ),
  Email: type(EmailAddressSchema).and(
    type('unknown').describe('The email for the user, group, or resource to be updated.'),
  ),
})

export type RegisterToWorkMailRequest = typeof RegisterToWorkMailRequestSchema.infer

export const EntityAlreadyRegisteredExceptionSchema = type('unknown')

export type EntityAlreadyRegisteredException = typeof EntityAlreadyRegisteredExceptionSchema.infer

export const ResetPasswordResponseSchema = type({})

export type ResetPasswordResponse = typeof ResetPasswordResponseSchema.infer

export const ResetPasswordRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier of the organization that contains the user for which the password is reset.',
    ),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user for whom the password is reset.'),
  ),
  Password: type(PasswordSchema).and(type('unknown').describe('The new password for the user.')),
})

export type ResetPasswordRequest = typeof ResetPasswordRequestSchema.infer

export const StartMailboxExportJobResponseSchema = type({
  'JobId?': type(MailboxExportJobIdSchema).and(type('unknown').describe('The job ID.')),
})

export type StartMailboxExportJobResponse = typeof StartMailboxExportJobResponseSchema.infer

export const StartMailboxExportJobRequestSchema = type({
  ClientToken: type(IdempotencyClientTokenSchema).and(
    type('unknown').describe('The idempotency token for the client request.'),
  ),
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The identifier associated with the organization.'),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifier of the user or resource associated with the mailbox.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The mailbox export job description.'),
  ),
  RoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the S3 bucket.',
    ),
  ),
  KmsKeyArn: type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
    ),
  ),
  S3BucketName: type(S3BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket.'),
  ),
  S3Prefix: type(S3ObjectKeySchema).and(type('unknown').describe('The S3 bucket prefix.')),
})

export type StartMailboxExportJobRequest = typeof StartMailboxExportJobRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
  Tags: type(TagListSchema).and(type('unknown').describe('The tag key-value pairs.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const TestAvailabilityConfigurationResponseSchema = type({
  'TestPassed?': type(BooleanSchema).and(
    type('unknown').describe('Boolean indicating whether the test passed or failed.'),
  ),
  'FailureReason?': type(StringSchema).and(
    type('unknown').describe(
      'String containing the reason for a failed test if <code>TestPassed</code> is false.',
    ),
  ),
})

export type TestAvailabilityConfigurationResponse =
  typeof TestAvailabilityConfigurationResponseSchema.infer

export const TestAvailabilityConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization where the availability provider will be tested.',
    ),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain to which the provider applies. If this field is provided, a stored availability provider associated to this domain name will be tested.',
    ),
  ),
  'EwsProvider?': EwsAvailabilityProviderSchema,
  'LambdaProvider?': LambdaAvailabilityProviderSchema,
})

export type TestAvailabilityConfigurationRequest =
  typeof TestAvailabilityConfigurationRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(AmazonResourceNameSchema).and(type('unknown').describe('The resource ARN.')),
  TagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAvailabilityConfigurationResponseSchema = type({})

export type UpdateAvailabilityConfigurationResponse =
  typeof UpdateAvailabilityConfigurationResponseSchema.infer

export const UpdateAvailabilityConfigurationRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be updated.',
    ),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain to which the provider applies the availability configuration.',
    ),
  ),
  'EwsProvider?': type(EwsAvailabilityProviderSchema).and(
    type('unknown').describe(
      'The EWS availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
    ),
  ),
  'LambdaProvider?': type(LambdaAvailabilityProviderSchema).and(
    type('unknown').describe(
      'The Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
    ),
  ),
})

export type UpdateAvailabilityConfigurationRequest =
  typeof UpdateAvailabilityConfigurationRequestSchema.infer

export const UpdateDefaultMailDomainResponseSchema = type({})

export type UpdateDefaultMailDomainResponse = typeof UpdateDefaultMailDomainResponseSchema.infer

export const UpdateDefaultMailDomainRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization for which to list domains.'),
  ),
  DomainName: type(WorkMailDomainNameSchema).and(
    type('unknown').describe('The domain name that will become the default domain.'),
  ),
})

export type UpdateDefaultMailDomainRequest = typeof UpdateDefaultMailDomainRequestSchema.infer

export const UpdateImpersonationRoleResponseSchema = type({})

export type UpdateImpersonationRoleResponse = typeof UpdateImpersonationRoleResponseSchema.infer

export const UpdateImpersonationRoleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The WorkMail organization that contains the impersonation role to update.',
    ),
  ),
  ImpersonationRoleId: type(ImpersonationRoleIdSchema).and(
    type('unknown').describe('The ID of the impersonation role to update.'),
  ),
  Name: type(ImpersonationRoleNameSchema).and(
    type('unknown').describe('The updated impersonation role name.'),
  ),
  Type: type(ImpersonationRoleTypeSchema).and(
    type('unknown').describe('The updated impersonation role type.'),
  ),
  'Description?': type(ImpersonationRoleDescriptionSchema).and(
    type('unknown').describe('The updated impersonation role description.'),
  ),
  Rules: type(ImpersonationRuleListSchema).and(
    type('unknown').describe('The updated list of rules.'),
  ),
})

export type UpdateImpersonationRoleRequest = typeof UpdateImpersonationRoleRequestSchema.infer

export const UpdateMailboxQuotaResponseSchema = type({})

export type UpdateMailboxQuotaResponse = typeof UpdateMailboxQuotaResponseSchema.infer

export const UpdateMailboxQuotaRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier for the organization that contains the user for whom to update the mailbox quota.',
    ),
  ),
  UserId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The identifer for the user for whom to update the mailbox quota.'),
  ),
  MailboxQuota: type(MailboxQuotaSchema).and(
    type('unknown').describe('The updated mailbox quota, in MB, for the specified user.'),
  ),
})

export type UpdateMailboxQuotaRequest = typeof UpdateMailboxQuotaRequestSchema.infer

export const UpdateMobileDeviceAccessRuleResponseSchema = type({})

export type UpdateMobileDeviceAccessRuleResponse =
  typeof UpdateMobileDeviceAccessRuleResponseSchema.infer

export const UpdateMobileDeviceAccessRuleRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe('The WorkMail organization under which the rule will be updated.'),
  ),
  MobileDeviceAccessRuleId: type(MobileDeviceAccessRuleIdSchema).and(
    type('unknown').describe('The identifier of the rule to be updated.'),
  ),
  Name: type(MobileDeviceAccessRuleNameSchema).and(
    type('unknown').describe('The updated rule name.'),
  ),
  'Description?': type(MobileDeviceAccessRuleDescriptionSchema).and(
    type('unknown').describe('The updated rule description.'),
  ),
  Effect: type(MobileDeviceAccessRuleEffectSchema).and(
    type('unknown').describe(
      'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
    ),
  ),
  'DeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe('Device types that the updated rule will match.'),
  ),
  'NotDeviceTypes?': type(DeviceTypeListSchema).and(
    type('unknown').describe(
      'Device types that the updated rule <b>will not</b> match. All other device types will match.',
    ),
  ),
  'DeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe('Device models that the updated rule will match.'),
  ),
  'NotDeviceModels?': type(DeviceModelListSchema).and(
    type('unknown').describe(
      'Device models that the updated rule <b>will not</b> match. All other device models will match.',
    ),
  ),
  'DeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe('Device operating systems that the updated rule will match.'),
  ),
  'NotDeviceOperatingSystems?': type(DeviceOperatingSystemListSchema).and(
    type('unknown').describe(
      'Device operating systems that the updated rule <b>will not</b> match. All other device operating systems will match.',
    ),
  ),
  'DeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe('User agents that the updated rule will match.'),
  ),
  'NotDeviceUserAgents?': type(DeviceUserAgentListSchema).and(
    type('unknown').describe(
      'User agents that the updated rule <b>will not</b> match. All other user agents will match.',
    ),
  ),
})

export type UpdateMobileDeviceAccessRuleRequest =
  typeof UpdateMobileDeviceAccessRuleRequestSchema.infer

export const UpdatePrimaryEmailAddressResponseSchema = type({})

export type UpdatePrimaryEmailAddressResponse = typeof UpdatePrimaryEmailAddressResponseSchema.infer

export const UpdatePrimaryEmailAddressRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The organization that contains the user, group, or resource to update.',
    ),
  ),
  EntityId: type(WorkMailIdentifierSchema).and(
    type('unknown').describe('The user, group, or resource to update.'),
  ),
  Email: type(EmailAddressSchema).and(
    type('unknown').describe('The value of the email to be updated as primary.'),
  ),
})

export type UpdatePrimaryEmailAddressRequest = typeof UpdatePrimaryEmailAddressRequestSchema.infer

export const UpdateResourceResponseSchema = type({})

export type UpdateResourceResponse = typeof UpdateResourceResponseSchema.infer

export const UpdateResourceRequestSchema = type({
  OrganizationId: type(OrganizationIdSchema).and(
    type('unknown').describe(
      'The identifier associated with the organization for which the resource is updated.',
    ),
  ),
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('The identifier of the resource to be updated.'),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the resource to be updated.'),
  ),
  'BookingOptions?': type(BookingOptionsSchema).and(
    type('unknown').describe("The resource's booking options to be updated."),
  ),
})

export type UpdateResourceRequest = typeof UpdateResourceRequestSchema.infer

export const InvalidConfigurationExceptionSchema = type('unknown')

export type InvalidConfigurationException = typeof InvalidConfigurationExceptionSchema.infer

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

export const postXAmzTargetWorkMailServiceAssociateDelegateToResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.AssociateDelegateToResource'",
    })['~standard'],
  },
  json: { '~standard': AssociateDelegateToResourceRequestSchema['~standard'] },
  response: { '~standard': AssociateDelegateToResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceAssociateMemberToGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.AssociateMemberToGroup'",
    })['~standard'],
  },
  json: { '~standard': AssociateMemberToGroupRequestSchema['~standard'] },
  response: { '~standard': AssociateMemberToGroupResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceAssumeImpersonationRoleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.AssumeImpersonationRole'",
    })['~standard'],
  },
  json: { '~standard': AssumeImpersonationRoleRequestSchema['~standard'] },
  response: { '~standard': AssumeImpersonationRoleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCancelMailboxExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CancelMailboxExportJob'",
    })['~standard'],
  },
  json: { '~standard': CancelMailboxExportJobRequestSchema['~standard'] },
  response: { '~standard': CancelMailboxExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateAlias'",
    })['~standard'],
  },
  json: { '~standard': CreateAliasRequestSchema['~standard'] },
  response: { '~standard': CreateAliasResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateAvailabilityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateAvailabilityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': CreateAvailabilityConfigurationRequestSchema['~standard'] },
  response: { '~standard': CreateAvailabilityConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateGroup'",
    })['~standard'],
  },
  json: { '~standard': CreateGroupRequestSchema['~standard'] },
  response: { '~standard': CreateGroupResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateImpersonationRoleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateImpersonationRole'",
    })['~standard'],
  },
  json: { '~standard': CreateImpersonationRoleRequestSchema['~standard'] },
  response: { '~standard': CreateImpersonationRoleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateMobileDeviceAccessRule'",
    })['~standard'],
  },
  json: { '~standard': CreateMobileDeviceAccessRuleRequestSchema['~standard'] },
  response: { '~standard': CreateMobileDeviceAccessRuleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateOrganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateOrganization'",
    })['~standard'],
  },
  json: { '~standard': CreateOrganizationRequestSchema['~standard'] },
  response: { '~standard': CreateOrganizationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateResource'",
    })['~standard'],
  },
  json: { '~standard': CreateResourceRequestSchema['~standard'] },
  response: { '~standard': CreateResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceCreateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.CreateUser'",
    })['~standard'],
  },
  json: { '~standard': CreateUserRequestSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteAccessControlRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteAccessControlRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteAccessControlRuleRequestSchema['~standard'] },
  response: { '~standard': DeleteAccessControlRuleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteAliasHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteAlias'",
    })['~standard'],
  },
  json: { '~standard': DeleteAliasRequestSchema['~standard'] },
  response: { '~standard': DeleteAliasResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteAvailabilityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteAvailabilityConfigurationRequestSchema['~standard'] },
  response: { '~standard': DeleteAvailabilityConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationHandler = defineHandler(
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
        'x-amz-target': "'WorkMailService.DeleteEmailMonitoringConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DeleteEmailMonitoringConfigurationRequestSchema['~standard'] },
    response: { '~standard': DeleteEmailMonitoringConfigurationResponseSchema['~standard'] },
  },
)

export const postXAmzTargetWorkMailServiceDeleteGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteGroup'",
    })['~standard'],
  },
  json: { '~standard': DeleteGroupRequestSchema['~standard'] },
  response: { '~standard': DeleteGroupResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteImpersonationRoleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteImpersonationRole'",
    })['~standard'],
  },
  json: { '~standard': DeleteImpersonationRoleRequestSchema['~standard'] },
  response: { '~standard': DeleteImpersonationRoleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteMailboxPermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteMailboxPermissions'",
    })['~standard'],
  },
  json: { '~standard': DeleteMailboxPermissionsRequestSchema['~standard'] },
  response: { '~standard': DeleteMailboxPermissionsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteMobileDeviceAccessOverride'",
    })['~standard'],
  },
  json: { '~standard': DeleteMobileDeviceAccessOverrideRequestSchema['~standard'] },
  response: { '~standard': DeleteMobileDeviceAccessOverrideResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteMobileDeviceAccessRule'",
    })['~standard'],
  },
  json: { '~standard': DeleteMobileDeviceAccessRuleRequestSchema['~standard'] },
  response: { '~standard': DeleteMobileDeviceAccessRuleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteOrganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteOrganization'",
    })['~standard'],
  },
  json: { '~standard': DeleteOrganizationRequestSchema['~standard'] },
  response: { '~standard': DeleteOrganizationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteResource'",
    })['~standard'],
  },
  json: { '~standard': DeleteResourceRequestSchema['~standard'] },
  response: { '~standard': DeleteResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteRetentionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteRetentionPolicy'",
    })['~standard'],
  },
  json: { '~standard': DeleteRetentionPolicyRequestSchema['~standard'] },
  response: { '~standard': DeleteRetentionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeleteUser'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserRequestSchema['~standard'] },
  response: { '~standard': DeleteUserResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeregisterFromWorkMailHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeregisterFromWorkMail'",
    })['~standard'],
  },
  json: { '~standard': DeregisterFromWorkMailRequestSchema['~standard'] },
  response: { '~standard': DeregisterFromWorkMailResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDeregisterMailDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DeregisterMailDomain'",
    })['~standard'],
  },
  json: { '~standard': DeregisterMailDomainRequestSchema['~standard'] },
  response: { '~standard': DeregisterMailDomainResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationHandler =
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
        'x-amz-target': "'WorkMailService.DescribeEmailMonitoringConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DescribeEmailMonitoringConfigurationRequestSchema['~standard'] },
    response: { '~standard': DescribeEmailMonitoringConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetWorkMailServiceDescribeGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DescribeGroup'",
    })['~standard'],
  },
  json: { '~standard': DescribeGroupRequestSchema['~standard'] },
  response: { '~standard': DescribeGroupResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DescribeInboundDmarcSettings'",
    })['~standard'],
  },
  json: { '~standard': DescribeInboundDmarcSettingsRequestSchema['~standard'] },
  response: { '~standard': DescribeInboundDmarcSettingsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDescribeMailboxExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DescribeMailboxExportJob'",
    })['~standard'],
  },
  json: { '~standard': DescribeMailboxExportJobRequestSchema['~standard'] },
  response: { '~standard': DescribeMailboxExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDescribeOrganizationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DescribeOrganization'",
    })['~standard'],
  },
  json: { '~standard': DescribeOrganizationRequestSchema['~standard'] },
  response: { '~standard': DescribeOrganizationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDescribeResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DescribeResource'",
    })['~standard'],
  },
  json: { '~standard': DescribeResourceRequestSchema['~standard'] },
  response: { '~standard': DescribeResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDescribeUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DescribeUser'",
    })['~standard'],
  },
  json: { '~standard': DescribeUserRequestSchema['~standard'] },
  response: { '~standard': DescribeUserResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDisassociateDelegateFromResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DisassociateDelegateFromResource'",
    })['~standard'],
  },
  json: { '~standard': DisassociateDelegateFromResourceRequestSchema['~standard'] },
  response: { '~standard': DisassociateDelegateFromResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceDisassociateMemberFromGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.DisassociateMemberFromGroup'",
    })['~standard'],
  },
  json: { '~standard': DisassociateMemberFromGroupRequestSchema['~standard'] },
  response: { '~standard': DisassociateMemberFromGroupResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetAccessControlEffectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetAccessControlEffect'",
    })['~standard'],
  },
  json: { '~standard': GetAccessControlEffectRequestSchema['~standard'] },
  response: { '~standard': GetAccessControlEffectResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetDefaultRetentionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetDefaultRetentionPolicy'",
    })['~standard'],
  },
  json: { '~standard': GetDefaultRetentionPolicyRequestSchema['~standard'] },
  response: { '~standard': GetDefaultRetentionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetImpersonationRoleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetImpersonationRole'",
    })['~standard'],
  },
  json: { '~standard': GetImpersonationRoleRequestSchema['~standard'] },
  response: { '~standard': GetImpersonationRoleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetImpersonationRoleEffectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetImpersonationRoleEffect'",
    })['~standard'],
  },
  json: { '~standard': GetImpersonationRoleEffectRequestSchema['~standard'] },
  response: { '~standard': GetImpersonationRoleEffectResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetMailDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetMailDomain'",
    })['~standard'],
  },
  json: { '~standard': GetMailDomainRequestSchema['~standard'] },
  response: { '~standard': GetMailDomainResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetMailboxDetailsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetMailboxDetails'",
    })['~standard'],
  },
  json: { '~standard': GetMailboxDetailsRequestSchema['~standard'] },
  response: { '~standard': GetMailboxDetailsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetMobileDeviceAccessEffect'",
    })['~standard'],
  },
  json: { '~standard': GetMobileDeviceAccessEffectRequestSchema['~standard'] },
  response: { '~standard': GetMobileDeviceAccessEffectResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetMobileDeviceAccessOverride'",
    })['~standard'],
  },
  json: { '~standard': GetMobileDeviceAccessOverrideRequestSchema['~standard'] },
  response: { '~standard': GetMobileDeviceAccessOverrideResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListAccessControlRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.ListAccessControlRules'",
    })['~standard'],
  },
  json: { '~standard': ListAccessControlRulesRequestSchema['~standard'] },
  response: { '~standard': ListAccessControlRulesResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListAliasesHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListAliases'",
    })['~standard'],
  },
  json: { '~standard': ListAliasesRequestSchema['~standard'] },
  response: { '~standard': ListAliasesResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListAvailabilityConfigurationsHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListAvailabilityConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListAvailabilityConfigurationsRequestSchema['~standard'] },
  response: { '~standard': ListAvailabilityConfigurationsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListGroupMembersHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListGroupMembers'",
    })['~standard'],
  },
  json: { '~standard': ListGroupMembersRequestSchema['~standard'] },
  response: { '~standard': ListGroupMembersResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListGroupsHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListGroups'",
    })['~standard'],
  },
  json: { '~standard': ListGroupsRequestSchema['~standard'] },
  response: { '~standard': ListGroupsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListImpersonationRolesHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListImpersonationRoles'",
    })['~standard'],
  },
  json: { '~standard': ListImpersonationRolesRequestSchema['~standard'] },
  response: { '~standard': ListImpersonationRolesResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListMailDomainsHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListMailDomains'",
    })['~standard'],
  },
  json: { '~standard': ListMailDomainsRequestSchema['~standard'] },
  response: { '~standard': ListMailDomainsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListMailboxExportJobsHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListMailboxExportJobs'",
    })['~standard'],
  },
  json: { '~standard': ListMailboxExportJobsRequestSchema['~standard'] },
  response: { '~standard': ListMailboxExportJobsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListMailboxPermissionsHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListMailboxPermissions'",
    })['~standard'],
  },
  json: { '~standard': ListMailboxPermissionsRequestSchema['~standard'] },
  response: { '~standard': ListMailboxPermissionsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListMobileDeviceAccessOverrides'",
    })['~standard'],
  },
  json: { '~standard': ListMobileDeviceAccessOverridesRequestSchema['~standard'] },
  response: { '~standard': ListMobileDeviceAccessOverridesResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListMobileDeviceAccessRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.ListMobileDeviceAccessRules'",
    })['~standard'],
  },
  json: { '~standard': ListMobileDeviceAccessRulesRequestSchema['~standard'] },
  response: { '~standard': ListMobileDeviceAccessRulesResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListOrganizationsHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListOrganizations'",
    })['~standard'],
  },
  json: { '~standard': ListOrganizationsRequestSchema['~standard'] },
  response: { '~standard': ListOrganizationsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListResourceDelegatesHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListResourceDelegates'",
    })['~standard'],
  },
  json: { '~standard': ListResourceDelegatesRequestSchema['~standard'] },
  response: { '~standard': ListResourceDelegatesResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListResourcesHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListResources'",
    })['~standard'],
  },
  json: { '~standard': ListResourcesRequestSchema['~standard'] },
  response: { '~standard': ListResourcesResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceListUsersHandler = defineHandler({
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
      'x-amz-target': "'WorkMailService.ListUsers'",
    })['~standard'],
  },
  json: { '~standard': ListUsersRequestSchema['~standard'] },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServicePutAccessControlRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutAccessControlRule'",
    })['~standard'],
  },
  json: { '~standard': PutAccessControlRuleRequestSchema['~standard'] },
  response: { '~standard': PutAccessControlRuleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServicePutEmailMonitoringConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutEmailMonitoringConfiguration'",
    })['~standard'],
  },
  json: { '~standard': PutEmailMonitoringConfigurationRequestSchema['~standard'] },
  response: { '~standard': PutEmailMonitoringConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServicePutInboundDmarcSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutInboundDmarcSettings'",
    })['~standard'],
  },
  json: { '~standard': PutInboundDmarcSettingsRequestSchema['~standard'] },
  response: { '~standard': PutInboundDmarcSettingsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServicePutMailboxPermissionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutMailboxPermissions'",
    })['~standard'],
  },
  json: { '~standard': PutMailboxPermissionsRequestSchema['~standard'] },
  response: { '~standard': PutMailboxPermissionsResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutMobileDeviceAccessOverride'",
    })['~standard'],
  },
  json: { '~standard': PutMobileDeviceAccessOverrideRequestSchema['~standard'] },
  response: { '~standard': PutMobileDeviceAccessOverrideResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServicePutRetentionPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.PutRetentionPolicy'",
    })['~standard'],
  },
  json: { '~standard': PutRetentionPolicyRequestSchema['~standard'] },
  response: { '~standard': PutRetentionPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceRegisterMailDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.RegisterMailDomain'",
    })['~standard'],
  },
  json: { '~standard': RegisterMailDomainRequestSchema['~standard'] },
  response: { '~standard': RegisterMailDomainResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceRegisterToWorkMailHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.RegisterToWorkMail'",
    })['~standard'],
  },
  json: { '~standard': RegisterToWorkMailRequestSchema['~standard'] },
  response: { '~standard': RegisterToWorkMailResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceResetPasswordHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.ResetPassword'",
    })['~standard'],
  },
  json: { '~standard': ResetPasswordRequestSchema['~standard'] },
  response: { '~standard': ResetPasswordResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceStartMailboxExportJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.StartMailboxExportJob'",
    })['~standard'],
  },
  json: { '~standard': StartMailboxExportJobRequestSchema['~standard'] },
  response: { '~standard': StartMailboxExportJobResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceTestAvailabilityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.TestAvailabilityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': TestAvailabilityConfigurationRequestSchema['~standard'] },
  response: { '~standard': TestAvailabilityConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UpdateAvailabilityConfiguration'",
    })['~standard'],
  },
  json: { '~standard': UpdateAvailabilityConfigurationRequestSchema['~standard'] },
  response: { '~standard': UpdateAvailabilityConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UpdateDefaultMailDomain'",
    })['~standard'],
  },
  json: { '~standard': UpdateDefaultMailDomainRequestSchema['~standard'] },
  response: { '~standard': UpdateDefaultMailDomainResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUpdateImpersonationRoleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UpdateImpersonationRole'",
    })['~standard'],
  },
  json: { '~standard': UpdateImpersonationRoleRequestSchema['~standard'] },
  response: { '~standard': UpdateImpersonationRoleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUpdateMailboxQuotaHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UpdateMailboxQuota'",
    })['~standard'],
  },
  json: { '~standard': UpdateMailboxQuotaRequestSchema['~standard'] },
  response: { '~standard': UpdateMailboxQuotaResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UpdateMobileDeviceAccessRule'",
    })['~standard'],
  },
  json: { '~standard': UpdateMobileDeviceAccessRuleRequestSchema['~standard'] },
  response: { '~standard': UpdateMobileDeviceAccessRuleResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UpdatePrimaryEmailAddress'",
    })['~standard'],
  },
  json: { '~standard': UpdatePrimaryEmailAddressRequestSchema['~standard'] },
  response: { '~standard': UpdatePrimaryEmailAddressResponseSchema['~standard'] },
})

export const postXAmzTargetWorkMailServiceUpdateResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.UpdateResource'",
    })['~standard'],
  },
  json: { '~standard': UpdateResourceRequestSchema['~standard'] },
  response: { '~standard': UpdateResourceResponseSchema['~standard'] },
})
