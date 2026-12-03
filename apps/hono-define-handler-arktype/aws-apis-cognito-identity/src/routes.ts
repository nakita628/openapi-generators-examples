import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IdentityPoolIdSchema = type('string')
  .and(/[\w-]+:[0-9a-f-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type IdentityPoolId = typeof IdentityPoolIdSchema.infer

export const IdentityPoolNameSchema = type('string')
  .and(/[\w\s+=,.@-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IdentityPoolName = typeof IdentityPoolNameSchema.infer

export const IdentityPoolUnauthenticatedSchema = type('boolean')

export type IdentityPoolUnauthenticated = typeof IdentityPoolUnauthenticatedSchema.infer

export const ClassicFlowSchema = type('boolean')

export type ClassicFlow = typeof ClassicFlowSchema.infer

export const IdentityProviderIdSchema = type('string')
  .and(/[\w.;_\/-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IdentityProviderId = typeof IdentityProviderIdSchema.infer

export const IdentityProvidersSchema = type({ '[string]': IdentityProviderIdSchema })

export type IdentityProviders = typeof IdentityProvidersSchema.infer

export const DeveloperProviderNameSchema = type('string')
  .and(/[\w._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DeveloperProviderName = typeof DeveloperProviderNameSchema.infer

export const ARNStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ARNString = typeof ARNStringSchema.infer

export const OIDCProviderListSchema = type(ARNStringSchema).array()

export type OIDCProviderList = typeof OIDCProviderListSchema.infer

export const CognitoIdentityProviderNameSchema = type('string')
  .and(/[\w._:\/-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CognitoIdentityProviderName = typeof CognitoIdentityProviderNameSchema.infer

export const CognitoIdentityProviderClientIdSchema = type('string')
  .and(/[\w_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type CognitoIdentityProviderClientId = typeof CognitoIdentityProviderClientIdSchema.infer

export const CognitoIdentityProviderTokenCheckSchema = type('boolean')

export type CognitoIdentityProviderTokenCheck = typeof CognitoIdentityProviderTokenCheckSchema.infer

export const CognitoIdentityProviderSchema = type({
  'ProviderName?': type(CognitoIdentityProviderNameSchema).and(
    type('unknown').describe(
      'The provider name for an Amazon Cognito user pool. For example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>.',
    ),
  ),
  'ClientId?': type(CognitoIdentityProviderClientIdSchema).and(
    type('unknown').describe('The client ID for the Amazon Cognito user pool.'),
  ),
  'ServerSideTokenCheck?': type(CognitoIdentityProviderTokenCheckSchema).and(
    type('unknown').describe(
      '<p>TRUE if server-side token validation is enabled for the identity provider’s token.</p> <p>Once you set <code>ServerSideTokenCheck</code> to TRUE for an identity pool, that identity pool will check with the integrated user pools to make sure that the user has not been globally signed out or deleted before the identity pool provides an OIDC token or AWS credentials for the user.</p> <p>If the user is signed out or deleted, the identity pool will return a 400 Not Authorized error.</p>',
    ),
  ),
}).describe('A provider representing an Amazon Cognito user pool and its client ID.')

export type CognitoIdentityProvider = typeof CognitoIdentityProviderSchema.infer

export const CognitoIdentityProviderListSchema = type(CognitoIdentityProviderSchema).array()

export type CognitoIdentityProviderList = typeof CognitoIdentityProviderListSchema.infer

export const SAMLProviderListSchema = type(ARNStringSchema).array()

export type SAMLProviderList = typeof SAMLProviderListSchema.infer

export const TagValueTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueType = typeof TagValueTypeSchema.infer

export const IdentityPoolTagsTypeSchema = type({ '[string]': TagValueTypeSchema })

export type IdentityPoolTagsType = typeof IdentityPoolTagsTypeSchema.infer

export const IdentityPoolSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  IdentityPoolName: type(IdentityPoolNameSchema).and(
    type('unknown').describe('A string that you provide.'),
  ),
  AllowUnauthenticatedIdentities: type(IdentityPoolUnauthenticatedSchema).and(
    type('unknown').describe('TRUE if the identity pool supports unauthenticated logins.'),
  ),
  'AllowClassicFlow?': type(ClassicFlowSchema).and(
    type('unknown').describe(
      'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
    ),
  ),
  'SupportedLoginProviders?': type(IdentityProvidersSchema).and(
    type('unknown').describe(
      'Optional key:value pairs mapping provider names to provider app IDs.',
    ),
  ),
  'DeveloperProviderName?': type(DeveloperProviderNameSchema).and(
    type('unknown').describe('The "domain" by which Cognito will refer to your users.'),
  ),
  'OpenIdConnectProviderARNs?': type(OIDCProviderListSchema).and(
    type('unknown').describe('The ARNs of the OpenID Connect providers.'),
  ),
  'CognitoIdentityProviders?': type(CognitoIdentityProviderListSchema).and(
    type('unknown').describe('A list representing an Amazon Cognito user pool and its client ID.'),
  ),
  'SamlProviderARNs?': type(SAMLProviderListSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
    ),
  ),
  'IdentityPoolTags?': type(IdentityPoolTagsTypeSchema).and(
    type('unknown').describe(
      'The tags that are assigned to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
    ),
  ),
}).describe('An object representing an Amazon Cognito identity pool.')

export type IdentityPool = typeof IdentityPoolSchema.infer

export const CreateIdentityPoolInputSchema = type({
  IdentityPoolName: type(IdentityPoolNameSchema).and(
    type('unknown').describe('A string that you provide.'),
  ),
  AllowUnauthenticatedIdentities: type(IdentityPoolUnauthenticatedSchema).and(
    type('unknown').describe('TRUE if the identity pool supports unauthenticated logins.'),
  ),
  'AllowClassicFlow?': type(ClassicFlowSchema).and(
    type('unknown').describe(
      'Enables or disables the Basic (Classic) authentication flow. For more information, see <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/authentication-flow.html">Identity Pools (Federated Identities) Authentication Flow</a> in the <i>Amazon Cognito Developer Guide</i>.',
    ),
  ),
  'SupportedLoginProviders?': type(IdentityProvidersSchema).and(
    type('unknown').describe(
      'Optional key:value pairs mapping provider names to provider app IDs.',
    ),
  ),
  'DeveloperProviderName?': type(DeveloperProviderNameSchema).and(
    type('unknown').describe(
      '<p>The "domain" by which Cognito will refer to your users. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (<code>.</code>), underscore (<code>_</code>), and dash (<code>-</code>).</p> <p>Once you have set a developer provider name, you cannot change it. Please take care in setting this parameter.</p>',
    ),
  ),
  'OpenIdConnectProviderARNs?': type(OIDCProviderListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARN) of the OpenID Connect providers.'),
  ),
  'CognitoIdentityProviders?': type(CognitoIdentityProviderListSchema).and(
    type('unknown').describe('An array of Amazon Cognito user pools and their client IDs.'),
  ),
  'SamlProviderARNs?': type(SAMLProviderListSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) of the SAML provider for your identity pool.',
    ),
  ),
  'IdentityPoolTags?': type(IdentityPoolTagsTypeSchema).and(
    type('unknown').describe(
      'Tags to assign to the identity pool. A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.',
    ),
  ),
}).describe('Input to the CreateIdentityPool action.')

export type CreateIdentityPoolInput = typeof CreateIdentityPoolInputSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const NotAuthorizedExceptionSchema = type('unknown')

export type NotAuthorizedException = typeof NotAuthorizedExceptionSchema.infer

export const ResourceConflictExceptionSchema = type('unknown')

export type ResourceConflictException = typeof ResourceConflictExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const IdentityIdSchema = type('string')
  .and(/[\w-]+:[0-9a-f-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 55 || ctx.mustBe('at most 55 characters'))

export type IdentityId = typeof IdentityIdSchema.infer

export const ErrorCodeSchema = type("'AccessDenied' | 'InternalServerError'")

export type ErrorCode = typeof ErrorCodeSchema.infer

export const UnprocessedIdentityIdSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The error code indicating the type of error that occurred.'),
  ),
}).describe(
  'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
)

export type UnprocessedIdentityId = typeof UnprocessedIdentityIdSchema.infer

export const UnprocessedIdentityIdListSchema = type(type(UnprocessedIdentityIdSchema).array()).and(
  type('unknown[] <= 60'),
)

export type UnprocessedIdentityIdList = typeof UnprocessedIdentityIdListSchema.infer

export const DeleteIdentitiesResponseSchema = type({
  'UnprocessedIdentityIds?': type(UnprocessedIdentityIdListSchema).and(
    type('unknown').describe(
      'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
    ),
  ),
}).describe('Returned in response to a successful <code>DeleteIdentities</code> operation.')

export type DeleteIdentitiesResponse = typeof DeleteIdentitiesResponseSchema.infer

export const IdentityIdListSchema = type(type(IdentityIdSchema).array()).and(
  type('1 <= unknown[] <= 60'),
)

export type IdentityIdList = typeof IdentityIdListSchema.infer

export const DeleteIdentitiesInputSchema = type({
  IdentityIdsToDelete: type(IdentityIdListSchema).and(
    type('unknown').describe('A list of 1-60 identities that you want to delete.'),
  ),
}).describe('Input to the <code>DeleteIdentities</code> action.')

export type DeleteIdentitiesInput = typeof DeleteIdentitiesInputSchema.infer

export const DeleteIdentityPoolInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
}).describe('Input to the DeleteIdentityPool action.')

export type DeleteIdentityPoolInput = typeof DeleteIdentityPoolInputSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const IdentityProviderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IdentityProviderName = typeof IdentityProviderNameSchema.infer

export const LoginsListSchema = type(IdentityProviderNameSchema).array()

export type LoginsList = typeof LoginsListSchema.infer

export const DateTypeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateType = typeof DateTypeSchema.infer

export const IdentityDescriptionSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'Logins?': type(LoginsListSchema).and(type('unknown').describe('The provider names.')),
  'CreationDate?': type(DateTypeSchema).and(
    type('unknown').describe('Date on which the identity was created.'),
  ),
  'LastModifiedDate?': type(DateTypeSchema).and(
    type('unknown').describe('Date on which the identity was last modified.'),
  ),
}).describe('A description of the identity.')

export type IdentityDescription = typeof IdentityDescriptionSchema.infer

export const DescribeIdentityInputSchema = type({
  IdentityId: type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
}).describe('Input to the <code>DescribeIdentity</code> action.')

export type DescribeIdentityInput = typeof DescribeIdentityInputSchema.infer

export const DescribeIdentityPoolInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
}).describe('Input to the DescribeIdentityPool action.')

export type DescribeIdentityPoolInput = typeof DescribeIdentityPoolInputSchema.infer

export const AccessKeyStringSchema = type('string')

export type AccessKeyString = typeof AccessKeyStringSchema.infer

export const SecretKeyStringSchema = type('string')

export type SecretKeyString = typeof SecretKeyStringSchema.infer

export const SessionTokenStringSchema = type('string')

export type SessionTokenString = typeof SessionTokenStringSchema.infer

export const CredentialsSchema = type({
  'AccessKeyId?': type(AccessKeyStringSchema).and(
    type('unknown').describe('The Access Key portion of the credentials.'),
  ),
  'SecretKey?': type(SecretKeyStringSchema).and(
    type('unknown').describe('The Secret Access Key portion of the credentials'),
  ),
  'SessionToken?': type(SessionTokenStringSchema).and(
    type('unknown').describe('The Session Token portion of the credentials'),
  ),
  'Expiration?': type(DateTypeSchema).and(
    type('unknown').describe('The date at which these credentials will expire.'),
  ),
}).describe('Credentials for the provided identity ID.')

export type Credentials = typeof CredentialsSchema.infer

export const GetCredentialsForIdentityResponseSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'Credentials?': type(CredentialsSchema).and(
    type('unknown').describe('Credentials for the provided identity ID.'),
  ),
}).describe(
  'Returned in response to a successful <code>GetCredentialsForIdentity</code> operation.',
)

export type GetCredentialsForIdentityResponse = typeof GetCredentialsForIdentityResponseSchema.infer

export const IdentityProviderTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))

export type IdentityProviderToken = typeof IdentityProviderTokenSchema.infer

export const LoginsMapSchema = type({ '[string]': IdentityProviderTokenSchema })

export type LoginsMap = typeof LoginsMapSchema.infer

export const GetCredentialsForIdentityInputSchema = type({
  IdentityId: type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'Logins?': type(LoginsMapSchema).and(
    type('unknown').describe(
      '<p>A set of optional name-value pairs that map provider names to provider tokens. The name-value pair will follow the syntax "provider_name": "provider_user_identifier".</p> <p>Logins should not be specified when trying to get credentials for an unauthenticated identity.</p> <p>The Logins parameter is required when using identities associated with external identity providers such as Facebook. For examples of <code>Logins</code> maps, see the code examples in the <a href="https://docs.aws.amazon.com/cognito/latest/developerguide/external-identity-providers.html">External Identity Providers</a> section of the Amazon Cognito Developer Guide.</p>',
    ),
  ),
  'CustomRoleArn?': type(ARNStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role to be assumed when multiple roles were received in the token from the identity provider. For example, a SAML-based identity provider. This parameter is optional for identity providers that do not support role customization.',
    ),
  ),
}).describe('Input to the <code>GetCredentialsForIdentity</code> action.')

export type GetCredentialsForIdentityInput = typeof GetCredentialsForIdentityInputSchema.infer

export const InvalidIdentityPoolConfigurationExceptionSchema = type('unknown')

export type InvalidIdentityPoolConfigurationException =
  typeof InvalidIdentityPoolConfigurationExceptionSchema.infer

export const ExternalServiceExceptionSchema = type('unknown')

export type ExternalServiceException = typeof ExternalServiceExceptionSchema.infer

export const GetIdResponseSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
}).describe('Returned in response to a GetId request.')

export type GetIdResponse = typeof GetIdResponseSchema.infer

export const AccountIdSchema = type('string')
  .and(/\d+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const GetIdInputSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('A standard AWS account ID (9+ digits).'),
  ),
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  'Logins?': type(LoginsMapSchema).and(
    type('unknown').describe(
      '<p>A set of optional name-value pairs that map provider names to provider tokens. The available provider names for <code>Logins</code> are as follows:</p> <ul> <li> <p>Facebook: <code>graph.facebook.com</code> </p> </li> <li> <p>Amazon Cognito user pool: <code>cognito-idp.&lt;region&gt;.amazonaws.com/&lt;YOUR_USER_POOL_ID&gt;</code>, for example, <code>cognito-idp.us-east-1.amazonaws.com/us-east-1_123456789</code>. </p> </li> <li> <p>Google: <code>accounts.google.com</code> </p> </li> <li> <p>Amazon: <code>www.amazon.com</code> </p> </li> <li> <p>Twitter: <code>api.twitter.com</code> </p> </li> <li> <p>Digits: <code>www.digits.com</code> </p> </li> </ul>',
    ),
  ),
}).describe('Input to the GetId action.')

export type GetIdInput = typeof GetIdInputSchema.infer

export const RolesMapSchema = type({ '[string]': ARNStringSchema })

export type RolesMap = typeof RolesMapSchema.infer

export const RoleMappingTypeSchema = type("'Token' | 'Rules'")

export type RoleMappingType = typeof RoleMappingTypeSchema.infer

export const AmbiguousRoleResolutionTypeSchema = type("'AuthenticatedRole' | 'Deny'")

export type AmbiguousRoleResolutionType = typeof AmbiguousRoleResolutionTypeSchema.infer

export const ClaimNameSchema = type('string')
  .and(/[\p{L}\p{M}\p{S}\p{N}\p{P}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClaimName = typeof ClaimNameSchema.infer

export const MappingRuleMatchTypeSchema = type("'Equals' | 'Contains' | 'StartsWith' | 'NotEqual'")

export type MappingRuleMatchType = typeof MappingRuleMatchTypeSchema.infer

export const ClaimValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ClaimValue = typeof ClaimValueSchema.infer

export const MappingRuleSchema = type({
  Claim: type(ClaimNameSchema).and(
    type('unknown').describe(
      'The claim name that must be present in the token, for example, "isAdmin" or "paid".',
    ),
  ),
  MatchType: type(MappingRuleMatchTypeSchema).and(
    type('unknown').describe(
      'The match condition that specifies how closely the claim value in the IdP token must match <code>Value</code>.',
    ),
  ),
  Value: type(ClaimValueSchema).and(
    type('unknown').describe(
      'A brief string that the claim must match, for example, "paid" or "yes".',
    ),
  ),
  RoleARN: type(ARNStringSchema).and(type('unknown').describe('The role ARN.')),
}).describe('A rule that maps a claim name, a claim value, and a match type to a role ARN.')

export type MappingRule = typeof MappingRuleSchema.infer

export const MappingRulesListSchema = type(type(MappingRuleSchema).array()).and(
  type('1 <= unknown[] <= 400'),
)

export type MappingRulesList = typeof MappingRulesListSchema.infer

export const RulesConfigurationTypeSchema = type({
  Rules: type(MappingRulesListSchema).and(
    type('unknown').describe(
      '<p>An array of rules. You can specify up to 25 rules per identity provider.</p> <p>Rules are evaluated in order. The first one to match specifies the role.</p>',
    ),
  ),
}).describe('A container for rules.')

export type RulesConfigurationType = typeof RulesConfigurationTypeSchema.infer

export const RoleMappingSchema = type({
  Type: type(RoleMappingTypeSchema).and(
    type('unknown').describe(
      'The role mapping type. Token will use <code>cognito:roles</code> and <code>cognito:preferred_role</code> claims from the Cognito identity provider token to map groups to roles. Rules will attempt to match claims from the token to map to a role.',
    ),
  ),
  'AmbiguousRoleResolution?': type(AmbiguousRoleResolutionTypeSchema).and(
    type('unknown').describe(
      '<p>If you specify Token or Rules as the <code>Type</code>, <code>AmbiguousRoleResolution</code> is required.</p> <p>Specifies the action to be taken if either no rules match the claim value for the <code>Rules</code> type, or there is no <code>cognito:preferred_role</code> claim and there are multiple <code>cognito:roles</code> matches for the <code>Token</code> type.</p>',
    ),
  ),
  'RulesConfiguration?': type(RulesConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>The rules to be used for mapping users to roles.</p> <p>If you specify Rules as the role mapping type, <code>RulesConfiguration</code> is required.</p>',
    ),
  ),
}).describe('A role mapping.')

export type RoleMapping = typeof RoleMappingSchema.infer

export const RoleMappingMapSchema = type({ '[string]': RoleMappingSchema })

export type RoleMappingMap = typeof RoleMappingMapSchema.infer

export const GetIdentityPoolRolesResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  'Roles?': type(RolesMapSchema).and(
    type('unknown').describe(
      'The map of roles associated with this pool. Currently only authenticated and unauthenticated roles are supported.',
    ),
  ),
  'RoleMappings?': type(RoleMappingMapSchema).and(
    type('unknown').describe(
      'How users for a specific identity provider are to mapped to roles. This is a String-to-<a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".',
    ),
  ),
}).describe('Returned in response to a successful <code>GetIdentityPoolRoles</code> operation.')

export type GetIdentityPoolRolesResponse = typeof GetIdentityPoolRolesResponseSchema.infer

export const GetIdentityPoolRolesInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
}).describe('Input to the <code>GetIdentityPoolRoles</code> action.')

export type GetIdentityPoolRolesInput = typeof GetIdentityPoolRolesInputSchema.infer

export const OIDCTokenSchema = type('string')

export type OIDCToken = typeof OIDCTokenSchema.infer

export const GetOpenIdTokenResponseSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe(
      'A unique identifier in the format REGION:GUID. Note that the IdentityId returned may not match the one passed on input.',
    ),
  ),
  'Token?': type(OIDCTokenSchema).and(
    type('unknown').describe('An OpenID token, valid for 10 minutes.'),
  ),
}).describe('Returned in response to a successful GetOpenIdToken request.')

export type GetOpenIdTokenResponse = typeof GetOpenIdTokenResponseSchema.infer

export const GetOpenIdTokenInputSchema = type({
  IdentityId: type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'Logins?': type(LoginsMapSchema).and(
    type('unknown').describe(
      "A set of optional name-value pairs that map provider names to provider tokens. When using graph.facebook.com and www.amazon.com, supply the access_token returned from the provider's authflow. For accounts.google.com, an Amazon Cognito user pool provider, or any other OpenID Connect provider, always include the <code>id_token</code>.",
    ),
  ),
}).describe('Input to the GetOpenIdToken action.')

export type GetOpenIdTokenInput = typeof GetOpenIdTokenInputSchema.infer

export const GetOpenIdTokenForDeveloperIdentityResponseSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'Token?': type(OIDCTokenSchema).and(type('unknown').describe('An OpenID token.')),
}).describe(
  'Returned in response to a successful <code>GetOpenIdTokenForDeveloperIdentity</code> request.',
)

export type GetOpenIdTokenForDeveloperIdentityResponse =
  typeof GetOpenIdTokenForDeveloperIdentityResponseSchema.infer

export const PrincipalTagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PrincipalTagValue = typeof PrincipalTagValueSchema.infer

export const PrincipalTagsSchema = type({ '[string]': PrincipalTagValueSchema })

export type PrincipalTags = typeof PrincipalTagsSchema.infer

export const TokenDurationSchema = type('number.integer >= 1 & number.integer <= 86400')

export type TokenDuration = typeof TokenDurationSchema.infer

export const GetOpenIdTokenForDeveloperIdentityInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  Logins: type(LoginsMapSchema).and(
    type('unknown').describe(
      'A set of optional name-value pairs that map provider names to provider tokens. Each name-value pair represents a user from a public provider or developer provider. If the user is from a developer provider, the name-value pair will follow the syntax <code>"developer_provider_name": "developer_user_identifier"</code>. The developer provider is the "domain" by which Cognito will refer to your users; you provided this domain while creating/updating the identity pool. The developer user identifier is an identifier from your backend that uniquely identifies a user. When you create an identity pool, you can specify the supported logins.',
    ),
  ),
  'PrincipalTags?': type(PrincipalTagsSchema).and(
    type('unknown').describe(
      'Use this operation to configure attribute mappings for custom providers. ',
    ),
  ),
  'TokenDuration?': type(TokenDurationSchema).and(
    type('unknown').describe(
      "<p>The expiration time of the token, in seconds. You can specify a custom expiration time for the token so that you can cache it. If you don't provide an expiration time, the token is valid for 15 minutes. You can exchange the token with Amazon STS for temporary AWS credentials, which are valid for a maximum of one hour. The maximum token duration you can set is 24 hours. You should take care in setting the expiration time for a token, as there are significant security implications: an attacker could use a leaked token to access your AWS resources for the token's duration.</p> <note> <p>Please provide for a small grace period, usually no more than 5 minutes, to account for clock skew.</p> </note>",
    ),
  ),
}).describe('Input to the <code>GetOpenIdTokenForDeveloperIdentity</code> action.')

export type GetOpenIdTokenForDeveloperIdentityInput =
  typeof GetOpenIdTokenForDeveloperIdentityInputSchema.infer

export const DeveloperUserAlreadyRegisteredExceptionSchema = type('unknown')

export type DeveloperUserAlreadyRegisteredException =
  typeof DeveloperUserAlreadyRegisteredExceptionSchema.infer

export const UseDefaultsSchema = type('boolean')

export type UseDefaults = typeof UseDefaultsSchema.infer

export const GetPrincipalTagAttributeMapResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
    ),
  ),
  'IdentityProviderName?': type(IdentityProviderNameSchema).and(
    type('unknown').describe('You can use this operation to get the provider name.'),
  ),
  'UseDefaults?': type(UseDefaultsSchema).and(
    type('unknown').describe('You can use this operation to list '),
  ),
  'PrincipalTags?': type(PrincipalTagsSchema).and(
    type('unknown').describe(
      'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
    ),
  ),
})

export type GetPrincipalTagAttributeMapResponse =
  typeof GetPrincipalTagAttributeMapResponseSchema.infer

export const GetPrincipalTagAttributeMapInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe(
      'You can use this operation to get the ID of the Identity Pool you setup attribute mappings for.',
    ),
  ),
  IdentityProviderName: type(IdentityProviderNameSchema).and(
    type('unknown').describe('You can use this operation to get the provider name.'),
  ),
})

export type GetPrincipalTagAttributeMapInput = typeof GetPrincipalTagAttributeMapInputSchema.infer

export const IdentitiesListSchema = type(IdentityDescriptionSchema).array()

export type IdentitiesList = typeof IdentitiesListSchema.infer

export const PaginationKeySchema = type('string')
  .and(/[\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type PaginationKey = typeof PaginationKeySchema.infer

export const ListIdentitiesResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  'Identities?': type(IdentitiesListSchema).and(
    type('unknown').describe('An object containing a set of identities and associated mappings.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(type('unknown').describe('A pagination token.')),
}).describe('The response to a ListIdentities request.')

export type ListIdentitiesResponse = typeof ListIdentitiesResponseSchema.infer

export const QueryLimitSchema = type('number.integer >= 1 & number.integer <= 60')

export type QueryLimit = typeof QueryLimitSchema.infer

export const HideDisabledSchema = type('boolean')

export type HideDisabled = typeof HideDisabledSchema.infer

export const ListIdentitiesInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  MaxResults: type(QueryLimitSchema).and(
    type('unknown').describe('The maximum number of identities to return.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(type('unknown').describe('A pagination token.')),
  'HideDisabled?': type(HideDisabledSchema).and(
    type('unknown').describe(
      'An optional boolean parameter that allows you to hide disabled identities. If omitted, the ListIdentities API will include disabled identities in the response.',
    ),
  ),
}).describe('Input to the ListIdentities action.')

export type ListIdentitiesInput = typeof ListIdentitiesInputSchema.infer

export const IdentityPoolShortDescriptionSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  'IdentityPoolName?': type(IdentityPoolNameSchema).and(
    type('unknown').describe('A string that you provide.'),
  ),
}).describe('A description of the identity pool.')

export type IdentityPoolShortDescription = typeof IdentityPoolShortDescriptionSchema.infer

export const IdentityPoolsListSchema = type(IdentityPoolShortDescriptionSchema).array()

export type IdentityPoolsList = typeof IdentityPoolsListSchema.infer

export const ListIdentityPoolsResponseSchema = type({
  'IdentityPools?': type(IdentityPoolsListSchema).and(
    type('unknown').describe('The identity pools returned by the ListIdentityPools action.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(type('unknown').describe('A pagination token.')),
}).describe('The result of a successful ListIdentityPools action.')

export type ListIdentityPoolsResponse = typeof ListIdentityPoolsResponseSchema.infer

export const ListIdentityPoolsInputSchema = type({
  MaxResults: type(QueryLimitSchema).and(
    type('unknown').describe('The maximum number of identities to return.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(type('unknown').describe('A pagination token.')),
}).describe('Input to the ListIdentityPools action.')

export type ListIdentityPoolsInput = typeof ListIdentityPoolsInputSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(IdentityPoolTagsTypeSchema).and(
    type('unknown').describe('The tags that are assigned to the identity pool.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceInputSchema = type({
  ResourceArn: type(ARNStringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the identity pool that the tags are assigned to.',
    ),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const DeveloperUserIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type DeveloperUserIdentifier = typeof DeveloperUserIdentifierSchema.infer

export const DeveloperUserIdentifierListSchema = type(DeveloperUserIdentifierSchema).array()

export type DeveloperUserIdentifierList = typeof DeveloperUserIdentifierListSchema.infer

export const LookupDeveloperIdentityResponseSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'DeveloperUserIdentifierList?': type(DeveloperUserIdentifierListSchema).and(
    type('unknown').describe(
      'This is the list of developer user identifiers associated with an identity ID. Cognito supports the association of multiple developer user identifiers with an identity ID.',
    ),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
    ),
  ),
}).describe('Returned in response to a successful <code>LookupDeveloperIdentity</code> action.')

export type LookupDeveloperIdentityResponse = typeof LookupDeveloperIdentityResponseSchema.infer

export const LookupDeveloperIdentityInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  'DeveloperUserIdentifier?': type(DeveloperUserIdentifierSchema).and(
    type('unknown').describe(
      'A unique ID used by your backend authentication process to identify a user. Typically, a developer identity provider would issue many developer user identifiers, in keeping with the number of users.',
    ),
  ),
  'MaxResults?': type(QueryLimitSchema).and(
    type('unknown').describe('The maximum number of identities to return.'),
  ),
  'NextToken?': type(PaginationKeySchema).and(
    type('unknown').describe(
      "A pagination token. The first call you make will have <code>NextToken</code> set to null. After that the service will return <code>NextToken</code> values as needed. For example, let's say you make a request with <code>MaxResults</code> set to 10, and there are 20 matches in the database. The service will return a pagination token as a part of the response. This token can be used to call the API again and get results starting from the 11th match.",
    ),
  ),
}).describe('Input to the <code>LookupDeveloperIdentityInput</code> action.')

export type LookupDeveloperIdentityInput = typeof LookupDeveloperIdentityInputSchema.infer

export const MergeDeveloperIdentitiesResponseSchema = type({
  'IdentityId?': type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
}).describe('Returned in response to a successful <code>MergeDeveloperIdentities</code> action.')

export type MergeDeveloperIdentitiesResponse = typeof MergeDeveloperIdentitiesResponseSchema.infer

export const MergeDeveloperIdentitiesInputSchema = type({
  SourceUserIdentifier: type(DeveloperUserIdentifierSchema).and(
    type('unknown').describe(
      'User identifier for the source user. The value should be a <code>DeveloperUserIdentifier</code>.',
    ),
  ),
  DestinationUserIdentifier: type(DeveloperUserIdentifierSchema).and(
    type('unknown').describe(
      'User identifier for the destination user. The value should be a <code>DeveloperUserIdentifier</code>.',
    ),
  ),
  DeveloperProviderName: type(DeveloperProviderNameSchema).and(
    type('unknown').describe(
      'The "domain" by which Cognito will refer to your users. This is a (pseudo) domain name that you provide while creating an identity pool. This name acts as a placeholder that allows your backend and the Cognito service to communicate about the developer provider. For the <code>DeveloperProviderName</code>, you can use letters as well as period (.), underscore (_), and dash (-).',
    ),
  ),
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
}).describe('Input to the <code>MergeDeveloperIdentities</code> action.')

export type MergeDeveloperIdentitiesInput = typeof MergeDeveloperIdentitiesInputSchema.infer

export const SetIdentityPoolRolesInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  Roles: type(RolesMapSchema).and(
    type('unknown').describe(
      'The map of roles associated with this pool. For a given role, the key will be either "authenticated" or "unauthenticated" and the value will be the Role ARN.',
    ),
  ),
  'RoleMappings?': type(RoleMappingMapSchema).and(
    type('unknown').describe(
      '<p>How users for a specific identity provider are to mapped to roles. This is a string to <a>RoleMapping</a> object map. The string identifies the identity provider, for example, "graph.facebook.com" or "cognito-idp.us-east-1.amazonaws.com/us-east-1_abcdefghi:app_client_id".</p> <p>Up to 25 rules can be specified per identity provider.</p>',
    ),
  ),
}).describe('Input to the <code>SetIdentityPoolRoles</code> action.')

export type SetIdentityPoolRolesInput = typeof SetIdentityPoolRolesInputSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const SetPrincipalTagAttributeMapResponseSchema = type({
  'IdentityPoolId?': type(IdentityPoolIdSchema).and(
    type('unknown').describe('The ID of the Identity Pool you want to set attribute mappings for.'),
  ),
  'IdentityProviderName?': type(IdentityProviderNameSchema).and(
    type('unknown').describe('The provider name you want to use for attribute mappings.'),
  ),
  'UseDefaults?': type(UseDefaultsSchema).and(
    type('unknown').describe(
      'You can use this operation to select default (username and clientID) attribute mappings.',
    ),
  ),
  'PrincipalTags?': type(PrincipalTagsSchema).and(
    type('unknown').describe(
      'You can use this operation to add principal tags. The <code>PrincipalTags</code>operation enables you to reference user attributes in your IAM permissions policy.',
    ),
  ),
})

export type SetPrincipalTagAttributeMapResponse =
  typeof SetPrincipalTagAttributeMapResponseSchema.infer

export const SetPrincipalTagAttributeMapInputSchema = type({
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('The ID of the Identity Pool you want to set attribute mappings for.'),
  ),
  IdentityProviderName: type(IdentityProviderNameSchema).and(
    type('unknown').describe('The provider name you want to use for attribute mappings.'),
  ),
  'UseDefaults?': type(UseDefaultsSchema).and(
    type('unknown').describe(
      'You can use this operation to use default (username and clientID) attribute mappings.',
    ),
  ),
  'PrincipalTags?': type(PrincipalTagsSchema).and(
    type('unknown').describe('You can use this operation to add principal tags.'),
  ),
})

export type SetPrincipalTagAttributeMapInput = typeof SetPrincipalTagAttributeMapInputSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceInputSchema = type({
  ResourceArn: type(ARNStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the identity pool.'),
  ),
  Tags: type(IdentityPoolTagsTypeSchema).and(
    type('unknown').describe('The tags to assign to the identity pool.'),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const UnlinkDeveloperIdentityInputSchema = type({
  IdentityId: type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  IdentityPoolId: type(IdentityPoolIdSchema).and(
    type('unknown').describe('An identity pool ID in the format REGION:GUID.'),
  ),
  DeveloperProviderName: type(DeveloperProviderNameSchema).and(
    type('unknown').describe('The "domain" by which Cognito will refer to your users.'),
  ),
  DeveloperUserIdentifier: type(DeveloperUserIdentifierSchema).and(
    type('unknown').describe(
      'A unique ID used by your backend authentication process to identify a user.',
    ),
  ),
}).describe('Input to the <code>UnlinkDeveloperIdentity</code> action.')

export type UnlinkDeveloperIdentityInput = typeof UnlinkDeveloperIdentityInputSchema.infer

export const UnlinkIdentityInputSchema = type({
  IdentityId: type(IdentityIdSchema).and(
    type('unknown').describe('A unique identifier in the format REGION:GUID.'),
  ),
  Logins: type(LoginsMapSchema).and(
    type('unknown').describe(
      'A set of optional name-value pairs that map provider names to provider tokens.',
    ),
  ),
  LoginsToRemove: type(LoginsListSchema).and(
    type('unknown').describe('Provider names to unlink from this identity.'),
  ),
}).describe('Input to the UnlinkIdentity action.')

export type UnlinkIdentityInput = typeof UnlinkIdentityInputSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeysTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeysType = typeof TagKeysTypeSchema.infer

export const IdentityPoolTagsListTypeSchema = type(TagKeysTypeSchema).array()

export type IdentityPoolTagsListType = typeof IdentityPoolTagsListTypeSchema.infer

export const UntagResourceInputSchema = type({
  ResourceArn: type(ARNStringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the identity pool.'),
  ),
  TagKeys: type(IdentityPoolTagsListTypeSchema).and(
    type('unknown').describe('The keys of the tags to remove from the user pool.'),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const PrincipalTagIDSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PrincipalTagID = typeof PrincipalTagIDSchema.infer

export const RoleTypeSchema = type('string')
  .and(/(un)?authenticated/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type RoleType = typeof RoleTypeSchema.infer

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

export const postXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.CreateIdentityPool'",
    })['~standard'],
  },
  json: { '~standard': CreateIdentityPoolInputSchema['~standard'] },
  response: { '~standard': IdentityPoolSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.DeleteIdentities'",
    })['~standard'],
  },
  json: { '~standard': DeleteIdentitiesInputSchema['~standard'] },
  response: { '~standard': DeleteIdentitiesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.DeleteIdentityPool'",
    })['~standard'],
  },
  json: { '~standard': DeleteIdentityPoolInputSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.DescribeIdentity'",
    })['~standard'],
  },
  json: { '~standard': DescribeIdentityInputSchema['~standard'] },
  response: { '~standard': IdentityDescriptionSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.DescribeIdentityPool'",
    })['~standard'],
  },
  json: { '~standard': DescribeIdentityPoolInputSchema['~standard'] },
  response: { '~standard': IdentityPoolSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityHandler =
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
        'x-amz-target': "'AWSCognitoIdentityService.GetCredentialsForIdentity'",
      })['~standard'],
    },
    json: { '~standard': GetCredentialsForIdentityInputSchema['~standard'] },
    response: { '~standard': GetCredentialsForIdentityResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityServiceGetIdHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.GetId'",
    })['~standard'],
  },
  json: { '~standard': GetIdInputSchema['~standard'] },
  response: { '~standard': GetIdResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.GetIdentityPoolRoles'",
    })['~standard'],
  },
  json: { '~standard': GetIdentityPoolRolesInputSchema['~standard'] },
  response: { '~standard': GetIdentityPoolRolesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.GetOpenIdToken'",
    })['~standard'],
  },
  json: { '~standard': GetOpenIdTokenInputSchema['~standard'] },
  response: { '~standard': GetOpenIdTokenResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityHandler =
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
        'x-amz-target': "'AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity'",
      })['~standard'],
    },
    json: { '~standard': GetOpenIdTokenForDeveloperIdentityInputSchema['~standard'] },
    response: { '~standard': GetOpenIdTokenForDeveloperIdentityResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapHandler =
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
        'x-amz-target': "'AWSCognitoIdentityService.GetPrincipalTagAttributeMap'",
      })['~standard'],
    },
    json: { '~standard': GetPrincipalTagAttributeMapInputSchema['~standard'] },
    response: { '~standard': GetPrincipalTagAttributeMapResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityServiceListIdentitiesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.ListIdentities'",
    })['~standard'],
  },
  json: { '~standard': ListIdentitiesInputSchema['~standard'] },
  response: { '~standard': ListIdentitiesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsHandler = defineHandler({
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
      'x-amz-target': "'AWSCognitoIdentityService.ListIdentityPools'",
    })['~standard'],
  },
  json: { '~standard': ListIdentityPoolsInputSchema['~standard'] },
  response: { '~standard': ListIdentityPoolsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.LookupDeveloperIdentity'",
    })['~standard'],
  },
  json: { '~standard': LookupDeveloperIdentityInputSchema['~standard'] },
  response: { '~standard': LookupDeveloperIdentityResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesHandler = defineHandler(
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
        'x-amz-target': "'AWSCognitoIdentityService.MergeDeveloperIdentities'",
      })['~standard'],
    },
    json: { '~standard': MergeDeveloperIdentitiesInputSchema['~standard'] },
    response: { '~standard': MergeDeveloperIdentitiesResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.SetIdentityPoolRoles'",
    })['~standard'],
  },
  json: { '~standard': SetIdentityPoolRolesInputSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapHandler =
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
        'x-amz-target': "'AWSCognitoIdentityService.SetPrincipalTagAttributeMap'",
      })['~standard'],
    },
    json: { '~standard': SetPrincipalTagAttributeMapInputSchema['~standard'] },
    response: { '~standard': SetPrincipalTagAttributeMapResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSCognitoIdentityServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.UnlinkDeveloperIdentity'",
    })['~standard'],
  },
  json: { '~standard': UnlinkDeveloperIdentityInputSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.UnlinkIdentity'",
    })['~standard'],
  },
  json: { '~standard': UnlinkIdentityInputSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSCognitoIdentityService.UpdateIdentityPool'",
    })['~standard'],
  },
  json: { '~standard': IdentityPoolSchema['~standard'] },
  response: { '~standard': IdentityPoolSchema['~standard'] },
})
