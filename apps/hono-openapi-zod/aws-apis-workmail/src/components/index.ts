import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AssociateDelegateToResourceResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateDelegateToResourceResponse' })

export type AssociateDelegateToResourceResponse = z.infer<
  typeof AssociateDelegateToResourceResponseSchema
>

export const OrganizationIdSchema = z
  .string()
  .regex(/^m-[0-9a-f]{32}$/)
  .length(34)
  .meta({ ref: 'OrganizationId' })

export type OrganizationId = z.infer<typeof OrganizationIdSchema>

export const ResourceIdSchema = z
  .string()
  .regex(/^r-[0-9a-f]{32}$/)
  .length(34)
  .meta({ ref: 'ResourceId' })

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const WorkMailIdentifierSchema = z
  .string()
  .min(12)
  .max(256)
  .meta({ ref: 'WorkMailIdentifier' })

export type WorkMailIdentifier = z.infer<typeof WorkMailIdentifierSchema>

export const AssociateDelegateToResourceRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization under which the resource exists.' }),
    ),
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({ description: 'The resource for which members (users or groups) are associated.' }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The member (user or group) to associate to the resource.' }),
    ),
  })
  .meta({ ref: 'AssociateDelegateToResourceRequest' })

export type AssociateDelegateToResourceRequest = z.infer<
  typeof AssociateDelegateToResourceRequestSchema
>

export const EntityNotFoundExceptionSchema = z.any().meta({ ref: 'EntityNotFoundException' })

export type EntityNotFoundException = z.infer<typeof EntityNotFoundExceptionSchema>

export const EntityStateExceptionSchema = z.any().meta({ ref: 'EntityStateException' })

export type EntityStateException = z.infer<typeof EntityStateExceptionSchema>

export const InvalidParameterExceptionSchema = z.any().meta({ ref: 'InvalidParameterException' })

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const OrganizationNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'OrganizationNotFoundException' })

export type OrganizationNotFoundException = z.infer<typeof OrganizationNotFoundExceptionSchema>

export const OrganizationStateExceptionSchema = z.any().meta({ ref: 'OrganizationStateException' })

export type OrganizationStateException = z.infer<typeof OrganizationStateExceptionSchema>

export const AssociateMemberToGroupResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateMemberToGroupResponse' })

export type AssociateMemberToGroupResponse = z.infer<typeof AssociateMemberToGroupResponseSchema>

export const AssociateMemberToGroupRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization under which the group exists.' }),
    ),
    GroupId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The group to which the member (user or group) is associated.' }),
    ),
    MemberId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The member (user or group) to associate to the group.' }),
    ),
  })
  .meta({ ref: 'AssociateMemberToGroupRequest' })

export type AssociateMemberToGroupRequest = z.infer<typeof AssociateMemberToGroupRequestSchema>

export const DirectoryServiceAuthenticationFailedExceptionSchema = z
  .any()
  .meta({ ref: 'DirectoryServiceAuthenticationFailedException' })

export type DirectoryServiceAuthenticationFailedException = z.infer<
  typeof DirectoryServiceAuthenticationFailedExceptionSchema
>

export const DirectoryUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'DirectoryUnavailableException' })

export type DirectoryUnavailableException = z.infer<typeof DirectoryUnavailableExceptionSchema>

export const UnsupportedOperationExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedOperationException' })

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const ImpersonationTokenSchema = z
  .string()
  .regex(/[\x21-\x7e]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'ImpersonationToken' })

export type ImpersonationToken = z.infer<typeof ImpersonationTokenSchema>

export const ExpiresInSchema = z.int().meta({ ref: 'ExpiresIn' })

export type ExpiresIn = z.infer<typeof ExpiresInSchema>

export const AssumeImpersonationRoleResponseSchema = z
  .object({
    Token: z
      .intersection(
        ImpersonationTokenSchema,
        z.any().meta({ description: 'The authentication token for the impersonation role.' }),
      )
      .exactOptional(),
    ExpiresIn: z
      .intersection(
        ExpiresInSchema,
        z.any().meta({ description: "The authentication token's validity, in seconds." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssumeImpersonationRoleResponse' })

export type AssumeImpersonationRoleResponse = z.infer<typeof AssumeImpersonationRoleResponseSchema>

export const ImpersonationRoleIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ImpersonationRoleId' })

export type ImpersonationRoleId = z.infer<typeof ImpersonationRoleIdSchema>

export const AssumeImpersonationRoleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The WorkMail organization under which the impersonation role will be assumed.',
        }),
    ),
    ImpersonationRoleId: z.intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The impersonation role ID to assume.' }),
    ),
  })
  .meta({ ref: 'AssumeImpersonationRoleRequest' })

export type AssumeImpersonationRoleRequest = z.infer<typeof AssumeImpersonationRoleRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const CancelMailboxExportJobResponseSchema = z
  .object({})
  .meta({ ref: 'CancelMailboxExportJobResponse' })

export type CancelMailboxExportJobResponse = z.infer<typeof CancelMailboxExportJobResponseSchema>

export const IdempotencyClientTokenSchema = z
  .string()
  .regex(/[\x21-\x7e]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'IdempotencyClientToken' })

export type IdempotencyClientToken = z.infer<typeof IdempotencyClientTokenSchema>

export const MailboxExportJobIdSchema = z
  .string()
  .regex(/[A-Za-z0-9-]+/)
  .min(1)
  .max(63)
  .meta({ ref: 'MailboxExportJobId' })

export type MailboxExportJobId = z.infer<typeof MailboxExportJobIdSchema>

export const CancelMailboxExportJobRequestSchema = z
  .object({
    ClientToken: z.intersection(
      IdempotencyClientTokenSchema,
      z.any().meta({ description: 'The idempotency token for the client request.' }),
    ),
    JobId: z.intersection(MailboxExportJobIdSchema, z.any().meta({ description: 'The job ID.' })),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization ID.' }),
    ),
  })
  .meta({ ref: 'CancelMailboxExportJobRequest' })

export type CancelMailboxExportJobRequest = z.infer<typeof CancelMailboxExportJobRequestSchema>

export const CreateAliasResponseSchema = z.object({}).meta({ ref: 'CreateAliasResponse' })

export type CreateAliasResponse = z.infer<typeof CreateAliasResponseSchema>

export const EmailAddressSchema = z
  .string()
  .regex(/[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .min(1)
  .max(254)
  .meta({ ref: 'EmailAddress' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const CreateAliasRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The organization under which the member (user or group) exists.' }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The member (user or group) to which this alias is added.' }),
    ),
    Alias: z.intersection(
      EmailAddressSchema,
      z.any().meta({ description: 'The alias to add to the member set.' }),
    ),
  })
  .meta({ ref: 'CreateAliasRequest' })

export type CreateAliasRequest = z.infer<typeof CreateAliasRequestSchema>

export const EmailAddressInUseExceptionSchema = z.any().meta({ ref: 'EmailAddressInUseException' })

export type EmailAddressInUseException = z.infer<typeof EmailAddressInUseExceptionSchema>

export const MailDomainNotFoundExceptionSchema = z
  .any()
  .meta({ ref: 'MailDomainNotFoundException' })

export type MailDomainNotFoundException = z.infer<typeof MailDomainNotFoundExceptionSchema>

export const MailDomainStateExceptionSchema = z.any().meta({ ref: 'MailDomainStateException' })

export type MailDomainStateException = z.infer<typeof MailDomainStateExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const CreateAvailabilityConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'CreateAvailabilityConfigurationResponse' })

export type CreateAvailabilityConfigurationResponse = z.infer<
  typeof CreateAvailabilityConfigurationResponseSchema
>

export const DomainNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .min(3)
  .max(255)
  .meta({ ref: 'DomainName' })

export type DomainName = z.infer<typeof DomainNameSchema>

export const UrlSchema = z
  .string()
  .regex(/https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?\/.*/)
  .max(256)
  .meta({ ref: 'Url' })

export type Url = z.infer<typeof UrlSchema>

export const ExternalUserNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .max(256)
  .meta({ ref: 'ExternalUserName' })

export type ExternalUserName = z.infer<typeof ExternalUserNameSchema>

export const PasswordSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .max(256)
  .meta({ ref: 'Password' })

export type Password = z.infer<typeof PasswordSchema>

export const EwsAvailabilityProviderSchema = z
  .object({
    EwsEndpoint: z.intersection(
      UrlSchema,
      z.any().meta({ description: 'The endpoint of the remote EWS server.' }),
    ),
    EwsUsername: z.intersection(
      ExternalUserNameSchema,
      z.any().meta({ description: 'The username used to authenticate the remote EWS server.' }),
    ),
    EwsPassword: z.intersection(
      PasswordSchema,
      z.any().meta({ description: 'The password used to authenticate the remote EWS server.' }),
    ),
  })
  .meta({
    description:
      'Describes an EWS based availability provider. This is only used as input to the service.',
  })
  .meta({ ref: 'EwsAvailabilityProvider' })

export type EwsAvailabilityProvider = z.infer<typeof EwsAvailabilityProviderSchema>

export const LambdaArnSchema = z
  .string()
  .regex(
    /arn:aws:lambda:[a-z]{2}-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9\-_\.]+(:(\$LATEST|[a-zA-Z0-9\-_]+))?/,
  )
  .min(49)
  .max(256)
  .meta({ ref: 'LambdaArn' })

export type LambdaArn = z.infer<typeof LambdaArnSchema>

export const LambdaAvailabilityProviderSchema = z
  .object({
    LambdaArn: z.intersection(
      LambdaArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Lambda that acts as the availability provider.',
        }),
    ),
  })
  .meta({ description: 'Describes a Lambda based availability provider.' })
  .meta({ ref: 'LambdaAvailabilityProvider' })

export type LambdaAvailabilityProvider = z.infer<typeof LambdaAvailabilityProviderSchema>

export const CreateAvailabilityConfigurationRequestSchema = z
  .object({
    ClientToken: z
      .intersection(
        IdempotencyClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'An idempotent token that ensures that an API request is executed only once.',
          }),
      )
      .exactOptional(),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be created.',
        }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The domain to which the provider applies.' }),
    ),
    EwsProvider: z
      .intersection(
        EwsAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'Exchange Web Services (EWS) availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
          }),
      )
      .exactOptional(),
    LambdaProvider: z
      .intersection(
        LambdaAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateAvailabilityConfigurationRequest' })

export type CreateAvailabilityConfigurationRequest = z.infer<
  typeof CreateAvailabilityConfigurationRequestSchema
>

export const NameAvailabilityExceptionSchema = z.any().meta({ ref: 'NameAvailabilityException' })

export type NameAvailabilityException = z.infer<typeof NameAvailabilityExceptionSchema>

export const CreateGroupResponseSchema = z
  .object({
    GroupId: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the group.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGroupResponse' })

export type CreateGroupResponse = z.infer<typeof CreateGroupResponseSchema>

export const GroupNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'GroupName' })

export type GroupName = z.infer<typeof GroupNameSchema>

export const CreateGroupRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization under which the group is to be created.' }),
    ),
    Name: z.intersection(GroupNameSchema, z.any().meta({ description: 'The name of the group.' })),
  })
  .meta({ ref: 'CreateGroupRequest' })

export type CreateGroupRequest = z.infer<typeof CreateGroupRequestSchema>

export const ReservedNameExceptionSchema = z.any().meta({ ref: 'ReservedNameException' })

export type ReservedNameException = z.infer<typeof ReservedNameExceptionSchema>

export const CreateImpersonationRoleResponseSchema = z
  .object({
    ImpersonationRoleId: z
      .intersection(
        ImpersonationRoleIdSchema,
        z.any().meta({ description: 'The new impersonation role ID.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateImpersonationRoleResponse' })

export type CreateImpersonationRoleResponse = z.infer<typeof CreateImpersonationRoleResponseSchema>

export const ImpersonationRoleNameSchema = z
  .string()
  .regex(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ImpersonationRoleName' })

export type ImpersonationRoleName = z.infer<typeof ImpersonationRoleNameSchema>

export const ImpersonationRoleTypeSchema = z
  .enum(['FULL_ACCESS', 'READ_ONLY'])
  .meta({ ref: 'ImpersonationRoleType' })

export type ImpersonationRoleType = z.infer<typeof ImpersonationRoleTypeSchema>

export const ImpersonationRoleDescriptionSchema = z
  .string()
  .regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'ImpersonationRoleDescription' })

export type ImpersonationRoleDescription = z.infer<typeof ImpersonationRoleDescriptionSchema>

export const ImpersonationRuleIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ImpersonationRuleId' })

export type ImpersonationRuleId = z.infer<typeof ImpersonationRuleIdSchema>

export const ImpersonationRuleNameSchema = z
  .string()
  .regex(/[^\x00-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ImpersonationRuleName' })

export type ImpersonationRuleName = z.infer<typeof ImpersonationRuleNameSchema>

export const ImpersonationRuleDescriptionSchema = z
  .string()
  .regex(/[^\x00-\x09\x0B\x0C\x0E-\x1F\x7F\x3C\x3E\x5C]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'ImpersonationRuleDescription' })

export type ImpersonationRuleDescription = z.infer<typeof ImpersonationRuleDescriptionSchema>

export const AccessEffectSchema = z.enum(['ALLOW', 'DENY']).meta({ ref: 'AccessEffect' })

export type AccessEffect = z.infer<typeof AccessEffectSchema>

export const EntityIdentifierSchema = z
  .string()
  .regex(/[a-zA-Z0-9._%+@-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'EntityIdentifier' })

export type EntityIdentifier = z.infer<typeof EntityIdentifierSchema>

export const TargetUsersSchema = z
  .array(EntityIdentifierSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'TargetUsers' })

export type TargetUsers = z.infer<typeof TargetUsersSchema>

export const ImpersonationRuleSchema = z
  .object({
    ImpersonationRuleId: z.intersection(
      ImpersonationRuleIdSchema,
      z.any().meta({ description: 'The identifier of the rule.' }),
    ),
    Name: z
      .intersection(ImpersonationRuleNameSchema, z.any().meta({ description: 'The rule name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        ImpersonationRuleDescriptionSchema,
        z.any().meta({ description: 'The rule description.' }),
      )
      .exactOptional(),
    Effect: z.intersection(
      AccessEffectSchema,
      z
        .any()
        .meta({
          description:
            'The effect of the rule when it matches the input. Allowed effect values are <code>ALLOW</code> or <code>DENY</code>.',
        }),
    ),
    TargetUsers: z
      .intersection(
        TargetUsersSchema,
        z.any().meta({ description: 'A list of user IDs that match the rule.' }),
      )
      .exactOptional(),
    NotTargetUsers: z
      .intersection(
        TargetUsersSchema,
        z.any().meta({ description: "A list of user IDs that don't match the rule." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The rules for the given impersonation role.' })
  .meta({ ref: 'ImpersonationRule' })

export type ImpersonationRule = z.infer<typeof ImpersonationRuleSchema>

export const ImpersonationRuleListSchema = z
  .array(ImpersonationRuleSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'ImpersonationRuleList' })

export type ImpersonationRuleList = z.infer<typeof ImpersonationRuleListSchema>

export const CreateImpersonationRoleRequestSchema = z
  .object({
    ClientToken: z
      .intersection(
        IdempotencyClientTokenSchema,
        z.any().meta({ description: 'The idempotency token for the client request.' }),
      )
      .exactOptional(),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization to create the new impersonation role within.',
        }),
    ),
    Name: z.intersection(
      ImpersonationRoleNameSchema,
      z.any().meta({ description: 'The name of the new impersonation role.' }),
    ),
    Type: z.intersection(
      ImpersonationRoleTypeSchema,
      z
        .any()
        .meta({
          description:
            "The impersonation role's type. The available impersonation role types are <code>READ_ONLY</code> or <code>FULL_ACCESS</code>.",
        }),
    ),
    Description: z
      .intersection(
        ImpersonationRoleDescriptionSchema,
        z.any().meta({ description: 'The description of the new impersonation role.' }),
      )
      .exactOptional(),
    Rules: z.intersection(
      ImpersonationRuleListSchema,
      z.any().meta({ description: 'The list of rules for the impersonation role.' }),
    ),
  })
  .meta({ ref: 'CreateImpersonationRoleRequest' })

export type CreateImpersonationRoleRequest = z.infer<typeof CreateImpersonationRoleRequestSchema>

export const MobileDeviceAccessRuleIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'MobileDeviceAccessRuleId' })

export type MobileDeviceAccessRuleId = z.infer<typeof MobileDeviceAccessRuleIdSchema>

export const CreateMobileDeviceAccessRuleResponseSchema = z
  .object({
    MobileDeviceAccessRuleId: z
      .intersection(
        MobileDeviceAccessRuleIdSchema,
        z
          .any()
          .meta({ description: 'The identifier for the newly created mobile device access rule.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateMobileDeviceAccessRuleResponse' })

export type CreateMobileDeviceAccessRuleResponse = z.infer<
  typeof CreateMobileDeviceAccessRuleResponseSchema
>

export const MobileDeviceAccessRuleNameSchema = z
  .string()
  .regex(/[\S\s]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'MobileDeviceAccessRuleName' })

export type MobileDeviceAccessRuleName = z.infer<typeof MobileDeviceAccessRuleNameSchema>

export const MobileDeviceAccessRuleDescriptionSchema = z
  .string()
  .regex(/[\S\s]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'MobileDeviceAccessRuleDescription' })

export type MobileDeviceAccessRuleDescription = z.infer<
  typeof MobileDeviceAccessRuleDescriptionSchema
>

export const MobileDeviceAccessRuleEffectSchema = z
  .enum(['ALLOW', 'DENY'])
  .meta({ ref: 'MobileDeviceAccessRuleEffect' })

export type MobileDeviceAccessRuleEffect = z.infer<typeof MobileDeviceAccessRuleEffectSchema>

export const DeviceTypeSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'DeviceType' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const DeviceTypeListSchema = z
  .array(DeviceTypeSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'DeviceTypeList' })

export type DeviceTypeList = z.infer<typeof DeviceTypeListSchema>

export const DeviceModelSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'DeviceModel' })

export type DeviceModel = z.infer<typeof DeviceModelSchema>

export const DeviceModelListSchema = z
  .array(DeviceModelSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'DeviceModelList' })

export type DeviceModelList = z.infer<typeof DeviceModelListSchema>

export const DeviceOperatingSystemSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'DeviceOperatingSystem' })

export type DeviceOperatingSystem = z.infer<typeof DeviceOperatingSystemSchema>

export const DeviceOperatingSystemListSchema = z
  .array(DeviceOperatingSystemSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'DeviceOperatingSystemList' })

export type DeviceOperatingSystemList = z.infer<typeof DeviceOperatingSystemListSchema>

export const DeviceUserAgentSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'DeviceUserAgent' })

export type DeviceUserAgent = z.infer<typeof DeviceUserAgentSchema>

export const DeviceUserAgentListSchema = z
  .array(DeviceUserAgentSchema)
  .min(1)
  .max(10)
  .meta({ ref: 'DeviceUserAgentList' })

export type DeviceUserAgentList = z.infer<typeof DeviceUserAgentListSchema>

export const CreateMobileDeviceAccessRuleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The WorkMail organization under which the rule will be created.' }),
    ),
    ClientToken: z
      .intersection(
        IdempotencyClientTokenSchema,
        z.any().meta({ description: 'The idempotency token for the client request.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      MobileDeviceAccessRuleNameSchema,
      z.any().meta({ description: 'The rule name.' }),
    ),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'The rule description.' }),
      )
      .exactOptional(),
    Effect: z.intersection(
      MobileDeviceAccessRuleEffectSchema,
      z
        .any()
        .meta({
          description:
            'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
        }),
    ),
    DeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z.any().meta({ description: 'Device types that the rule will match.' }),
      )
      .exactOptional(),
    NotDeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Device types that the rule <b>will not</b> match. All other device types will match.',
          }),
      )
      .exactOptional(),
    DeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z.any().meta({ description: 'Device models that the rule will match.' }),
      )
      .exactOptional(),
    NotDeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z
          .any()
          .meta({
            description:
              'Device models that the rule <b>will not</b> match. All other device models will match.',
          }),
      )
      .exactOptional(),
    DeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z.any().meta({ description: 'Device operating systems that the rule will match.' }),
      )
      .exactOptional(),
    NotDeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z
          .any()
          .meta({
            description:
              'Device operating systems that the rule <b>will not</b> match. All other device operating systems will match.',
          }),
      )
      .exactOptional(),
    DeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z.any().meta({ description: 'Device user agents that the rule will match.' }),
      )
      .exactOptional(),
    NotDeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z
          .any()
          .meta({
            description:
              'Device user agents that the rule <b>will not</b> match. All other device user agents will match.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateMobileDeviceAccessRuleRequest' })

export type CreateMobileDeviceAccessRuleRequest = z.infer<
  typeof CreateMobileDeviceAccessRuleRequestSchema
>

export const CreateOrganizationResponseSchema = z
  .object({
    OrganizationId: z
      .intersection(OrganizationIdSchema, z.any().meta({ description: 'The organization ID.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateOrganizationResponse' })

export type CreateOrganizationResponse = z.infer<typeof CreateOrganizationResponseSchema>

export const DirectoryIdSchema = z
  .string()
  .regex(/^d-[0-9a-f]{10}$/)
  .length(12)
  .meta({ ref: 'DirectoryId' })

export type DirectoryId = z.infer<typeof DirectoryIdSchema>

export const OrganizationNameSchema = z
  .string()
  .regex(/^(?!d-)([\da-zA-Z]+)([-][\da-zA-Z]+)*/)
  .min(1)
  .max(62)
  .meta({ ref: 'OrganizationName' })

export type OrganizationName = z.infer<typeof OrganizationNameSchema>

export const HostedZoneIdSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(1)
  .max(32)
  .meta({ ref: 'HostedZoneId' })

export type HostedZoneId = z.infer<typeof HostedZoneIdSchema>

export const DomainSchema = z
  .object({
    DomainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'The fully qualified domain name.' }),
      )
      .exactOptional(),
    HostedZoneId: z
      .intersection(
        HostedZoneIdSchema,
        z
          .any()
          .meta({
            description:
              'The hosted zone ID for a domain hosted in Route 53. Required when configuring a domain hosted in Route 53.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The domain to associate with an WorkMail organization.</p> <p>When you configure a domain hosted in Amazon Route 53 (Route 53), all recommended DNS records are added to the organization when you create it. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> in the <i>WorkMail Administrator Guide</i>.</p>',
  })
  .meta({ ref: 'Domain' })

export type Domain = z.infer<typeof DomainSchema>

export const DomainsSchema = z.array(DomainSchema).min(0).max(5).meta({ ref: 'Domains' })

export type Domains = z.infer<typeof DomainsSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}/)
  .min(20)
  .max(2048)
  .meta({ ref: 'KmsKeyArn' })

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const CreateOrganizationRequestSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The AWS Directory Service directory ID.' }),
      )
      .exactOptional(),
    Alias: z.intersection(
      OrganizationNameSchema,
      z.any().meta({ description: 'The organization alias.' }),
    ),
    ClientToken: z
      .intersection(
        IdempotencyClientTokenSchema,
        z.any().meta({ description: 'The idempotency token associated with the request.' }),
      )
      .exactOptional(),
    Domains: z
      .intersection(
        DomainsSchema,
        z.any().meta({ description: 'The email domains to associate with the organization.' }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of a customer managed key from AWS KMS.',
          }),
      )
      .exactOptional(),
    EnableInteroperability: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'When <code>true</code>, allows organization interoperability between WorkMail and Microsoft Exchange. If <code>true</code>, you must include a AD Connector directory ID in the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateOrganizationRequest' })

export type CreateOrganizationRequest = z.infer<typeof CreateOrganizationRequestSchema>

export const DirectoryInUseExceptionSchema = z.any().meta({ ref: 'DirectoryInUseException' })

export type DirectoryInUseException = z.infer<typeof DirectoryInUseExceptionSchema>

export const CreateResourceResponseSchema = z
  .object({
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The identifier of the new resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateResourceResponse' })

export type CreateResourceResponse = z.infer<typeof CreateResourceResponseSchema>

export const ResourceNameSchema = z
  .string()
  .regex(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .min(1)
  .max(20)
  .meta({ ref: 'ResourceName' })

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ResourceTypeSchema = z.enum(['ROOM', 'EQUIPMENT']).meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const CreateResourceRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier associated with the organization for which the resource is created.',
        }),
    ),
    Name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the new resource.' }),
    ),
    Type: z.intersection(
      ResourceTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the new resource. The available types are <code>equipment</code> and <code>room</code>.',
        }),
    ),
  })
  .meta({ ref: 'CreateResourceRequest' })

export type CreateResourceRequest = z.infer<typeof CreateResourceRequestSchema>

export const CreateUserResponseSchema = z
  .object({
    UserId: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier for the new user.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateUserResponse' })

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const UserNameSchema = z
  .string()
  .regex(/[\w\-.]+(@[a-zA-Z0-9.\-]+\.[a-zA-Z0-9-]{2,})?/)
  .min(1)
  .max(64)
  .meta({ ref: 'UserName' })

export type UserName = z.infer<typeof UserNameSchema>

export const StringSchema = z.string().max(256).meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const CreateUserRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the organization for which the user is created.' }),
    ),
    Name: z.intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'The name for the new user. WorkMail directory user names have a maximum length of 64. All others have a maximum length of 20.',
        }),
    ),
    DisplayName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The display name for the new user.' }),
    ),
    Password: z.intersection(
      PasswordSchema,
      z.any().meta({ description: 'The password for the new user.' }),
    ),
  })
  .meta({ ref: 'CreateUserRequest' })

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const InvalidPasswordExceptionSchema = z.any().meta({ ref: 'InvalidPasswordException' })

export type InvalidPasswordException = z.infer<typeof InvalidPasswordExceptionSchema>

export const DeleteAccessControlRuleResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteAccessControlRuleResponse' })

export type DeleteAccessControlRuleResponse = z.infer<typeof DeleteAccessControlRuleResponseSchema>

export const AccessControlRuleNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'AccessControlRuleName' })

export type AccessControlRuleName = z.infer<typeof AccessControlRuleNameSchema>

export const DeleteAccessControlRuleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The identifier for the organization.' }),
    ),
    Name: z.intersection(
      AccessControlRuleNameSchema,
      z.any().meta({ description: 'The name of the access control rule.' }),
    ),
  })
  .meta({ ref: 'DeleteAccessControlRuleRequest' })

export type DeleteAccessControlRuleRequest = z.infer<typeof DeleteAccessControlRuleRequestSchema>

export const DeleteAliasResponseSchema = z.object({}).meta({ ref: 'DeleteAliasResponse' })

export type DeleteAliasResponse = z.infer<typeof DeleteAliasResponseSchema>

export const DeleteAliasRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the organization under which the user exists.' }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the member (user or group) from which to have the aliases removed.',
        }),
    ),
    Alias: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description:
            "The aliases to be removed from the user's set of aliases. Duplicate entries in the list are collapsed into single entries (the list is transformed into a set).",
        }),
    ),
  })
  .meta({ ref: 'DeleteAliasRequest' })

export type DeleteAliasRequest = z.infer<typeof DeleteAliasRequestSchema>

export const DeleteAvailabilityConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteAvailabilityConfigurationResponse' })

export type DeleteAvailabilityConfigurationResponse = z.infer<
  typeof DeleteAvailabilityConfigurationResponseSchema
>

export const DeleteAvailabilityConfigurationRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be deleted.',
        }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The domain for which the <code>AvailabilityConfiguration</code> will be deleted.',
        }),
    ),
  })
  .meta({ ref: 'DeleteAvailabilityConfigurationRequest' })

export type DeleteAvailabilityConfigurationRequest = z.infer<
  typeof DeleteAvailabilityConfigurationRequestSchema
>

export const DeleteEmailMonitoringConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteEmailMonitoringConfigurationResponse' })

export type DeleteEmailMonitoringConfigurationResponse = z.infer<
  typeof DeleteEmailMonitoringConfigurationResponseSchema
>

export const DeleteEmailMonitoringConfigurationRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the organization from which the email monitoring configuration is deleted.',
        }),
    ),
  })
  .meta({ ref: 'DeleteEmailMonitoringConfigurationRequest' })

export type DeleteEmailMonitoringConfigurationRequest = z.infer<
  typeof DeleteEmailMonitoringConfigurationRequestSchema
>

export const DeleteGroupResponseSchema = z.object({}).meta({ ref: 'DeleteGroupResponse' })

export type DeleteGroupResponse = z.infer<typeof DeleteGroupResponseSchema>

export const DeleteGroupRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization that contains the group.' }),
    ),
    GroupId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier of the group to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteGroupRequest' })

export type DeleteGroupRequest = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteImpersonationRoleResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteImpersonationRoleResponse' })

export type DeleteImpersonationRoleResponse = z.infer<typeof DeleteImpersonationRoleResponseSchema>

export const DeleteImpersonationRoleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization from which to delete the impersonation role.',
        }),
    ),
    ImpersonationRoleId: z.intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The ID of the impersonation role to delete.' }),
    ),
  })
  .meta({ ref: 'DeleteImpersonationRoleRequest' })

export type DeleteImpersonationRoleRequest = z.infer<typeof DeleteImpersonationRoleRequestSchema>

export const DeleteMailboxPermissionsResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteMailboxPermissionsResponse' })

export type DeleteMailboxPermissionsResponse = z.infer<
  typeof DeleteMailboxPermissionsResponseSchema
>

export const DeleteMailboxPermissionsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the organization under which the member (user or group) exists.',
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the member (user or group) that owns the mailbox.',
        }),
    ),
    GranteeId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the member (user or group) for which to delete granted permissions.',
        }),
    ),
  })
  .meta({ ref: 'DeleteMailboxPermissionsRequest' })

export type DeleteMailboxPermissionsRequest = z.infer<typeof DeleteMailboxPermissionsRequestSchema>

export const DeleteMobileDeviceAccessOverrideResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteMobileDeviceAccessOverrideResponse' })

export type DeleteMobileDeviceAccessOverrideResponse = z.infer<
  typeof DeleteMobileDeviceAccessOverrideResponseSchema
>

export const DeviceIdSchema = z
  .string()
  .regex(/[A-Za-z0-9]+/)
  .min(1)
  .max(32)
  .meta({ ref: 'DeviceId' })

export type DeviceId = z.infer<typeof DeviceIdSchema>

export const DeleteMobileDeviceAccessOverrideRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization for which the access override will be deleted.',
        }),
    ),
    UserId: z.intersection(
      EntityIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The WorkMail user for which you want to delete the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
        }),
    ),
    DeviceId: z.intersection(
      DeviceIdSchema,
      z
        .any()
        .meta({
          description:
            'The mobile device for which you delete the override. <code>DeviceId</code> is case insensitive.',
        }),
    ),
  })
  .meta({ ref: 'DeleteMobileDeviceAccessOverrideRequest' })

export type DeleteMobileDeviceAccessOverrideRequest = z.infer<
  typeof DeleteMobileDeviceAccessOverrideRequestSchema
>

export const DeleteMobileDeviceAccessRuleResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteMobileDeviceAccessRuleResponse' })

export type DeleteMobileDeviceAccessRuleResponse = z.infer<
  typeof DeleteMobileDeviceAccessRuleResponseSchema
>

export const DeleteMobileDeviceAccessRuleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The WorkMail organization under which the rule will be deleted.' }),
    ),
    MobileDeviceAccessRuleId: z.intersection(
      MobileDeviceAccessRuleIdSchema,
      z.any().meta({ description: 'The identifier of the rule to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteMobileDeviceAccessRuleRequest' })

export type DeleteMobileDeviceAccessRuleRequest = z.infer<
  typeof DeleteMobileDeviceAccessRuleRequestSchema
>

export const DeleteOrganizationResponseSchema = z
  .object({
    OrganizationId: z
      .intersection(OrganizationIdSchema, z.any().meta({ description: 'The organization ID.' }))
      .exactOptional(),
    State: z
      .intersection(StringSchema, z.any().meta({ description: 'The state of the organization.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DeleteOrganizationResponse' })

export type DeleteOrganizationResponse = z.infer<typeof DeleteOrganizationResponseSchema>

export const DeleteOrganizationRequestSchema = z
  .object({
    ClientToken: z
      .intersection(
        IdempotencyClientTokenSchema,
        z.any().meta({ description: 'The idempotency token associated with the request.' }),
      )
      .exactOptional(),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization ID.' }),
    ),
    DeleteDirectory: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If true, deletes the AWS Directory Service directory associated with the organization.',
        }),
    ),
  })
  .meta({ ref: 'DeleteOrganizationRequest' })

export type DeleteOrganizationRequest = z.infer<typeof DeleteOrganizationRequestSchema>

export const DeleteResourceResponseSchema = z.object({}).meta({ ref: 'DeleteResourceResponse' })

export type DeleteResourceResponse = z.infer<typeof DeleteResourceResponseSchema>

export const DeleteResourceRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier associated with the organization from which the resource is deleted.',
        }),
    ),
    ResourceId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier of the resource to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteResourceRequest' })

export type DeleteResourceRequest = z.infer<typeof DeleteResourceRequestSchema>

export const DeleteRetentionPolicyResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteRetentionPolicyResponse' })

export type DeleteRetentionPolicyResponse = z.infer<typeof DeleteRetentionPolicyResponseSchema>

export const ShortStringSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ShortString' })

export type ShortString = z.infer<typeof ShortStringSchema>

export const DeleteRetentionPolicyRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization ID.' }),
    ),
    Id: z.intersection(
      ShortStringSchema,
      z.any().meta({ description: 'The retention policy ID.' }),
    ),
  })
  .meta({ ref: 'DeleteRetentionPolicyRequest' })

export type DeleteRetentionPolicyRequest = z.infer<typeof DeleteRetentionPolicyRequestSchema>

export const DeleteUserResponseSchema = z.object({}).meta({ ref: 'DeleteUserResponse' })

export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization that contains the user to be deleted.' }),
    ),
    UserId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier of the user to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteUserRequest' })

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const DeregisterFromWorkMailResponseSchema = z
  .object({})
  .meta({ ref: 'DeregisterFromWorkMailResponse' })

export type DeregisterFromWorkMailResponse = z.infer<typeof DeregisterFromWorkMailResponseSchema>

export const DeregisterFromWorkMailRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the organization under which the WorkMail entity exists.',
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the member (user or group) to be updated.' }),
    ),
  })
  .meta({ ref: 'DeregisterFromWorkMailRequest' })

export type DeregisterFromWorkMailRequest = z.infer<typeof DeregisterFromWorkMailRequestSchema>

export const DeregisterMailDomainResponseSchema = z
  .object({})
  .meta({ ref: 'DeregisterMailDomainResponse' })

export type DeregisterMailDomainResponse = z.infer<typeof DeregisterMailDomainResponseSchema>

export const WorkMailDomainNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9.-]+\.[a-zA-Z-]{2,}/)
  .min(3)
  .max(209)
  .meta({ ref: 'WorkMailDomainName' })

export type WorkMailDomainName = z.infer<typeof WorkMailDomainNameSchema>

export const DeregisterMailDomainRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization for which the domain will be deregistered.',
        }),
    ),
    DomainName: z.intersection(
      WorkMailDomainNameSchema,
      z.any().meta({ description: 'The domain to deregister in WorkMail and SES.' }),
    ),
  })
  .meta({ ref: 'DeregisterMailDomainRequest' })

export type DeregisterMailDomainRequest = z.infer<typeof DeregisterMailDomainRequestSchema>

export const MailDomainInUseExceptionSchema = z.any().meta({ ref: 'MailDomainInUseException' })

export type MailDomainInUseException = z.infer<typeof MailDomainInUseExceptionSchema>

export const InvalidCustomSesConfigurationExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidCustomSesConfigurationException' })

export type InvalidCustomSesConfigurationException = z.infer<
  typeof InvalidCustomSesConfigurationExceptionSchema
>

export const RoleArnSchema = z.string().min(20).max(2048).meta({ ref: 'RoleArn' })

export type RoleArn = z.infer<typeof RoleArnSchema>

export const LogGroupArnSchema = z
  .string()
  .regex(/arn:aws:logs:[a-z\-0-9]*:[0-9]{12}:log-group:([\.\-_\/#A-Za-z0-9]+):\*$/)
  .min(47)
  .max(562)
  .meta({ ref: 'LogGroupArn' })

export type LogGroupArn = z.infer<typeof LogGroupArnSchema>

export const DescribeEmailMonitoringConfigurationResponseSchema = z
  .object({
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
          }),
      )
      .exactOptional(),
    LogGroupArn: z
      .intersection(
        LogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeEmailMonitoringConfigurationResponse' })

export type DescribeEmailMonitoringConfigurationResponse = z.infer<
  typeof DescribeEmailMonitoringConfigurationResponseSchema
>

export const DescribeEmailMonitoringConfigurationRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the organization for which the email monitoring configuration is described.',
        }),
    ),
  })
  .meta({ ref: 'DescribeEmailMonitoringConfigurationRequest' })

export type DescribeEmailMonitoringConfigurationRequest = z.infer<
  typeof DescribeEmailMonitoringConfigurationRequestSchema
>

export const EntityStateSchema = z
  .enum(['ENABLED', 'DISABLED', 'DELETED'])
  .meta({ ref: 'EntityState' })

export type EntityState = z.infer<typeof EntityStateSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const DescribeGroupResponseSchema = z
  .object({
    GroupId: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the described group.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        GroupNameSchema,
        z.any().meta({ description: 'The name of the described group.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(
        EmailAddressSchema,
        z.any().meta({ description: 'The email of the described group.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when a user was registered to WorkMail, in UNIX epoch time format.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when a user was deregistered from WorkMail, in UNIX epoch time format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeGroupResponse' })

export type DescribeGroupResponse = z.infer<typeof DescribeGroupResponseSchema>

export const DescribeGroupRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the organization under which the group exists.' }),
    ),
    GroupId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the group to be described.' }),
    ),
  })
  .meta({ ref: 'DescribeGroupRequest' })

export type DescribeGroupRequest = z.infer<typeof DescribeGroupRequestSchema>

export const DescribeInboundDmarcSettingsResponseSchema = z
  .object({
    Enforced: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Lists the enforcement setting of the applied policy.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInboundDmarcSettingsResponse' })

export type DescribeInboundDmarcSettingsResponse = z.infer<
  typeof DescribeInboundDmarcSettingsResponseSchema
>

export const DescribeInboundDmarcSettingsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'Lists the ID of the given organization.' }),
    ),
  })
  .meta({ ref: 'DescribeInboundDmarcSettingsRequest' })

export type DescribeInboundDmarcSettingsRequest = z.infer<
  typeof DescribeInboundDmarcSettingsRequestSchema
>

export const DescriptionSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(1023)
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/[A-Za-z0-9.-]+/)
  .min(1)
  .max(63)
  .meta({ ref: 'S3BucketName' })

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = z
  .string()
  .regex(/[A-Za-z0-9!_.*'()\/-]+/)
  .min(1)
  .max(1023)
  .meta({ ref: 'S3ObjectKey' })

export type S3ObjectKey = z.infer<typeof S3ObjectKeySchema>

export const PercentageSchema = z.int().min(0).max(100).meta({ ref: 'Percentage' })

export type Percentage = z.infer<typeof PercentageSchema>

export const MailboxExportJobStateSchema = z
  .enum(['RUNNING', 'COMPLETED', 'FAILED', 'CANCELLED'])
  .meta({ ref: 'MailboxExportJobState' })

export type MailboxExportJobState = z.infer<typeof MailboxExportJobStateSchema>

export const MailboxExportErrorInfoSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(1)
  .max(1024)
  .meta({ ref: 'MailboxExportErrorInfo' })

export type MailboxExportErrorInfo = z.infer<typeof MailboxExportErrorInfoSchema>

export const DescribeMailboxExportJobResponseSchema = z
  .object({
    EntityId: z
      .intersection(
        WorkMailIdentifierSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the user or resource associated with the mailbox.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The mailbox export job description.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the Amazon Simple Storage Service (Amazon S3) bucket.',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
          }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    S3Prefix: z
      .intersection(S3ObjectKeySchema, z.any().meta({ description: 'The S3 bucket prefix.' }))
      .exactOptional(),
    S3Path: z
      .intersection(
        S3ObjectKeySchema,
        z
          .any()
          .meta({
            description:
              'The path to the S3 bucket and file that the mailbox export job is exporting to.',
          }),
      )
      .exactOptional(),
    EstimatedProgress: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The estimated progress of the mailbox export job, in percentage points.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MailboxExportJobStateSchema,
        z.any().meta({ description: 'The state of the mailbox export job.' }),
      )
      .exactOptional(),
    ErrorInfo: z
      .intersection(
        MailboxExportErrorInfoSchema,
        z.any().meta({ description: 'Error information for failed mailbox export jobs.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The mailbox export job start timestamp.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The mailbox export job end timestamp.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeMailboxExportJobResponse' })

export type DescribeMailboxExportJobResponse = z.infer<
  typeof DescribeMailboxExportJobResponseSchema
>

export const DescribeMailboxExportJobRequestSchema = z
  .object({
    JobId: z.intersection(
      MailboxExportJobIdSchema,
      z.any().meta({ description: 'The mailbox export job ID.' }),
    ),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization ID.' }),
    ),
  })
  .meta({ ref: 'DescribeMailboxExportJobRequest' })

export type DescribeMailboxExportJobRequest = z.infer<typeof DescribeMailboxExportJobRequestSchema>

export const AmazonResourceNameSchema = z
  .string()
  .min(1)
  .max(1011)
  .meta({ ref: 'AmazonResourceName' })

export type AmazonResourceName = z.infer<typeof AmazonResourceNameSchema>

export const DescribeOrganizationResponseSchema = z
  .object({
    OrganizationId: z
      .intersection(
        OrganizationIdSchema,
        z.any().meta({ description: 'The identifier of an organization.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        OrganizationNameSchema,
        z.any().meta({ description: 'The alias for an organization.' }),
      )
      .exactOptional(),
    State: z
      .intersection(StringSchema, z.any().meta({ description: 'The state of an organization.' }))
      .exactOptional(),
    DirectoryId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the directory associated with an WorkMail organization.',
          }),
      )
      .exactOptional(),
    DirectoryType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The type of directory associated with the WorkMail organization.',
          }),
      )
      .exactOptional(),
    DefaultMailDomain: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The default mail domain associated with the organization.' }),
      )
      .exactOptional(),
    CompletedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date at which the organization became usable in the WorkMail context, in UNIX epoch time format.',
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
              '(Optional) The error message indicating if unexpected behavior was encountered with regards to the organization.',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        AmazonResourceNameSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the organization.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeOrganizationResponse' })

export type DescribeOrganizationResponse = z.infer<typeof DescribeOrganizationResponseSchema>

export const DescribeOrganizationRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The identifier for the organization to be described.' }),
    ),
  })
  .meta({ ref: 'DescribeOrganizationRequest' })

export type DescribeOrganizationRequest = z.infer<typeof DescribeOrganizationRequestSchema>

export const BookingOptionsSchema = z
  .object({
    AutoAcceptRequests: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "The resource's ability to automatically reply to requests. If disabled, delegates must be associated to the resource.",
          }),
      )
      .exactOptional(),
    AutoDeclineRecurringRequests: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: "The resource's ability to automatically decline any recurring requests.",
          }),
      )
      .exactOptional(),
    AutoDeclineConflictingRequests: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "The resource's ability to automatically decline any conflicting requests.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'At least one delegate must be associated to the resource to disable automatic replies from the resource.',
  })
  .meta({ ref: 'BookingOptions' })

export type BookingOptions = z.infer<typeof BookingOptionsSchema>

export const DescribeResourceResponseSchema = z
  .object({
    ResourceId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The identifier of the described resource.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(
        EmailAddressSchema,
        z.any().meta({ description: 'The email of the described resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the described resource.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the described resource.' }),
      )
      .exactOptional(),
    BookingOptions: z
      .intersection(
        BookingOptionsSchema,
        z.any().meta({ description: 'The booking options for the described resource.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the resource: enabled (registered to WorkMail), disabled (deregistered or never registered to WorkMail), or deleted.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when a resource was enabled for WorkMail, in UNIX epoch time format.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when a resource was disabled from WorkMail, in UNIX epoch time format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeResourceResponse' })

export type DescribeResourceResponse = z.infer<typeof DescribeResourceResponseSchema>

export const DescribeResourceRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier associated with the organization for which the resource is described.',
        }),
    ),
    ResourceId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier of the resource to be described.' }),
    ),
  })
  .meta({ ref: 'DescribeResourceRequest' })

export type DescribeResourceRequest = z.infer<typeof DescribeResourceRequestSchema>

export const UserRoleSchema = z.enum(['USER', 'RESOURCE', 'SYSTEM_USER']).meta({ ref: 'UserRole' })

export type UserRole = z.infer<typeof UserRoleSchema>

export const DescribeUserResponseSchema = z
  .object({
    UserId: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier for the described user.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(UserNameSchema, z.any().meta({ description: 'The name for the user.' }))
      .exactOptional(),
    Email: z
      .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the user.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The display name of the user.' }))
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of a user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
          }),
      )
      .exactOptional(),
    UserRole: z
      .intersection(
        UserRoleSchema,
        z
          .any()
          .meta({
            description:
              'In certain cases, other entities are modeled as users. If interoperability is enabled, resources are imported into WorkMail as users. Because different WorkMail organizations rely on different directory types, administrators can distinguish between an unregistered user (account is disabled and has a user role) and the directory administrators. The values are USER, RESOURCE, and SYSTEM_USER.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time at which the user was enabled for WorkMailusage, in UNIX epoch time format.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time at which the user was disabled for WorkMail usage, in UNIX epoch time format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeUserResponse' })

export type DescribeUserResponse = z.infer<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the organization under which the user exists.' }),
    ),
    UserId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the user to be described.' }),
    ),
  })
  .meta({ ref: 'DescribeUserRequest' })

export type DescribeUserRequest = z.infer<typeof DescribeUserRequestSchema>

export const DisassociateDelegateFromResourceResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateDelegateFromResourceResponse' })

export type DisassociateDelegateFromResourceResponse = z.infer<
  typeof DisassociateDelegateFromResourceResponseSchema
>

export const DisassociateDelegateFromResourceRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the organization under which the resource exists.',
        }),
    ),
    ResourceId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            "The identifier of the resource from which delegates' set members are removed. ",
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "The identifier for the member (user, group) to be removed from the resource's delegates.",
        }),
    ),
  })
  .meta({ ref: 'DisassociateDelegateFromResourceRequest' })

export type DisassociateDelegateFromResourceRequest = z.infer<
  typeof DisassociateDelegateFromResourceRequestSchema
>

export const DisassociateMemberFromGroupResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateMemberFromGroupResponse' })

export type DisassociateMemberFromGroupResponse = z.infer<
  typeof DisassociateMemberFromGroupResponseSchema
>

export const DisassociateMemberFromGroupRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the organization under which the group exists.' }),
    ),
    GroupId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the group from which members are removed.' }),
    ),
    MemberId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the member to be removed to the group.' }),
    ),
  })
  .meta({ ref: 'DisassociateMemberFromGroupRequest' })

export type DisassociateMemberFromGroupRequest = z.infer<
  typeof DisassociateMemberFromGroupRequestSchema
>

export const AccessControlRuleEffectSchema = z
  .enum(['ALLOW', 'DENY'])
  .meta({ ref: 'AccessControlRuleEffect' })

export type AccessControlRuleEffect = z.infer<typeof AccessControlRuleEffectSchema>

export const AccessControlRuleNameListSchema = z
  .array(AccessControlRuleNameSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'AccessControlRuleNameList' })

export type AccessControlRuleNameList = z.infer<typeof AccessControlRuleNameListSchema>

export const GetAccessControlEffectResponseSchema = z
  .object({
    Effect: z
      .intersection(
        AccessControlRuleEffectSchema,
        z.any().meta({ description: 'The rule effect.' }),
      )
      .exactOptional(),
    MatchedRules: z
      .intersection(
        AccessControlRuleNameListSchema,
        z
          .any()
          .meta({
            description: 'The rules that match the given parameters, resulting in an effect.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAccessControlEffectResponse' })

export type GetAccessControlEffectResponse = z.infer<typeof GetAccessControlEffectResponseSchema>

export const IpAddressSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
  )
  .min(1)
  .max(15)
  .meta({ ref: 'IpAddress' })

export type IpAddress = z.infer<typeof IpAddressSchema>

export const AccessControlRuleActionSchema = z
  .string()
  .regex(/[a-zA-Z]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'AccessControlRuleAction' })

export type AccessControlRuleAction = z.infer<typeof AccessControlRuleActionSchema>

export const GetAccessControlEffectRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The identifier for the organization.' }),
    ),
    IpAddress: z.intersection(IpAddressSchema, z.any().meta({ description: 'The IPv4 address.' })),
    Action: z.intersection(
      AccessControlRuleActionSchema,
      z
        .any()
        .meta({
          description:
            'The access protocol action. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        }),
    ),
    UserId: z
      .intersection(WorkMailIdentifierSchema, z.any().meta({ description: 'The user ID.' }))
      .exactOptional(),
    ImpersonationRoleId: z
      .intersection(
        ImpersonationRoleIdSchema,
        z.any().meta({ description: 'The impersonation role ID.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAccessControlEffectRequest' })

export type GetAccessControlEffectRequest = z.infer<typeof GetAccessControlEffectRequestSchema>

export const FolderNameSchema = z
  .enum(['INBOX', 'DELETED_ITEMS', 'SENT_ITEMS', 'DRAFTS', 'JUNK_EMAIL'])
  .meta({ ref: 'FolderName' })

export type FolderName = z.infer<typeof FolderNameSchema>

export const RetentionActionSchema = z
  .enum(['NONE', 'DELETE', 'PERMANENTLY_DELETE'])
  .meta({ ref: 'RetentionAction' })

export type RetentionAction = z.infer<typeof RetentionActionSchema>

export const RetentionPeriodSchema = z.int().min(1).max(730).meta({ ref: 'RetentionPeriod' })

export type RetentionPeriod = z.infer<typeof RetentionPeriodSchema>

export const FolderConfigurationSchema = z
  .object({
    Name: z.intersection(FolderNameSchema, z.any().meta({ description: 'The folder name.' })),
    Action: z.intersection(
      RetentionActionSchema,
      z
        .any()
        .meta({
          description:
            'The action to take on the folder contents at the end of the folder configuration period.',
        }),
    ),
    Period: z
      .intersection(
        RetentionPeriodSchema,
        z
          .any()
          .meta({
            description: 'The number of days for which the folder-configuration action applies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "The configuration applied to an organization's folders by its retention policy.",
  })
  .meta({ ref: 'FolderConfiguration' })

export type FolderConfiguration = z.infer<typeof FolderConfigurationSchema>

export const FolderConfigurationsSchema = z
  .array(FolderConfigurationSchema)
  .meta({ ref: 'FolderConfigurations' })

export type FolderConfigurations = z.infer<typeof FolderConfigurationsSchema>

export const GetDefaultRetentionPolicyResponseSchema = z
  .object({
    Id: z
      .intersection(ShortStringSchema, z.any().meta({ description: 'The retention policy ID.' }))
      .exactOptional(),
    Name: z
      .intersection(ShortStringSchema, z.any().meta({ description: 'The retention policy name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The retention policy description.' }),
      )
      .exactOptional(),
    FolderConfigurations: z
      .intersection(
        FolderConfigurationsSchema,
        z.any().meta({ description: 'The retention policy folder configurations.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetDefaultRetentionPolicyResponse' })

export type GetDefaultRetentionPolicyResponse = z.infer<
  typeof GetDefaultRetentionPolicyResponseSchema
>

export const GetDefaultRetentionPolicyRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization ID.' }),
    ),
  })
  .meta({ ref: 'GetDefaultRetentionPolicyRequest' })

export type GetDefaultRetentionPolicyRequest = z.infer<
  typeof GetDefaultRetentionPolicyRequestSchema
>

export const GetImpersonationRoleResponseSchema = z
  .object({
    ImpersonationRoleId: z
      .intersection(
        ImpersonationRoleIdSchema,
        z.any().meta({ description: 'The impersonation role ID.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ImpersonationRoleNameSchema,
        z.any().meta({ description: 'The impersonation role name.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ImpersonationRoleTypeSchema,
        z.any().meta({ description: 'The impersonation role type.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ImpersonationRoleDescriptionSchema,
        z.any().meta({ description: 'The impersonation role description.' }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        ImpersonationRuleListSchema,
        z.any().meta({ description: 'The list of rules for the given impersonation role.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the impersonation role was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the impersonation role was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetImpersonationRoleResponse' })

export type GetImpersonationRoleResponse = z.infer<typeof GetImpersonationRoleResponseSchema>

export const GetImpersonationRoleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization from which to retrieve the impersonation role.',
        }),
    ),
    ImpersonationRoleId: z.intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The impersonation role ID to retrieve.' }),
    ),
  })
  .meta({ ref: 'GetImpersonationRoleRequest' })

export type GetImpersonationRoleRequest = z.infer<typeof GetImpersonationRoleRequestSchema>

export const ImpersonationMatchedRuleSchema = z
  .object({
    ImpersonationRuleId: z
      .intersection(
        ImpersonationRuleIdSchema,
        z.any().meta({ description: 'The ID of the rule that matched the input' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ImpersonationRuleNameSchema,
        z.any().meta({ description: 'The name of the rule that matched the input.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The impersonation rule that matched the input.' })
  .meta({ ref: 'ImpersonationMatchedRule' })

export type ImpersonationMatchedRule = z.infer<typeof ImpersonationMatchedRuleSchema>

export const ImpersonationMatchedRuleListSchema = z
  .array(ImpersonationMatchedRuleSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'ImpersonationMatchedRuleList' })

export type ImpersonationMatchedRuleList = z.infer<typeof ImpersonationMatchedRuleListSchema>

export const GetImpersonationRoleEffectResponseSchema = z
  .object({
    Type: z
      .intersection(
        ImpersonationRoleTypeSchema,
        z.any().meta({ description: 'The impersonation role type.' }),
      )
      .exactOptional(),
    Effect: z
      .intersection(
        AccessEffectSchema,
        z
          .any()
          .meta({
            description:
              ' <code/>Effect of the impersonation role on the target user based on its rules. Available effects are <code>ALLOW</code> or <code>DENY</code>.',
          }),
      )
      .exactOptional(),
    MatchedRules: z
      .intersection(
        ImpersonationMatchedRuleListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the rules that match the input and produce the configured effect.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetImpersonationRoleEffectResponse' })

export type GetImpersonationRoleEffectResponse = z.infer<
  typeof GetImpersonationRoleEffectResponseSchema
>

export const GetImpersonationRoleEffectRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization where the impersonation role is defined.',
        }),
    ),
    ImpersonationRoleId: z.intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The impersonation role ID to test.' }),
    ),
    TargetUser: z.intersection(
      EntityIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The WorkMail organization user chosen to test the impersonation role. The following identity formats are available:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({ ref: 'GetImpersonationRoleEffectRequest' })

export type GetImpersonationRoleEffectRequest = z.infer<
  typeof GetImpersonationRoleEffectRequestSchema
>

export const DnsRecordSchema = z
  .object({
    Type: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The RFC 1035 record type. Possible values: <code>CNAME</code>, <code>A</code>, <code>MX</code>.',
          }),
      )
      .exactOptional(),
    Hostname: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The DNS hostname.- For example, <code>domain.example.com</code>.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value returned by the DNS for a query to that hostname and record type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A DNS record uploaded to your DNS provider.' })
  .meta({ ref: 'DnsRecord' })

export type DnsRecord = z.infer<typeof DnsRecordSchema>

export const DnsRecordsSchema = z.array(DnsRecordSchema).meta({ ref: 'DnsRecords' })

export type DnsRecords = z.infer<typeof DnsRecordsSchema>

export const DnsRecordVerificationStatusSchema = z
  .enum(['PENDING', 'VERIFIED', 'FAILED'])
  .meta({ ref: 'DnsRecordVerificationStatus' })

export type DnsRecordVerificationStatus = z.infer<typeof DnsRecordVerificationStatusSchema>

export const GetMailDomainResponseSchema = z
  .object({
    Records: z
      .intersection(
        DnsRecordsSchema,
        z
          .any()
          .meta({
            description:
              'A list of the DNS records that WorkMail recommends adding in your DNS provider for the best user experience. The records configure your domain with DMARC, SPF, DKIM, and direct incoming email traffic to SES. See admin guide for more details.',
          }),
      )
      .exactOptional(),
    IsTestDomain: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the domain is a test domain provided by WorkMail, or a custom domain.',
          }),
      )
      .exactOptional(),
    IsDefault: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the domain is the default domain for your organization.',
          }),
      )
      .exactOptional(),
    OwnershipVerificationStatus: z
      .intersection(
        DnsRecordVerificationStatusSchema,
        z
          .any()
          .meta({ description: ' Indicates the status of the domain ownership verification.' }),
      )
      .exactOptional(),
    DkimVerificationStatus: z
      .intersection(
        DnsRecordVerificationStatusSchema,
        z.any().meta({ description: 'Indicates the status of a DKIM verification.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMailDomainResponse' })

export type GetMailDomainResponse = z.infer<typeof GetMailDomainResponseSchema>

export const GetMailDomainRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The WorkMail organization for which the domain is retrieved.' }),
    ),
    DomainName: z.intersection(
      WorkMailDomainNameSchema,
      z.any().meta({ description: 'The domain from which you want to retrieve details.' }),
    ),
  })
  .meta({ ref: 'GetMailDomainRequest' })

export type GetMailDomainRequest = z.infer<typeof GetMailDomainRequestSchema>

export const MailboxQuotaSchema = z.int().min(1).meta({ ref: 'MailboxQuota' })

export type MailboxQuota = z.infer<typeof MailboxQuotaSchema>

export const MailboxSizeSchema = z.number().min(0).meta({ ref: 'MailboxSize' })

export type MailboxSize = z.infer<typeof MailboxSizeSchema>

export const GetMailboxDetailsResponseSchema = z
  .object({
    MailboxQuota: z
      .intersection(
        MailboxQuotaSchema,
        z
          .any()
          .meta({
            description: 'The maximum allowed mailbox size, in MB, for the specified user.',
          }),
      )
      .exactOptional(),
    MailboxSize: z
      .intersection(
        MailboxSizeSchema,
        z.any().meta({ description: 'The current mailbox size, in MB, for the specified user.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMailboxDetailsResponse' })

export type GetMailboxDetailsResponse = z.infer<typeof GetMailboxDetailsResponseSchema>

export const GetMailboxDetailsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the organization that contains the user whose mailbox details are being requested.',
        }),
    ),
    UserId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the user whose mailbox details are being requested.',
        }),
    ),
  })
  .meta({ ref: 'GetMailboxDetailsRequest' })

export type GetMailboxDetailsRequest = z.infer<typeof GetMailboxDetailsRequestSchema>

export const MobileDeviceAccessMatchedRuleSchema = z
  .object({
    MobileDeviceAccessRuleId: z
      .intersection(
        MobileDeviceAccessRuleIdSchema,
        z.any().meta({ description: 'Identifier of the rule that a simulated user matches.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MobileDeviceAccessRuleNameSchema,
        z.any().meta({ description: 'Name of a rule that a simulated user matches.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The rule that a simulated user matches.' })
  .meta({ ref: 'MobileDeviceAccessMatchedRule' })

export type MobileDeviceAccessMatchedRule = z.infer<typeof MobileDeviceAccessMatchedRuleSchema>

export const MobileDeviceAccessMatchedRuleListSchema = z
  .array(MobileDeviceAccessMatchedRuleSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'MobileDeviceAccessMatchedRuleList' })

export type MobileDeviceAccessMatchedRuleList = z.infer<
  typeof MobileDeviceAccessMatchedRuleListSchema
>

export const GetMobileDeviceAccessEffectResponseSchema = z
  .object({
    Effect: z
      .intersection(
        MobileDeviceAccessRuleEffectSchema,
        z
          .any()
          .meta({
            description:
              'The effect of the simulated access, <code>ALLOW</code> or <code>DENY</code>, after evaluating mobile device access rules in the WorkMail organization for the simulated user parameters.',
          }),
      )
      .exactOptional(),
    MatchedRules: z
      .intersection(
        MobileDeviceAccessMatchedRuleListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the rules which matched the simulated user input and produced the effect.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMobileDeviceAccessEffectResponse' })

export type GetMobileDeviceAccessEffectResponse = z.infer<
  typeof GetMobileDeviceAccessEffectResponseSchema
>

export const GetMobileDeviceAccessEffectRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The WorkMail organization to simulate the access effect for.' }),
    ),
    DeviceType: z
      .intersection(
        DeviceTypeSchema,
        z.any().meta({ description: 'Device type the simulated user will report.' }),
      )
      .exactOptional(),
    DeviceModel: z
      .intersection(
        DeviceModelSchema,
        z.any().meta({ description: 'Device model the simulated user will report.' }),
      )
      .exactOptional(),
    DeviceOperatingSystem: z
      .intersection(
        DeviceOperatingSystemSchema,
        z.any().meta({ description: 'Device operating system the simulated user will report.' }),
      )
      .exactOptional(),
    DeviceUserAgent: z
      .intersection(
        DeviceUserAgentSchema,
        z.any().meta({ description: 'Device user agent the simulated user will report.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMobileDeviceAccessEffectRequest' })

export type GetMobileDeviceAccessEffectRequest = z.infer<
  typeof GetMobileDeviceAccessEffectRequestSchema
>

export const GetMobileDeviceAccessOverrideResponseSchema = z
  .object({
    UserId: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The WorkMail user to which the access override applies.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The device to which the access override applies.' }),
      )
      .exactOptional(),
    Effect: z
      .intersection(
        MobileDeviceAccessRuleEffectSchema,
        z
          .any()
          .meta({
            description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'A description of the override.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the override was first created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the description was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetMobileDeviceAccessOverrideResponse' })

export type GetMobileDeviceAccessOverrideResponse = z.infer<
  typeof GetMobileDeviceAccessOverrideResponseSchema
>

export const GetMobileDeviceAccessOverrideRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization to which you want to apply the override.',
        }),
    ),
    UserId: z.intersection(
      EntityIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>Identifies the WorkMail user for the override. Accepts the following types of user identities: </p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
        }),
    ),
    DeviceId: z.intersection(
      DeviceIdSchema,
      z
        .any()
        .meta({
          description:
            'The mobile device to which the override applies. <code>DeviceId</code> is case insensitive.',
        }),
    ),
  })
  .meta({ ref: 'GetMobileDeviceAccessOverrideRequest' })

export type GetMobileDeviceAccessOverrideRequest = z.infer<
  typeof GetMobileDeviceAccessOverrideRequestSchema
>

export const AccessControlRuleDescriptionSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(0)
  .max(255)
  .meta({ ref: 'AccessControlRuleDescription' })

export type AccessControlRuleDescription = z.infer<typeof AccessControlRuleDescriptionSchema>

export const IpRangeSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\/([0-9]|[12][0-9]|3[0-2])$/,
  )
  .min(1)
  .max(18)
  .meta({ ref: 'IpRange' })

export type IpRange = z.infer<typeof IpRangeSchema>

export const IpRangeListSchema = z
  .array(IpRangeSchema)
  .min(0)
  .max(1024)
  .meta({ ref: 'IpRangeList' })

export type IpRangeList = z.infer<typeof IpRangeListSchema>

export const ActionsListSchema = z
  .array(AccessControlRuleActionSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'ActionsList' })

export type ActionsList = z.infer<typeof ActionsListSchema>

export const UserIdListSchema = z
  .array(WorkMailIdentifierSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'UserIdList' })

export type UserIdList = z.infer<typeof UserIdListSchema>

export const ImpersonationRoleIdListSchema = z
  .array(ImpersonationRoleIdSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'ImpersonationRoleIdList' })

export type ImpersonationRoleIdList = z.infer<typeof ImpersonationRoleIdListSchema>

export const AccessControlRuleSchema = z
  .object({
    Name: z
      .intersection(AccessControlRuleNameSchema, z.any().meta({ description: 'The rule name.' }))
      .exactOptional(),
    Effect: z
      .intersection(
        AccessControlRuleEffectSchema,
        z.any().meta({ description: 'The rule effect.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        AccessControlRuleDescriptionSchema,
        z.any().meta({ description: 'The rule description.' }),
      )
      .exactOptional(),
    IpRanges: z
      .intersection(
        IpRangeListSchema,
        z.any().meta({ description: 'IPv4 CIDR ranges to include in the rule.' }),
      )
      .exactOptional(),
    NotIpRanges: z
      .intersection(
        IpRangeListSchema,
        z.any().meta({ description: 'IPv4 CIDR ranges to exclude from the rule.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionsListSchema,
        z
          .any()
          .meta({
            description:
              'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          }),
      )
      .exactOptional(),
    NotActions: z
      .intersection(
        ActionsListSchema,
        z
          .any()
          .meta({
            description:
              'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          }),
      )
      .exactOptional(),
    UserIds: z
      .intersection(
        UserIdListSchema,
        z.any().meta({ description: 'User IDs to include in the rule.' }),
      )
      .exactOptional(),
    NotUserIds: z
      .intersection(
        UserIdListSchema,
        z.any().meta({ description: 'User IDs to exclude from the rule.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the rule was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the rule was modified.' }),
      )
      .exactOptional(),
    ImpersonationRoleIds: z
      .intersection(
        ImpersonationRoleIdListSchema,
        z.any().meta({ description: 'Impersonation role IDs to include in the rule.' }),
      )
      .exactOptional(),
    NotImpersonationRoleIds: z
      .intersection(
        ImpersonationRoleIdListSchema,
        z.any().meta({ description: 'Impersonation role IDs to exclude from the rule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A rule that controls access to an WorkMail organization.' })
  .meta({ ref: 'AccessControlRule' })

export type AccessControlRule = z.infer<typeof AccessControlRuleSchema>

export const AccessControlRulesListSchema = z
  .array(AccessControlRuleSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'AccessControlRulesList' })

export type AccessControlRulesList = z.infer<typeof AccessControlRulesListSchema>

export const ListAccessControlRulesResponseSchema = z
  .object({
    Rules: z
      .intersection(
        AccessControlRulesListSchema,
        z.any().meta({ description: 'The access control rules.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAccessControlRulesResponse' })

export type ListAccessControlRulesResponse = z.infer<typeof ListAccessControlRulesResponseSchema>

export const ListAccessControlRulesRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The identifier for the organization.' }),
    ),
  })
  .meta({ ref: 'ListAccessControlRulesRequest' })

export type ListAccessControlRulesRequest = z.infer<typeof ListAccessControlRulesRequestSchema>

export const AliasesSchema = z.array(EmailAddressSchema).meta({ ref: 'Aliases' })

export type Aliases = z.infer<typeof AliasesSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\S\s]*|[a-zA-Z0-9\/+=]{1,1024}/)
  .min(1)
  .max(1024)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAliasesResponseSchema = z
  .object({
    Aliases: z
      .intersection(AliasesSchema, z.any().meta({ description: "The entity's paginated aliases." }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAliasesResponse' })

export type ListAliasesResponse = z.infer<typeof ListAliasesResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAliasesRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the organization under which the entity exists.',
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the entity for which to list the aliases.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAliasesRequest' })

export type ListAliasesRequest = z.infer<typeof ListAliasesRequestSchema>

export const AvailabilityProviderTypeSchema = z
  .enum(['EWS', 'LAMBDA'])
  .meta({ ref: 'AvailabilityProviderType' })

export type AvailabilityProviderType = z.infer<typeof AvailabilityProviderTypeSchema>

export const RedactedEwsAvailabilityProviderSchema = z
  .object({
    EwsEndpoint: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: 'The endpoint of the remote EWS server.' }),
      )
      .exactOptional(),
    EwsUsername: z
      .intersection(
        ExternalUserNameSchema,
        z.any().meta({ description: 'The username used to authenticate the remote EWS server.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an EWS based availability provider when returned from the service. It does not contain the password of the endpoint.',
  })
  .meta({ ref: 'RedactedEwsAvailabilityProvider' })

export type RedactedEwsAvailabilityProvider = z.infer<typeof RedactedEwsAvailabilityProviderSchema>

export const AvailabilityConfigurationSchema = z
  .object({
    DomainName: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'Displays the domain to which the provider applies.' }),
      )
      .exactOptional(),
    ProviderType: z
      .intersection(
        AvailabilityProviderTypeSchema,
        z.any().meta({ description: 'Displays the provider type that applies to this domain.' }),
      )
      .exactOptional(),
    EwsProvider: z
      .intersection(
        RedactedEwsAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'If <code>ProviderType</code> is <code>EWS</code>, then this field contains <code>RedactedEwsAvailabilityProvider</code>. Otherwise, it is not required.',
          }),
      )
      .exactOptional(),
    LambdaProvider: z
      .intersection(
        LambdaAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'If ProviderType is <code>LAMBDA</code> then this field contains <code>LambdaAvailabilityProvider</code>. Otherwise, it is not required.',
          }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date and time at which the availability configuration was created.',
          }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time at which the availability configuration was last modified.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
  })
  .meta({ ref: 'AvailabilityConfiguration' })

export type AvailabilityConfiguration = z.infer<typeof AvailabilityConfigurationSchema>

export const AvailabilityConfigurationListSchema = z
  .array(AvailabilityConfigurationSchema)
  .meta({ ref: 'AvailabilityConfigurationList' })

export type AvailabilityConfigurationList = z.infer<typeof AvailabilityConfigurationListSchema>

export const ListAvailabilityConfigurationsResponseSchema = z
  .object({
    AvailabilityConfigurations: z
      .intersection(
        AvailabilityConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              "The list of <code>AvailabilityConfiguration</code>'s that exist for the specified WorkMail organization.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no further results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAvailabilityConfigurationsResponse' })

export type ListAvailabilityConfigurationsResponse = z.infer<
  typeof ListAvailabilityConfigurationsResponseSchema
>

export const ListAvailabilityConfigurationsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not require a token.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAvailabilityConfigurationsRequest' })

export type ListAvailabilityConfigurationsRequest = z.infer<
  typeof ListAvailabilityConfigurationsRequestSchema
>

export const MemberTypeSchema = z.enum(['GROUP', 'USER']).meta({ ref: 'MemberType' })

export type MemberType = z.infer<typeof MemberTypeSchema>

export const MemberSchema = z
  .object({
    Id: z
      .intersection(StringSchema, z.any().meta({ description: 'The identifier of the member.' }))
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the member.' }))
      .exactOptional(),
    Type: z
      .intersection(
        MemberTypeSchema,
        z.any().meta({ description: 'A member can be a user or group.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the member, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the member was enabled for WorkMail use.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the member was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of a user or group.' })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const MembersSchema = z.array(MemberSchema).meta({ ref: 'Members' })

export type Members = z.infer<typeof MembersSchema>

export const ListGroupMembersResponseSchema = z
  .object({
    Members: z
      .intersection(
        MembersSchema,
        z.any().meta({ description: 'The members associated to the group.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupMembersResponse' })

export type ListGroupMembersResponse = z.infer<typeof ListGroupMembersResponseSchema>

export const ListGroupMembersRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the organization under which the group exists.' }),
    ),
    GroupId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the group to which the members (users or groups) are associated.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupMembersRequest' })

export type ListGroupMembersRequest = z.infer<typeof ListGroupMembersRequestSchema>

export const GroupSchema = z
  .object({
    Id: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the group.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the group.' }))
      .exactOptional(),
    Name: z
      .intersection(GroupNameSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the group, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the group was enabled for WorkMail use.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the group was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of an WorkMail group.' })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupsSchema = z.array(GroupSchema).meta({ ref: 'Groups' })

export type Groups = z.infer<typeof GroupsSchema>

export const ListGroupsResponseSchema = z
  .object({
    Groups: z
      .intersection(
        GroupsSchema,
        z.any().meta({ description: 'The overview of groups for an organization.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupsResponse' })

export type ListGroupsResponse = z.infer<typeof ListGroupsResponseSchema>

export const ListGroupsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the organization under which the groups exist.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListGroupsRequest' })

export type ListGroupsRequest = z.infer<typeof ListGroupsRequestSchema>

export const ImpersonationRoleSchema = z
  .object({
    ImpersonationRoleId: z
      .intersection(
        ImpersonationRoleIdSchema,
        z.any().meta({ description: 'The identifier of the impersonation role.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ImpersonationRoleNameSchema,
        z.any().meta({ description: 'The impersonation role name.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ImpersonationRoleTypeSchema,
        z.any().meta({ description: 'The impersonation role type.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the impersonation role was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the impersonation role was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An impersonation role for the given WorkMail organization.' })
  .meta({ ref: 'ImpersonationRole' })

export type ImpersonationRole = z.infer<typeof ImpersonationRoleSchema>

export const ImpersonationRoleListSchema = z
  .array(ImpersonationRoleSchema)
  .min(0)
  .max(20)
  .meta({ ref: 'ImpersonationRoleList' })

export type ImpersonationRoleList = z.infer<typeof ImpersonationRoleListSchema>

export const ListImpersonationRolesResponseSchema = z
  .object({
    Roles: z
      .intersection(
        ImpersonationRoleListSchema,
        z
          .any()
          .meta({
            description: 'The list of impersonation roles under the given WorkMail organization.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to retrieve the next page of results. The value is <code>null</code> when there are no results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListImpersonationRolesResponse' })

export type ListImpersonationRolesResponse = z.infer<typeof ListImpersonationRolesResponseSchema>

export const ListImpersonationRolesRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization to which the listed impersonation roles belong.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "The token used to retrieve the next page of results. The first call doesn't require a token.",
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results returned in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListImpersonationRolesRequest' })

export type ListImpersonationRolesRequest = z.infer<typeof ListImpersonationRolesRequestSchema>

export const MailDomainSummarySchema = z
  .object({
    DomainName: z
      .intersection(DomainNameSchema, z.any().meta({ description: 'The domain name.' }))
      .exactOptional(),
    DefaultDomain: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether the domain is default or not.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data for a given domain.' })
  .meta({ ref: 'MailDomainSummary' })

export type MailDomainSummary = z.infer<typeof MailDomainSummarySchema>

export const MailDomainsSchema = z.array(MailDomainSummarySchema).meta({ ref: 'MailDomains' })

export type MailDomains = z.infer<typeof MailDomainsSchema>

export const ListMailDomainsResponseSchema = z
  .object({
    MailDomains: z
      .intersection(
        MailDomainsSchema,
        z
          .any()
          .meta({
            description:
              "The list of mail domain summaries, specifying domains that exist in the specified WorkMail organization, along with the information about whether the domain is or isn't the default.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The value becomes <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMailDomainsResponse' })

export type ListMailDomainsResponse = z.infer<typeof ListMailDomainsResponseSchema>

export const ListMailDomainsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The WorkMail organization for which to list domains.' }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not require a token.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMailDomainsRequest' })

export type ListMailDomainsRequest = z.infer<typeof ListMailDomainsRequestSchema>

export const MailboxExportJobSchema = z
  .object({
    JobId: z
      .intersection(
        MailboxExportJobIdSchema,
        z.any().meta({ description: 'The identifier of the mailbox export job.' }),
      )
      .exactOptional(),
    EntityId: z
      .intersection(
        WorkMailIdentifierSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the user or resource associated with the mailbox.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The mailbox export job description.' }),
      )
      .exactOptional(),
    S3BucketName: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    S3Path: z
      .intersection(
        S3ObjectKeySchema,
        z
          .any()
          .meta({
            description:
              'The path to the S3 bucket and file that the mailbox export job exports to.',
          }),
      )
      .exactOptional(),
    EstimatedProgress: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The estimated progress of the mailbox export job, in percentage points.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        MailboxExportJobStateSchema,
        z.any().meta({ description: 'The state of the mailbox export job.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The mailbox export job start timestamp.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The mailbox export job end timestamp.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details of a mailbox export job, including the user or resource ID associated with the mailbox and the S3 bucket that the mailbox contents are exported to.',
  })
  .meta({ ref: 'MailboxExportJob' })

export type MailboxExportJob = z.infer<typeof MailboxExportJobSchema>

export const JobsSchema = z.array(MailboxExportJobSchema).meta({ ref: 'Jobs' })

export type Jobs = z.infer<typeof JobsSchema>

export const ListMailboxExportJobsResponseSchema = z
  .object({
    Jobs: z
      .intersection(JobsSchema, z.any().meta({ description: 'The mailbox export job details.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMailboxExportJobsResponse' })

export type ListMailboxExportJobsResponse = z.infer<typeof ListMailboxExportJobsResponseSchema>

export const ListMailboxExportJobsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization ID.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token to use to retrieve the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMailboxExportJobsRequest' })

export type ListMailboxExportJobsRequest = z.infer<typeof ListMailboxExportJobsRequestSchema>

export const PermissionTypeSchema = z
  .enum(['FULL_ACCESS', 'SEND_AS', 'SEND_ON_BEHALF'])
  .meta({ ref: 'PermissionType' })

export type PermissionType = z.infer<typeof PermissionTypeSchema>

export const PermissionValuesSchema = z
  .array(PermissionTypeSchema)
  .meta({ ref: 'PermissionValues' })

export type PermissionValues = z.infer<typeof PermissionValuesSchema>

export const PermissionSchema = z
  .object({
    GranteeId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the user, group, or resource to which the permissions are granted.',
        }),
    ),
    GranteeType: z.intersection(
      MemberTypeSchema,
      z
        .any()
        .meta({ description: 'The type of user, group, or resource referred to in GranteeId.' }),
    ),
    PermissionValues: z.intersection(
      PermissionValuesSchema,
      z
        .any()
        .meta({
          description:
            'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
        }),
    ),
  })
  .meta({
    description:
      'Permission granted to a user, group, or resource to access a certain aspect of another user, group, or resource mailbox.',
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionsSchema = z.array(PermissionSchema).meta({ ref: 'Permissions' })

export type Permissions = z.infer<typeof PermissionsSchema>

export const ListMailboxPermissionsResponseSchema = z
  .object({
    Permissions: z
      .intersection(
        PermissionsSchema,
        z
          .any()
          .meta({ description: 'One page of the user, group, or resource mailbox permissions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMailboxPermissionsResponse' })

export type ListMailboxPermissionsResponse = z.infer<typeof ListMailboxPermissionsResponseSchema>

export const ListMailboxPermissionsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the organization under which the user, group, or resource exists.',
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the user, group, or resource for which to list mailbox permissions.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMailboxPermissionsRequest' })

export type ListMailboxPermissionsRequest = z.infer<typeof ListMailboxPermissionsRequestSchema>

export const MobileDeviceAccessOverrideSchema = z
  .object({
    UserId: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The WorkMail user to which the access override applies.' }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The device to which the override applies.' }),
      )
      .exactOptional(),
    Effect: z
      .intersection(
        MobileDeviceAccessRuleEffectSchema,
        z
          .any()
          .meta({
            description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'A description of the override.' }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the override was first created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date the override was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The override object.' })
  .meta({ ref: 'MobileDeviceAccessOverride' })

export type MobileDeviceAccessOverride = z.infer<typeof MobileDeviceAccessOverrideSchema>

export const MobileDeviceAccessOverridesListSchema = z
  .array(MobileDeviceAccessOverrideSchema)
  .meta({ ref: 'MobileDeviceAccessOverridesList' })

export type MobileDeviceAccessOverridesList = z.infer<typeof MobileDeviceAccessOverridesListSchema>

export const ListMobileDeviceAccessOverridesResponseSchema = z
  .object({
    Overrides: z
      .intersection(
        MobileDeviceAccessOverridesListSchema,
        z
          .any()
          .meta({
            description:
              'The list of mobile device access overrides that exist for the specified WorkMail organization and user.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The value is “null” when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMobileDeviceAccessOverridesResponse' })

export type ListMobileDeviceAccessOverridesResponse = z.infer<
  typeof ListMobileDeviceAccessOverridesResponseSchema
>

export const ListMobileDeviceAccessOverridesRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The WorkMail organization under which to list mobile device access overrides.',
        }),
    ),
    UserId: z
      .intersection(
        EntityIdentifierSchema,
        z
          .any()
          .meta({
            description:
              '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DeviceId: z
      .intersection(
        DeviceIdSchema,
        z.any().meta({ description: 'The mobile device to which the access override applies.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not require a token.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMobileDeviceAccessOverridesRequest' })

export type ListMobileDeviceAccessOverridesRequest = z.infer<
  typeof ListMobileDeviceAccessOverridesRequestSchema
>

export const MobileDeviceAccessRuleSchema = z
  .object({
    MobileDeviceAccessRuleId: z
      .intersection(
        MobileDeviceAccessRuleIdSchema,
        z.any().meta({ description: 'The ID assigned to a mobile access rule.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        MobileDeviceAccessRuleNameSchema,
        z.any().meta({ description: 'The name of a mobile access rule.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'The description of a mobile access rule.' }),
      )
      .exactOptional(),
    Effect: z
      .intersection(
        MobileDeviceAccessRuleEffectSchema,
        z
          .any()
          .meta({
            description:
              'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
          }),
      )
      .exactOptional(),
    DeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z.any().meta({ description: 'Device types that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Device types that a rule <b>will not</b> match. All other device types will match.',
          }),
      )
      .exactOptional(),
    DeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z.any().meta({ description: 'Device models that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z
          .any()
          .meta({
            description:
              'Device models that a rule <b>will not</b> match. All other device models will match.',
          }),
      )
      .exactOptional(),
    DeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z.any().meta({ description: 'Device operating systems that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z
          .any()
          .meta({
            description:
              'Device operating systems that a rule <b>will not</b> match. All other device types will match.',
          }),
      )
      .exactOptional(),
    DeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z.any().meta({ description: 'Device user agents that a rule will match.' }),
      )
      .exactOptional(),
    NotDeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z
          .any()
          .meta({
            description:
              'Device user agents that a rule <b>will not</b> match. All other device user agents will match.',
          }),
      )
      .exactOptional(),
    DateCreated: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time at which an access rule was created.' }),
      )
      .exactOptional(),
    DateModified: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time at which an access rule was modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A rule that controls access to mobile devices for an WorkMail group.' })
  .meta({ ref: 'MobileDeviceAccessRule' })

export type MobileDeviceAccessRule = z.infer<typeof MobileDeviceAccessRuleSchema>

export const MobileDeviceAccessRulesListSchema = z
  .array(MobileDeviceAccessRuleSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'MobileDeviceAccessRulesList' })

export type MobileDeviceAccessRulesList = z.infer<typeof MobileDeviceAccessRulesListSchema>

export const ListMobileDeviceAccessRulesResponseSchema = z
  .object({
    Rules: z
      .intersection(
        MobileDeviceAccessRulesListSchema,
        z
          .any()
          .meta({
            description:
              'The list of mobile device access rules that exist under the specified WorkMail organization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListMobileDeviceAccessRulesResponse' })

export type ListMobileDeviceAccessRulesResponse = z.infer<
  typeof ListMobileDeviceAccessRulesResponseSchema
>

export const ListMobileDeviceAccessRulesRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The WorkMail organization for which to list the rules.' }),
    ),
  })
  .meta({ ref: 'ListMobileDeviceAccessRulesRequest' })

export type ListMobileDeviceAccessRulesRequest = z.infer<
  typeof ListMobileDeviceAccessRulesRequestSchema
>

export const OrganizationSummarySchema = z
  .object({
    OrganizationId: z
      .intersection(
        OrganizationIdSchema,
        z.any().meta({ description: 'The identifier associated with the organization.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        OrganizationNameSchema,
        z.any().meta({ description: 'The alias associated with the organization.' }),
      )
      .exactOptional(),
    DefaultMailDomain: z
      .intersection(
        DomainNameSchema,
        z.any().meta({ description: 'The default email domain associated with the organization.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The error message associated with the organization. It is only present if unexpected behavior has occurred with regards to the organization. It provides insight or solutions regarding unexpected behavior.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The state associated with the organization.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of an organization.' })
  .meta({ ref: 'OrganizationSummary' })

export type OrganizationSummary = z.infer<typeof OrganizationSummarySchema>

export const OrganizationSummariesSchema = z
  .array(OrganizationSummarySchema)
  .meta({ ref: 'OrganizationSummaries' })

export type OrganizationSummaries = z.infer<typeof OrganizationSummariesSchema>

export const ListOrganizationsResponseSchema = z
  .object({
    OrganizationSummaries: z
      .intersection(
        OrganizationSummariesSchema,
        z
          .any()
          .meta({
            description:
              'The overview of owned organizations presented as a list of organization summaries.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListOrganizationsResponse' })

export type ListOrganizationsResponse = z.infer<typeof ListOrganizationsResponseSchema>

export const ListOrganizationsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListOrganizationsRequest' })

export type ListOrganizationsRequest = z.infer<typeof ListOrganizationsRequestSchema>

export const DelegateSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The identifier for the user or group associated as the resource's delegate.",
        }),
    ),
    Type: z.intersection(
      MemberTypeSchema,
      z.any().meta({ description: 'The type of the delegate: user or group.' }),
    ),
  })
  .meta({
    description:
      'The name of the attribute, which is one of the values defined in the UserAttribute enumeration.',
  })
  .meta({ ref: 'Delegate' })

export type Delegate = z.infer<typeof DelegateSchema>

export const ResourceDelegatesSchema = z.array(DelegateSchema).meta({ ref: 'ResourceDelegates' })

export type ResourceDelegates = z.infer<typeof ResourceDelegatesSchema>

export const ListResourceDelegatesResponseSchema = z
  .object({
    Delegates: z
      .intersection(
        ResourceDelegatesSchema,
        z.any().meta({ description: "One page of the resource's delegates." }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token used to paginate through the delegates associated with a resource. While results are still available, it has an associated value. When the last page is reached, the token is empty.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourceDelegatesResponse' })

export type ListResourceDelegatesResponse = z.infer<typeof ListResourceDelegatesResponseSchema>

export const ListResourceDelegatesRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the organization that contains the resource for which delegates are listed.',
        }),
    ),
    ResourceId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier for the resource whose delegates are listed.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token used to paginate through the delegates associated with a resource.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The number of maximum results in a page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourceDelegatesRequest' })

export type ListResourceDelegatesRequest = z.infer<typeof ListResourceDelegatesRequestSchema>

export const ResourceSchema = z
  .object({
    Id: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the resource.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the resource.' }))
      .exactOptional(),
    Name: z
      .intersection(ResourceNameSchema, z.any().meta({ description: 'The name of the resource.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'The type of the resource: equipment or room.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the resource, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the resource was enabled for WorkMail use.',
          }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the resource was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of a resource.' })
  .meta({ ref: 'Resource' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourcesSchema = z.array(ResourceSchema).meta({ ref: 'Resources' })

export type Resources = z.infer<typeof ResourcesSchema>

export const ListResourcesResponseSchema = z
  .object({
    Resources: z
      .intersection(
        ResourcesSchema,
        z.any().meta({ description: "One page of the organization's resource representation." }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              " The token used to paginate through all the organization's resources. While results are still available, it has an associated value. When the last page is reached, the token is empty.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourcesResponse' })

export type ListResourcesResponse = z.infer<typeof ListResourcesResponseSchema>

export const ListResourcesRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier for the organization under which the resources exist.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourcesRequest' })

export type ListResourcesRequest = z.infer<typeof ListResourcesRequestSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'The key of the tag.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'The value of the tag.' })),
  })
  .meta({ description: 'Describes a tag applied to a resource.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(50).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'A list of tag key-value pairs.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The resource ARN.' }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const UserSchema = z
  .object({
    Id: z
      .intersection(
        WorkMailIdentifierSchema,
        z.any().meta({ description: 'The identifier of the user.' }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailAddressSchema, z.any().meta({ description: 'The email of the user.' }))
      .exactOptional(),
    Name: z
      .intersection(UserNameSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(StringSchema, z.any().meta({ description: 'The display name of the user.' }))
      .exactOptional(),
    State: z
      .intersection(
        EntityStateSchema,
        z
          .any()
          .meta({
            description: 'The state of the user, which can be ENABLED, DISABLED, or DELETED.',
          }),
      )
      .exactOptional(),
    UserRole: z
      .intersection(UserRoleSchema, z.any().meta({ description: 'The role of the user.' }))
      .exactOptional(),
    EnabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date indicating when the user was enabled for WorkMail use.' }),
      )
      .exactOptional(),
    DisabledDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The date indicating when the user was disabled from WorkMail use.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The representation of an WorkMail user.' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UsersSchema = z.array(UserSchema).meta({ ref: 'Users' })

export type Users = z.infer<typeof UsersSchema>

export const ListUsersResponseSchema = z
  .object({
    Users: z
      .intersection(
        UsersSchema,
        z.any().meta({ description: 'The overview of users for an organization.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUsersResponse' })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The identifier for the organization under which the users exist.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUsersRequest' })

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const PutAccessControlRuleResponseSchema = z
  .object({})
  .meta({ ref: 'PutAccessControlRuleResponse' })

export type PutAccessControlRuleResponse = z.infer<typeof PutAccessControlRuleResponseSchema>

export const PutAccessControlRuleRequestSchema = z
  .object({
    Name: z.intersection(
      AccessControlRuleNameSchema,
      z.any().meta({ description: 'The rule name.' }),
    ),
    Effect: z.intersection(
      AccessControlRuleEffectSchema,
      z.any().meta({ description: 'The rule effect.' }),
    ),
    Description: z.intersection(
      AccessControlRuleDescriptionSchema,
      z.any().meta({ description: 'The rule description.' }),
    ),
    IpRanges: z
      .intersection(
        IpRangeListSchema,
        z.any().meta({ description: 'IPv4 CIDR ranges to include in the rule.' }),
      )
      .exactOptional(),
    NotIpRanges: z
      .intersection(
        IpRangeListSchema,
        z.any().meta({ description: 'IPv4 CIDR ranges to exclude from the rule.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        ActionsListSchema,
        z
          .any()
          .meta({
            description:
              'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          }),
      )
      .exactOptional(),
    NotActions: z
      .intersection(
        ActionsListSchema,
        z
          .any()
          .meta({
            description:
              'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
          }),
      )
      .exactOptional(),
    UserIds: z
      .intersection(
        UserIdListSchema,
        z.any().meta({ description: 'User IDs to include in the rule.' }),
      )
      .exactOptional(),
    NotUserIds: z
      .intersection(
        UserIdListSchema,
        z.any().meta({ description: 'User IDs to exclude from the rule.' }),
      )
      .exactOptional(),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The identifier of the organization.' }),
    ),
    ImpersonationRoleIds: z
      .intersection(
        ImpersonationRoleIdListSchema,
        z.any().meta({ description: 'Impersonation role IDs to include in the rule.' }),
      )
      .exactOptional(),
    NotImpersonationRoleIds: z
      .intersection(
        ImpersonationRoleIdListSchema,
        z.any().meta({ description: 'Impersonation role IDs to exclude from the rule.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutAccessControlRuleRequest' })

export type PutAccessControlRuleRequest = z.infer<typeof PutAccessControlRuleRequestSchema>

export const PutEmailMonitoringConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'PutEmailMonitoringConfigurationResponse' })

export type PutEmailMonitoringConfigurationResponse = z.infer<
  typeof PutEmailMonitoringConfigurationResponseSchema
>

export const PutEmailMonitoringConfigurationRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the organization for which the email monitoring configuration is set.',
        }),
    ),
    RoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
        }),
    ),
    LogGroupArn: z.intersection(
      LogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
        }),
    ),
  })
  .meta({ ref: 'PutEmailMonitoringConfigurationRequest' })

export type PutEmailMonitoringConfigurationRequest = z.infer<
  typeof PutEmailMonitoringConfigurationRequestSchema
>

export const PutInboundDmarcSettingsResponseSchema = z
  .object({})
  .meta({ ref: 'PutInboundDmarcSettingsResponse' })

export type PutInboundDmarcSettingsResponse = z.infer<typeof PutInboundDmarcSettingsResponseSchema>

export const BooleanObjectSchema = z.boolean().meta({ ref: 'BooleanObject' })

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const PutInboundDmarcSettingsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the organization that you are applying the DMARC policy to.',
        }),
    ),
    Enforced: z.intersection(
      BooleanObjectSchema,
      z.any().meta({ description: "Enforces or suspends a policy after it's applied." }),
    ),
  })
  .meta({ ref: 'PutInboundDmarcSettingsRequest' })

export type PutInboundDmarcSettingsRequest = z.infer<typeof PutInboundDmarcSettingsRequestSchema>

export const PutMailboxPermissionsResponseSchema = z
  .object({})
  .meta({ ref: 'PutMailboxPermissionsResponse' })

export type PutMailboxPermissionsResponse = z.infer<typeof PutMailboxPermissionsResponseSchema>

export const PutMailboxPermissionsRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the organization under which the user, group, or resource exists.',
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the user, group, or resource for which to update mailbox permissions.',
        }),
    ),
    GranteeId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the user, group, or resource to which to grant the permissions.',
        }),
    ),
    PermissionValues: z.intersection(
      PermissionValuesSchema,
      z
        .any()
        .meta({
          description:
            'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
        }),
    ),
  })
  .meta({ ref: 'PutMailboxPermissionsRequest' })

export type PutMailboxPermissionsRequest = z.infer<typeof PutMailboxPermissionsRequestSchema>

export const PutMobileDeviceAccessOverrideResponseSchema = z
  .object({})
  .meta({ ref: 'PutMobileDeviceAccessOverrideResponse' })

export type PutMobileDeviceAccessOverrideResponse = z.infer<
  typeof PutMobileDeviceAccessOverrideResponseSchema
>

export const PutMobileDeviceAccessOverrideRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'Identifies the WorkMail organization for which you create the override.',
        }),
    ),
    UserId: z.intersection(
      EntityIdentifierSchema,
      z
        .any()
        .meta({
          description:
            '<p>The WorkMail user for which you create the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
        }),
    ),
    DeviceId: z.intersection(
      DeviceIdSchema,
      z
        .any()
        .meta({
          description:
            'The mobile device for which you create the override. <code>DeviceId</code> is case insensitive.',
        }),
    ),
    Effect: z.intersection(
      MobileDeviceAccessRuleEffectSchema,
      z
        .any()
        .meta({
          description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
        }),
    ),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'A description of the override.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutMobileDeviceAccessOverrideRequest' })

export type PutMobileDeviceAccessOverrideRequest = z.infer<
  typeof PutMobileDeviceAccessOverrideRequestSchema
>

export const PutRetentionPolicyResponseSchema = z
  .object({})
  .meta({ ref: 'PutRetentionPolicyResponse' })

export type PutRetentionPolicyResponse = z.infer<typeof PutRetentionPolicyResponseSchema>

export const PolicyDescriptionSchema = z
  .string()
  .regex(/[\w\d\s\S\-!?=,.;:'_]+/)
  .max(256)
  .meta({ ref: 'PolicyDescription' })

export type PolicyDescription = z.infer<typeof PolicyDescriptionSchema>

export const PutRetentionPolicyRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The organization ID.' }),
    ),
    Id: z
      .intersection(ShortStringSchema, z.any().meta({ description: 'The retention policy ID.' }))
      .exactOptional(),
    Name: z.intersection(
      ShortStringSchema,
      z.any().meta({ description: 'The retention policy name.' }),
    ),
    Description: z
      .intersection(
        PolicyDescriptionSchema,
        z.any().meta({ description: 'The retention policy description.' }),
      )
      .exactOptional(),
    FolderConfigurations: z.intersection(
      FolderConfigurationsSchema,
      z.any().meta({ description: 'The retention policy folder configurations.' }),
    ),
  })
  .meta({ ref: 'PutRetentionPolicyRequest' })

export type PutRetentionPolicyRequest = z.infer<typeof PutRetentionPolicyRequestSchema>

export const RegisterMailDomainResponseSchema = z
  .object({})
  .meta({ ref: 'RegisterMailDomainResponse' })

export type RegisterMailDomainResponse = z.infer<typeof RegisterMailDomainResponseSchema>

export const RegisterMailDomainRequestSchema = z
  .object({
    ClientToken: z
      .intersection(
        IdempotencyClientTokenSchema,
        z.any().meta({ description: 'Idempotency token used when retrying requests.' }),
      )
      .exactOptional(),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: "The WorkMail organization under which you're creating the domain." }),
    ),
    DomainName: z.intersection(
      WorkMailDomainNameSchema,
      z.any().meta({ description: 'The name of the mail domain to create in WorkMail and SES.' }),
    ),
  })
  .meta({ ref: 'RegisterMailDomainRequest' })

export type RegisterMailDomainRequest = z.infer<typeof RegisterMailDomainRequestSchema>

export const RegisterToWorkMailResponseSchema = z
  .object({})
  .meta({ ref: 'RegisterToWorkMailResponse' })

export type RegisterToWorkMailResponse = z.infer<typeof RegisterToWorkMailResponseSchema>

export const RegisterToWorkMailRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the organization under which the user, group, or resource exists.',
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({ description: 'The identifier for the user, group, or resource to be updated.' }),
    ),
    Email: z.intersection(
      EmailAddressSchema,
      z.any().meta({ description: 'The email for the user, group, or resource to be updated.' }),
    ),
  })
  .meta({ ref: 'RegisterToWorkMailRequest' })

export type RegisterToWorkMailRequest = z.infer<typeof RegisterToWorkMailRequestSchema>

export const EntityAlreadyRegisteredExceptionSchema = z
  .any()
  .meta({ ref: 'EntityAlreadyRegisteredException' })

export type EntityAlreadyRegisteredException = z.infer<
  typeof EntityAlreadyRegisteredExceptionSchema
>

export const ResetPasswordResponseSchema = z.object({}).meta({ ref: 'ResetPasswordResponse' })

export type ResetPasswordResponse = z.infer<typeof ResetPasswordResponseSchema>

export const ResetPasswordRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the organization that contains the user for which the password is reset.',
        }),
    ),
    UserId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The identifier of the user for whom the password is reset.' }),
    ),
    Password: z.intersection(
      PasswordSchema,
      z.any().meta({ description: 'The new password for the user.' }),
    ),
  })
  .meta({ ref: 'ResetPasswordRequest' })

export type ResetPasswordRequest = z.infer<typeof ResetPasswordRequestSchema>

export const StartMailboxExportJobResponseSchema = z
  .object({
    JobId: z
      .intersection(MailboxExportJobIdSchema, z.any().meta({ description: 'The job ID.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartMailboxExportJobResponse' })

export type StartMailboxExportJobResponse = z.infer<typeof StartMailboxExportJobResponseSchema>

export const StartMailboxExportJobRequestSchema = z
  .object({
    ClientToken: z.intersection(
      IdempotencyClientTokenSchema,
      z.any().meta({ description: 'The idempotency token for the client request.' }),
    ),
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The identifier associated with the organization.' }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the user or resource associated with the mailbox.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The mailbox export job description.' }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the S3 bucket.',
        }),
    ),
    KmsKeyArn: z.intersection(
      KmsKeyArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
        }),
    ),
    S3BucketName: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'The name of the S3 bucket.' }),
    ),
    S3Prefix: z.intersection(
      S3ObjectKeySchema,
      z.any().meta({ description: 'The S3 bucket prefix.' }),
    ),
  })
  .meta({ ref: 'StartMailboxExportJobRequest' })

export type StartMailboxExportJobRequest = z.infer<typeof StartMailboxExportJobRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The resource ARN.' }),
    ),
    Tags: z.intersection(TagListSchema, z.any().meta({ description: 'The tag key-value pairs.' })),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const TestAvailabilityConfigurationResponseSchema = z
  .object({
    TestPassed: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Boolean indicating whether the test passed or failed.' }),
      )
      .exactOptional(),
    FailureReason: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'String containing the reason for a failed test if <code>TestPassed</code> is false.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TestAvailabilityConfigurationResponse' })

export type TestAvailabilityConfigurationResponse = z.infer<
  typeof TestAvailabilityConfigurationResponseSchema
>

export const TestAvailabilityConfigurationRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization where the availability provider will be tested.',
        }),
    ),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The domain to which the provider applies. If this field is provided, a stored availability provider associated to this domain name will be tested.',
          }),
      )
      .exactOptional(),
    EwsProvider: EwsAvailabilityProviderSchema.exactOptional(),
    LambdaProvider: LambdaAvailabilityProviderSchema.exactOptional(),
  })
  .meta({ ref: 'TestAvailabilityConfigurationRequest' })

export type TestAvailabilityConfigurationRequest = z.infer<
  typeof TestAvailabilityConfigurationRequestSchema
>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      AmazonResourceNameSchema,
      z.any().meta({ description: 'The resource ARN.' }),
    ),
    TagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAvailabilityConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateAvailabilityConfigurationResponse' })

export type UpdateAvailabilityConfigurationResponse = z.infer<
  typeof UpdateAvailabilityConfigurationResponseSchema
>

export const UpdateAvailabilityConfigurationRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be updated.',
        }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description: 'The domain to which the provider applies the availability configuration.',
        }),
    ),
    EwsProvider: z
      .intersection(
        EwsAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'The EWS availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
          }),
      )
      .exactOptional(),
    LambdaProvider: z
      .intersection(
        LambdaAvailabilityProviderSchema,
        z
          .any()
          .meta({
            description:
              'The Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAvailabilityConfigurationRequest' })

export type UpdateAvailabilityConfigurationRequest = z.infer<
  typeof UpdateAvailabilityConfigurationRequestSchema
>

export const UpdateDefaultMailDomainResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateDefaultMailDomainResponse' })

export type UpdateDefaultMailDomainResponse = z.infer<typeof UpdateDefaultMailDomainResponseSchema>

export const UpdateDefaultMailDomainRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z.any().meta({ description: 'The WorkMail organization for which to list domains.' }),
    ),
    DomainName: z.intersection(
      WorkMailDomainNameSchema,
      z.any().meta({ description: 'The domain name that will become the default domain.' }),
    ),
  })
  .meta({ ref: 'UpdateDefaultMailDomainRequest' })

export type UpdateDefaultMailDomainRequest = z.infer<typeof UpdateDefaultMailDomainRequestSchema>

export const UpdateImpersonationRoleResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateImpersonationRoleResponse' })

export type UpdateImpersonationRoleResponse = z.infer<typeof UpdateImpersonationRoleResponseSchema>

export const UpdateImpersonationRoleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The WorkMail organization that contains the impersonation role to update.',
        }),
    ),
    ImpersonationRoleId: z.intersection(
      ImpersonationRoleIdSchema,
      z.any().meta({ description: 'The ID of the impersonation role to update.' }),
    ),
    Name: z.intersection(
      ImpersonationRoleNameSchema,
      z.any().meta({ description: 'The updated impersonation role name.' }),
    ),
    Type: z.intersection(
      ImpersonationRoleTypeSchema,
      z.any().meta({ description: 'The updated impersonation role type.' }),
    ),
    Description: z
      .intersection(
        ImpersonationRoleDescriptionSchema,
        z.any().meta({ description: 'The updated impersonation role description.' }),
      )
      .exactOptional(),
    Rules: z.intersection(
      ImpersonationRuleListSchema,
      z.any().meta({ description: 'The updated list of rules.' }),
    ),
  })
  .meta({ ref: 'UpdateImpersonationRoleRequest' })

export type UpdateImpersonationRoleRequest = z.infer<typeof UpdateImpersonationRoleRequestSchema>

export const UpdateMailboxQuotaResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateMailboxQuotaResponse' })

export type UpdateMailboxQuotaResponse = z.infer<typeof UpdateMailboxQuotaResponseSchema>

export const UpdateMailboxQuotaRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the organization that contains the user for whom to update the mailbox quota.',
        }),
    ),
    UserId: z.intersection(
      WorkMailIdentifierSchema,
      z
        .any()
        .meta({ description: 'The identifer for the user for whom to update the mailbox quota.' }),
    ),
    MailboxQuota: z.intersection(
      MailboxQuotaSchema,
      z.any().meta({ description: 'The updated mailbox quota, in MB, for the specified user.' }),
    ),
  })
  .meta({ ref: 'UpdateMailboxQuotaRequest' })

export type UpdateMailboxQuotaRequest = z.infer<typeof UpdateMailboxQuotaRequestSchema>

export const UpdateMobileDeviceAccessRuleResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateMobileDeviceAccessRuleResponse' })

export type UpdateMobileDeviceAccessRuleResponse = z.infer<
  typeof UpdateMobileDeviceAccessRuleResponseSchema
>

export const UpdateMobileDeviceAccessRuleRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({ description: 'The WorkMail organization under which the rule will be updated.' }),
    ),
    MobileDeviceAccessRuleId: z.intersection(
      MobileDeviceAccessRuleIdSchema,
      z.any().meta({ description: 'The identifier of the rule to be updated.' }),
    ),
    Name: z.intersection(
      MobileDeviceAccessRuleNameSchema,
      z.any().meta({ description: 'The updated rule name.' }),
    ),
    Description: z
      .intersection(
        MobileDeviceAccessRuleDescriptionSchema,
        z.any().meta({ description: 'The updated rule description.' }),
      )
      .exactOptional(),
    Effect: z.intersection(
      MobileDeviceAccessRuleEffectSchema,
      z
        .any()
        .meta({
          description:
            'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
        }),
    ),
    DeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z.any().meta({ description: 'Device types that the updated rule will match.' }),
      )
      .exactOptional(),
    NotDeviceTypes: z
      .intersection(
        DeviceTypeListSchema,
        z
          .any()
          .meta({
            description:
              'Device types that the updated rule <b>will not</b> match. All other device types will match.',
          }),
      )
      .exactOptional(),
    DeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z.any().meta({ description: 'Device models that the updated rule will match.' }),
      )
      .exactOptional(),
    NotDeviceModels: z
      .intersection(
        DeviceModelListSchema,
        z
          .any()
          .meta({
            description:
              'Device models that the updated rule <b>will not</b> match. All other device models will match.',
          }),
      )
      .exactOptional(),
    DeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z.any().meta({ description: 'Device operating systems that the updated rule will match.' }),
      )
      .exactOptional(),
    NotDeviceOperatingSystems: z
      .intersection(
        DeviceOperatingSystemListSchema,
        z
          .any()
          .meta({
            description:
              'Device operating systems that the updated rule <b>will not</b> match. All other device operating systems will match.',
          }),
      )
      .exactOptional(),
    DeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z.any().meta({ description: 'User agents that the updated rule will match.' }),
      )
      .exactOptional(),
    NotDeviceUserAgents: z
      .intersection(
        DeviceUserAgentListSchema,
        z
          .any()
          .meta({
            description:
              'User agents that the updated rule <b>will not</b> match. All other user agents will match.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateMobileDeviceAccessRuleRequest' })

export type UpdateMobileDeviceAccessRuleRequest = z.infer<
  typeof UpdateMobileDeviceAccessRuleRequestSchema
>

export const UpdatePrimaryEmailAddressResponseSchema = z
  .object({})
  .meta({ ref: 'UpdatePrimaryEmailAddressResponse' })

export type UpdatePrimaryEmailAddressResponse = z.infer<
  typeof UpdatePrimaryEmailAddressResponseSchema
>

export const UpdatePrimaryEmailAddressRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description: 'The organization that contains the user, group, or resource to update.',
        }),
    ),
    EntityId: z.intersection(
      WorkMailIdentifierSchema,
      z.any().meta({ description: 'The user, group, or resource to update.' }),
    ),
    Email: z.intersection(
      EmailAddressSchema,
      z.any().meta({ description: 'The value of the email to be updated as primary.' }),
    ),
  })
  .meta({ ref: 'UpdatePrimaryEmailAddressRequest' })

export type UpdatePrimaryEmailAddressRequest = z.infer<
  typeof UpdatePrimaryEmailAddressRequestSchema
>

export const UpdateResourceResponseSchema = z.object({}).meta({ ref: 'UpdateResourceResponse' })

export type UpdateResourceResponse = z.infer<typeof UpdateResourceResponseSchema>

export const UpdateResourceRequestSchema = z
  .object({
    OrganizationId: z.intersection(
      OrganizationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier associated with the organization for which the resource is updated.',
        }),
    ),
    ResourceId: z.intersection(
      ResourceIdSchema,
      z.any().meta({ description: 'The identifier of the resource to be updated.' }),
    ),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the resource to be updated.' }),
      )
      .exactOptional(),
    BookingOptions: z
      .intersection(
        BookingOptionsSchema,
        z.any().meta({ description: "The resource's booking options to be updated." }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateResourceRequest' })

export type UpdateResourceRequest = z.infer<typeof UpdateResourceRequestSchema>

export const InvalidConfigurationExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidConfigurationException' })

export type InvalidConfigurationException = z.infer<typeof InvalidConfigurationExceptionSchema>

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
