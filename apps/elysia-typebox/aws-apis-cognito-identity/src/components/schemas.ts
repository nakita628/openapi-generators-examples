import { t } from 'elysia'

export const IdentityPoolIdSchema = t.String({
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export const IdentityPoolNameSchema = t.String({
  pattern: '[\\w\\s+=,.@-]+',
  minLength: 1,
  maxLength: 128,
})

export const IdentityPoolUnauthenticatedSchema = t.Boolean()

export const ClassicFlowSchema = t.Boolean()

export const IdentityProviderIdSchema = t.String({
  pattern: '[\\w.;_/-]+',
  minLength: 1,
  maxLength: 128,
})

export const IdentityProvidersSchema = t.Record(t.String(), IdentityProviderIdSchema, {
  maxProperties: 10,
})

export const DeveloperProviderNameSchema = t.String({
  pattern: '[\\w._-]+',
  minLength: 1,
  maxLength: 128,
})

export const ARNStringSchema = t.String({ minLength: 20, maxLength: 2048 })

export const OIDCProviderListSchema = t.Array(ARNStringSchema)

export const CognitoIdentityProviderNameSchema = t.String({
  pattern: '[\\w._:/-]+',
  minLength: 1,
  maxLength: 128,
})

export const CognitoIdentityProviderClientIdSchema = t.String({
  pattern: '[\\w_]+',
  minLength: 1,
  maxLength: 128,
})

export const CognitoIdentityProviderTokenCheckSchema = t.Boolean()

export const CognitoIdentityProviderSchema = t.Object(
  {
    ProviderName: t.Optional(t.Intersect([CognitoIdentityProviderNameSchema, t.Unknown()])),
    ClientId: t.Optional(t.Intersect([CognitoIdentityProviderClientIdSchema, t.Unknown()])),
    ServerSideTokenCheck: t.Optional(
      t.Intersect([CognitoIdentityProviderTokenCheckSchema, t.Unknown()]),
    ),
  },
  { description: 'A provider representing an Amazon Cognito user pool and its client ID.' },
)

export const CognitoIdentityProviderListSchema = t.Array(CognitoIdentityProviderSchema)

export const SAMLProviderListSchema = t.Array(ARNStringSchema)

export const TagValueTypeSchema = t.String({ minLength: 0, maxLength: 256 })

export const IdentityPoolTagsTypeSchema = t.Record(t.String(), TagValueTypeSchema)

export const IdentityPoolSchema = t.Object(
  {
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    IdentityPoolName: t.Intersect([IdentityPoolNameSchema, t.Unknown()]),
    AllowUnauthenticatedIdentities: t.Intersect([IdentityPoolUnauthenticatedSchema, t.Unknown()]),
    AllowClassicFlow: t.Optional(t.Intersect([ClassicFlowSchema, t.Unknown()])),
    SupportedLoginProviders: t.Optional(t.Intersect([IdentityProvidersSchema, t.Unknown()])),
    DeveloperProviderName: t.Optional(t.Intersect([DeveloperProviderNameSchema, t.Unknown()])),
    OpenIdConnectProviderARNs: t.Optional(t.Intersect([OIDCProviderListSchema, t.Unknown()])),
    CognitoIdentityProviders: t.Optional(
      t.Intersect([CognitoIdentityProviderListSchema, t.Unknown()]),
    ),
    SamlProviderARNs: t.Optional(t.Intersect([SAMLProviderListSchema, t.Unknown()])),
    IdentityPoolTags: t.Optional(t.Intersect([IdentityPoolTagsTypeSchema, t.Unknown()])),
  },
  { title: 'IdentityPool', description: 'An object representing an Amazon Cognito identity pool.' },
)

export const CreateIdentityPoolInputSchema = t.Object(
  {
    IdentityPoolName: t.Intersect([IdentityPoolNameSchema, t.Unknown()]),
    AllowUnauthenticatedIdentities: t.Intersect([IdentityPoolUnauthenticatedSchema, t.Unknown()]),
    AllowClassicFlow: t.Optional(t.Intersect([ClassicFlowSchema, t.Unknown()])),
    SupportedLoginProviders: t.Optional(t.Intersect([IdentityProvidersSchema, t.Unknown()])),
    DeveloperProviderName: t.Optional(t.Intersect([DeveloperProviderNameSchema, t.Unknown()])),
    OpenIdConnectProviderARNs: t.Optional(t.Intersect([OIDCProviderListSchema, t.Unknown()])),
    CognitoIdentityProviders: t.Optional(
      t.Intersect([CognitoIdentityProviderListSchema, t.Unknown()]),
    ),
    SamlProviderARNs: t.Optional(t.Intersect([SAMLProviderListSchema, t.Unknown()])),
    IdentityPoolTags: t.Optional(t.Intersect([IdentityPoolTagsTypeSchema, t.Unknown()])),
  },
  { title: 'CreateIdentityPoolInput', description: 'Input to the CreateIdentityPool action.' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const NotAuthorizedExceptionSchema = t.Unknown()

export const ResourceConflictExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const InternalErrorExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const IdentityIdSchema = t.String({
  pattern: '[\\w-]+:[0-9a-f-]+',
  minLength: 1,
  maxLength: 55,
})

export const ErrorCodeSchema = t.UnionEnum(['AccessDenied', 'InternalServerError'], {
  default: undefined,
})

export const UnprocessedIdentityIdSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
  },
  {
    description:
      'An array of UnprocessedIdentityId objects, each of which contains an ErrorCode and IdentityId.',
  },
)

export const UnprocessedIdentityIdListSchema = t.Array(UnprocessedIdentityIdSchema, {
  maxItems: 60,
})

export const DeleteIdentitiesResponseSchema = t.Object(
  {
    UnprocessedIdentityIds: t.Optional(t.Intersect([UnprocessedIdentityIdListSchema, t.Unknown()])),
  },
  { description: 'Returned in response to a successful <code>DeleteIdentities</code> operation.' },
)

export const IdentityIdListSchema = t.Array(IdentityIdSchema, { minItems: 1, maxItems: 60 })

export const DeleteIdentitiesInputSchema = t.Object(
  { IdentityIdsToDelete: t.Intersect([IdentityIdListSchema, t.Unknown()]) },
  {
    title: 'DeleteIdentitiesInput',
    description: 'Input to the <code>DeleteIdentities</code> action.',
  },
)

export const DeleteIdentityPoolInputSchema = t.Object(
  { IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]) },
  { title: 'DeleteIdentityPoolInput', description: 'Input to the DeleteIdentityPool action.' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const IdentityProviderNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const LoginsListSchema = t.Array(IdentityProviderNameSchema)

export const DateTypeSchema = t.Date()

export const IdentityDescriptionSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    Logins: t.Optional(t.Intersect([LoginsListSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'A description of the identity.' },
)

export const DescribeIdentityInputSchema = t.Object(
  { IdentityId: t.Intersect([IdentityIdSchema, t.Unknown()]) },
  {
    title: 'DescribeIdentityInput',
    description: 'Input to the <code>DescribeIdentity</code> action.',
  },
)

export const DescribeIdentityPoolInputSchema = t.Object(
  { IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]) },
  { title: 'DescribeIdentityPoolInput', description: 'Input to the DescribeIdentityPool action.' },
)

export const AccessKeyStringSchema = t.String()

export const SecretKeyStringSchema = t.String()

export const SessionTokenStringSchema = t.String()

export const CredentialsSchema = t.Object(
  {
    AccessKeyId: t.Optional(t.Intersect([AccessKeyStringSchema, t.Unknown()])),
    SecretKey: t.Optional(t.Intersect([SecretKeyStringSchema, t.Unknown()])),
    SessionToken: t.Optional(t.Intersect([SessionTokenStringSchema, t.Unknown()])),
    Expiration: t.Optional(t.Intersect([DateTypeSchema, t.Unknown()])),
  },
  { description: 'Credentials for the provided identity ID.' },
)

export const GetCredentialsForIdentityResponseSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    Credentials: t.Optional(t.Intersect([CredentialsSchema, t.Unknown()])),
  },
  {
    description:
      'Returned in response to a successful <code>GetCredentialsForIdentity</code> operation.',
  },
)

export const IdentityProviderTokenSchema = t.String({ minLength: 1, maxLength: 50000 })

export const LoginsMapSchema = t.Record(t.String(), IdentityProviderTokenSchema, {
  maxProperties: 10,
})

export const GetCredentialsForIdentityInputSchema = t.Object(
  {
    IdentityId: t.Intersect([IdentityIdSchema, t.Unknown()]),
    Logins: t.Optional(t.Intersect([LoginsMapSchema, t.Unknown()])),
    CustomRoleArn: t.Optional(t.Intersect([ARNStringSchema, t.Unknown()])),
  },
  {
    title: 'GetCredentialsForIdentityInput',
    description: 'Input to the <code>GetCredentialsForIdentity</code> action.',
  },
)

export const InvalidIdentityPoolConfigurationExceptionSchema = t.Unknown()

export const ExternalServiceExceptionSchema = t.Unknown()

export const GetIdResponseSchema = t.Object(
  { IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])) },
  { description: 'Returned in response to a GetId request.' },
)

export const AccountIdSchema = t.String({ pattern: '\\d+', minLength: 1, maxLength: 15 })

export const GetIdInputSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    Logins: t.Optional(t.Intersect([LoginsMapSchema, t.Unknown()])),
  },
  { title: 'GetIdInput', description: 'Input to the GetId action.' },
)

export const RolesMapSchema = t.Record(t.String(), ARNStringSchema, { maxProperties: 2 })

export const RoleMappingTypeSchema = t.UnionEnum(['Token', 'Rules'], { default: undefined })

export const AmbiguousRoleResolutionTypeSchema = t.UnionEnum(['AuthenticatedRole', 'Deny'], {
  default: undefined,
})

export const ClaimNameSchema = t.String({
  pattern: '[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}]+',
  minLength: 1,
  maxLength: 64,
})

export const MappingRuleMatchTypeSchema = t.UnionEnum(
  ['Equals', 'Contains', 'StartsWith', 'NotEqual'],
  { default: undefined },
)

export const ClaimValueSchema = t.String({ minLength: 1, maxLength: 128 })

export const MappingRuleSchema = t.Object(
  {
    Claim: t.Intersect([ClaimNameSchema, t.Unknown()]),
    MatchType: t.Intersect([MappingRuleMatchTypeSchema, t.Unknown()]),
    Value: t.Intersect([ClaimValueSchema, t.Unknown()]),
    RoleARN: t.Intersect([ARNStringSchema, t.Unknown()]),
  },
  { description: 'A rule that maps a claim name, a claim value, and a match type to a role ARN.' },
)

export const MappingRulesListSchema = t.Array(MappingRuleSchema, { minItems: 1, maxItems: 400 })

export const RulesConfigurationTypeSchema = t.Object(
  { Rules: t.Intersect([MappingRulesListSchema, t.Unknown()]) },
  { description: 'A container for rules.' },
)

export const RoleMappingSchema = t.Object(
  {
    Type: t.Intersect([RoleMappingTypeSchema, t.Unknown()]),
    AmbiguousRoleResolution: t.Optional(
      t.Intersect([AmbiguousRoleResolutionTypeSchema, t.Unknown()]),
    ),
    RulesConfiguration: t.Optional(t.Intersect([RulesConfigurationTypeSchema, t.Unknown()])),
  },
  { description: 'A role mapping.' },
)

export const RoleMappingMapSchema = t.Record(t.String(), RoleMappingSchema, { maxProperties: 10 })

export const GetIdentityPoolRolesResponseSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    Roles: t.Optional(t.Intersect([RolesMapSchema, t.Unknown()])),
    RoleMappings: t.Optional(t.Intersect([RoleMappingMapSchema, t.Unknown()])),
  },
  {
    description:
      'Returned in response to a successful <code>GetIdentityPoolRoles</code> operation.',
  },
)

export const GetIdentityPoolRolesInputSchema = t.Object(
  { IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]) },
  {
    title: 'GetIdentityPoolRolesInput',
    description: 'Input to the <code>GetIdentityPoolRoles</code> action.',
  },
)

export const OIDCTokenSchema = t.String()

export const GetOpenIdTokenResponseSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    Token: t.Optional(t.Intersect([OIDCTokenSchema, t.Unknown()])),
  },
  { description: 'Returned in response to a successful GetOpenIdToken request.' },
)

export const GetOpenIdTokenInputSchema = t.Object(
  {
    IdentityId: t.Intersect([IdentityIdSchema, t.Unknown()]),
    Logins: t.Optional(t.Intersect([LoginsMapSchema, t.Unknown()])),
  },
  { title: 'GetOpenIdTokenInput', description: 'Input to the GetOpenIdToken action.' },
)

export const GetOpenIdTokenForDeveloperIdentityResponseSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    Token: t.Optional(t.Intersect([OIDCTokenSchema, t.Unknown()])),
  },
  {
    description:
      'Returned in response to a successful <code>GetOpenIdTokenForDeveloperIdentity</code> request.',
  },
)

export const PrincipalTagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const PrincipalTagsSchema = t.Record(t.String(), PrincipalTagValueSchema, {
  maxProperties: 50,
})

export const TokenDurationSchema = t.Integer({ minimum: 1, maximum: 86400 })

export const GetOpenIdTokenForDeveloperIdentityInputSchema = t.Object(
  {
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    Logins: t.Intersect([LoginsMapSchema, t.Unknown()]),
    PrincipalTags: t.Optional(t.Intersect([PrincipalTagsSchema, t.Unknown()])),
    TokenDuration: t.Optional(t.Intersect([TokenDurationSchema, t.Unknown()])),
  },
  {
    title: 'GetOpenIdTokenForDeveloperIdentityInput',
    description: 'Input to the <code>GetOpenIdTokenForDeveloperIdentity</code> action.',
  },
)

export const DeveloperUserAlreadyRegisteredExceptionSchema = t.Unknown()

export const UseDefaultsSchema = t.Boolean()

export const GetPrincipalTagAttributeMapResponseSchema = t.Object({
  IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
  IdentityProviderName: t.Optional(t.Intersect([IdentityProviderNameSchema, t.Unknown()])),
  UseDefaults: t.Optional(t.Intersect([UseDefaultsSchema, t.Unknown()])),
  PrincipalTags: t.Optional(t.Intersect([PrincipalTagsSchema, t.Unknown()])),
})

export const GetPrincipalTagAttributeMapInputSchema = t.Object(
  {
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    IdentityProviderName: t.Intersect([IdentityProviderNameSchema, t.Unknown()]),
  },
  { title: 'GetPrincipalTagAttributeMapInput' },
)

export const IdentitiesListSchema = t.Array(IdentityDescriptionSchema)

export const PaginationKeySchema = t.String({ pattern: '[\\S]+', minLength: 1, maxLength: 65535 })

export const ListIdentitiesResponseSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    Identities: t.Optional(t.Intersect([IdentitiesListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { description: 'The response to a ListIdentities request.' },
)

export const QueryLimitSchema = t.Integer({ minimum: 1, maximum: 60 })

export const HideDisabledSchema = t.Boolean()

export const ListIdentitiesInputSchema = t.Object(
  {
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    MaxResults: t.Intersect([QueryLimitSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
    HideDisabled: t.Optional(t.Intersect([HideDisabledSchema, t.Unknown()])),
  },
  { title: 'ListIdentitiesInput', description: 'Input to the ListIdentities action.' },
)

export const IdentityPoolShortDescriptionSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
    IdentityPoolName: t.Optional(t.Intersect([IdentityPoolNameSchema, t.Unknown()])),
  },
  { description: 'A description of the identity pool.' },
)

export const IdentityPoolsListSchema = t.Array(IdentityPoolShortDescriptionSchema)

export const ListIdentityPoolsResponseSchema = t.Object(
  {
    IdentityPools: t.Optional(t.Intersect([IdentityPoolsListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { description: 'The result of a successful ListIdentityPools action.' },
)

export const ListIdentityPoolsInputSchema = t.Object(
  {
    MaxResults: t.Intersect([QueryLimitSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  { title: 'ListIdentityPoolsInput', description: 'Input to the ListIdentityPools action.' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([IdentityPoolTagsTypeSchema, t.Unknown()])),
})

export const ListTagsForResourceInputSchema = t.Object(
  { ResourceArn: t.Intersect([ARNStringSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceInput' },
)

export const DeveloperUserIdentifierSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DeveloperUserIdentifierListSchema = t.Array(DeveloperUserIdentifierSchema)

export const LookupDeveloperIdentityResponseSchema = t.Object(
  {
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    DeveloperUserIdentifierList: t.Optional(
      t.Intersect([DeveloperUserIdentifierListSchema, t.Unknown()]),
    ),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  {
    description:
      'Returned in response to a successful <code>LookupDeveloperIdentity</code> action.',
  },
)

export const LookupDeveloperIdentityInputSchema = t.Object(
  {
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])),
    DeveloperUserIdentifier: t.Optional(t.Intersect([DeveloperUserIdentifierSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([QueryLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationKeySchema, t.Unknown()])),
  },
  {
    title: 'LookupDeveloperIdentityInput',
    description: 'Input to the <code>LookupDeveloperIdentityInput</code> action.',
  },
)

export const MergeDeveloperIdentitiesResponseSchema = t.Object(
  { IdentityId: t.Optional(t.Intersect([IdentityIdSchema, t.Unknown()])) },
  {
    description:
      'Returned in response to a successful <code>MergeDeveloperIdentities</code> action.',
  },
)

export const MergeDeveloperIdentitiesInputSchema = t.Object(
  {
    SourceUserIdentifier: t.Intersect([DeveloperUserIdentifierSchema, t.Unknown()]),
    DestinationUserIdentifier: t.Intersect([DeveloperUserIdentifierSchema, t.Unknown()]),
    DeveloperProviderName: t.Intersect([DeveloperProviderNameSchema, t.Unknown()]),
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
  },
  {
    title: 'MergeDeveloperIdentitiesInput',
    description: 'Input to the <code>MergeDeveloperIdentities</code> action.',
  },
)

export const SetIdentityPoolRolesInputSchema = t.Object(
  {
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    Roles: t.Intersect([RolesMapSchema, t.Unknown()]),
    RoleMappings: t.Optional(t.Intersect([RoleMappingMapSchema, t.Unknown()])),
  },
  {
    title: 'SetIdentityPoolRolesInput',
    description: 'Input to the <code>SetIdentityPoolRoles</code> action.',
  },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const SetPrincipalTagAttributeMapResponseSchema = t.Object({
  IdentityPoolId: t.Optional(t.Intersect([IdentityPoolIdSchema, t.Unknown()])),
  IdentityProviderName: t.Optional(t.Intersect([IdentityProviderNameSchema, t.Unknown()])),
  UseDefaults: t.Optional(t.Intersect([UseDefaultsSchema, t.Unknown()])),
  PrincipalTags: t.Optional(t.Intersect([PrincipalTagsSchema, t.Unknown()])),
})

export const SetPrincipalTagAttributeMapInputSchema = t.Object(
  {
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    IdentityProviderName: t.Intersect([IdentityProviderNameSchema, t.Unknown()]),
    UseDefaults: t.Optional(t.Intersect([UseDefaultsSchema, t.Unknown()])),
    PrincipalTags: t.Optional(t.Intersect([PrincipalTagsSchema, t.Unknown()])),
  },
  { title: 'SetPrincipalTagAttributeMapInput' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ARNStringSchema, t.Unknown()]),
    Tags: t.Intersect([IdentityPoolTagsTypeSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const UnlinkDeveloperIdentityInputSchema = t.Object(
  {
    IdentityId: t.Intersect([IdentityIdSchema, t.Unknown()]),
    IdentityPoolId: t.Intersect([IdentityPoolIdSchema, t.Unknown()]),
    DeveloperProviderName: t.Intersect([DeveloperProviderNameSchema, t.Unknown()]),
    DeveloperUserIdentifier: t.Intersect([DeveloperUserIdentifierSchema, t.Unknown()]),
  },
  {
    title: 'UnlinkDeveloperIdentityInput',
    description: 'Input to the <code>UnlinkDeveloperIdentity</code> action.',
  },
)

export const UnlinkIdentityInputSchema = t.Object(
  {
    IdentityId: t.Intersect([IdentityIdSchema, t.Unknown()]),
    Logins: t.Intersect([LoginsMapSchema, t.Unknown()]),
    LoginsToRemove: t.Intersect([LoginsListSchema, t.Unknown()]),
  },
  { title: 'UnlinkIdentityInput', description: 'Input to the UnlinkIdentity action.' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeysTypeSchema = t.String({ minLength: 1, maxLength: 128 })

export const IdentityPoolTagsListTypeSchema = t.Array(TagKeysTypeSchema)

export const UntagResourceInputSchema = t.Object(
  {
    ResourceArn: t.Intersect([ARNStringSchema, t.Unknown()]),
    TagKeys: t.Intersect([IdentityPoolTagsListTypeSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const PrincipalTagIDSchema = t.String({ minLength: 1, maxLength: 128 })

export const RoleTypeSchema = t.String({
  pattern: '(un)?authenticated',
  minLength: 1,
  maxLength: 128,
})
