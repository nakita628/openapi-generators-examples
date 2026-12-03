import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AssociateDelegateToResourceResponseSchema = Type.Object(
  {},
  { ref: 'AssociateDelegateToResourceResponse' },
)

export type AssociateDelegateToResourceResponse = Static<
  typeof AssociateDelegateToResourceResponseSchema
>

export const OrganizationIdSchema = Type.String({
  ref: 'OrganizationId',
  pattern: '^m-[0-9a-f]{32}$',
  minLength: 34,
  maxLength: 34,
})

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '^r-[0-9a-f]{32}$',
  minLength: 34,
  maxLength: 34,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const WorkMailIdentifierSchema = Type.String({
  ref: 'WorkMailIdentifier',
  minLength: 12,
  maxLength: 256,
})

export type WorkMailIdentifier = Static<typeof WorkMailIdentifierSchema>

export const AssociateDelegateToResourceRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization under which the resource exists.' }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The resource for which members (users or groups) are associated.' }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The member (user or group) to associate to the resource.' }),
    ]),
  },
  { ref: 'AssociateDelegateToResourceRequest' },
)

export type AssociateDelegateToResourceRequest = Static<
  typeof AssociateDelegateToResourceRequestSchema
>

export const EntityNotFoundExceptionSchema = Type.Any({ ref: 'EntityNotFoundException' })

export type EntityNotFoundException = Static<typeof EntityNotFoundExceptionSchema>

export const EntityStateExceptionSchema = Type.Any({ ref: 'EntityStateException' })

export type EntityStateException = Static<typeof EntityStateExceptionSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const OrganizationNotFoundExceptionSchema = Type.Any({
  ref: 'OrganizationNotFoundException',
})

export type OrganizationNotFoundException = Static<typeof OrganizationNotFoundExceptionSchema>

export const OrganizationStateExceptionSchema = Type.Any({ ref: 'OrganizationStateException' })

export type OrganizationStateException = Static<typeof OrganizationStateExceptionSchema>

export const AssociateMemberToGroupResponseSchema = Type.Object(
  {},
  { ref: 'AssociateMemberToGroupResponse' },
)

export type AssociateMemberToGroupResponse = Static<typeof AssociateMemberToGroupResponseSchema>

export const AssociateMemberToGroupRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization under which the group exists.' }),
    ]),
    GroupId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The group to which the member (user or group) is associated.' }),
    ]),
    MemberId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The member (user or group) to associate to the group.' }),
    ]),
  },
  { ref: 'AssociateMemberToGroupRequest' },
)

export type AssociateMemberToGroupRequest = Static<typeof AssociateMemberToGroupRequestSchema>

export const DirectoryServiceAuthenticationFailedExceptionSchema = Type.Any({
  ref: 'DirectoryServiceAuthenticationFailedException',
})

export type DirectoryServiceAuthenticationFailedException = Static<
  typeof DirectoryServiceAuthenticationFailedExceptionSchema
>

export const DirectoryUnavailableExceptionSchema = Type.Any({
  ref: 'DirectoryUnavailableException',
})

export type DirectoryUnavailableException = Static<typeof DirectoryUnavailableExceptionSchema>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const ImpersonationTokenSchema = Type.String({
  ref: 'ImpersonationToken',
  pattern: '[\\x21-\\x7e]+',
  minLength: 1,
  maxLength: 256,
})

export type ImpersonationToken = Static<typeof ImpersonationTokenSchema>

export const ExpiresInSchema = Type.Integer({ ref: 'ExpiresIn' })

export type ExpiresIn = Static<typeof ExpiresInSchema>

export const AssumeImpersonationRoleResponseSchema = Type.Object(
  {
    Token: Type.Optional(
      Type.Intersect([
        ImpersonationTokenSchema,
        Type.Any({ description: 'The authentication token for the impersonation role.' }),
      ]),
    ),
    ExpiresIn: Type.Optional(
      Type.Intersect([
        ExpiresInSchema,
        Type.Any({ description: "The authentication token's validity, in seconds." }),
      ]),
    ),
  },
  { ref: 'AssumeImpersonationRoleResponse' },
)

export type AssumeImpersonationRoleResponse = Static<typeof AssumeImpersonationRoleResponseSchema>

export const ImpersonationRoleIdSchema = Type.String({
  ref: 'ImpersonationRoleId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type ImpersonationRoleId = Static<typeof ImpersonationRoleIdSchema>

export const AssumeImpersonationRoleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The WorkMail organization under which the impersonation role will be assumed.',
      }),
    ]),
    ImpersonationRoleId: Type.Intersect([
      ImpersonationRoleIdSchema,
      Type.Any({ description: 'The impersonation role ID to assume.' }),
    ]),
  },
  { ref: 'AssumeImpersonationRoleRequest' },
)

export type AssumeImpersonationRoleRequest = Static<typeof AssumeImpersonationRoleRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const CancelMailboxExportJobResponseSchema = Type.Object(
  {},
  { ref: 'CancelMailboxExportJobResponse' },
)

export type CancelMailboxExportJobResponse = Static<typeof CancelMailboxExportJobResponseSchema>

export const IdempotencyClientTokenSchema = Type.String({
  ref: 'IdempotencyClientToken',
  pattern: '[\\x21-\\x7e]+',
  minLength: 1,
  maxLength: 128,
})

export type IdempotencyClientToken = Static<typeof IdempotencyClientTokenSchema>

export const MailboxExportJobIdSchema = Type.String({
  ref: 'MailboxExportJobId',
  pattern: '[A-Za-z0-9-]+',
  minLength: 1,
  maxLength: 63,
})

export type MailboxExportJobId = Static<typeof MailboxExportJobIdSchema>

export const CancelMailboxExportJobRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      IdempotencyClientTokenSchema,
      Type.Any({ description: 'The idempotency token for the client request.' }),
    ]),
    JobId: Type.Intersect([MailboxExportJobIdSchema, Type.Any({ description: 'The job ID.' })]),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization ID.' }),
    ]),
  },
  { ref: 'CancelMailboxExportJobRequest' },
)

export type CancelMailboxExportJobRequest = Static<typeof CancelMailboxExportJobRequestSchema>

export const CreateAliasResponseSchema = Type.Object({}, { ref: 'CreateAliasResponse' })

export type CreateAliasResponse = Static<typeof CreateAliasResponseSchema>

export const EmailAddressSchema = Type.String({
  ref: 'EmailAddress',
  pattern: '[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]+\\.[a-zA-Z-]{2,}',
  minLength: 1,
  maxLength: 254,
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const CreateAliasRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization under which the member (user or group) exists.' }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The member (user or group) to which this alias is added.' }),
    ]),
    Alias: Type.Intersect([
      EmailAddressSchema,
      Type.Any({ description: 'The alias to add to the member set.' }),
    ]),
  },
  { ref: 'CreateAliasRequest' },
)

export type CreateAliasRequest = Static<typeof CreateAliasRequestSchema>

export const EmailAddressInUseExceptionSchema = Type.Any({ ref: 'EmailAddressInUseException' })

export type EmailAddressInUseException = Static<typeof EmailAddressInUseExceptionSchema>

export const MailDomainNotFoundExceptionSchema = Type.Any({ ref: 'MailDomainNotFoundException' })

export type MailDomainNotFoundException = Static<typeof MailDomainNotFoundExceptionSchema>

export const MailDomainStateExceptionSchema = Type.Any({ ref: 'MailDomainStateException' })

export type MailDomainStateException = Static<typeof MailDomainStateExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const CreateAvailabilityConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'CreateAvailabilityConfigurationResponse' },
)

export type CreateAvailabilityConfigurationResponse = Static<
  typeof CreateAvailabilityConfigurationResponseSchema
>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '[a-zA-Z0-9.-]+\\.[a-zA-Z-]{2,}',
  minLength: 3,
  maxLength: 255,
})

export type DomainName = Static<typeof DomainNameSchema>

export const UrlSchema = Type.String({
  ref: 'Url',
  pattern: 'https?://[A-Za-z0-9.-]+(:[0-9]+)?/.*',
  maxLength: 256,
})

export type Url = Static<typeof UrlSchema>

export const ExternalUserNameSchema = Type.String({
  ref: 'ExternalUserName',
  pattern: '[\\u0020-\\u00FF]+',
  maxLength: 256,
})

export type ExternalUserName = Static<typeof ExternalUserNameSchema>

export const PasswordSchema = Type.String({
  ref: 'Password',
  pattern: '[\\u0020-\\u00FF]+',
  maxLength: 256,
})

export type Password = Static<typeof PasswordSchema>

export const EwsAvailabilityProviderSchema = Type.Object(
  {
    EwsEndpoint: Type.Intersect([
      UrlSchema,
      Type.Any({ description: 'The endpoint of the remote EWS server.' }),
    ]),
    EwsUsername: Type.Intersect([
      ExternalUserNameSchema,
      Type.Any({ description: 'The username used to authenticate the remote EWS server.' }),
    ]),
    EwsPassword: Type.Intersect([
      PasswordSchema,
      Type.Any({ description: 'The password used to authenticate the remote EWS server.' }),
    ]),
  },
  {
    ref: 'EwsAvailabilityProvider',
    description:
      'Describes an EWS based availability provider. This is only used as input to the service.',
  },
)

export type EwsAvailabilityProvider = Static<typeof EwsAvailabilityProviderSchema>

export const LambdaArnSchema = Type.String({
  ref: 'LambdaArn',
  pattern:
    'arn:aws:lambda:[a-z]{2}-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9\\-_\\.]+(:(\\$LATEST|[a-zA-Z0-9\\-_]+))?',
  minLength: 49,
  maxLength: 256,
})

export type LambdaArn = Static<typeof LambdaArnSchema>

export const LambdaAvailabilityProviderSchema = Type.Object(
  {
    LambdaArn: Type.Intersect([
      LambdaArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Lambda that acts as the availability provider.',
      }),
    ]),
  },
  {
    ref: 'LambdaAvailabilityProvider',
    description: 'Describes a Lambda based availability provider.',
  },
)

export type LambdaAvailabilityProvider = Static<typeof LambdaAvailabilityProviderSchema>

export const CreateAvailabilityConfigurationRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyClientTokenSchema,
        Type.Any({
          description:
            'An idempotent token that ensures that an API request is executed only once.',
        }),
      ]),
    ),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be created.',
      }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The domain to which the provider applies.' }),
    ]),
    EwsProvider: Type.Optional(
      Type.Intersect([
        EwsAvailabilityProviderSchema,
        Type.Any({
          description:
            'Exchange Web Services (EWS) availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
        }),
      ]),
    ),
    LambdaProvider: Type.Optional(
      Type.Intersect([
        LambdaAvailabilityProviderSchema,
        Type.Any({
          description:
            'Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAvailabilityConfigurationRequest' },
)

export type CreateAvailabilityConfigurationRequest = Static<
  typeof CreateAvailabilityConfigurationRequestSchema
>

export const NameAvailabilityExceptionSchema = Type.Any({ ref: 'NameAvailabilityException' })

export type NameAvailabilityException = Static<typeof NameAvailabilityExceptionSchema>

export const CreateGroupResponseSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The identifier of the group.' }),
      ]),
    ),
  },
  { ref: 'CreateGroupResponse' },
)

export type CreateGroupResponse = Static<typeof CreateGroupResponseSchema>

export const GroupNameSchema = Type.String({
  ref: 'GroupName',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export type GroupName = Static<typeof GroupNameSchema>

export const CreateGroupRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization under which the group is to be created.' }),
    ]),
    Name: Type.Intersect([GroupNameSchema, Type.Any({ description: 'The name of the group.' })]),
  },
  { ref: 'CreateGroupRequest' },
)

export type CreateGroupRequest = Static<typeof CreateGroupRequestSchema>

export const ReservedNameExceptionSchema = Type.Any({ ref: 'ReservedNameException' })

export type ReservedNameException = Static<typeof ReservedNameExceptionSchema>

export const CreateImpersonationRoleResponseSchema = Type.Object(
  {
    ImpersonationRoleId: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdSchema,
        Type.Any({ description: 'The new impersonation role ID.' }),
      ]),
    ),
  },
  { ref: 'CreateImpersonationRoleResponse' },
)

export type CreateImpersonationRoleResponse = Static<typeof CreateImpersonationRoleResponseSchema>

export const ImpersonationRoleNameSchema = Type.String({
  ref: 'ImpersonationRoleName',
  pattern: '[^\\x00-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 64,
})

export type ImpersonationRoleName = Static<typeof ImpersonationRoleNameSchema>

export const ImpersonationRoleTypeSchema = Type.Union(
  [Type.Literal('FULL_ACCESS'), Type.Literal('READ_ONLY')],
  { ref: 'ImpersonationRoleType' },
)

export type ImpersonationRoleType = Static<typeof ImpersonationRoleTypeSchema>

export const ImpersonationRoleDescriptionSchema = Type.String({
  ref: 'ImpersonationRoleDescription',
  pattern: '[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 256,
})

export type ImpersonationRoleDescription = Static<typeof ImpersonationRoleDescriptionSchema>

export const ImpersonationRuleIdSchema = Type.String({
  ref: 'ImpersonationRuleId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type ImpersonationRuleId = Static<typeof ImpersonationRuleIdSchema>

export const ImpersonationRuleNameSchema = Type.String({
  ref: 'ImpersonationRuleName',
  pattern: '[^\\x00-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 64,
})

export type ImpersonationRuleName = Static<typeof ImpersonationRuleNameSchema>

export const ImpersonationRuleDescriptionSchema = Type.String({
  ref: 'ImpersonationRuleDescription',
  pattern: '[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F\\x3C\\x3E\\x5C]+',
  minLength: 1,
  maxLength: 256,
})

export type ImpersonationRuleDescription = Static<typeof ImpersonationRuleDescriptionSchema>

export const AccessEffectSchema = Type.Union([Type.Literal('ALLOW'), Type.Literal('DENY')], {
  ref: 'AccessEffect',
})

export type AccessEffect = Static<typeof AccessEffectSchema>

export const EntityIdentifierSchema = Type.String({
  ref: 'EntityIdentifier',
  pattern: '[a-zA-Z0-9._%+@-]+',
  minLength: 1,
  maxLength: 256,
})

export type EntityIdentifier = Static<typeof EntityIdentifierSchema>

export const TargetUsersSchema = Type.Array(EntityIdentifierSchema, {
  ref: 'TargetUsers',
  minItems: 1,
  maxItems: 10,
})

export type TargetUsers = Static<typeof TargetUsersSchema>

export const ImpersonationRuleSchema = Type.Object(
  {
    ImpersonationRuleId: Type.Intersect([
      ImpersonationRuleIdSchema,
      Type.Any({ description: 'The identifier of the rule.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([ImpersonationRuleNameSchema, Type.Any({ description: 'The rule name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ImpersonationRuleDescriptionSchema,
        Type.Any({ description: 'The rule description.' }),
      ]),
    ),
    Effect: Type.Intersect([
      AccessEffectSchema,
      Type.Any({
        description:
          'The effect of the rule when it matches the input. Allowed effect values are <code>ALLOW</code> or <code>DENY</code>.',
      }),
    ]),
    TargetUsers: Type.Optional(
      Type.Intersect([
        TargetUsersSchema,
        Type.Any({ description: 'A list of user IDs that match the rule.' }),
      ]),
    ),
    NotTargetUsers: Type.Optional(
      Type.Intersect([
        TargetUsersSchema,
        Type.Any({ description: "A list of user IDs that don't match the rule." }),
      ]),
    ),
  },
  { ref: 'ImpersonationRule', description: 'The rules for the given impersonation role.' },
)

export type ImpersonationRule = Static<typeof ImpersonationRuleSchema>

export const ImpersonationRuleListSchema = Type.Array(ImpersonationRuleSchema, {
  ref: 'ImpersonationRuleList',
  minItems: 0,
  maxItems: 10,
})

export type ImpersonationRuleList = Static<typeof ImpersonationRuleListSchema>

export const CreateImpersonationRoleRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyClientTokenSchema,
        Type.Any({ description: 'The idempotency token for the client request.' }),
      ]),
    ),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization to create the new impersonation role within.',
      }),
    ]),
    Name: Type.Intersect([
      ImpersonationRoleNameSchema,
      Type.Any({ description: 'The name of the new impersonation role.' }),
    ]),
    Type: Type.Intersect([
      ImpersonationRoleTypeSchema,
      Type.Any({
        description:
          "The impersonation role's type. The available impersonation role types are <code>READ_ONLY</code> or <code>FULL_ACCESS</code>.",
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ImpersonationRoleDescriptionSchema,
        Type.Any({ description: 'The description of the new impersonation role.' }),
      ]),
    ),
    Rules: Type.Intersect([
      ImpersonationRuleListSchema,
      Type.Any({ description: 'The list of rules for the impersonation role.' }),
    ]),
  },
  { ref: 'CreateImpersonationRoleRequest' },
)

export type CreateImpersonationRoleRequest = Static<typeof CreateImpersonationRoleRequestSchema>

export const MobileDeviceAccessRuleIdSchema = Type.String({
  ref: 'MobileDeviceAccessRuleId',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type MobileDeviceAccessRuleId = Static<typeof MobileDeviceAccessRuleIdSchema>

export const CreateMobileDeviceAccessRuleResponseSchema = Type.Object(
  {
    MobileDeviceAccessRuleId: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleIdSchema,
        Type.Any({
          description: 'The identifier for the newly created mobile device access rule.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMobileDeviceAccessRuleResponse' },
)

export type CreateMobileDeviceAccessRuleResponse = Static<
  typeof CreateMobileDeviceAccessRuleResponseSchema
>

export const MobileDeviceAccessRuleNameSchema = Type.String({
  ref: 'MobileDeviceAccessRuleName',
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 64,
})

export type MobileDeviceAccessRuleName = Static<typeof MobileDeviceAccessRuleNameSchema>

export const MobileDeviceAccessRuleDescriptionSchema = Type.String({
  ref: 'MobileDeviceAccessRuleDescription',
  pattern: '[\\S\\s]+',
  minLength: 1,
  maxLength: 256,
})

export type MobileDeviceAccessRuleDescription = Static<
  typeof MobileDeviceAccessRuleDescriptionSchema
>

export const MobileDeviceAccessRuleEffectSchema = Type.Union(
  [Type.Literal('ALLOW'), Type.Literal('DENY')],
  { ref: 'MobileDeviceAccessRuleEffect' },
)

export type MobileDeviceAccessRuleEffect = Static<typeof MobileDeviceAccessRuleEffectSchema>

export const DeviceTypeSchema = Type.String({
  ref: 'DeviceType',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export type DeviceType = Static<typeof DeviceTypeSchema>

export const DeviceTypeListSchema = Type.Array(DeviceTypeSchema, {
  ref: 'DeviceTypeList',
  minItems: 1,
  maxItems: 10,
})

export type DeviceTypeList = Static<typeof DeviceTypeListSchema>

export const DeviceModelSchema = Type.String({
  ref: 'DeviceModel',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export type DeviceModel = Static<typeof DeviceModelSchema>

export const DeviceModelListSchema = Type.Array(DeviceModelSchema, {
  ref: 'DeviceModelList',
  minItems: 1,
  maxItems: 10,
})

export type DeviceModelList = Static<typeof DeviceModelListSchema>

export const DeviceOperatingSystemSchema = Type.String({
  ref: 'DeviceOperatingSystem',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export type DeviceOperatingSystem = Static<typeof DeviceOperatingSystemSchema>

export const DeviceOperatingSystemListSchema = Type.Array(DeviceOperatingSystemSchema, {
  ref: 'DeviceOperatingSystemList',
  minItems: 1,
  maxItems: 10,
})

export type DeviceOperatingSystemList = Static<typeof DeviceOperatingSystemListSchema>

export const DeviceUserAgentSchema = Type.String({
  ref: 'DeviceUserAgent',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 1,
  maxLength: 256,
})

export type DeviceUserAgent = Static<typeof DeviceUserAgentSchema>

export const DeviceUserAgentListSchema = Type.Array(DeviceUserAgentSchema, {
  ref: 'DeviceUserAgentList',
  minItems: 1,
  maxItems: 10,
})

export type DeviceUserAgentList = Static<typeof DeviceUserAgentListSchema>

export const CreateMobileDeviceAccessRuleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization under which the rule will be created.' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyClientTokenSchema,
        Type.Any({ description: 'The idempotency token for the client request.' }),
      ]),
    ),
    Name: Type.Intersect([
      MobileDeviceAccessRuleNameSchema,
      Type.Any({ description: 'The rule name.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        Type.Any({ description: 'The rule description.' }),
      ]),
    ),
    Effect: Type.Intersect([
      MobileDeviceAccessRuleEffectSchema,
      Type.Any({
        description:
          'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
      }),
    ]),
    DeviceTypes: Type.Optional(
      Type.Intersect([
        DeviceTypeListSchema,
        Type.Any({ description: 'Device types that the rule will match.' }),
      ]),
    ),
    NotDeviceTypes: Type.Optional(
      Type.Intersect([
        DeviceTypeListSchema,
        Type.Any({
          description:
            'Device types that the rule <b>will not</b> match. All other device types will match.',
        }),
      ]),
    ),
    DeviceModels: Type.Optional(
      Type.Intersect([
        DeviceModelListSchema,
        Type.Any({ description: 'Device models that the rule will match.' }),
      ]),
    ),
    NotDeviceModels: Type.Optional(
      Type.Intersect([
        DeviceModelListSchema,
        Type.Any({
          description:
            'Device models that the rule <b>will not</b> match. All other device models will match.',
        }),
      ]),
    ),
    DeviceOperatingSystems: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemListSchema,
        Type.Any({ description: 'Device operating systems that the rule will match.' }),
      ]),
    ),
    NotDeviceOperatingSystems: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemListSchema,
        Type.Any({
          description:
            'Device operating systems that the rule <b>will not</b> match. All other device operating systems will match.',
        }),
      ]),
    ),
    DeviceUserAgents: Type.Optional(
      Type.Intersect([
        DeviceUserAgentListSchema,
        Type.Any({ description: 'Device user agents that the rule will match.' }),
      ]),
    ),
    NotDeviceUserAgents: Type.Optional(
      Type.Intersect([
        DeviceUserAgentListSchema,
        Type.Any({
          description:
            'Device user agents that the rule <b>will not</b> match. All other device user agents will match.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMobileDeviceAccessRuleRequest' },
)

export type CreateMobileDeviceAccessRuleRequest = Static<
  typeof CreateMobileDeviceAccessRuleRequestSchema
>

export const CreateOrganizationResponseSchema = Type.Object(
  {
    OrganizationId: Type.Optional(
      Type.Intersect([OrganizationIdSchema, Type.Any({ description: 'The organization ID.' })]),
    ),
  },
  { ref: 'CreateOrganizationResponse' },
)

export type CreateOrganizationResponse = Static<typeof CreateOrganizationResponseSchema>

export const DirectoryIdSchema = Type.String({
  ref: 'DirectoryId',
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export type DirectoryId = Static<typeof DirectoryIdSchema>

export const OrganizationNameSchema = Type.String({
  ref: 'OrganizationName',
  pattern: '^(?!d-)([\\da-zA-Z]+)([-][\\da-zA-Z]+)*',
  minLength: 1,
  maxLength: 62,
})

export type OrganizationName = Static<typeof OrganizationNameSchema>

export const HostedZoneIdSchema = Type.String({
  ref: 'HostedZoneId',
  pattern: '[\\S\\s]*',
  minLength: 1,
  maxLength: 32,
})

export type HostedZoneId = Static<typeof HostedZoneIdSchema>

export const DomainSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The fully qualified domain name.' }),
      ]),
    ),
    HostedZoneId: Type.Optional(
      Type.Intersect([
        HostedZoneIdSchema,
        Type.Any({
          description:
            'The hosted zone ID for a domain hosted in Route 53. Required when configuring a domain hosted in Route 53.',
        }),
      ]),
    ),
  },
  {
    ref: 'Domain',
    description:
      '<p>The domain to associate with an WorkMail organization.</p> <p>When you configure a domain hosted in Amazon Route 53 (Route 53), all recommended DNS records are added to the organization when you create it. For more information, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html">Adding a domain</a> in the <i>WorkMail Administrator Guide</i>.</p>',
  },
)

export type Domain = Static<typeof DomainSchema>

export const DomainsSchema = Type.Array(DomainSchema, { ref: 'Domains', minItems: 0, maxItems: 5 })

export type Domains = Static<typeof DomainsSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern: 'arn:aws:kms:[a-z0-9-]*:[a-z0-9-]+:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}',
  minLength: 20,
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CreateOrganizationRequestSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The AWS Directory Service directory ID.' }),
      ]),
    ),
    Alias: Type.Intersect([
      OrganizationNameSchema,
      Type.Any({ description: 'The organization alias.' }),
    ]),
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyClientTokenSchema,
        Type.Any({ description: 'The idempotency token associated with the request.' }),
      ]),
    ),
    Domains: Type.Optional(
      Type.Intersect([
        DomainsSchema,
        Type.Any({ description: 'The email domains to associate with the organization.' }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of a customer managed key from AWS KMS.',
        }),
      ]),
    ),
    EnableInteroperability: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'When <code>true</code>, allows organization interoperability between WorkMail and Microsoft Exchange. If <code>true</code>, you must include a AD Connector directory ID in the request.',
        }),
      ]),
    ),
  },
  { ref: 'CreateOrganizationRequest' },
)

export type CreateOrganizationRequest = Static<typeof CreateOrganizationRequestSchema>

export const DirectoryInUseExceptionSchema = Type.Any({ ref: 'DirectoryInUseException' })

export type DirectoryInUseException = Static<typeof DirectoryInUseExceptionSchema>

export const CreateResourceResponseSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The identifier of the new resource.' }),
      ]),
    ),
  },
  { ref: 'CreateResourceResponse' },
)

export type CreateResourceResponse = Static<typeof CreateResourceResponseSchema>

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '[\\w\\-.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z0-9-]{2,})?',
  minLength: 1,
  maxLength: 20,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const ResourceTypeSchema = Type.Union([Type.Literal('ROOM'), Type.Literal('EQUIPMENT')], {
  ref: 'ResourceType',
})

export type ResourceType = Static<typeof ResourceTypeSchema>

export const CreateResourceRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier associated with the organization for which the resource is created.',
      }),
    ]),
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the new resource.' }),
    ]),
    Type: Type.Intersect([
      ResourceTypeSchema,
      Type.Any({
        description:
          'The type of the new resource. The available types are <code>equipment</code> and <code>room</code>.',
      }),
    ]),
  },
  { ref: 'CreateResourceRequest' },
)

export type CreateResourceRequest = Static<typeof CreateResourceRequestSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The identifier for the new user.' }),
      ]),
    ),
  },
  { ref: 'CreateUserResponse' },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const UserNameSchema = Type.String({
  ref: 'UserName',
  pattern: '[\\w\\-.]+(@[a-zA-Z0-9.\\-]+\\.[a-zA-Z0-9-]{2,})?',
  minLength: 1,
  maxLength: 64,
})

export type UserName = Static<typeof UserNameSchema>

export const StringSchema = Type.String({ ref: 'String', maxLength: 256 })

export type String = Static<typeof StringSchema>

export const CreateUserRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier of the organization for which the user is created.',
      }),
    ]),
    Name: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          'The name for the new user. WorkMail directory user names have a maximum length of 64. All others have a maximum length of 20.',
      }),
    ]),
    DisplayName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The display name for the new user.' }),
    ]),
    Password: Type.Intersect([
      PasswordSchema,
      Type.Any({ description: 'The password for the new user.' }),
    ]),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const InvalidPasswordExceptionSchema = Type.Any({ ref: 'InvalidPasswordException' })

export type InvalidPasswordException = Static<typeof InvalidPasswordExceptionSchema>

export const DeleteAccessControlRuleResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAccessControlRuleResponse' },
)

export type DeleteAccessControlRuleResponse = Static<typeof DeleteAccessControlRuleResponseSchema>

export const AccessControlRuleNameSchema = Type.String({
  ref: 'AccessControlRuleName',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type AccessControlRuleName = Static<typeof AccessControlRuleNameSchema>

export const DeleteAccessControlRuleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier for the organization.' }),
    ]),
    Name: Type.Intersect([
      AccessControlRuleNameSchema,
      Type.Any({ description: 'The name of the access control rule.' }),
    ]),
  },
  { ref: 'DeleteAccessControlRuleRequest' },
)

export type DeleteAccessControlRuleRequest = Static<typeof DeleteAccessControlRuleRequestSchema>

export const DeleteAliasResponseSchema = Type.Object({}, { ref: 'DeleteAliasResponse' })

export type DeleteAliasResponse = Static<typeof DeleteAliasResponseSchema>

export const DeleteAliasRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier for the organization under which the user exists.' }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          'The identifier for the member (user or group) from which to have the aliases removed.',
      }),
    ]),
    Alias: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description:
          "The aliases to be removed from the user's set of aliases. Duplicate entries in the list are collapsed into single entries (the list is transformed into a set).",
      }),
    ]),
  },
  { ref: 'DeleteAliasRequest' },
)

export type DeleteAliasRequest = Static<typeof DeleteAliasRequestSchema>

export const DeleteAvailabilityConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAvailabilityConfigurationResponse' },
)

export type DeleteAvailabilityConfigurationResponse = Static<
  typeof DeleteAvailabilityConfigurationResponseSchema
>

export const DeleteAvailabilityConfigurationRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be deleted.',
      }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The domain for which the <code>AvailabilityConfiguration</code> will be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteAvailabilityConfigurationRequest' },
)

export type DeleteAvailabilityConfigurationRequest = Static<
  typeof DeleteAvailabilityConfigurationRequestSchema
>

export const DeleteEmailMonitoringConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteEmailMonitoringConfigurationResponse' },
)

export type DeleteEmailMonitoringConfigurationResponse = Static<
  typeof DeleteEmailMonitoringConfigurationResponseSchema
>

export const DeleteEmailMonitoringConfigurationRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The ID of the organization from which the email monitoring configuration is deleted.',
      }),
    ]),
  },
  { ref: 'DeleteEmailMonitoringConfigurationRequest' },
)

export type DeleteEmailMonitoringConfigurationRequest = Static<
  typeof DeleteEmailMonitoringConfigurationRequestSchema
>

export const DeleteGroupResponseSchema = Type.Object({}, { ref: 'DeleteGroupResponse' })

export type DeleteGroupResponse = Static<typeof DeleteGroupResponseSchema>

export const DeleteGroupRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization that contains the group.' }),
    ]),
    GroupId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier of the group to be deleted.' }),
    ]),
  },
  { ref: 'DeleteGroupRequest' },
)

export type DeleteGroupRequest = Static<typeof DeleteGroupRequestSchema>

export const DeleteImpersonationRoleResponseSchema = Type.Object(
  {},
  { ref: 'DeleteImpersonationRoleResponse' },
)

export type DeleteImpersonationRoleResponse = Static<typeof DeleteImpersonationRoleResponseSchema>

export const DeleteImpersonationRoleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization from which to delete the impersonation role.',
      }),
    ]),
    ImpersonationRoleId: Type.Intersect([
      ImpersonationRoleIdSchema,
      Type.Any({ description: 'The ID of the impersonation role to delete.' }),
    ]),
  },
  { ref: 'DeleteImpersonationRoleRequest' },
)

export type DeleteImpersonationRoleRequest = Static<typeof DeleteImpersonationRoleRequestSchema>

export const DeleteMailboxPermissionsResponseSchema = Type.Object(
  {},
  { ref: 'DeleteMailboxPermissionsResponse' },
)

export type DeleteMailboxPermissionsResponse = Static<typeof DeleteMailboxPermissionsResponseSchema>

export const DeleteMailboxPermissionsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier of the organization under which the member (user or group) exists.',
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description: 'The identifier of the member (user or group) that owns the mailbox.',
      }),
    ]),
    GranteeId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          'The identifier of the member (user or group) for which to delete granted permissions.',
      }),
    ]),
  },
  { ref: 'DeleteMailboxPermissionsRequest' },
)

export type DeleteMailboxPermissionsRequest = Static<typeof DeleteMailboxPermissionsRequestSchema>

export const DeleteMobileDeviceAccessOverrideResponseSchema = Type.Object(
  {},
  { ref: 'DeleteMobileDeviceAccessOverrideResponse' },
)

export type DeleteMobileDeviceAccessOverrideResponse = Static<
  typeof DeleteMobileDeviceAccessOverrideResponseSchema
>

export const DeviceIdSchema = Type.String({
  ref: 'DeviceId',
  pattern: '[A-Za-z0-9]+',
  minLength: 1,
  maxLength: 32,
})

export type DeviceId = Static<typeof DeviceIdSchema>

export const DeleteMobileDeviceAccessOverrideRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization for which the access override will be deleted.',
      }),
    ]),
    UserId: Type.Intersect([
      EntityIdentifierSchema,
      Type.Any({
        description:
          '<p>The WorkMail user for which you want to delete the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
    ]),
    DeviceId: Type.Intersect([
      DeviceIdSchema,
      Type.Any({
        description:
          'The mobile device for which you delete the override. <code>DeviceId</code> is case insensitive.',
      }),
    ]),
  },
  { ref: 'DeleteMobileDeviceAccessOverrideRequest' },
)

export type DeleteMobileDeviceAccessOverrideRequest = Static<
  typeof DeleteMobileDeviceAccessOverrideRequestSchema
>

export const DeleteMobileDeviceAccessRuleResponseSchema = Type.Object(
  {},
  { ref: 'DeleteMobileDeviceAccessRuleResponse' },
)

export type DeleteMobileDeviceAccessRuleResponse = Static<
  typeof DeleteMobileDeviceAccessRuleResponseSchema
>

export const DeleteMobileDeviceAccessRuleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization under which the rule will be deleted.' }),
    ]),
    MobileDeviceAccessRuleId: Type.Intersect([
      MobileDeviceAccessRuleIdSchema,
      Type.Any({ description: 'The identifier of the rule to be deleted.' }),
    ]),
  },
  { ref: 'DeleteMobileDeviceAccessRuleRequest' },
)

export type DeleteMobileDeviceAccessRuleRequest = Static<
  typeof DeleteMobileDeviceAccessRuleRequestSchema
>

export const DeleteOrganizationResponseSchema = Type.Object(
  {
    OrganizationId: Type.Optional(
      Type.Intersect([OrganizationIdSchema, Type.Any({ description: 'The organization ID.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The state of the organization.' })]),
    ),
  },
  { ref: 'DeleteOrganizationResponse' },
)

export type DeleteOrganizationResponse = Static<typeof DeleteOrganizationResponseSchema>

export const DeleteOrganizationRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyClientTokenSchema,
        Type.Any({ description: 'The idempotency token associated with the request.' }),
      ]),
    ),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization ID.' }),
    ]),
    DeleteDirectory: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'If true, deletes the AWS Directory Service directory associated with the organization.',
      }),
    ]),
  },
  { ref: 'DeleteOrganizationRequest' },
)

export type DeleteOrganizationRequest = Static<typeof DeleteOrganizationRequestSchema>

export const DeleteResourceResponseSchema = Type.Object({}, { ref: 'DeleteResourceResponse' })

export type DeleteResourceResponse = Static<typeof DeleteResourceResponseSchema>

export const DeleteResourceRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier associated with the organization from which the resource is deleted.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier of the resource to be deleted.' }),
    ]),
  },
  { ref: 'DeleteResourceRequest' },
)

export type DeleteResourceRequest = Static<typeof DeleteResourceRequestSchema>

export const DeleteRetentionPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteRetentionPolicyResponse' },
)

export type DeleteRetentionPolicyResponse = Static<typeof DeleteRetentionPolicyResponseSchema>

export const ShortStringSchema = Type.String({
  ref: 'ShortString',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 64,
})

export type ShortString = Static<typeof ShortStringSchema>

export const DeleteRetentionPolicyRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization ID.' }),
    ]),
    Id: Type.Intersect([ShortStringSchema, Type.Any({ description: 'The retention policy ID.' })]),
  },
  { ref: 'DeleteRetentionPolicyRequest' },
)

export type DeleteRetentionPolicyRequest = Static<typeof DeleteRetentionPolicyRequestSchema>

export const DeleteUserResponseSchema = Type.Object({}, { ref: 'DeleteUserResponse' })

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

export const DeleteUserRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization that contains the user to be deleted.' }),
    ]),
    UserId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier of the user to be deleted.' }),
    ]),
  },
  { ref: 'DeleteUserRequest' },
)

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const DeregisterFromWorkMailResponseSchema = Type.Object(
  {},
  { ref: 'DeregisterFromWorkMailResponse' },
)

export type DeregisterFromWorkMailResponse = Static<typeof DeregisterFromWorkMailResponseSchema>

export const DeregisterFromWorkMailRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the WorkMail entity exists.',
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the member (user or group) to be updated.' }),
    ]),
  },
  { ref: 'DeregisterFromWorkMailRequest' },
)

export type DeregisterFromWorkMailRequest = Static<typeof DeregisterFromWorkMailRequestSchema>

export const DeregisterMailDomainResponseSchema = Type.Object(
  {},
  { ref: 'DeregisterMailDomainResponse' },
)

export type DeregisterMailDomainResponse = Static<typeof DeregisterMailDomainResponseSchema>

export const WorkMailDomainNameSchema = Type.String({
  ref: 'WorkMailDomainName',
  pattern: '[a-zA-Z0-9.-]+\\.[a-zA-Z-]{2,}',
  minLength: 3,
  maxLength: 209,
})

export type WorkMailDomainName = Static<typeof WorkMailDomainNameSchema>

export const DeregisterMailDomainRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization for which the domain will be deregistered.',
      }),
    ]),
    DomainName: Type.Intersect([
      WorkMailDomainNameSchema,
      Type.Any({ description: 'The domain to deregister in WorkMail and SES.' }),
    ]),
  },
  { ref: 'DeregisterMailDomainRequest' },
)

export type DeregisterMailDomainRequest = Static<typeof DeregisterMailDomainRequestSchema>

export const MailDomainInUseExceptionSchema = Type.Any({ ref: 'MailDomainInUseException' })

export type MailDomainInUseException = Static<typeof MailDomainInUseExceptionSchema>

export const InvalidCustomSesConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidCustomSesConfigurationException',
})

export type InvalidCustomSesConfigurationException = Static<
  typeof InvalidCustomSesConfigurationExceptionSchema
>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 20, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const LogGroupArnSchema = Type.String({
  ref: 'LogGroupArn',
  pattern: 'arn:aws:logs:[a-z\\-0-9]*:[0-9]{12}:log-group:([\\.\\-_/#A-Za-z0-9]+):\\*$',
  minLength: 47,
  maxLength: 562,
})

export type LogGroupArn = Static<typeof LogGroupArnSchema>

export const DescribeEmailMonitoringConfigurationResponseSchema = Type.Object(
  {
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
        }),
      ]),
    ),
    LogGroupArn: Type.Optional(
      Type.Intersect([
        LogGroupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEmailMonitoringConfigurationResponse' },
)

export type DescribeEmailMonitoringConfigurationResponse = Static<
  typeof DescribeEmailMonitoringConfigurationResponseSchema
>

export const DescribeEmailMonitoringConfigurationRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The ID of the organization for which the email monitoring configuration is described.',
      }),
    ]),
  },
  { ref: 'DescribeEmailMonitoringConfigurationRequest' },
)

export type DescribeEmailMonitoringConfigurationRequest = Static<
  typeof DescribeEmailMonitoringConfigurationRequestSchema
>

export const EntityStateSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED'), Type.Literal('DELETED')],
  { ref: 'EntityState' },
)

export type EntityState = Static<typeof EntityStateSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const DescribeGroupResponseSchema = Type.Object(
  {
    GroupId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The identifier of the described group.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        GroupNameSchema,
        Type.Any({ description: 'The name of the described group.' }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({ description: 'The email of the described group.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EntityStateSchema,
        Type.Any({
          description:
            'The state of the user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
        }),
      ]),
    ),
    EnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when a user was registered to WorkMail, in UNIX epoch time format.',
        }),
      ]),
    ),
    DisabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when a user was deregistered from WorkMail, in UNIX epoch time format.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeGroupResponse' },
)

export type DescribeGroupResponse = Static<typeof DescribeGroupResponseSchema>

export const DescribeGroupRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the group exists.',
      }),
    ]),
    GroupId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the group to be described.' }),
    ]),
  },
  { ref: 'DescribeGroupRequest' },
)

export type DescribeGroupRequest = Static<typeof DescribeGroupRequestSchema>

export const DescribeInboundDmarcSettingsResponseSchema = Type.Object(
  {
    Enforced: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Lists the enforcement setting of the applied policy.' }),
      ]),
    ),
  },
  { ref: 'DescribeInboundDmarcSettingsResponse' },
)

export type DescribeInboundDmarcSettingsResponse = Static<
  typeof DescribeInboundDmarcSettingsResponseSchema
>

export const DescribeInboundDmarcSettingsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'Lists the ID of the given organization.' }),
    ]),
  },
  { ref: 'DescribeInboundDmarcSettingsRequest' },
)

export type DescribeInboundDmarcSettingsRequest = Static<
  typeof DescribeInboundDmarcSettingsRequestSchema
>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 1023,
})

export type Description = Static<typeof DescriptionSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '[A-Za-z0-9.-]+',
  minLength: 1,
  maxLength: 63,
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const S3ObjectKeySchema = Type.String({
  ref: 'S3ObjectKey',
  pattern: "[A-Za-z0-9!_.*'()/-]+",
  minLength: 1,
  maxLength: 1023,
})

export type S3ObjectKey = Static<typeof S3ObjectKeySchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const MailboxExportJobStateSchema = Type.Union(
  [
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'MailboxExportJobState' },
)

export type MailboxExportJobState = Static<typeof MailboxExportJobStateSchema>

export const MailboxExportErrorInfoSchema = Type.String({
  ref: 'MailboxExportErrorInfo',
  pattern: '[\\S\\s]*',
  minLength: 1,
  maxLength: 1024,
})

export type MailboxExportErrorInfo = Static<typeof MailboxExportErrorInfoSchema>

export const DescribeMailboxExportJobResponseSchema = Type.Object(
  {
    EntityId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({
          description: 'The identifier of the user or resource associated with the mailbox.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The mailbox export job description.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the Amazon Simple Storage Service (Amazon S3) bucket.',
        }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
        }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
    S3Prefix: Type.Optional(
      Type.Intersect([S3ObjectKeySchema, Type.Any({ description: 'The S3 bucket prefix.' })]),
    ),
    S3Path: Type.Optional(
      Type.Intersect([
        S3ObjectKeySchema,
        Type.Any({
          description:
            'The path to the S3 bucket and file that the mailbox export job is exporting to.',
        }),
      ]),
    ),
    EstimatedProgress: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description: 'The estimated progress of the mailbox export job, in percentage points.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MailboxExportJobStateSchema,
        Type.Any({ description: 'The state of the mailbox export job.' }),
      ]),
    ),
    ErrorInfo: Type.Optional(
      Type.Intersect([
        MailboxExportErrorInfoSchema,
        Type.Any({ description: 'Error information for failed mailbox export jobs.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The mailbox export job start timestamp.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The mailbox export job end timestamp.' }),
      ]),
    ),
  },
  { ref: 'DescribeMailboxExportJobResponse' },
)

export type DescribeMailboxExportJobResponse = Static<typeof DescribeMailboxExportJobResponseSchema>

export const DescribeMailboxExportJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      MailboxExportJobIdSchema,
      Type.Any({ description: 'The mailbox export job ID.' }),
    ]),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization ID.' }),
    ]),
  },
  { ref: 'DescribeMailboxExportJobRequest' },
)

export type DescribeMailboxExportJobRequest = Static<typeof DescribeMailboxExportJobRequestSchema>

export const AmazonResourceNameSchema = Type.String({
  ref: 'AmazonResourceName',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceName = Static<typeof AmazonResourceNameSchema>

export const DescribeOrganizationResponseSchema = Type.Object(
  {
    OrganizationId: Type.Optional(
      Type.Intersect([
        OrganizationIdSchema,
        Type.Any({ description: 'The identifier of an organization.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        OrganizationNameSchema,
        Type.Any({ description: 'The alias for an organization.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The state of an organization.' })]),
    ),
    DirectoryId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The identifier for the directory associated with an WorkMail organization.',
        }),
      ]),
    ),
    DirectoryType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The type of directory associated with the WorkMail organization.',
        }),
      ]),
    ),
    DefaultMailDomain: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The default mail domain associated with the organization.' }),
      ]),
    ),
    CompletedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date at which the organization became usable in the WorkMail context, in UNIX epoch time format.',
        }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '(Optional) The error message indicating if unexpected behavior was encountered with regards to the organization.',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        AmazonResourceNameSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the organization.' }),
      ]),
    ),
  },
  { ref: 'DescribeOrganizationResponse' },
)

export type DescribeOrganizationResponse = Static<typeof DescribeOrganizationResponseSchema>

export const DescribeOrganizationRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier for the organization to be described.' }),
    ]),
  },
  { ref: 'DescribeOrganizationRequest' },
)

export type DescribeOrganizationRequest = Static<typeof DescribeOrganizationRequestSchema>

export const BookingOptionsSchema = Type.Object(
  {
    AutoAcceptRequests: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "The resource's ability to automatically reply to requests. If disabled, delegates must be associated to the resource.",
        }),
      ]),
    ),
    AutoDeclineRecurringRequests: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "The resource's ability to automatically decline any recurring requests.",
        }),
      ]),
    ),
    AutoDeclineConflictingRequests: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: "The resource's ability to automatically decline any conflicting requests.",
        }),
      ]),
    ),
  },
  {
    ref: 'BookingOptions',
    description:
      'At least one delegate must be associated to the resource to disable automatic replies from the resource.',
  },
)

export type BookingOptions = Static<typeof BookingOptionsSchema>

export const DescribeResourceResponseSchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The identifier of the described resource.' }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({ description: 'The email of the described resource.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the described resource.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the described resource.' }),
      ]),
    ),
    BookingOptions: Type.Optional(
      Type.Intersect([
        BookingOptionsSchema,
        Type.Any({ description: 'The booking options for the described resource.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EntityStateSchema,
        Type.Any({
          description:
            'The state of the resource: enabled (registered to WorkMail), disabled (deregistered or never registered to WorkMail), or deleted.',
        }),
      ]),
    ),
    EnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when a resource was enabled for WorkMail, in UNIX epoch time format.',
        }),
      ]),
    ),
    DisabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time when a resource was disabled from WorkMail, in UNIX epoch time format.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeResourceResponse' },
)

export type DescribeResourceResponse = Static<typeof DescribeResourceResponseSchema>

export const DescribeResourceRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier associated with the organization for which the resource is described.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier of the resource to be described.' }),
    ]),
  },
  { ref: 'DescribeResourceRequest' },
)

export type DescribeResourceRequest = Static<typeof DescribeResourceRequestSchema>

export const UserRoleSchema = Type.Union(
  [Type.Literal('USER'), Type.Literal('RESOURCE'), Type.Literal('SYSTEM_USER')],
  { ref: 'UserRole' },
)

export type UserRole = Static<typeof UserRoleSchema>

export const DescribeUserResponseSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The identifier for the described user.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([UserNameSchema, Type.Any({ description: 'The name for the user.' })]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailAddressSchema, Type.Any({ description: 'The email of the user.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The display name of the user.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EntityStateSchema,
        Type.Any({
          description:
            'The state of a user: enabled (registered to WorkMail) or disabled (deregistered or never registered to WorkMail).',
        }),
      ]),
    ),
    UserRole: Type.Optional(
      Type.Intersect([
        UserRoleSchema,
        Type.Any({
          description:
            'In certain cases, other entities are modeled as users. If interoperability is enabled, resources are imported into WorkMail as users. Because different WorkMail organizations rely on different directory types, administrators can distinguish between an unregistered user (account is disabled and has a user role) and the directory administrators. The values are USER, RESOURCE, and SYSTEM_USER.',
        }),
      ]),
    ),
    EnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time at which the user was enabled for WorkMailusage, in UNIX epoch time format.',
        }),
      ]),
    ),
    DisabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time at which the user was disabled for WorkMail usage, in UNIX epoch time format.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUserResponse' },
)

export type DescribeUserResponse = Static<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier for the organization under which the user exists.' }),
    ]),
    UserId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the user to be described.' }),
    ]),
  },
  { ref: 'DescribeUserRequest' },
)

export type DescribeUserRequest = Static<typeof DescribeUserRequestSchema>

export const DisassociateDelegateFromResourceResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateDelegateFromResourceResponse' },
)

export type DisassociateDelegateFromResourceResponse = Static<
  typeof DisassociateDelegateFromResourceResponseSchema
>

export const DisassociateDelegateFromResourceRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the resource exists.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          "The identifier of the resource from which delegates' set members are removed. ",
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          "The identifier for the member (user, group) to be removed from the resource's delegates.",
      }),
    ]),
  },
  { ref: 'DisassociateDelegateFromResourceRequest' },
)

export type DisassociateDelegateFromResourceRequest = Static<
  typeof DisassociateDelegateFromResourceRequestSchema
>

export const DisassociateMemberFromGroupResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateMemberFromGroupResponse' },
)

export type DisassociateMemberFromGroupResponse = Static<
  typeof DisassociateMemberFromGroupResponseSchema
>

export const DisassociateMemberFromGroupRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the group exists.',
      }),
    ]),
    GroupId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the group from which members are removed.' }),
    ]),
    MemberId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the member to be removed to the group.' }),
    ]),
  },
  { ref: 'DisassociateMemberFromGroupRequest' },
)

export type DisassociateMemberFromGroupRequest = Static<
  typeof DisassociateMemberFromGroupRequestSchema
>

export const AccessControlRuleEffectSchema = Type.Union(
  [Type.Literal('ALLOW'), Type.Literal('DENY')],
  { ref: 'AccessControlRuleEffect' },
)

export type AccessControlRuleEffect = Static<typeof AccessControlRuleEffectSchema>

export const AccessControlRuleNameListSchema = Type.Array(AccessControlRuleNameSchema, {
  ref: 'AccessControlRuleNameList',
  minItems: 0,
  maxItems: 10,
})

export type AccessControlRuleNameList = Static<typeof AccessControlRuleNameListSchema>

export const GetAccessControlEffectResponseSchema = Type.Object(
  {
    Effect: Type.Optional(
      Type.Intersect([
        AccessControlRuleEffectSchema,
        Type.Any({ description: 'The rule effect.' }),
      ]),
    ),
    MatchedRules: Type.Optional(
      Type.Intersect([
        AccessControlRuleNameListSchema,
        Type.Any({
          description: 'The rules that match the given parameters, resulting in an effect.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccessControlEffectResponse' },
)

export type GetAccessControlEffectResponse = Static<typeof GetAccessControlEffectResponseSchema>

export const IpAddressSchema = Type.String({
  ref: 'IpAddress',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$',
  minLength: 1,
  maxLength: 15,
})

export type IpAddress = Static<typeof IpAddressSchema>

export const AccessControlRuleActionSchema = Type.String({
  ref: 'AccessControlRuleAction',
  pattern: '[a-zA-Z]+',
  minLength: 1,
  maxLength: 64,
})

export type AccessControlRuleAction = Static<typeof AccessControlRuleActionSchema>

export const GetAccessControlEffectRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier for the organization.' }),
    ]),
    IpAddress: Type.Intersect([IpAddressSchema, Type.Any({ description: 'The IPv4 address.' })]),
    Action: Type.Intersect([
      AccessControlRuleActionSchema,
      Type.Any({
        description:
          'The access protocol action. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
      }),
    ]),
    UserId: Type.Optional(
      Type.Intersect([WorkMailIdentifierSchema, Type.Any({ description: 'The user ID.' })]),
    ),
    ImpersonationRoleId: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdSchema,
        Type.Any({ description: 'The impersonation role ID.' }),
      ]),
    ),
  },
  { ref: 'GetAccessControlEffectRequest' },
)

export type GetAccessControlEffectRequest = Static<typeof GetAccessControlEffectRequestSchema>

export const FolderNameSchema = Type.Union(
  [
    Type.Literal('INBOX'),
    Type.Literal('DELETED_ITEMS'),
    Type.Literal('SENT_ITEMS'),
    Type.Literal('DRAFTS'),
    Type.Literal('JUNK_EMAIL'),
  ],
  { ref: 'FolderName' },
)

export type FolderName = Static<typeof FolderNameSchema>

export const RetentionActionSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('DELETE'), Type.Literal('PERMANENTLY_DELETE')],
  { ref: 'RetentionAction' },
)

export type RetentionAction = Static<typeof RetentionActionSchema>

export const RetentionPeriodSchema = Type.Integer({
  ref: 'RetentionPeriod',
  minimum: 1,
  maximum: 730,
})

export type RetentionPeriod = Static<typeof RetentionPeriodSchema>

export const FolderConfigurationSchema = Type.Object(
  {
    Name: Type.Intersect([FolderNameSchema, Type.Any({ description: 'The folder name.' })]),
    Action: Type.Intersect([
      RetentionActionSchema,
      Type.Any({
        description:
          'The action to take on the folder contents at the end of the folder configuration period.',
      }),
    ]),
    Period: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({
          description: 'The number of days for which the folder-configuration action applies.',
        }),
      ]),
    ),
  },
  {
    ref: 'FolderConfiguration',
    description: "The configuration applied to an organization's folders by its retention policy.",
  },
)

export type FolderConfiguration = Static<typeof FolderConfigurationSchema>

export const FolderConfigurationsSchema = Type.Array(FolderConfigurationSchema, {
  ref: 'FolderConfigurations',
})

export type FolderConfigurations = Static<typeof FolderConfigurationsSchema>

export const GetDefaultRetentionPolicyResponseSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([ShortStringSchema, Type.Any({ description: 'The retention policy ID.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([ShortStringSchema, Type.Any({ description: 'The retention policy name.' })]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The retention policy description.' }),
      ]),
    ),
    FolderConfigurations: Type.Optional(
      Type.Intersect([
        FolderConfigurationsSchema,
        Type.Any({ description: 'The retention policy folder configurations.' }),
      ]),
    ),
  },
  { ref: 'GetDefaultRetentionPolicyResponse' },
)

export type GetDefaultRetentionPolicyResponse = Static<
  typeof GetDefaultRetentionPolicyResponseSchema
>

export const GetDefaultRetentionPolicyRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization ID.' }),
    ]),
  },
  { ref: 'GetDefaultRetentionPolicyRequest' },
)

export type GetDefaultRetentionPolicyRequest = Static<typeof GetDefaultRetentionPolicyRequestSchema>

export const GetImpersonationRoleResponseSchema = Type.Object(
  {
    ImpersonationRoleId: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdSchema,
        Type.Any({ description: 'The impersonation role ID.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ImpersonationRoleNameSchema,
        Type.Any({ description: 'The impersonation role name.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ImpersonationRoleTypeSchema,
        Type.Any({ description: 'The impersonation role type.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ImpersonationRoleDescriptionSchema,
        Type.Any({ description: 'The impersonation role description.' }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        ImpersonationRuleListSchema,
        Type.Any({ description: 'The list of rules for the given impersonation role.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the impersonation role was created.' }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the impersonation role was last modified.' }),
      ]),
    ),
  },
  { ref: 'GetImpersonationRoleResponse' },
)

export type GetImpersonationRoleResponse = Static<typeof GetImpersonationRoleResponseSchema>

export const GetImpersonationRoleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization from which to retrieve the impersonation role.',
      }),
    ]),
    ImpersonationRoleId: Type.Intersect([
      ImpersonationRoleIdSchema,
      Type.Any({ description: 'The impersonation role ID to retrieve.' }),
    ]),
  },
  { ref: 'GetImpersonationRoleRequest' },
)

export type GetImpersonationRoleRequest = Static<typeof GetImpersonationRoleRequestSchema>

export const ImpersonationMatchedRuleSchema = Type.Object(
  {
    ImpersonationRuleId: Type.Optional(
      Type.Intersect([
        ImpersonationRuleIdSchema,
        Type.Any({ description: 'The ID of the rule that matched the input' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ImpersonationRuleNameSchema,
        Type.Any({ description: 'The name of the rule that matched the input.' }),
      ]),
    ),
  },
  {
    ref: 'ImpersonationMatchedRule',
    description: 'The impersonation rule that matched the input.',
  },
)

export type ImpersonationMatchedRule = Static<typeof ImpersonationMatchedRuleSchema>

export const ImpersonationMatchedRuleListSchema = Type.Array(ImpersonationMatchedRuleSchema, {
  ref: 'ImpersonationMatchedRuleList',
  minItems: 0,
  maxItems: 10,
})

export type ImpersonationMatchedRuleList = Static<typeof ImpersonationMatchedRuleListSchema>

export const GetImpersonationRoleEffectResponseSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ImpersonationRoleTypeSchema,
        Type.Any({ description: 'The impersonation role type.' }),
      ]),
    ),
    Effect: Type.Optional(
      Type.Intersect([
        AccessEffectSchema,
        Type.Any({
          description:
            ' <code/>Effect of the impersonation role on the target user based on its rules. Available effects are <code>ALLOW</code> or <code>DENY</code>.',
        }),
      ]),
    ),
    MatchedRules: Type.Optional(
      Type.Intersect([
        ImpersonationMatchedRuleListSchema,
        Type.Any({
          description:
            'A list of the rules that match the input and produce the configured effect.',
        }),
      ]),
    ),
  },
  { ref: 'GetImpersonationRoleEffectResponse' },
)

export type GetImpersonationRoleEffectResponse = Static<
  typeof GetImpersonationRoleEffectResponseSchema
>

export const GetImpersonationRoleEffectRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization where the impersonation role is defined.',
      }),
    ]),
    ImpersonationRoleId: Type.Intersect([
      ImpersonationRoleIdSchema,
      Type.Any({ description: 'The impersonation role ID to test.' }),
    ]),
    TargetUser: Type.Intersect([
      EntityIdentifierSchema,
      Type.Any({
        description:
          '<p>The WorkMail organization user chosen to test the impersonation role. The following identity formats are available:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'GetImpersonationRoleEffectRequest' },
)

export type GetImpersonationRoleEffectRequest = Static<
  typeof GetImpersonationRoleEffectRequestSchema
>

export const DnsRecordSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The RFC 1035 record type. Possible values: <code>CNAME</code>, <code>A</code>, <code>MX</code>.',
        }),
      ]),
    ),
    Hostname: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The DNS hostname.- For example, <code>domain.example.com</code>.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value returned by the DNS for a query to that hostname and record type.',
        }),
      ]),
    ),
  },
  { ref: 'DnsRecord', description: 'A DNS record uploaded to your DNS provider.' },
)

export type DnsRecord = Static<typeof DnsRecordSchema>

export const DnsRecordsSchema = Type.Array(DnsRecordSchema, { ref: 'DnsRecords' })

export type DnsRecords = Static<typeof DnsRecordsSchema>

export const DnsRecordVerificationStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('VERIFIED'), Type.Literal('FAILED')],
  { ref: 'DnsRecordVerificationStatus' },
)

export type DnsRecordVerificationStatus = Static<typeof DnsRecordVerificationStatusSchema>

export const GetMailDomainResponseSchema = Type.Object(
  {
    Records: Type.Optional(
      Type.Intersect([
        DnsRecordsSchema,
        Type.Any({
          description:
            'A list of the DNS records that WorkMail recommends adding in your DNS provider for the best user experience. The records configure your domain with DMARC, SPF, DKIM, and direct incoming email traffic to SES. See admin guide for more details.',
        }),
      ]),
    ),
    IsTestDomain: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether the domain is a test domain provided by WorkMail, or a custom domain.',
        }),
      ]),
    ),
    IsDefault: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the domain is the default domain for your organization.',
        }),
      ]),
    ),
    OwnershipVerificationStatus: Type.Optional(
      Type.Intersect([
        DnsRecordVerificationStatusSchema,
        Type.Any({ description: ' Indicates the status of the domain ownership verification.' }),
      ]),
    ),
    DkimVerificationStatus: Type.Optional(
      Type.Intersect([
        DnsRecordVerificationStatusSchema,
        Type.Any({ description: 'Indicates the status of a DKIM verification.' }),
      ]),
    ),
  },
  { ref: 'GetMailDomainResponse' },
)

export type GetMailDomainResponse = Static<typeof GetMailDomainResponseSchema>

export const GetMailDomainRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization for which the domain is retrieved.' }),
    ]),
    DomainName: Type.Intersect([
      WorkMailDomainNameSchema,
      Type.Any({ description: 'The domain from which you want to retrieve details.' }),
    ]),
  },
  { ref: 'GetMailDomainRequest' },
)

export type GetMailDomainRequest = Static<typeof GetMailDomainRequestSchema>

export const MailboxQuotaSchema = Type.Integer({ ref: 'MailboxQuota', minimum: 1 })

export type MailboxQuota = Static<typeof MailboxQuotaSchema>

export const MailboxSizeSchema = Type.Number({ ref: 'MailboxSize', minimum: 0 })

export type MailboxSize = Static<typeof MailboxSizeSchema>

export const GetMailboxDetailsResponseSchema = Type.Object(
  {
    MailboxQuota: Type.Optional(
      Type.Intersect([
        MailboxQuotaSchema,
        Type.Any({
          description: 'The maximum allowed mailbox size, in MB, for the specified user.',
        }),
      ]),
    ),
    MailboxSize: Type.Optional(
      Type.Intersect([
        MailboxSizeSchema,
        Type.Any({ description: 'The current mailbox size, in MB, for the specified user.' }),
      ]),
    ),
  },
  { ref: 'GetMailboxDetailsResponse' },
)

export type GetMailboxDetailsResponse = Static<typeof GetMailboxDetailsResponseSchema>

export const GetMailboxDetailsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier for the organization that contains the user whose mailbox details are being requested.',
      }),
    ]),
    UserId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description: 'The identifier for the user whose mailbox details are being requested.',
      }),
    ]),
  },
  { ref: 'GetMailboxDetailsRequest' },
)

export type GetMailboxDetailsRequest = Static<typeof GetMailboxDetailsRequestSchema>

export const MobileDeviceAccessMatchedRuleSchema = Type.Object(
  {
    MobileDeviceAccessRuleId: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleIdSchema,
        Type.Any({ description: 'Identifier of the rule that a simulated user matches.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleNameSchema,
        Type.Any({ description: 'Name of a rule that a simulated user matches.' }),
      ]),
    ),
  },
  { ref: 'MobileDeviceAccessMatchedRule', description: 'The rule that a simulated user matches.' },
)

export type MobileDeviceAccessMatchedRule = Static<typeof MobileDeviceAccessMatchedRuleSchema>

export const MobileDeviceAccessMatchedRuleListSchema = Type.Array(
  MobileDeviceAccessMatchedRuleSchema,
  { ref: 'MobileDeviceAccessMatchedRuleList', minItems: 0, maxItems: 10 },
)

export type MobileDeviceAccessMatchedRuleList = Static<
  typeof MobileDeviceAccessMatchedRuleListSchema
>

export const GetMobileDeviceAccessEffectResponseSchema = Type.Object(
  {
    Effect: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleEffectSchema,
        Type.Any({
          description:
            'The effect of the simulated access, <code>ALLOW</code> or <code>DENY</code>, after evaluating mobile device access rules in the WorkMail organization for the simulated user parameters.',
        }),
      ]),
    ),
    MatchedRules: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessMatchedRuleListSchema,
        Type.Any({
          description:
            'A list of the rules which matched the simulated user input and produced the effect.',
        }),
      ]),
    ),
  },
  { ref: 'GetMobileDeviceAccessEffectResponse' },
)

export type GetMobileDeviceAccessEffectResponse = Static<
  typeof GetMobileDeviceAccessEffectResponseSchema
>

export const GetMobileDeviceAccessEffectRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization to simulate the access effect for.' }),
    ]),
    DeviceType: Type.Optional(
      Type.Intersect([
        DeviceTypeSchema,
        Type.Any({ description: 'Device type the simulated user will report.' }),
      ]),
    ),
    DeviceModel: Type.Optional(
      Type.Intersect([
        DeviceModelSchema,
        Type.Any({ description: 'Device model the simulated user will report.' }),
      ]),
    ),
    DeviceOperatingSystem: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemSchema,
        Type.Any({ description: 'Device operating system the simulated user will report.' }),
      ]),
    ),
    DeviceUserAgent: Type.Optional(
      Type.Intersect([
        DeviceUserAgentSchema,
        Type.Any({ description: 'Device user agent the simulated user will report.' }),
      ]),
    ),
  },
  { ref: 'GetMobileDeviceAccessEffectRequest' },
)

export type GetMobileDeviceAccessEffectRequest = Static<
  typeof GetMobileDeviceAccessEffectRequestSchema
>

export const GetMobileDeviceAccessOverrideResponseSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The WorkMail user to which the access override applies.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The device to which the access override applies.' }),
      ]),
    ),
    Effect: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleEffectSchema,
        Type.Any({
          description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        Type.Any({ description: 'A description of the override.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the override was first created.' }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the description was last modified.' }),
      ]),
    ),
  },
  { ref: 'GetMobileDeviceAccessOverrideResponse' },
)

export type GetMobileDeviceAccessOverrideResponse = Static<
  typeof GetMobileDeviceAccessOverrideResponseSchema
>

export const GetMobileDeviceAccessOverrideRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization to which you want to apply the override.',
      }),
    ]),
    UserId: Type.Intersect([
      EntityIdentifierSchema,
      Type.Any({
        description:
          '<p>Identifies the WorkMail user for the override. Accepts the following types of user identities: </p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
    ]),
    DeviceId: Type.Intersect([
      DeviceIdSchema,
      Type.Any({
        description:
          'The mobile device to which the override applies. <code>DeviceId</code> is case insensitive.',
      }),
    ]),
  },
  { ref: 'GetMobileDeviceAccessOverrideRequest' },
)

export type GetMobileDeviceAccessOverrideRequest = Static<
  typeof GetMobileDeviceAccessOverrideRequestSchema
>

export const AccessControlRuleDescriptionSchema = Type.String({
  ref: 'AccessControlRuleDescription',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 0,
  maxLength: 255,
})

export type AccessControlRuleDescription = Static<typeof AccessControlRuleDescriptionSchema>

export const IpRangeSchema = Type.String({
  ref: 'IpRange',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])/([0-9]|[12][0-9]|3[0-2])$',
  minLength: 1,
  maxLength: 18,
})

export type IpRange = Static<typeof IpRangeSchema>

export const IpRangeListSchema = Type.Array(IpRangeSchema, {
  ref: 'IpRangeList',
  minItems: 0,
  maxItems: 1024,
})

export type IpRangeList = Static<typeof IpRangeListSchema>

export const ActionsListSchema = Type.Array(AccessControlRuleActionSchema, {
  ref: 'ActionsList',
  minItems: 0,
  maxItems: 10,
})

export type ActionsList = Static<typeof ActionsListSchema>

export const UserIdListSchema = Type.Array(WorkMailIdentifierSchema, {
  ref: 'UserIdList',
  minItems: 0,
  maxItems: 10,
})

export type UserIdList = Static<typeof UserIdListSchema>

export const ImpersonationRoleIdListSchema = Type.Array(ImpersonationRoleIdSchema, {
  ref: 'ImpersonationRoleIdList',
  minItems: 0,
  maxItems: 10,
})

export type ImpersonationRoleIdList = Static<typeof ImpersonationRoleIdListSchema>

export const AccessControlRuleSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([AccessControlRuleNameSchema, Type.Any({ description: 'The rule name.' })]),
    ),
    Effect: Type.Optional(
      Type.Intersect([
        AccessControlRuleEffectSchema,
        Type.Any({ description: 'The rule effect.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        AccessControlRuleDescriptionSchema,
        Type.Any({ description: 'The rule description.' }),
      ]),
    ),
    IpRanges: Type.Optional(
      Type.Intersect([
        IpRangeListSchema,
        Type.Any({ description: 'IPv4 CIDR ranges to include in the rule.' }),
      ]),
    ),
    NotIpRanges: Type.Optional(
      Type.Intersect([
        IpRangeListSchema,
        Type.Any({ description: 'IPv4 CIDR ranges to exclude from the rule.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionsListSchema,
        Type.Any({
          description:
            'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        }),
      ]),
    ),
    NotActions: Type.Optional(
      Type.Intersect([
        ActionsListSchema,
        Type.Any({
          description:
            'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        }),
      ]),
    ),
    UserIds: Type.Optional(
      Type.Intersect([
        UserIdListSchema,
        Type.Any({ description: 'User IDs to include in the rule.' }),
      ]),
    ),
    NotUserIds: Type.Optional(
      Type.Intersect([
        UserIdListSchema,
        Type.Any({ description: 'User IDs to exclude from the rule.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the rule was created.' }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the rule was modified.' }),
      ]),
    ),
    ImpersonationRoleIds: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdListSchema,
        Type.Any({ description: 'Impersonation role IDs to include in the rule.' }),
      ]),
    ),
    NotImpersonationRoleIds: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdListSchema,
        Type.Any({ description: 'Impersonation role IDs to exclude from the rule.' }),
      ]),
    ),
  },
  {
    ref: 'AccessControlRule',
    description: 'A rule that controls access to an WorkMail organization.',
  },
)

export type AccessControlRule = Static<typeof AccessControlRuleSchema>

export const AccessControlRulesListSchema = Type.Array(AccessControlRuleSchema, {
  ref: 'AccessControlRulesList',
  minItems: 0,
  maxItems: 10,
})

export type AccessControlRulesList = Static<typeof AccessControlRulesListSchema>

export const ListAccessControlRulesResponseSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        AccessControlRulesListSchema,
        Type.Any({ description: 'The access control rules.' }),
      ]),
    ),
  },
  { ref: 'ListAccessControlRulesResponse' },
)

export type ListAccessControlRulesResponse = Static<typeof ListAccessControlRulesResponseSchema>

export const ListAccessControlRulesRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier for the organization.' }),
    ]),
  },
  { ref: 'ListAccessControlRulesRequest' },
)

export type ListAccessControlRulesRequest = Static<typeof ListAccessControlRulesRequestSchema>

export const AliasesSchema = Type.Array(EmailAddressSchema, { ref: 'Aliases' })

export type Aliases = Static<typeof AliasesSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[\\S\\s]*|[a-zA-Z0-9/+=]{1,1024}',
  minLength: 1,
  maxLength: 1024,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListAliasesResponseSchema = Type.Object(
  {
    Aliases: Type.Optional(
      Type.Intersect([AliasesSchema, Type.Any({ description: "The entity's paginated aliases." })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListAliasesResponse' },
)

export type ListAliasesResponse = Static<typeof ListAliasesResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAliasesRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the entity exists.',
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the entity for which to list the aliases.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListAliasesRequest' },
)

export type ListAliasesRequest = Static<typeof ListAliasesRequestSchema>

export const AvailabilityProviderTypeSchema = Type.Union(
  [Type.Literal('EWS'), Type.Literal('LAMBDA')],
  { ref: 'AvailabilityProviderType' },
)

export type AvailabilityProviderType = Static<typeof AvailabilityProviderTypeSchema>

export const RedactedEwsAvailabilityProviderSchema = Type.Object(
  {
    EwsEndpoint: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: 'The endpoint of the remote EWS server.' }),
      ]),
    ),
    EwsUsername: Type.Optional(
      Type.Intersect([
        ExternalUserNameSchema,
        Type.Any({ description: 'The username used to authenticate the remote EWS server.' }),
      ]),
    ),
  },
  {
    ref: 'RedactedEwsAvailabilityProvider',
    description:
      'Describes an EWS based availability provider when returned from the service. It does not contain the password of the endpoint.',
  },
)

export type RedactedEwsAvailabilityProvider = Static<typeof RedactedEwsAvailabilityProviderSchema>

export const AvailabilityConfigurationSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'Displays the domain to which the provider applies.' }),
      ]),
    ),
    ProviderType: Type.Optional(
      Type.Intersect([
        AvailabilityProviderTypeSchema,
        Type.Any({ description: 'Displays the provider type that applies to this domain.' }),
      ]),
    ),
    EwsProvider: Type.Optional(
      Type.Intersect([
        RedactedEwsAvailabilityProviderSchema,
        Type.Any({
          description:
            'If <code>ProviderType</code> is <code>EWS</code>, then this field contains <code>RedactedEwsAvailabilityProvider</code>. Otherwise, it is not required.',
        }),
      ]),
    ),
    LambdaProvider: Type.Optional(
      Type.Intersect([
        LambdaAvailabilityProviderSchema,
        Type.Any({
          description:
            'If ProviderType is <code>LAMBDA</code> then this field contains <code>LambdaAvailabilityProvider</code>. Otherwise, it is not required.',
        }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date and time at which the availability configuration was created.',
        }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date and time at which the availability configuration was last modified.',
        }),
      ]),
    ),
  },
  {
    ref: 'AvailabilityConfiguration',
    description:
      "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
  },
)

export type AvailabilityConfiguration = Static<typeof AvailabilityConfigurationSchema>

export const AvailabilityConfigurationListSchema = Type.Array(AvailabilityConfigurationSchema, {
  ref: 'AvailabilityConfigurationList',
})

export type AvailabilityConfigurationList = Static<typeof AvailabilityConfigurationListSchema>

export const ListAvailabilityConfigurationsResponseSchema = Type.Object(
  {
    AvailabilityConfigurations: Type.Optional(
      Type.Intersect([
        AvailabilityConfigurationListSchema,
        Type.Any({
          description:
            "The list of <code>AvailabilityConfiguration</code>'s that exist for the specified WorkMail organization.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is <code>null</code> when there are no further results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailabilityConfigurationsResponse' },
)

export type ListAvailabilityConfigurationsResponse = Static<
  typeof ListAvailabilityConfigurationsResponseSchema
>

export const ListAvailabilityConfigurationsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not require a token.',
        }),
      ]),
    ),
  },
  { ref: 'ListAvailabilityConfigurationsRequest' },
)

export type ListAvailabilityConfigurationsRequest = Static<
  typeof ListAvailabilityConfigurationsRequestSchema
>

export const MemberTypeSchema = Type.Union([Type.Literal('GROUP'), Type.Literal('USER')], {
  ref: 'MemberType',
})

export type MemberType = Static<typeof MemberTypeSchema>

export const MemberSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The identifier of the member.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the member.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        MemberTypeSchema,
        Type.Any({ description: 'A member can be a user or group.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EntityStateSchema,
        Type.Any({
          description: 'The state of the member, which can be ENABLED, DISABLED, or DELETED.',
        }),
      ]),
    ),
    EnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the member was enabled for WorkMail use.',
        }),
      ]),
    ),
    DisabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the member was disabled from WorkMail use.',
        }),
      ]),
    ),
  },
  { ref: 'Member', description: 'The representation of a user or group.' },
)

export type Member = Static<typeof MemberSchema>

export const MembersSchema = Type.Array(MemberSchema, { ref: 'Members' })

export type Members = Static<typeof MembersSchema>

export const ListGroupMembersResponseSchema = Type.Object(
  {
    Members: Type.Optional(
      Type.Intersect([
        MembersSchema,
        Type.Any({ description: 'The members associated to the group.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupMembersResponse' },
)

export type ListGroupMembersResponse = Static<typeof ListGroupMembersResponseSchema>

export const ListGroupMembersRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the group exists.',
      }),
    ]),
    GroupId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          'The identifier for the group to which the members (users or groups) are associated.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListGroupMembersRequest' },
)

export type ListGroupMembersRequest = Static<typeof ListGroupMembersRequestSchema>

export const GroupSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The identifier of the group.' }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailAddressSchema, Type.Any({ description: 'The email of the group.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([GroupNameSchema, Type.Any({ description: 'The name of the group.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EntityStateSchema,
        Type.Any({
          description: 'The state of the group, which can be ENABLED, DISABLED, or DELETED.',
        }),
      ]),
    ),
    EnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the group was enabled for WorkMail use.',
        }),
      ]),
    ),
    DisabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the group was disabled from WorkMail use.',
        }),
      ]),
    ),
  },
  { ref: 'Group', description: 'The representation of an WorkMail group.' },
)

export type Group = Static<typeof GroupSchema>

export const GroupsSchema = Type.Array(GroupSchema, { ref: 'Groups' })

export type Groups = Static<typeof GroupsSchema>

export const ListGroupsResponseSchema = Type.Object(
  {
    Groups: Type.Optional(
      Type.Intersect([
        GroupsSchema,
        Type.Any({ description: 'The overview of groups for an organization.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListGroupsResponse' },
)

export type ListGroupsResponse = Static<typeof ListGroupsResponseSchema>

export const ListGroupsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the groups exist.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListGroupsRequest' },
)

export type ListGroupsRequest = Static<typeof ListGroupsRequestSchema>

export const ImpersonationRoleSchema = Type.Object(
  {
    ImpersonationRoleId: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdSchema,
        Type.Any({ description: 'The identifier of the impersonation role.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ImpersonationRoleNameSchema,
        Type.Any({ description: 'The impersonation role name.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ImpersonationRoleTypeSchema,
        Type.Any({ description: 'The impersonation role type.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the impersonation role was created.' }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the impersonation role was last modified.' }),
      ]),
    ),
  },
  {
    ref: 'ImpersonationRole',
    description: 'An impersonation role for the given WorkMail organization.',
  },
)

export type ImpersonationRole = Static<typeof ImpersonationRoleSchema>

export const ImpersonationRoleListSchema = Type.Array(ImpersonationRoleSchema, {
  ref: 'ImpersonationRoleList',
  minItems: 0,
  maxItems: 20,
})

export type ImpersonationRoleList = Static<typeof ImpersonationRoleListSchema>

export const ListImpersonationRolesResponseSchema = Type.Object(
  {
    Roles: Type.Optional(
      Type.Intersect([
        ImpersonationRoleListSchema,
        Type.Any({
          description: 'The list of impersonation roles under the given WorkMail organization.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to retrieve the next page of results. The value is <code>null</code> when there are no results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListImpersonationRolesResponse' },
)

export type ListImpersonationRolesResponse = Static<typeof ListImpersonationRolesResponseSchema>

export const ListImpersonationRolesRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization to which the listed impersonation roles belong.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "The token used to retrieve the next page of results. The first call doesn't require a token.",
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results returned in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListImpersonationRolesRequest' },
)

export type ListImpersonationRolesRequest = Static<typeof ListImpersonationRolesRequestSchema>

export const MailDomainSummarySchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The domain name.' })]),
    ),
    DefaultDomain: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether the domain is default or not.' }),
      ]),
    ),
  },
  { ref: 'MailDomainSummary', description: 'The data for a given domain.' },
)

export type MailDomainSummary = Static<typeof MailDomainSummarySchema>

export const MailDomainsSchema = Type.Array(MailDomainSummarySchema, { ref: 'MailDomains' })

export type MailDomains = Static<typeof MailDomainsSchema>

export const ListMailDomainsResponseSchema = Type.Object(
  {
    MailDomains: Type.Optional(
      Type.Intersect([
        MailDomainsSchema,
        Type.Any({
          description:
            "The list of mail domain summaries, specifying domains that exist in the specified WorkMail organization, along with the information about whether the domain is or isn't the default.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value becomes <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListMailDomainsResponse' },
)

export type ListMailDomainsResponse = Static<typeof ListMailDomainsResponseSchema>

export const ListMailDomainsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization for which to list domains.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not require a token.',
        }),
      ]),
    ),
  },
  { ref: 'ListMailDomainsRequest' },
)

export type ListMailDomainsRequest = Static<typeof ListMailDomainsRequestSchema>

export const MailboxExportJobSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        MailboxExportJobIdSchema,
        Type.Any({ description: 'The identifier of the mailbox export job.' }),
      ]),
    ),
    EntityId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({
          description: 'The identifier of the user or resource associated with the mailbox.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The mailbox export job description.' }),
      ]),
    ),
    S3BucketName: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
    S3Path: Type.Optional(
      Type.Intersect([
        S3ObjectKeySchema,
        Type.Any({
          description: 'The path to the S3 bucket and file that the mailbox export job exports to.',
        }),
      ]),
    ),
    EstimatedProgress: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description: 'The estimated progress of the mailbox export job, in percentage points.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        MailboxExportJobStateSchema,
        Type.Any({ description: 'The state of the mailbox export job.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The mailbox export job start timestamp.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The mailbox export job end timestamp.' }),
      ]),
    ),
  },
  {
    ref: 'MailboxExportJob',
    description:
      'The details of a mailbox export job, including the user or resource ID associated with the mailbox and the S3 bucket that the mailbox contents are exported to.',
  },
)

export type MailboxExportJob = Static<typeof MailboxExportJobSchema>

export const JobsSchema = Type.Array(MailboxExportJobSchema, { ref: 'Jobs' })

export type Jobs = Static<typeof JobsSchema>

export const ListMailboxExportJobsResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([JobsSchema, Type.Any({ description: 'The mailbox export job details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListMailboxExportJobsResponse' },
)

export type ListMailboxExportJobsResponse = Static<typeof ListMailboxExportJobsResponseSchema>

export const ListMailboxExportJobsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization ID.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to use to retrieve the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListMailboxExportJobsRequest' },
)

export type ListMailboxExportJobsRequest = Static<typeof ListMailboxExportJobsRequestSchema>

export const PermissionTypeSchema = Type.Union(
  [Type.Literal('FULL_ACCESS'), Type.Literal('SEND_AS'), Type.Literal('SEND_ON_BEHALF')],
  { ref: 'PermissionType' },
)

export type PermissionType = Static<typeof PermissionTypeSchema>

export const PermissionValuesSchema = Type.Array(PermissionTypeSchema, { ref: 'PermissionValues' })

export type PermissionValues = Static<typeof PermissionValuesSchema>

export const PermissionSchema = Type.Object(
  {
    GranteeId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          'The identifier of the user, group, or resource to which the permissions are granted.',
      }),
    ]),
    GranteeType: Type.Intersect([
      MemberTypeSchema,
      Type.Any({ description: 'The type of user, group, or resource referred to in GranteeId.' }),
    ]),
    PermissionValues: Type.Intersect([
      PermissionValuesSchema,
      Type.Any({
        description:
          'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
      }),
    ]),
  },
  {
    ref: 'Permission',
    description:
      'Permission granted to a user, group, or resource to access a certain aspect of another user, group, or resource mailbox.',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionsSchema = Type.Array(PermissionSchema, { ref: 'Permissions' })

export type Permissions = Static<typeof PermissionsSchema>

export const ListMailboxPermissionsResponseSchema = Type.Object(
  {
    Permissions: Type.Optional(
      Type.Intersect([
        PermissionsSchema,
        Type.Any({ description: 'One page of the user, group, or resource mailbox permissions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListMailboxPermissionsResponse' },
)

export type ListMailboxPermissionsResponse = Static<typeof ListMailboxPermissionsResponseSchema>

export const ListMailboxPermissionsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier of the organization under which the user, group, or resource exists.',
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          'The identifier of the user, group, or resource for which to list mailbox permissions.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListMailboxPermissionsRequest' },
)

export type ListMailboxPermissionsRequest = Static<typeof ListMailboxPermissionsRequestSchema>

export const MobileDeviceAccessOverrideSchema = Type.Object(
  {
    UserId: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The WorkMail user to which the access override applies.' }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The device to which the override applies.' }),
      ]),
    ),
    Effect: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleEffectSchema,
        Type.Any({
          description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        Type.Any({ description: 'A description of the override.' }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the override was first created.' }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date the override was last modified.' }),
      ]),
    ),
  },
  { ref: 'MobileDeviceAccessOverride', description: 'The override object.' },
)

export type MobileDeviceAccessOverride = Static<typeof MobileDeviceAccessOverrideSchema>

export const MobileDeviceAccessOverridesListSchema = Type.Array(MobileDeviceAccessOverrideSchema, {
  ref: 'MobileDeviceAccessOverridesList',
})

export type MobileDeviceAccessOverridesList = Static<typeof MobileDeviceAccessOverridesListSchema>

export const ListMobileDeviceAccessOverridesResponseSchema = Type.Object(
  {
    Overrides: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessOverridesListSchema,
        Type.Any({
          description:
            'The list of mobile device access overrides that exist for the specified WorkMail organization and user.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is “null” when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListMobileDeviceAccessOverridesResponse' },
)

export type ListMobileDeviceAccessOverridesResponse = Static<
  typeof ListMobileDeviceAccessOverridesResponseSchema
>

export const ListMobileDeviceAccessOverridesRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The WorkMail organization under which to list mobile device access overrides.',
      }),
    ]),
    UserId: Type.Optional(
      Type.Intersect([
        EntityIdentifierSchema,
        Type.Any({
          description:
            '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DeviceId: Type.Optional(
      Type.Intersect([
        DeviceIdSchema,
        Type.Any({ description: 'The mobile device to which the access override applies.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not require a token.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListMobileDeviceAccessOverridesRequest' },
)

export type ListMobileDeviceAccessOverridesRequest = Static<
  typeof ListMobileDeviceAccessOverridesRequestSchema
>

export const MobileDeviceAccessRuleSchema = Type.Object(
  {
    MobileDeviceAccessRuleId: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleIdSchema,
        Type.Any({ description: 'The ID assigned to a mobile access rule.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleNameSchema,
        Type.Any({ description: 'The name of a mobile access rule.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        Type.Any({ description: 'The description of a mobile access rule.' }),
      ]),
    ),
    Effect: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleEffectSchema,
        Type.Any({
          description:
            'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
        }),
      ]),
    ),
    DeviceTypes: Type.Optional(
      Type.Intersect([
        DeviceTypeListSchema,
        Type.Any({ description: 'Device types that a rule will match.' }),
      ]),
    ),
    NotDeviceTypes: Type.Optional(
      Type.Intersect([
        DeviceTypeListSchema,
        Type.Any({
          description:
            'Device types that a rule <b>will not</b> match. All other device types will match.',
        }),
      ]),
    ),
    DeviceModels: Type.Optional(
      Type.Intersect([
        DeviceModelListSchema,
        Type.Any({ description: 'Device models that a rule will match.' }),
      ]),
    ),
    NotDeviceModels: Type.Optional(
      Type.Intersect([
        DeviceModelListSchema,
        Type.Any({
          description:
            'Device models that a rule <b>will not</b> match. All other device models will match.',
        }),
      ]),
    ),
    DeviceOperatingSystems: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemListSchema,
        Type.Any({ description: 'Device operating systems that a rule will match.' }),
      ]),
    ),
    NotDeviceOperatingSystems: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemListSchema,
        Type.Any({
          description:
            'Device operating systems that a rule <b>will not</b> match. All other device types will match.',
        }),
      ]),
    ),
    DeviceUserAgents: Type.Optional(
      Type.Intersect([
        DeviceUserAgentListSchema,
        Type.Any({ description: 'Device user agents that a rule will match.' }),
      ]),
    ),
    NotDeviceUserAgents: Type.Optional(
      Type.Intersect([
        DeviceUserAgentListSchema,
        Type.Any({
          description:
            'Device user agents that a rule <b>will not</b> match. All other device user agents will match.',
        }),
      ]),
    ),
    DateCreated: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time at which an access rule was created.' }),
      ]),
    ),
    DateModified: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time at which an access rule was modified.' }),
      ]),
    ),
  },
  {
    ref: 'MobileDeviceAccessRule',
    description: 'A rule that controls access to mobile devices for an WorkMail group.',
  },
)

export type MobileDeviceAccessRule = Static<typeof MobileDeviceAccessRuleSchema>

export const MobileDeviceAccessRulesListSchema = Type.Array(MobileDeviceAccessRuleSchema, {
  ref: 'MobileDeviceAccessRulesList',
  minItems: 0,
  maxItems: 10,
})

export type MobileDeviceAccessRulesList = Static<typeof MobileDeviceAccessRulesListSchema>

export const ListMobileDeviceAccessRulesResponseSchema = Type.Object(
  {
    Rules: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRulesListSchema,
        Type.Any({
          description:
            'The list of mobile device access rules that exist under the specified WorkMail organization.',
        }),
      ]),
    ),
  },
  { ref: 'ListMobileDeviceAccessRulesResponse' },
)

export type ListMobileDeviceAccessRulesResponse = Static<
  typeof ListMobileDeviceAccessRulesResponseSchema
>

export const ListMobileDeviceAccessRulesRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization for which to list the rules.' }),
    ]),
  },
  { ref: 'ListMobileDeviceAccessRulesRequest' },
)

export type ListMobileDeviceAccessRulesRequest = Static<
  typeof ListMobileDeviceAccessRulesRequestSchema
>

export const OrganizationSummarySchema = Type.Object(
  {
    OrganizationId: Type.Optional(
      Type.Intersect([
        OrganizationIdSchema,
        Type.Any({ description: 'The identifier associated with the organization.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        OrganizationNameSchema,
        Type.Any({ description: 'The alias associated with the organization.' }),
      ]),
    ),
    DefaultMailDomain: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The default email domain associated with the organization.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The error message associated with the organization. It is only present if unexpected behavior has occurred with regards to the organization. It provides insight or solutions regarding unexpected behavior.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The state associated with the organization.' }),
      ]),
    ),
  },
  { ref: 'OrganizationSummary', description: 'The representation of an organization.' },
)

export type OrganizationSummary = Static<typeof OrganizationSummarySchema>

export const OrganizationSummariesSchema = Type.Array(OrganizationSummarySchema, {
  ref: 'OrganizationSummaries',
})

export type OrganizationSummaries = Static<typeof OrganizationSummariesSchema>

export const ListOrganizationsResponseSchema = Type.Object(
  {
    OrganizationSummaries: Type.Optional(
      Type.Intersect([
        OrganizationSummariesSchema,
        Type.Any({
          description:
            'The overview of owned organizations presented as a list of organization summaries.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The value is "null" when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListOrganizationsResponse' },
)

export type ListOrganizationsResponse = Static<typeof ListOrganizationsResponseSchema>

export const ListOrganizationsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListOrganizationsRequest' },
)

export type ListOrganizationsRequest = Static<typeof ListOrganizationsRequestSchema>

export const DelegateSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description: "The identifier for the user or group associated as the resource's delegate.",
      }),
    ]),
    Type: Type.Intersect([
      MemberTypeSchema,
      Type.Any({ description: 'The type of the delegate: user or group.' }),
    ]),
  },
  {
    ref: 'Delegate',
    description:
      'The name of the attribute, which is one of the values defined in the UserAttribute enumeration.',
  },
)

export type Delegate = Static<typeof DelegateSchema>

export const ResourceDelegatesSchema = Type.Array(DelegateSchema, { ref: 'ResourceDelegates' })

export type ResourceDelegates = Static<typeof ResourceDelegatesSchema>

export const ListResourceDelegatesResponseSchema = Type.Object(
  {
    Delegates: Type.Optional(
      Type.Intersect([
        ResourceDelegatesSchema,
        Type.Any({ description: "One page of the resource's delegates." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token used to paginate through the delegates associated with a resource. While results are still available, it has an associated value. When the last page is reached, the token is empty.',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceDelegatesResponse' },
)

export type ListResourceDelegatesResponse = Static<typeof ListResourceDelegatesResponseSchema>

export const ListResourceDelegatesRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier for the organization that contains the resource for which delegates are listed.',
      }),
    ]),
    ResourceId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the resource whose delegates are listed.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token used to paginate through the delegates associated with a resource.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of maximum results in a page.' }),
      ]),
    ),
  },
  { ref: 'ListResourceDelegatesRequest' },
)

export type ListResourceDelegatesRequest = Static<typeof ListResourceDelegatesRequestSchema>

export const ResourceSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The identifier of the resource.' }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailAddressSchema, Type.Any({ description: 'The email of the resource.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([ResourceNameSchema, Type.Any({ description: 'The name of the resource.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'The type of the resource: equipment or room.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EntityStateSchema,
        Type.Any({
          description: 'The state of the resource, which can be ENABLED, DISABLED, or DELETED.',
        }),
      ]),
    ),
    EnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the resource was enabled for WorkMail use.',
        }),
      ]),
    ),
    DisabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the resource was disabled from WorkMail use.',
        }),
      ]),
    ),
  },
  { ref: 'Resource', description: 'The representation of a resource.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourcesSchema = Type.Array(ResourceSchema, { ref: 'Resources' })

export type Resources = Static<typeof ResourcesSchema>

export const ListResourcesResponseSchema = Type.Object(
  {
    Resources: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({ description: "One page of the organization's resource representation." }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            " The token used to paginate through all the organization's resources. While results are still available, it has an associated value. When the last page is reached, the token is empty.",
        }),
      ]),
    ),
  },
  { ref: 'ListResourcesResponse' },
)

export type ListResourcesResponse = Static<typeof ListResourcesResponseSchema>

export const ListResourcesRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The identifier for the organization under which the resources exist.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListResourcesRequest' },
)

export type ListResourcesRequest = Static<typeof ListResourcesRequestSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the tag.' })]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag.' })]),
  },
  { ref: 'Tag', description: 'Describes a tag applied to a resource.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'A list of tag key-value pairs.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The resource ARN.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const UserSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        WorkMailIdentifierSchema,
        Type.Any({ description: 'The identifier of the user.' }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailAddressSchema, Type.Any({ description: 'The email of the user.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([UserNameSchema, Type.Any({ description: 'The name of the user.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The display name of the user.' })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        EntityStateSchema,
        Type.Any({
          description: 'The state of the user, which can be ENABLED, DISABLED, or DELETED.',
        }),
      ]),
    ),
    UserRole: Type.Optional(
      Type.Intersect([UserRoleSchema, Type.Any({ description: 'The role of the user.' })]),
    ),
    EnabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the user was enabled for WorkMail use.',
        }),
      ]),
    ),
    DisabledDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The date indicating when the user was disabled from WorkMail use.',
        }),
      ]),
    ),
  },
  { ref: 'User', description: 'The representation of an WorkMail user.' },
)

export type User = Static<typeof UserSchema>

export const UsersSchema = Type.Array(UserSchema, { ref: 'Users' })

export type Users = Static<typeof UsersSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    Users: Type.Optional(
      Type.Intersect([
        UsersSchema,
        Type.Any({ description: 'The overview of users for an organization.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' The token to use to retrieve the next page of results. This value is `null` when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier for the organization under which the users exist.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. The first call does not contain any tokens.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListUsersRequest' },
)

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const PutAccessControlRuleResponseSchema = Type.Object(
  {},
  { ref: 'PutAccessControlRuleResponse' },
)

export type PutAccessControlRuleResponse = Static<typeof PutAccessControlRuleResponseSchema>

export const PutAccessControlRuleRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      AccessControlRuleNameSchema,
      Type.Any({ description: 'The rule name.' }),
    ]),
    Effect: Type.Intersect([
      AccessControlRuleEffectSchema,
      Type.Any({ description: 'The rule effect.' }),
    ]),
    Description: Type.Intersect([
      AccessControlRuleDescriptionSchema,
      Type.Any({ description: 'The rule description.' }),
    ]),
    IpRanges: Type.Optional(
      Type.Intersect([
        IpRangeListSchema,
        Type.Any({ description: 'IPv4 CIDR ranges to include in the rule.' }),
      ]),
    ),
    NotIpRanges: Type.Optional(
      Type.Intersect([
        IpRangeListSchema,
        Type.Any({ description: 'IPv4 CIDR ranges to exclude from the rule.' }),
      ]),
    ),
    Actions: Type.Optional(
      Type.Intersect([
        ActionsListSchema,
        Type.Any({
          description:
            'Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        }),
      ]),
    ),
    NotActions: Type.Optional(
      Type.Intersect([
        ActionsListSchema,
        Type.Any({
          description:
            'Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.',
        }),
      ]),
    ),
    UserIds: Type.Optional(
      Type.Intersect([
        UserIdListSchema,
        Type.Any({ description: 'User IDs to include in the rule.' }),
      ]),
    ),
    NotUserIds: Type.Optional(
      Type.Intersect([
        UserIdListSchema,
        Type.Any({ description: 'User IDs to exclude from the rule.' }),
      ]),
    ),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier of the organization.' }),
    ]),
    ImpersonationRoleIds: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdListSchema,
        Type.Any({ description: 'Impersonation role IDs to include in the rule.' }),
      ]),
    ),
    NotImpersonationRoleIds: Type.Optional(
      Type.Intersect([
        ImpersonationRoleIdListSchema,
        Type.Any({ description: 'Impersonation role IDs to exclude from the rule.' }),
      ]),
    ),
  },
  { ref: 'PutAccessControlRuleRequest' },
)

export type PutAccessControlRuleRequest = Static<typeof PutAccessControlRuleRequestSchema>

export const PutEmailMonitoringConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'PutEmailMonitoringConfigurationResponse' },
)

export type PutEmailMonitoringConfigurationResponse = Static<
  typeof PutEmailMonitoringConfigurationResponseSchema
>

export const PutEmailMonitoringConfigurationRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The ID of the organization for which the email monitoring configuration is set.',
      }),
    ]),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.',
      }),
    ]),
    LogGroupArn: Type.Intersect([
      LogGroupArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.',
      }),
    ]),
  },
  { ref: 'PutEmailMonitoringConfigurationRequest' },
)

export type PutEmailMonitoringConfigurationRequest = Static<
  typeof PutEmailMonitoringConfigurationRequestSchema
>

export const PutInboundDmarcSettingsResponseSchema = Type.Object(
  {},
  { ref: 'PutInboundDmarcSettingsResponse' },
)

export type PutInboundDmarcSettingsResponse = Static<typeof PutInboundDmarcSettingsResponseSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const PutInboundDmarcSettingsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The ID of the organization that you are applying the DMARC policy to.',
      }),
    ]),
    Enforced: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({ description: "Enforces or suspends a policy after it's applied." }),
    ]),
  },
  { ref: 'PutInboundDmarcSettingsRequest' },
)

export type PutInboundDmarcSettingsRequest = Static<typeof PutInboundDmarcSettingsRequestSchema>

export const PutMailboxPermissionsResponseSchema = Type.Object(
  {},
  { ref: 'PutMailboxPermissionsResponse' },
)

export type PutMailboxPermissionsResponse = Static<typeof PutMailboxPermissionsResponseSchema>

export const PutMailboxPermissionsRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier of the organization under which the user, group, or resource exists.',
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          'The identifier of the user, group, or resource for which to update mailbox permissions.',
      }),
    ]),
    GranteeId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description:
          'The identifier of the user, group, or resource to which to grant the permissions.',
      }),
    ]),
    PermissionValues: Type.Intersect([
      PermissionValuesSchema,
      Type.Any({
        description:
          'The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.',
      }),
    ]),
  },
  { ref: 'PutMailboxPermissionsRequest' },
)

export type PutMailboxPermissionsRequest = Static<typeof PutMailboxPermissionsRequestSchema>

export const PutMobileDeviceAccessOverrideResponseSchema = Type.Object(
  {},
  { ref: 'PutMobileDeviceAccessOverrideResponse' },
)

export type PutMobileDeviceAccessOverrideResponse = Static<
  typeof PutMobileDeviceAccessOverrideResponseSchema
>

export const PutMobileDeviceAccessOverrideRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'Identifies the WorkMail organization for which you create the override.',
      }),
    ]),
    UserId: Type.Intersect([
      EntityIdentifierSchema,
      Type.Any({
        description:
          '<p>The WorkMail user for which you create the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
      }),
    ]),
    DeviceId: Type.Intersect([
      DeviceIdSchema,
      Type.Any({
        description:
          'The mobile device for which you create the override. <code>DeviceId</code> is case insensitive.',
      }),
    ]),
    Effect: Type.Intersect([
      MobileDeviceAccessRuleEffectSchema,
      Type.Any({
        description: 'The effect of the override, <code>ALLOW</code> or <code>DENY</code>.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        Type.Any({ description: 'A description of the override.' }),
      ]),
    ),
  },
  { ref: 'PutMobileDeviceAccessOverrideRequest' },
)

export type PutMobileDeviceAccessOverrideRequest = Static<
  typeof PutMobileDeviceAccessOverrideRequestSchema
>

export const PutRetentionPolicyResponseSchema = Type.Object(
  {},
  { ref: 'PutRetentionPolicyResponse' },
)

export type PutRetentionPolicyResponse = Static<typeof PutRetentionPolicyResponseSchema>

export const PolicyDescriptionSchema = Type.String({
  ref: 'PolicyDescription',
  pattern: "[\\w\\d\\s\\S\\-!?=,.;:'_]+",
  maxLength: 256,
})

export type PolicyDescription = Static<typeof PolicyDescriptionSchema>

export const PutRetentionPolicyRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The organization ID.' }),
    ]),
    Id: Type.Optional(
      Type.Intersect([ShortStringSchema, Type.Any({ description: 'The retention policy ID.' })]),
    ),
    Name: Type.Intersect([
      ShortStringSchema,
      Type.Any({ description: 'The retention policy name.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        PolicyDescriptionSchema,
        Type.Any({ description: 'The retention policy description.' }),
      ]),
    ),
    FolderConfigurations: Type.Intersect([
      FolderConfigurationsSchema,
      Type.Any({ description: 'The retention policy folder configurations.' }),
    ]),
  },
  { ref: 'PutRetentionPolicyRequest' },
)

export type PutRetentionPolicyRequest = Static<typeof PutRetentionPolicyRequestSchema>

export const RegisterMailDomainResponseSchema = Type.Object(
  {},
  { ref: 'RegisterMailDomainResponse' },
)

export type RegisterMailDomainResponse = Static<typeof RegisterMailDomainResponseSchema>

export const RegisterMailDomainRequestSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        IdempotencyClientTokenSchema,
        Type.Any({ description: 'Idempotency token used when retrying requests.' }),
      ]),
    ),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: "The WorkMail organization under which you're creating the domain.",
      }),
    ]),
    DomainName: Type.Intersect([
      WorkMailDomainNameSchema,
      Type.Any({ description: 'The name of the mail domain to create in WorkMail and SES.' }),
    ]),
  },
  { ref: 'RegisterMailDomainRequest' },
)

export type RegisterMailDomainRequest = Static<typeof RegisterMailDomainRequestSchema>

export const RegisterToWorkMailResponseSchema = Type.Object(
  {},
  { ref: 'RegisterToWorkMailResponse' },
)

export type RegisterToWorkMailResponse = Static<typeof RegisterToWorkMailResponseSchema>

export const RegisterToWorkMailRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier for the organization under which the user, group, or resource exists.',
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier for the user, group, or resource to be updated.' }),
    ]),
    Email: Type.Intersect([
      EmailAddressSchema,
      Type.Any({ description: 'The email for the user, group, or resource to be updated.' }),
    ]),
  },
  { ref: 'RegisterToWorkMailRequest' },
)

export type RegisterToWorkMailRequest = Static<typeof RegisterToWorkMailRequestSchema>

export const EntityAlreadyRegisteredExceptionSchema = Type.Any({
  ref: 'EntityAlreadyRegisteredException',
})

export type EntityAlreadyRegisteredException = Static<typeof EntityAlreadyRegisteredExceptionSchema>

export const ResetPasswordResponseSchema = Type.Object({}, { ref: 'ResetPasswordResponse' })

export type ResetPasswordResponse = Static<typeof ResetPasswordResponseSchema>

export const ResetPasswordRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier of the organization that contains the user for which the password is reset.',
      }),
    ]),
    UserId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifier of the user for whom the password is reset.' }),
    ]),
    Password: Type.Intersect([
      PasswordSchema,
      Type.Any({ description: 'The new password for the user.' }),
    ]),
  },
  { ref: 'ResetPasswordRequest' },
)

export type ResetPasswordRequest = Static<typeof ResetPasswordRequestSchema>

export const StartMailboxExportJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([MailboxExportJobIdSchema, Type.Any({ description: 'The job ID.' })]),
    ),
  },
  { ref: 'StartMailboxExportJobResponse' },
)

export type StartMailboxExportJobResponse = Static<typeof StartMailboxExportJobResponseSchema>

export const StartMailboxExportJobRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      IdempotencyClientTokenSchema,
      Type.Any({ description: 'The idempotency token for the client request.' }),
    ]),
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The identifier associated with the organization.' }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({
        description: 'The identifier of the user or resource associated with the mailbox.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The mailbox export job description.' }),
      ]),
    ),
    RoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the S3 bucket.',
      }),
    ]),
    KmsKeyArn: Type.Intersect([
      KmsKeyArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.',
      }),
    ]),
    S3BucketName: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'The name of the S3 bucket.' }),
    ]),
    S3Prefix: Type.Intersect([
      S3ObjectKeySchema,
      Type.Any({ description: 'The S3 bucket prefix.' }),
    ]),
  },
  { ref: 'StartMailboxExportJobRequest' },
)

export type StartMailboxExportJobRequest = Static<typeof StartMailboxExportJobRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The resource ARN.' }),
    ]),
    Tags: Type.Intersect([TagListSchema, Type.Any({ description: 'The tag key-value pairs.' })]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const TestAvailabilityConfigurationResponseSchema = Type.Object(
  {
    TestPassed: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Boolean indicating whether the test passed or failed.' }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'String containing the reason for a failed test if <code>TestPassed</code> is false.',
        }),
      ]),
    ),
  },
  { ref: 'TestAvailabilityConfigurationResponse' },
)

export type TestAvailabilityConfigurationResponse = Static<
  typeof TestAvailabilityConfigurationResponseSchema
>

export const TestAvailabilityConfigurationRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization where the availability provider will be tested.',
      }),
    ]),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'The domain to which the provider applies. If this field is provided, a stored availability provider associated to this domain name will be tested.',
        }),
      ]),
    ),
    EwsProvider: Type.Optional(EwsAvailabilityProviderSchema),
    LambdaProvider: Type.Optional(LambdaAvailabilityProviderSchema),
  },
  { ref: 'TestAvailabilityConfigurationRequest' },
)

export type TestAvailabilityConfigurationRequest = Static<
  typeof TestAvailabilityConfigurationRequestSchema
>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      AmazonResourceNameSchema,
      Type.Any({ description: 'The resource ARN.' }),
    ]),
    TagKeys: Type.Intersect([TagKeyListSchema, Type.Any({ description: 'The tag keys.' })]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAvailabilityConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAvailabilityConfigurationResponse' },
)

export type UpdateAvailabilityConfigurationResponse = Static<
  typeof UpdateAvailabilityConfigurationResponseSchema
>

export const UpdateAvailabilityConfigurationRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be updated.',
      }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The domain to which the provider applies the availability configuration.',
      }),
    ]),
    EwsProvider: Type.Optional(
      Type.Intersect([
        EwsAvailabilityProviderSchema,
        Type.Any({
          description:
            'The EWS availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
        }),
      ]),
    ),
    LambdaProvider: Type.Optional(
      Type.Intersect([
        LambdaAvailabilityProviderSchema,
        Type.Any({
          description:
            'The Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAvailabilityConfigurationRequest' },
)

export type UpdateAvailabilityConfigurationRequest = Static<
  typeof UpdateAvailabilityConfigurationRequestSchema
>

export const UpdateDefaultMailDomainResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDefaultMailDomainResponse' },
)

export type UpdateDefaultMailDomainResponse = Static<typeof UpdateDefaultMailDomainResponseSchema>

export const UpdateDefaultMailDomainRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization for which to list domains.' }),
    ]),
    DomainName: Type.Intersect([
      WorkMailDomainNameSchema,
      Type.Any({ description: 'The domain name that will become the default domain.' }),
    ]),
  },
  { ref: 'UpdateDefaultMailDomainRequest' },
)

export type UpdateDefaultMailDomainRequest = Static<typeof UpdateDefaultMailDomainRequestSchema>

export const UpdateImpersonationRoleResponseSchema = Type.Object(
  {},
  { ref: 'UpdateImpersonationRoleResponse' },
)

export type UpdateImpersonationRoleResponse = Static<typeof UpdateImpersonationRoleResponseSchema>

export const UpdateImpersonationRoleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The WorkMail organization that contains the impersonation role to update.',
      }),
    ]),
    ImpersonationRoleId: Type.Intersect([
      ImpersonationRoleIdSchema,
      Type.Any({ description: 'The ID of the impersonation role to update.' }),
    ]),
    Name: Type.Intersect([
      ImpersonationRoleNameSchema,
      Type.Any({ description: 'The updated impersonation role name.' }),
    ]),
    Type: Type.Intersect([
      ImpersonationRoleTypeSchema,
      Type.Any({ description: 'The updated impersonation role type.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        ImpersonationRoleDescriptionSchema,
        Type.Any({ description: 'The updated impersonation role description.' }),
      ]),
    ),
    Rules: Type.Intersect([
      ImpersonationRuleListSchema,
      Type.Any({ description: 'The updated list of rules.' }),
    ]),
  },
  { ref: 'UpdateImpersonationRoleRequest' },
)

export type UpdateImpersonationRoleRequest = Static<typeof UpdateImpersonationRoleRequestSchema>

export const UpdateMailboxQuotaResponseSchema = Type.Object(
  {},
  { ref: 'UpdateMailboxQuotaResponse' },
)

export type UpdateMailboxQuotaResponse = Static<typeof UpdateMailboxQuotaResponseSchema>

export const UpdateMailboxQuotaRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier for the organization that contains the user for whom to update the mailbox quota.',
      }),
    ]),
    UserId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The identifer for the user for whom to update the mailbox quota.' }),
    ]),
    MailboxQuota: Type.Intersect([
      MailboxQuotaSchema,
      Type.Any({ description: 'The updated mailbox quota, in MB, for the specified user.' }),
    ]),
  },
  { ref: 'UpdateMailboxQuotaRequest' },
)

export type UpdateMailboxQuotaRequest = Static<typeof UpdateMailboxQuotaRequestSchema>

export const UpdateMobileDeviceAccessRuleResponseSchema = Type.Object(
  {},
  { ref: 'UpdateMobileDeviceAccessRuleResponse' },
)

export type UpdateMobileDeviceAccessRuleResponse = Static<
  typeof UpdateMobileDeviceAccessRuleResponseSchema
>

export const UpdateMobileDeviceAccessRuleRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({ description: 'The WorkMail organization under which the rule will be updated.' }),
    ]),
    MobileDeviceAccessRuleId: Type.Intersect([
      MobileDeviceAccessRuleIdSchema,
      Type.Any({ description: 'The identifier of the rule to be updated.' }),
    ]),
    Name: Type.Intersect([
      MobileDeviceAccessRuleNameSchema,
      Type.Any({ description: 'The updated rule name.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        MobileDeviceAccessRuleDescriptionSchema,
        Type.Any({ description: 'The updated rule description.' }),
      ]),
    ),
    Effect: Type.Intersect([
      MobileDeviceAccessRuleEffectSchema,
      Type.Any({
        description:
          'The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.',
      }),
    ]),
    DeviceTypes: Type.Optional(
      Type.Intersect([
        DeviceTypeListSchema,
        Type.Any({ description: 'Device types that the updated rule will match.' }),
      ]),
    ),
    NotDeviceTypes: Type.Optional(
      Type.Intersect([
        DeviceTypeListSchema,
        Type.Any({
          description:
            'Device types that the updated rule <b>will not</b> match. All other device types will match.',
        }),
      ]),
    ),
    DeviceModels: Type.Optional(
      Type.Intersect([
        DeviceModelListSchema,
        Type.Any({ description: 'Device models that the updated rule will match.' }),
      ]),
    ),
    NotDeviceModels: Type.Optional(
      Type.Intersect([
        DeviceModelListSchema,
        Type.Any({
          description:
            'Device models that the updated rule <b>will not</b> match. All other device models will match.',
        }),
      ]),
    ),
    DeviceOperatingSystems: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemListSchema,
        Type.Any({ description: 'Device operating systems that the updated rule will match.' }),
      ]),
    ),
    NotDeviceOperatingSystems: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemListSchema,
        Type.Any({
          description:
            'Device operating systems that the updated rule <b>will not</b> match. All other device operating systems will match.',
        }),
      ]),
    ),
    DeviceUserAgents: Type.Optional(
      Type.Intersect([
        DeviceUserAgentListSchema,
        Type.Any({ description: 'User agents that the updated rule will match.' }),
      ]),
    ),
    NotDeviceUserAgents: Type.Optional(
      Type.Intersect([
        DeviceUserAgentListSchema,
        Type.Any({
          description:
            'User agents that the updated rule <b>will not</b> match. All other user agents will match.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMobileDeviceAccessRuleRequest' },
)

export type UpdateMobileDeviceAccessRuleRequest = Static<
  typeof UpdateMobileDeviceAccessRuleRequestSchema
>

export const UpdatePrimaryEmailAddressResponseSchema = Type.Object(
  {},
  { ref: 'UpdatePrimaryEmailAddressResponse' },
)

export type UpdatePrimaryEmailAddressResponse = Static<
  typeof UpdatePrimaryEmailAddressResponseSchema
>

export const UpdatePrimaryEmailAddressRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description: 'The organization that contains the user, group, or resource to update.',
      }),
    ]),
    EntityId: Type.Intersect([
      WorkMailIdentifierSchema,
      Type.Any({ description: 'The user, group, or resource to update.' }),
    ]),
    Email: Type.Intersect([
      EmailAddressSchema,
      Type.Any({ description: 'The value of the email to be updated as primary.' }),
    ]),
  },
  { ref: 'UpdatePrimaryEmailAddressRequest' },
)

export type UpdatePrimaryEmailAddressRequest = Static<typeof UpdatePrimaryEmailAddressRequestSchema>

export const UpdateResourceResponseSchema = Type.Object({}, { ref: 'UpdateResourceResponse' })

export type UpdateResourceResponse = Static<typeof UpdateResourceResponseSchema>

export const UpdateResourceRequestSchema = Type.Object(
  {
    OrganizationId: Type.Intersect([
      OrganizationIdSchema,
      Type.Any({
        description:
          'The identifier associated with the organization for which the resource is updated.',
      }),
    ]),
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The identifier of the resource to be updated.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the resource to be updated.' }),
      ]),
    ),
    BookingOptions: Type.Optional(
      Type.Intersect([
        BookingOptionsSchema,
        Type.Any({ description: "The resource's booking options to be updated." }),
      ]),
    ),
  },
  { ref: 'UpdateResourceRequest' },
)

export type UpdateResourceRequest = Static<typeof UpdateResourceRequestSchema>

export const InvalidConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidConfigurationException',
})

export type InvalidConfigurationException = Static<typeof InvalidConfigurationExceptionSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
