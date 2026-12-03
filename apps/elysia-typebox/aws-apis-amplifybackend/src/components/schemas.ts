import { t } from 'elysia'

export const StringSchema = t.String()

export const CloneBackendResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const NotFoundExceptionSchema = t.Unknown()

export const GatewayTimeoutExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const BadRequestExceptionSchema = t.Unknown()

export const CreateBackendResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateBackendAPIResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModeSchema = t.UnionEnum(
  ['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT'],
  { default: undefined },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const BackendAPIAppSyncAuthSettingsSchema = t.Object(
  {
    CognitoUserPoolId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    OpenIDAuthTTL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OpenIDClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OpenIDIatTTL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OpenIDIssueURL: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OpenIDProviderName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The authentication settings for accessing provisioned data models in your Amplify project.',
  },
)

export const BackendAPIAuthTypeSchema = t.Object(
  {
    Mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([BackendAPIAppSyncAuthSettingsSchema, t.Unknown()])),
  },
  { description: 'Describes the auth types for your configured data models.' },
)

export const ListOfBackendAPIAuthTypeSchema = t.Array(BackendAPIAuthTypeSchema)

export const ResolutionStrategySchema = t.UnionEnum(
  ['OPTIMISTIC_CONCURRENCY', 'LAMBDA', 'AUTOMERGE', 'NONE'],
  { default: undefined },
)

export const BackendAPIConflictResolutionSchema = t.Object(
  { ResolutionStrategy: t.Optional(t.Intersect([ResolutionStrategySchema, t.Unknown()])) },
  {
    description:
      'Describes the conflict resolution configuration for your data model configured in your Amplify project.',
  },
)

export const CreateBackendAuthResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AuthResourcesSchema = t.UnionEnum(['USER_POOL_ONLY', 'IDENTITY_POOL_AND_USER_POOL'], {
  default: undefined,
})

export const BooleanSchema = t.Boolean()

export const CreateBackendAuthIdentityPoolConfigSchema = t.Object(
  {
    IdentityPoolName: t.Intersect([StringSchema, t.Unknown()]),
    UnauthenticatedLogin: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      'Describes authorization configurations for the auth resources, configured as a part of your Amplify project.',
  },
)

export const ServiceSchema = t.Literal('COGNITO')

export const DeliveryMethodSchema = t.UnionEnum(['EMAIL', 'SMS'], {
  description: 'The type of verification message to send.',
  default: undefined,
})

export const EmailSettingsSchema = t.Object(
  {
    EmailMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EmailSubject: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The configuration for the email sent when an app user forgets their password.' },
)

export const SmsSettingsSchema = t.Object(
  { SmsMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'SMS settings for authentication.' },
)

export const CreateBackendAuthForgotPasswordConfigSchema = t.Object(
  {
    DeliveryMethod: t.Intersect([DeliveryMethodSchema, t.Unknown()]),
    EmailSettings: t.Optional(t.Intersect([EmailSettingsSchema, t.Unknown()])),
    SmsSettings: t.Optional(t.Intersect([SmsSettingsSchema, t.Unknown()])),
  },
  {
    description:
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  },
)

export const MFAModeSchema = t.UnionEnum(['ON', 'OFF', 'OPTIONAL'], { default: undefined })

export const MfaTypesElementSchema = t.UnionEnum(['SMS', 'TOTP'], { default: undefined })

export const ListOfMfaTypesElementSchema = t.Array(MfaTypesElementSchema)

export const SettingsSchema = t.Object(
  {
    MfaTypes: t.Optional(t.Intersect([ListOfMfaTypesElementSchema, t.Unknown()])),
    SmsMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description: 'The settings of your MFA configuration for the backend of your Amplify project.',
  },
)

export const CreateBackendAuthMFAConfigSchema = t.Object(
  {
    MFAMode: t.Intersect([MFAModeSchema, t.Unknown()]),
    Settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
  },
)

export const OAuthGrantTypeSchema = t.UnionEnum(['CODE', 'IMPLICIT'], { default: undefined })

export const OAuthScopesElementSchema = t.UnionEnum(
  ['PHONE', 'EMAIL', 'OPENID', 'PROFILE', 'AWS_COGNITO_SIGNIN_USER_ADMIN'],
  { default: undefined },
)

export const ListOfOAuthScopesElementSchema = t.Array(OAuthScopesElementSchema)

export const ListOfStringSchema = t.Array(StringSchema)

export const BackendAuthSocialProviderConfigSchema = t.Object(
  {
    ClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ClientSecret: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes third-party social federation configurations for allowing your app users to sign in using OAuth.',
  },
)

export const BackendAuthAppleProviderConfigSchema = t.Object(
  {
    ClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PrivateKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TeamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes Apple social federation configurations for allowing your app users to sign in using OAuth.',
  },
)

export const SocialProviderSettingsSchema = t.Object(
  {
    Facebook: t.Optional(BackendAuthSocialProviderConfigSchema),
    Google: t.Optional(BackendAuthSocialProviderConfigSchema),
    LoginWithAmazon: t.Optional(BackendAuthSocialProviderConfigSchema),
    SignInWithApple: t.Optional(BackendAuthAppleProviderConfigSchema),
  },
  {
    description:
      'The settings for using the social identity providers for access to your Amplify app.',
  },
)

export const CreateBackendAuthOAuthConfigSchema = t.Object(
  {
    DomainPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OAuthGrantType: t.Intersect([OAuthGrantTypeSchema, t.Unknown()]),
    OAuthScopes: t.Intersect([ListOfOAuthScopesElementSchema, t.Unknown()]),
    RedirectSignInURIs: t.Intersect([ListOfStringSchema, t.Unknown()]),
    RedirectSignOutURIs: t.Intersect([ListOfStringSchema, t.Unknown()]),
    SocialProviderSettings: t.Optional(t.Intersect([SocialProviderSettingsSchema, t.Unknown()])),
  },
  { description: 'Creates the OAuth configuration for your Amplify project.' },
)

export const AdditionalConstraintsElementSchema = t.UnionEnum(
  ['REQUIRE_DIGIT', 'REQUIRE_LOWERCASE', 'REQUIRE_SYMBOL', 'REQUIRE_UPPERCASE'],
  { default: undefined },
)

export const ListOfAdditionalConstraintsElementSchema = t.Array(AdditionalConstraintsElementSchema)

export const CreateBackendAuthPasswordPolicyConfigSchema = t.Object(
  {
    AdditionalConstraints: t.Optional(
      t.Intersect([ListOfAdditionalConstraintsElementSchema, t.Unknown()]),
    ),
    MinimumLength: t.Intersect([DoubleSchema, t.Unknown()]),
  },
  { description: 'The password policy configuration for the backend to your Amplify project.' },
)

export const RequiredSignUpAttributesElementSchema = t.UnionEnum(
  [
    'ADDRESS',
    'BIRTHDATE',
    'EMAIL',
    'FAMILY_NAME',
    'GENDER',
    'GIVEN_NAME',
    'LOCALE',
    'MIDDLE_NAME',
    'NAME',
    'NICKNAME',
    'PHONE_NUMBER',
    'PICTURE',
    'PREFERRED_USERNAME',
    'PROFILE',
    'UPDATED_AT',
    'WEBSITE',
    'ZONE_INFO',
  ],
  { default: undefined },
)

export const ListOfRequiredSignUpAttributesElementSchema = t.Array(
  RequiredSignUpAttributesElementSchema,
)

export const SignInMethodSchema = t.UnionEnum(
  ['EMAIL', 'EMAIL_AND_PHONE_NUMBER', 'PHONE_NUMBER', 'USERNAME'],
  { default: undefined },
)

export const CreateBackendAuthVerificationMessageConfigSchema = t.Object(
  {
    DeliveryMethod: t.Intersect([DeliveryMethodSchema, t.Unknown()]),
    EmailSettings: t.Optional(t.Intersect([EmailSettingsSchema, t.Unknown()])),
    SmsSettings: t.Optional(t.Intersect([SmsSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Creates an email or SMS verification message for the auth resource configured for your Amplify project.',
  },
)

export const CreateBackendAuthUserPoolConfigSchema = t.Object(
  {
    ForgotPassword: t.Optional(
      t.Intersect([CreateBackendAuthForgotPasswordConfigSchema, t.Unknown()]),
    ),
    Mfa: t.Optional(t.Intersect([CreateBackendAuthMFAConfigSchema, t.Unknown()])),
    OAuth: t.Optional(t.Intersect([CreateBackendAuthOAuthConfigSchema, t.Unknown()])),
    PasswordPolicy: t.Optional(
      t.Intersect([CreateBackendAuthPasswordPolicyConfigSchema, t.Unknown()]),
    ),
    RequiredSignUpAttributes: t.Intersect([
      ListOfRequiredSignUpAttributesElementSchema,
      t.Unknown(),
    ]),
    SignInMethod: t.Intersect([SignInMethodSchema, t.Unknown()]),
    UserPoolName: t.Intersect([StringSchema, t.Unknown()]),
    VerificationMessage: t.Optional(
      t.Intersect([CreateBackendAuthVerificationMessageConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the Amazon Cognito user pool configuration for the auth resource to be configured for your Amplify project.',
  },
)

export const CreateBackendConfigResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateBackendStorageResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AuthenticatedElementSchema = t.UnionEnum(['READ', 'CREATE_AND_UPDATE', 'DELETE'], {
  default: undefined,
})

export const ListOfAuthenticatedElementSchema = t.Array(AuthenticatedElementSchema)

export const UnAuthenticatedElementSchema = t.UnionEnum(['READ', 'CREATE_AND_UPDATE', 'DELETE'], {
  default: undefined,
})

export const ListOfUnAuthenticatedElementSchema = t.Array(UnAuthenticatedElementSchema)

export const BackendStoragePermissionsSchema = t.Object(
  {
    Authenticated: t.Intersect([ListOfAuthenticatedElementSchema, t.Unknown()]),
    UnAuthenticated: t.Optional(t.Intersect([ListOfUnAuthenticatedElementSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the read, write, and delete permissions users have against your storage S3 bucket.',
  },
)

export const ServiceNameSchema = t.Literal('S3')

export const CreateTokenResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChallengeCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Ttl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteBackendResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteBackendAPIResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteBackendAuthResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteBackendStorageResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteTokenResponseSchema = t.Object({
  IsSuccess: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const GenerateBackendAPIModelsResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetBackendResponseSchema = t.Object({
  AmplifyFeatureFlags: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AmplifyMetaConfig: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AppName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentList: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BackendAPIResourceConfigSchema = t.Object(
  {
    AdditionalAuthTypes: t.Optional(t.Intersect([ListOfBackendAPIAuthTypeSchema, t.Unknown()])),
    ApiName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConflictResolution: t.Optional(t.Intersect([BackendAPIConflictResolutionSchema, t.Unknown()])),
    DefaultAuthType: t.Optional(t.Intersect([BackendAPIAuthTypeSchema, t.Unknown()])),
    Service: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TransformSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The resource config for the data model, configured as a part of the Amplify project.',
  },
)

export const GetBackendAPIResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ResourceConfig: t.Optional(t.Intersect([BackendAPIResourceConfigSchema, t.Unknown()])),
  ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StatusSchema = t.UnionEnum(['LATEST', 'STALE'], { default: undefined })

export const GetBackendAPIModelsResponseSchema = t.Object({
  Models: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
  ModelIntrospectionSchema: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CreateBackendAuthResourceConfigSchema = t.Object(
  {
    AuthResources: t.Intersect([AuthResourcesSchema, t.Unknown()]),
    IdentityPoolConfigs: t.Optional(
      t.Intersect([CreateBackendAuthIdentityPoolConfigSchema, t.Unknown()]),
    ),
    Service: t.Intersect([ServiceSchema, t.Unknown()]),
    UserPoolConfigs: t.Intersect([CreateBackendAuthUserPoolConfigSchema, t.Unknown()]),
  },
  {
    description:
      'Defines the resource configuration when creating an auth resource in your Amplify project.',
  },
)

export const GetBackendAuthResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ResourceConfig: t.Optional(t.Intersect([CreateBackendAuthResourceConfigSchema, t.Unknown()])),
  ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetBackendJobResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UpdateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetBackendStorageResourceConfigSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Imported: t.Intersect([BooleanSchema, t.Unknown()]),
    Permissions: t.Optional(t.Intersect([BackendStoragePermissionsSchema, t.Unknown()])),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { description: 'The details for a backend storage resource.' },
)

export const GetBackendStorageResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ResourceConfig: t.Optional(t.Intersect([GetBackendStorageResourceConfigSchema, t.Unknown()])),
  ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetTokenResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChallengeCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SessionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Ttl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ImportBackendAuthResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ImportBackendStorageResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const BackendJobRespObjSchema = t.Object(
  {
    AppId: t.Intersect([StringSchema, t.Unknown()]),
    BackendEnvironmentName: t.Intersect([StringSchema, t.Unknown()]),
    CreateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The response object for this operation.' },
)

export const ListOfBackendJobRespObjSchema = t.Array(BackendJobRespObjSchema)

export const ListBackendJobsResponseSchema = t.Object({
  Jobs: t.Optional(t.Intersect([ListOfBackendJobRespObjSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const S3BucketInfoSchema = t.Object(
  {
    CreationDate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes the metadata of the S3 bucket.' },
)

export const ListOfS3BucketInfoSchema = t.Array(S3BucketInfoSchema)

export const ListS3BucketsResponseSchema = t.Object({
  Buckets: t.Optional(t.Intersect([ListOfS3BucketInfoSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RemoveAllBackendsResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RemoveBackendConfigResponseSchema = t.Object({
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateBackendAPIResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateBackendAuthResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateBackendAuthIdentityPoolConfigSchema = t.Object(
  { UnauthenticatedLogin: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
  },
)

export const UpdateBackendAuthForgotPasswordConfigSchema = t.Object(
  {
    DeliveryMethod: t.Optional(t.Intersect([DeliveryMethodSchema, t.Unknown()])),
    EmailSettings: t.Optional(t.Intersect([EmailSettingsSchema, t.Unknown()])),
    SmsSettings: t.Optional(t.Intersect([SmsSettingsSchema, t.Unknown()])),
  },
  {
    description:
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  },
)

export const UpdateBackendAuthMFAConfigSchema = t.Object(
  {
    MFAMode: t.Optional(t.Intersect([MFAModeSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Updates the multi-factor authentication (MFA) configuration for the backend of your Amplify project.',
  },
)

export const UpdateBackendAuthOAuthConfigSchema = t.Object(
  {
    DomainPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OAuthGrantType: t.Optional(t.Intersect([OAuthGrantTypeSchema, t.Unknown()])),
    OAuthScopes: t.Optional(t.Intersect([ListOfOAuthScopesElementSchema, t.Unknown()])),
    RedirectSignInURIs: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    RedirectSignOutURIs: t.Optional(t.Intersect([ListOfStringSchema, t.Unknown()])),
    SocialProviderSettings: t.Optional(t.Intersect([SocialProviderSettingsSchema, t.Unknown()])),
  },
  { description: 'The OAuth configurations for authenticating users into your Amplify app.' },
)

export const UpdateBackendAuthPasswordPolicyConfigSchema = t.Object(
  {
    AdditionalConstraints: t.Optional(
      t.Intersect([ListOfAdditionalConstraintsElementSchema, t.Unknown()]),
    ),
    MinimumLength: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the password policy for your Amazon Cognito user pool configured as a part of your Amplify project.',
  },
)

export const UpdateBackendAuthVerificationMessageConfigSchema = t.Object(
  {
    DeliveryMethod: t.Intersect([DeliveryMethodSchema, t.Unknown()]),
    EmailSettings: t.Optional(t.Intersect([EmailSettingsSchema, t.Unknown()])),
    SmsSettings: t.Optional(t.Intersect([SmsSettingsSchema, t.Unknown()])),
  },
  {
    description:
      'Updates the configuration of the email or SMS message for the auth resource configured for your Amplify project.',
  },
)

export const UpdateBackendAuthUserPoolConfigSchema = t.Object(
  {
    ForgotPassword: t.Optional(
      t.Intersect([UpdateBackendAuthForgotPasswordConfigSchema, t.Unknown()]),
    ),
    Mfa: t.Optional(t.Intersect([UpdateBackendAuthMFAConfigSchema, t.Unknown()])),
    OAuth: t.Optional(t.Intersect([UpdateBackendAuthOAuthConfigSchema, t.Unknown()])),
    PasswordPolicy: t.Optional(
      t.Intersect([UpdateBackendAuthPasswordPolicyConfigSchema, t.Unknown()]),
    ),
    VerificationMessage: t.Optional(
      t.Intersect([UpdateBackendAuthVerificationMessageConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the Amazon Cognito user pool configuration for the authorization resource to be configured for your Amplify project on an update.',
  },
)

export const LoginAuthConfigReqObjSchema = t.Object(
  {
    AwsCognitoIdentityPoolId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsCognitoRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsUserPoolsId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AwsUserPoolsWebClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The request object for this operation.' },
)

export const UpdateBackendConfigResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendManagerAppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LoginAuthConfig: t.Optional(t.Intersect([LoginAuthConfigReqObjSchema, t.Unknown()])),
})

export const UpdateBackendJobResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  UpdateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateBackendStorageResponseSchema = t.Object({
  AppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CloneBackendRequestSchema = t.Object(
  { TargetEnvironmentName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'CloneBackendRequest', description: 'The request body for CloneBackend.' },
)

export const CreateBackendAPIRequestSchema = t.Object(
  {
    BackendEnvironmentName: t.Intersect([StringSchema, t.Unknown()]),
    ResourceConfig: t.Intersect([BackendAPIResourceConfigSchema, t.Unknown()]),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CreateBackendAPIRequest', description: 'The request body for CreateBackendAPI.' },
)

export const CreateBackendAuthRequestSchema = t.Object(
  {
    BackendEnvironmentName: t.Intersect([StringSchema, t.Unknown()]),
    ResourceConfig: t.Intersect([CreateBackendAuthResourceConfigSchema, t.Unknown()]),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'CreateBackendAuthRequest', description: 'The request body for CreateBackendAuth.' },
)

export const CreateBackendConfigRequestSchema = t.Object(
  { BackendManagerAppId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'CreateBackendConfigRequest', description: 'The request body for CreateBackendConfig.' },
)

export const ResourceConfigSchema = t.Object(
  {},
  { description: 'Defines the resource configuration for the data model in your Amplify project.' },
)

export const CreateBackendRequestSchema = t.Object(
  {
    AppId: t.Intersect([StringSchema, t.Unknown()]),
    AppName: t.Intersect([StringSchema, t.Unknown()]),
    BackendEnvironmentName: t.Intersect([StringSchema, t.Unknown()]),
    ResourceConfig: t.Optional(t.Intersect([ResourceConfigSchema, t.Unknown()])),
    ResourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateBackendRequest', description: 'The request body for CreateBackend.' },
)

export const CreateBackendStorageResourceConfigSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Permissions: t.Intersect([BackendStoragePermissionsSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { description: 'The resource configuration for creating backend storage.' },
)

export const CreateBackendStorageRequestSchema = t.Object(
  {
    BackendEnvironmentName: t.Intersect([StringSchema, t.Unknown()]),
    ResourceConfig: t.Intersect([CreateBackendStorageResourceConfigSchema, t.Unknown()]),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'CreateBackendStorageRequest',
    description: 'The request body for CreateBackendStorage.',
  },
)

export const CreateTokenRequestSchema = t.Object({}, { title: 'CreateTokenRequest' })

export const DeleteBackendAPIRequestSchema = t.Object(
  {
    ResourceConfig: t.Optional(t.Intersect([BackendAPIResourceConfigSchema, t.Unknown()])),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeleteBackendAPIRequest', description: 'The request body for DeleteBackendAPI.' },
)

export const DeleteBackendAuthRequestSchema = t.Object(
  { ResourceName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteBackendAuthRequest', description: 'The request body for DeleteBackendAuth.' },
)

export const DeleteBackendRequestSchema = t.Object({}, { title: 'DeleteBackendRequest' })

export const DeleteBackendStorageRequestSchema = t.Object(
  {
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteBackendStorageRequest',
    description: 'The request body for DeleteBackendStorage.',
  },
)

export const DeleteTokenRequestSchema = t.Object({}, { title: 'DeleteTokenRequest' })

export const GenerateBackendAPIModelsRequestSchema = t.Object(
  { ResourceName: t.Intersect([StringSchema, t.Unknown()]) },
  {
    title: 'GenerateBackendAPIModelsRequest',
    description: 'The request body for GenerateBackendAPIModels.',
  },
)

export const GetBackendAPIModelsRequestSchema = t.Object(
  { ResourceName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetBackendAPIModelsRequest', description: 'The request body for GetBackendAPIModels.' },
)

export const GetBackendAPIRequestSchema = t.Object(
  {
    ResourceConfig: t.Optional(t.Intersect([BackendAPIResourceConfigSchema, t.Unknown()])),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'GetBackendAPIRequest', description: 'The request body for GetBackendAPI.' },
)

export const GetBackendAuthRequestSchema = t.Object(
  { ResourceName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetBackendAuthRequest', description: 'The request body for GetBackendAuth.' },
)

export const GetBackendJobRequestSchema = t.Object({}, { title: 'GetBackendJobRequest' })

export const GetBackendRequestSchema = t.Object(
  { BackendEnvironmentName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'GetBackendRequest', description: 'The request body for GetBackend.' },
)

export const GetBackendStorageRequestSchema = t.Object(
  { ResourceName: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetBackendStorageRequest', description: 'The request body for GetBackendStorage.' },
)

export const GetTokenRequestSchema = t.Object({}, { title: 'GetTokenRequest' })

export const ImportBackendAuthRequestSchema = t.Object(
  {
    IdentityPoolId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NativeClientId: t.Intersect([StringSchema, t.Unknown()]),
    UserPoolId: t.Intersect([StringSchema, t.Unknown()]),
    WebClientId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'ImportBackendAuthRequest', description: 'The request body for ImportBackendAuth.' },
)

export const ImportBackendStorageRequestSchema = t.Object(
  {
    BucketName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  {
    title: 'ImportBackendStorageRequest',
    description: 'The request body for ImportBackendStorage.',
  },
)

export const IntegerMin1Max25Schema = t.Integer({ minimum: 1, maximum: 25 })

export const ListBackendJobsRequestSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([IntegerMin1Max25Schema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListBackendJobsRequest', description: 'The request body for ListBackendJobs.' },
)

export const ListS3BucketsRequestSchema = t.Object(
  { NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'ListS3BucketsRequest', description: 'The request body for S3Buckets.' },
)

export const RemoveAllBackendsRequestSchema = t.Object(
  { CleanAmplifyApp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { title: 'RemoveAllBackendsRequest', description: 'The request body for RemoveAllBackends.' },
)

export const RemoveBackendConfigRequestSchema = t.Object(
  {},
  { title: 'RemoveBackendConfigRequest' },
)

export const UpdateBackendAPIRequestSchema = t.Object(
  {
    ResourceConfig: t.Optional(t.Intersect([BackendAPIResourceConfigSchema, t.Unknown()])),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateBackendAPIRequest', description: 'The request body for UpdateBackendAPI.' },
)

export const UpdateBackendAuthResourceConfigSchema = t.Object(
  {
    AuthResources: t.Intersect([AuthResourcesSchema, t.Unknown()]),
    IdentityPoolConfigs: t.Optional(
      t.Intersect([UpdateBackendAuthIdentityPoolConfigSchema, t.Unknown()]),
    ),
    Service: t.Intersect([ServiceSchema, t.Unknown()]),
    UserPoolConfigs: t.Intersect([UpdateBackendAuthUserPoolConfigSchema, t.Unknown()]),
  },
  {
    description:
      'Defines the resource configuration when updating an authentication resource in your Amplify project.',
  },
)

export const UpdateBackendAuthRequestSchema = t.Object(
  {
    ResourceConfig: t.Intersect([UpdateBackendAuthResourceConfigSchema, t.Unknown()]),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'UpdateBackendAuthRequest', description: 'The request body for UpdateBackendAuth.' },
)

export const UpdateBackendConfigRequestSchema = t.Object(
  { LoginAuthConfig: t.Optional(t.Intersect([LoginAuthConfigReqObjSchema, t.Unknown()])) },
  { title: 'UpdateBackendConfigRequest', description: 'The request body for UpdateBackendConfig.' },
)

export const UpdateBackendJobRequestSchema = t.Object(
  {
    Operation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateBackendJobRequest', description: 'The request body for GetBackendJob.' },
)

export const UpdateBackendStorageResourceConfigSchema = t.Object(
  {
    Permissions: t.Intersect([BackendStoragePermissionsSchema, t.Unknown()]),
    ServiceName: t.Intersect([ServiceNameSchema, t.Unknown()]),
  },
  { description: 'The resource configuration for updating backend storage.' },
)

export const UpdateBackendStorageRequestSchema = t.Object(
  {
    ResourceConfig: t.Intersect([UpdateBackendStorageResourceConfigSchema, t.Unknown()]),
    ResourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'UpdateBackendStorageRequest',
    description: 'The request body for UpdateBackendStorage.',
  },
)
