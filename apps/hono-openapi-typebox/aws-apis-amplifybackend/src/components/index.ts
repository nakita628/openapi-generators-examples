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

export const StringSchema = Type.String({ ref: '__string' })

export type String = Static<typeof StringSchema>

export const CloneBackendResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'CloneBackendResponse' },
)

export type CloneBackendResponse = Static<typeof CloneBackendResponseSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const GatewayTimeoutExceptionSchema = Type.Any({ ref: 'GatewayTimeoutException' })

export type GatewayTimeoutException = Static<typeof GatewayTimeoutExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const CreateBackendResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateBackendResponse' },
)

export type CreateBackendResponse = Static<typeof CreateBackendResponseSchema>

export const CreateBackendAPIResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateBackendAPIResponse' },
)

export type CreateBackendAPIResponse = Static<typeof CreateBackendAPIResponseSchema>

export const ModeSchema = Type.Union(
  [
    Type.Literal('API_KEY'),
    Type.Literal('AWS_IAM'),
    Type.Literal('AMAZON_COGNITO_USER_POOLS'),
    Type.Literal('OPENID_CONNECT'),
  ],
  { ref: 'Mode' },
)

export type Mode = Static<typeof ModeSchema>

export const DoubleSchema = Type.Number({ ref: '__double' })

export type Double = Static<typeof DoubleSchema>

export const BackendAPIAppSyncAuthSettingsSchema = Type.Object(
  {
    CognitoUserPoolId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Cognito user pool ID, if Amazon Cognito was used as an authentication setting to access your data models.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The API key description for API_KEY, if it was used as an authentication mechanism to access your data models.',
        }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'The API key expiration time for API_KEY, if it was used as an authentication mechanism to access your data models.',
        }),
      ]),
    ),
    OpenIDAuthTTL: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The expiry time for the OpenID authentication mechanism.' }),
      ]),
    ),
    OpenIDClientId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The clientID for openID, if openID was used as an authentication setting to access your data models.',
        }),
      ]),
    ),
    OpenIDIatTTL: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The expiry time for the OpenID authentication mechanism.' }),
      ]),
    ),
    OpenIDIssueURL: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The openID issuer URL, if openID was used as an authentication setting to access your data models.',
        }),
      ]),
    ),
    OpenIDProviderName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The OpenID provider name, if OpenID was used as an authentication mechanism to access your data models.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackendAPIAppSyncAuthSettings',
    description:
      'The authentication settings for accessing provisioned data models in your Amplify project.',
  },
)

export type BackendAPIAppSyncAuthSettings = Static<typeof BackendAPIAppSyncAuthSettingsSchema>

export const BackendAPIAuthTypeSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([ModeSchema, Type.Any({ description: 'Describes the authentication mode.' })]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        BackendAPIAppSyncAuthSettingsSchema,
        Type.Any({ description: 'Describes settings for the authentication mode.' }),
      ]),
    ),
  },
  {
    ref: 'BackendAPIAuthType',
    description: 'Describes the auth types for your configured data models.',
  },
)

export type BackendAPIAuthType = Static<typeof BackendAPIAuthTypeSchema>

export const ListOfBackendAPIAuthTypeSchema = Type.Array(BackendAPIAuthTypeSchema, {
  ref: 'ListOfBackendAPIAuthType',
})

export type ListOfBackendAPIAuthType = Static<typeof ListOfBackendAPIAuthTypeSchema>

export const ResolutionStrategySchema = Type.Union(
  [
    Type.Literal('OPTIMISTIC_CONCURRENCY'),
    Type.Literal('LAMBDA'),
    Type.Literal('AUTOMERGE'),
    Type.Literal('NONE'),
  ],
  { ref: 'ResolutionStrategy' },
)

export type ResolutionStrategy = Static<typeof ResolutionStrategySchema>

export const BackendAPIConflictResolutionSchema = Type.Object(
  {
    ResolutionStrategy: Type.Optional(
      Type.Intersect([
        ResolutionStrategySchema,
        Type.Any({ description: 'The strategy for conflict resolution.' }),
      ]),
    ),
  },
  {
    ref: 'BackendAPIConflictResolution',
    description:
      'Describes the conflict resolution configuration for your data model configured in your Amplify project.',
  },
)

export type BackendAPIConflictResolution = Static<typeof BackendAPIConflictResolutionSchema>

export const CreateBackendAuthResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateBackendAuthResponse' },
)

export type CreateBackendAuthResponse = Static<typeof CreateBackendAuthResponseSchema>

export const AuthResourcesSchema = Type.Union(
  [Type.Literal('USER_POOL_ONLY'), Type.Literal('IDENTITY_POOL_AND_USER_POOL')],
  { ref: 'AuthResources' },
)

export type AuthResources = Static<typeof AuthResourcesSchema>

export const BooleanSchema = Type.Boolean({ ref: '__boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CreateBackendAuthIdentityPoolConfigSchema = Type.Object(
  {
    IdentityPoolName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Name of the Amazon Cognito identity pool used for authorization.' }),
    ]),
    UnauthenticatedLogin: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Set to true or false based on whether you want to enable guest authorization to your Amplify app.',
      }),
    ]),
  },
  {
    ref: 'CreateBackendAuthIdentityPoolConfig',
    description:
      'Describes authorization configurations for the auth resources, configured as a part of your Amplify project.',
  },
)

export type CreateBackendAuthIdentityPoolConfig = Static<
  typeof CreateBackendAuthIdentityPoolConfigSchema
>

export const ServiceSchema = Type.Literal('COGNITO', { ref: 'Service' })

export type Service = Static<typeof ServiceSchema>

export const DeliveryMethodSchema = Type.Union([Type.Literal('EMAIL'), Type.Literal('SMS')], {
  ref: 'DeliveryMethod',
  description: 'The type of verification message to send.',
})

export type DeliveryMethod = Static<typeof DeliveryMethodSchema>

export const EmailSettingsSchema = Type.Object(
  {
    EmailMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The contents of the email message.' }),
      ]),
    ),
    EmailSubject: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The contents of the subject line of the email message.' }),
      ]),
    ),
  },
  {
    ref: 'EmailSettings',
    description: 'The configuration for the email sent when an app user forgets their password.',
  },
)

export type EmailSettings = Static<typeof EmailSettingsSchema>

export const SmsSettingsSchema = Type.Object(
  {
    SmsMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The contents of the SMS message.' })]),
    ),
  },
  { ref: 'SmsSettings', description: 'SMS settings for authentication.' },
)

export type SmsSettings = Static<typeof SmsSettingsSchema>

export const CreateBackendAuthForgotPasswordConfigSchema = Type.Object(
  {
    DeliveryMethod: Type.Intersect([
      DeliveryMethodSchema,
      Type.Any({
        description:
          '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users who want to recover their password.',
      }),
    ]),
    EmailSettings: Type.Optional(
      Type.Intersect([
        EmailSettingsSchema,
        Type.Any({
          description:
            '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
        }),
      ]),
    ),
    SmsSettings: Type.Optional(
      Type.Intersect([
        SmsSettingsSchema,
        Type.Any({
          description:
            '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an app user forgets their password.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBackendAuthForgotPasswordConfig',
    description:
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  },
)

export type CreateBackendAuthForgotPasswordConfig = Static<
  typeof CreateBackendAuthForgotPasswordConfigSchema
>

export const MFAModeSchema = Type.Union(
  [Type.Literal('ON'), Type.Literal('OFF'), Type.Literal('OPTIONAL')],
  { ref: 'MFAMode' },
)

export type MFAMode = Static<typeof MFAModeSchema>

export const MfaTypesElementSchema = Type.Union([Type.Literal('SMS'), Type.Literal('TOTP')], {
  ref: 'MfaTypesElement',
})

export type MfaTypesElement = Static<typeof MfaTypesElementSchema>

export const ListOfMfaTypesElementSchema = Type.Array(MfaTypesElementSchema, {
  ref: 'ListOfMfaTypesElement',
})

export type ListOfMfaTypesElement = Static<typeof ListOfMfaTypesElementSchema>

export const SettingsSchema = Type.Object(
  {
    MfaTypes: Type.Optional(
      Type.Intersect([
        ListOfMfaTypesElementSchema,
        Type.Any({ description: 'The supported MFA types.' }),
      ]),
    ),
    SmsMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The body of the SMS message.' })]),
    ),
  },
  {
    ref: 'Settings',
    description: 'The settings of your MFA configuration for the backend of your Amplify project.',
  },
)

export type Settings = Static<typeof SettingsSchema>

export const CreateBackendAuthMFAConfigSchema = Type.Object(
  {
    MFAMode: Type.Intersect([
      MFAModeSchema,
      Type.Any({
        description:
          'Describes whether MFA should be [ON, OFF, or OPTIONAL] for authentication in your Amplify project.',
      }),
    ]),
    Settings: Type.Optional(
      Type.Intersect([
        SettingsSchema,
        Type.Any({
          description:
            'Describes the configuration settings and methods for your Amplify app users to use MFA.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBackendAuthMFAConfig',
    description:
      'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
  },
)

export type CreateBackendAuthMFAConfig = Static<typeof CreateBackendAuthMFAConfigSchema>

export const OAuthGrantTypeSchema = Type.Union([Type.Literal('CODE'), Type.Literal('IMPLICIT')], {
  ref: 'OAuthGrantType',
})

export type OAuthGrantType = Static<typeof OAuthGrantTypeSchema>

export const OAuthScopesElementSchema = Type.Union(
  [
    Type.Literal('PHONE'),
    Type.Literal('EMAIL'),
    Type.Literal('OPENID'),
    Type.Literal('PROFILE'),
    Type.Literal('AWS_COGNITO_SIGNIN_USER_ADMIN'),
  ],
  { ref: 'OAuthScopesElement' },
)

export type OAuthScopesElement = Static<typeof OAuthScopesElementSchema>

export const ListOfOAuthScopesElementSchema = Type.Array(OAuthScopesElementSchema, {
  ref: 'ListOfOAuthScopesElement',
})

export type ListOfOAuthScopesElement = Static<typeof ListOfOAuthScopesElementSchema>

export const ListOfStringSchema = Type.Array(StringSchema, { ref: 'ListOf__string' })

export type ListOfString = Static<typeof ListOfStringSchema>

export const BackendAuthSocialProviderConfigSchema = Type.Object(
  {
    ClientId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the client_id, which can be obtained from the third-party social federation provider.',
        }),
      ]),
    ),
    ClientSecret: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Describes the client_secret, which can be obtained from third-party social federation providers.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackendAuthSocialProviderConfig',
    description:
      'Describes third-party social federation configurations for allowing your app users to sign in using OAuth.',
  },
)

export type BackendAuthSocialProviderConfig = Static<typeof BackendAuthSocialProviderConfigSchema>

export const BackendAuthAppleProviderConfigSchema = Type.Object(
  {
    ClientId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'Describes the client_id (also called Services ID) that comes from Apple.',
        }),
      ]),
    ),
    KeyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Describes the key_id that comes from Apple.' }),
      ]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Describes the private_key that comes from Apple.' }),
      ]),
    ),
    TeamId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Describes the team_id that comes from Apple.' }),
      ]),
    ),
  },
  {
    ref: 'BackendAuthAppleProviderConfig',
    description:
      'Describes Apple social federation configurations for allowing your app users to sign in using OAuth.',
  },
)

export type BackendAuthAppleProviderConfig = Static<typeof BackendAuthAppleProviderConfigSchema>

export const SocialProviderSettingsSchema = Type.Object(
  {
    Facebook: Type.Optional(BackendAuthSocialProviderConfigSchema),
    Google: Type.Optional(BackendAuthSocialProviderConfigSchema),
    LoginWithAmazon: Type.Optional(BackendAuthSocialProviderConfigSchema),
    SignInWithApple: Type.Optional(BackendAuthAppleProviderConfigSchema),
  },
  {
    ref: 'SocialProviderSettings',
    description:
      'The settings for using the social identity providers for access to your Amplify app.',
  },
)

export type SocialProviderSettings = Static<typeof SocialProviderSettingsSchema>

export const CreateBackendAuthOAuthConfigSchema = Type.Object(
  {
    DomainPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The domain prefix for your Amplify app.' }),
      ]),
    ),
    OAuthGrantType: Type.Intersect([
      OAuthGrantTypeSchema,
      Type.Any({
        description:
          'The OAuth grant type that you use to allow app users to authenticate from your Amplify app.',
      }),
    ]),
    OAuthScopes: Type.Intersect([
      ListOfOAuthScopesElementSchema,
      Type.Any({
        description:
          'List of OAuth-related flows used to allow your app users to authenticate from your Amplify app.',
      }),
    ]),
    RedirectSignInURIs: Type.Intersect([
      ListOfStringSchema,
      Type.Any({ description: 'The redirected URI for signing in to your Amplify app.' }),
    ]),
    RedirectSignOutURIs: Type.Intersect([
      ListOfStringSchema,
      Type.Any({
        description: 'Redirect URLs that OAuth uses when a user signs out of an Amplify app.',
      }),
    ]),
    SocialProviderSettings: Type.Optional(
      Type.Intersect([
        SocialProviderSettingsSchema,
        Type.Any({
          description: 'The settings for using social providers to access your Amplify app.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBackendAuthOAuthConfig',
    description: 'Creates the OAuth configuration for your Amplify project.',
  },
)

export type CreateBackendAuthOAuthConfig = Static<typeof CreateBackendAuthOAuthConfigSchema>

export const AdditionalConstraintsElementSchema = Type.Union(
  [
    Type.Literal('REQUIRE_DIGIT'),
    Type.Literal('REQUIRE_LOWERCASE'),
    Type.Literal('REQUIRE_SYMBOL'),
    Type.Literal('REQUIRE_UPPERCASE'),
  ],
  { ref: 'AdditionalConstraintsElement' },
)

export type AdditionalConstraintsElement = Static<typeof AdditionalConstraintsElementSchema>

export const ListOfAdditionalConstraintsElementSchema = Type.Array(
  AdditionalConstraintsElementSchema,
  { ref: 'ListOfAdditionalConstraintsElement' },
)

export type ListOfAdditionalConstraintsElement = Static<
  typeof ListOfAdditionalConstraintsElementSchema
>

export const CreateBackendAuthPasswordPolicyConfigSchema = Type.Object(
  {
    AdditionalConstraints: Type.Optional(
      Type.Intersect([
        ListOfAdditionalConstraintsElementSchema,
        Type.Any({
          description:
            'Additional constraints for the password used to access the backend of your Amplify project.',
        }),
      ]),
    ),
    MinimumLength: Type.Intersect([
      DoubleSchema,
      Type.Any({
        description:
          'The minimum length of the password used to access the backend of your Amplify project.',
      }),
    ]),
  },
  {
    ref: 'CreateBackendAuthPasswordPolicyConfig',
    description: 'The password policy configuration for the backend to your Amplify project.',
  },
)

export type CreateBackendAuthPasswordPolicyConfig = Static<
  typeof CreateBackendAuthPasswordPolicyConfigSchema
>

export const RequiredSignUpAttributesElementSchema = Type.Union(
  [
    Type.Literal('ADDRESS'),
    Type.Literal('BIRTHDATE'),
    Type.Literal('EMAIL'),
    Type.Literal('FAMILY_NAME'),
    Type.Literal('GENDER'),
    Type.Literal('GIVEN_NAME'),
    Type.Literal('LOCALE'),
    Type.Literal('MIDDLE_NAME'),
    Type.Literal('NAME'),
    Type.Literal('NICKNAME'),
    Type.Literal('PHONE_NUMBER'),
    Type.Literal('PICTURE'),
    Type.Literal('PREFERRED_USERNAME'),
    Type.Literal('PROFILE'),
    Type.Literal('UPDATED_AT'),
    Type.Literal('WEBSITE'),
    Type.Literal('ZONE_INFO'),
  ],
  { ref: 'RequiredSignUpAttributesElement' },
)

export type RequiredSignUpAttributesElement = Static<typeof RequiredSignUpAttributesElementSchema>

export const ListOfRequiredSignUpAttributesElementSchema = Type.Array(
  RequiredSignUpAttributesElementSchema,
  { ref: 'ListOfRequiredSignUpAttributesElement' },
)

export type ListOfRequiredSignUpAttributesElement = Static<
  typeof ListOfRequiredSignUpAttributesElementSchema
>

export const SignInMethodSchema = Type.Union(
  [
    Type.Literal('EMAIL'),
    Type.Literal('EMAIL_AND_PHONE_NUMBER'),
    Type.Literal('PHONE_NUMBER'),
    Type.Literal('USERNAME'),
  ],
  { ref: 'SignInMethod' },
)

export type SignInMethod = Static<typeof SignInMethodSchema>

export const CreateBackendAuthVerificationMessageConfigSchema = Type.Object(
  {
    DeliveryMethod: Type.Intersect([
      DeliveryMethodSchema,
      Type.Any({ description: 'The type of verification message to send.' }),
    ]),
    EmailSettings: Type.Optional(
      Type.Intersect([
        EmailSettingsSchema,
        Type.Any({ description: 'The settings for the email message.' }),
      ]),
    ),
    SmsSettings: Type.Optional(
      Type.Intersect([
        SmsSettingsSchema,
        Type.Any({ description: 'The settings for the SMS message.' }),
      ]),
    ),
  },
  {
    ref: 'CreateBackendAuthVerificationMessageConfig',
    description:
      'Creates an email or SMS verification message for the auth resource configured for your Amplify project.',
  },
)

export type CreateBackendAuthVerificationMessageConfig = Static<
  typeof CreateBackendAuthVerificationMessageConfigSchema
>

export const CreateBackendAuthUserPoolConfigSchema = Type.Object(
  {
    ForgotPassword: Type.Optional(
      Type.Intersect([
        CreateBackendAuthForgotPasswordConfigSchema,
        Type.Any({
          description:
            '<b>(DEPRECATED)</b> Describes the forgotten password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    Mfa: Type.Optional(
      Type.Intersect([
        CreateBackendAuthMFAConfigSchema,
        Type.Any({
          description:
            'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
        }),
      ]),
    ),
    OAuth: Type.Optional(
      Type.Intersect([
        CreateBackendAuthOAuthConfigSchema,
        Type.Any({
          description:
            'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    PasswordPolicy: Type.Optional(
      Type.Intersect([
        CreateBackendAuthPasswordPolicyConfigSchema,
        Type.Any({
          description:
            'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    RequiredSignUpAttributes: Type.Intersect([
      ListOfRequiredSignUpAttributesElementSchema,
      Type.Any({ description: 'The required attributes to sign up new users in the user pool.' }),
    ]),
    SignInMethod: Type.Intersect([
      SignInMethodSchema,
      Type.Any({
        description:
          'Describes the sign-in methods that your Amplify app users use to log in using the Amazon Cognito user pool, configured as a part of your Amplify project.',
      }),
    ]),
    UserPoolName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Amazon Cognito user pool name.' }),
    ]),
    VerificationMessage: Type.Optional(
      Type.Intersect([
        CreateBackendAuthVerificationMessageConfigSchema,
        Type.Any({
          description:
            'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateBackendAuthUserPoolConfig',
    description:
      'Describes the Amazon Cognito user pool configuration for the auth resource to be configured for your Amplify project.',
  },
)

export type CreateBackendAuthUserPoolConfig = Static<typeof CreateBackendAuthUserPoolConfigSchema>

export const CreateBackendConfigResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateBackendConfigResponse' },
)

export type CreateBackendConfigResponse = Static<typeof CreateBackendConfigResponseSchema>

export const CreateBackendStorageResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'CreateBackendStorageResponse' },
)

export type CreateBackendStorageResponse = Static<typeof CreateBackendStorageResponseSchema>

export const AuthenticatedElementSchema = Type.Union(
  [Type.Literal('READ'), Type.Literal('CREATE_AND_UPDATE'), Type.Literal('DELETE')],
  { ref: 'AuthenticatedElement' },
)

export type AuthenticatedElement = Static<typeof AuthenticatedElementSchema>

export const ListOfAuthenticatedElementSchema = Type.Array(AuthenticatedElementSchema, {
  ref: 'ListOfAuthenticatedElement',
})

export type ListOfAuthenticatedElement = Static<typeof ListOfAuthenticatedElementSchema>

export const UnAuthenticatedElementSchema = Type.Union(
  [Type.Literal('READ'), Type.Literal('CREATE_AND_UPDATE'), Type.Literal('DELETE')],
  { ref: 'UnAuthenticatedElement' },
)

export type UnAuthenticatedElement = Static<typeof UnAuthenticatedElementSchema>

export const ListOfUnAuthenticatedElementSchema = Type.Array(UnAuthenticatedElementSchema, {
  ref: 'ListOfUnAuthenticatedElement',
})

export type ListOfUnAuthenticatedElement = Static<typeof ListOfUnAuthenticatedElementSchema>

export const BackendStoragePermissionsSchema = Type.Object(
  {
    Authenticated: Type.Intersect([
      ListOfAuthenticatedElementSchema,
      Type.Any({
        description:
          'Lists all authenticated user read, write, and delete permissions for your S3 bucket.',
      }),
    ]),
    UnAuthenticated: Type.Optional(
      Type.Intersect([
        ListOfUnAuthenticatedElementSchema,
        Type.Any({
          description:
            'Lists all unauthenticated user read, write, and delete permissions for your S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackendStoragePermissions',
    description:
      'Describes the read, write, and delete permissions users have against your storage S3 bucket.',
  },
)

export type BackendStoragePermissions = Static<typeof BackendStoragePermissionsSchema>

export const ServiceNameSchema = Type.Literal('S3', { ref: 'ServiceName' })

export type ServiceName = Static<typeof ServiceNameSchema>

export const CreateTokenResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    ChallengeCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'One-time challenge code for authenticating into the Amplify Admin UI.',
        }),
      ]),
    ),
    SessionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique ID provided when creating a new challenge token.' }),
      ]),
    ),
    Ttl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The expiry time for the one-time generated token code.' }),
      ]),
    ),
  },
  { ref: 'CreateTokenResponse' },
)

export type CreateTokenResponse = Static<typeof CreateTokenResponseSchema>

export const DeleteBackendResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteBackendResponse' },
)

export type DeleteBackendResponse = Static<typeof DeleteBackendResponseSchema>

export const DeleteBackendAPIResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteBackendAPIResponse' },
)

export type DeleteBackendAPIResponse = Static<typeof DeleteBackendAPIResponseSchema>

export const DeleteBackendAuthResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteBackendAuthResponse' },
)

export type DeleteBackendAuthResponse = Static<typeof DeleteBackendAuthResponseSchema>

export const DeleteBackendStorageResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'DeleteBackendStorageResponse' },
)

export type DeleteBackendStorageResponse = Static<typeof DeleteBackendStorageResponseSchema>

export const DeleteTokenResponseSchema = Type.Object(
  {
    IsSuccess: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether the request succeeded or failed.' }),
      ]),
    ),
  },
  { ref: 'DeleteTokenResponse' },
)

export type DeleteTokenResponse = Static<typeof DeleteTokenResponseSchema>

export const GenerateBackendAPIModelsResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'GenerateBackendAPIModelsResponse' },
)

export type GenerateBackendAPIModelsResponse = Static<typeof GenerateBackendAPIModelsResponseSchema>

export const GetBackendResponseSchema = Type.Object(
  {
    AmplifyFeatureFlags: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A stringified version of the cli.json file for your Amplify project.',
        }),
      ]),
    ),
    AmplifyMetaConfig: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'A stringified version of the current configs for your Amplify project.',
        }),
      ]),
    ),
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    AppName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the app.' })]),
    ),
    BackendEnvironmentList: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({ description: 'A list of backend environments in an array.' }),
      ]),
    ),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request failed, this is the returned error.' }),
      ]),
    ),
  },
  { ref: 'GetBackendResponse' },
)

export type GetBackendResponse = Static<typeof GetBackendResponseSchema>

export const BackendAPIResourceConfigSchema = Type.Object(
  {
    AdditionalAuthTypes: Type.Optional(
      Type.Intersect([
        ListOfBackendAPIAuthTypeSchema,
        Type.Any({
          description: 'Additional authentication methods used to interact with your data models.',
        }),
      ]),
    ),
    ApiName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The API name used to interact with the data model, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    ConflictResolution: Type.Optional(
      Type.Intersect([
        BackendAPIConflictResolutionSchema,
        Type.Any({
          description: 'The conflict resolution strategy for your data stored in the data models.',
        }),
      ]),
    ),
    DefaultAuthType: Type.Optional(
      Type.Intersect([
        BackendAPIAuthTypeSchema,
        Type.Any({
          description:
            'The default authentication type for interacting with the configured data models in your Amplify project.',
        }),
      ]),
    ),
    Service: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The service used to provision and interact with the data model.',
        }),
      ]),
    ),
    TransformSchema: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The definition of the data model in the annotated transform of the GraphQL schema.',
        }),
      ]),
    ),
  },
  {
    ref: 'BackendAPIResourceConfig',
    description:
      'The resource config for the data model, configured as a part of the Amplify project.',
  },
)

export type BackendAPIResourceConfig = Static<typeof BackendAPIResourceConfigSchema>

export const GetBackendAPIResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    ResourceConfig: Type.Optional(
      Type.Intersect([
        BackendAPIResourceConfigSchema,
        Type.Any({ description: 'The resource configuration for this response object.' }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of this resource.' })]),
    ),
  },
  { ref: 'GetBackendAPIResponse' },
)

export type GetBackendAPIResponse = Static<typeof GetBackendAPIResponseSchema>

export const StatusSchema = Type.Union([Type.Literal('LATEST'), Type.Literal('STALE')], {
  ref: 'Status',
})

export type Status = Static<typeof StatusSchema>

export const GetBackendAPIModelsResponseSchema = Type.Object(
  {
    Models: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Stringified JSON of the datastore model.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
    ModelIntrospectionSchema: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Stringified JSON of the model introspection schema for an existing backend API resource.',
        }),
      ]),
    ),
  },
  { ref: 'GetBackendAPIModelsResponse' },
)

export type GetBackendAPIModelsResponse = Static<typeof GetBackendAPIModelsResponseSchema>

export const CreateBackendAuthResourceConfigSchema = Type.Object(
  {
    AuthResources: Type.Intersect([
      AuthResourcesSchema,
      Type.Any({
        description:
          'Defines whether you want to configure only authentication or both authentication and authorization settings.',
      }),
    ]),
    IdentityPoolConfigs: Type.Optional(
      Type.Intersect([
        CreateBackendAuthIdentityPoolConfigSchema,
        Type.Any({
          description:
            'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
        }),
      ]),
    ),
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description:
          'Defines the service name to use when configuring an authentication resource in your Amplify project.',
      }),
    ]),
    UserPoolConfigs: Type.Intersect([
      CreateBackendAuthUserPoolConfigSchema,
      Type.Any({
        description:
          'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
      }),
    ]),
  },
  {
    ref: 'CreateBackendAuthResourceConfig',
    description:
      'Defines the resource configuration when creating an auth resource in your Amplify project.',
  },
)

export type CreateBackendAuthResourceConfig = Static<typeof CreateBackendAuthResourceConfigSchema>

export const GetBackendAuthResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    ResourceConfig: Type.Optional(
      Type.Intersect([
        CreateBackendAuthResourceConfigSchema,
        Type.Any({
          description:
            'The resource configuration for authorization requests to the backend of your Amplify project.',
        }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of this resource.' })]),
    ),
  },
  { ref: 'GetBackendAuthResponse' },
)

export type GetBackendAuthResponse = Static<typeof GetBackendAuthResponseSchema>

export const GetBackendJobResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time when the job was created.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time when the job was last updated.' }),
      ]),
    ),
  },
  { ref: 'GetBackendJobResponse' },
)

export type GetBackendJobResponse = Static<typeof GetBackendJobResponseSchema>

export const GetBackendStorageResourceConfigSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
    Imported: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Returns True if the storage resource has been imported.' }),
    ]),
    Permissions: Type.Optional(
      Type.Intersect([
        BackendStoragePermissionsSchema,
        Type.Any({ description: 'The authorization configuration for the storage S3 bucket.' }),
      ]),
    ),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name of the storage service.' }),
    ]),
  },
  {
    ref: 'GetBackendStorageResourceConfig',
    description: 'The details for a backend storage resource.',
  },
)

export type GetBackendStorageResourceConfig = Static<typeof GetBackendStorageResourceConfigSchema>

export const GetBackendStorageResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    ResourceConfig: Type.Optional(
      Type.Intersect([
        GetBackendStorageResourceConfigSchema,
        Type.Any({ description: 'The resource configuration for the backend storage resource.' }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the storage resource.' }),
      ]),
    ),
  },
  { ref: 'GetBackendStorageResponse' },
)

export type GetBackendStorageResponse = Static<typeof GetBackendStorageResponseSchema>

export const GetTokenResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    ChallengeCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The one-time challenge code for authenticating into the Amplify Admin UI.',
        }),
      ]),
    ),
    SessionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A unique ID provided when creating a new challenge token.' }),
      ]),
    ),
    Ttl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The expiry time for the one-time generated token code.' }),
      ]),
    ),
  },
  { ref: 'GetTokenResponse' },
)

export type GetTokenResponse = Static<typeof GetTokenResponseSchema>

export const ImportBackendAuthResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'ImportBackendAuthResponse' },
)

export type ImportBackendAuthResponse = Static<typeof ImportBackendAuthResponseSchema>

export const ImportBackendStorageResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'ImportBackendStorageResponse' },
)

export type ImportBackendStorageResponse = Static<typeof ImportBackendStorageResponseSchema>

export const BackendJobRespObjSchema = Type.Object(
  {
    AppId: Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })]),
    BackendEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the backend environment.' }),
    ]),
    CreateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time when the job was created.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time when the job was last updated.' }),
      ]),
    ),
  },
  { ref: 'BackendJobRespObj', description: 'The response object for this operation.' },
)

export type BackendJobRespObj = Static<typeof BackendJobRespObjSchema>

export const ListOfBackendJobRespObjSchema = Type.Array(BackendJobRespObjSchema, {
  ref: 'ListOfBackendJobRespObj',
})

export type ListOfBackendJobRespObj = Static<typeof ListOfBackendJobRespObjSchema>

export const ListBackendJobsResponseSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Intersect([
        ListOfBackendJobRespObjSchema,
        Type.Any({ description: 'An array of jobs and their properties.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListBackendJobsResponse' },
)

export type ListBackendJobsResponse = Static<typeof ListBackendJobsResponseSchema>

export const S3BucketInfoSchema = Type.Object(
  {
    CreationDate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The creation date of the S3 bucket.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
  },
  { ref: 'S3BucketInfo', description: 'Describes the metadata of the S3 bucket.' },
)

export type S3BucketInfo = Static<typeof S3BucketInfoSchema>

export const ListOfS3BucketInfoSchema = Type.Array(S3BucketInfoSchema, {
  ref: 'ListOfS3BucketInfo',
})

export type ListOfS3BucketInfo = Static<typeof ListOfS3BucketInfoSchema>

export const ListS3BucketsResponseSchema = Type.Object(
  {
    Buckets: Type.Optional(
      Type.Intersect([
        ListOfS3BucketInfoSchema,
        Type.Any({ description: 'The list of S3 buckets.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  { ref: 'ListS3BucketsResponse' },
)

export type ListS3BucketsResponse = Static<typeof ListS3BucketsResponseSchema>

export const RemoveAllBackendsResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'RemoveAllBackendsResponse' },
)

export type RemoveAllBackendsResponse = Static<typeof RemoveAllBackendsResponseSchema>

export const RemoveBackendConfigResponseSchema = Type.Object(
  {
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
  },
  { ref: 'RemoveBackendConfigResponse' },
)

export type RemoveBackendConfigResponse = Static<typeof RemoveBackendConfigResponseSchema>

export const UpdateBackendAPIResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateBackendAPIResponse' },
)

export type UpdateBackendAPIResponse = Static<typeof UpdateBackendAPIResponseSchema>

export const UpdateBackendAuthResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateBackendAuthResponse' },
)

export type UpdateBackendAuthResponse = Static<typeof UpdateBackendAuthResponseSchema>

export const UpdateBackendAuthIdentityPoolConfigSchema = Type.Object(
  {
    UnauthenticatedLogin: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A boolean value that can be set to allow or disallow guest-level authorization into your Amplify app.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBackendAuthIdentityPoolConfig',
    description:
      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
  },
)

export type UpdateBackendAuthIdentityPoolConfig = Static<
  typeof UpdateBackendAuthIdentityPoolConfigSchema
>

export const UpdateBackendAuthForgotPasswordConfigSchema = Type.Object(
  {
    DeliveryMethod: Type.Optional(
      Type.Intersect([
        DeliveryMethodSchema,
        Type.Any({
          description:
            '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users that want to recover their password.',
        }),
      ]),
    ),
    EmailSettings: Type.Optional(
      Type.Intersect([
        EmailSettingsSchema,
        Type.Any({
          description:
            '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
        }),
      ]),
    ),
    SmsSettings: Type.Optional(
      Type.Intersect([
        SmsSettingsSchema,
        Type.Any({
          description:
            '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an Amplify app user forgets their password.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBackendAuthForgotPasswordConfig',
    description:
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  },
)

export type UpdateBackendAuthForgotPasswordConfig = Static<
  typeof UpdateBackendAuthForgotPasswordConfigSchema
>

export const UpdateBackendAuthMFAConfigSchema = Type.Object(
  {
    MFAMode: Type.Optional(
      Type.Intersect([
        MFAModeSchema,
        Type.Any({ description: 'The MFA mode for the backend of your Amplify project.' }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        SettingsSchema,
        Type.Any({
          description:
            'The settings of your MFA configuration for the backend of your Amplify project.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBackendAuthMFAConfig',
    description:
      'Updates the multi-factor authentication (MFA) configuration for the backend of your Amplify project.',
  },
)

export type UpdateBackendAuthMFAConfig = Static<typeof UpdateBackendAuthMFAConfigSchema>

export const UpdateBackendAuthOAuthConfigSchema = Type.Object(
  {
    DomainPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Cognito domain prefix used to create a hosted UI for authentication.',
        }),
      ]),
    ),
    OAuthGrantType: Type.Optional(
      Type.Intersect([
        OAuthGrantTypeSchema,
        Type.Any({
          description:
            'The OAuth grant type to allow app users to authenticate from your Amplify app.',
        }),
      ]),
    ),
    OAuthScopes: Type.Optional(
      Type.Intersect([
        ListOfOAuthScopesElementSchema,
        Type.Any({
          description:
            'The list of OAuth-related flows that can allow users to authenticate from your Amplify app.',
        }),
      ]),
    ),
    RedirectSignInURIs: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'Redirect URLs that OAuth uses when a user signs in to an Amplify app.',
        }),
      ]),
    ),
    RedirectSignOutURIs: Type.Optional(
      Type.Intersect([
        ListOfStringSchema,
        Type.Any({
          description: 'Redirect URLs that OAuth uses when a user signs out of an Amplify app.',
        }),
      ]),
    ),
    SocialProviderSettings: Type.Optional(
      Type.Intersect([
        SocialProviderSettingsSchema,
        Type.Any({
          description:
            'Describes third-party social federation configurations for allowing your users to sign in with OAuth.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBackendAuthOAuthConfig',
    description: 'The OAuth configurations for authenticating users into your Amplify app.',
  },
)

export type UpdateBackendAuthOAuthConfig = Static<typeof UpdateBackendAuthOAuthConfigSchema>

export const UpdateBackendAuthPasswordPolicyConfigSchema = Type.Object(
  {
    AdditionalConstraints: Type.Optional(
      Type.Intersect([
        ListOfAdditionalConstraintsElementSchema,
        Type.Any({
          description:
            'Describes additional constraints on password requirements to sign in to the auth resource, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    MinimumLength: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Describes the minimum length of the password required to sign in to the auth resource, configured as a part of your Amplify project.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBackendAuthPasswordPolicyConfig',
    description:
      'Describes the password policy for your Amazon Cognito user pool configured as a part of your Amplify project.',
  },
)

export type UpdateBackendAuthPasswordPolicyConfig = Static<
  typeof UpdateBackendAuthPasswordPolicyConfigSchema
>

export const UpdateBackendAuthVerificationMessageConfigSchema = Type.Object(
  {
    DeliveryMethod: Type.Intersect([
      DeliveryMethodSchema,
      Type.Any({ description: 'The type of verification message to send.' }),
    ]),
    EmailSettings: Type.Optional(
      Type.Intersect([
        EmailSettingsSchema,
        Type.Any({ description: 'The settings for the email message.' }),
      ]),
    ),
    SmsSettings: Type.Optional(
      Type.Intersect([
        SmsSettingsSchema,
        Type.Any({ description: 'The settings for the SMS message.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateBackendAuthVerificationMessageConfig',
    description:
      'Updates the configuration of the email or SMS message for the auth resource configured for your Amplify project.',
  },
)

export type UpdateBackendAuthVerificationMessageConfig = Static<
  typeof UpdateBackendAuthVerificationMessageConfigSchema
>

export const UpdateBackendAuthUserPoolConfigSchema = Type.Object(
  {
    ForgotPassword: Type.Optional(
      Type.Intersect([
        UpdateBackendAuthForgotPasswordConfigSchema,
        Type.Any({
          description:
            '<b>(DEPRECATED)</b> Describes the forgot password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    Mfa: Type.Optional(
      Type.Intersect([
        UpdateBackendAuthMFAConfigSchema,
        Type.Any({
          description:
            'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
        }),
      ]),
    ),
    OAuth: Type.Optional(
      Type.Intersect([
        UpdateBackendAuthOAuthConfigSchema,
        Type.Any({
          description:
            'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    PasswordPolicy: Type.Optional(
      Type.Intersect([
        UpdateBackendAuthPasswordPolicyConfigSchema,
        Type.Any({
          description:
            'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
    VerificationMessage: Type.Optional(
      Type.Intersect([
        UpdateBackendAuthVerificationMessageConfigSchema,
        Type.Any({
          description:
            'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateBackendAuthUserPoolConfig',
    description:
      'Describes the Amazon Cognito user pool configuration for the authorization resource to be configured for your Amplify project on an update.',
  },
)

export type UpdateBackendAuthUserPoolConfig = Static<typeof UpdateBackendAuthUserPoolConfigSchema>

export const LoginAuthConfigReqObjSchema = Type.Object(
  {
    AwsCognitoIdentityPoolId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
        }),
      ]),
    ),
    AwsCognitoRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The AWS Region for the Amplify Admin UI login.' }),
      ]),
    ),
    AwsUserPoolsId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
        }),
      ]),
    ),
    AwsUserPoolsWebClientId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The web client ID for the Amazon Cognito user pools.' }),
      ]),
    ),
  },
  { ref: 'LoginAuthConfigReqObj', description: 'The request object for this operation.' },
)

export type LoginAuthConfigReqObj = Static<typeof LoginAuthConfigReqObjSchema>

export const UpdateBackendConfigResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendManagerAppId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The app ID for the backend manager.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    LoginAuthConfig: Type.Optional(
      Type.Intersect([
        LoginAuthConfigReqObjSchema,
        Type.Any({
          description:
            'Describes the Amazon Cognito configurations for the Admin UI auth resource to log in with.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBackendConfigResponse' },
)

export type UpdateBackendConfigResponse = Static<typeof UpdateBackendConfigResponseSchema>

export const UpdateBackendJobResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time when the job was created.' }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'If the request fails, this error is returned.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Operation: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the operation.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
    UpdateTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time when the job was last updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateBackendJobResponse' },
)

export type UpdateBackendJobResponse = Static<typeof UpdateBackendJobResponseSchema>

export const UpdateBackendStorageResponseSchema = Type.Object(
  {
    AppId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })])),
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The current status of the request.' }),
      ]),
    ),
  },
  { ref: 'UpdateBackendStorageResponse' },
)

export type UpdateBackendStorageResponse = Static<typeof UpdateBackendStorageResponseSchema>

export const CloneBackendRequestSchema = Type.Object(
  {
    TargetEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the destination backend environment to be created.' }),
    ]),
  },
  { ref: 'CloneBackendRequest', description: 'The request body for CloneBackend.' },
)

export type CloneBackendRequest = Static<typeof CloneBackendRequestSchema>

export const CreateBackendAPIRequestSchema = Type.Object(
  {
    BackendEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the backend environment.' }),
    ]),
    ResourceConfig: Type.Intersect([
      BackendAPIResourceConfigSchema,
      Type.Any({ description: 'The resource configuration for this request.' }),
    ]),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'CreateBackendAPIRequest', description: 'The request body for CreateBackendAPI.' },
)

export type CreateBackendAPIRequest = Static<typeof CreateBackendAPIRequestSchema>

export const CreateBackendAuthRequestSchema = Type.Object(
  {
    BackendEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the backend environment.' }),
    ]),
    ResourceConfig: Type.Intersect([
      CreateBackendAuthResourceConfigSchema,
      Type.Any({ description: 'The resource configuration for this request object.' }),
    ]),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'CreateBackendAuthRequest', description: 'The request body for CreateBackendAuth.' },
)

export type CreateBackendAuthRequest = Static<typeof CreateBackendAuthRequestSchema>

export const CreateBackendConfigRequestSchema = Type.Object(
  {
    BackendManagerAppId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The app ID for the backend manager.' }),
      ]),
    ),
  },
  { ref: 'CreateBackendConfigRequest', description: 'The request body for CreateBackendConfig.' },
)

export type CreateBackendConfigRequest = Static<typeof CreateBackendConfigRequestSchema>

export const ResourceConfigSchema = Type.Object(
  {},
  {
    ref: 'ResourceConfig',
    description: 'Defines the resource configuration for the data model in your Amplify project.',
  },
)

export type ResourceConfig = Static<typeof ResourceConfigSchema>

export const CreateBackendRequestSchema = Type.Object(
  {
    AppId: Type.Intersect([StringSchema, Type.Any({ description: 'The app ID.' })]),
    AppName: Type.Intersect([StringSchema, Type.Any({ description: 'The name of the app.' })]),
    BackendEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the backend environment.' }),
    ]),
    ResourceConfig: Type.Optional(
      Type.Intersect([
        ResourceConfigSchema,
        Type.Any({ description: 'The resource configuration for creating a backend.' }),
      ]),
    ),
    ResourceName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the resource.' })]),
    ),
  },
  { ref: 'CreateBackendRequest', description: 'The request body for CreateBackend.' },
)

export type CreateBackendRequest = Static<typeof CreateBackendRequestSchema>

export const CreateBackendStorageResourceConfigSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
    Permissions: Type.Intersect([
      BackendStoragePermissionsSchema,
      Type.Any({ description: 'The authorization configuration for the storage S3 bucket.' }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name of the storage service.' }),
    ]),
  },
  {
    ref: 'CreateBackendStorageResourceConfig',
    description: 'The resource configuration for creating backend storage.',
  },
)

export type CreateBackendStorageResourceConfig = Static<
  typeof CreateBackendStorageResourceConfigSchema
>

export const CreateBackendStorageRequestSchema = Type.Object(
  {
    BackendEnvironmentName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the backend environment.' }),
    ]),
    ResourceConfig: Type.Intersect([
      CreateBackendStorageResourceConfigSchema,
      Type.Any({ description: 'The resource configuration for creating backend storage.' }),
    ]),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the storage resource.' }),
    ]),
  },
  { ref: 'CreateBackendStorageRequest', description: 'The request body for CreateBackendStorage.' },
)

export type CreateBackendStorageRequest = Static<typeof CreateBackendStorageRequestSchema>

export const CreateTokenRequestSchema = Type.Object({}, { ref: 'CreateTokenRequest' })

export type CreateTokenRequest = Static<typeof CreateTokenRequestSchema>

export const DeleteBackendAPIRequestSchema = Type.Object(
  {
    ResourceConfig: Type.Optional(
      Type.Intersect([
        BackendAPIResourceConfigSchema,
        Type.Any({
          description:
            'Defines the resource configuration for the data model in your Amplify project.',
        }),
      ]),
    ),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'DeleteBackendAPIRequest', description: 'The request body for DeleteBackendAPI.' },
)

export type DeleteBackendAPIRequest = Static<typeof DeleteBackendAPIRequestSchema>

export const DeleteBackendAuthRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'DeleteBackendAuthRequest', description: 'The request body for DeleteBackendAuth.' },
)

export type DeleteBackendAuthRequest = Static<typeof DeleteBackendAuthRequestSchema>

export const DeleteBackendRequestSchema = Type.Object({}, { ref: 'DeleteBackendRequest' })

export type DeleteBackendRequest = Static<typeof DeleteBackendRequestSchema>

export const DeleteBackendStorageRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the storage resource.' }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name of the storage service.' }),
    ]),
  },
  { ref: 'DeleteBackendStorageRequest', description: 'The request body for DeleteBackendStorage.' },
)

export type DeleteBackendStorageRequest = Static<typeof DeleteBackendStorageRequestSchema>

export const DeleteTokenRequestSchema = Type.Object({}, { ref: 'DeleteTokenRequest' })

export type DeleteTokenRequest = Static<typeof DeleteTokenRequestSchema>

export const GenerateBackendAPIModelsRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  {
    ref: 'GenerateBackendAPIModelsRequest',
    description: 'The request body for GenerateBackendAPIModels.',
  },
)

export type GenerateBackendAPIModelsRequest = Static<typeof GenerateBackendAPIModelsRequestSchema>

export const GetBackendAPIModelsRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'GetBackendAPIModelsRequest', description: 'The request body for GetBackendAPIModels.' },
)

export type GetBackendAPIModelsRequest = Static<typeof GetBackendAPIModelsRequestSchema>

export const GetBackendAPIRequestSchema = Type.Object(
  {
    ResourceConfig: Type.Optional(
      Type.Intersect([
        BackendAPIResourceConfigSchema,
        Type.Any({
          description:
            'Defines the resource configuration for the data model in your Amplify project.',
        }),
      ]),
    ),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'GetBackendAPIRequest', description: 'The request body for GetBackendAPI.' },
)

export type GetBackendAPIRequest = Static<typeof GetBackendAPIRequestSchema>

export const GetBackendAuthRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'GetBackendAuthRequest', description: 'The request body for GetBackendAuth.' },
)

export type GetBackendAuthRequest = Static<typeof GetBackendAuthRequestSchema>

export const GetBackendJobRequestSchema = Type.Object({}, { ref: 'GetBackendJobRequest' })

export type GetBackendJobRequest = Static<typeof GetBackendJobRequestSchema>

export const GetBackendRequestSchema = Type.Object(
  {
    BackendEnvironmentName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the backend environment.' }),
      ]),
    ),
  },
  { ref: 'GetBackendRequest', description: 'The request body for GetBackend.' },
)

export type GetBackendRequest = Static<typeof GetBackendRequestSchema>

export const GetBackendStorageRequestSchema = Type.Object(
  {
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the storage resource.' }),
    ]),
  },
  { ref: 'GetBackendStorageRequest', description: 'The request body for GetBackendStorage.' },
)

export type GetBackendStorageRequest = Static<typeof GetBackendStorageRequestSchema>

export const GetTokenRequestSchema = Type.Object({}, { ref: 'GetTokenRequest' })

export type GetTokenRequest = Static<typeof GetTokenRequestSchema>

export const ImportBackendAuthRequestSchema = Type.Object(
  {
    IdentityPoolId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the Amazon Cognito identity pool.' }),
      ]),
    ),
    NativeClientId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the Amazon Cognito native client.' }),
    ]),
    UserPoolId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the Amazon Cognito user pool.' }),
    ]),
    WebClientId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the Amazon Cognito web client.' }),
    ]),
  },
  { ref: 'ImportBackendAuthRequest', description: 'The request body for ImportBackendAuth.' },
)

export type ImportBackendAuthRequest = Static<typeof ImportBackendAuthRequestSchema>

export const ImportBackendStorageRequestSchema = Type.Object(
  {
    BucketName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the S3 bucket.' })]),
    ),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name of the storage service.' }),
    ]),
  },
  { ref: 'ImportBackendStorageRequest', description: 'The request body for ImportBackendStorage.' },
)

export type ImportBackendStorageRequest = Static<typeof ImportBackendStorageRequestSchema>

export const IntegerMin1Max25Schema = Type.Integer({
  ref: '__integerMin1Max25',
  minimum: 1,
  maximum: 25,
})

export type IntegerMin1Max25 = Static<typeof IntegerMin1Max25Schema>

export const ListBackendJobsRequestSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID for the job.' })]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        IntegerMin1Max25Schema,
        Type.Any({ description: 'The maximum number of results that you want in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The token for the next set of results.' }),
      ]),
    ),
    Operation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Filters the list of response objects to include only those with the specified operation name.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Filters the list of response objects to include only those with the specified status.',
        }),
      ]),
    ),
  },
  { ref: 'ListBackendJobsRequest', description: 'The request body for ListBackendJobs.' },
)

export type ListBackendJobsRequest = Static<typeof ListBackendJobsRequestSchema>

export const ListS3BucketsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  { ref: 'ListS3BucketsRequest', description: 'The request body for S3Buckets.' },
)

export type ListS3BucketsRequest = Static<typeof ListS3BucketsRequestSchema>

export const RemoveAllBackendsRequestSchema = Type.Object(
  {
    CleanAmplifyApp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Cleans up the Amplify Console app if this value is set to true.',
        }),
      ]),
    ),
  },
  { ref: 'RemoveAllBackendsRequest', description: 'The request body for RemoveAllBackends.' },
)

export type RemoveAllBackendsRequest = Static<typeof RemoveAllBackendsRequestSchema>

export const RemoveBackendConfigRequestSchema = Type.Object(
  {},
  { ref: 'RemoveBackendConfigRequest' },
)

export type RemoveBackendConfigRequest = Static<typeof RemoveBackendConfigRequestSchema>

export const UpdateBackendAPIRequestSchema = Type.Object(
  {
    ResourceConfig: Type.Optional(
      Type.Intersect([
        BackendAPIResourceConfigSchema,
        Type.Any({
          description:
            'Defines the resource configuration for the data model in your Amplify project.',
        }),
      ]),
    ),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'UpdateBackendAPIRequest', description: 'The request body for UpdateBackendAPI.' },
)

export type UpdateBackendAPIRequest = Static<typeof UpdateBackendAPIRequestSchema>

export const UpdateBackendAuthResourceConfigSchema = Type.Object(
  {
    AuthResources: Type.Intersect([
      AuthResourcesSchema,
      Type.Any({
        description:
          'Defines the service name to use when configuring an authentication resource in your Amplify project.',
      }),
    ]),
    IdentityPoolConfigs: Type.Optional(
      Type.Intersect([
        UpdateBackendAuthIdentityPoolConfigSchema,
        Type.Any({
          description:
            'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
        }),
      ]),
    ),
    Service: Type.Intersect([
      ServiceSchema,
      Type.Any({
        description:
          'Defines the service name to use when configuring an authentication resource in your Amplify project.',
      }),
    ]),
    UserPoolConfigs: Type.Intersect([
      UpdateBackendAuthUserPoolConfigSchema,
      Type.Any({
        description:
          'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
      }),
    ]),
  },
  {
    ref: 'UpdateBackendAuthResourceConfig',
    description:
      'Defines the resource configuration when updating an authentication resource in your Amplify project.',
  },
)

export type UpdateBackendAuthResourceConfig = Static<typeof UpdateBackendAuthResourceConfigSchema>

export const UpdateBackendAuthRequestSchema = Type.Object(
  {
    ResourceConfig: Type.Intersect([
      UpdateBackendAuthResourceConfigSchema,
      Type.Any({ description: 'The resource configuration for this request object.' }),
    ]),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of this resource.' }),
    ]),
  },
  { ref: 'UpdateBackendAuthRequest', description: 'The request body for UpdateBackendAuth.' },
)

export type UpdateBackendAuthRequest = Static<typeof UpdateBackendAuthRequestSchema>

export const UpdateBackendConfigRequestSchema = Type.Object(
  {
    LoginAuthConfig: Type.Optional(
      Type.Intersect([
        LoginAuthConfigReqObjSchema,
        Type.Any({
          description: 'Describes the Amazon Cognito configuration for Admin UI access.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBackendConfigRequest', description: 'The request body for UpdateBackendConfig.' },
)

export type UpdateBackendConfigRequest = Static<typeof UpdateBackendConfigRequestSchema>

export const UpdateBackendJobRequestSchema = Type.Object(
  {
    Operation: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Filters the list of response objects to include only those with the specified operation name.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Filters the list of response objects to include only those with the specified status.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateBackendJobRequest', description: 'The request body for GetBackendJob.' },
)

export type UpdateBackendJobRequest = Static<typeof UpdateBackendJobRequestSchema>

export const UpdateBackendStorageResourceConfigSchema = Type.Object(
  {
    Permissions: Type.Intersect([
      BackendStoragePermissionsSchema,
      Type.Any({ description: 'The authorization configuration for the storage S3 bucket.' }),
    ]),
    ServiceName: Type.Intersect([
      ServiceNameSchema,
      Type.Any({ description: 'The name of the storage service.' }),
    ]),
  },
  {
    ref: 'UpdateBackendStorageResourceConfig',
    description: 'The resource configuration for updating backend storage.',
  },
)

export type UpdateBackendStorageResourceConfig = Static<
  typeof UpdateBackendStorageResourceConfigSchema
>

export const UpdateBackendStorageRequestSchema = Type.Object(
  {
    ResourceConfig: Type.Intersect([
      UpdateBackendStorageResourceConfigSchema,
      Type.Any({ description: 'The resource configuration for updating backend storage.' }),
    ]),
    ResourceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the storage resource.' }),
    ]),
  },
  { ref: 'UpdateBackendStorageRequest', description: 'The request body for UpdateBackendStorage.' },
)

export type UpdateBackendStorageRequest = Static<typeof UpdateBackendStorageRequestSchema>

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
