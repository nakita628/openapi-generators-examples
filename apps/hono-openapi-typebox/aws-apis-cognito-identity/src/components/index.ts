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

export const IdentityPoolIdSchema = Type.String({
  ref: 'IdentityPoolId',
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export type IdentityPoolId = Static<typeof IdentityPoolIdSchema>

export const IdentityPoolNameSchema = Type.String({
  ref: 'IdentityPoolName',
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export type IdentityPoolName = Static<typeof IdentityPoolNameSchema>

export const IdentityPoolUnauthenticatedSchema = Type.Boolean({
  ref: 'IdentityPoolUnauthenticated',
})

export type IdentityPoolUnauthenticated = Static<typeof IdentityPoolUnauthenticatedSchema>

export const ClassicFlowSchema = Type.Boolean({ ref: 'ClassicFlow' })

export type ClassicFlow = Static<typeof ClassicFlowSchema>

export const IdentityProviderIdSchema = Type.String({
  ref: 'IdentityProviderId',
  pattern: '[\\w.;_/-]+',
  minLength: 1,
  maxLength: 128,
})

export type IdentityProviderId = Static<typeof IdentityProviderIdSchema>

export const IdentityProvidersSchema = Type.Record(Type.String(), IdentityProviderIdSchema, {
  ref: 'IdentityProviders',
  maxProperties: 10,
})

export type IdentityProviders = Static<typeof IdentityProvidersSchema>

export const DeveloperProviderNameSchema = Type.String({
  ref: 'DeveloperProviderName',
  pattern: '[\\w._-]+',
  minLength: 1,
  maxLength: 128,
})

export type DeveloperProviderName = Static<typeof DeveloperProviderNameSchema>

export const ARNStringSchema = Type.String({ ref: 'ARNString', minLength: 20, maxLength: 2048 })

export type ARNString = Static<typeof ARNStringSchema>

export const OIDCProviderListSchema = Type.Array(ARNStringSchema, { ref: 'OIDCProviderList' })

export type OIDCProviderList = Static<typeof OIDCProviderListSchema>

export const CognitoIdentityProviderNameSchema = Type.String({
  ref: 'CognitoIdentityProviderName',
  pattern: '[\\w._:/-]+',
  minLength: 1,
  maxLength: 128,
})

export type CognitoIdentityProviderName = Static<typeof CognitoIdentityProviderNameSchema>

export const CognitoIdentityProviderClientIdSchema = Type.String({
  ref: 'CognitoIdentityProviderClientId',
  pattern: '[\\w_]+',
  minLength: 1,
  maxLength: 128,
})

export type CognitoIdentityProviderClientId = Static<typeof CognitoIdentityProviderClientIdSchema>

export const CognitoIdentityProviderTokenCheckSchema = Type.Boolean({
  ref: 'CognitoIdentityProviderTokenCheck',
})

export type CognitoIdentityProviderTokenCheck = Static<
  typeof CognitoIdentityProviderTokenCheckSchema
>

export const CognitoIdentityProviderSchema = Type.Object(
  {
    ProviderName: Type.Optional(
      Type.Intersect([
        CognitoIdentityProviderNameSchema,
        Type.Any({
          description:
            'The provider name for an Amazon Cognito user pool. For example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>.',
        }),
      ]),
    ),
    ClientId: Type.Optional(
      Type.Intersect([
        CognitoIdentityProviderClientIdSchema,
        Type.Any({ description: 'The client ID for the Amazon Cognito user pool.' }),
      ]),
    ),
    ServerSideTokenCheck: Type.Optional(
      Type.Intersect([
        CognitoIdentityProviderTokenCheckSchema,
        Type.Any({
          description:
            '<p>TRUE if server-side token validation is enabled for the identity provider’s token.</p> <p>Once you set <code>ServerSideTokenCheck</code> to TRUE for an identity pool, that identity pool will check with the integrated user pools to make sure that the user has not been globally signed out or deleted before the identity pool provides an OIDC token or AWS credentials for the user.</p> <p>If the user is signed out or deleted, the identity pool will return a 400 Not Authorized error.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CognitoIdentityProvider',
    description: 'A provider representing an Amazon Cognito user pool and its client ID.',
  },
)

export type CognitoIdentityProvider = Static<typeof CognitoIdentityProviderSchema>

export const CognitoIdentityProviderListSchema = Type.Array(CognitoIdentityProviderSchema, {
  ref: 'CognitoIdentityProviderList',
})

export type CognitoIdentityProviderList = Static<typeof CognitoIdentityProviderListSchema>

export const SAMLProviderListSchema = Type.Array(ARNStringSchema, { ref: 'SAMLProviderList' })

export type SAMLProviderList = Static<typeof SAMLProviderListSchema>

export const TagValueTypeSchema = Type.String({ ref: 'TagValueType', minLength: 0, maxLength: 256 })

export type TagValueType = Static<typeof TagValueTypeSchema>

export const IdentityPoolTagsTypeSchema = Type.Record(Type.String(), TagValueTypeSchema, {
  ref: 'IdentityPoolTagsType',
})

export type IdentityPoolTagsType = Static<typeof IdentityPoolTagsTypeSchema>

export const IdentityPoolSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
    IdentityPoolName: Type.Intersect([
      IdentityPoolNameSchema,
      Type.Any({ description: 'A string that you provide.' }),
    ]),
    AllowUnauthenticatedIdentities: Type.Intersect([
      IdentityPoolUnauthenticatedSchema,
      Type.Any({ description: 'TRUE if the identity pool supports unauthenticated logins.' }),
    ]),
    AllowClassicFlow: Type.Optional(
      Type.Intersect([
        ClassicFlowSchema,
        Type.Any({
          description:
            'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
        }),
      ]),
    ),
    SupportedLoginProviders: Type.Optional(
      Type.Intersect([
        IdentityProvidersSchema,
        Type.Any({
          description: 'Optional key:value pairs mapping provider names to provider app IDs.',
        }),
      ]),
    ),
    DeveloperProviderName: Type.Optional(
      Type.Intersect([
        DeveloperProviderNameSchema,
        Type.Any({ description: 'The "domain" by which Cognito will refer to your users.' }),
      ]),
    ),
    OpenIdConnectProviderARNs: Type.Optional(
      Type.Intersect([
        OIDCProviderListSchema,
        Type.Any({ description: 'The ARNs of the OpenID Connect providers.' }),
      ]),
    ),
    CognitoIdentityProviders: Type.Optional(
      Type.Intersect([
        CognitoIdentityProviderListSchema,
        Type.Any({
          description: 'A list representing an Amazon Cognito user pool and its client ID.',
        }),
      ]),
    ),
    SamlProviderARNs: Type.Optional(
      Type.Intersect([
        SAMLProviderListSchema,
        Type.Any({
          description:
            'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
        }),
      ]),
    ),
    IdentityPoolTags: Type.Optional(
      Type.Intersect([
        IdentityPoolTagsTypeSchema,
        Type.Any({
          description:
            'The tags that are assigned to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
        }),
      ]),
    ),
  },
  { ref: 'IdentityPool', description: 'An object representing an Amazon Cognito identity pool.' },
)

export type IdentityPool = Static<typeof IdentityPoolSchema>

export const CreateIdentityPoolInputSchema = Type.Object(
  {
    IdentityPoolName: Type.Intersect([
      IdentityPoolNameSchema,
      Type.Any({ description: 'A string that you provide.' }),
    ]),
    AllowUnauthenticatedIdentities: Type.Intersect([
      IdentityPoolUnauthenticatedSchema,
      Type.Any({ description: 'TRUE if the identity pool supports unauthenticated logins.' }),
    ]),
    AllowClassicFlow: Type.Optional(
      Type.Intersect([
        ClassicFlowSchema,
        Type.Any({
          description:
            'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
        }),
      ]),
    ),
    SupportedLoginProviders: Type.Optional(
      Type.Intersect([
        IdentityProvidersSchema,
        Type.Any({
          description: 'Optional key:value pairs mapping provider names to provider app IDs.',
        }),
      ]),
    ),
    DeveloperProviderName: Type.Optional(
      Type.Intersect([
        DeveloperProviderNameSchema,
        Type.Any({
          description:
            '<p>The "domain" by which Cognito will refer to your users. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (<code>.</code>), underscore (<code>_</code>), and dash (<code>-</code>).</p> <p>Once you have set a developer provider name, you cannot change it. Please take care in setting this parameter.</p>',
        }),
      ]),
    ),
    OpenIdConnectProviderARNs: Type.Optional(
      Type.Intersect([
        OIDCProviderListSchema,
        Type.Any({
          description: 'The Amazon Resource Names (ARN) of the OpenID Connect providers.',
        }),
      ]),
    ),
    CognitoIdentityProviders: Type.Optional(
      Type.Intersect([
        CognitoIdentityProviderListSchema,
        Type.Any({ description: 'An array of Amazon Cognito user pools and their client IDs.' }),
      ]),
    ),
    SamlProviderARNs: Type.Optional(
      Type.Intersect([
        SAMLProviderListSchema,
        Type.Any({
          description:
            'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
        }),
      ]),
    ),
    IdentityPoolTags: Type.Optional(
      Type.Intersect([
        IdentityPoolTagsTypeSchema,
        Type.Any({
          description:
            'Tags to assign to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
        }),
      ]),
    ),
  },
  { ref: 'CreateIdentityPoolInput', description: 'Input to the CreateIdentityPool action.' },
)

export type CreateIdentityPoolInput = Static<typeof CreateIdentityPoolInputSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const NotAuthorizedExceptionSchema = Type.Any({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const ResourceConflictExceptionSchema = Type.Any({ ref: 'ResourceConflictException' })

export type ResourceConflictException = Static<typeof ResourceConflictExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const IdentityIdSchema = Type.String({
  ref: 'IdentityId',
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export type IdentityId = Static<typeof IdentityIdSchema>

export const ErrorCodeSchema = Type.Union(
  [Type.Literal('AccessDenied'), Type.Literal('InternalServerError')],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const UnprocessedIdentityIdSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The error code indicating the type of error that occurred.' }),
      ]),
    ),
  },
  {
    ref: 'UnprocessedIdentityId',
    description:
      'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
  },
)

export type UnprocessedIdentityId = Static<typeof UnprocessedIdentityIdSchema>

export const UnprocessedIdentityIdListSchema = Type.Array(UnprocessedIdentityIdSchema, {
  ref: 'UnprocessedIdentityIdList',
  maxItems: 60,
})

export type UnprocessedIdentityIdList = Static<typeof UnprocessedIdentityIdListSchema>

export const DeleteIdentitiesResponseSchema = Type.Object(
  {
    UnprocessedIdentityIds: Type.Optional(
      Type.Intersect([
        UnprocessedIdentityIdListSchema,
        Type.Any({
          description:
            'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteIdentitiesResponse',
    description: 'Returned in response to a successful <code>DeleteIdentities</code> operation.',
  },
)

export type DeleteIdentitiesResponse = Static<typeof DeleteIdentitiesResponseSchema>

export const IdentityIdListSchema = Type.Array(IdentityIdSchema, {
  ref: 'IdentityIdList',
  minItems: 1,
  maxItems: 60,
})

export type IdentityIdList = Static<typeof IdentityIdListSchema>

export const DeleteIdentitiesInputSchema = Type.Object(
  {
    IdentityIdsToDelete: Type.Intersect([
      IdentityIdListSchema,
      Type.Any({ description: 'A list of 1-60 identities that you want to delete.' }),
    ]),
  },
  {
    ref: 'DeleteIdentitiesInput',
    description: 'Input to the <code>DeleteIdentities</code> action.',
  },
)

export type DeleteIdentitiesInput = Static<typeof DeleteIdentitiesInputSchema>

export const DeleteIdentityPoolInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
  },
  { ref: 'DeleteIdentityPoolInput', description: 'Input to the DeleteIdentityPool action.' },
)

export type DeleteIdentityPoolInput = Static<typeof DeleteIdentityPoolInputSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const IdentityProviderNameSchema = Type.String({
  ref: 'IdentityProviderName',
  minLength: 1,
  maxLength: 128,
})

export type IdentityProviderName = Static<typeof IdentityProviderNameSchema>

export const LoginsListSchema = Type.Array(IdentityProviderNameSchema, { ref: 'LoginsList' })

export type LoginsList = Static<typeof LoginsListSchema>

export const DateTypeSchema = Type.String({ ref: 'DateType', format: 'date-time' })

export type DateType = Static<typeof DateTypeSchema>

export const IdentityDescriptionSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
    Logins: Type.Optional(
      Type.Intersect([LoginsListSchema, Type.Any({ description: 'The provider names.' })]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'Date on which the identity was created.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'Date on which the identity was last modified.' }),
      ]),
    ),
  },
  { ref: 'IdentityDescription', description: 'A description of the identity.' },
)

export type IdentityDescription = Static<typeof IdentityDescriptionSchema>

export const DescribeIdentityInputSchema = Type.Object(
  {
    IdentityId: Type.Intersect([
      IdentityIdSchema,
      Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
    ]),
  },
  {
    ref: 'DescribeIdentityInput',
    description: 'Input to the <code>DescribeIdentity</code> action.',
  },
)

export type DescribeIdentityInput = Static<typeof DescribeIdentityInputSchema>

export const DescribeIdentityPoolInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
  },
  { ref: 'DescribeIdentityPoolInput', description: 'Input to the DescribeIdentityPool action.' },
)

export type DescribeIdentityPoolInput = Static<typeof DescribeIdentityPoolInputSchema>

export const AccessKeyStringSchema = Type.String({ ref: 'AccessKeyString' })

export type AccessKeyString = Static<typeof AccessKeyStringSchema>

export const SecretKeyStringSchema = Type.String({ ref: 'SecretKeyString' })

export type SecretKeyString = Static<typeof SecretKeyStringSchema>

export const SessionTokenStringSchema = Type.String({ ref: 'SessionTokenString' })

export type SessionTokenString = Static<typeof SessionTokenStringSchema>

export const CredentialsSchema = Type.Object(
  {
    AccessKeyId: Type.Optional(
      Type.Intersect([
        AccessKeyStringSchema,
        Type.Any({ description: 'The Access Key portion of the credentials.' }),
      ]),
    ),
    SecretKey: Type.Optional(
      Type.Intersect([
        SecretKeyStringSchema,
        Type.Any({ description: 'The Secret Access Key portion of the credentials' }),
      ]),
    ),
    SessionToken: Type.Optional(
      Type.Intersect([
        SessionTokenStringSchema,
        Type.Any({ description: 'The Session Token portion of the credentials' }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        DateTypeSchema,
        Type.Any({ description: 'The date at which these credentials will expire.' }),
      ]),
    ),
  },
  { ref: 'Credentials', description: 'Credentials for the provided identity ID.' },
)

export type Credentials = Static<typeof CredentialsSchema>

export const GetCredentialsForIdentityResponseSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
    Credentials: Type.Optional(
      Type.Intersect([
        CredentialsSchema,
        Type.Any({ description: 'Credentials for the provided identity ID.' }),
      ]),
    ),
  },
  {
    ref: 'GetCredentialsForIdentityResponse',
    description:
      'Returned in response to a successful <code>GetCredentialsForIdentity</code> operation.',
  },
)

export type GetCredentialsForIdentityResponse = Static<
  typeof GetCredentialsForIdentityResponseSchema
>

export const IdentityProviderTokenSchema = Type.String({
  ref: 'IdentityProviderToken',
  minLength: 1,
  maxLength: 50000,
})

export type IdentityProviderToken = Static<typeof IdentityProviderTokenSchema>

export const LoginsMapSchema = Type.Record(Type.String(), IdentityProviderTokenSchema, {
  ref: 'LoginsMap',
  maxProperties: 10,
})

export type LoginsMap = Static<typeof LoginsMapSchema>

export const GetCredentialsForIdentityInputSchema = Type.Object(
  {
    IdentityId: Type.Intersect([
      IdentityIdSchema,
      Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
    ]),
    Logins: Type.Optional(
      Type.Intersect([
        LoginsMapSchema,
        Type.Any({
          description:
            '<p>A set of optional name-value pairs that map provider names to provider tokens. The name-value pair will follow the syntax "provider_name": "provider_user_identifier".</p> <p>Logins should not be specified when trying to get credentials for an unauthenticated identity.</p> <p>The Logins parameter is required when using identities associated with external identity providers such as Facebook. For examples of <code>Logins</code> maps, see the code examples in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/external-identity-providers.html">External Identity Providers</a> section of the Amazon Cognito Developer Guide.</p>',
        }),
      ]),
    ),
    CustomRoleArn: Type.Optional(
      Type.Intersect([
        ARNStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role to be assumed when multiple roles were received in the token from the identity provider. For example, a SAML-based identity provider. This parameter is optional for identity providers that do not support role customization.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetCredentialsForIdentityInput',
    description: 'Input to the <code>GetCredentialsForIdentity</code> action.',
  },
)

export type GetCredentialsForIdentityInput = Static<typeof GetCredentialsForIdentityInputSchema>

export const InvalidIdentityPoolConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidIdentityPoolConfigurationException',
})

export type InvalidIdentityPoolConfigurationException = Static<
  typeof InvalidIdentityPoolConfigurationExceptionSchema
>

export const ExternalServiceExceptionSchema = Type.Any({ ref: 'ExternalServiceException' })

export type ExternalServiceException = Static<typeof ExternalServiceExceptionSchema>

export const GetIdResponseSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
  },
  { ref: 'GetIdResponse', description: 'Returned in response to a GetId request.' },
)

export type GetIdResponse = Static<typeof GetIdResponseSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '\\d+',
  minLength: 1,
  maxLength: 15,
})

export type AccountId = Static<typeof AccountIdSchema>

export const GetIdInputSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'A standard AWS account ID (9+ digits).' }),
      ]),
    ),
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
    Logins: Type.Optional(
      Type.Intersect([
        LoginsMapSchema,
        Type.Any({
          description:
            '<p>A set of optional name-value pairs that map provider names to provider tokens. The available provider names for <code>Logins</code> are as follows:</p> <ul> <li> <p>Facebook: <code>graph.facebook.com</code> </p> </li> <li> <p>Amazon Cognito user pool: <code>cognito-idp.&lt;region&gt;.amazonaws.com/&lt;YOUR_USER_POOL_ID&gt;</code>, for example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>. </p> </li> <li> <p>Google: <code>accounts.google.com</code> </p> </li> <li> <p>Amazon: <code>www.amazon.com</code> </p> </li> <li> <p>Twitter: <code>api.twitter.com</code> </p> </li> <li> <p>Digits: <code>www.digits.com</code> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'GetIdInput', description: 'Input to the GetId action.' },
)

export type GetIdInput = Static<typeof GetIdInputSchema>

export const RolesMapSchema = Type.Record(Type.String(), ARNStringSchema, {
  ref: 'RolesMap',
  maxProperties: 2,
})

export type RolesMap = Static<typeof RolesMapSchema>

export const RoleMappingTypeSchema = Type.Union([Type.Literal('Token'), Type.Literal('Rules')], {
  ref: 'RoleMappingType',
})

export type RoleMappingType = Static<typeof RoleMappingTypeSchema>

export const AmbiguousRoleResolutionTypeSchema = Type.Union(
  [Type.Literal('AuthenticatedRole'), Type.Literal('Deny')],
  { ref: 'AmbiguousRoleResolutionType' },
)

export type AmbiguousRoleResolutionType = Static<typeof AmbiguousRoleResolutionTypeSchema>

export const ClaimNameSchema = Type.String({
  ref: 'ClaimName',
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 64,
})

export type ClaimName = Static<typeof ClaimNameSchema>

export const MappingRuleMatchTypeSchema = Type.Union(
  [
    Type.Literal('Equals'),
    Type.Literal('Contains'),
    Type.Literal('StartsWith'),
    Type.Literal('NotEqual'),
  ],
  { ref: 'MappingRuleMatchType' },
)

export type MappingRuleMatchType = Static<typeof MappingRuleMatchTypeSchema>

export const ClaimValueSchema = Type.String({ ref: 'ClaimValue', minLength: 1, maxLength: 128 })

export type ClaimValue = Static<typeof ClaimValueSchema>

export const MappingRuleSchema = Type.Object(
  {
    Claim: Type.Intersect([
      ClaimNameSchema,
      Type.Any({
        description:
          'The claim name that must be present in the token, for example, "isAdmin" or "paid".',
      }),
    ]),
    MatchType: Type.Intersect([
      MappingRuleMatchTypeSchema,
      Type.Any({
        description:
          'The match condition that specifies how closely the claim value in the IdP token must match <code>Value</code>.',
      }),
    ]),
    Value: Type.Intersect([
      ClaimValueSchema,
      Type.Any({
        description: 'A brief string that the claim must match, for example, "paid" or "yes".',
      }),
    ]),
    RoleARN: Type.Intersect([ARNStringSchema, Type.Any({ description: 'The role ARN.' })]),
  },
  {
    ref: 'MappingRule',
    description: 'A rule that maps a claim name, a claim value, and a match type to a role ARN.',
  },
)

export type MappingRule = Static<typeof MappingRuleSchema>

export const MappingRulesListSchema = Type.Array(MappingRuleSchema, {
  ref: 'MappingRulesList',
  minItems: 1,
  maxItems: 400,
})

export type MappingRulesList = Static<typeof MappingRulesListSchema>

export const RulesConfigurationTypeSchema = Type.Object(
  {
    Rules: Type.Intersect([
      MappingRulesListSchema,
      Type.Any({
        description:
          '<p>An array of rules. You can specify up to 25 rules per identity provider.</p> <p>Rules are evaluated in order. The first one to match specifies the role.</p>',
      }),
    ]),
  },
  { ref: 'RulesConfigurationType', description: 'A container for rules.' },
)

export type RulesConfigurationType = Static<typeof RulesConfigurationTypeSchema>

export const RoleMappingSchema = Type.Object(
  {
    Type: Type.Intersect([
      RoleMappingTypeSchema,
      Type.Any({
        description:
          'The role mapping type. Token will use <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims from the Cognito identity provider token to map groups to roles. Rules will attempt to match claims from the token to map to a role.',
      }),
    ]),
    AmbiguousRoleResolution: Type.Optional(
      Type.Intersect([
        AmbiguousRoleResolutionTypeSchema,
        Type.Any({
          description:
            '<p>If you specify Token or Rules as the <code>Type</code>, <code>AmbiguousRoleResolution</code> is required.</p> <p>Specifies the action to be taken if either no rules match the claim value for the <code>Rules</code> type, or there is no <code>cognito:preferred_role</code> claim and there are multiple <code>cognito:roles</code> matches for the <code>Token</code> type.</p>',
        }),
      ]),
    ),
    RulesConfiguration: Type.Optional(
      Type.Intersect([
        RulesConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>The rules to be used for mapping users to roles.</p> <p>If you specify Rules as the role mapping type, <code>RulesConfiguration</code> is required.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RoleMapping', description: 'A role mapping.' },
)

export type RoleMapping = Static<typeof RoleMappingSchema>

export const RoleMappingMapSchema = Type.Record(Type.String(), RoleMappingSchema, {
  ref: 'RoleMappingMap',
  maxProperties: 10,
})

export type RoleMappingMap = Static<typeof RoleMappingMapSchema>

export const GetIdentityPoolRolesResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
      ]),
    ),
    Roles: Type.Optional(
      Type.Intersect([
        RolesMapSchema,
        Type.Any({
          description:
            'The map of roles associated with this pool. Currently only authenticated and unauthenticated roles are supported.',
        }),
      ]),
    ),
    RoleMappings: Type.Optional(
      Type.Intersect([
        RoleMappingMapSchema,
        Type.Any({
          description:
            'How users for a specific identity provider are to mapped to roles. This is a String-to-<a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".',
        }),
      ]),
    ),
  },
  {
    ref: 'GetIdentityPoolRolesResponse',
    description:
      'Returned in response to a successful <code>GetIdentityPoolRoles</code> operation.',
  },
)

export type GetIdentityPoolRolesResponse = Static<typeof GetIdentityPoolRolesResponseSchema>

export const GetIdentityPoolRolesInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
  },
  {
    ref: 'GetIdentityPoolRolesInput',
    description: 'Input to the <code>GetIdentityPoolRoles</code> action.',
  },
)

export type GetIdentityPoolRolesInput = Static<typeof GetIdentityPoolRolesInputSchema>

export const OIDCTokenSchema = Type.String({ ref: 'OIDCToken' })

export type OIDCToken = Static<typeof OIDCTokenSchema>

export const GetOpenIdTokenResponseSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({
          description:
            'A unique identifier in the format REGION:GUID. Note that the IdentityId returned may not match the one passed on input.',
        }),
      ]),
    ),
    Token: Type.Optional(
      Type.Intersect([
        OIDCTokenSchema,
        Type.Any({ description: 'An OpenID token, valid for 10 minutes.' }),
      ]),
    ),
  },
  {
    ref: 'GetOpenIdTokenResponse',
    description: 'Returned in response to a successful GetOpenIdToken request.',
  },
)

export type GetOpenIdTokenResponse = Static<typeof GetOpenIdTokenResponseSchema>

export const GetOpenIdTokenInputSchema = Type.Object(
  {
    IdentityId: Type.Intersect([
      IdentityIdSchema,
      Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
    ]),
    Logins: Type.Optional(
      Type.Intersect([
        LoginsMapSchema,
        Type.Any({
          description:
            "A set of optional name-value pairs that map provider names to provider tokens. When using graph.facebook.com and www.amazon.com, supply the access_token returned from the provider's authflow. For accounts.google.com, an Amazon Cognito user pool provider, or any other OpenID Connect provider, always include the <code>id_token</code>.",
        }),
      ]),
    ),
  },
  { ref: 'GetOpenIdTokenInput', description: 'Input to the GetOpenIdToken action.' },
)

export type GetOpenIdTokenInput = Static<typeof GetOpenIdTokenInputSchema>

export const GetOpenIdTokenForDeveloperIdentityResponseSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
    Token: Type.Optional(
      Type.Intersect([OIDCTokenSchema, Type.Any({ description: 'An OpenID token.' })]),
    ),
  },
  {
    ref: 'GetOpenIdTokenForDeveloperIdentityResponse',
    description:
      'Returned in response to a successful <code>GetOpenIdTokenForDeveloperIdentity</code> request.',
  },
)

export type GetOpenIdTokenForDeveloperIdentityResponse = Static<
  typeof GetOpenIdTokenForDeveloperIdentityResponseSchema
>

export const PrincipalTagValueSchema = Type.String({
  ref: 'PrincipalTagValue',
  minLength: 1,
  maxLength: 256,
})

export type PrincipalTagValue = Static<typeof PrincipalTagValueSchema>

export const PrincipalTagsSchema = Type.Record(Type.String(), PrincipalTagValueSchema, {
  ref: 'PrincipalTags',
  maxProperties: 50,
})

export type PrincipalTags = Static<typeof PrincipalTagsSchema>

export const TokenDurationSchema = Type.Integer({
  ref: 'TokenDuration',
  minimum: 1,
  maximum: 86400,
})

export type TokenDuration = Static<typeof TokenDurationSchema>

export const GetOpenIdTokenForDeveloperIdentityInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
    Logins: Type.Intersect([
      LoginsMapSchema,
      Type.Any({
        description:
          'A set of optional name-value pairs that map provider names to provider tokens. Each name-value pair represents a user from a public provider or developer provider. If the user is from a developer provider, the name-value pair will follow the syntax <code>"developer_provider_name": "developer_user_identifier"</code>. The developer provider is the "domain" by which Cognito will refer to your users; you provided this domain while creating/updating the identity pool. The developer user identifier is an identifier from your backend that uniquely identifies a user. When you create an identity pool, you can specify the supported logins.',
      }),
    ]),
    PrincipalTags: Type.Optional(
      Type.Intersect([
        PrincipalTagsSchema,
        Type.Any({
          description: 'Use this operation to configure attribute mappings for custom providers. ',
        }),
      ]),
    ),
    TokenDuration: Type.Optional(
      Type.Intersect([
        TokenDurationSchema,
        Type.Any({
          description:
            "<p>The expiration time of the token, in seconds. You can specify a custom expiration time for the token so that you can cache it. If you don't provide an expiration time, the token is valid for 15 minutes. You can exchange the token with Amazon STS for temporary AWS credentials, which are valid for a maximum of one hour. The maximum token duration you can set is 24 hours. You should take care in setting the expiration time for a token, as there are significant security implications: an attacker could use a leaked token to access your AWS resources for the token's duration.</p> <note> <p>Please provide for a small grace period, usually no more than 5 minutes, to account for clock skew.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'GetOpenIdTokenForDeveloperIdentityInput',
    description: 'Input to the <code>GetOpenIdTokenForDeveloperIdentity</code> action.',
  },
)

export type GetOpenIdTokenForDeveloperIdentityInput = Static<
  typeof GetOpenIdTokenForDeveloperIdentityInputSchema
>

export const DeveloperUserAlreadyRegisteredExceptionSchema = Type.Any({
  ref: 'DeveloperUserAlreadyRegisteredException',
})

export type DeveloperUserAlreadyRegisteredException = Static<
  typeof DeveloperUserAlreadyRegisteredExceptionSchema
>

export const UseDefaultsSchema = Type.Boolean({ ref: 'UseDefaults' })

export type UseDefaults = Static<typeof UseDefaultsSchema>

export const GetPrincipalTagAttributeMapResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description:
            'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
        }),
      ]),
    ),
    IdentityProviderName: Type.Optional(
      Type.Intersect([
        IdentityProviderNameSchema,
        Type.Any({ description: 'You can use this operation to get the provider name.' }),
      ]),
    ),
    UseDefaults: Type.Optional(
      Type.Intersect([
        UseDefaultsSchema,
        Type.Any({ description: 'You can use this operation to list ' }),
      ]),
    ),
    PrincipalTags: Type.Optional(
      Type.Intersect([
        PrincipalTagsSchema,
        Type.Any({
          description:
            'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
        }),
      ]),
    ),
  },
  { ref: 'GetPrincipalTagAttributeMapResponse' },
)

export type GetPrincipalTagAttributeMapResponse = Static<
  typeof GetPrincipalTagAttributeMapResponseSchema
>

export const GetPrincipalTagAttributeMapInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({
        description:
          'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
      }),
    ]),
    IdentityProviderName: Type.Intersect([
      IdentityProviderNameSchema,
      Type.Any({ description: 'You can use this operation to get the provider name.' }),
    ]),
  },
  { ref: 'GetPrincipalTagAttributeMapInput' },
)

export type GetPrincipalTagAttributeMapInput = Static<typeof GetPrincipalTagAttributeMapInputSchema>

export const IdentitiesListSchema = Type.Array(IdentityDescriptionSchema, { ref: 'IdentitiesList' })

export type IdentitiesList = Static<typeof IdentitiesListSchema>

export const PaginationKeySchema = Type.String({
  ref: 'PaginationKey',
  pattern: '[\\S]+',
  minLength: 1,
  maxLength: 65535,
})

export type PaginationKey = Static<typeof PaginationKeySchema>

export const ListIdentitiesResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
      ]),
    ),
    Identities: Type.Optional(
      Type.Intersect([
        IdentitiesListSchema,
        Type.Any({
          description: 'An object containing a set of identities and associated mappings.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeySchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'ListIdentitiesResponse', description: 'The response to a ListIdentities request.' },
)

export type ListIdentitiesResponse = Static<typeof ListIdentitiesResponseSchema>

export const QueryLimitSchema = Type.Integer({ ref: 'QueryLimit', minimum: 1, maximum: 60 })

export type QueryLimit = Static<typeof QueryLimitSchema>

export const HideDisabledSchema = Type.Boolean({ ref: 'HideDisabled' })

export type HideDisabled = Static<typeof HideDisabledSchema>

export const ListIdentitiesInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
    MaxResults: Type.Intersect([
      QueryLimitSchema,
      Type.Any({ description: 'The maximum number of identities to return.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeySchema, Type.Any({ description: 'A pagination token.' })]),
    ),
    HideDisabled: Type.Optional(
      Type.Intersect([
        HideDisabledSchema,
        Type.Any({
          description:
            'An optional boolean parameter that allows you to hide disabled identities. If omitted, the ListIdentities API will include disabled identities in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ListIdentitiesInput', description: 'Input to the ListIdentities action.' },
)

export type ListIdentitiesInput = Static<typeof ListIdentitiesInputSchema>

export const IdentityPoolShortDescriptionSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
      ]),
    ),
    IdentityPoolName: Type.Optional(
      Type.Intersect([
        IdentityPoolNameSchema,
        Type.Any({ description: 'A string that you provide.' }),
      ]),
    ),
  },
  { ref: 'IdentityPoolShortDescription', description: 'A description of the identity pool.' },
)

export type IdentityPoolShortDescription = Static<typeof IdentityPoolShortDescriptionSchema>

export const IdentityPoolsListSchema = Type.Array(IdentityPoolShortDescriptionSchema, {
  ref: 'IdentityPoolsList',
})

export type IdentityPoolsList = Static<typeof IdentityPoolsListSchema>

export const ListIdentityPoolsResponseSchema = Type.Object(
  {
    IdentityPools: Type.Optional(
      Type.Intersect([
        IdentityPoolsListSchema,
        Type.Any({ description: 'The identity pools returned by the ListIdentityPools action.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeySchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  {
    ref: 'ListIdentityPoolsResponse',
    description: 'The result of a successful ListIdentityPools action.',
  },
)

export type ListIdentityPoolsResponse = Static<typeof ListIdentityPoolsResponseSchema>

export const ListIdentityPoolsInputSchema = Type.Object(
  {
    MaxResults: Type.Intersect([
      QueryLimitSchema,
      Type.Any({ description: 'The maximum number of identities to return.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([PaginationKeySchema, Type.Any({ description: 'A pagination token.' })]),
    ),
  },
  { ref: 'ListIdentityPoolsInput', description: 'Input to the ListIdentityPools action.' },
)

export type ListIdentityPoolsInput = Static<typeof ListIdentityPoolsInputSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        IdentityPoolTagsTypeSchema,
        Type.Any({ description: 'The tags that are assigned to the identity pool.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ARNStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the identity pool that the tags are assigned to.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const DeveloperUserIdentifierSchema = Type.String({
  ref: 'DeveloperUserIdentifier',
  minLength: 1,
  maxLength: 1024,
})

export type DeveloperUserIdentifier = Static<typeof DeveloperUserIdentifierSchema>

export const DeveloperUserIdentifierListSchema = Type.Array(DeveloperUserIdentifierSchema, {
  ref: 'DeveloperUserIdentifierList',
})

export type DeveloperUserIdentifierList = Static<typeof DeveloperUserIdentifierListSchema>

export const LookupDeveloperIdentityResponseSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
    DeveloperUserIdentifierList: Type.Optional(
      Type.Intersect([
        DeveloperUserIdentifierListSchema,
        Type.Any({
          description:
            'This is the list of developer user identifiers associated with an identity ID. Cognito supports the association of multiple developer user identifiers with an identity ID.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
        }),
      ]),
    ),
  },
  {
    ref: 'LookupDeveloperIdentityResponse',
    description:
      'Returned in response to a successful <code>LookupDeveloperIdentity</code> action.',
  },
)

export type LookupDeveloperIdentityResponse = Static<typeof LookupDeveloperIdentityResponseSchema>

export const LookupDeveloperIdentityInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
    DeveloperUserIdentifier: Type.Optional(
      Type.Intersect([
        DeveloperUserIdentifierSchema,
        Type.Any({
          description:
            'A unique ID used by your backend authentication process to identify a user. Typically, a developer identity provider would issue many developer user identifiers, in keeping with the number of users.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        QueryLimitSchema,
        Type.Any({ description: 'The maximum number of identities to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationKeySchema,
        Type.Any({
          description:
            "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
        }),
      ]),
    ),
  },
  {
    ref: 'LookupDeveloperIdentityInput',
    description: 'Input to the <code>LookupDeveloperIdentityInput</code> action.',
  },
)

export type LookupDeveloperIdentityInput = Static<typeof LookupDeveloperIdentityInputSchema>

export const MergeDeveloperIdentitiesResponseSchema = Type.Object(
  {
    IdentityId: Type.Optional(
      Type.Intersect([
        IdentityIdSchema,
        Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
      ]),
    ),
  },
  {
    ref: 'MergeDeveloperIdentitiesResponse',
    description:
      'Returned in response to a successful <code>MergeDeveloperIdentities</code> action.',
  },
)

export type MergeDeveloperIdentitiesResponse = Static<typeof MergeDeveloperIdentitiesResponseSchema>

export const MergeDeveloperIdentitiesInputSchema = Type.Object(
  {
    SourceUserIdentifier: Type.Intersect([
      DeveloperUserIdentifierSchema,
      Type.Any({
        description:
          'User identifier for the source user. The value should be a <code>DeveloperUserIdentifier</code>.',
      }),
    ]),
    DestinationUserIdentifier: Type.Intersect([
      DeveloperUserIdentifierSchema,
      Type.Any({
        description:
          'User identifier for the destination user. The value should be a <code>DeveloperUserIdentifier</code>.',
      }),
    ]),
    DeveloperProviderName: Type.Intersect([
      DeveloperProviderNameSchema,
      Type.Any({
        description:
          'The "domain" by which Cognito will refer to your users. This is a (pseudo) domain name that you provide while creating an identity pool. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (.), underscore (_), and dash (-).',
      }),
    ]),
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
  },
  {
    ref: 'MergeDeveloperIdentitiesInput',
    description: 'Input to the <code>MergeDeveloperIdentities</code> action.',
  },
)

export type MergeDeveloperIdentitiesInput = Static<typeof MergeDeveloperIdentitiesInputSchema>

export const SetIdentityPoolRolesInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
    Roles: Type.Intersect([
      RolesMapSchema,
      Type.Any({
        description:
          'The map of roles associated with this pool. For a given role, the key will be either "authenticated" or "unauthenticated" and the value will be the Role ARN.',
      }),
    ]),
    RoleMappings: Type.Optional(
      Type.Intersect([
        RoleMappingMapSchema,
        Type.Any({
          description:
            '<p>How users for a specific identity provider are to mapped to roles. This is a string to <a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".</p> <p>Up to 25 rules can be specified per identity provider.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SetIdentityPoolRolesInput',
    description: 'Input to the <code>SetIdentityPoolRoles</code> action.',
  },
)

export type SetIdentityPoolRolesInput = Static<typeof SetIdentityPoolRolesInputSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const SetPrincipalTagAttributeMapResponseSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        IdentityPoolIdSchema,
        Type.Any({
          description: 'The ID of the Identity Pool you want to set attribute mappings for.',
        }),
      ]),
    ),
    IdentityProviderName: Type.Optional(
      Type.Intersect([
        IdentityProviderNameSchema,
        Type.Any({ description: 'The provider name you want to use for attribute mappings.' }),
      ]),
    ),
    UseDefaults: Type.Optional(
      Type.Intersect([
        UseDefaultsSchema,
        Type.Any({
          description:
            'You can use this operation to select default (username and clientID) attribute mappings.',
        }),
      ]),
    ),
    PrincipalTags: Type.Optional(
      Type.Intersect([
        PrincipalTagsSchema,
        Type.Any({
          description:
            'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
        }),
      ]),
    ),
  },
  { ref: 'SetPrincipalTagAttributeMapResponse' },
)

export type SetPrincipalTagAttributeMapResponse = Static<
  typeof SetPrincipalTagAttributeMapResponseSchema
>

export const SetPrincipalTagAttributeMapInputSchema = Type.Object(
  {
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({
        description: 'The ID of the Identity Pool you want to set attribute mappings for.',
      }),
    ]),
    IdentityProviderName: Type.Intersect([
      IdentityProviderNameSchema,
      Type.Any({ description: 'The provider name you want to use for attribute mappings.' }),
    ]),
    UseDefaults: Type.Optional(
      Type.Intersect([
        UseDefaultsSchema,
        Type.Any({
          description:
            'You can use this operation to use default (username and clientID) attribute mappings.',
        }),
      ]),
    ),
    PrincipalTags: Type.Optional(
      Type.Intersect([
        PrincipalTagsSchema,
        Type.Any({ description: 'You can use this operation to add principal tags.' }),
      ]),
    ),
  },
  { ref: 'SetPrincipalTagAttributeMapInput' },
)

export type SetPrincipalTagAttributeMapInput = Static<typeof SetPrincipalTagAttributeMapInputSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ARNStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the identity pool.' }),
    ]),
    Tags: Type.Intersect([
      IdentityPoolTagsTypeSchema,
      Type.Any({ description: 'The tags to assign to the identity pool.' }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const UnlinkDeveloperIdentityInputSchema = Type.Object(
  {
    IdentityId: Type.Intersect([
      IdentityIdSchema,
      Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
    ]),
    IdentityPoolId: Type.Intersect([
      IdentityPoolIdSchema,
      Type.Any({ description: 'An identity pool ID in the format REGION:GUID.' }),
    ]),
    DeveloperProviderName: Type.Intersect([
      DeveloperProviderNameSchema,
      Type.Any({ description: 'The "domain" by which Cognito will refer to your users.' }),
    ]),
    DeveloperUserIdentifier: Type.Intersect([
      DeveloperUserIdentifierSchema,
      Type.Any({
        description: 'A unique ID used by your backend authentication process to identify a user.',
      }),
    ]),
  },
  {
    ref: 'UnlinkDeveloperIdentityInput',
    description: 'Input to the <code>UnlinkDeveloperIdentity</code> action.',
  },
)

export type UnlinkDeveloperIdentityInput = Static<typeof UnlinkDeveloperIdentityInputSchema>

export const UnlinkIdentityInputSchema = Type.Object(
  {
    IdentityId: Type.Intersect([
      IdentityIdSchema,
      Type.Any({ description: 'A unique identifier in the format REGION:GUID.' }),
    ]),
    Logins: Type.Intersect([
      LoginsMapSchema,
      Type.Any({
        description:
          'A set of optional name-value pairs that map provider names to provider tokens.',
      }),
    ]),
    LoginsToRemove: Type.Intersect([
      LoginsListSchema,
      Type.Any({ description: 'Provider names to unlink from this identity.' }),
    ]),
  },
  { ref: 'UnlinkIdentityInput', description: 'Input to the UnlinkIdentity action.' },
)

export type UnlinkIdentityInput = Static<typeof UnlinkIdentityInputSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysTypeSchema = Type.String({ ref: 'TagKeysType', minLength: 1, maxLength: 128 })

export type TagKeysType = Static<typeof TagKeysTypeSchema>

export const IdentityPoolTagsListTypeSchema = Type.Array(TagKeysTypeSchema, {
  ref: 'IdentityPoolTagsListType',
})

export type IdentityPoolTagsListType = Static<typeof IdentityPoolTagsListTypeSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ARNStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the identity pool.' }),
    ]),
    TagKeys: Type.Intersect([
      IdentityPoolTagsListTypeSchema,
      Type.Any({ description: 'The keys of the tags to remove from the user pool.' }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const PrincipalTagIDSchema = Type.String({
  ref: 'PrincipalTagID',
  minLength: 1,
  maxLength: 128,
})

export type PrincipalTagID = Static<typeof PrincipalTagIDSchema>

export const RoleTypeSchema = Type.String({
  ref: 'RoleType',
  pattern: '(un)?authenticated',
  minLength: 1,
  maxLength: 128,
})

export type RoleType = Static<typeof RoleTypeSchema>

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
