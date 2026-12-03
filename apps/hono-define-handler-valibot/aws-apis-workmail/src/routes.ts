import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateDelegateToResourceResponseSchema = v.partial(v.object({}))

export type AssociateDelegateToResourceResponse = v.InferOutput<
  typeof AssociateDelegateToResourceResponseSchema
>

export const OrganizationIdSchema = v.pipe(
  v.string(),
  v.regex(/^m-[0-9a-f]{32}$/),
  v.codePoints(34),
)

export type OrganizationId = v.InferOutput<typeof OrganizationIdSchema>

export const ResourceIdSchema = v.pipe(v.string(), v.regex(/^r-[0-9a-f]{32}$/), v.codePoints(34))

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const WorkMailIdentifierSchema = v.pipe(
  v.string(),
  v.minCodePoints(12),
  v.maxCodePoints(256),
)

export type WorkMailIdentifier = v.InferOutput<typeof WorkMailIdentifierSchema>

export const AssociateDelegateToResourceRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization under which the resource exists.')),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description('The resource for which members (users or groups) are associated.'),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The member (user or group) to associate to the resource.')),
  ]),
})

export type AssociateDelegateToResourceRequest = v.InferOutput<
  typeof AssociateDelegateToResourceRequestSchema
>

export const EntityNotFoundExceptionSchema = v.any()

export type EntityNotFoundException = v.InferOutput<typeof EntityNotFoundExceptionSchema>

export const EntityStateExceptionSchema = v.any()

export type EntityStateException = v.InferOutput<typeof EntityStateExceptionSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const OrganizationNotFoundExceptionSchema = v.any()

export type OrganizationNotFoundException = v.InferOutput<
  typeof OrganizationNotFoundExceptionSchema
>

export const OrganizationStateExceptionSchema = v.any()

export type OrganizationStateException = v.InferOutput<typeof OrganizationStateExceptionSchema>

export const AssociateMemberToGroupResponseSchema = v.partial(v.object({}))

export type AssociateMemberToGroupResponse = v.InferOutput<
  typeof AssociateMemberToGroupResponseSchema
>

export const AssociateMemberToGroupRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization under which the group exists.')),
  ]),
  GroupId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The group to which the member (user or group) is associated.')),
  ]),
  MemberId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The member (user or group) to associate to the group.')),
  ]),
})

export type AssociateMemberToGroupRequest = v.InferOutput<
  typeof AssociateMemberToGroupRequestSchema
>

export const DirectoryServiceAuthenticationFailedExceptionSchema = v.any()

export type DirectoryServiceAuthenticationFailedException = v.InferOutput<
  typeof DirectoryServiceAuthenticationFailedExceptionSchema
>

export const DirectoryUnavailableExceptionSchema = v.any()

export type DirectoryUnavailableException = v.InferOutput<
  typeof DirectoryUnavailableExceptionSchema
>

export const UnsupportedOperationExceptionSchema = v.any()

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const ImpersonationTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\x21-\x7e]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ImpersonationToken = v.InferOutput<typeof ImpersonationTokenSchema>

export const ExpiresInSchema = v.pipe(v.number(), v.integer())

export type ExpiresIn = v.InferOutput<typeof ExpiresInSchema>

export const AssumeImpersonationRoleResponseSchema = v.partial(
  v.object({
    Token: v.intersect([
      ImpersonationTokenSchema,
      v.pipe(v.any(), v.description('The authentication token for the impersonation role.')),
    ]),
    ExpiresIn: v.intersect([
      ExpiresInSchema,
      v.pipe(v.any(), v.description("The authentication token's validity, in seconds.")),
    ]),
  }),
)

export type AssumeImpersonationRoleResponse = v.InferOutput<
  typeof AssumeImpersonationRoleResponseSchema
>

export const ImpersonationRoleIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ImpersonationRoleId = v.InferOutput<typeof ImpersonationRoleIdSchema>

export const AssumeImpersonationRoleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The WorkMail organization under which the impersonation role will be assumed.',
      ),
    ),
  ]),
  ImpersonationRoleId: v.intersect([
    ImpersonationRoleIdSchema,
    v.pipe(v.any(), v.description('The impersonation role ID to assume.')),
  ]),
})

export type AssumeImpersonationRoleRequest = v.InferOutput<
  typeof AssumeImpersonationRoleRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const CancelMailboxExportJobResponseSchema = v.partial(v.object({}))

export type CancelMailboxExportJobResponse = v.InferOutput<
  typeof CancelMailboxExportJobResponseSchema
>

export const IdempotencyClientTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\x21-\x7e]+/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IdempotencyClientToken = v.InferOutput<typeof IdempotencyClientTokenSchema>

export const MailboxExportJobIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type MailboxExportJobId = v.InferOutput<typeof MailboxExportJobIdSchema>

export const CancelMailboxExportJobRequestSchema = v.object({
  ClientToken: v.intersect([
    IdempotencyClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token for the client request.')),
  ]),
  JobId: v.intersect([MailboxExportJobIdSchema, v.pipe(v.any(), v.description('The job ID.'))]),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization ID.')),
  ]),
})

export type CancelMailboxExportJobRequest = v.InferOutput<
  typeof CancelMailboxExportJobRequestSchema
>

export const CreateAliasResponseSchema = v.partial(v.object({}))

export type CreateAliasResponse = v.InferOutput<typeof CreateAliasResponseSchema>

export const EmailAddressSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/),
  v.minCodePoints(1),
  v.maxCodePoints(254),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const CreateAliasRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The organization under which the member (user or group) exists.'),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The member (user or group) to which this alias is added.')),
  ]),
  Alias: v.intersect([
    EmailAddressSchema,
    v.pipe(v.any(), v.description('The alias to add to the member set.')),
  ]),
})

export type CreateAliasRequest = v.InferOutput<typeof CreateAliasRequestSchema>

export const EmailAddressInUseExceptionSchema = v.any()

export type EmailAddressInUseException = v.InferOutput<typeof EmailAddressInUseExceptionSchema>

export const MailDomainNotFoundExceptionSchema = v.any()

export type MailDomainNotFoundException = v.InferOutput<typeof MailDomainNotFoundExceptionSchema>

export const MailDomainStateExceptionSchema = v.any()

export type MailDomainStateException = v.InferOutput<typeof MailDomainStateExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateAvailabilityConfigurationResponseSchema = v.partial(v.object({}))

export type CreateAvailabilityConfigurationResponse = v.InferOutput<
  typeof CreateAvailabilityConfigurationResponseSchema
>

export const DomainNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/),
  v.minCodePoints(3),
  v.maxCodePoints(255),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const UrlSchema = v.pipe(
  v.string(),
  v.regex(/https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?\/.*/),
  v.maxCodePoints(256),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ExternalUserNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.maxCodePoints(256),
)

export type ExternalUserName = v.InferOutput<typeof ExternalUserNameSchema>

export const PasswordSchema = v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.maxCodePoints(256))

export type Password = v.InferOutput<typeof PasswordSchema>

export const EwsAvailabilityProviderSchema = v.pipe(
  v.object({
    EwsEndpoint: v.intersect([
      UrlSchema,
      v.pipe(v.any(), v.description('The endpoint of the remote EWS server.')),
    ]),
    EwsUsername: v.intersect([
      ExternalUserNameSchema,
      v.pipe(v.any(), v.description('The username used to authenticate the remote EWS server.')),
    ]),
    EwsPassword: v.intersect([
      PasswordSchema,
      v.pipe(v.any(), v.description('The password used to authenticate the remote EWS server.')),
    ]),
  }),
  v.description(
    'Describes an EWS based availability provider. This is only used as input to the service.',
  ),
)

export type EwsAvailabilityProvider = v.InferOutput<typeof EwsAvailabilityProviderSchema>

export const LambdaArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws:lambda:[a-z]{2}-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9\-_\.]+(:(\$LATEST|[a-zA-Z0-9\-_]+))?/,
  ),
  v.minCodePoints(49),
  v.maxCodePoints(256),
)

export type LambdaArn = v.InferOutput<typeof LambdaArnSchema>

export const LambdaAvailabilityProviderSchema = v.pipe(
  v.object({
    LambdaArn: v.intersect([
      LambdaArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Lambda that acts as the availability provider.',
        ),
      ),
    ]),
  }),
  v.description('Describes a Lambda based availability provider.'),
)

export type LambdaAvailabilityProvider = v.InferOutput<typeof LambdaAvailabilityProviderSchema>

export const CreateAvailabilityConfigurationRequestSchema = v.object({
  ClientToken: v.optional(
    v.intersect([
      IdempotencyClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An idempotent token that ensures that an API request is executed only once.',
        ),
      ),
    ]),
  ),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be created.',
      ),
    ),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The domain to which the provider applies.')),
  ]),
  EwsProvider: v.optional(
    v.intersect([
      EwsAvailabilityProviderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Exchange Web Services (EWS) availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
        ),
      ),
    ]),
  ),
  LambdaProvider: v.optional(
    v.intersect([
      LambdaAvailabilityProviderSchema,
      v.pipe(
        v.any(),
        v.description(
          'Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
        ),
      ),
    ]),
  ),
})

export type CreateAvailabilityConfigurationRequest = v.InferOutput<
  typeof CreateAvailabilityConfigurationRequestSchema
>

export const NameAvailabilityExceptionSchema = v.any()

export type NameAvailabilityException = v.InferOutput<typeof NameAvailabilityExceptionSchema>

export const CreateGroupResponseSchema = v.partial(
  v.object({
    GroupId: v.intersect([
      WorkMailIdentifierSchema,
      v.pipe(v.any(), v.description('The identifier of the group.')),
    ]),
  }),
)

export type CreateGroupResponse = v.InferOutput<typeof CreateGroupResponseSchema>

export const GroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type GroupName = v.InferOutput<typeof GroupNameSchema>

export const CreateGroupRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization under which the group is to be created.')),
  ]),
  Name: v.intersect([GroupNameSchema, v.pipe(v.any(), v.description('The name of the group.'))]),
})

export type CreateGroupRequest = v.InferOutput<typeof CreateGroupRequestSchema>

export const ReservedNameExceptionSchema = v.any()

export type ReservedNameException = v.InferOutput<typeof ReservedNameExceptionSchema>

export const CreateImpersonationRoleResponseSchema = v.partial(
  v.object({
    ImpersonationRoleId: v.intersect([
      ImpersonationRoleIdSchema,
      v.pipe(v.any(), v.description('The new impersonation role ID.')),
    ]),
  }),
)

export type CreateImpersonationRoleResponse = v.InferOutput<
  typeof CreateImpersonationRoleResponseSchema
>

export const ImpersonationRoleNameSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ImpersonationRoleName = v.InferOutput<typeof ImpersonationRoleNameSchema>

export const ImpersonationRoleTypeSchema = v.picklist(['FULL_ACCESS', 'READ_ONLY'])

export type ImpersonationRoleType = v.InferOutput<typeof ImpersonationRoleTypeSchema>

export const ImpersonationRoleDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ImpersonationRoleDescription = v.InferOutput<typeof ImpersonationRoleDescriptionSchema>

export const ImpersonationRuleIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ImpersonationRuleId = v.InferOutput<typeof ImpersonationRuleIdSchema>

export const ImpersonationRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ImpersonationRuleName = v.InferOutput<typeof ImpersonationRuleNameSchema>

export const ImpersonationRuleDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ImpersonationRuleDescription = v.InferOutput<typeof ImpersonationRuleDescriptionSchema>

export const AccessEffectSchema = v.picklist(['ALLOW', 'DENY'])

export type AccessEffect = v.InferOutput<typeof AccessEffectSchema>

export const EntityIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9._%+@-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type EntityIdentifier = v.InferOutput<typeof EntityIdentifierSchema>

export const TargetUsersSchema = v.pipe(
  v.array(EntityIdentifierSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type TargetUsers = v.InferOutput<typeof TargetUsersSchema>

export const ImpersonationRuleSchema = v.pipe(
  v.object({
    ImpersonationRuleId: v.intersect([
      ImpersonationRuleIdSchema,
      v.pipe(v.any(), v.description('The identifier of the rule.')),
    ]),
    Name: v.optional(
      v.intersect([ImpersonationRuleNameSchema, v.pipe(v.any(), v.description('The rule name.'))]),
    ),
    Description: v.optional(
      v.intersect([
        ImpersonationRuleDescriptionSchema,
        v.pipe(v.any(), v.description('The rule description.')),
      ]),
    ),
    Effect: v.intersect([
      AccessEffectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The effect of the rule when it matches the input. Allowed effect values are <code>ALLOW</code> or <code>DENY</code>.',
        ),
      ),
    ]),
    TargetUsers: v.optional(
      v.intersect([
        TargetUsersSchema,
        v.pipe(v.any(), v.description('A list of user IDs that match the rule.')),
      ]),
    ),
    NotTargetUsers: v.optional(
      v.intersect([
        TargetUsersSchema,
        v.pipe(v.any(), v.description("A list of user IDs that don't match the rule.")),
      ]),
    ),
  }),
  v.description('The rules for the given impersonation role.'),
)

export type ImpersonationRule = v.InferOutput<typeof ImpersonationRuleSchema>

export const ImpersonationRuleListSchema = v.pipe(
  v.array(ImpersonationRuleSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ImpersonationRuleList = v.InferOutput<typeof ImpersonationRuleListSchema>

export const CreateImpersonationRoleRequestSchema = v.object({
  ClientToken: v.optional(
    v.intersect([
      IdempotencyClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the client request.')),
    ]),
  ),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization to create the new impersonation role within.'),
    ),
  ]),
  Name: v.intersect([
    ImpersonationRoleNameSchema,
    v.pipe(v.any(), v.description('The name of the new impersonation role.')),
  ]),
  Type: v.intersect([
    ImpersonationRoleTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        "The impersonation role's type. The available impersonation role types are <code>READ_ONLY</code> or <code>FULL_ACCESS</code>.",
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      ImpersonationRoleDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the new impersonation role.')),
    ]),
  ),
  Rules: v.intersect([
    ImpersonationRuleListSchema,
    v.pipe(v.any(), v.description('The list of rules for the impersonation role.')),
  ]),
})

export type CreateImpersonationRoleRequest = v.InferOutput<
  typeof CreateImpersonationRoleRequestSchema
>

export const MobileDeviceAccessRuleIdSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type MobileDeviceAccessRuleId = v.InferOutput<typeof MobileDeviceAccessRuleIdSchema>

export const CreateMobileDeviceAccessRuleResponseSchema = v.partial(
  v.object({
    MobileDeviceAccessRuleId: v.intersect([
      MobileDeviceAccessRuleIdSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the newly created mobile device access rule.'),
      ),
    ]),
  }),
)

export type CreateMobileDeviceAccessRuleResponse = v.InferOutput<
  typeof CreateMobileDeviceAccessRuleResponseSchema
>

export const MobileDeviceAccessRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type MobileDeviceAccessRuleName = v.InferOutput<typeof MobileDeviceAccessRuleNameSchema>

export const MobileDeviceAccessRuleDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type MobileDeviceAccessRuleDescription = v.InferOutput<
  typeof MobileDeviceAccessRuleDescriptionSchema
>

export const MobileDeviceAccessRuleEffectSchema = v.picklist(['ALLOW', 'DENY'])

export type MobileDeviceAccessRuleEffect = v.InferOutput<typeof MobileDeviceAccessRuleEffectSchema>

export const DeviceTypeSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const DeviceTypeListSchema = v.pipe(
  v.array(DeviceTypeSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type DeviceTypeList = v.InferOutput<typeof DeviceTypeListSchema>

export const DeviceModelSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceModel = v.InferOutput<typeof DeviceModelSchema>

export const DeviceModelListSchema = v.pipe(
  v.array(DeviceModelSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type DeviceModelList = v.InferOutput<typeof DeviceModelListSchema>

export const DeviceOperatingSystemSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceOperatingSystem = v.InferOutput<typeof DeviceOperatingSystemSchema>

export const DeviceOperatingSystemListSchema = v.pipe(
  v.array(DeviceOperatingSystemSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type DeviceOperatingSystemList = v.InferOutput<typeof DeviceOperatingSystemListSchema>

export const DeviceUserAgentSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceUserAgent = v.InferOutput<typeof DeviceUserAgentSchema>

export const DeviceUserAgentListSchema = v.pipe(
  v.array(DeviceUserAgentSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type DeviceUserAgentList = v.InferOutput<typeof DeviceUserAgentListSchema>

export const CreateMobileDeviceAccessRuleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization under which the rule will be created.'),
    ),
  ]),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token for the client request.')),
    ]),
  ),
  Name: v.intersect([
    MobileDeviceAccessRuleNameSchema,
    v.pipe(v.any(), v.description('The rule name.')),
  ]),
  Description: v.optional(
    v.intersect([
      MobileDeviceAccessRuleDescriptionSchema,
      v.pipe(v.any(), v.description('The rule description.')),
    ]),
  ),
  Effect: v.intersect([
    MobileDeviceAccessRuleEffectSchema,
    v.pipe(
      v.any(),
      v.description(
        'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
      ),
    ),
  ]),
  DeviceTypes: v.optional(
    v.intersect([
      DeviceTypeListSchema,
      v.pipe(v.any(), v.description('Device types that the rule will match.')),
    ]),
  ),
  NotDeviceTypes: v.optional(
    v.intersect([
      DeviceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Device types that the rule <b>will not</b> match. All other device types will match.',
        ),
      ),
    ]),
  ),
  DeviceModels: v.optional(
    v.intersect([
      DeviceModelListSchema,
      v.pipe(v.any(), v.description('Device models that the rule will match.')),
    ]),
  ),
  NotDeviceModels: v.optional(
    v.intersect([
      DeviceModelListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Device models that the rule <b>will not</b> match. All other device models will match.',
        ),
      ),
    ]),
  ),
  DeviceOperatingSystems: v.optional(
    v.intersect([
      DeviceOperatingSystemListSchema,
      v.pipe(v.any(), v.description('Device operating systems that the rule will match.')),
    ]),
  ),
  NotDeviceOperatingSystems: v.optional(
    v.intersect([
      DeviceOperatingSystemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Device operating systems that the rule <b>will not</b> match. All other device operating systems will match.',
        ),
      ),
    ]),
  ),
  DeviceUserAgents: v.optional(
    v.intersect([
      DeviceUserAgentListSchema,
      v.pipe(v.any(), v.description('Device user agents that the rule will match.')),
    ]),
  ),
  NotDeviceUserAgents: v.optional(
    v.intersect([
      DeviceUserAgentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Device user agents that the rule <b>will not</b> match. All other device user agents will match.',
        ),
      ),
    ]),
  ),
})

export type CreateMobileDeviceAccessRuleRequest = v.InferOutput<
  typeof CreateMobileDeviceAccessRuleRequestSchema
>

export const CreateOrganizationResponseSchema = v.partial(
  v.object({
    OrganizationId: v.intersect([
      OrganizationIdSchema,
      v.pipe(v.any(), v.description('The organization ID.')),
    ]),
  }),
)

export type CreateOrganizationResponse = v.InferOutput<typeof CreateOrganizationResponseSchema>

export const DirectoryIdSchema = v.pipe(v.string(), v.regex(/^d-[0-9a-f]{10}$/), v.codePoints(12))

export type DirectoryId = v.InferOutput<typeof DirectoryIdSchema>

export const OrganizationNameSchema = v.pipe(
  v.string(),
  v.regex(/^(?!d-)([\da-zA-Z]+)([-][\da-zA-Z]+)*/),
  v.minCodePoints(1),
  v.maxCodePoints(62),
)

export type OrganizationName = v.InferOutput<typeof OrganizationNameSchema>

export const HostedZoneIdSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]*/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type HostedZoneId = v.InferOutput<typeof HostedZoneIdSchema>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The fully qualified domain name.')),
      ]),
      HostedZoneId: v.intersect([
        HostedZoneIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hosted zone ID for a domain hosted in Route 53. Required when configuring a domain hosted in Route 53.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The domain to associate with an WorkMail organization.</p> <p>When you configure a domain hosted in Amazon Route 53 (Route 53), all recommended DNS records are added to the organization when you create it. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> in the <i>WorkMail Administrator Guide</i>.</p>',
  ),
)

export type Domain = v.InferOutput<typeof DomainSchema>

export const DomainsSchema = v.pipe(v.array(DomainSchema), v.minLength(0), v.maxLength(5))

export type Domains = v.InferOutput<typeof DomainsSchema>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CreateOrganizationRequestSchema = v.object({
  DirectoryId: v.optional(
    v.intersect([
      DirectoryIdSchema,
      v.pipe(v.any(), v.description('The AWS Directory Service directory ID.')),
    ]),
  ),
  Alias: v.intersect([
    OrganizationNameSchema,
    v.pipe(v.any(), v.description('The organization alias.')),
  ]),
  ClientToken: v.optional(
    v.intersect([
      IdempotencyClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token associated with the request.')),
    ]),
  ),
  Domains: v.optional(
    v.intersect([
      DomainsSchema,
      v.pipe(v.any(), v.description('The email domains to associate with the organization.')),
    ]),
  ),
  KmsKeyArn: v.optional(
    v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of a customer managed key from AWS KMS.'),
      ),
    ]),
  ),
  EnableInteroperability: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'When <code>true</code>, allows organization interoperability between WorkMail and Microsoft Exchange. If <code>true</code>, you must include a AD Connector directory ID in the request.',
        ),
      ),
    ]),
  ),
})

export type CreateOrganizationRequest = v.InferOutput<typeof CreateOrganizationRequestSchema>

export const DirectoryInUseExceptionSchema = v.any()

export type DirectoryInUseException = v.InferOutput<typeof DirectoryInUseExceptionSchema>

export const CreateResourceResponseSchema = v.partial(
  v.object({
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the new resource.')),
    ]),
  }),
)

export type CreateResourceResponse = v.InferOutput<typeof CreateResourceResponseSchema>

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/),
  v.minCodePoints(1),
  v.maxCodePoints(20),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ResourceTypeSchema = v.picklist(['ROOM', 'EQUIPMENT'])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const CreateResourceRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier associated with the organization for which the resource is created.',
      ),
    ),
  ]),
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the new resource.')),
  ]),
  Type: v.intersect([
    ResourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of the new resource. The available types are <code>equipment</code> and <code>room</code>.',
      ),
    ),
  ]),
})

export type CreateResourceRequest = v.InferOutput<typeof CreateResourceRequestSchema>

export const CreateUserResponseSchema = v.partial(
  v.object({
    UserId: v.intersect([
      WorkMailIdentifierSchema,
      v.pipe(v.any(), v.description('The identifier for the new user.')),
    ]),
  }),
)

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const UserNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const StringSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type String = v.InferOutput<typeof StringSchema>

export const CreateUserRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the organization for which the user is created.'),
    ),
  ]),
  Name: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name for the new user. WorkMail directory user names have a maximum length of 64. All others have a maximum length of 20.',
      ),
    ),
  ]),
  DisplayName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The display name for the new user.')),
  ]),
  Password: v.intersect([
    PasswordSchema,
    v.pipe(v.any(), v.description('The password for the new user.')),
  ]),
})

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const InvalidPasswordExceptionSchema = v.any()

export type InvalidPasswordException = v.InferOutput<typeof InvalidPasswordExceptionSchema>

export const DeleteAccessControlRuleResponseSchema = v.partial(v.object({}))

export type DeleteAccessControlRuleResponse = v.InferOutput<
  typeof DeleteAccessControlRuleResponseSchema
>

export const AccessControlRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type AccessControlRuleName = v.InferOutput<typeof AccessControlRuleNameSchema>

export const DeleteAccessControlRuleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The identifier for the organization.')),
  ]),
  Name: v.intersect([
    AccessControlRuleNameSchema,
    v.pipe(v.any(), v.description('The name of the access control rule.')),
  ]),
})

export type DeleteAccessControlRuleRequest = v.InferOutput<
  typeof DeleteAccessControlRuleRequestSchema
>

export const DeleteAliasResponseSchema = v.partial(v.object({}))

export type DeleteAliasResponse = v.InferOutput<typeof DeleteAliasResponseSchema>

export const DeleteAliasRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the user exists.'),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier for the member (user or group) from which to have the aliases removed.',
      ),
    ),
  ]),
  Alias: v.intersect([
    EmailAddressSchema,
    v.pipe(
      v.any(),
      v.description(
        "The aliases to be removed from the user's set of aliases. Duplicate entries in the list are collapsed into single entries (the list is transformed into a set).",
      ),
    ),
  ]),
})

export type DeleteAliasRequest = v.InferOutput<typeof DeleteAliasRequestSchema>

export const DeleteAvailabilityConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteAvailabilityConfigurationResponse = v.InferOutput<
  typeof DeleteAvailabilityConfigurationResponseSchema
>

export const DeleteAvailabilityConfigurationRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be deleted.',
      ),
    ),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The domain for which the <code>AvailabilityConfiguration</code> will be deleted.',
      ),
    ),
  ]),
})

export type DeleteAvailabilityConfigurationRequest = v.InferOutput<
  typeof DeleteAvailabilityConfigurationRequestSchema
>

export const DeleteEmailMonitoringConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteEmailMonitoringConfigurationResponse = v.InferOutput<
  typeof DeleteEmailMonitoringConfigurationResponseSchema
>

export const DeleteEmailMonitoringConfigurationRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the organization from which the email monitoring configuration is deleted.',
      ),
    ),
  ]),
})

export type DeleteEmailMonitoringConfigurationRequest = v.InferOutput<
  typeof DeleteEmailMonitoringConfigurationRequestSchema
>

export const DeleteGroupResponseSchema = v.partial(v.object({}))

export type DeleteGroupResponse = v.InferOutput<typeof DeleteGroupResponseSchema>

export const DeleteGroupRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization that contains the group.')),
  ]),
  GroupId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier of the group to be deleted.')),
  ]),
})

export type DeleteGroupRequest = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DeleteImpersonationRoleResponseSchema = v.partial(v.object({}))

export type DeleteImpersonationRoleResponse = v.InferOutput<
  typeof DeleteImpersonationRoleResponseSchema
>

export const DeleteImpersonationRoleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization from which to delete the impersonation role.'),
    ),
  ]),
  ImpersonationRoleId: v.intersect([
    ImpersonationRoleIdSchema,
    v.pipe(v.any(), v.description('The ID of the impersonation role to delete.')),
  ]),
})

export type DeleteImpersonationRoleRequest = v.InferOutput<
  typeof DeleteImpersonationRoleRequestSchema
>

export const DeleteMailboxPermissionsResponseSchema = v.partial(v.object({}))

export type DeleteMailboxPermissionsResponse = v.InferOutput<
  typeof DeleteMailboxPermissionsResponseSchema
>

export const DeleteMailboxPermissionsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the organization under which the member (user or group) exists.',
      ),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the member (user or group) that owns the mailbox.'),
    ),
  ]),
  GranteeId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the member (user or group) for which to delete granted permissions.',
      ),
    ),
  ]),
})

export type DeleteMailboxPermissionsRequest = v.InferOutput<
  typeof DeleteMailboxPermissionsRequestSchema
>

export const DeleteMobileDeviceAccessOverrideResponseSchema = v.partial(v.object({}))

export type DeleteMobileDeviceAccessOverrideResponse = v.InferOutput<
  typeof DeleteMobileDeviceAccessOverrideResponseSchema
>

export const DeviceIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9]+/),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type DeviceId = v.InferOutput<typeof DeviceIdSchema>

export const DeleteMobileDeviceAccessOverrideRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization for which the access override will be deleted.'),
    ),
  ]),
  UserId: v.intersect([
    EntityIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The WorkMail user for which you want to delete the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      ),
    ),
  ]),
  DeviceId: v.intersect([
    DeviceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The mobile device for which you delete the override. <code>DeviceId</code> is case insensitive.',
      ),
    ),
  ]),
})

export type DeleteMobileDeviceAccessOverrideRequest = v.InferOutput<
  typeof DeleteMobileDeviceAccessOverrideRequestSchema
>

export const DeleteMobileDeviceAccessRuleResponseSchema = v.partial(v.object({}))

export type DeleteMobileDeviceAccessRuleResponse = v.InferOutput<
  typeof DeleteMobileDeviceAccessRuleResponseSchema
>

export const DeleteMobileDeviceAccessRuleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization under which the rule will be deleted.'),
    ),
  ]),
  MobileDeviceAccessRuleId: v.intersect([
    MobileDeviceAccessRuleIdSchema,
    v.pipe(v.any(), v.description('The identifier of the rule to be deleted.')),
  ]),
})

export type DeleteMobileDeviceAccessRuleRequest = v.InferOutput<
  typeof DeleteMobileDeviceAccessRuleRequestSchema
>

export const DeleteOrganizationResponseSchema = v.partial(
  v.object({
    OrganizationId: v.intersect([
      OrganizationIdSchema,
      v.pipe(v.any(), v.description('The organization ID.')),
    ]),
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The state of the organization.')),
    ]),
  }),
)

export type DeleteOrganizationResponse = v.InferOutput<typeof DeleteOrganizationResponseSchema>

export const DeleteOrganizationRequestSchema = v.object({
  ClientToken: v.optional(
    v.intersect([
      IdempotencyClientTokenSchema,
      v.pipe(v.any(), v.description('The idempotency token associated with the request.')),
    ]),
  ),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization ID.')),
  ]),
  DeleteDirectory: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        'If true, deletes the AWS Directory Service directory associated with the organization.',
      ),
    ),
  ]),
})

export type DeleteOrganizationRequest = v.InferOutput<typeof DeleteOrganizationRequestSchema>

export const DeleteResourceResponseSchema = v.partial(v.object({}))

export type DeleteResourceResponse = v.InferOutput<typeof DeleteResourceResponseSchema>

export const DeleteResourceRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier associated with the organization from which the resource is deleted.',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier of the resource to be deleted.')),
  ]),
})

export type DeleteResourceRequest = v.InferOutput<typeof DeleteResourceRequestSchema>

export const DeleteRetentionPolicyResponseSchema = v.partial(v.object({}))

export type DeleteRetentionPolicyResponse = v.InferOutput<
  typeof DeleteRetentionPolicyResponseSchema
>

export const ShortStringSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9_-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ShortString = v.InferOutput<typeof ShortStringSchema>

export const DeleteRetentionPolicyRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization ID.')),
  ]),
  Id: v.intersect([ShortStringSchema, v.pipe(v.any(), v.description('The retention policy ID.'))]),
})

export type DeleteRetentionPolicyRequest = v.InferOutput<typeof DeleteRetentionPolicyRequestSchema>

export const DeleteUserResponseSchema = v.partial(v.object({}))

export type DeleteUserResponse = v.InferOutput<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization that contains the user to be deleted.')),
  ]),
  UserId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier of the user to be deleted.')),
  ]),
})

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const DeregisterFromWorkMailResponseSchema = v.partial(v.object({}))

export type DeregisterFromWorkMailResponse = v.InferOutput<
  typeof DeregisterFromWorkMailResponseSchema
>

export const DeregisterFromWorkMailRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the WorkMail entity exists.'),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier for the member (user or group) to be updated.')),
  ]),
})

export type DeregisterFromWorkMailRequest = v.InferOutput<
  typeof DeregisterFromWorkMailRequestSchema
>

export const DeregisterMailDomainResponseSchema = v.partial(v.object({}))

export type DeregisterMailDomainResponse = v.InferOutput<typeof DeregisterMailDomainResponseSchema>

export const WorkMailDomainNameSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/),
  v.minCodePoints(3),
  v.maxCodePoints(209),
)

export type WorkMailDomainName = v.InferOutput<typeof WorkMailDomainNameSchema>

export const DeregisterMailDomainRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization for which the domain will be deregistered.'),
    ),
  ]),
  DomainName: v.intersect([
    WorkMailDomainNameSchema,
    v.pipe(v.any(), v.description('The domain to deregister in WorkMail and SES.')),
  ]),
})

export type DeregisterMailDomainRequest = v.InferOutput<typeof DeregisterMailDomainRequestSchema>

export const MailDomainInUseExceptionSchema = v.any()

export type MailDomainInUseException = v.InferOutput<typeof MailDomainInUseExceptionSchema>

export const InvalidCustomSesConfigurationExceptionSchema = v.any()

export type InvalidCustomSesConfigurationException = v.InferOutput<
  typeof InvalidCustomSesConfigurationExceptionSchema
>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const LogGroupArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws:logs:[a-z\-0-9]*:[0-9]{12}:log-group:([\.\-_\/#A-Za-z0-9]+):\*$/),
  v.minCodePoints(47),
  v.maxCodePoints(562),
)

export type LogGroupArn = v.InferOutput<typeof LogGroupArnSchema>

export const DescribeEmailMonitoringConfigurationResponseSchema = v.partial(
  v.object({
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
        ),
      ),
    ]),
    LogGroupArn: v.intersect([
      LogGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
        ),
      ),
    ]),
  }),
)

export type DescribeEmailMonitoringConfigurationResponse = v.InferOutput<
  typeof DescribeEmailMonitoringConfigurationResponseSchema
>

export const DescribeEmailMonitoringConfigurationRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the organization for which the email monitoring configuration is described.',
      ),
    ),
  ]),
})

export type DescribeEmailMonitoringConfigurationRequest = v.InferOutput<
  typeof DescribeEmailMonitoringConfigurationRequestSchema
>

export const EntityStateSchema = v.picklist(['ENABLED', 'DISABLED', 'DELETED'])

export type EntityState = v.InferOutput<typeof EntityStateSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const DescribeGroupResponseSchema = v.partial(
  v.object({
    GroupId: v.intersect([
      WorkMailIdentifierSchema,
      v.pipe(v.any(), v.description('The identifier of the described group.')),
    ]),
    Name: v.intersect([
      GroupNameSchema,
      v.pipe(v.any(), v.description('The name of the described group.')),
    ]),
    Email: v.intersect([
      EmailAddressSchema,
      v.pipe(v.any(), v.description('The email of the described group.')),
    ]),
    State: v.intersect([
      EntityStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The state of the user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
        ),
      ),
    ]),
    EnabledDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when a user was registered to WorkMail, in UNIX epoch time format.',
        ),
      ),
    ]),
    DisabledDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when a user was deregistered from WorkMail, in UNIX epoch time format.',
        ),
      ),
    ]),
  }),
)

export type DescribeGroupResponse = v.InferOutput<typeof DescribeGroupResponseSchema>

export const DescribeGroupRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the group exists.'),
    ),
  ]),
  GroupId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier for the group to be described.')),
  ]),
})

export type DescribeGroupRequest = v.InferOutput<typeof DescribeGroupRequestSchema>

export const DescribeInboundDmarcSettingsResponseSchema = v.partial(
  v.object({
    Enforced: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Lists the enforcement setting of the applied policy.')),
    ]),
  }),
)

export type DescribeInboundDmarcSettingsResponse = v.InferOutput<
  typeof DescribeInboundDmarcSettingsResponseSchema
>

export const DescribeInboundDmarcSettingsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('Lists the ID of the given organization.')),
  ]),
})

export type DescribeInboundDmarcSettingsRequest = v.InferOutput<
  typeof DescribeInboundDmarcSettingsRequestSchema
>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]*/),
  v.minCodePoints(0),
  v.maxCodePoints(1023),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const S3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9.-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = v.pipe(
  v.string(),
  v.regex(/[A-Za-z0-9!_.*'()\/-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1023),
)

export type S3ObjectKey = v.InferOutput<typeof S3ObjectKeySchema>

export const PercentageSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const MailboxExportJobStateSchema = v.picklist([
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'CANCELLED',
])

export type MailboxExportJobState = v.InferOutput<typeof MailboxExportJobStateSchema>

export const MailboxExportErrorInfoSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]*/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type MailboxExportErrorInfo = v.InferOutput<typeof MailboxExportErrorInfoSchema>

export const DescribeMailboxExportJobResponseSchema = v.partial(
  v.object({
    EntityId: v.intersect([
      WorkMailIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the user or resource associated with the mailbox.'),
      ),
    ]),
    Description: v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The mailbox export job description.')),
    ]),
    RoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the Amazon Simple Storage Service (Amazon S3) bucket.',
        ),
      ),
    ]),
    KmsKeyArn: v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
        ),
      ),
    ]),
    S3BucketName: v.intersect([
      S3BucketNameSchema,
      v.pipe(v.any(), v.description('The name of the S3 bucket.')),
    ]),
    S3Prefix: v.intersect([
      S3ObjectKeySchema,
      v.pipe(v.any(), v.description('The S3 bucket prefix.')),
    ]),
    S3Path: v.intersect([
      S3ObjectKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The path to the S3 bucket and file that the mailbox export job is exporting to.',
        ),
      ),
    ]),
    EstimatedProgress: v.intersect([
      PercentageSchema,
      v.pipe(
        v.any(),
        v.description('The estimated progress of the mailbox export job, in percentage points.'),
      ),
    ]),
    State: v.intersect([
      MailboxExportJobStateSchema,
      v.pipe(v.any(), v.description('The state of the mailbox export job.')),
    ]),
    ErrorInfo: v.intersect([
      MailboxExportErrorInfoSchema,
      v.pipe(v.any(), v.description('Error information for failed mailbox export jobs.')),
    ]),
    StartTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The mailbox export job start timestamp.')),
    ]),
    EndTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The mailbox export job end timestamp.')),
    ]),
  }),
)

export type DescribeMailboxExportJobResponse = v.InferOutput<
  typeof DescribeMailboxExportJobResponseSchema
>

export const DescribeMailboxExportJobRequestSchema = v.object({
  JobId: v.intersect([
    MailboxExportJobIdSchema,
    v.pipe(v.any(), v.description('The mailbox export job ID.')),
  ]),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization ID.')),
  ]),
})

export type DescribeMailboxExportJobRequest = v.InferOutput<
  typeof DescribeMailboxExportJobRequestSchema
>

export const AmazonResourceNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type AmazonResourceName = v.InferOutput<typeof AmazonResourceNameSchema>

export const DescribeOrganizationResponseSchema = v.partial(
  v.object({
    OrganizationId: v.intersect([
      OrganizationIdSchema,
      v.pipe(v.any(), v.description('The identifier of an organization.')),
    ]),
    Alias: v.intersect([
      OrganizationNameSchema,
      v.pipe(v.any(), v.description('The alias for an organization.')),
    ]),
    State: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The state of an organization.')),
    ]),
    DirectoryId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier for the directory associated with an WorkMail organization.'),
      ),
    ]),
    DirectoryType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The type of directory associated with the WorkMail organization.'),
      ),
    ]),
    DefaultMailDomain: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The default mail domain associated with the organization.')),
    ]),
    CompletedDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date at which the organization became usable in the WorkMail context, in UNIX epoch time format.',
        ),
      ),
    ]),
    ErrorMessage: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The error message indicating if unexpected behavior was encountered with regards to the organization.',
        ),
      ),
    ]),
    ARN: v.intersect([
      AmazonResourceNameSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the organization.')),
    ]),
  }),
)

export type DescribeOrganizationResponse = v.InferOutput<typeof DescribeOrganizationResponseSchema>

export const DescribeOrganizationRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The identifier for the organization to be described.')),
  ]),
})

export type DescribeOrganizationRequest = v.InferOutput<typeof DescribeOrganizationRequestSchema>

export const BookingOptionsSchema = v.pipe(
  v.partial(
    v.object({
      AutoAcceptRequests: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource's ability to automatically reply to requests. If disabled, delegates must be associated to the resource.",
          ),
        ),
      ]),
      AutoDeclineRecurringRequests: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description("The resource's ability to automatically decline any recurring requests."),
        ),
      ]),
      AutoDeclineConflictingRequests: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "The resource's ability to automatically decline any conflicting requests.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'At least one delegate must be associated to the resource to disable automatic replies from the resource.',
  ),
)

export type BookingOptions = v.InferOutput<typeof BookingOptionsSchema>

export const DescribeResourceResponseSchema = v.partial(
  v.object({
    ResourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The identifier of the described resource.')),
    ]),
    Email: v.intersect([
      EmailAddressSchema,
      v.pipe(v.any(), v.description('The email of the described resource.')),
    ]),
    Name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the described resource.')),
    ]),
    Type: v.intersect([
      ResourceTypeSchema,
      v.pipe(v.any(), v.description('The type of the described resource.')),
    ]),
    BookingOptions: v.intersect([
      BookingOptionsSchema,
      v.pipe(v.any(), v.description('The booking options for the described resource.')),
    ]),
    State: v.intersect([
      EntityStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The state of the resource: enabled (registered to WorkMail), disabled (deregistered or never registered to WorkMail), or deleted.',
        ),
      ),
    ]),
    EnabledDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when a resource was enabled for WorkMail, in UNIX epoch time format.',
        ),
      ),
    ]),
    DisabledDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time when a resource was disabled from WorkMail, in UNIX epoch time format.',
        ),
      ),
    ]),
  }),
)

export type DescribeResourceResponse = v.InferOutput<typeof DescribeResourceResponseSchema>

export const DescribeResourceRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier associated with the organization for which the resource is described.',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier of the resource to be described.')),
  ]),
})

export type DescribeResourceRequest = v.InferOutput<typeof DescribeResourceRequestSchema>

export const UserRoleSchema = v.picklist(['USER', 'RESOURCE', 'SYSTEM_USER'])

export type UserRole = v.InferOutput<typeof UserRoleSchema>

export const DescribeUserResponseSchema = v.partial(
  v.object({
    UserId: v.intersect([
      WorkMailIdentifierSchema,
      v.pipe(v.any(), v.description('The identifier for the described user.')),
    ]),
    Name: v.intersect([UserNameSchema, v.pipe(v.any(), v.description('The name for the user.'))]),
    Email: v.intersect([
      EmailAddressSchema,
      v.pipe(v.any(), v.description('The email of the user.')),
    ]),
    DisplayName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The display name of the user.')),
    ]),
    State: v.intersect([
      EntityStateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The state of a user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
        ),
      ),
    ]),
    UserRole: v.intersect([
      UserRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'In certain cases, other entities are modeled as users. If interoperability is enabled, resources are imported into WorkMail as users. Because different WorkMail organizations rely on different directory types, administrators can distinguish between an unregistered user (account is disabled and has a user role) and the directory administrators. The values are USER, RESOURCE, and SYSTEM_USER.',
        ),
      ),
    ]),
    EnabledDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time at which the user was enabled for WorkMailusage, in UNIX epoch time format.',
        ),
      ),
    ]),
    DisabledDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time at which the user was disabled for WorkMail usage, in UNIX epoch time format.',
        ),
      ),
    ]),
  }),
)

export type DescribeUserResponse = v.InferOutput<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the user exists.'),
    ),
  ]),
  UserId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier for the user to be described.')),
  ]),
})

export type DescribeUserRequest = v.InferOutput<typeof DescribeUserRequestSchema>

export const DisassociateDelegateFromResourceResponseSchema = v.partial(v.object({}))

export type DisassociateDelegateFromResourceResponse = v.InferOutput<
  typeof DisassociateDelegateFromResourceResponseSchema
>

export const DisassociateDelegateFromResourceRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the resource exists.'),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The identifier of the resource from which delegates' set members are removed. ",
      ),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        "The identifier for the member (user, group) to be removed from the resource's delegates.",
      ),
    ),
  ]),
})

export type DisassociateDelegateFromResourceRequest = v.InferOutput<
  typeof DisassociateDelegateFromResourceRequestSchema
>

export const DisassociateMemberFromGroupResponseSchema = v.partial(v.object({}))

export type DisassociateMemberFromGroupResponse = v.InferOutput<
  typeof DisassociateMemberFromGroupResponseSchema
>

export const DisassociateMemberFromGroupRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the group exists.'),
    ),
  ]),
  GroupId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier for the group from which members are removed.')),
  ]),
  MemberId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier for the member to be removed to the group.')),
  ]),
})

export type DisassociateMemberFromGroupRequest = v.InferOutput<
  typeof DisassociateMemberFromGroupRequestSchema
>

export const AccessControlRuleEffectSchema = v.picklist(['ALLOW', 'DENY'])

export type AccessControlRuleEffect = v.InferOutput<typeof AccessControlRuleEffectSchema>

export const AccessControlRuleNameListSchema = v.pipe(
  v.array(AccessControlRuleNameSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type AccessControlRuleNameList = v.InferOutput<typeof AccessControlRuleNameListSchema>

export const GetAccessControlEffectResponseSchema = v.partial(
  v.object({
    Effect: v.intersect([
      AccessControlRuleEffectSchema,
      v.pipe(v.any(), v.description('The rule effect.')),
    ]),
    MatchedRules: v.intersect([
      AccessControlRuleNameListSchema,
      v.pipe(
        v.any(),
        v.description('The rules that match the given parameters, resulting in an effect.'),
      ),
    ]),
  }),
)

export type GetAccessControlEffectResponse = v.InferOutput<
  typeof GetAccessControlEffectResponseSchema
>

export const IpAddressSchema = v.pipe(
  v.string(),
  v.regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(15),
)

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const AccessControlRuleActionSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type AccessControlRuleAction = v.InferOutput<typeof AccessControlRuleActionSchema>

export const GetAccessControlEffectRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The identifier for the organization.')),
  ]),
  IpAddress: v.intersect([IpAddressSchema, v.pipe(v.any(), v.description('The IPv4 address.'))]),
  Action: v.intersect([
    AccessControlRuleActionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The access protocol action. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
      ),
    ),
  ]),
  UserId: v.optional(
    v.intersect([WorkMailIdentifierSchema, v.pipe(v.any(), v.description('The user ID.'))]),
  ),
  ImpersonationRoleId: v.optional(
    v.intersect([
      ImpersonationRoleIdSchema,
      v.pipe(v.any(), v.description('The impersonation role ID.')),
    ]),
  ),
})

export type GetAccessControlEffectRequest = v.InferOutput<
  typeof GetAccessControlEffectRequestSchema
>

export const FolderNameSchema = v.picklist([
  'INBOX',
  'DELETED_ITEMS',
  'SENT_ITEMS',
  'DRAFTS',
  'JUNK_EMAIL',
])

export type FolderName = v.InferOutput<typeof FolderNameSchema>

export const RetentionActionSchema = v.picklist(['NONE', 'DELETE', 'PERMANENTLY_DELETE'])

export type RetentionAction = v.InferOutput<typeof RetentionActionSchema>

export const RetentionPeriodSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(730))

export type RetentionPeriod = v.InferOutput<typeof RetentionPeriodSchema>

export const FolderConfigurationSchema = v.pipe(
  v.object({
    Name: v.intersect([FolderNameSchema, v.pipe(v.any(), v.description('The folder name.'))]),
    Action: v.intersect([
      RetentionActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action to take on the folder contents at the end of the folder configuration period.',
        ),
      ),
    ]),
    Period: v.optional(
      v.intersect([
        RetentionPeriodSchema,
        v.pipe(
          v.any(),
          v.description('The number of days for which the folder-configuration action applies.'),
        ),
      ]),
    ),
  }),
  v.description("The configuration applied to an organization's folders by its retention policy."),
)

export type FolderConfiguration = v.InferOutput<typeof FolderConfigurationSchema>

export const FolderConfigurationsSchema = v.array(FolderConfigurationSchema)

export type FolderConfigurations = v.InferOutput<typeof FolderConfigurationsSchema>

export const GetDefaultRetentionPolicyResponseSchema = v.partial(
  v.object({
    Id: v.intersect([
      ShortStringSchema,
      v.pipe(v.any(), v.description('The retention policy ID.')),
    ]),
    Name: v.intersect([
      ShortStringSchema,
      v.pipe(v.any(), v.description('The retention policy name.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The retention policy description.')),
    ]),
    FolderConfigurations: v.intersect([
      FolderConfigurationsSchema,
      v.pipe(v.any(), v.description('The retention policy folder configurations.')),
    ]),
  }),
)

export type GetDefaultRetentionPolicyResponse = v.InferOutput<
  typeof GetDefaultRetentionPolicyResponseSchema
>

export const GetDefaultRetentionPolicyRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization ID.')),
  ]),
})

export type GetDefaultRetentionPolicyRequest = v.InferOutput<
  typeof GetDefaultRetentionPolicyRequestSchema
>

export const GetImpersonationRoleResponseSchema = v.partial(
  v.object({
    ImpersonationRoleId: v.intersect([
      ImpersonationRoleIdSchema,
      v.pipe(v.any(), v.description('The impersonation role ID.')),
    ]),
    Name: v.intersect([
      ImpersonationRoleNameSchema,
      v.pipe(v.any(), v.description('The impersonation role name.')),
    ]),
    Type: v.intersect([
      ImpersonationRoleTypeSchema,
      v.pipe(v.any(), v.description('The impersonation role type.')),
    ]),
    Description: v.intersect([
      ImpersonationRoleDescriptionSchema,
      v.pipe(v.any(), v.description('The impersonation role description.')),
    ]),
    Rules: v.intersect([
      ImpersonationRuleListSchema,
      v.pipe(v.any(), v.description('The list of rules for the given impersonation role.')),
    ]),
    DateCreated: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date when the impersonation role was created.')),
    ]),
    DateModified: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date when the impersonation role was last modified.')),
    ]),
  }),
)

export type GetImpersonationRoleResponse = v.InferOutput<typeof GetImpersonationRoleResponseSchema>

export const GetImpersonationRoleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization from which to retrieve the impersonation role.'),
    ),
  ]),
  ImpersonationRoleId: v.intersect([
    ImpersonationRoleIdSchema,
    v.pipe(v.any(), v.description('The impersonation role ID to retrieve.')),
  ]),
})

export type GetImpersonationRoleRequest = v.InferOutput<typeof GetImpersonationRoleRequestSchema>

export const ImpersonationMatchedRuleSchema = v.pipe(
  v.partial(
    v.object({
      ImpersonationRuleId: v.intersect([
        ImpersonationRuleIdSchema,
        v.pipe(v.any(), v.description('The ID of the rule that matched the input')),
      ]),
      Name: v.intersect([
        ImpersonationRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the rule that matched the input.')),
      ]),
    }),
  ),
  v.description('The impersonation rule that matched the input.'),
)

export type ImpersonationMatchedRule = v.InferOutput<typeof ImpersonationMatchedRuleSchema>

export const ImpersonationMatchedRuleListSchema = v.pipe(
  v.array(ImpersonationMatchedRuleSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ImpersonationMatchedRuleList = v.InferOutput<typeof ImpersonationMatchedRuleListSchema>

export const GetImpersonationRoleEffectResponseSchema = v.partial(
  v.object({
    Type: v.intersect([
      ImpersonationRoleTypeSchema,
      v.pipe(v.any(), v.description('The impersonation role type.')),
    ]),
    Effect: v.intersect([
      AccessEffectSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code/>Effect of the impersonation role on the target user based on its rules. Available effects are <code>ALLOW</code> or <code>DENY</code>.',
        ),
      ),
    ]),
    MatchedRules: v.intersect([
      ImpersonationMatchedRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the rules that match the input and produce the configured effect.',
        ),
      ),
    ]),
  }),
)

export type GetImpersonationRoleEffectResponse = v.InferOutput<
  typeof GetImpersonationRoleEffectResponseSchema
>

export const GetImpersonationRoleEffectRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization where the impersonation role is defined.'),
    ),
  ]),
  ImpersonationRoleId: v.intersect([
    ImpersonationRoleIdSchema,
    v.pipe(v.any(), v.description('The impersonation role ID to test.')),
  ]),
  TargetUser: v.intersect([
    EntityIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The WorkMail organization user chosen to test the impersonation role. The following identity formats are available:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      ),
    ),
  ]),
})

export type GetImpersonationRoleEffectRequest = v.InferOutput<
  typeof GetImpersonationRoleEffectRequestSchema
>

export const DnsRecordSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The RFC 1035 record type. Possible values: <code>CNAME</code>, <code>A</code>, <code>MX</code>.',
          ),
        ),
      ]),
      Hostname: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The DNS hostname.- For example, <code>domain.example.com</code>.'),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value returned by the DNS for a query to that hostname and record type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A DNS record uploaded to your DNS provider.'),
)

export type DnsRecord = v.InferOutput<typeof DnsRecordSchema>

export const DnsRecordsSchema = v.array(DnsRecordSchema)

export type DnsRecords = v.InferOutput<typeof DnsRecordsSchema>

export const DnsRecordVerificationStatusSchema = v.picklist(['PENDING', 'VERIFIED', 'FAILED'])

export type DnsRecordVerificationStatus = v.InferOutput<typeof DnsRecordVerificationStatusSchema>

export const GetMailDomainResponseSchema = v.partial(
  v.object({
    Records: v.intersect([
      DnsRecordsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the DNS records that WorkMail recommends adding in your DNS provider for the best user experience. The records configure your domain with DMARC, SPF, DKIM, and direct incoming email traffic to SES. See admin guide for more details.',
        ),
      ),
    ]),
    IsTestDomain: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the domain is a test domain provided by WorkMail, or a custom domain.',
        ),
      ),
    ]),
    IsDefault: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Specifies whether the domain is the default domain for your organization.'),
      ),
    ]),
    OwnershipVerificationStatus: v.intersect([
      DnsRecordVerificationStatusSchema,
      v.pipe(v.any(), v.description(' Indicates the status of the domain ownership verification.')),
    ]),
    DkimVerificationStatus: v.intersect([
      DnsRecordVerificationStatusSchema,
      v.pipe(v.any(), v.description('Indicates the status of a DKIM verification.')),
    ]),
  }),
)

export type GetMailDomainResponse = v.InferOutput<typeof GetMailDomainResponseSchema>

export const GetMailDomainRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The WorkMail organization for which the domain is retrieved.')),
  ]),
  DomainName: v.intersect([
    WorkMailDomainNameSchema,
    v.pipe(v.any(), v.description('The domain from which you want to retrieve details.')),
  ]),
})

export type GetMailDomainRequest = v.InferOutput<typeof GetMailDomainRequestSchema>

export const MailboxQuotaSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MailboxQuota = v.InferOutput<typeof MailboxQuotaSchema>

export const MailboxSizeSchema = v.pipe(v.number(), v.minValue(0))

export type MailboxSize = v.InferOutput<typeof MailboxSizeSchema>

export const GetMailboxDetailsResponseSchema = v.partial(
  v.object({
    MailboxQuota: v.intersect([
      MailboxQuotaSchema,
      v.pipe(
        v.any(),
        v.description('The maximum allowed mailbox size, in MB, for the specified user.'),
      ),
    ]),
    MailboxSize: v.intersect([
      MailboxSizeSchema,
      v.pipe(v.any(), v.description('The current mailbox size, in MB, for the specified user.')),
    ]),
  }),
)

export type GetMailboxDetailsResponse = v.InferOutput<typeof GetMailboxDetailsResponseSchema>

export const GetMailboxDetailsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier for the organization that contains the user whose mailbox details are being requested.',
      ),
    ),
  ]),
  UserId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the user whose mailbox details are being requested.'),
    ),
  ]),
})

export type GetMailboxDetailsRequest = v.InferOutput<typeof GetMailboxDetailsRequestSchema>

export const MobileDeviceAccessMatchedRuleSchema = v.pipe(
  v.partial(
    v.object({
      MobileDeviceAccessRuleId: v.intersect([
        MobileDeviceAccessRuleIdSchema,
        v.pipe(v.any(), v.description('Identifier of the rule that a simulated user matches.')),
      ]),
      Name: v.intersect([
        MobileDeviceAccessRuleNameSchema,
        v.pipe(v.any(), v.description('Name of a rule that a simulated user matches.')),
      ]),
    }),
  ),
  v.description('The rule that a simulated user matches.'),
)

export type MobileDeviceAccessMatchedRule = v.InferOutput<
  typeof MobileDeviceAccessMatchedRuleSchema
>

export const MobileDeviceAccessMatchedRuleListSchema = v.pipe(
  v.array(MobileDeviceAccessMatchedRuleSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type MobileDeviceAccessMatchedRuleList = v.InferOutput<
  typeof MobileDeviceAccessMatchedRuleListSchema
>

export const GetMobileDeviceAccessEffectResponseSchema = v.partial(
  v.object({
    Effect: v.intersect([
      MobileDeviceAccessRuleEffectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The effect of the simulated access, <code>ALLOW</code> or <code>DENY</code>, after evaluating mobile device access rules in the WorkMail organization for the simulated user parameters.',
        ),
      ),
    ]),
    MatchedRules: v.intersect([
      MobileDeviceAccessMatchedRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the rules which matched the simulated user input and produced the effect.',
        ),
      ),
    ]),
  }),
)

export type GetMobileDeviceAccessEffectResponse = v.InferOutput<
  typeof GetMobileDeviceAccessEffectResponseSchema
>

export const GetMobileDeviceAccessEffectRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The WorkMail organization to simulate the access effect for.')),
  ]),
  DeviceType: v.optional(
    v.intersect([
      DeviceTypeSchema,
      v.pipe(v.any(), v.description('Device type the simulated user will report.')),
    ]),
  ),
  DeviceModel: v.optional(
    v.intersect([
      DeviceModelSchema,
      v.pipe(v.any(), v.description('Device model the simulated user will report.')),
    ]),
  ),
  DeviceOperatingSystem: v.optional(
    v.intersect([
      DeviceOperatingSystemSchema,
      v.pipe(v.any(), v.description('Device operating system the simulated user will report.')),
    ]),
  ),
  DeviceUserAgent: v.optional(
    v.intersect([
      DeviceUserAgentSchema,
      v.pipe(v.any(), v.description('Device user agent the simulated user will report.')),
    ]),
  ),
})

export type GetMobileDeviceAccessEffectRequest = v.InferOutput<
  typeof GetMobileDeviceAccessEffectRequestSchema
>

export const GetMobileDeviceAccessOverrideResponseSchema = v.partial(
  v.object({
    UserId: v.intersect([
      WorkMailIdentifierSchema,
      v.pipe(v.any(), v.description('The WorkMail user to which the access override applies.')),
    ]),
    DeviceId: v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The device to which the access override applies.')),
    ]),
    Effect: v.intersect([
      MobileDeviceAccessRuleEffectSchema,
      v.pipe(
        v.any(),
        v.description('The effect of the override, <code>ALLOW</code> or <code>DENY</code>.'),
      ),
    ]),
    Description: v.intersect([
      MobileDeviceAccessRuleDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the override.')),
    ]),
    DateCreated: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the override was first created.')),
    ]),
    DateModified: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date the description was last modified.')),
    ]),
  }),
)

export type GetMobileDeviceAccessOverrideResponse = v.InferOutput<
  typeof GetMobileDeviceAccessOverrideResponseSchema
>

export const GetMobileDeviceAccessOverrideRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization to which you want to apply the override.'),
    ),
  ]),
  UserId: v.intersect([
    EntityIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Identifies the WorkMail user for the override. Accepts the following types of user identities: </p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      ),
    ),
  ]),
  DeviceId: v.intersect([
    DeviceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The mobile device to which the override applies. <code>DeviceId</code> is case insensitive.',
      ),
    ),
  ]),
})

export type GetMobileDeviceAccessOverrideRequest = v.InferOutput<
  typeof GetMobileDeviceAccessOverrideRequestSchema
>

export const AccessControlRuleDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(0),
  v.maxCodePoints(255),
)

export type AccessControlRuleDescription = v.InferOutput<typeof AccessControlRuleDescriptionSchema>

export const IpRangeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\/([0-9]|[12][0-9]|3[0-2])$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(18),
)

export type IpRange = v.InferOutput<typeof IpRangeSchema>

export const IpRangeListSchema = v.pipe(v.array(IpRangeSchema), v.minLength(0), v.maxLength(1024))

export type IpRangeList = v.InferOutput<typeof IpRangeListSchema>

export const ActionsListSchema = v.pipe(
  v.array(AccessControlRuleActionSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ActionsList = v.InferOutput<typeof ActionsListSchema>

export const UserIdListSchema = v.pipe(
  v.array(WorkMailIdentifierSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type UserIdList = v.InferOutput<typeof UserIdListSchema>

export const ImpersonationRoleIdListSchema = v.pipe(
  v.array(ImpersonationRoleIdSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ImpersonationRoleIdList = v.InferOutput<typeof ImpersonationRoleIdListSchema>

export const AccessControlRuleSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        AccessControlRuleNameSchema,
        v.pipe(v.any(), v.description('The rule name.')),
      ]),
      Effect: v.intersect([
        AccessControlRuleEffectSchema,
        v.pipe(v.any(), v.description('The rule effect.')),
      ]),
      Description: v.intersect([
        AccessControlRuleDescriptionSchema,
        v.pipe(v.any(), v.description('The rule description.')),
      ]),
      IpRanges: v.intersect([
        IpRangeListSchema,
        v.pipe(v.any(), v.description('IPv4 CIDR ranges to include in the rule.')),
      ]),
      NotIpRanges: v.intersect([
        IpRangeListSchema,
        v.pipe(v.any(), v.description('IPv4 CIDR ranges to exclude from the rule.')),
      ]),
      Actions: v.intersect([
        ActionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          ),
        ),
      ]),
      NotActions: v.intersect([
        ActionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          ),
        ),
      ]),
      UserIds: v.intersect([
        UserIdListSchema,
        v.pipe(v.any(), v.description('User IDs to include in the rule.')),
      ]),
      NotUserIds: v.intersect([
        UserIdListSchema,
        v.pipe(v.any(), v.description('User IDs to exclude from the rule.')),
      ]),
      DateCreated: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the rule was created.')),
      ]),
      DateModified: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the rule was modified.')),
      ]),
      ImpersonationRoleIds: v.intersect([
        ImpersonationRoleIdListSchema,
        v.pipe(v.any(), v.description('Impersonation role IDs to include in the rule.')),
      ]),
      NotImpersonationRoleIds: v.intersect([
        ImpersonationRoleIdListSchema,
        v.pipe(v.any(), v.description('Impersonation role IDs to exclude from the rule.')),
      ]),
    }),
  ),
  v.description('A rule that controls access to an WorkMail organization.'),
)

export type AccessControlRule = v.InferOutput<typeof AccessControlRuleSchema>

export const AccessControlRulesListSchema = v.pipe(
  v.array(AccessControlRuleSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type AccessControlRulesList = v.InferOutput<typeof AccessControlRulesListSchema>

export const ListAccessControlRulesResponseSchema = v.partial(
  v.object({
    Rules: v.intersect([
      AccessControlRulesListSchema,
      v.pipe(v.any(), v.description('The access control rules.')),
    ]),
  }),
)

export type ListAccessControlRulesResponse = v.InferOutput<
  typeof ListAccessControlRulesResponseSchema
>

export const ListAccessControlRulesRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The identifier for the organization.')),
  ]),
})

export type ListAccessControlRulesRequest = v.InferOutput<
  typeof ListAccessControlRulesRequestSchema
>

export const AliasesSchema = v.array(EmailAddressSchema)

export type Aliases = v.InferOutput<typeof AliasesSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]*|[a-zA-Z0-9\/+=]{1,1024}/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAliasesResponseSchema = v.partial(
  v.object({
    Aliases: v.intersect([
      AliasesSchema,
      v.pipe(v.any(), v.description("The entity's paginated aliases.")),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListAliasesResponse = v.InferOutput<typeof ListAliasesResponseSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAliasesRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the entity exists.'),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier for the entity for which to list the aliases.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListAliasesRequest = v.InferOutput<typeof ListAliasesRequestSchema>

export const AvailabilityProviderTypeSchema = v.picklist(['EWS', 'LAMBDA'])

export type AvailabilityProviderType = v.InferOutput<typeof AvailabilityProviderTypeSchema>

export const RedactedEwsAvailabilityProviderSchema = v.pipe(
  v.partial(
    v.object({
      EwsEndpoint: v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description('The endpoint of the remote EWS server.')),
      ]),
      EwsUsername: v.intersect([
        ExternalUserNameSchema,
        v.pipe(v.any(), v.description('The username used to authenticate the remote EWS server.')),
      ]),
    }),
  ),
  v.description(
    'Describes an EWS based availability provider when returned from the service. It does not contain the password of the endpoint.',
  ),
)

export type RedactedEwsAvailabilityProvider = v.InferOutput<
  typeof RedactedEwsAvailabilityProviderSchema
>

export const AvailabilityConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('Displays the domain to which the provider applies.')),
      ]),
      ProviderType: v.intersect([
        AvailabilityProviderTypeSchema,
        v.pipe(v.any(), v.description('Displays the provider type that applies to this domain.')),
      ]),
      EwsProvider: v.intersect([
        RedactedEwsAvailabilityProviderSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>ProviderType</code> is <code>EWS</code>, then this field contains <code>RedactedEwsAvailabilityProvider</code>. Otherwise, it is not required.',
          ),
        ),
      ]),
      LambdaProvider: v.intersect([
        LambdaAvailabilityProviderSchema,
        v.pipe(
          v.any(),
          v.description(
            'If ProviderType is <code>LAMBDA</code> then this field contains <code>LambdaAvailabilityProvider</code>. Otherwise, it is not required.',
          ),
        ),
      ]),
      DateCreated: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time at which the availability configuration was created.'),
        ),
      ]),
      DateModified: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time at which the availability configuration was last modified.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
  ),
)

export type AvailabilityConfiguration = v.InferOutput<typeof AvailabilityConfigurationSchema>

export const AvailabilityConfigurationListSchema = v.array(AvailabilityConfigurationSchema)

export type AvailabilityConfigurationList = v.InferOutput<
  typeof AvailabilityConfigurationListSchema
>

export const ListAvailabilityConfigurationsResponseSchema = v.partial(
  v.object({
    AvailabilityConfigurations: v.intersect([
      AvailabilityConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The list of <code>AvailabilityConfiguration</code>'s that exist for the specified WorkMail organization.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no further results to return.',
        ),
      ),
    ]),
  }),
)

export type ListAvailabilityConfigurationsResponse = v.InferOutput<
  typeof ListAvailabilityConfigurationsResponseSchema
>

export const ListAvailabilityConfigurationsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not require a token.',
        ),
      ),
    ]),
  ),
})

export type ListAvailabilityConfigurationsRequest = v.InferOutput<
  typeof ListAvailabilityConfigurationsRequestSchema
>

export const MemberTypeSchema = v.picklist(['GROUP', 'USER'])

export type MemberType = v.InferOutput<typeof MemberTypeSchema>

export const MemberSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the member.')),
      ]),
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the member.'))]),
      Type: v.intersect([
        MemberTypeSchema,
        v.pipe(v.any(), v.description('A member can be a user or group.')),
      ]),
      State: v.intersect([
        EntityStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the member, which can be ENABLED, DISABLED, or DELETED.'),
        ),
      ]),
      EnabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the member was enabled for WorkMail use.'),
        ),
      ]),
      DisabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the member was disabled from WorkMail use.'),
        ),
      ]),
    }),
  ),
  v.description('The representation of a user or group.'),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MembersSchema = v.array(MemberSchema)

export type Members = v.InferOutput<typeof MembersSchema>

export const ListGroupMembersResponseSchema = v.partial(
  v.object({
    Members: v.intersect([
      MembersSchema,
      v.pipe(v.any(), v.description('The members associated to the group.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
  }),
)

export type ListGroupMembersResponse = v.InferOutput<typeof ListGroupMembersResponseSchema>

export const ListGroupMembersRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the group exists.'),
    ),
  ]),
  GroupId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier for the group to which the members (users or groups) are associated.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListGroupMembersRequest = v.InferOutput<typeof ListGroupMembersRequestSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(v.any(), v.description('The identifier of the group.')),
      ]),
      Email: v.intersect([
        EmailAddressSchema,
        v.pipe(v.any(), v.description('The email of the group.')),
      ]),
      Name: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
      State: v.intersect([
        EntityStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the group, which can be ENABLED, DISABLED, or DELETED.'),
        ),
      ]),
      EnabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the group was enabled for WorkMail use.'),
        ),
      ]),
      DisabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the group was disabled from WorkMail use.'),
        ),
      ]),
    }),
  ),
  v.description('The representation of an WorkMail group.'),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.array(GroupSchema)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const ListGroupsResponseSchema = v.partial(
  v.object({
    Groups: v.intersect([
      GroupsSchema,
      v.pipe(v.any(), v.description('The overview of groups for an organization.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListGroupsResponse = v.InferOutput<typeof ListGroupsResponseSchema>

export const ListGroupsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the groups exist.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListGroupsRequest = v.InferOutput<typeof ListGroupsRequestSchema>

export const ImpersonationRoleSchema = v.pipe(
  v.partial(
    v.object({
      ImpersonationRoleId: v.intersect([
        ImpersonationRoleIdSchema,
        v.pipe(v.any(), v.description('The identifier of the impersonation role.')),
      ]),
      Name: v.intersect([
        ImpersonationRoleNameSchema,
        v.pipe(v.any(), v.description('The impersonation role name.')),
      ]),
      Type: v.intersect([
        ImpersonationRoleTypeSchema,
        v.pipe(v.any(), v.description('The impersonation role type.')),
      ]),
      DateCreated: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the impersonation role was created.')),
      ]),
      DateModified: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the impersonation role was last modified.')),
      ]),
    }),
  ),
  v.description('An impersonation role for the given WorkMail organization.'),
)

export type ImpersonationRole = v.InferOutput<typeof ImpersonationRoleSchema>

export const ImpersonationRoleListSchema = v.pipe(
  v.array(ImpersonationRoleSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type ImpersonationRoleList = v.InferOutput<typeof ImpersonationRoleListSchema>

export const ListImpersonationRolesResponseSchema = v.partial(
  v.object({
    Roles: v.intersect([
      ImpersonationRoleListSchema,
      v.pipe(
        v.any(),
        v.description('The list of impersonation roles under the given WorkMail organization.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to retrieve the next page of results. The value is <code>null</code> when there are no results to return.',
        ),
      ),
    ]),
  }),
)

export type ListImpersonationRolesResponse = v.InferOutput<
  typeof ListImpersonationRolesResponseSchema
>

export const ListImpersonationRolesRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization to which the listed impersonation roles belong.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          "The token used to retrieve the next page of results. The first call doesn't require a token.",
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results returned in a single call.')),
    ]),
  ),
})

export type ListImpersonationRolesRequest = v.InferOutput<
  typeof ListImpersonationRolesRequestSchema
>

export const MailDomainSummarySchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The domain name.')),
      ]),
      DefaultDomain: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether the domain is default or not.')),
      ]),
    }),
  ),
  v.description('The data for a given domain.'),
)

export type MailDomainSummary = v.InferOutput<typeof MailDomainSummarySchema>

export const MailDomainsSchema = v.array(MailDomainSummarySchema)

export type MailDomains = v.InferOutput<typeof MailDomainsSchema>

export const ListMailDomainsResponseSchema = v.partial(
  v.object({
    MailDomains: v.intersect([
      MailDomainsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The list of mail domain summaries, specifying domains that exist in the specified WorkMail organization, along with the information about whether the domain is or isn't the default.",
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The value becomes <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListMailDomainsResponse = v.InferOutput<typeof ListMailDomainsResponseSchema>

export const ListMailDomainsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The WorkMail organization for which to list domains.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not require a token.',
        ),
      ),
    ]),
  ),
})

export type ListMailDomainsRequest = v.InferOutput<typeof ListMailDomainsRequestSchema>

export const MailboxExportJobSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        MailboxExportJobIdSchema,
        v.pipe(v.any(), v.description('The identifier of the mailbox export job.')),
      ]),
      EntityId: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the user or resource associated with the mailbox.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The mailbox export job description.')),
      ]),
      S3BucketName: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('The name of the S3 bucket.')),
      ]),
      S3Path: v.intersect([
        S3ObjectKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the S3 bucket and file that the mailbox export job exports to.',
          ),
        ),
      ]),
      EstimatedProgress: v.intersect([
        PercentageSchema,
        v.pipe(
          v.any(),
          v.description('The estimated progress of the mailbox export job, in percentage points.'),
        ),
      ]),
      State: v.intersect([
        MailboxExportJobStateSchema,
        v.pipe(v.any(), v.description('The state of the mailbox export job.')),
      ]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The mailbox export job start timestamp.')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The mailbox export job end timestamp.')),
      ]),
    }),
  ),
  v.description(
    'The details of a mailbox export job, including the user or resource ID associated with the mailbox and the S3 bucket that the mailbox contents are exported to.',
  ),
)

export type MailboxExportJob = v.InferOutput<typeof MailboxExportJobSchema>

export const JobsSchema = v.array(MailboxExportJobSchema)

export type Jobs = v.InferOutput<typeof JobsSchema>

export const ListMailboxExportJobsResponseSchema = v.partial(
  v.object({
    Jobs: v.intersect([
      JobsSchema,
      v.pipe(v.any(), v.description('The mailbox export job details.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  }),
)

export type ListMailboxExportJobsResponse = v.InferOutput<
  typeof ListMailboxExportJobsResponseSchema
>

export const ListMailboxExportJobsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization ID.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to use to retrieve the next page of results.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListMailboxExportJobsRequest = v.InferOutput<typeof ListMailboxExportJobsRequestSchema>

export const PermissionTypeSchema = v.picklist(['FULL_ACCESS', 'SEND_AS', 'SEND_ON_BEHALF'])

export type PermissionType = v.InferOutput<typeof PermissionTypeSchema>

export const PermissionValuesSchema = v.array(PermissionTypeSchema)

export type PermissionValues = v.InferOutput<typeof PermissionValuesSchema>

export const PermissionSchema = v.pipe(
  v.object({
    GranteeId: v.intersect([
      WorkMailIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the user, group, or resource to which the permissions are granted.',
        ),
      ),
    ]),
    GranteeType: v.intersect([
      MemberTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of user, group, or resource referred to in GranteeId.'),
      ),
    ]),
    PermissionValues: v.intersect([
      PermissionValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
        ),
      ),
    ]),
  }),
  v.description(
    'Permission granted to a user, group, or resource to access a certain aspect of another user, group, or resource mailbox.',
  ),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionsSchema = v.array(PermissionSchema)

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const ListMailboxPermissionsResponseSchema = v.partial(
  v.object({
    Permissions: v.intersect([
      PermissionsSchema,
      v.pipe(
        v.any(),
        v.description('One page of the user, group, or resource mailbox permissions.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListMailboxPermissionsResponse = v.InferOutput<
  typeof ListMailboxPermissionsResponseSchema
>

export const ListMailboxPermissionsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the organization under which the user, group, or resource exists.',
      ),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the user, group, or resource for which to list mailbox permissions.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListMailboxPermissionsRequest = v.InferOutput<
  typeof ListMailboxPermissionsRequestSchema
>

export const MobileDeviceAccessOverrideSchema = v.pipe(
  v.partial(
    v.object({
      UserId: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(v.any(), v.description('The WorkMail user to which the access override applies.')),
      ]),
      DeviceId: v.intersect([
        DeviceIdSchema,
        v.pipe(v.any(), v.description('The device to which the override applies.')),
      ]),
      Effect: v.intersect([
        MobileDeviceAccessRuleEffectSchema,
        v.pipe(
          v.any(),
          v.description('The effect of the override, <code>ALLOW</code> or <code>DENY</code>.'),
        ),
      ]),
      Description: v.intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the override.')),
      ]),
      DateCreated: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date the override was first created.')),
      ]),
      DateModified: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date the override was last modified.')),
      ]),
    }),
  ),
  v.description('The override object.'),
)

export type MobileDeviceAccessOverride = v.InferOutput<typeof MobileDeviceAccessOverrideSchema>

export const MobileDeviceAccessOverridesListSchema = v.array(MobileDeviceAccessOverrideSchema)

export type MobileDeviceAccessOverridesList = v.InferOutput<
  typeof MobileDeviceAccessOverridesListSchema
>

export const ListMobileDeviceAccessOverridesResponseSchema = v.partial(
  v.object({
    Overrides: v.intersect([
      MobileDeviceAccessOverridesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of mobile device access overrides that exist for the specified WorkMail organization and user.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The value is “null” when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListMobileDeviceAccessOverridesResponse = v.InferOutput<
  typeof ListMobileDeviceAccessOverridesResponseSchema
>

export const ListMobileDeviceAccessOverridesRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The WorkMail organization under which to list mobile device access overrides.',
      ),
    ),
  ]),
  UserId: v.optional(
    v.intersect([
      EntityIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  DeviceId: v.optional(
    v.intersect([
      DeviceIdSchema,
      v.pipe(v.any(), v.description('The mobile device to which the access override applies.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not require a token.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListMobileDeviceAccessOverridesRequest = v.InferOutput<
  typeof ListMobileDeviceAccessOverridesRequestSchema
>

export const MobileDeviceAccessRuleSchema = v.pipe(
  v.partial(
    v.object({
      MobileDeviceAccessRuleId: v.intersect([
        MobileDeviceAccessRuleIdSchema,
        v.pipe(v.any(), v.description('The ID assigned to a mobile access rule.')),
      ]),
      Name: v.intersect([
        MobileDeviceAccessRuleNameSchema,
        v.pipe(v.any(), v.description('The name of a mobile access rule.')),
      ]),
      Description: v.intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        v.pipe(v.any(), v.description('The description of a mobile access rule.')),
      ]),
      Effect: v.intersect([
        MobileDeviceAccessRuleEffectSchema,
        v.pipe(
          v.any(),
          v.description(
            'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
          ),
        ),
      ]),
      DeviceTypes: v.intersect([
        DeviceTypeListSchema,
        v.pipe(v.any(), v.description('Device types that a rule will match.')),
      ]),
      NotDeviceTypes: v.intersect([
        DeviceTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Device types that a rule <b>will not</b> match. All other device types will match.',
          ),
        ),
      ]),
      DeviceModels: v.intersect([
        DeviceModelListSchema,
        v.pipe(v.any(), v.description('Device models that a rule will match.')),
      ]),
      NotDeviceModels: v.intersect([
        DeviceModelListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Device models that a rule <b>will not</b> match. All other device models will match.',
          ),
        ),
      ]),
      DeviceOperatingSystems: v.intersect([
        DeviceOperatingSystemListSchema,
        v.pipe(v.any(), v.description('Device operating systems that a rule will match.')),
      ]),
      NotDeviceOperatingSystems: v.intersect([
        DeviceOperatingSystemListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Device operating systems that a rule <b>will not</b> match. All other device types will match.',
          ),
        ),
      ]),
      DeviceUserAgents: v.intersect([
        DeviceUserAgentListSchema,
        v.pipe(v.any(), v.description('Device user agents that a rule will match.')),
      ]),
      NotDeviceUserAgents: v.intersect([
        DeviceUserAgentListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Device user agents that a rule <b>will not</b> match. All other device user agents will match.',
          ),
        ),
      ]),
      DateCreated: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time at which an access rule was created.')),
      ]),
      DateModified: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time at which an access rule was modified.')),
      ]),
    }),
  ),
  v.description('A rule that controls access to mobile devices for an WorkMail group.'),
)

export type MobileDeviceAccessRule = v.InferOutput<typeof MobileDeviceAccessRuleSchema>

export const MobileDeviceAccessRulesListSchema = v.pipe(
  v.array(MobileDeviceAccessRuleSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type MobileDeviceAccessRulesList = v.InferOutput<typeof MobileDeviceAccessRulesListSchema>

export const ListMobileDeviceAccessRulesResponseSchema = v.partial(
  v.object({
    Rules: v.intersect([
      MobileDeviceAccessRulesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of mobile device access rules that exist under the specified WorkMail organization.',
        ),
      ),
    ]),
  }),
)

export type ListMobileDeviceAccessRulesResponse = v.InferOutput<
  typeof ListMobileDeviceAccessRulesResponseSchema
>

export const ListMobileDeviceAccessRulesRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The WorkMail organization for which to list the rules.')),
  ]),
})

export type ListMobileDeviceAccessRulesRequest = v.InferOutput<
  typeof ListMobileDeviceAccessRulesRequestSchema
>

export const OrganizationSummarySchema = v.pipe(
  v.partial(
    v.object({
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(v.any(), v.description('The identifier associated with the organization.')),
      ]),
      Alias: v.intersect([
        OrganizationNameSchema,
        v.pipe(v.any(), v.description('The alias associated with the organization.')),
      ]),
      DefaultMailDomain: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description('The default email domain associated with the organization.'),
        ),
      ]),
      ErrorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error message associated with the organization. It is only present if unexpected behavior has occurred with regards to the organization. It provides insight or solutions regarding unexpected behavior.',
          ),
        ),
      ]),
      State: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The state associated with the organization.')),
      ]),
    }),
  ),
  v.description('The representation of an organization.'),
)

export type OrganizationSummary = v.InferOutput<typeof OrganizationSummarySchema>

export const OrganizationSummariesSchema = v.array(OrganizationSummarySchema)

export type OrganizationSummaries = v.InferOutput<typeof OrganizationSummariesSchema>

export const ListOrganizationsResponseSchema = v.partial(
  v.object({
    OrganizationSummaries: v.intersect([
      OrganizationSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The overview of owned organizations presented as a list of organization summaries.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListOrganizationsResponse = v.InferOutput<typeof ListOrganizationsResponseSchema>

export const ListOrganizationsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListOrganizationsRequest = v.InferOutput<typeof ListOrganizationsRequestSchema>

export const DelegateSchema = v.pipe(
  v.object({
    Id: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The identifier for the user or group associated as the resource's delegate.",
        ),
      ),
    ]),
    Type: v.intersect([
      MemberTypeSchema,
      v.pipe(v.any(), v.description('The type of the delegate: user or group.')),
    ]),
  }),
  v.description(
    'The name of the attribute, which is one of the values defined in the UserAttribute enumeration.',
  ),
)

export type Delegate = v.InferOutput<typeof DelegateSchema>

export const ResourceDelegatesSchema = v.array(DelegateSchema)

export type ResourceDelegates = v.InferOutput<typeof ResourceDelegatesSchema>

export const ListResourceDelegatesResponseSchema = v.partial(
  v.object({
    Delegates: v.intersect([
      ResourceDelegatesSchema,
      v.pipe(v.any(), v.description("One page of the resource's delegates.")),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to paginate through the delegates associated with a resource. While results are still available, it has an associated value. When the last page is reached, the token is empty.',
        ),
      ),
    ]),
  }),
)

export type ListResourceDelegatesResponse = v.InferOutput<
  typeof ListResourceDelegatesResponseSchema
>

export const ListResourceDelegatesRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier for the organization that contains the resource for which delegates are listed.',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier for the resource whose delegates are listed.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token used to paginate through the delegates associated with a resource.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The number of maximum results in a page.')),
    ]),
  ),
})

export type ListResourceDelegatesRequest = v.InferOutput<typeof ListResourceDelegatesRequestSchema>

export const ResourceSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(v.any(), v.description('The identifier of the resource.')),
      ]),
      Email: v.intersect([
        EmailAddressSchema,
        v.pipe(v.any(), v.description('The email of the resource.')),
      ]),
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the resource.')),
      ]),
      Type: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the resource: equipment or room.')),
      ]),
      State: v.intersect([
        EntityStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the resource, which can be ENABLED, DISABLED, or DELETED.'),
        ),
      ]),
      EnabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the resource was enabled for WorkMail use.'),
        ),
      ]),
      DisabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the resource was disabled from WorkMail use.'),
        ),
      ]),
    }),
  ),
  v.description('The representation of a resource.'),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourcesSchema = v.array(ResourceSchema)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const ListResourcesResponseSchema = v.partial(
  v.object({
    Resources: v.intersect([
      ResourcesSchema,
      v.pipe(v.any(), v.description("One page of the organization's resource representation.")),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          " The token used to paginate through all the organization's resources. While results are still available, it has an associated value. When the last page is reached, the token is empty.",
        ),
      ),
    ]),
  }),
)

export type ListResourcesResponse = v.InferOutput<typeof ListResourcesResponseSchema>

export const ListResourcesRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the resources exist.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListResourcesRequest = v.InferOutput<typeof ListResourcesRequestSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('The key of the tag.'))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The value of the tag.'))]),
  }),
  v.description('Describes a tag applied to a resource.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('A list of tag key-value pairs.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The resource ARN.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(v.any(), v.description('The identifier of the user.')),
      ]),
      Email: v.intersect([
        EmailAddressSchema,
        v.pipe(v.any(), v.description('The email of the user.')),
      ]),
      Name: v.intersect([UserNameSchema, v.pipe(v.any(), v.description('The name of the user.'))]),
      DisplayName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The display name of the user.')),
      ]),
      State: v.intersect([
        EntityStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the user, which can be ENABLED, DISABLED, or DELETED.'),
        ),
      ]),
      UserRole: v.intersect([
        UserRoleSchema,
        v.pipe(v.any(), v.description('The role of the user.')),
      ]),
      EnabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the user was enabled for WorkMail use.'),
        ),
      ]),
      DisabledDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date indicating when the user was disabled from WorkMail use.'),
        ),
      ]),
    }),
  ),
  v.description('The representation of an WorkMail user.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UsersSchema = v.array(UserSchema)

export type Users = v.InferOutput<typeof UsersSchema>

export const ListUsersResponseSchema = v.partial(
  v.object({
    Users: v.intersect([
      UsersSchema,
      v.pipe(v.any(), v.description('The overview of users for an organization.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the organization under which the users exist.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const PutAccessControlRuleResponseSchema = v.partial(v.object({}))

export type PutAccessControlRuleResponse = v.InferOutput<typeof PutAccessControlRuleResponseSchema>

export const PutAccessControlRuleRequestSchema = v.object({
  Name: v.intersect([
    AccessControlRuleNameSchema,
    v.pipe(v.any(), v.description('The rule name.')),
  ]),
  Effect: v.intersect([
    AccessControlRuleEffectSchema,
    v.pipe(v.any(), v.description('The rule effect.')),
  ]),
  Description: v.intersect([
    AccessControlRuleDescriptionSchema,
    v.pipe(v.any(), v.description('The rule description.')),
  ]),
  IpRanges: v.optional(
    v.intersect([
      IpRangeListSchema,
      v.pipe(v.any(), v.description('IPv4 CIDR ranges to include in the rule.')),
    ]),
  ),
  NotIpRanges: v.optional(
    v.intersect([
      IpRangeListSchema,
      v.pipe(v.any(), v.description('IPv4 CIDR ranges to exclude from the rule.')),
    ]),
  ),
  Actions: v.optional(
    v.intersect([
      ActionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        ),
      ),
    ]),
  ),
  NotActions: v.optional(
    v.intersect([
      ActionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        ),
      ),
    ]),
  ),
  UserIds: v.optional(
    v.intersect([
      UserIdListSchema,
      v.pipe(v.any(), v.description('User IDs to include in the rule.')),
    ]),
  ),
  NotUserIds: v.optional(
    v.intersect([
      UserIdListSchema,
      v.pipe(v.any(), v.description('User IDs to exclude from the rule.')),
    ]),
  ),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The identifier of the organization.')),
  ]),
  ImpersonationRoleIds: v.optional(
    v.intersect([
      ImpersonationRoleIdListSchema,
      v.pipe(v.any(), v.description('Impersonation role IDs to include in the rule.')),
    ]),
  ),
  NotImpersonationRoleIds: v.optional(
    v.intersect([
      ImpersonationRoleIdListSchema,
      v.pipe(v.any(), v.description('Impersonation role IDs to exclude from the rule.')),
    ]),
  ),
})

export type PutAccessControlRuleRequest = v.InferOutput<typeof PutAccessControlRuleRequestSchema>

export const PutEmailMonitoringConfigurationResponseSchema = v.partial(v.object({}))

export type PutEmailMonitoringConfigurationResponse = v.InferOutput<
  typeof PutEmailMonitoringConfigurationResponseSchema
>

export const PutEmailMonitoringConfigurationRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the organization for which the email monitoring configuration is set.',
      ),
    ),
  ]),
  RoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
      ),
    ),
  ]),
  LogGroupArn: v.intersect([
    LogGroupArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
      ),
    ),
  ]),
})

export type PutEmailMonitoringConfigurationRequest = v.InferOutput<
  typeof PutEmailMonitoringConfigurationRequestSchema
>

export const PutInboundDmarcSettingsResponseSchema = v.partial(v.object({}))

export type PutInboundDmarcSettingsResponse = v.InferOutput<
  typeof PutInboundDmarcSettingsResponseSchema
>

export const BooleanObjectSchema = v.boolean()

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const PutInboundDmarcSettingsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of the organization that you are applying the DMARC policy to.'),
    ),
  ]),
  Enforced: v.intersect([
    BooleanObjectSchema,
    v.pipe(v.any(), v.description("Enforces or suspends a policy after it's applied.")),
  ]),
})

export type PutInboundDmarcSettingsRequest = v.InferOutput<
  typeof PutInboundDmarcSettingsRequestSchema
>

export const PutMailboxPermissionsResponseSchema = v.partial(v.object({}))

export type PutMailboxPermissionsResponse = v.InferOutput<
  typeof PutMailboxPermissionsResponseSchema
>

export const PutMailboxPermissionsRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the organization under which the user, group, or resource exists.',
      ),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the user, group, or resource for which to update mailbox permissions.',
      ),
    ),
  ]),
  GranteeId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the user, group, or resource to which to grant the permissions.',
      ),
    ),
  ]),
  PermissionValues: v.intersect([
    PermissionValuesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
      ),
    ),
  ]),
})

export type PutMailboxPermissionsRequest = v.InferOutput<typeof PutMailboxPermissionsRequestSchema>

export const PutMobileDeviceAccessOverrideResponseSchema = v.partial(v.object({}))

export type PutMobileDeviceAccessOverrideResponse = v.InferOutput<
  typeof PutMobileDeviceAccessOverrideResponseSchema
>

export const PutMobileDeviceAccessOverrideRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('Identifies the WorkMail organization for which you create the override.'),
    ),
  ]),
  UserId: v.intersect([
    EntityIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The WorkMail user for which you create the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      ),
    ),
  ]),
  DeviceId: v.intersect([
    DeviceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The mobile device for which you create the override. <code>DeviceId</code> is case insensitive.',
      ),
    ),
  ]),
  Effect: v.intersect([
    MobileDeviceAccessRuleEffectSchema,
    v.pipe(
      v.any(),
      v.description('The effect of the override, <code>ALLOW</code> or <code>DENY</code>.'),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      MobileDeviceAccessRuleDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the override.')),
    ]),
  ),
})

export type PutMobileDeviceAccessOverrideRequest = v.InferOutput<
  typeof PutMobileDeviceAccessOverrideRequestSchema
>

export const PutRetentionPolicyResponseSchema = v.partial(v.object({}))

export type PutRetentionPolicyResponse = v.InferOutput<typeof PutRetentionPolicyResponseSchema>

export const PolicyDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\w\d\s\S\-!?=,.;:'_]+/),
  v.maxCodePoints(256),
)

export type PolicyDescription = v.InferOutput<typeof PolicyDescriptionSchema>

export const PutRetentionPolicyRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The organization ID.')),
  ]),
  Id: v.optional(
    v.intersect([ShortStringSchema, v.pipe(v.any(), v.description('The retention policy ID.'))]),
  ),
  Name: v.intersect([
    ShortStringSchema,
    v.pipe(v.any(), v.description('The retention policy name.')),
  ]),
  Description: v.optional(
    v.intersect([
      PolicyDescriptionSchema,
      v.pipe(v.any(), v.description('The retention policy description.')),
    ]),
  ),
  FolderConfigurations: v.intersect([
    FolderConfigurationsSchema,
    v.pipe(v.any(), v.description('The retention policy folder configurations.')),
  ]),
})

export type PutRetentionPolicyRequest = v.InferOutput<typeof PutRetentionPolicyRequestSchema>

export const RegisterMailDomainResponseSchema = v.partial(v.object({}))

export type RegisterMailDomainResponse = v.InferOutput<typeof RegisterMailDomainResponseSchema>

export const RegisterMailDomainRequestSchema = v.object({
  ClientToken: v.optional(
    v.intersect([
      IdempotencyClientTokenSchema,
      v.pipe(v.any(), v.description('Idempotency token used when retrying requests.')),
    ]),
  ),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description("The WorkMail organization under which you're creating the domain."),
    ),
  ]),
  DomainName: v.intersect([
    WorkMailDomainNameSchema,
    v.pipe(v.any(), v.description('The name of the mail domain to create in WorkMail and SES.')),
  ]),
})

export type RegisterMailDomainRequest = v.InferOutput<typeof RegisterMailDomainRequestSchema>

export const RegisterToWorkMailResponseSchema = v.partial(v.object({}))

export type RegisterToWorkMailResponse = v.InferOutput<typeof RegisterToWorkMailResponseSchema>

export const RegisterToWorkMailRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier for the organization under which the user, group, or resource exists.',
      ),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The identifier for the user, group, or resource to be updated.'),
    ),
  ]),
  Email: v.intersect([
    EmailAddressSchema,
    v.pipe(v.any(), v.description('The email for the user, group, or resource to be updated.')),
  ]),
})

export type RegisterToWorkMailRequest = v.InferOutput<typeof RegisterToWorkMailRequestSchema>

export const EntityAlreadyRegisteredExceptionSchema = v.any()

export type EntityAlreadyRegisteredException = v.InferOutput<
  typeof EntityAlreadyRegisteredExceptionSchema
>

export const ResetPasswordResponseSchema = v.partial(v.object({}))

export type ResetPasswordResponse = v.InferOutput<typeof ResetPasswordResponseSchema>

export const ResetPasswordRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the organization that contains the user for which the password is reset.',
      ),
    ),
  ]),
  UserId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The identifier of the user for whom the password is reset.')),
  ]),
  Password: v.intersect([
    PasswordSchema,
    v.pipe(v.any(), v.description('The new password for the user.')),
  ]),
})

export type ResetPasswordRequest = v.InferOutput<typeof ResetPasswordRequestSchema>

export const StartMailboxExportJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([MailboxExportJobIdSchema, v.pipe(v.any(), v.description('The job ID.'))]),
  }),
)

export type StartMailboxExportJobResponse = v.InferOutput<
  typeof StartMailboxExportJobResponseSchema
>

export const StartMailboxExportJobRequestSchema = v.object({
  ClientToken: v.intersect([
    IdempotencyClientTokenSchema,
    v.pipe(v.any(), v.description('The idempotency token for the client request.')),
  ]),
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The identifier associated with the organization.')),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the user or resource associated with the mailbox.'),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The mailbox export job description.')),
    ]),
  ),
  RoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the S3 bucket.',
      ),
    ),
  ]),
  KmsKeyArn: v.intersect([
    KmsKeyArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
      ),
    ),
  ]),
  S3BucketName: v.intersect([
    S3BucketNameSchema,
    v.pipe(v.any(), v.description('The name of the S3 bucket.')),
  ]),
  S3Prefix: v.intersect([
    S3ObjectKeySchema,
    v.pipe(v.any(), v.description('The S3 bucket prefix.')),
  ]),
})

export type StartMailboxExportJobRequest = v.InferOutput<typeof StartMailboxExportJobRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The resource ARN.')),
  ]),
  Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('The tag key-value pairs.'))]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const TestAvailabilityConfigurationResponseSchema = v.partial(
  v.object({
    TestPassed: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Boolean indicating whether the test passed or failed.')),
    ]),
    FailureReason: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'String containing the reason for a failed test if <code>TestPassed</code> is false.',
        ),
      ),
    ]),
  }),
)

export type TestAvailabilityConfigurationResponse = v.InferOutput<
  typeof TestAvailabilityConfigurationResponseSchema
>

export const TestAvailabilityConfigurationRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization where the availability provider will be tested.'),
    ),
  ]),
  DomainName: v.optional(
    v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The domain to which the provider applies. If this field is provided, a stored availability provider associated to this domain name will be tested.',
        ),
      ),
    ]),
  ),
  EwsProvider: v.optional(EwsAvailabilityProviderSchema),
  LambdaProvider: v.optional(LambdaAvailabilityProviderSchema),
})

export type TestAvailabilityConfigurationRequest = v.InferOutput<
  typeof TestAvailabilityConfigurationRequestSchema
>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceARN: v.intersect([
    AmazonResourceNameSchema,
    v.pipe(v.any(), v.description('The resource ARN.')),
  ]),
  TagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAvailabilityConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateAvailabilityConfigurationResponse = v.InferOutput<
  typeof UpdateAvailabilityConfigurationResponseSchema
>

export const UpdateAvailabilityConfigurationRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be updated.',
      ),
    ),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description('The domain to which the provider applies the availability configuration.'),
    ),
  ]),
  EwsProvider: v.optional(
    v.intersect([
      EwsAvailabilityProviderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The EWS availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
        ),
      ),
    ]),
  ),
  LambdaProvider: v.optional(
    v.intersect([
      LambdaAvailabilityProviderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
        ),
      ),
    ]),
  ),
})

export type UpdateAvailabilityConfigurationRequest = v.InferOutput<
  typeof UpdateAvailabilityConfigurationRequestSchema
>

export const UpdateDefaultMailDomainResponseSchema = v.partial(v.object({}))

export type UpdateDefaultMailDomainResponse = v.InferOutput<
  typeof UpdateDefaultMailDomainResponseSchema
>

export const UpdateDefaultMailDomainRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(v.any(), v.description('The WorkMail organization for which to list domains.')),
  ]),
  DomainName: v.intersect([
    WorkMailDomainNameSchema,
    v.pipe(v.any(), v.description('The domain name that will become the default domain.')),
  ]),
})

export type UpdateDefaultMailDomainRequest = v.InferOutput<
  typeof UpdateDefaultMailDomainRequestSchema
>

export const UpdateImpersonationRoleResponseSchema = v.partial(v.object({}))

export type UpdateImpersonationRoleResponse = v.InferOutput<
  typeof UpdateImpersonationRoleResponseSchema
>

export const UpdateImpersonationRoleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization that contains the impersonation role to update.'),
    ),
  ]),
  ImpersonationRoleId: v.intersect([
    ImpersonationRoleIdSchema,
    v.pipe(v.any(), v.description('The ID of the impersonation role to update.')),
  ]),
  Name: v.intersect([
    ImpersonationRoleNameSchema,
    v.pipe(v.any(), v.description('The updated impersonation role name.')),
  ]),
  Type: v.intersect([
    ImpersonationRoleTypeSchema,
    v.pipe(v.any(), v.description('The updated impersonation role type.')),
  ]),
  Description: v.optional(
    v.intersect([
      ImpersonationRoleDescriptionSchema,
      v.pipe(v.any(), v.description('The updated impersonation role description.')),
    ]),
  ),
  Rules: v.intersect([
    ImpersonationRuleListSchema,
    v.pipe(v.any(), v.description('The updated list of rules.')),
  ]),
})

export type UpdateImpersonationRoleRequest = v.InferOutput<
  typeof UpdateImpersonationRoleRequestSchema
>

export const UpdateMailboxQuotaResponseSchema = v.partial(v.object({}))

export type UpdateMailboxQuotaResponse = v.InferOutput<typeof UpdateMailboxQuotaResponseSchema>

export const UpdateMailboxQuotaRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier for the organization that contains the user for whom to update the mailbox quota.',
      ),
    ),
  ]),
  UserId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The identifer for the user for whom to update the mailbox quota.'),
    ),
  ]),
  MailboxQuota: v.intersect([
    MailboxQuotaSchema,
    v.pipe(v.any(), v.description('The updated mailbox quota, in MB, for the specified user.')),
  ]),
})

export type UpdateMailboxQuotaRequest = v.InferOutput<typeof UpdateMailboxQuotaRequestSchema>

export const UpdateMobileDeviceAccessRuleResponseSchema = v.partial(v.object({}))

export type UpdateMobileDeviceAccessRuleResponse = v.InferOutput<
  typeof UpdateMobileDeviceAccessRuleResponseSchema
>

export const UpdateMobileDeviceAccessRuleRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The WorkMail organization under which the rule will be updated.'),
    ),
  ]),
  MobileDeviceAccessRuleId: v.intersect([
    MobileDeviceAccessRuleIdSchema,
    v.pipe(v.any(), v.description('The identifier of the rule to be updated.')),
  ]),
  Name: v.intersect([
    MobileDeviceAccessRuleNameSchema,
    v.pipe(v.any(), v.description('The updated rule name.')),
  ]),
  Description: v.optional(
    v.intersect([
      MobileDeviceAccessRuleDescriptionSchema,
      v.pipe(v.any(), v.description('The updated rule description.')),
    ]),
  ),
  Effect: v.intersect([
    MobileDeviceAccessRuleEffectSchema,
    v.pipe(
      v.any(),
      v.description(
        'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
      ),
    ),
  ]),
  DeviceTypes: v.optional(
    v.intersect([
      DeviceTypeListSchema,
      v.pipe(v.any(), v.description('Device types that the updated rule will match.')),
    ]),
  ),
  NotDeviceTypes: v.optional(
    v.intersect([
      DeviceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Device types that the updated rule <b>will not</b> match. All other device types will match.',
        ),
      ),
    ]),
  ),
  DeviceModels: v.optional(
    v.intersect([
      DeviceModelListSchema,
      v.pipe(v.any(), v.description('Device models that the updated rule will match.')),
    ]),
  ),
  NotDeviceModels: v.optional(
    v.intersect([
      DeviceModelListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Device models that the updated rule <b>will not</b> match. All other device models will match.',
        ),
      ),
    ]),
  ),
  DeviceOperatingSystems: v.optional(
    v.intersect([
      DeviceOperatingSystemListSchema,
      v.pipe(v.any(), v.description('Device operating systems that the updated rule will match.')),
    ]),
  ),
  NotDeviceOperatingSystems: v.optional(
    v.intersect([
      DeviceOperatingSystemListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Device operating systems that the updated rule <b>will not</b> match. All other device operating systems will match.',
        ),
      ),
    ]),
  ),
  DeviceUserAgents: v.optional(
    v.intersect([
      DeviceUserAgentListSchema,
      v.pipe(v.any(), v.description('User agents that the updated rule will match.')),
    ]),
  ),
  NotDeviceUserAgents: v.optional(
    v.intersect([
      DeviceUserAgentListSchema,
      v.pipe(
        v.any(),
        v.description(
          'User agents that the updated rule <b>will not</b> match. All other user agents will match.',
        ),
      ),
    ]),
  ),
})

export type UpdateMobileDeviceAccessRuleRequest = v.InferOutput<
  typeof UpdateMobileDeviceAccessRuleRequestSchema
>

export const UpdatePrimaryEmailAddressResponseSchema = v.partial(v.object({}))

export type UpdatePrimaryEmailAddressResponse = v.InferOutput<
  typeof UpdatePrimaryEmailAddressResponseSchema
>

export const UpdatePrimaryEmailAddressRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description('The organization that contains the user, group, or resource to update.'),
    ),
  ]),
  EntityId: v.intersect([
    WorkMailIdentifierSchema,
    v.pipe(v.any(), v.description('The user, group, or resource to update.')),
  ]),
  Email: v.intersect([
    EmailAddressSchema,
    v.pipe(v.any(), v.description('The value of the email to be updated as primary.')),
  ]),
})

export type UpdatePrimaryEmailAddressRequest = v.InferOutput<
  typeof UpdatePrimaryEmailAddressRequestSchema
>

export const UpdateResourceResponseSchema = v.partial(v.object({}))

export type UpdateResourceResponse = v.InferOutput<typeof UpdateResourceResponseSchema>

export const UpdateResourceRequestSchema = v.object({
  OrganizationId: v.intersect([
    OrganizationIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier associated with the organization for which the resource is updated.',
      ),
    ),
  ]),
  ResourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The identifier of the resource to be updated.')),
  ]),
  Name: v.optional(
    v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the resource to be updated.')),
    ]),
  ),
  BookingOptions: v.optional(
    v.intersect([
      BookingOptionsSchema,
      v.pipe(v.any(), v.description("The resource's booking options to be updated.")),
    ]),
  ),
})

export type UpdateResourceRequest = v.InferOutput<typeof UpdateResourceRequestSchema>

export const InvalidConfigurationExceptionSchema = v.any()

export type InvalidConfigurationException = v.InferOutput<
  typeof InvalidConfigurationExceptionSchema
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

export const postXAmzTargetWorkMailServiceAssociateDelegateToResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.AssociateDelegateToResource'),
  }),
  json: AssociateDelegateToResourceRequestSchema,
  response: AssociateDelegateToResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceAssociateMemberToGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.AssociateMemberToGroup'),
  }),
  json: AssociateMemberToGroupRequestSchema,
  response: AssociateMemberToGroupResponseSchema,
})

export const postXAmzTargetWorkMailServiceAssumeImpersonationRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.AssumeImpersonationRole'),
  }),
  json: AssumeImpersonationRoleRequestSchema,
  response: AssumeImpersonationRoleResponseSchema,
})

export const postXAmzTargetWorkMailServiceCancelMailboxExportJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CancelMailboxExportJob'),
  }),
  json: CancelMailboxExportJobRequestSchema,
  response: CancelMailboxExportJobResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateAlias'),
  }),
  json: CreateAliasRequestSchema,
  response: CreateAliasResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateAvailabilityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateAvailabilityConfiguration'),
  }),
  json: CreateAvailabilityConfigurationRequestSchema,
  response: CreateAvailabilityConfigurationResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateGroup'),
  }),
  json: CreateGroupRequestSchema,
  response: CreateGroupResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateImpersonationRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateImpersonationRole'),
  }),
  json: CreateImpersonationRoleRequestSchema,
  response: CreateImpersonationRoleResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateMobileDeviceAccessRule'),
  }),
  json: CreateMobileDeviceAccessRuleRequestSchema,
  response: CreateMobileDeviceAccessRuleResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateOrganizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateOrganization'),
  }),
  json: CreateOrganizationRequestSchema,
  response: CreateOrganizationResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateResource'),
  }),
  json: CreateResourceRequestSchema,
  response: CreateResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceCreateUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.CreateUser'),
  }),
  json: CreateUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteAccessControlRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteAccessControlRule'),
  }),
  json: DeleteAccessControlRuleRequestSchema,
  response: DeleteAccessControlRuleResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteAliasHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteAlias'),
  }),
  json: DeleteAliasRequestSchema,
  response: DeleteAliasResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteAvailabilityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteAvailabilityConfiguration'),
  }),
  json: DeleteAvailabilityConfigurationRequestSchema,
  response: DeleteAvailabilityConfigurationResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkMailService.DeleteEmailMonitoringConfiguration'),
    }),
    json: DeleteEmailMonitoringConfigurationRequestSchema,
    response: DeleteEmailMonitoringConfigurationResponseSchema,
  },
)

export const postXAmzTargetWorkMailServiceDeleteGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteGroup'),
  }),
  json: DeleteGroupRequestSchema,
  response: DeleteGroupResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteImpersonationRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteImpersonationRole'),
  }),
  json: DeleteImpersonationRoleRequestSchema,
  response: DeleteImpersonationRoleResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteMailboxPermissionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteMailboxPermissions'),
  }),
  json: DeleteMailboxPermissionsRequestSchema,
  response: DeleteMailboxPermissionsResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteMobileDeviceAccessOverride'),
  }),
  json: DeleteMobileDeviceAccessOverrideRequestSchema,
  response: DeleteMobileDeviceAccessOverrideResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteMobileDeviceAccessRule'),
  }),
  json: DeleteMobileDeviceAccessRuleRequestSchema,
  response: DeleteMobileDeviceAccessRuleResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteOrganizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteOrganization'),
  }),
  json: DeleteOrganizationRequestSchema,
  response: DeleteOrganizationResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteResource'),
  }),
  json: DeleteResourceRequestSchema,
  response: DeleteResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteRetentionPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteRetentionPolicy'),
  }),
  json: DeleteRetentionPolicyRequestSchema,
  response: DeleteRetentionPolicyResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeleteUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
  response: DeleteUserResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeregisterFromWorkMailHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeregisterFromWorkMail'),
  }),
  json: DeregisterFromWorkMailRequestSchema,
  response: DeregisterFromWorkMailResponseSchema,
})

export const postXAmzTargetWorkMailServiceDeregisterMailDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DeregisterMailDomain'),
  }),
  json: DeregisterMailDomainRequestSchema,
  response: DeregisterMailDomainResponseSchema,
})

export const postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('WorkMailService.DescribeEmailMonitoringConfiguration'),
    }),
    json: DescribeEmailMonitoringConfigurationRequestSchema,
    response: DescribeEmailMonitoringConfigurationResponseSchema,
  })

export const postXAmzTargetWorkMailServiceDescribeGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DescribeGroup'),
  }),
  json: DescribeGroupRequestSchema,
  response: DescribeGroupResponseSchema,
})

export const postXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DescribeInboundDmarcSettings'),
  }),
  json: DescribeInboundDmarcSettingsRequestSchema,
  response: DescribeInboundDmarcSettingsResponseSchema,
})

export const postXAmzTargetWorkMailServiceDescribeMailboxExportJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DescribeMailboxExportJob'),
  }),
  json: DescribeMailboxExportJobRequestSchema,
  response: DescribeMailboxExportJobResponseSchema,
})

export const postXAmzTargetWorkMailServiceDescribeOrganizationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DescribeOrganization'),
  }),
  json: DescribeOrganizationRequestSchema,
  response: DescribeOrganizationResponseSchema,
})

export const postXAmzTargetWorkMailServiceDescribeResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DescribeResource'),
  }),
  json: DescribeResourceRequestSchema,
  response: DescribeResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceDescribeUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DescribeUser'),
  }),
  json: DescribeUserRequestSchema,
  response: DescribeUserResponseSchema,
})

export const postXAmzTargetWorkMailServiceDisassociateDelegateFromResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DisassociateDelegateFromResource'),
  }),
  json: DisassociateDelegateFromResourceRequestSchema,
  response: DisassociateDelegateFromResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceDisassociateMemberFromGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.DisassociateMemberFromGroup'),
  }),
  json: DisassociateMemberFromGroupRequestSchema,
  response: DisassociateMemberFromGroupResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetAccessControlEffectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetAccessControlEffect'),
  }),
  json: GetAccessControlEffectRequestSchema,
  response: GetAccessControlEffectResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetDefaultRetentionPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetDefaultRetentionPolicy'),
  }),
  json: GetDefaultRetentionPolicyRequestSchema,
  response: GetDefaultRetentionPolicyResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetImpersonationRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetImpersonationRole'),
  }),
  json: GetImpersonationRoleRequestSchema,
  response: GetImpersonationRoleResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetImpersonationRoleEffectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetImpersonationRoleEffect'),
  }),
  json: GetImpersonationRoleEffectRequestSchema,
  response: GetImpersonationRoleEffectResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetMailDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetMailDomain'),
  }),
  json: GetMailDomainRequestSchema,
  response: GetMailDomainResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetMailboxDetailsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetMailboxDetails'),
  }),
  json: GetMailboxDetailsRequestSchema,
  response: GetMailboxDetailsResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffectHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetMobileDeviceAccessEffect'),
  }),
  json: GetMobileDeviceAccessEffectRequestSchema,
  response: GetMobileDeviceAccessEffectResponseSchema,
})

export const postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.GetMobileDeviceAccessOverride'),
  }),
  json: GetMobileDeviceAccessOverrideRequestSchema,
  response: GetMobileDeviceAccessOverrideResponseSchema,
})

export const postXAmzTargetWorkMailServiceListAccessControlRulesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListAccessControlRules'),
  }),
  json: ListAccessControlRulesRequestSchema,
  response: ListAccessControlRulesResponseSchema,
})

export const postXAmzTargetWorkMailServiceListAliasesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListAliases'),
  }),
  json: ListAliasesRequestSchema,
  response: ListAliasesResponseSchema,
})

export const postXAmzTargetWorkMailServiceListAvailabilityConfigurationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListAvailabilityConfigurations'),
  }),
  json: ListAvailabilityConfigurationsRequestSchema,
  response: ListAvailabilityConfigurationsResponseSchema,
})

export const postXAmzTargetWorkMailServiceListGroupMembersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListGroupMembers'),
  }),
  json: ListGroupMembersRequestSchema,
  response: ListGroupMembersResponseSchema,
})

export const postXAmzTargetWorkMailServiceListGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListGroups'),
  }),
  json: ListGroupsRequestSchema,
  response: ListGroupsResponseSchema,
})

export const postXAmzTargetWorkMailServiceListImpersonationRolesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListImpersonationRoles'),
  }),
  json: ListImpersonationRolesRequestSchema,
  response: ListImpersonationRolesResponseSchema,
})

export const postXAmzTargetWorkMailServiceListMailDomainsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListMailDomains'),
  }),
  json: ListMailDomainsRequestSchema,
  response: ListMailDomainsResponseSchema,
})

export const postXAmzTargetWorkMailServiceListMailboxExportJobsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListMailboxExportJobs'),
  }),
  json: ListMailboxExportJobsRequestSchema,
  response: ListMailboxExportJobsResponseSchema,
})

export const postXAmzTargetWorkMailServiceListMailboxPermissionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListMailboxPermissions'),
  }),
  json: ListMailboxPermissionsRequestSchema,
  response: ListMailboxPermissionsResponseSchema,
})

export const postXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListMobileDeviceAccessOverrides'),
  }),
  json: ListMobileDeviceAccessOverridesRequestSchema,
  response: ListMobileDeviceAccessOverridesResponseSchema,
})

export const postXAmzTargetWorkMailServiceListMobileDeviceAccessRulesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListMobileDeviceAccessRules'),
  }),
  json: ListMobileDeviceAccessRulesRequestSchema,
  response: ListMobileDeviceAccessRulesResponseSchema,
})

export const postXAmzTargetWorkMailServiceListOrganizationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListOrganizations'),
  }),
  json: ListOrganizationsRequestSchema,
  response: ListOrganizationsResponseSchema,
})

export const postXAmzTargetWorkMailServiceListResourceDelegatesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListResourceDelegates'),
  }),
  json: ListResourceDelegatesRequestSchema,
  response: ListResourceDelegatesResponseSchema,
})

export const postXAmzTargetWorkMailServiceListResourcesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListResources'),
  }),
  json: ListResourcesRequestSchema,
  response: ListResourcesResponseSchema,
})

export const postXAmzTargetWorkMailServiceListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceListUsersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ListUsers'),
  }),
  json: ListUsersRequestSchema,
  response: ListUsersResponseSchema,
})

export const postXAmzTargetWorkMailServicePutAccessControlRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.PutAccessControlRule'),
  }),
  json: PutAccessControlRuleRequestSchema,
  response: PutAccessControlRuleResponseSchema,
})

export const postXAmzTargetWorkMailServicePutEmailMonitoringConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.PutEmailMonitoringConfiguration'),
  }),
  json: PutEmailMonitoringConfigurationRequestSchema,
  response: PutEmailMonitoringConfigurationResponseSchema,
})

export const postXAmzTargetWorkMailServicePutInboundDmarcSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.PutInboundDmarcSettings'),
  }),
  json: PutInboundDmarcSettingsRequestSchema,
  response: PutInboundDmarcSettingsResponseSchema,
})

export const postXAmzTargetWorkMailServicePutMailboxPermissionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.PutMailboxPermissions'),
  }),
  json: PutMailboxPermissionsRequestSchema,
  response: PutMailboxPermissionsResponseSchema,
})

export const postXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.PutMobileDeviceAccessOverride'),
  }),
  json: PutMobileDeviceAccessOverrideRequestSchema,
  response: PutMobileDeviceAccessOverrideResponseSchema,
})

export const postXAmzTargetWorkMailServicePutRetentionPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.PutRetentionPolicy'),
  }),
  json: PutRetentionPolicyRequestSchema,
  response: PutRetentionPolicyResponseSchema,
})

export const postXAmzTargetWorkMailServiceRegisterMailDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.RegisterMailDomain'),
  }),
  json: RegisterMailDomainRequestSchema,
  response: RegisterMailDomainResponseSchema,
})

export const postXAmzTargetWorkMailServiceRegisterToWorkMailHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.RegisterToWorkMail'),
  }),
  json: RegisterToWorkMailRequestSchema,
  response: RegisterToWorkMailResponseSchema,
})

export const postXAmzTargetWorkMailServiceResetPasswordHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.ResetPassword'),
  }),
  json: ResetPasswordRequestSchema,
  response: ResetPasswordResponseSchema,
})

export const postXAmzTargetWorkMailServiceStartMailboxExportJobHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.StartMailboxExportJob'),
  }),
  json: StartMailboxExportJobRequestSchema,
  response: StartMailboxExportJobResponseSchema,
})

export const postXAmzTargetWorkMailServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceTestAvailabilityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.TestAvailabilityConfiguration'),
  }),
  json: TestAvailabilityConfigurationRequestSchema,
  response: TestAvailabilityConfigurationResponseSchema,
})

export const postXAmzTargetWorkMailServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetWorkMailServiceUpdateAvailabilityConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UpdateAvailabilityConfiguration'),
  }),
  json: UpdateAvailabilityConfigurationRequestSchema,
  response: UpdateAvailabilityConfigurationResponseSchema,
})

export const postXAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UpdateDefaultMailDomain'),
  }),
  json: UpdateDefaultMailDomainRequestSchema,
  response: UpdateDefaultMailDomainResponseSchema,
})

export const postXAmzTargetWorkMailServiceUpdateImpersonationRoleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UpdateImpersonationRole'),
  }),
  json: UpdateImpersonationRoleRequestSchema,
  response: UpdateImpersonationRoleResponseSchema,
})

export const postXAmzTargetWorkMailServiceUpdateMailboxQuotaHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UpdateMailboxQuota'),
  }),
  json: UpdateMailboxQuotaRequestSchema,
  response: UpdateMailboxQuotaResponseSchema,
})

export const postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UpdateMobileDeviceAccessRule'),
  }),
  json: UpdateMobileDeviceAccessRuleRequestSchema,
  response: UpdateMobileDeviceAccessRuleResponseSchema,
})

export const postXAmzTargetWorkMailServiceUpdatePrimaryEmailAddressHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UpdatePrimaryEmailAddress'),
  }),
  json: UpdatePrimaryEmailAddressRequestSchema,
  response: UpdatePrimaryEmailAddressResponseSchema,
})

export const postXAmzTargetWorkMailServiceUpdateResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('WorkMailService.UpdateResource'),
  }),
  json: UpdateResourceRequestSchema,
  response: UpdateResourceResponseSchema,
})
