import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const CloneBackendResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CloneBackendResponse' })

export type CloneBackendResponse = z.infer<typeof CloneBackendResponseSchema>

export const NotFoundExceptionSchema = z.any().meta({ ref: 'NotFoundException' })

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const GatewayTimeoutExceptionSchema = z.any().meta({ ref: 'GatewayTimeoutException' })

export type GatewayTimeoutException = z.infer<typeof GatewayTimeoutExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = z.any().meta({ ref: 'BadRequestException' })

export type BadRequestException = z.infer<typeof BadRequestExceptionSchema>

export const CreateBackendResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateBackendResponse' })

export type CreateBackendResponse = z.infer<typeof CreateBackendResponseSchema>

export const CreateBackendAPIResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateBackendAPIResponse' })

export type CreateBackendAPIResponse = z.infer<typeof CreateBackendAPIResponseSchema>

export const ModeSchema = z
  .enum(['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT'])
  .meta({ ref: 'Mode' })

export type Mode = z.infer<typeof ModeSchema>

export const DoubleSchema = z.number().meta({ ref: '__double' })

export type Double = z.infer<typeof DoubleSchema>

export const BackendAPIAppSyncAuthSettingsSchema = z
  .object({
    CognitoUserPoolId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Cognito user pool ID, if Amazon Cognito was used as an authentication setting to access your data models.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The API key description for API_KEY, if it was used as an authentication mechanism to access your data models.',
          }),
      )
      .exactOptional(),
    ExpirationTime: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The API key expiration time for API_KEY, if it was used as an authentication mechanism to access your data models.',
          }),
      )
      .exactOptional(),
    OpenIDAuthTTL: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The expiry time for the OpenID authentication mechanism.' }),
      )
      .exactOptional(),
    OpenIDClientId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The clientID for openID, if openID was used as an authentication setting to access your data models.',
          }),
      )
      .exactOptional(),
    OpenIDIatTTL: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The expiry time for the OpenID authentication mechanism.' }),
      )
      .exactOptional(),
    OpenIDIssueURL: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The openID issuer URL, if openID was used as an authentication setting to access your data models.',
          }),
      )
      .exactOptional(),
    OpenIDProviderName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The OpenID provider name, if OpenID was used as an authentication mechanism to access your data models.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The authentication settings for accessing provisioned data models in your Amplify project.',
  })
  .meta({ ref: 'BackendAPIAppSyncAuthSettings' })

export type BackendAPIAppSyncAuthSettings = z.infer<typeof BackendAPIAppSyncAuthSettingsSchema>

export const BackendAPIAuthTypeSchema = z
  .object({
    Mode: z
      .intersection(ModeSchema, z.any().meta({ description: 'Describes the authentication mode.' }))
      .exactOptional(),
    Settings: z
      .intersection(
        BackendAPIAppSyncAuthSettingsSchema,
        z.any().meta({ description: 'Describes settings for the authentication mode.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the auth types for your configured data models.' })
  .meta({ ref: 'BackendAPIAuthType' })

export type BackendAPIAuthType = z.infer<typeof BackendAPIAuthTypeSchema>

export const ListOfBackendAPIAuthTypeSchema = z
  .array(BackendAPIAuthTypeSchema)
  .meta({ ref: 'ListOfBackendAPIAuthType' })

export type ListOfBackendAPIAuthType = z.infer<typeof ListOfBackendAPIAuthTypeSchema>

export const ResolutionStrategySchema = z
  .enum(['OPTIMISTIC_CONCURRENCY', 'LAMBDA', 'AUTOMERGE', 'NONE'])
  .meta({ ref: 'ResolutionStrategy' })

export type ResolutionStrategy = z.infer<typeof ResolutionStrategySchema>

export const BackendAPIConflictResolutionSchema = z
  .object({
    ResolutionStrategy: z
      .intersection(
        ResolutionStrategySchema,
        z.any().meta({ description: 'The strategy for conflict resolution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the conflict resolution configuration for your data model configured in your Amplify project.',
  })
  .meta({ ref: 'BackendAPIConflictResolution' })

export type BackendAPIConflictResolution = z.infer<typeof BackendAPIConflictResolutionSchema>

export const CreateBackendAuthResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateBackendAuthResponse' })

export type CreateBackendAuthResponse = z.infer<typeof CreateBackendAuthResponseSchema>

export const AuthResourcesSchema = z
  .enum(['USER_POOL_ONLY', 'IDENTITY_POOL_AND_USER_POOL'])
  .meta({ ref: 'AuthResources' })

export type AuthResources = z.infer<typeof AuthResourcesSchema>

export const BooleanSchema = z.boolean().meta({ ref: '__boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const CreateBackendAuthIdentityPoolConfigSchema = z
  .object({
    IdentityPoolName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Name of the Amazon Cognito identity pool used for authorization.' }),
    ),
    UnauthenticatedLogin: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Set to true or false based on whether you want to enable guest authorization to your Amplify app.',
        }),
    ),
  })
  .meta({
    description:
      'Describes authorization configurations for the auth resources, configured as a part of your Amplify project.',
  })
  .meta({ ref: 'CreateBackendAuthIdentityPoolConfig' })

export type CreateBackendAuthIdentityPoolConfig = z.infer<
  typeof CreateBackendAuthIdentityPoolConfigSchema
>

export const ServiceSchema = z.literal('COGNITO').meta({ ref: 'Service' })

export type Service = z.infer<typeof ServiceSchema>

export const DeliveryMethodSchema = z
  .enum(['EMAIL', 'SMS'])
  .meta({ description: 'The type of verification message to send.' })
  .meta({ ref: 'DeliveryMethod' })

export type DeliveryMethod = z.infer<typeof DeliveryMethodSchema>

export const EmailSettingsSchema = z
  .object({
    EmailMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The contents of the email message.' }),
      )
      .exactOptional(),
    EmailSubject: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The contents of the subject line of the email message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The configuration for the email sent when an app user forgets their password.',
  })
  .meta({ ref: 'EmailSettings' })

export type EmailSettings = z.infer<typeof EmailSettingsSchema>

export const SmsSettingsSchema = z
  .object({
    SmsMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The contents of the SMS message.' }))
      .exactOptional(),
  })
  .meta({ description: 'SMS settings for authentication.' })
  .meta({ ref: 'SmsSettings' })

export type SmsSettings = z.infer<typeof SmsSettingsSchema>

export const CreateBackendAuthForgotPasswordConfigSchema = z
  .object({
    DeliveryMethod: z.intersection(
      DeliveryMethodSchema,
      z
        .any()
        .meta({
          description:
            '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users who want to recover their password.',
        }),
    ),
    EmailSettings: z
      .intersection(
        EmailSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
          }),
      )
      .exactOptional(),
    SmsSettings: z
      .intersection(
        SmsSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an app user forgets their password.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  })
  .meta({ ref: 'CreateBackendAuthForgotPasswordConfig' })

export type CreateBackendAuthForgotPasswordConfig = z.infer<
  typeof CreateBackendAuthForgotPasswordConfigSchema
>

export const MFAModeSchema = z.enum(['ON', 'OFF', 'OPTIONAL']).meta({ ref: 'MFAMode' })

export type MFAMode = z.infer<typeof MFAModeSchema>

export const MfaTypesElementSchema = z.enum(['SMS', 'TOTP']).meta({ ref: 'MfaTypesElement' })

export type MfaTypesElement = z.infer<typeof MfaTypesElementSchema>

export const ListOfMfaTypesElementSchema = z
  .array(MfaTypesElementSchema)
  .meta({ ref: 'ListOfMfaTypesElement' })

export type ListOfMfaTypesElement = z.infer<typeof ListOfMfaTypesElementSchema>

export const SettingsSchema = z
  .object({
    MfaTypes: z
      .intersection(
        ListOfMfaTypesElementSchema,
        z.any().meta({ description: 'The supported MFA types.' }),
      )
      .exactOptional(),
    SmsMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'The body of the SMS message.' }))
      .exactOptional(),
  })
  .meta({
    description: 'The settings of your MFA configuration for the backend of your Amplify project.',
  })
  .meta({ ref: 'Settings' })

export type Settings = z.infer<typeof SettingsSchema>

export const CreateBackendAuthMFAConfigSchema = z
  .object({
    MFAMode: z.intersection(
      MFAModeSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether MFA should be [ON, OFF, or OPTIONAL] for authentication in your Amplify project.',
        }),
    ),
    Settings: z
      .intersection(
        SettingsSchema,
        z
          .any()
          .meta({
            description:
              'Describes the configuration settings and methods for your Amplify app users to use MFA.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
  })
  .meta({ ref: 'CreateBackendAuthMFAConfig' })

export type CreateBackendAuthMFAConfig = z.infer<typeof CreateBackendAuthMFAConfigSchema>

export const OAuthGrantTypeSchema = z.enum(['CODE', 'IMPLICIT']).meta({ ref: 'OAuthGrantType' })

export type OAuthGrantType = z.infer<typeof OAuthGrantTypeSchema>

export const OAuthScopesElementSchema = z
  .enum(['PHONE', 'EMAIL', 'OPENID', 'PROFILE', 'AWS_COGNITO_SIGNIN_USER_ADMIN'])
  .meta({ ref: 'OAuthScopesElement' })

export type OAuthScopesElement = z.infer<typeof OAuthScopesElementSchema>

export const ListOfOAuthScopesElementSchema = z
  .array(OAuthScopesElementSchema)
  .meta({ ref: 'ListOfOAuthScopesElement' })

export type ListOfOAuthScopesElement = z.infer<typeof ListOfOAuthScopesElementSchema>

export const ListOfStringSchema = z.array(StringSchema).meta({ ref: 'ListOf__string' })

export type ListOfString = z.infer<typeof ListOfStringSchema>

export const BackendAuthSocialProviderConfigSchema = z
  .object({
    ClientId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Describes the client_id, which can be obtained from the third-party social federation provider.',
          }),
      )
      .exactOptional(),
    ClientSecret: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Describes the client_secret, which can be obtained from third-party social federation providers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes third-party social federation configurations for allowing your app users to sign in using OAuth.',
  })
  .meta({ ref: 'BackendAuthSocialProviderConfig' })

export type BackendAuthSocialProviderConfig = z.infer<typeof BackendAuthSocialProviderConfigSchema>

export const BackendAuthAppleProviderConfigSchema = z
  .object({
    ClientId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'Describes the client_id (also called Services ID) that comes from Apple.',
          }),
      )
      .exactOptional(),
    KeyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Describes the key_id that comes from Apple.' }),
      )
      .exactOptional(),
    PrivateKey: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Describes the private_key that comes from Apple.' }),
      )
      .exactOptional(),
    TeamId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Describes the team_id that comes from Apple.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes Apple social federation configurations for allowing your app users to sign in using OAuth.',
  })
  .meta({ ref: 'BackendAuthAppleProviderConfig' })

export type BackendAuthAppleProviderConfig = z.infer<typeof BackendAuthAppleProviderConfigSchema>

export const SocialProviderSettingsSchema = z
  .object({
    Facebook: BackendAuthSocialProviderConfigSchema.exactOptional(),
    Google: BackendAuthSocialProviderConfigSchema.exactOptional(),
    LoginWithAmazon: BackendAuthSocialProviderConfigSchema.exactOptional(),
    SignInWithApple: BackendAuthAppleProviderConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'The settings for using the social identity providers for access to your Amplify app.',
  })
  .meta({ ref: 'SocialProviderSettings' })

export type SocialProviderSettings = z.infer<typeof SocialProviderSettingsSchema>

export const CreateBackendAuthOAuthConfigSchema = z
  .object({
    DomainPrefix: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The domain prefix for your Amplify app.' }),
      )
      .exactOptional(),
    OAuthGrantType: z.intersection(
      OAuthGrantTypeSchema,
      z
        .any()
        .meta({
          description:
            'The OAuth grant type that you use to allow app users to authenticate from your Amplify app.',
        }),
    ),
    OAuthScopes: z.intersection(
      ListOfOAuthScopesElementSchema,
      z
        .any()
        .meta({
          description:
            'List of OAuth-related flows used to allow your app users to authenticate from your Amplify app.',
        }),
    ),
    RedirectSignInURIs: z.intersection(
      ListOfStringSchema,
      z.any().meta({ description: 'The redirected URI for signing in to your Amplify app.' }),
    ),
    RedirectSignOutURIs: z.intersection(
      ListOfStringSchema,
      z
        .any()
        .meta({
          description: 'Redirect URLs that OAuth uses when a user signs out of an Amplify app.',
        }),
    ),
    SocialProviderSettings: z
      .intersection(
        SocialProviderSettingsSchema,
        z
          .any()
          .meta({
            description: 'The settings for using social providers to access your Amplify app.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates the OAuth configuration for your Amplify project.' })
  .meta({ ref: 'CreateBackendAuthOAuthConfig' })

export type CreateBackendAuthOAuthConfig = z.infer<typeof CreateBackendAuthOAuthConfigSchema>

export const AdditionalConstraintsElementSchema = z
  .enum(['REQUIRE_DIGIT', 'REQUIRE_LOWERCASE', 'REQUIRE_SYMBOL', 'REQUIRE_UPPERCASE'])
  .meta({ ref: 'AdditionalConstraintsElement' })

export type AdditionalConstraintsElement = z.infer<typeof AdditionalConstraintsElementSchema>

export const ListOfAdditionalConstraintsElementSchema = z
  .array(AdditionalConstraintsElementSchema)
  .meta({ ref: 'ListOfAdditionalConstraintsElement' })

export type ListOfAdditionalConstraintsElement = z.infer<
  typeof ListOfAdditionalConstraintsElementSchema
>

export const CreateBackendAuthPasswordPolicyConfigSchema = z
  .object({
    AdditionalConstraints: z
      .intersection(
        ListOfAdditionalConstraintsElementSchema,
        z
          .any()
          .meta({
            description:
              'Additional constraints for the password used to access the backend of your Amplify project.',
          }),
      )
      .exactOptional(),
    MinimumLength: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description:
            'The minimum length of the password used to access the backend of your Amplify project.',
        }),
    ),
  })
  .meta({
    description: 'The password policy configuration for the backend to your Amplify project.',
  })
  .meta({ ref: 'CreateBackendAuthPasswordPolicyConfig' })

export type CreateBackendAuthPasswordPolicyConfig = z.infer<
  typeof CreateBackendAuthPasswordPolicyConfigSchema
>

export const RequiredSignUpAttributesElementSchema = z
  .enum([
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
  ])
  .meta({ ref: 'RequiredSignUpAttributesElement' })

export type RequiredSignUpAttributesElement = z.infer<typeof RequiredSignUpAttributesElementSchema>

export const ListOfRequiredSignUpAttributesElementSchema = z
  .array(RequiredSignUpAttributesElementSchema)
  .meta({ ref: 'ListOfRequiredSignUpAttributesElement' })

export type ListOfRequiredSignUpAttributesElement = z.infer<
  typeof ListOfRequiredSignUpAttributesElementSchema
>

export const SignInMethodSchema = z
  .enum(['EMAIL', 'EMAIL_AND_PHONE_NUMBER', 'PHONE_NUMBER', 'USERNAME'])
  .meta({ ref: 'SignInMethod' })

export type SignInMethod = z.infer<typeof SignInMethodSchema>

export const CreateBackendAuthVerificationMessageConfigSchema = z
  .object({
    DeliveryMethod: z.intersection(
      DeliveryMethodSchema,
      z.any().meta({ description: 'The type of verification message to send.' }),
    ),
    EmailSettings: z
      .intersection(
        EmailSettingsSchema,
        z.any().meta({ description: 'The settings for the email message.' }),
      )
      .exactOptional(),
    SmsSettings: z
      .intersection(
        SmsSettingsSchema,
        z.any().meta({ description: 'The settings for the SMS message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Creates an email or SMS verification message for the auth resource configured for your Amplify project.',
  })
  .meta({ ref: 'CreateBackendAuthVerificationMessageConfig' })

export type CreateBackendAuthVerificationMessageConfig = z.infer<
  typeof CreateBackendAuthVerificationMessageConfigSchema
>

export const CreateBackendAuthUserPoolConfigSchema = z
  .object({
    ForgotPassword: z
      .intersection(
        CreateBackendAuthForgotPasswordConfigSchema,
        z
          .any()
          .meta({
            description:
              '<b>(DEPRECATED)</b> Describes the forgotten password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    Mfa: z
      .intersection(
        CreateBackendAuthMFAConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    OAuth: z
      .intersection(
        CreateBackendAuthOAuthConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    PasswordPolicy: z
      .intersection(
        CreateBackendAuthPasswordPolicyConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    RequiredSignUpAttributes: z.intersection(
      ListOfRequiredSignUpAttributesElementSchema,
      z
        .any()
        .meta({ description: 'The required attributes to sign up new users in the user pool.' }),
    ),
    SignInMethod: z.intersection(
      SignInMethodSchema,
      z
        .any()
        .meta({
          description:
            'Describes the sign-in methods that your Amplify app users use to log in using the Amazon Cognito user pool, configured as a part of your Amplify project.',
        }),
    ),
    UserPoolName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Cognito user pool name.' }),
    ),
    VerificationMessage: z
      .intersection(
        CreateBackendAuthVerificationMessageConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon Cognito user pool configuration for the auth resource to be configured for your Amplify project.',
  })
  .meta({ ref: 'CreateBackendAuthUserPoolConfig' })

export type CreateBackendAuthUserPoolConfig = z.infer<typeof CreateBackendAuthUserPoolConfigSchema>

export const CreateBackendConfigResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateBackendConfigResponse' })

export type CreateBackendConfigResponse = z.infer<typeof CreateBackendConfigResponseSchema>

export const CreateBackendStorageResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateBackendStorageResponse' })

export type CreateBackendStorageResponse = z.infer<typeof CreateBackendStorageResponseSchema>

export const AuthenticatedElementSchema = z
  .enum(['READ', 'CREATE_AND_UPDATE', 'DELETE'])
  .meta({ ref: 'AuthenticatedElement' })

export type AuthenticatedElement = z.infer<typeof AuthenticatedElementSchema>

export const ListOfAuthenticatedElementSchema = z
  .array(AuthenticatedElementSchema)
  .meta({ ref: 'ListOfAuthenticatedElement' })

export type ListOfAuthenticatedElement = z.infer<typeof ListOfAuthenticatedElementSchema>

export const UnAuthenticatedElementSchema = z
  .enum(['READ', 'CREATE_AND_UPDATE', 'DELETE'])
  .meta({ ref: 'UnAuthenticatedElement' })

export type UnAuthenticatedElement = z.infer<typeof UnAuthenticatedElementSchema>

export const ListOfUnAuthenticatedElementSchema = z
  .array(UnAuthenticatedElementSchema)
  .meta({ ref: 'ListOfUnAuthenticatedElement' })

export type ListOfUnAuthenticatedElement = z.infer<typeof ListOfUnAuthenticatedElementSchema>

export const BackendStoragePermissionsSchema = z
  .object({
    Authenticated: z.intersection(
      ListOfAuthenticatedElementSchema,
      z
        .any()
        .meta({
          description:
            'Lists all authenticated user read, write, and delete permissions for your S3 bucket.',
        }),
    ),
    UnAuthenticated: z
      .intersection(
        ListOfUnAuthenticatedElementSchema,
        z
          .any()
          .meta({
            description:
              'Lists all unauthenticated user read, write, and delete permissions for your S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the read, write, and delete permissions users have against your storage S3 bucket.',
  })
  .meta({ ref: 'BackendStoragePermissions' })

export type BackendStoragePermissions = z.infer<typeof BackendStoragePermissionsSchema>

export const ServiceNameSchema = z.literal('S3').meta({ ref: 'ServiceName' })

export type ServiceName = z.infer<typeof ServiceNameSchema>

export const CreateTokenResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    ChallengeCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'One-time challenge code for authenticating into the Amplify Admin UI.',
          }),
      )
      .exactOptional(),
    SessionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique ID provided when creating a new challenge token.' }),
      )
      .exactOptional(),
    Ttl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The expiry time for the one-time generated token code.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTokenResponse' })

export type CreateTokenResponse = z.infer<typeof CreateTokenResponseSchema>

export const DeleteBackendResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteBackendResponse' })

export type DeleteBackendResponse = z.infer<typeof DeleteBackendResponseSchema>

export const DeleteBackendAPIResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteBackendAPIResponse' })

export type DeleteBackendAPIResponse = z.infer<typeof DeleteBackendAPIResponseSchema>

export const DeleteBackendAuthResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteBackendAuthResponse' })

export type DeleteBackendAuthResponse = z.infer<typeof DeleteBackendAuthResponseSchema>

export const DeleteBackendStorageResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteBackendStorageResponse' })

export type DeleteBackendStorageResponse = z.infer<typeof DeleteBackendStorageResponseSchema>

export const DeleteTokenResponseSchema = z
  .object({
    IsSuccess: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Indicates whether the request succeeded or failed.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteTokenResponse' })

export type DeleteTokenResponse = z.infer<typeof DeleteTokenResponseSchema>

export const GenerateBackendAPIModelsResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GenerateBackendAPIModelsResponse' })

export type GenerateBackendAPIModelsResponse = z.infer<
  typeof GenerateBackendAPIModelsResponseSchema
>

export const GetBackendResponseSchema = z
  .object({
    AmplifyFeatureFlags: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A stringified version of the cli.json file for your Amplify project.',
          }),
      )
      .exactOptional(),
    AmplifyMetaConfig: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'A stringified version of the current configs for your Amplify project.',
          }),
      )
      .exactOptional(),
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    AppName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the app.' }))
      .exactOptional(),
    BackendEnvironmentList: z
      .intersection(
        ListOfStringSchema,
        z.any().meta({ description: 'A list of backend environments in an array.' }),
      )
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request failed, this is the returned error.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBackendResponse' })

export type GetBackendResponse = z.infer<typeof GetBackendResponseSchema>

export const BackendAPIResourceConfigSchema = z
  .object({
    AdditionalAuthTypes: z
      .intersection(
        ListOfBackendAPIAuthTypeSchema,
        z
          .any()
          .meta({
            description:
              'Additional authentication methods used to interact with your data models.',
          }),
      )
      .exactOptional(),
    ApiName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    ConflictResolution: z
      .intersection(
        BackendAPIConflictResolutionSchema,
        z
          .any()
          .meta({
            description:
              'The conflict resolution strategy for your data stored in the data models.',
          }),
      )
      .exactOptional(),
    DefaultAuthType: z
      .intersection(
        BackendAPIAuthTypeSchema,
        z
          .any()
          .meta({
            description:
              'The default authentication type for interacting with the configured data models in your Amplify project.',
          }),
      )
      .exactOptional(),
    Service: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The service used to provision and interact with the data model.' }),
      )
      .exactOptional(),
    TransformSchema: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The definition of the data model in the annotated transform of the GraphQL schema.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The resource config for the data model, configured as a part of the Amplify project.',
  })
  .meta({ ref: 'BackendAPIResourceConfig' })

export type BackendAPIResourceConfig = z.infer<typeof BackendAPIResourceConfigSchema>

export const GetBackendAPIResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    ResourceConfig: z
      .intersection(
        BackendAPIResourceConfigSchema,
        z.any().meta({ description: 'The resource configuration for this response object.' }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of this resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetBackendAPIResponse' })

export type GetBackendAPIResponse = z.infer<typeof GetBackendAPIResponseSchema>

export const StatusSchema = z.enum(['LATEST', 'STALE']).meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const GetBackendAPIModelsResponseSchema = z
  .object({
    Models: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Stringified JSON of the datastore model.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
    ModelIntrospectionSchema: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Stringified JSON of the model introspection schema for an existing backend API resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBackendAPIModelsResponse' })

export type GetBackendAPIModelsResponse = z.infer<typeof GetBackendAPIModelsResponseSchema>

export const CreateBackendAuthResourceConfigSchema = z
  .object({
    AuthResources: z.intersection(
      AuthResourcesSchema,
      z
        .any()
        .meta({
          description:
            'Defines whether you want to configure only authentication or both authentication and authorization settings.',
        }),
    ),
    IdentityPoolConfigs: z
      .intersection(
        CreateBackendAuthIdentityPoolConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
          }),
      )
      .exactOptional(),
    Service: z.intersection(
      ServiceSchema,
      z
        .any()
        .meta({
          description:
            'Defines the service name to use when configuring an authentication resource in your Amplify project.',
        }),
    ),
    UserPoolConfigs: z.intersection(
      CreateBackendAuthUserPoolConfigSchema,
      z
        .any()
        .meta({
          description:
            'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
        }),
    ),
  })
  .meta({
    description:
      'Defines the resource configuration when creating an auth resource in your Amplify project.',
  })
  .meta({ ref: 'CreateBackendAuthResourceConfig' })

export type CreateBackendAuthResourceConfig = z.infer<typeof CreateBackendAuthResourceConfigSchema>

export const GetBackendAuthResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    ResourceConfig: z
      .intersection(
        CreateBackendAuthResourceConfigSchema,
        z
          .any()
          .meta({
            description:
              'The resource configuration for authorization requests to the backend of your Amplify project.',
          }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of this resource.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetBackendAuthResponse' })

export type GetBackendAuthResponse = z.infer<typeof GetBackendAuthResponseSchema>

export const GetBackendJobResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time when the job was created.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
    UpdateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time when the job was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBackendJobResponse' })

export type GetBackendJobResponse = z.infer<typeof GetBackendJobResponseSchema>

export const GetBackendStorageResourceConfigSchema = z
  .object({
    BucketName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    Imported: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Returns True if the storage resource has been imported.' }),
    ),
    Permissions: z
      .intersection(
        BackendStoragePermissionsSchema,
        z.any().meta({ description: 'The authorization configuration for the storage S3 bucket.' }),
      )
      .exactOptional(),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name of the storage service.' }),
    ),
  })
  .meta({ description: 'The details for a backend storage resource.' })
  .meta({ ref: 'GetBackendStorageResourceConfig' })

export type GetBackendStorageResourceConfig = z.infer<typeof GetBackendStorageResourceConfigSchema>

export const GetBackendStorageResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    ResourceConfig: z
      .intersection(
        GetBackendStorageResourceConfigSchema,
        z
          .any()
          .meta({ description: 'The resource configuration for the backend storage resource.' }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the storage resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetBackendStorageResponse' })

export type GetBackendStorageResponse = z.infer<typeof GetBackendStorageResponseSchema>

export const GetTokenResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    ChallengeCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The one-time challenge code for authenticating into the Amplify Admin UI.',
          }),
      )
      .exactOptional(),
    SessionId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A unique ID provided when creating a new challenge token.' }),
      )
      .exactOptional(),
    Ttl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The expiry time for the one-time generated token code.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTokenResponse' })

export type GetTokenResponse = z.infer<typeof GetTokenResponseSchema>

export const ImportBackendAuthResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ImportBackendAuthResponse' })

export type ImportBackendAuthResponse = z.infer<typeof ImportBackendAuthResponseSchema>

export const ImportBackendStorageResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ImportBackendStorageResponse' })

export type ImportBackendStorageResponse = z.infer<typeof ImportBackendStorageResponseSchema>

export const BackendJobRespObjSchema = z
  .object({
    AppId: z.intersection(StringSchema, z.any().meta({ description: 'The app ID.' })),
    BackendEnvironmentName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the backend environment.' }),
    ),
    CreateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time when the job was created.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
    UpdateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time when the job was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response object for this operation.' })
  .meta({ ref: 'BackendJobRespObj' })

export type BackendJobRespObj = z.infer<typeof BackendJobRespObjSchema>

export const ListOfBackendJobRespObjSchema = z
  .array(BackendJobRespObjSchema)
  .meta({ ref: 'ListOfBackendJobRespObj' })

export type ListOfBackendJobRespObj = z.infer<typeof ListOfBackendJobRespObjSchema>

export const ListBackendJobsResponseSchema = z
  .object({
    Jobs: z
      .intersection(
        ListOfBackendJobRespObjSchema,
        z.any().meta({ description: 'An array of jobs and their properties.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListBackendJobsResponse' })

export type ListBackendJobsResponse = z.infer<typeof ListBackendJobsResponseSchema>

export const S3BucketInfoSchema = z
  .object({
    CreationDate: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The creation date of the S3 bucket.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the metadata of the S3 bucket.' })
  .meta({ ref: 'S3BucketInfo' })

export type S3BucketInfo = z.infer<typeof S3BucketInfoSchema>

export const ListOfS3BucketInfoSchema = z
  .array(S3BucketInfoSchema)
  .meta({ ref: 'ListOfS3BucketInfo' })

export type ListOfS3BucketInfo = z.infer<typeof ListOfS3BucketInfoSchema>

export const ListS3BucketsResponseSchema = z
  .object({
    Buckets: z
      .intersection(
        ListOfS3BucketInfoSchema,
        z.any().meta({ description: 'The list of S3 buckets.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListS3BucketsResponse' })

export type ListS3BucketsResponse = z.infer<typeof ListS3BucketsResponseSchema>

export const RemoveAllBackendsResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RemoveAllBackendsResponse' })

export type RemoveAllBackendsResponse = z.infer<typeof RemoveAllBackendsResponseSchema>

export const RemoveBackendConfigResponseSchema = z
  .object({
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'RemoveBackendConfigResponse' })

export type RemoveBackendConfigResponse = z.infer<typeof RemoveBackendConfigResponseSchema>

export const UpdateBackendAPIResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBackendAPIResponse' })

export type UpdateBackendAPIResponse = z.infer<typeof UpdateBackendAPIResponseSchema>

export const UpdateBackendAuthResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBackendAuthResponse' })

export type UpdateBackendAuthResponse = z.infer<typeof UpdateBackendAuthResponseSchema>

export const UpdateBackendAuthIdentityPoolConfigSchema = z
  .object({
    UnauthenticatedLogin: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A boolean value that can be set to allow or disallow guest-level authorization into your Amplify app.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
  })
  .meta({ ref: 'UpdateBackendAuthIdentityPoolConfig' })

export type UpdateBackendAuthIdentityPoolConfig = z.infer<
  typeof UpdateBackendAuthIdentityPoolConfigSchema
>

export const UpdateBackendAuthForgotPasswordConfigSchema = z
  .object({
    DeliveryMethod: z
      .intersection(
        DeliveryMethodSchema,
        z
          .any()
          .meta({
            description:
              '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users that want to recover their password.',
          }),
      )
      .exactOptional(),
    EmailSettings: z
      .intersection(
        EmailSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
          }),
      )
      .exactOptional(),
    SmsSettings: z
      .intersection(
        SmsSettingsSchema,
        z
          .any()
          .meta({
            description:
              '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an Amplify app user forgets their password.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  })
  .meta({ ref: 'UpdateBackendAuthForgotPasswordConfig' })

export type UpdateBackendAuthForgotPasswordConfig = z.infer<
  typeof UpdateBackendAuthForgotPasswordConfigSchema
>

export const UpdateBackendAuthMFAConfigSchema = z
  .object({
    MFAMode: z
      .intersection(
        MFAModeSchema,
        z.any().meta({ description: 'The MFA mode for the backend of your Amplify project.' }),
      )
      .exactOptional(),
    Settings: z
      .intersection(
        SettingsSchema,
        z
          .any()
          .meta({
            description:
              'The settings of your MFA configuration for the backend of your Amplify project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Updates the multi-factor authentication (MFA) configuration for the backend of your Amplify project.',
  })
  .meta({ ref: 'UpdateBackendAuthMFAConfig' })

export type UpdateBackendAuthMFAConfig = z.infer<typeof UpdateBackendAuthMFAConfigSchema>

export const UpdateBackendAuthOAuthConfigSchema = z
  .object({
    DomainPrefix: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Cognito domain prefix used to create a hosted UI for authentication.',
          }),
      )
      .exactOptional(),
    OAuthGrantType: z
      .intersection(
        OAuthGrantTypeSchema,
        z
          .any()
          .meta({
            description:
              'The OAuth grant type to allow app users to authenticate from your Amplify app.',
          }),
      )
      .exactOptional(),
    OAuthScopes: z
      .intersection(
        ListOfOAuthScopesElementSchema,
        z
          .any()
          .meta({
            description:
              'The list of OAuth-related flows that can allow users to authenticate from your Amplify app.',
          }),
      )
      .exactOptional(),
    RedirectSignInURIs: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'Redirect URLs that OAuth uses when a user signs in to an Amplify app.',
          }),
      )
      .exactOptional(),
    RedirectSignOutURIs: z
      .intersection(
        ListOfStringSchema,
        z
          .any()
          .meta({
            description: 'Redirect URLs that OAuth uses when a user signs out of an Amplify app.',
          }),
      )
      .exactOptional(),
    SocialProviderSettings: z
      .intersection(
        SocialProviderSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Describes third-party social federation configurations for allowing your users to sign in with OAuth.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The OAuth configurations for authenticating users into your Amplify app.' })
  .meta({ ref: 'UpdateBackendAuthOAuthConfig' })

export type UpdateBackendAuthOAuthConfig = z.infer<typeof UpdateBackendAuthOAuthConfigSchema>

export const UpdateBackendAuthPasswordPolicyConfigSchema = z
  .object({
    AdditionalConstraints: z
      .intersection(
        ListOfAdditionalConstraintsElementSchema,
        z
          .any()
          .meta({
            description:
              'Describes additional constraints on password requirements to sign in to the auth resource, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    MinimumLength: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'Describes the minimum length of the password required to sign in to the auth resource, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the password policy for your Amazon Cognito user pool configured as a part of your Amplify project.',
  })
  .meta({ ref: 'UpdateBackendAuthPasswordPolicyConfig' })

export type UpdateBackendAuthPasswordPolicyConfig = z.infer<
  typeof UpdateBackendAuthPasswordPolicyConfigSchema
>

export const UpdateBackendAuthVerificationMessageConfigSchema = z
  .object({
    DeliveryMethod: z.intersection(
      DeliveryMethodSchema,
      z.any().meta({ description: 'The type of verification message to send.' }),
    ),
    EmailSettings: z
      .intersection(
        EmailSettingsSchema,
        z.any().meta({ description: 'The settings for the email message.' }),
      )
      .exactOptional(),
    SmsSettings: z
      .intersection(
        SmsSettingsSchema,
        z.any().meta({ description: 'The settings for the SMS message.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Updates the configuration of the email or SMS message for the auth resource configured for your Amplify project.',
  })
  .meta({ ref: 'UpdateBackendAuthVerificationMessageConfig' })

export type UpdateBackendAuthVerificationMessageConfig = z.infer<
  typeof UpdateBackendAuthVerificationMessageConfigSchema
>

export const UpdateBackendAuthUserPoolConfigSchema = z
  .object({
    ForgotPassword: z
      .intersection(
        UpdateBackendAuthForgotPasswordConfigSchema,
        z
          .any()
          .meta({
            description:
              '<b>(DEPRECATED)</b> Describes the forgot password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    Mfa: z
      .intersection(
        UpdateBackendAuthMFAConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    OAuth: z
      .intersection(
        UpdateBackendAuthOAuthConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    PasswordPolicy: z
      .intersection(
        UpdateBackendAuthPasswordPolicyConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
    VerificationMessage: z
      .intersection(
        UpdateBackendAuthVerificationMessageConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon Cognito user pool configuration for the authorization resource to be configured for your Amplify project on an update.',
  })
  .meta({ ref: 'UpdateBackendAuthUserPoolConfig' })

export type UpdateBackendAuthUserPoolConfig = z.infer<typeof UpdateBackendAuthUserPoolConfigSchema>

export const LoginAuthConfigReqObjSchema = z
  .object({
    AwsCognitoIdentityPoolId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
          }),
      )
      .exactOptional(),
    AwsCognitoRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The AWS Region for the Amplify Admin UI login.' }),
      )
      .exactOptional(),
    AwsUserPoolsId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
          }),
      )
      .exactOptional(),
    AwsUserPoolsWebClientId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The web client ID for the Amazon Cognito user pools.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for this operation.' })
  .meta({ ref: 'LoginAuthConfigReqObj' })

export type LoginAuthConfigReqObj = z.infer<typeof LoginAuthConfigReqObjSchema>

export const UpdateBackendConfigResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendManagerAppId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The app ID for the backend manager.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    LoginAuthConfig: z
      .intersection(
        LoginAuthConfigReqObjSchema,
        z
          .any()
          .meta({
            description:
              'Describes the Amazon Cognito configurations for the Admin UI auth resource to log in with.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBackendConfigResponse' })

export type UpdateBackendConfigResponse = z.infer<typeof UpdateBackendConfigResponseSchema>

export const UpdateBackendJobResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time when the job was created.' }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'If the request fails, this error is returned.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Operation: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the operation.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
    UpdateTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The time when the job was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBackendJobResponse' })

export type UpdateBackendJobResponse = z.infer<typeof UpdateBackendJobResponseSchema>

export const UpdateBackendStorageResponseSchema = z
  .object({
    AppId: z
      .intersection(StringSchema, z.any().meta({ description: 'The app ID.' }))
      .exactOptional(),
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The current status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateBackendStorageResponse' })

export type UpdateBackendStorageResponse = z.infer<typeof UpdateBackendStorageResponseSchema>

export const CloneBackendRequestSchema = z
  .object({
    TargetEnvironmentName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The name of the destination backend environment to be created.' }),
    ),
  })
  .meta({ description: 'The request body for CloneBackend.' })
  .meta({ ref: 'CloneBackendRequest' })

export type CloneBackendRequest = z.infer<typeof CloneBackendRequestSchema>

export const CreateBackendAPIRequestSchema = z
  .object({
    BackendEnvironmentName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the backend environment.' }),
    ),
    ResourceConfig: z.intersection(
      BackendAPIResourceConfigSchema,
      z.any().meta({ description: 'The resource configuration for this request.' }),
    ),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for CreateBackendAPI.' })
  .meta({ ref: 'CreateBackendAPIRequest' })

export type CreateBackendAPIRequest = z.infer<typeof CreateBackendAPIRequestSchema>

export const CreateBackendAuthRequestSchema = z
  .object({
    BackendEnvironmentName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the backend environment.' }),
    ),
    ResourceConfig: z.intersection(
      CreateBackendAuthResourceConfigSchema,
      z.any().meta({ description: 'The resource configuration for this request object.' }),
    ),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for CreateBackendAuth.' })
  .meta({ ref: 'CreateBackendAuthRequest' })

export type CreateBackendAuthRequest = z.infer<typeof CreateBackendAuthRequestSchema>

export const CreateBackendConfigRequestSchema = z
  .object({
    BackendManagerAppId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The app ID for the backend manager.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request body for CreateBackendConfig.' })
  .meta({ ref: 'CreateBackendConfigRequest' })

export type CreateBackendConfigRequest = z.infer<typeof CreateBackendConfigRequestSchema>

export const ResourceConfigSchema = z
  .object({})
  .meta({
    description: 'Defines the resource configuration for the data model in your Amplify project.',
  })
  .meta({ ref: 'ResourceConfig' })

export type ResourceConfig = z.infer<typeof ResourceConfigSchema>

export const CreateBackendRequestSchema = z
  .object({
    AppId: z.intersection(StringSchema, z.any().meta({ description: 'The app ID.' })),
    AppName: z.intersection(StringSchema, z.any().meta({ description: 'The name of the app.' })),
    BackendEnvironmentName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the backend environment.' }),
    ),
    ResourceConfig: z
      .intersection(
        ResourceConfigSchema,
        z.any().meta({ description: 'The resource configuration for creating a backend.' }),
      )
      .exactOptional(),
    ResourceName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the resource.' }))
      .exactOptional(),
  })
  .meta({ description: 'The request body for CreateBackend.' })
  .meta({ ref: 'CreateBackendRequest' })

export type CreateBackendRequest = z.infer<typeof CreateBackendRequestSchema>

export const CreateBackendStorageResourceConfigSchema = z
  .object({
    BucketName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    Permissions: z.intersection(
      BackendStoragePermissionsSchema,
      z.any().meta({ description: 'The authorization configuration for the storage S3 bucket.' }),
    ),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name of the storage service.' }),
    ),
  })
  .meta({ description: 'The resource configuration for creating backend storage.' })
  .meta({ ref: 'CreateBackendStorageResourceConfig' })

export type CreateBackendStorageResourceConfig = z.infer<
  typeof CreateBackendStorageResourceConfigSchema
>

export const CreateBackendStorageRequestSchema = z
  .object({
    BackendEnvironmentName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the backend environment.' }),
    ),
    ResourceConfig: z.intersection(
      CreateBackendStorageResourceConfigSchema,
      z.any().meta({ description: 'The resource configuration for creating backend storage.' }),
    ),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the storage resource.' }),
    ),
  })
  .meta({ description: 'The request body for CreateBackendStorage.' })
  .meta({ ref: 'CreateBackendStorageRequest' })

export type CreateBackendStorageRequest = z.infer<typeof CreateBackendStorageRequestSchema>

export const CreateTokenRequestSchema = z.object({}).meta({ ref: 'CreateTokenRequest' })

export type CreateTokenRequest = z.infer<typeof CreateTokenRequestSchema>

export const DeleteBackendAPIRequestSchema = z
  .object({
    ResourceConfig: z
      .intersection(
        BackendAPIResourceConfigSchema,
        z
          .any()
          .meta({
            description:
              'Defines the resource configuration for the data model in your Amplify project.',
          }),
      )
      .exactOptional(),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for DeleteBackendAPI.' })
  .meta({ ref: 'DeleteBackendAPIRequest' })

export type DeleteBackendAPIRequest = z.infer<typeof DeleteBackendAPIRequestSchema>

export const DeleteBackendAuthRequestSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for DeleteBackendAuth.' })
  .meta({ ref: 'DeleteBackendAuthRequest' })

export type DeleteBackendAuthRequest = z.infer<typeof DeleteBackendAuthRequestSchema>

export const DeleteBackendRequestSchema = z.object({}).meta({ ref: 'DeleteBackendRequest' })

export type DeleteBackendRequest = z.infer<typeof DeleteBackendRequestSchema>

export const DeleteBackendStorageRequestSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the storage resource.' }),
    ),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name of the storage service.' }),
    ),
  })
  .meta({ description: 'The request body for DeleteBackendStorage.' })
  .meta({ ref: 'DeleteBackendStorageRequest' })

export type DeleteBackendStorageRequest = z.infer<typeof DeleteBackendStorageRequestSchema>

export const DeleteTokenRequestSchema = z.object({}).meta({ ref: 'DeleteTokenRequest' })

export type DeleteTokenRequest = z.infer<typeof DeleteTokenRequestSchema>

export const GenerateBackendAPIModelsRequestSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for GenerateBackendAPIModels.' })
  .meta({ ref: 'GenerateBackendAPIModelsRequest' })

export type GenerateBackendAPIModelsRequest = z.infer<typeof GenerateBackendAPIModelsRequestSchema>

export const GetBackendAPIModelsRequestSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for GetBackendAPIModels.' })
  .meta({ ref: 'GetBackendAPIModelsRequest' })

export type GetBackendAPIModelsRequest = z.infer<typeof GetBackendAPIModelsRequestSchema>

export const GetBackendAPIRequestSchema = z
  .object({
    ResourceConfig: z
      .intersection(
        BackendAPIResourceConfigSchema,
        z
          .any()
          .meta({
            description:
              'Defines the resource configuration for the data model in your Amplify project.',
          }),
      )
      .exactOptional(),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for GetBackendAPI.' })
  .meta({ ref: 'GetBackendAPIRequest' })

export type GetBackendAPIRequest = z.infer<typeof GetBackendAPIRequestSchema>

export const GetBackendAuthRequestSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for GetBackendAuth.' })
  .meta({ ref: 'GetBackendAuthRequest' })

export type GetBackendAuthRequest = z.infer<typeof GetBackendAuthRequestSchema>

export const GetBackendJobRequestSchema = z.object({}).meta({ ref: 'GetBackendJobRequest' })

export type GetBackendJobRequest = z.infer<typeof GetBackendJobRequestSchema>

export const GetBackendRequestSchema = z
  .object({
    BackendEnvironmentName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the backend environment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request body for GetBackend.' })
  .meta({ ref: 'GetBackendRequest' })

export type GetBackendRequest = z.infer<typeof GetBackendRequestSchema>

export const GetBackendStorageRequestSchema = z
  .object({
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the storage resource.' }),
    ),
  })
  .meta({ description: 'The request body for GetBackendStorage.' })
  .meta({ ref: 'GetBackendStorageRequest' })

export type GetBackendStorageRequest = z.infer<typeof GetBackendStorageRequestSchema>

export const GetTokenRequestSchema = z.object({}).meta({ ref: 'GetTokenRequest' })

export type GetTokenRequest = z.infer<typeof GetTokenRequestSchema>

export const ImportBackendAuthRequestSchema = z
  .object({
    IdentityPoolId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
      )
      .exactOptional(),
    NativeClientId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the Amazon Cognito native client.' }),
    ),
    UserPoolId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the Amazon Cognito user pool.' }),
    ),
    WebClientId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the Amazon Cognito web client.' }),
    ),
  })
  .meta({ description: 'The request body for ImportBackendAuth.' })
  .meta({ ref: 'ImportBackendAuthRequest' })

export type ImportBackendAuthRequest = z.infer<typeof ImportBackendAuthRequestSchema>

export const ImportBackendStorageRequestSchema = z
  .object({
    BucketName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the S3 bucket.' }))
      .exactOptional(),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name of the storage service.' }),
    ),
  })
  .meta({ description: 'The request body for ImportBackendStorage.' })
  .meta({ ref: 'ImportBackendStorageRequest' })

export type ImportBackendStorageRequest = z.infer<typeof ImportBackendStorageRequestSchema>

export const IntegerMin1Max25Schema = z.int().min(1).max(25).meta({ ref: '__integerMin1Max25' })

export type IntegerMin1Max25 = z.infer<typeof IntegerMin1Max25Schema>

export const ListBackendJobsRequestSchema = z
  .object({
    JobId: z
      .intersection(StringSchema, z.any().meta({ description: 'The ID for the job.' }))
      .exactOptional(),
    MaxResults: z
      .intersection(
        IntegerMin1Max25Schema,
        z
          .any()
          .meta({ description: 'The maximum number of results that you want in the response.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The token for the next set of results.' }),
      )
      .exactOptional(),
    Operation: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified operation name.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified status.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request body for ListBackendJobs.' })
  .meta({ ref: 'ListBackendJobsRequest' })

export type ListBackendJobsRequest = z.infer<typeof ListBackendJobsRequestSchema>

export const ListS3BucketsRequestSchema = z
  .object({
    NextToken: z
      .intersection(StringSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
  })
  .meta({ description: 'The request body for S3Buckets.' })
  .meta({ ref: 'ListS3BucketsRequest' })

export type ListS3BucketsRequest = z.infer<typeof ListS3BucketsRequestSchema>

export const RemoveAllBackendsRequestSchema = z
  .object({
    CleanAmplifyApp: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Cleans up the Amplify Console app if this value is set to true.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request body for RemoveAllBackends.' })
  .meta({ ref: 'RemoveAllBackendsRequest' })

export type RemoveAllBackendsRequest = z.infer<typeof RemoveAllBackendsRequestSchema>

export const RemoveBackendConfigRequestSchema = z
  .object({})
  .meta({ ref: 'RemoveBackendConfigRequest' })

export type RemoveBackendConfigRequest = z.infer<typeof RemoveBackendConfigRequestSchema>

export const UpdateBackendAPIRequestSchema = z
  .object({
    ResourceConfig: z
      .intersection(
        BackendAPIResourceConfigSchema,
        z
          .any()
          .meta({
            description:
              'Defines the resource configuration for the data model in your Amplify project.',
          }),
      )
      .exactOptional(),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for UpdateBackendAPI.' })
  .meta({ ref: 'UpdateBackendAPIRequest' })

export type UpdateBackendAPIRequest = z.infer<typeof UpdateBackendAPIRequestSchema>

export const UpdateBackendAuthResourceConfigSchema = z
  .object({
    AuthResources: z.intersection(
      AuthResourcesSchema,
      z
        .any()
        .meta({
          description:
            'Defines the service name to use when configuring an authentication resource in your Amplify project.',
        }),
    ),
    IdentityPoolConfigs: z
      .intersection(
        UpdateBackendAuthIdentityPoolConfigSchema,
        z
          .any()
          .meta({
            description:
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
          }),
      )
      .exactOptional(),
    Service: z.intersection(
      ServiceSchema,
      z
        .any()
        .meta({
          description:
            'Defines the service name to use when configuring an authentication resource in your Amplify project.',
        }),
    ),
    UserPoolConfigs: z.intersection(
      UpdateBackendAuthUserPoolConfigSchema,
      z
        .any()
        .meta({
          description:
            'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
        }),
    ),
  })
  .meta({
    description:
      'Defines the resource configuration when updating an authentication resource in your Amplify project.',
  })
  .meta({ ref: 'UpdateBackendAuthResourceConfig' })

export type UpdateBackendAuthResourceConfig = z.infer<typeof UpdateBackendAuthResourceConfigSchema>

export const UpdateBackendAuthRequestSchema = z
  .object({
    ResourceConfig: z.intersection(
      UpdateBackendAuthResourceConfigSchema,
      z.any().meta({ description: 'The resource configuration for this request object.' }),
    ),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of this resource.' }),
    ),
  })
  .meta({ description: 'The request body for UpdateBackendAuth.' })
  .meta({ ref: 'UpdateBackendAuthRequest' })

export type UpdateBackendAuthRequest = z.infer<typeof UpdateBackendAuthRequestSchema>

export const UpdateBackendConfigRequestSchema = z
  .object({
    LoginAuthConfig: z
      .intersection(
        LoginAuthConfigReqObjSchema,
        z
          .any()
          .meta({ description: 'Describes the Amazon Cognito configuration for Admin UI access.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request body for UpdateBackendConfig.' })
  .meta({ ref: 'UpdateBackendConfigRequest' })

export type UpdateBackendConfigRequest = z.infer<typeof UpdateBackendConfigRequestSchema>

export const UpdateBackendJobRequestSchema = z
  .object({
    Operation: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified operation name.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of response objects to include only those with the specified status.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request body for GetBackendJob.' })
  .meta({ ref: 'UpdateBackendJobRequest' })

export type UpdateBackendJobRequest = z.infer<typeof UpdateBackendJobRequestSchema>

export const UpdateBackendStorageResourceConfigSchema = z
  .object({
    Permissions: z.intersection(
      BackendStoragePermissionsSchema,
      z.any().meta({ description: 'The authorization configuration for the storage S3 bucket.' }),
    ),
    ServiceName: z.intersection(
      ServiceNameSchema,
      z.any().meta({ description: 'The name of the storage service.' }),
    ),
  })
  .meta({ description: 'The resource configuration for updating backend storage.' })
  .meta({ ref: 'UpdateBackendStorageResourceConfig' })

export type UpdateBackendStorageResourceConfig = z.infer<
  typeof UpdateBackendStorageResourceConfigSchema
>

export const UpdateBackendStorageRequestSchema = z
  .object({
    ResourceConfig: z.intersection(
      UpdateBackendStorageResourceConfigSchema,
      z.any().meta({ description: 'The resource configuration for updating backend storage.' }),
    ),
    ResourceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the storage resource.' }),
    ),
  })
  .meta({ description: 'The request body for UpdateBackendStorage.' })
  .meta({ ref: 'UpdateBackendStorageRequest' })

export type UpdateBackendStorageRequest = z.infer<typeof UpdateBackendStorageRequestSchema>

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
