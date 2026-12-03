import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IdentityPoolIdSchema = z
  .string()
  .regex(/[\w-]+:[0-9a-f-]+/)
  .min(1)
  .max(55)

export type IdentityPoolId = z.infer<typeof IdentityPoolIdSchema>

export const IdentityPoolNameSchema = z
  .string()
  .regex(/[\w\s+=,.@-]+/)
  .min(1)
  .max(128)

export type IdentityPoolName = z.infer<typeof IdentityPoolNameSchema>

export const IdentityPoolUnauthenticatedSchema = z.boolean()

export type IdentityPoolUnauthenticated = z.infer<typeof IdentityPoolUnauthenticatedSchema>

export const ClassicFlowSchema = z.boolean()

export type ClassicFlow = z.infer<typeof ClassicFlowSchema>

export const IdentityProviderIdSchema = z
  .string()
  .regex(/[\w.;_\/-]+/)
  .min(1)
  .max(128)

export type IdentityProviderId = z.infer<typeof IdentityProviderIdSchema>

export const IdentityProvidersSchema = z.record(z.string(), IdentityProviderIdSchema)

export type IdentityProviders = z.infer<typeof IdentityProvidersSchema>

export const DeveloperProviderNameSchema = z
  .string()
  .regex(/[\w._-]+/)
  .min(1)
  .max(128)

export type DeveloperProviderName = z.infer<typeof DeveloperProviderNameSchema>

export const ARNStringSchema = z.string().min(20).max(2048)

export type ARNString = z.infer<typeof ARNStringSchema>

export const OIDCProviderListSchema = z.array(ARNStringSchema)

export type OIDCProviderList = z.infer<typeof OIDCProviderListSchema>

export const CognitoIdentityProviderNameSchema = z
  .string()
  .regex(/[\w._:\/-]+/)
  .min(1)
  .max(128)

export type CognitoIdentityProviderName = z.infer<typeof CognitoIdentityProviderNameSchema>

export const CognitoIdentityProviderClientIdSchema = z
  .string()
  .regex(/[\w_]+/)
  .min(1)
  .max(128)

export type CognitoIdentityProviderClientId = z.infer<typeof CognitoIdentityProviderClientIdSchema>

export const CognitoIdentityProviderTokenCheckSchema = z.boolean()

export type CognitoIdentityProviderTokenCheck = z.infer<
  typeof CognitoIdentityProviderTokenCheckSchema
>

export const CognitoIdentityProviderSchema = z
  .object({
    ProviderName: z
      .intersection(
        CognitoIdentityProviderNameSchema,
        z
          .any()
          .meta({
            description:
              'The provider name for an Amazon Cognito user pool. For example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>.',
          }),
      )
      .exactOptional(),
    ClientId: z
      .intersection(
        CognitoIdentityProviderClientIdSchema,
        z.any().meta({ description: 'The client ID for the Amazon Cognito user pool.' }),
      )
      .exactOptional(),
    ServerSideTokenCheck: z
      .intersection(
        CognitoIdentityProviderTokenCheckSchema,
        z
          .any()
          .meta({
            description:
              '<p>TRUE if server-side token validation is enabled for the identity provider’s token.</p> <p>Once you set <code>ServerSideTokenCheck</code> to TRUE for an identity pool, that identity pool will check with the integrated user pools to make sure that the user has not been globally signed out or deleted before the identity pool provides an OIDC token or AWS credentials for the user.</p> <p>If the user is signed out or deleted, the identity pool will return a 400 Not Authorized error.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A provider representing an Amazon Cognito user pool and its client ID.' })

export type CognitoIdentityProvider = z.infer<typeof CognitoIdentityProviderSchema>

export const CognitoIdentityProviderListSchema = z.array(CognitoIdentityProviderSchema)

export type CognitoIdentityProviderList = z.infer<typeof CognitoIdentityProviderListSchema>

export const SAMLProviderListSchema = z.array(ARNStringSchema)

export type SAMLProviderList = z.infer<typeof SAMLProviderListSchema>

export const TagValueTypeSchema = z.string().min(0).max(256)

export type TagValueType = z.infer<typeof TagValueTypeSchema>

export const IdentityPoolTagsTypeSchema = z.record(z.string(), TagValueTypeSchema)

export type IdentityPoolTagsType = z.infer<typeof IdentityPoolTagsTypeSchema>

export const IdentityPoolSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
    IdentityPoolName: z.intersection(
      IdentityPoolNameSchema,
      z.any().meta({ description: 'A string that you provide.' }),
    ),
    AllowUnauthenticatedIdentities: z.intersection(
      IdentityPoolUnauthenticatedSchema,
      z.any().meta({ description: 'TRUE if the identity pool supports unauthenticated logins.' }),
    ),
    AllowClassicFlow: z
      .intersection(
        ClassicFlowSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    SupportedLoginProviders: z
      .intersection(
        IdentityProvidersSchema,
        z
          .any()
          .meta({
            description: 'Optional key:value pairs mapping provider names to provider app IDs.',
          }),
      )
      .exactOptional(),
    DeveloperProviderName: z
      .intersection(
        DeveloperProviderNameSchema,
        z.any().meta({ description: 'The "domain" by which Cognito will refer to your users.' }),
      )
      .exactOptional(),
    OpenIdConnectProviderARNs: z
      .intersection(
        OIDCProviderListSchema,
        z.any().meta({ description: 'The ARNs of the OpenID Connect providers.' }),
      )
      .exactOptional(),
    CognitoIdentityProviders: z
      .intersection(
        CognitoIdentityProviderListSchema,
        z
          .any()
          .meta({
            description: 'A list representing an Amazon Cognito user pool and its client ID.',
          }),
      )
      .exactOptional(),
    SamlProviderARNs: z
      .intersection(
        SAMLProviderListSchema,
        z
          .any()
          .meta({
            description:
              'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
          }),
      )
      .exactOptional(),
    IdentityPoolTags: z
      .intersection(
        IdentityPoolTagsTypeSchema,
        z
          .any()
          .meta({
            description:
              'The tags that are assigned to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object representing an Amazon Cognito identity pool.' })

export type IdentityPool = z.infer<typeof IdentityPoolSchema>

export const CreateIdentityPoolInputSchema = z
  .object({
    IdentityPoolName: z.intersection(
      IdentityPoolNameSchema,
      z.any().meta({ description: 'A string that you provide.' }),
    ),
    AllowUnauthenticatedIdentities: z.intersection(
      IdentityPoolUnauthenticatedSchema,
      z.any().meta({ description: 'TRUE if the identity pool supports unauthenticated logins.' }),
    ),
    AllowClassicFlow: z
      .intersection(
        ClassicFlowSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    SupportedLoginProviders: z
      .intersection(
        IdentityProvidersSchema,
        z
          .any()
          .meta({
            description: 'Optional key:value pairs mapping provider names to provider app IDs.',
          }),
      )
      .exactOptional(),
    DeveloperProviderName: z
      .intersection(
        DeveloperProviderNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The "domain" by which Cognito will refer to your users. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (<code>.</code>), underscore (<code>_</code>), and dash (<code>-</code>).</p> <p>Once you have set a developer provider name, you cannot change it. Please take care in setting this parameter.</p>',
          }),
      )
      .exactOptional(),
    OpenIdConnectProviderARNs: z
      .intersection(
        OIDCProviderListSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Names (ARN) of the OpenID Connect providers.',
          }),
      )
      .exactOptional(),
    CognitoIdentityProviders: z
      .intersection(
        CognitoIdentityProviderListSchema,
        z
          .any()
          .meta({ description: 'An array of Amazon Cognito user pools and their client IDs.' }),
      )
      .exactOptional(),
    SamlProviderARNs: z
      .intersection(
        SAMLProviderListSchema,
        z
          .any()
          .meta({
            description:
              'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
          }),
      )
      .exactOptional(),
    IdentityPoolTags: z
      .intersection(
        IdentityPoolTagsTypeSchema,
        z
          .any()
          .meta({
            description:
              'Tags to assign to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the CreateIdentityPool action.' })

export type CreateIdentityPoolInput = z.infer<typeof CreateIdentityPoolInputSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const ResourceConflictExceptionSchema = z.any()

export type ResourceConflictException = z.infer<typeof ResourceConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any()

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const IdentityIdSchema = z
  .string()
  .regex(/[\w-]+:[0-9a-f-]+/)
  .min(1)
  .max(55)

export type IdentityId = z.infer<typeof IdentityIdSchema>

export const ErrorCodeSchema = z.enum(['AccessDenied', 'InternalServerError'])

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const UnprocessedIdentityIdSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'The error code indicating the type of error that occurred.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
  })

export type UnprocessedIdentityId = z.infer<typeof UnprocessedIdentityIdSchema>

export const UnprocessedIdentityIdListSchema = z.array(UnprocessedIdentityIdSchema).max(60)

export type UnprocessedIdentityIdList = z.infer<typeof UnprocessedIdentityIdListSchema>

export const DeleteIdentitiesResponseSchema = z
  .object({
    UnprocessedIdentityIds: z
      .intersection(
        UnprocessedIdentityIdListSchema,
        z
          .any()
          .meta({
            description:
              'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Returned in response to a successful <code>DeleteIdentities</code> operation.',
  })

export type DeleteIdentitiesResponse = z.infer<typeof DeleteIdentitiesResponseSchema>

export const IdentityIdListSchema = z.array(IdentityIdSchema).min(1).max(60)

export type IdentityIdList = z.infer<typeof IdentityIdListSchema>

export const DeleteIdentitiesInputSchema = z
  .object({
    IdentityIdsToDelete: z.intersection(
      IdentityIdListSchema,
      z.any().meta({ description: 'A list of 1-60 identities that you want to delete.' }),
    ),
  })
  .meta({ description: 'Input to the <code>DeleteIdentities</code> action.' })

export type DeleteIdentitiesInput = z.infer<typeof DeleteIdentitiesInputSchema>

export const DeleteIdentityPoolInputSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
  })
  .meta({ description: 'Input to the DeleteIdentityPool action.' })

export type DeleteIdentityPoolInput = z.infer<typeof DeleteIdentityPoolInputSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const IdentityProviderNameSchema = z.string().min(1).max(128)

export type IdentityProviderName = z.infer<typeof IdentityProviderNameSchema>

export const LoginsListSchema = z.array(IdentityProviderNameSchema)

export type LoginsList = z.infer<typeof LoginsListSchema>

export const DateTypeSchema = z.iso.datetime({ offset: true })

export type DateType = z.infer<typeof DateTypeSchema>

export const IdentityDescriptionSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
    Logins: z
      .intersection(LoginsListSchema, z.any().meta({ description: 'The provider names.' }))
      .exactOptional(),
    CreationDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'Date on which the identity was created.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'Date on which the identity was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of the identity.' })

export type IdentityDescription = z.infer<typeof IdentityDescriptionSchema>

export const DescribeIdentityInputSchema = z
  .object({
    IdentityId: z.intersection(
      IdentityIdSchema,
      z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
    ),
  })
  .meta({ description: 'Input to the <code>DescribeIdentity</code> action.' })

export type DescribeIdentityInput = z.infer<typeof DescribeIdentityInputSchema>

export const DescribeIdentityPoolInputSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
  })
  .meta({ description: 'Input to the DescribeIdentityPool action.' })

export type DescribeIdentityPoolInput = z.infer<typeof DescribeIdentityPoolInputSchema>

export const AccessKeyStringSchema = z.string()

export type AccessKeyString = z.infer<typeof AccessKeyStringSchema>

export const SecretKeyStringSchema = z.string()

export type SecretKeyString = z.infer<typeof SecretKeyStringSchema>

export const SessionTokenStringSchema = z.string()

export type SessionTokenString = z.infer<typeof SessionTokenStringSchema>

export const CredentialsSchema = z
  .object({
    AccessKeyId: z
      .intersection(
        AccessKeyStringSchema,
        z.any().meta({ description: 'The Access Key portion of the credentials.' }),
      )
      .exactOptional(),
    SecretKey: z
      .intersection(
        SecretKeyStringSchema,
        z.any().meta({ description: 'The Secret Access Key portion of the credentials' }),
      )
      .exactOptional(),
    SessionToken: z
      .intersection(
        SessionTokenStringSchema,
        z.any().meta({ description: 'The Session Token portion of the credentials' }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        DateTypeSchema,
        z.any().meta({ description: 'The date at which these credentials will expire.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Credentials for the provided identity ID.' })

export type Credentials = z.infer<typeof CredentialsSchema>

export const GetCredentialsForIdentityResponseSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
    Credentials: z
      .intersection(
        CredentialsSchema,
        z.any().meta({ description: 'Credentials for the provided identity ID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returned in response to a successful <code>GetCredentialsForIdentity</code> operation.',
  })

export type GetCredentialsForIdentityResponse = z.infer<
  typeof GetCredentialsForIdentityResponseSchema
>

export const IdentityProviderTokenSchema = z.string().min(1).max(50000)

export type IdentityProviderToken = z.infer<typeof IdentityProviderTokenSchema>

export const LoginsMapSchema = z.record(z.string(), IdentityProviderTokenSchema)

export type LoginsMap = z.infer<typeof LoginsMapSchema>

export const GetCredentialsForIdentityInputSchema = z
  .object({
    IdentityId: z.intersection(
      IdentityIdSchema,
      z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
    ),
    Logins: z
      .intersection(
        LoginsMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A set of optional name-value pairs that map provider names to provider tokens. The name-value pair will follow the syntax "provider_name": "provider_user_identifier".</p> <p>Logins should not be specified when trying to get credentials for an unauthenticated identity.</p> <p>The Logins parameter is required when using identities associated with external identity providers such as Facebook. For examples of <code>Logins</code> maps, see the code examples in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/external-identity-providers.html">External Identity Providers</a> section of the Amazon Cognito Developer Guide.</p>',
          }),
      )
      .exactOptional(),
    CustomRoleArn: z
      .intersection(
        ARNStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role to be assumed when multiple roles were received in the token from the identity provider. For example, a SAML-based identity provider. This parameter is optional for identity providers that do not support role customization.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the <code>GetCredentialsForIdentity</code> action.' })

export type GetCredentialsForIdentityInput = z.infer<typeof GetCredentialsForIdentityInputSchema>

export const InvalidIdentityPoolConfigurationExceptionSchema = z.any()

export type InvalidIdentityPoolConfigurationException = z.infer<
  typeof InvalidIdentityPoolConfigurationExceptionSchema
>

export const ExternalServiceExceptionSchema = z.any()

export type ExternalServiceException = z.infer<typeof ExternalServiceExceptionSchema>

export const GetIdResponseSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returned in response to a GetId request.' })

export type GetIdResponse = z.infer<typeof GetIdResponseSchema>

export const AccountIdSchema = z.string().regex(/\d+/).min(1).max(15)

export type AccountId = z.infer<typeof AccountIdSchema>

export const GetIdInputSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'A standard AWS account ID (9+ digits).' }),
      )
      .exactOptional(),
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
    Logins: z
      .intersection(
        LoginsMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>A set of optional name-value pairs that map provider names to provider tokens. The available provider names for <code>Logins</code> are as follows:</p> <ul> <li> <p>Facebook: <code>graph.facebook.com</code> </p> </li> <li> <p>Amazon Cognito user pool: <code>cognito-idp.&lt;region&gt;.amazonaws.com/&lt;YOUR_USER_POOL_ID&gt;</code>, for example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>. </p> </li> <li> <p>Google: <code>accounts.google.com</code> </p> </li> <li> <p>Amazon: <code>www.amazon.com</code> </p> </li> <li> <p>Twitter: <code>api.twitter.com</code> </p> </li> <li> <p>Digits: <code>www.digits.com</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the GetId action.' })

export type GetIdInput = z.infer<typeof GetIdInputSchema>

export const RolesMapSchema = z.record(z.string(), ARNStringSchema)

export type RolesMap = z.infer<typeof RolesMapSchema>

export const RoleMappingTypeSchema = z.enum(['Token', 'Rules'])

export type RoleMappingType = z.infer<typeof RoleMappingTypeSchema>

export const AmbiguousRoleResolutionTypeSchema = z.enum(['AuthenticatedRole', 'Deny'])

export type AmbiguousRoleResolutionType = z.infer<typeof AmbiguousRoleResolutionTypeSchema>

export const ClaimNameSchema = z
  .string()
  .regex(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .min(1)
  .max(64)

export type ClaimName = z.infer<typeof ClaimNameSchema>

export const MappingRuleMatchTypeSchema = z.enum(['Equals', 'Contains', 'StartsWith', 'NotEqual'])

export type MappingRuleMatchType = z.infer<typeof MappingRuleMatchTypeSchema>

export const ClaimValueSchema = z.string().min(1).max(128)

export type ClaimValue = z.infer<typeof ClaimValueSchema>

export const MappingRuleSchema = z
  .object({
    Claim: z.intersection(
      ClaimNameSchema,
      z
        .any()
        .meta({
          description:
            'The claim name that must be present in the token, for example, "isAdmin" or "paid".',
        }),
    ),
    MatchType: z.intersection(
      MappingRuleMatchTypeSchema,
      z
        .any()
        .meta({
          description:
            'The match condition that specifies how closely the claim value in the IdP token must match <code>Value</code>.',
        }),
    ),
    Value: z.intersection(
      ClaimValueSchema,
      z
        .any()
        .meta({
          description: 'A brief string that the claim must match, for example, "paid" or "yes".',
        }),
    ),
    RoleARN: z.intersection(ARNStringSchema, z.any().meta({ description: 'The role ARN.' })),
  })
  .meta({
    description: 'A rule that maps a claim name, a claim value, and a match type to a role ARN.',
  })

export type MappingRule = z.infer<typeof MappingRuleSchema>

export const MappingRulesListSchema = z.array(MappingRuleSchema).min(1).max(400)

export type MappingRulesList = z.infer<typeof MappingRulesListSchema>

export const RulesConfigurationTypeSchema = z
  .object({
    Rules: z.intersection(
      MappingRulesListSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of rules. You can specify up to 25 rules per identity provider.</p> <p>Rules are evaluated in order. The first one to match specifies the role.</p>',
        }),
    ),
  })
  .meta({ description: 'A container for rules.' })

export type RulesConfigurationType = z.infer<typeof RulesConfigurationTypeSchema>

export const RoleMappingSchema = z
  .object({
    Type: z.intersection(
      RoleMappingTypeSchema,
      z
        .any()
        .meta({
          description:
            'The role mapping type. Token will use <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims from the Cognito identity provider token to map groups to roles. Rules will attempt to match claims from the token to map to a role.',
        }),
    ),
    AmbiguousRoleResolution: z
      .intersection(
        AmbiguousRoleResolutionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you specify Token or Rules as the <code>Type</code>, <code>AmbiguousRoleResolution</code> is required.</p> <p>Specifies the action to be taken if either no rules match the claim value for the <code>Rules</code> type, or there is no <code>cognito:preferred_role</code> claim and there are multiple <code>cognito:roles</code> matches for the <code>Token</code> type.</p>',
          }),
      )
      .exactOptional(),
    RulesConfiguration: z
      .intersection(
        RulesConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The rules to be used for mapping users to roles.</p> <p>If you specify Rules as the role mapping type, <code>RulesConfiguration</code> is required.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A role mapping.' })

export type RoleMapping = z.infer<typeof RoleMappingSchema>

export const RoleMappingMapSchema = z.record(z.string(), RoleMappingSchema)

export type RoleMappingMap = z.infer<typeof RoleMappingMapSchema>

export const GetIdentityPoolRolesResponseSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
      )
      .exactOptional(),
    Roles: z
      .intersection(
        RolesMapSchema,
        z
          .any()
          .meta({
            description:
              'The map of roles associated with this pool. Currently only authenticated and unauthenticated roles are supported.',
          }),
      )
      .exactOptional(),
    RoleMappings: z
      .intersection(
        RoleMappingMapSchema,
        z
          .any()
          .meta({
            description:
              'How users for a specific identity provider are to mapped to roles. This is a String-to-<a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returned in response to a successful <code>GetIdentityPoolRoles</code> operation.',
  })

export type GetIdentityPoolRolesResponse = z.infer<typeof GetIdentityPoolRolesResponseSchema>

export const GetIdentityPoolRolesInputSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
  })
  .meta({ description: 'Input to the <code>GetIdentityPoolRoles</code> action.' })

export type GetIdentityPoolRolesInput = z.infer<typeof GetIdentityPoolRolesInputSchema>

export const OIDCTokenSchema = z.string()

export type OIDCToken = z.infer<typeof OIDCTokenSchema>

export const GetOpenIdTokenResponseSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier in the format REGION:GUID. Note that the IdentityId returned may not match the one passed on input.',
          }),
      )
      .exactOptional(),
    Token: z
      .intersection(
        OIDCTokenSchema,
        z.any().meta({ description: 'An OpenID token, valid for 10 minutes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returned in response to a successful GetOpenIdToken request.' })

export type GetOpenIdTokenResponse = z.infer<typeof GetOpenIdTokenResponseSchema>

export const GetOpenIdTokenInputSchema = z
  .object({
    IdentityId: z.intersection(
      IdentityIdSchema,
      z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
    ),
    Logins: z
      .intersection(
        LoginsMapSchema,
        z
          .any()
          .meta({
            description:
              "A set of optional name-value pairs that map provider names to provider tokens. When using graph.facebook.com and www.amazon.com, supply the access_token returned from the provider's authflow. For accounts.google.com, an Amazon Cognito user pool provider, or any other OpenID Connect provider, always include the <code>id_token</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the GetOpenIdToken action.' })

export type GetOpenIdTokenInput = z.infer<typeof GetOpenIdTokenInputSchema>

export const GetOpenIdTokenForDeveloperIdentityResponseSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
    Token: z
      .intersection(OIDCTokenSchema, z.any().meta({ description: 'An OpenID token.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Returned in response to a successful <code>GetOpenIdTokenForDeveloperIdentity</code> request.',
  })

export type GetOpenIdTokenForDeveloperIdentityResponse = z.infer<
  typeof GetOpenIdTokenForDeveloperIdentityResponseSchema
>

export const PrincipalTagValueSchema = z.string().min(1).max(256)

export type PrincipalTagValue = z.infer<typeof PrincipalTagValueSchema>

export const PrincipalTagsSchema = z.record(z.string(), PrincipalTagValueSchema)

export type PrincipalTags = z.infer<typeof PrincipalTagsSchema>

export const TokenDurationSchema = z.int().min(1).max(86400)

export type TokenDuration = z.infer<typeof TokenDurationSchema>

export const GetOpenIdTokenForDeveloperIdentityInputSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
    Logins: z.intersection(
      LoginsMapSchema,
      z
        .any()
        .meta({
          description:
            'A set of optional name-value pairs that map provider names to provider tokens. Each name-value pair represents a user from a public provider or developer provider. If the user is from a developer provider, the name-value pair will follow the syntax <code>"developer_provider_name": "developer_user_identifier"</code>. The developer provider is the "domain" by which Cognito will refer to your users; you provided this domain while creating/updating the identity pool. The developer user identifier is an identifier from your backend that uniquely identifies a user. When you create an identity pool, you can specify the supported logins.',
        }),
    ),
    PrincipalTags: z
      .intersection(
        PrincipalTagsSchema,
        z
          .any()
          .meta({
            description:
              'Use this operation to configure attribute mappings for custom providers. ',
          }),
      )
      .exactOptional(),
    TokenDuration: z
      .intersection(
        TokenDurationSchema,
        z
          .any()
          .meta({
            description:
              "<p>The expiration time of the token, in seconds. You can specify a custom expiration time for the token so that you can cache it. If you don't provide an expiration time, the token is valid for 15 minutes. You can exchange the token with Amazon STS for temporary AWS credentials, which are valid for a maximum of one hour. The maximum token duration you can set is 24 hours. You should take care in setting the expiration time for a token, as there are significant security implications: an attacker could use a leaked token to access your AWS resources for the token's duration.</p> <note> <p>Please provide for a small grace period, usually no more than 5 minutes, to account for clock skew.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the <code>GetOpenIdTokenForDeveloperIdentity</code> action.' })

export type GetOpenIdTokenForDeveloperIdentityInput = z.infer<
  typeof GetOpenIdTokenForDeveloperIdentityInputSchema
>

export const DeveloperUserAlreadyRegisteredExceptionSchema = z.any()

export type DeveloperUserAlreadyRegisteredException = z.infer<
  typeof DeveloperUserAlreadyRegisteredExceptionSchema
>

export const UseDefaultsSchema = z.boolean()

export type UseDefaults = z.infer<typeof UseDefaultsSchema>

export const GetPrincipalTagAttributeMapResponseSchema = z.object({
  IdentityPoolId: z
    .intersection(
      IdentityPoolIdSchema,
      z
        .any()
        .meta({
          description:
            'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
        }),
    )
    .exactOptional(),
  IdentityProviderName: z
    .intersection(
      IdentityProviderNameSchema,
      z.any().meta({ description: 'You can use this operation to get the provider name.' }),
    )
    .exactOptional(),
  UseDefaults: z
    .intersection(
      UseDefaultsSchema,
      z.any().meta({ description: 'You can use this operation to list ' }),
    )
    .exactOptional(),
  PrincipalTags: z
    .intersection(
      PrincipalTagsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
        }),
    )
    .exactOptional(),
})

export type GetPrincipalTagAttributeMapResponse = z.infer<
  typeof GetPrincipalTagAttributeMapResponseSchema
>

export const GetPrincipalTagAttributeMapInputSchema = z.object({
  IdentityPoolId: z.intersection(
    IdentityPoolIdSchema,
    z
      .any()
      .meta({
        description:
          'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
      }),
  ),
  IdentityProviderName: z.intersection(
    IdentityProviderNameSchema,
    z.any().meta({ description: 'You can use this operation to get the provider name.' }),
  ),
})

export type GetPrincipalTagAttributeMapInput = z.infer<
  typeof GetPrincipalTagAttributeMapInputSchema
>

export const IdentitiesListSchema = z.array(IdentityDescriptionSchema)

export type IdentitiesList = z.infer<typeof IdentitiesListSchema>

export const PaginationKeySchema = z.string().regex(/[\S]+/).min(1).max(65535)

export type PaginationKey = z.infer<typeof PaginationKeySchema>

export const ListIdentitiesResponseSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
      )
      .exactOptional(),
    Identities: z
      .intersection(
        IdentitiesListSchema,
        z
          .any()
          .meta({
            description: 'An object containing a set of identities and associated mappings.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(PaginationKeySchema, z.any().meta({ description: 'A pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'The response to a ListIdentities request.' })

export type ListIdentitiesResponse = z.infer<typeof ListIdentitiesResponseSchema>

export const QueryLimitSchema = z.int().min(1).max(60)

export type QueryLimit = z.infer<typeof QueryLimitSchema>

export const HideDisabledSchema = z.boolean()

export type HideDisabled = z.infer<typeof HideDisabledSchema>

export const ListIdentitiesInputSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
    MaxResults: z.intersection(
      QueryLimitSchema,
      z.any().meta({ description: 'The maximum number of identities to return.' }),
    ),
    NextToken: z
      .intersection(PaginationKeySchema, z.any().meta({ description: 'A pagination token.' }))
      .exactOptional(),
    HideDisabled: z
      .intersection(
        HideDisabledSchema,
        z
          .any()
          .meta({
            description:
              'An optional boolean parameter that allows you to hide disabled identities. If omitted, the ListIdentities API will include disabled identities in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the ListIdentities action.' })

export type ListIdentitiesInput = z.infer<typeof ListIdentitiesInputSchema>

export const IdentityPoolShortDescriptionSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        IdentityPoolIdSchema,
        z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
      )
      .exactOptional(),
    IdentityPoolName: z
      .intersection(
        IdentityPoolNameSchema,
        z.any().meta({ description: 'A string that you provide.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of the identity pool.' })

export type IdentityPoolShortDescription = z.infer<typeof IdentityPoolShortDescriptionSchema>

export const IdentityPoolsListSchema = z.array(IdentityPoolShortDescriptionSchema)

export type IdentityPoolsList = z.infer<typeof IdentityPoolsListSchema>

export const ListIdentityPoolsResponseSchema = z
  .object({
    IdentityPools: z
      .intersection(
        IdentityPoolsListSchema,
        z
          .any()
          .meta({ description: 'The identity pools returned by the ListIdentityPools action.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(PaginationKeySchema, z.any().meta({ description: 'A pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'The result of a successful ListIdentityPools action.' })

export type ListIdentityPoolsResponse = z.infer<typeof ListIdentityPoolsResponseSchema>

export const ListIdentityPoolsInputSchema = z
  .object({
    MaxResults: z.intersection(
      QueryLimitSchema,
      z.any().meta({ description: 'The maximum number of identities to return.' }),
    ),
    NextToken: z
      .intersection(PaginationKeySchema, z.any().meta({ description: 'A pagination token.' }))
      .exactOptional(),
  })
  .meta({ description: 'Input to the ListIdentityPools action.' })

export type ListIdentityPoolsInput = z.infer<typeof ListIdentityPoolsInputSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      IdentityPoolTagsTypeSchema,
      z.any().meta({ description: 'The tags that are assigned to the identity pool.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ARNStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the identity pool that the tags are assigned to.',
      }),
  ),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const DeveloperUserIdentifierSchema = z.string().min(1).max(1024)

export type DeveloperUserIdentifier = z.infer<typeof DeveloperUserIdentifierSchema>

export const DeveloperUserIdentifierListSchema = z.array(DeveloperUserIdentifierSchema)

export type DeveloperUserIdentifierList = z.infer<typeof DeveloperUserIdentifierListSchema>

export const LookupDeveloperIdentityResponseSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
    DeveloperUserIdentifierList: z
      .intersection(
        DeveloperUserIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'This is the list of developer user identifiers associated with an identity ID. Cognito supports the association of multiple developer user identifiers with an identity ID.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationKeySchema,
        z
          .any()
          .meta({
            description:
              "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returned in response to a successful <code>LookupDeveloperIdentity</code> action.',
  })

export type LookupDeveloperIdentityResponse = z.infer<typeof LookupDeveloperIdentityResponseSchema>

export const LookupDeveloperIdentityInputSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
    DeveloperUserIdentifier: z
      .intersection(
        DeveloperUserIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'A unique ID used by your backend authentication process to identify a user. Typically, a developer identity provider would issue many developer user identifiers, in keeping with the number of users.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        QueryLimitSchema,
        z.any().meta({ description: 'The maximum number of identities to return.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        PaginationKeySchema,
        z
          .any()
          .meta({
            description:
              "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the <code>LookupDeveloperIdentityInput</code> action.' })

export type LookupDeveloperIdentityInput = z.infer<typeof LookupDeveloperIdentityInputSchema>

export const MergeDeveloperIdentitiesResponseSchema = z
  .object({
    IdentityId: z
      .intersection(
        IdentityIdSchema,
        z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returned in response to a successful <code>MergeDeveloperIdentities</code> action.',
  })

export type MergeDeveloperIdentitiesResponse = z.infer<
  typeof MergeDeveloperIdentitiesResponseSchema
>

export const MergeDeveloperIdentitiesInputSchema = z
  .object({
    SourceUserIdentifier: z.intersection(
      DeveloperUserIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'User identifier for the source user. The value should be a <code>DeveloperUserIdentifier</code>.',
        }),
    ),
    DestinationUserIdentifier: z.intersection(
      DeveloperUserIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'User identifier for the destination user. The value should be a <code>DeveloperUserIdentifier</code>.',
        }),
    ),
    DeveloperProviderName: z.intersection(
      DeveloperProviderNameSchema,
      z
        .any()
        .meta({
          description:
            'The "domain" by which Cognito will refer to your users. This is a (pseudo) domain name that you provide while creating an identity pool. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (.), underscore (_), and dash (-).',
        }),
    ),
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
  })
  .meta({ description: 'Input to the <code>MergeDeveloperIdentities</code> action.' })

export type MergeDeveloperIdentitiesInput = z.infer<typeof MergeDeveloperIdentitiesInputSchema>

export const SetIdentityPoolRolesInputSchema = z
  .object({
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
    Roles: z.intersection(
      RolesMapSchema,
      z
        .any()
        .meta({
          description:
            'The map of roles associated with this pool. For a given role, the key will be either "authenticated" or "unauthenticated" and the value will be the Role ARN.',
        }),
    ),
    RoleMappings: z
      .intersection(
        RoleMappingMapSchema,
        z
          .any()
          .meta({
            description:
              '<p>How users for a specific identity provider are to mapped to roles. This is a string to <a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".</p> <p>Up to 25 rules can be specified per identity provider.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Input to the <code>SetIdentityPoolRoles</code> action.' })

export type SetIdentityPoolRolesInput = z.infer<typeof SetIdentityPoolRolesInputSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const SetPrincipalTagAttributeMapResponseSchema = z.object({
  IdentityPoolId: z
    .intersection(
      IdentityPoolIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the Identity Pool you want to set attribute mappings for.',
        }),
    )
    .exactOptional(),
  IdentityProviderName: z
    .intersection(
      IdentityProviderNameSchema,
      z.any().meta({ description: 'The provider name you want to use for attribute mappings.' }),
    )
    .exactOptional(),
  UseDefaults: z
    .intersection(
      UseDefaultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this operation to select default (username and clientID) attribute mappings.',
        }),
    )
    .exactOptional(),
  PrincipalTags: z
    .intersection(
      PrincipalTagsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
        }),
    )
    .exactOptional(),
})

export type SetPrincipalTagAttributeMapResponse = z.infer<
  typeof SetPrincipalTagAttributeMapResponseSchema
>

export const SetPrincipalTagAttributeMapInputSchema = z.object({
  IdentityPoolId: z.intersection(
    IdentityPoolIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the Identity Pool you want to set attribute mappings for.' }),
  ),
  IdentityProviderName: z.intersection(
    IdentityProviderNameSchema,
    z.any().meta({ description: 'The provider name you want to use for attribute mappings.' }),
  ),
  UseDefaults: z
    .intersection(
      UseDefaultsSchema,
      z
        .any()
        .meta({
          description:
            'You can use this operation to use default (username and clientID) attribute mappings.',
        }),
    )
    .exactOptional(),
  PrincipalTags: z
    .intersection(
      PrincipalTagsSchema,
      z.any().meta({ description: 'You can use this operation to add principal tags.' }),
    )
    .exactOptional(),
})

export type SetPrincipalTagAttributeMapInput = z.infer<
  typeof SetPrincipalTagAttributeMapInputSchema
>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ARNStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the identity pool.' }),
  ),
  Tags: z.intersection(
    IdentityPoolTagsTypeSchema,
    z.any().meta({ description: 'The tags to assign to the identity pool.' }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const UnlinkDeveloperIdentityInputSchema = z
  .object({
    IdentityId: z.intersection(
      IdentityIdSchema,
      z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
    ),
    IdentityPoolId: z.intersection(
      IdentityPoolIdSchema,
      z.any().meta({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ),
    DeveloperProviderName: z.intersection(
      DeveloperProviderNameSchema,
      z.any().meta({ description: 'The "domain" by which Cognito will refer to your users.' }),
    ),
    DeveloperUserIdentifier: z.intersection(
      DeveloperUserIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'A unique ID used by your backend authentication process to identify a user.',
        }),
    ),
  })
  .meta({ description: 'Input to the <code>UnlinkDeveloperIdentity</code> action.' })

export type UnlinkDeveloperIdentityInput = z.infer<typeof UnlinkDeveloperIdentityInputSchema>

export const UnlinkIdentityInputSchema = z
  .object({
    IdentityId: z.intersection(
      IdentityIdSchema,
      z.any().meta({ description: 'A unique identifier in the format REGION:GUID.' }),
    ),
    Logins: z.intersection(
      LoginsMapSchema,
      z
        .any()
        .meta({
          description:
            'A set of optional name-value pairs that map provider names to provider tokens.',
        }),
    ),
    LoginsToRemove: z.intersection(
      LoginsListSchema,
      z.any().meta({ description: 'Provider names to unlink from this identity.' }),
    ),
  })
  .meta({ description: 'Input to the UnlinkIdentity action.' })

export type UnlinkIdentityInput = z.infer<typeof UnlinkIdentityInputSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysTypeSchema = z.string().min(1).max(128)

export type TagKeysType = z.infer<typeof TagKeysTypeSchema>

export const IdentityPoolTagsListTypeSchema = z.array(TagKeysTypeSchema)

export type IdentityPoolTagsListType = z.infer<typeof IdentityPoolTagsListTypeSchema>

export const UntagResourceInputSchema = z.object({
  ResourceArn: z.intersection(
    ARNStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the identity pool.' }),
  ),
  TagKeys: z.intersection(
    IdentityPoolTagsListTypeSchema,
    z.any().meta({ description: 'The keys of the tags to remove from the user pool.' }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const PrincipalTagIDSchema = z.string().min(1).max(128)

export type PrincipalTagID = z.infer<typeof PrincipalTagIDSchema>

export const RoleTypeSchema = z
  .string()
  .regex(/(un)?authenticated/)
  .min(1)
  .max(128)

export type RoleType = z.infer<typeof RoleTypeSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.CreateIdentityPool'),
  }),
  json: CreateIdentityPoolInputSchema,
  response: IdentityPoolSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.DeleteIdentities'),
  }),
  json: DeleteIdentitiesInputSchema,
  response: DeleteIdentitiesResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.DeleteIdentityPool'),
  }),
  json: DeleteIdentityPoolInputSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.DescribeIdentity'),
  }),
  json: DescribeIdentityInputSchema,
  response: IdentityDescriptionSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.DescribeIdentityPool'),
  }),
  json: DescribeIdentityPoolInputSchema,
  response: IdentityPoolSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityService.GetCredentialsForIdentity'),
    }),
    json: GetCredentialsForIdentityInputSchema,
    response: GetCredentialsForIdentityResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityServiceGetIdHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.GetId'),
  }),
  json: GetIdInputSchema,
  response: GetIdResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.GetIdentityPoolRoles'),
  }),
  json: GetIdentityPoolRolesInputSchema,
  response: GetIdentityPoolRolesResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.GetOpenIdToken'),
  }),
  json: GetOpenIdTokenInputSchema,
  response: GetOpenIdTokenResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity'),
    }),
    json: GetOpenIdTokenForDeveloperIdentityInputSchema,
    response: GetOpenIdTokenForDeveloperIdentityResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityService.GetPrincipalTagAttributeMap'),
    }),
    json: GetPrincipalTagAttributeMapInputSchema,
    response: GetPrincipalTagAttributeMapResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityServiceListIdentitiesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.ListIdentities'),
  }),
  json: ListIdentitiesInputSchema,
  response: ListIdentitiesResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.ListIdentityPools'),
  }),
  json: ListIdentityPoolsInputSchema,
  response: ListIdentityPoolsResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.ListTagsForResource'),
  }),
  json: ListTagsForResourceInputSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.LookupDeveloperIdentity'),
  }),
  json: LookupDeveloperIdentityInputSchema,
  response: LookupDeveloperIdentityResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityService.MergeDeveloperIdentities'),
    }),
    json: MergeDeveloperIdentitiesInputSchema,
    response: MergeDeveloperIdentitiesResponseSchema,
  },
)

export const postXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.SetIdentityPoolRoles'),
  }),
  json: SetIdentityPoolRolesInputSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSCognitoIdentityService.SetPrincipalTagAttributeMap'),
    }),
    json: SetPrincipalTagAttributeMapInputSchema,
    response: SetPrincipalTagAttributeMapResponseSchema,
  })

export const postXAmzTargetAWSCognitoIdentityServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.TagResource'),
  }),
  json: TagResourceInputSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.UnlinkDeveloperIdentity'),
  }),
  json: UnlinkDeveloperIdentityInputSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.UnlinkIdentity'),
  }),
  json: UnlinkIdentityInputSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.UntagResource'),
  }),
  json: UntagResourceInputSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSCognitoIdentityService.UpdateIdentityPool'),
  }),
  json: IdentityPoolSchema,
  response: IdentityPoolSchema,
})
