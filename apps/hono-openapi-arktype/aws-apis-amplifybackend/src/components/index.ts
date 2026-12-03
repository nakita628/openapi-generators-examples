import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringSchema = type('string').configure({ ref: '__string' })

export type String = typeof StringSchema.infer

export const CloneBackendResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'CloneBackendResponse' })

export type CloneBackendResponse = typeof CloneBackendResponseSchema.infer

export const NotFoundExceptionSchema = type('unknown').configure({ ref: 'NotFoundException' })

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const GatewayTimeoutExceptionSchema = type('unknown').configure({
  ref: 'GatewayTimeoutException',
})

export type GatewayTimeoutException = typeof GatewayTimeoutExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown').configure({
  ref: 'TooManyRequestsException',
})

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const BadRequestExceptionSchema = type('unknown').configure({ ref: 'BadRequestException' })

export type BadRequestException = typeof BadRequestExceptionSchema.infer

export const CreateBackendResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'CreateBackendResponse' })

export type CreateBackendResponse = typeof CreateBackendResponseSchema.infer

export const CreateBackendAPIResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'CreateBackendAPIResponse' })

export type CreateBackendAPIResponse = typeof CreateBackendAPIResponseSchema.infer

export const ModeSchema = type(
  "'API_KEY' | 'AWS_IAM' | 'AMAZON_COGNITO_USER_POOLS' | 'OPENID_CONNECT'",
).configure({ ref: 'Mode' })

export type Mode = typeof ModeSchema.infer

export const DoubleSchema = type('number').configure({ ref: '__double' })

export type Double = typeof DoubleSchema.infer

export const BackendAPIAppSyncAuthSettingsSchema = type({
  'CognitoUserPoolId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Cognito user pool ID, if Amazon Cognito was used as an authentication setting to access your data models.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe(
      'The API key description for API_KEY, if it was used as an authentication mechanism to access your data models.',
    ),
  ),
  'ExpirationTime?': type(DoubleSchema).and(
    type('unknown').describe(
      'The API key expiration time for API_KEY, if it was used as an authentication mechanism to access your data models.',
    ),
  ),
  'OpenIDAuthTTL?': type(StringSchema).and(
    type('unknown').describe('The expiry time for the OpenID authentication mechanism.'),
  ),
  'OpenIDClientId?': type(StringSchema).and(
    type('unknown').describe(
      'The clientID for openID, if openID was used as an authentication setting to access your data models.',
    ),
  ),
  'OpenIDIatTTL?': type(StringSchema).and(
    type('unknown').describe('The expiry time for the OpenID authentication mechanism.'),
  ),
  'OpenIDIssueURL?': type(StringSchema).and(
    type('unknown').describe(
      'The openID issuer URL, if openID was used as an authentication setting to access your data models.',
    ),
  ),
  'OpenIDProviderName?': type(StringSchema).and(
    type('unknown').describe(
      'The OpenID provider name, if OpenID was used as an authentication mechanism to access your data models.',
    ),
  ),
})
  .describe(
    'The authentication settings for accessing provisioned data models in your Amplify project.',
  )
  .configure({ ref: 'BackendAPIAppSyncAuthSettings' })

export type BackendAPIAppSyncAuthSettings = typeof BackendAPIAppSyncAuthSettingsSchema.infer

export const BackendAPIAuthTypeSchema = type({
  'Mode?': type(ModeSchema).and(type('unknown').describe('Describes the authentication mode.')),
  'Settings?': type(BackendAPIAppSyncAuthSettingsSchema).and(
    type('unknown').describe('Describes settings for the authentication mode.'),
  ),
})
  .describe('Describes the auth types for your configured data models.')
  .configure({ ref: 'BackendAPIAuthType' })

export type BackendAPIAuthType = typeof BackendAPIAuthTypeSchema.infer

export const ListOfBackendAPIAuthTypeSchema = type(BackendAPIAuthTypeSchema)
  .array()
  .configure({ ref: 'ListOfBackendAPIAuthType' })

export type ListOfBackendAPIAuthType = typeof ListOfBackendAPIAuthTypeSchema.infer

export const ResolutionStrategySchema = type(
  "'OPTIMISTIC_CONCURRENCY' | 'LAMBDA' | 'AUTOMERGE' | 'NONE'",
).configure({ ref: 'ResolutionStrategy' })

export type ResolutionStrategy = typeof ResolutionStrategySchema.infer

export const BackendAPIConflictResolutionSchema = type({
  'ResolutionStrategy?': type(ResolutionStrategySchema).and(
    type('unknown').describe('The strategy for conflict resolution.'),
  ),
})
  .describe(
    'Describes the conflict resolution configuration for your data model configured in your Amplify project.',
  )
  .configure({ ref: 'BackendAPIConflictResolution' })

export type BackendAPIConflictResolution = typeof BackendAPIConflictResolutionSchema.infer

export const CreateBackendAuthResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'CreateBackendAuthResponse' })

export type CreateBackendAuthResponse = typeof CreateBackendAuthResponseSchema.infer

export const AuthResourcesSchema = type(
  "'USER_POOL_ONLY' | 'IDENTITY_POOL_AND_USER_POOL'",
).configure({ ref: 'AuthResources' })

export type AuthResources = typeof AuthResourcesSchema.infer

export const BooleanSchema = type('boolean').configure({ ref: '__boolean' })

export type Boolean = typeof BooleanSchema.infer

export const CreateBackendAuthIdentityPoolConfigSchema = type({
  IdentityPoolName: type(StringSchema).and(
    type('unknown').describe('Name of the Amazon Cognito identity pool used for authorization.'),
  ),
  UnauthenticatedLogin: type(BooleanSchema).and(
    type('unknown').describe(
      'Set to true or false based on whether you want to enable guest authorization to your Amplify app.',
    ),
  ),
})
  .describe(
    'Describes authorization configurations for the auth resources, configured as a part of your Amplify project.',
  )
  .configure({ ref: 'CreateBackendAuthIdentityPoolConfig' })

export type CreateBackendAuthIdentityPoolConfig =
  typeof CreateBackendAuthIdentityPoolConfigSchema.infer

export const ServiceSchema = type("'COGNITO'").configure({ ref: 'Service' })

export type Service = typeof ServiceSchema.infer

export const DeliveryMethodSchema = type("'EMAIL' | 'SMS'")
  .describe('The type of verification message to send.')
  .configure({ ref: 'DeliveryMethod' })

export type DeliveryMethod = typeof DeliveryMethodSchema.infer

export const EmailSettingsSchema = type({
  'EmailMessage?': type(StringSchema).and(
    type('unknown').describe('The contents of the email message.'),
  ),
  'EmailSubject?': type(StringSchema).and(
    type('unknown').describe('The contents of the subject line of the email message.'),
  ),
})
  .describe('The configuration for the email sent when an app user forgets their password.')
  .configure({ ref: 'EmailSettings' })

export type EmailSettings = typeof EmailSettingsSchema.infer

export const SmsSettingsSchema = type({
  'SmsMessage?': type(StringSchema).and(
    type('unknown').describe('The contents of the SMS message.'),
  ),
})
  .describe('SMS settings for authentication.')
  .configure({ ref: 'SmsSettings' })

export type SmsSettings = typeof SmsSettingsSchema.infer

export const CreateBackendAuthForgotPasswordConfigSchema = type({
  DeliveryMethod: type(DeliveryMethodSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users who want to recover their password.',
    ),
  ),
  'EmailSettings?': type(EmailSettingsSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
    ),
  ),
  'SmsSettings?': type(SmsSettingsSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an app user forgets their password.',
    ),
  ),
})
  .describe(
    '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  )
  .configure({ ref: 'CreateBackendAuthForgotPasswordConfig' })

export type CreateBackendAuthForgotPasswordConfig =
  typeof CreateBackendAuthForgotPasswordConfigSchema.infer

export const MFAModeSchema = type("'ON' | 'OFF' | 'OPTIONAL'").configure({ ref: 'MFAMode' })

export type MFAMode = typeof MFAModeSchema.infer

export const MfaTypesElementSchema = type("'SMS' | 'TOTP'").configure({ ref: 'MfaTypesElement' })

export type MfaTypesElement = typeof MfaTypesElementSchema.infer

export const ListOfMfaTypesElementSchema = type(MfaTypesElementSchema)
  .array()
  .configure({ ref: 'ListOfMfaTypesElement' })

export type ListOfMfaTypesElement = typeof ListOfMfaTypesElementSchema.infer

export const SettingsSchema = type({
  'MfaTypes?': type(ListOfMfaTypesElementSchema).and(
    type('unknown').describe('The supported MFA types.'),
  ),
  'SmsMessage?': type(StringSchema).and(type('unknown').describe('The body of the SMS message.')),
})
  .describe('The settings of your MFA configuration for the backend of your Amplify project.')
  .configure({ ref: 'Settings' })

export type Settings = typeof SettingsSchema.infer

export const CreateBackendAuthMFAConfigSchema = type({
  MFAMode: type(MFAModeSchema).and(
    type('unknown').describe(
      'Describes whether MFA should be [ON, OFF, or OPTIONAL] for authentication in your Amplify project.',
    ),
  ),
  'Settings?': type(SettingsSchema).and(
    type('unknown').describe(
      'Describes the configuration settings and methods for your Amplify app users to use MFA.',
    ),
  ),
})
  .describe(
    'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
  )
  .configure({ ref: 'CreateBackendAuthMFAConfig' })

export type CreateBackendAuthMFAConfig = typeof CreateBackendAuthMFAConfigSchema.infer

export const OAuthGrantTypeSchema = type("'CODE' | 'IMPLICIT'").configure({ ref: 'OAuthGrantType' })

export type OAuthGrantType = typeof OAuthGrantTypeSchema.infer

export const OAuthScopesElementSchema = type(
  "'PHONE' | 'EMAIL' | 'OPENID' | 'PROFILE' | 'AWS_COGNITO_SIGNIN_USER_ADMIN'",
).configure({ ref: 'OAuthScopesElement' })

export type OAuthScopesElement = typeof OAuthScopesElementSchema.infer

export const ListOfOAuthScopesElementSchema = type(OAuthScopesElementSchema)
  .array()
  .configure({ ref: 'ListOfOAuthScopesElement' })

export type ListOfOAuthScopesElement = typeof ListOfOAuthScopesElementSchema.infer

export const ListOfStringSchema = type(StringSchema).array().configure({ ref: 'ListOf__string' })

export type ListOfString = typeof ListOfStringSchema.infer

export const BackendAuthSocialProviderConfigSchema = type({
  'ClientId?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the client_id, which can be obtained from the third-party social federation provider.',
    ),
  ),
  'ClientSecret?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the client_secret, which can be obtained from third-party social federation providers.',
    ),
  ),
})
  .describe(
    'Describes third-party social federation configurations for allowing your app users to sign in using OAuth.',
  )
  .configure({ ref: 'BackendAuthSocialProviderConfig' })

export type BackendAuthSocialProviderConfig = typeof BackendAuthSocialProviderConfigSchema.infer

export const BackendAuthAppleProviderConfigSchema = type({
  'ClientId?': type(StringSchema).and(
    type('unknown').describe(
      'Describes the client_id (also called Services ID) that comes from Apple.',
    ),
  ),
  'KeyId?': type(StringSchema).and(
    type('unknown').describe('Describes the key_id that comes from Apple.'),
  ),
  'PrivateKey?': type(StringSchema).and(
    type('unknown').describe('Describes the private_key that comes from Apple.'),
  ),
  'TeamId?': type(StringSchema).and(
    type('unknown').describe('Describes the team_id that comes from Apple.'),
  ),
})
  .describe(
    'Describes Apple social federation configurations for allowing your app users to sign in using OAuth.',
  )
  .configure({ ref: 'BackendAuthAppleProviderConfig' })

export type BackendAuthAppleProviderConfig = typeof BackendAuthAppleProviderConfigSchema.infer

export const SocialProviderSettingsSchema = type({
  'Facebook?': BackendAuthSocialProviderConfigSchema,
  'Google?': BackendAuthSocialProviderConfigSchema,
  'LoginWithAmazon?': BackendAuthSocialProviderConfigSchema,
  'SignInWithApple?': BackendAuthAppleProviderConfigSchema,
})
  .describe('The settings for using the social identity providers for access to your Amplify app.')
  .configure({ ref: 'SocialProviderSettings' })

export type SocialProviderSettings = typeof SocialProviderSettingsSchema.infer

export const CreateBackendAuthOAuthConfigSchema = type({
  'DomainPrefix?': type(StringSchema).and(
    type('unknown').describe('The domain prefix for your Amplify app.'),
  ),
  OAuthGrantType: type(OAuthGrantTypeSchema).and(
    type('unknown').describe(
      'The OAuth grant type that you use to allow app users to authenticate from your Amplify app.',
    ),
  ),
  OAuthScopes: type(ListOfOAuthScopesElementSchema).and(
    type('unknown').describe(
      'List of OAuth-related flows used to allow your app users to authenticate from your Amplify app.',
    ),
  ),
  RedirectSignInURIs: type(ListOfStringSchema).and(
    type('unknown').describe('The redirected URI for signing in to your Amplify app.'),
  ),
  RedirectSignOutURIs: type(ListOfStringSchema).and(
    type('unknown').describe(
      'Redirect URLs that OAuth uses when a user signs out of an Amplify app.',
    ),
  ),
  'SocialProviderSettings?': type(SocialProviderSettingsSchema).and(
    type('unknown').describe('The settings for using social providers to access your Amplify app.'),
  ),
})
  .describe('Creates the OAuth configuration for your Amplify project.')
  .configure({ ref: 'CreateBackendAuthOAuthConfig' })

export type CreateBackendAuthOAuthConfig = typeof CreateBackendAuthOAuthConfigSchema.infer

export const AdditionalConstraintsElementSchema = type(
  "'REQUIRE_DIGIT' | 'REQUIRE_LOWERCASE' | 'REQUIRE_SYMBOL' | 'REQUIRE_UPPERCASE'",
).configure({ ref: 'AdditionalConstraintsElement' })

export type AdditionalConstraintsElement = typeof AdditionalConstraintsElementSchema.infer

export const ListOfAdditionalConstraintsElementSchema = type(AdditionalConstraintsElementSchema)
  .array()
  .configure({ ref: 'ListOfAdditionalConstraintsElement' })

export type ListOfAdditionalConstraintsElement =
  typeof ListOfAdditionalConstraintsElementSchema.infer

export const CreateBackendAuthPasswordPolicyConfigSchema = type({
  'AdditionalConstraints?': type(ListOfAdditionalConstraintsElementSchema).and(
    type('unknown').describe(
      'Additional constraints for the password used to access the backend of your Amplify project.',
    ),
  ),
  MinimumLength: type(DoubleSchema).and(
    type('unknown').describe(
      'The minimum length of the password used to access the backend of your Amplify project.',
    ),
  ),
})
  .describe('The password policy configuration for the backend to your Amplify project.')
  .configure({ ref: 'CreateBackendAuthPasswordPolicyConfig' })

export type CreateBackendAuthPasswordPolicyConfig =
  typeof CreateBackendAuthPasswordPolicyConfigSchema.infer

export const RequiredSignUpAttributesElementSchema = type
  .enumerated(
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
  )
  .configure({ ref: 'RequiredSignUpAttributesElement' })

export type RequiredSignUpAttributesElement = typeof RequiredSignUpAttributesElementSchema.infer

export const ListOfRequiredSignUpAttributesElementSchema = type(
  RequiredSignUpAttributesElementSchema,
)
  .array()
  .configure({ ref: 'ListOfRequiredSignUpAttributesElement' })

export type ListOfRequiredSignUpAttributesElement =
  typeof ListOfRequiredSignUpAttributesElementSchema.infer

export const SignInMethodSchema = type(
  "'EMAIL' | 'EMAIL_AND_PHONE_NUMBER' | 'PHONE_NUMBER' | 'USERNAME'",
).configure({ ref: 'SignInMethod' })

export type SignInMethod = typeof SignInMethodSchema.infer

export const CreateBackendAuthVerificationMessageConfigSchema = type({
  DeliveryMethod: type(DeliveryMethodSchema).and(
    type('unknown').describe('The type of verification message to send.'),
  ),
  'EmailSettings?': type(EmailSettingsSchema).and(
    type('unknown').describe('The settings for the email message.'),
  ),
  'SmsSettings?': type(SmsSettingsSchema).and(
    type('unknown').describe('The settings for the SMS message.'),
  ),
})
  .describe(
    'Creates an email or SMS verification message for the auth resource configured for your Amplify project.',
  )
  .configure({ ref: 'CreateBackendAuthVerificationMessageConfig' })

export type CreateBackendAuthVerificationMessageConfig =
  typeof CreateBackendAuthVerificationMessageConfigSchema.infer

export const CreateBackendAuthUserPoolConfigSchema = type({
  'ForgotPassword?': type(CreateBackendAuthForgotPasswordConfigSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> Describes the forgotten password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
  'Mfa?': type(CreateBackendAuthMFAConfigSchema).and(
    type('unknown').describe(
      'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
    ),
  ),
  'OAuth?': type(CreateBackendAuthOAuthConfigSchema).and(
    type('unknown').describe(
      'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
  'PasswordPolicy?': type(CreateBackendAuthPasswordPolicyConfigSchema).and(
    type('unknown').describe(
      'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
  RequiredSignUpAttributes: type(ListOfRequiredSignUpAttributesElementSchema).and(
    type('unknown').describe('The required attributes to sign up new users in the user pool.'),
  ),
  SignInMethod: type(SignInMethodSchema).and(
    type('unknown').describe(
      'Describes the sign-in methods that your Amplify app users use to log in using the Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
  UserPoolName: type(StringSchema).and(
    type('unknown').describe('The Amazon Cognito user pool name.'),
  ),
  'VerificationMessage?': type(CreateBackendAuthVerificationMessageConfigSchema).and(
    type('unknown').describe(
      'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
})
  .describe(
    'Describes the Amazon Cognito user pool configuration for the auth resource to be configured for your Amplify project.',
  )
  .configure({ ref: 'CreateBackendAuthUserPoolConfig' })

export type CreateBackendAuthUserPoolConfig = typeof CreateBackendAuthUserPoolConfigSchema.infer

export const CreateBackendConfigResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'CreateBackendConfigResponse' })

export type CreateBackendConfigResponse = typeof CreateBackendConfigResponseSchema.infer

export const CreateBackendStorageResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'CreateBackendStorageResponse' })

export type CreateBackendStorageResponse = typeof CreateBackendStorageResponseSchema.infer

export const AuthenticatedElementSchema = type("'READ' | 'CREATE_AND_UPDATE' | 'DELETE'").configure(
  { ref: 'AuthenticatedElement' },
)

export type AuthenticatedElement = typeof AuthenticatedElementSchema.infer

export const ListOfAuthenticatedElementSchema = type(AuthenticatedElementSchema)
  .array()
  .configure({ ref: 'ListOfAuthenticatedElement' })

export type ListOfAuthenticatedElement = typeof ListOfAuthenticatedElementSchema.infer

export const UnAuthenticatedElementSchema = type(
  "'READ' | 'CREATE_AND_UPDATE' | 'DELETE'",
).configure({ ref: 'UnAuthenticatedElement' })

export type UnAuthenticatedElement = typeof UnAuthenticatedElementSchema.infer

export const ListOfUnAuthenticatedElementSchema = type(UnAuthenticatedElementSchema)
  .array()
  .configure({ ref: 'ListOfUnAuthenticatedElement' })

export type ListOfUnAuthenticatedElement = typeof ListOfUnAuthenticatedElementSchema.infer

export const BackendStoragePermissionsSchema = type({
  Authenticated: type(ListOfAuthenticatedElementSchema).and(
    type('unknown').describe(
      'Lists all authenticated user read, write, and delete permissions for your S3 bucket.',
    ),
  ),
  'UnAuthenticated?': type(ListOfUnAuthenticatedElementSchema).and(
    type('unknown').describe(
      'Lists all unauthenticated user read, write, and delete permissions for your S3 bucket.',
    ),
  ),
})
  .describe(
    'Describes the read, write, and delete permissions users have against your storage S3 bucket.',
  )
  .configure({ ref: 'BackendStoragePermissions' })

export type BackendStoragePermissions = typeof BackendStoragePermissionsSchema.infer

export const ServiceNameSchema = type("'S3'").configure({ ref: 'ServiceName' })

export type ServiceName = typeof ServiceNameSchema.infer

export const CreateTokenResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'ChallengeCode?': type(StringSchema).and(
    type('unknown').describe(
      'One-time challenge code for authenticating into the Amplify Admin UI.',
    ),
  ),
  'SessionId?': type(StringSchema).and(
    type('unknown').describe('A unique ID provided when creating a new challenge token.'),
  ),
  'Ttl?': type(StringSchema).and(
    type('unknown').describe('The expiry time for the one-time generated token code.'),
  ),
}).configure({ ref: 'CreateTokenResponse' })

export type CreateTokenResponse = typeof CreateTokenResponseSchema.infer

export const DeleteBackendResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'DeleteBackendResponse' })

export type DeleteBackendResponse = typeof DeleteBackendResponseSchema.infer

export const DeleteBackendAPIResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'DeleteBackendAPIResponse' })

export type DeleteBackendAPIResponse = typeof DeleteBackendAPIResponseSchema.infer

export const DeleteBackendAuthResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'DeleteBackendAuthResponse' })

export type DeleteBackendAuthResponse = typeof DeleteBackendAuthResponseSchema.infer

export const DeleteBackendStorageResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'DeleteBackendStorageResponse' })

export type DeleteBackendStorageResponse = typeof DeleteBackendStorageResponseSchema.infer

export const DeleteTokenResponseSchema = type({
  'IsSuccess?': type(BooleanSchema).and(
    type('unknown').describe('Indicates whether the request succeeded or failed.'),
  ),
}).configure({ ref: 'DeleteTokenResponse' })

export type DeleteTokenResponse = typeof DeleteTokenResponseSchema.infer

export const GenerateBackendAPIModelsResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'GenerateBackendAPIModelsResponse' })

export type GenerateBackendAPIModelsResponse = typeof GenerateBackendAPIModelsResponseSchema.infer

export const GetBackendResponseSchema = type({
  'AmplifyFeatureFlags?': type(StringSchema).and(
    type('unknown').describe(
      'A stringified version of the cli.json file for your Amplify project.',
    ),
  ),
  'AmplifyMetaConfig?': type(StringSchema).and(
    type('unknown').describe(
      'A stringified version of the current configs for your Amplify project.',
    ),
  ),
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'AppName?': type(StringSchema).and(type('unknown').describe('The name of the app.')),
  'BackendEnvironmentList?': type(ListOfStringSchema).and(
    type('unknown').describe('A list of backend environments in an array.'),
  ),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request failed, this is the returned error.'),
  ),
}).configure({ ref: 'GetBackendResponse' })

export type GetBackendResponse = typeof GetBackendResponseSchema.infer

export const BackendAPIResourceConfigSchema = type({
  'AdditionalAuthTypes?': type(ListOfBackendAPIAuthTypeSchema).and(
    type('unknown').describe(
      'Additional authentication methods used to interact with your data models.',
    ),
  ),
  'ApiName?': type(StringSchema).and(
    type('unknown').describe(
      'The API name used to interact with the data model, configured as a part of your Amplify project.',
    ),
  ),
  'ConflictResolution?': type(BackendAPIConflictResolutionSchema).and(
    type('unknown').describe(
      'The conflict resolution strategy for your data stored in the data models.',
    ),
  ),
  'DefaultAuthType?': type(BackendAPIAuthTypeSchema).and(
    type('unknown').describe(
      'The default authentication type for interacting with the configured data models in your Amplify project.',
    ),
  ),
  'Service?': type(StringSchema).and(
    type('unknown').describe('The service used to provision and interact with the data model.'),
  ),
  'TransformSchema?': type(StringSchema).and(
    type('unknown').describe(
      'The definition of the data model in the annotated transform of the GraphQL schema.',
    ),
  ),
})
  .describe('The resource config for the data model, configured as a part of the Amplify project.')
  .configure({ ref: 'BackendAPIResourceConfig' })

export type BackendAPIResourceConfig = typeof BackendAPIResourceConfigSchema.infer

export const GetBackendAPIResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'ResourceConfig?': type(BackendAPIResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for this response object.'),
  ),
  'ResourceName?': type(StringSchema).and(type('unknown').describe('The name of this resource.')),
}).configure({ ref: 'GetBackendAPIResponse' })

export type GetBackendAPIResponse = typeof GetBackendAPIResponseSchema.infer

export const StatusSchema = type("'LATEST' | 'STALE'").configure({ ref: 'Status' })

export type Status = typeof StatusSchema.infer

export const GetBackendAPIModelsResponseSchema = type({
  'Models?': type(StringSchema).and(
    type('unknown').describe('Stringified JSON of the datastore model.'),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('The current status of the request.')),
  'ModelIntrospectionSchema?': type(StringSchema).and(
    type('unknown').describe(
      'Stringified JSON of the model introspection schema for an existing backend API resource.',
    ),
  ),
}).configure({ ref: 'GetBackendAPIModelsResponse' })

export type GetBackendAPIModelsResponse = typeof GetBackendAPIModelsResponseSchema.infer

export const CreateBackendAuthResourceConfigSchema = type({
  AuthResources: type(AuthResourcesSchema).and(
    type('unknown').describe(
      'Defines whether you want to configure only authentication or both authentication and authorization settings.',
    ),
  ),
  'IdentityPoolConfigs?': type(CreateBackendAuthIdentityPoolConfigSchema).and(
    type('unknown').describe(
      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
    ),
  ),
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      'Defines the service name to use when configuring an authentication resource in your Amplify project.',
    ),
  ),
  UserPoolConfigs: type(CreateBackendAuthUserPoolConfigSchema).and(
    type('unknown').describe(
      'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
    ),
  ),
})
  .describe(
    'Defines the resource configuration when creating an auth resource in your Amplify project.',
  )
  .configure({ ref: 'CreateBackendAuthResourceConfig' })

export type CreateBackendAuthResourceConfig = typeof CreateBackendAuthResourceConfigSchema.infer

export const GetBackendAuthResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'ResourceConfig?': type(CreateBackendAuthResourceConfigSchema).and(
    type('unknown').describe(
      'The resource configuration for authorization requests to the backend of your Amplify project.',
    ),
  ),
  'ResourceName?': type(StringSchema).and(type('unknown').describe('The name of this resource.')),
}).configure({ ref: 'GetBackendAuthResponse' })

export type GetBackendAuthResponse = typeof GetBackendAuthResponseSchema.infer

export const GetBackendJobResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'CreateTime?': type(StringSchema).and(
    type('unknown').describe('The time when the job was created.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
  'UpdateTime?': type(StringSchema).and(
    type('unknown').describe('The time when the job was last updated.'),
  ),
}).configure({ ref: 'GetBackendJobResponse' })

export type GetBackendJobResponse = typeof GetBackendJobResponseSchema.infer

export const GetBackendStorageResourceConfigSchema = type({
  'BucketName?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
  Imported: type(BooleanSchema).and(
    type('unknown').describe('Returns True if the storage resource has been imported.'),
  ),
  'Permissions?': type(BackendStoragePermissionsSchema).and(
    type('unknown').describe('The authorization configuration for the storage S3 bucket.'),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name of the storage service.'),
  ),
})
  .describe('The details for a backend storage resource.')
  .configure({ ref: 'GetBackendStorageResourceConfig' })

export type GetBackendStorageResourceConfig = typeof GetBackendStorageResourceConfigSchema.infer

export const GetBackendStorageResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'ResourceConfig?': type(GetBackendStorageResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for the backend storage resource.'),
  ),
  'ResourceName?': type(StringSchema).and(
    type('unknown').describe('The name of the storage resource.'),
  ),
}).configure({ ref: 'GetBackendStorageResponse' })

export type GetBackendStorageResponse = typeof GetBackendStorageResponseSchema.infer

export const GetTokenResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'ChallengeCode?': type(StringSchema).and(
    type('unknown').describe(
      'The one-time challenge code for authenticating into the Amplify Admin UI.',
    ),
  ),
  'SessionId?': type(StringSchema).and(
    type('unknown').describe('A unique ID provided when creating a new challenge token.'),
  ),
  'Ttl?': type(StringSchema).and(
    type('unknown').describe('The expiry time for the one-time generated token code.'),
  ),
}).configure({ ref: 'GetTokenResponse' })

export type GetTokenResponse = typeof GetTokenResponseSchema.infer

export const ImportBackendAuthResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'ImportBackendAuthResponse' })

export type ImportBackendAuthResponse = typeof ImportBackendAuthResponseSchema.infer

export const ImportBackendStorageResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'ImportBackendStorageResponse' })

export type ImportBackendStorageResponse = typeof ImportBackendStorageResponseSchema.infer

export const BackendJobRespObjSchema = type({
  AppId: type(StringSchema).and(type('unknown').describe('The app ID.')),
  BackendEnvironmentName: type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'CreateTime?': type(StringSchema).and(
    type('unknown').describe('The time when the job was created.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
  'UpdateTime?': type(StringSchema).and(
    type('unknown').describe('The time when the job was last updated.'),
  ),
})
  .describe('The response object for this operation.')
  .configure({ ref: 'BackendJobRespObj' })

export type BackendJobRespObj = typeof BackendJobRespObjSchema.infer

export const ListOfBackendJobRespObjSchema = type(BackendJobRespObjSchema)
  .array()
  .configure({ ref: 'ListOfBackendJobRespObj' })

export type ListOfBackendJobRespObj = typeof ListOfBackendJobRespObjSchema.infer

export const ListBackendJobsResponseSchema = type({
  'Jobs?': type(ListOfBackendJobRespObjSchema).and(
    type('unknown').describe('An array of jobs and their properties.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
}).configure({ ref: 'ListBackendJobsResponse' })

export type ListBackendJobsResponse = typeof ListBackendJobsResponseSchema.infer

export const S3BucketInfoSchema = type({
  'CreationDate?': type(StringSchema).and(
    type('unknown').describe('The creation date of the S3 bucket.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
})
  .describe('Describes the metadata of the S3 bucket.')
  .configure({ ref: 'S3BucketInfo' })

export type S3BucketInfo = typeof S3BucketInfoSchema.infer

export const ListOfS3BucketInfoSchema = type(S3BucketInfoSchema)
  .array()
  .configure({ ref: 'ListOfS3BucketInfo' })

export type ListOfS3BucketInfo = typeof ListOfS3BucketInfoSchema.infer

export const ListS3BucketsResponseSchema = type({
  'Buckets?': type(ListOfS3BucketInfoSchema).and(
    type('unknown').describe('The list of S3 buckets.'),
  ),
  'NextToken?': type(StringSchema).and(type('unknown').describe('Reserved for future use.')),
}).configure({ ref: 'ListS3BucketsResponse' })

export type ListS3BucketsResponse = typeof ListS3BucketsResponseSchema.infer

export const RemoveAllBackendsResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'RemoveAllBackendsResponse' })

export type RemoveAllBackendsResponse = typeof RemoveAllBackendsResponseSchema.infer

export const RemoveBackendConfigResponseSchema = type({
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
}).configure({ ref: 'RemoveBackendConfigResponse' })

export type RemoveBackendConfigResponse = typeof RemoveBackendConfigResponseSchema.infer

export const UpdateBackendAPIResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'UpdateBackendAPIResponse' })

export type UpdateBackendAPIResponse = typeof UpdateBackendAPIResponseSchema.infer

export const UpdateBackendAuthResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'UpdateBackendAuthResponse' })

export type UpdateBackendAuthResponse = typeof UpdateBackendAuthResponseSchema.infer

export const UpdateBackendAuthIdentityPoolConfigSchema = type({
  'UnauthenticatedLogin?': type(BooleanSchema).and(
    type('unknown').describe(
      'A boolean value that can be set to allow or disallow guest-level authorization into your Amplify app.',
    ),
  ),
})
  .describe(
    'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
  )
  .configure({ ref: 'UpdateBackendAuthIdentityPoolConfig' })

export type UpdateBackendAuthIdentityPoolConfig =
  typeof UpdateBackendAuthIdentityPoolConfigSchema.infer

export const UpdateBackendAuthForgotPasswordConfigSchema = type({
  'DeliveryMethod?': type(DeliveryMethodSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users that want to recover their password.',
    ),
  ),
  'EmailSettings?': type(EmailSettingsSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
    ),
  ),
  'SmsSettings?': type(SmsSettingsSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an Amplify app user forgets their password.',
    ),
  ),
})
  .describe(
    '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
  )
  .configure({ ref: 'UpdateBackendAuthForgotPasswordConfig' })

export type UpdateBackendAuthForgotPasswordConfig =
  typeof UpdateBackendAuthForgotPasswordConfigSchema.infer

export const UpdateBackendAuthMFAConfigSchema = type({
  'MFAMode?': type(MFAModeSchema).and(
    type('unknown').describe('The MFA mode for the backend of your Amplify project.'),
  ),
  'Settings?': type(SettingsSchema).and(
    type('unknown').describe(
      'The settings of your MFA configuration for the backend of your Amplify project.',
    ),
  ),
})
  .describe(
    'Updates the multi-factor authentication (MFA) configuration for the backend of your Amplify project.',
  )
  .configure({ ref: 'UpdateBackendAuthMFAConfig' })

export type UpdateBackendAuthMFAConfig = typeof UpdateBackendAuthMFAConfigSchema.infer

export const UpdateBackendAuthOAuthConfigSchema = type({
  'DomainPrefix?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Cognito domain prefix used to create a hosted UI for authentication.',
    ),
  ),
  'OAuthGrantType?': type(OAuthGrantTypeSchema).and(
    type('unknown').describe(
      'The OAuth grant type to allow app users to authenticate from your Amplify app.',
    ),
  ),
  'OAuthScopes?': type(ListOfOAuthScopesElementSchema).and(
    type('unknown').describe(
      'The list of OAuth-related flows that can allow users to authenticate from your Amplify app.',
    ),
  ),
  'RedirectSignInURIs?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'Redirect URLs that OAuth uses when a user signs in to an Amplify app.',
    ),
  ),
  'RedirectSignOutURIs?': type(ListOfStringSchema).and(
    type('unknown').describe(
      'Redirect URLs that OAuth uses when a user signs out of an Amplify app.',
    ),
  ),
  'SocialProviderSettings?': type(SocialProviderSettingsSchema).and(
    type('unknown').describe(
      'Describes third-party social federation configurations for allowing your users to sign in with OAuth.',
    ),
  ),
})
  .describe('The OAuth configurations for authenticating users into your Amplify app.')
  .configure({ ref: 'UpdateBackendAuthOAuthConfig' })

export type UpdateBackendAuthOAuthConfig = typeof UpdateBackendAuthOAuthConfigSchema.infer

export const UpdateBackendAuthPasswordPolicyConfigSchema = type({
  'AdditionalConstraints?': type(ListOfAdditionalConstraintsElementSchema).and(
    type('unknown').describe(
      'Describes additional constraints on password requirements to sign in to the auth resource, configured as a part of your Amplify project.',
    ),
  ),
  'MinimumLength?': type(DoubleSchema).and(
    type('unknown').describe(
      'Describes the minimum length of the password required to sign in to the auth resource, configured as a part of your Amplify project.',
    ),
  ),
})
  .describe(
    'Describes the password policy for your Amazon Cognito user pool configured as a part of your Amplify project.',
  )
  .configure({ ref: 'UpdateBackendAuthPasswordPolicyConfig' })

export type UpdateBackendAuthPasswordPolicyConfig =
  typeof UpdateBackendAuthPasswordPolicyConfigSchema.infer

export const UpdateBackendAuthVerificationMessageConfigSchema = type({
  DeliveryMethod: type(DeliveryMethodSchema).and(
    type('unknown').describe('The type of verification message to send.'),
  ),
  'EmailSettings?': type(EmailSettingsSchema).and(
    type('unknown').describe('The settings for the email message.'),
  ),
  'SmsSettings?': type(SmsSettingsSchema).and(
    type('unknown').describe('The settings for the SMS message.'),
  ),
})
  .describe(
    'Updates the configuration of the email or SMS message for the auth resource configured for your Amplify project.',
  )
  .configure({ ref: 'UpdateBackendAuthVerificationMessageConfig' })

export type UpdateBackendAuthVerificationMessageConfig =
  typeof UpdateBackendAuthVerificationMessageConfigSchema.infer

export const UpdateBackendAuthUserPoolConfigSchema = type({
  'ForgotPassword?': type(UpdateBackendAuthForgotPasswordConfigSchema).and(
    type('unknown').describe(
      '<b>(DEPRECATED)</b> Describes the forgot password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
  'Mfa?': type(UpdateBackendAuthMFAConfigSchema).and(
    type('unknown').describe(
      'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
    ),
  ),
  'OAuth?': type(UpdateBackendAuthOAuthConfigSchema).and(
    type('unknown').describe(
      'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
  'PasswordPolicy?': type(UpdateBackendAuthPasswordPolicyConfigSchema).and(
    type('unknown').describe(
      'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
  'VerificationMessage?': type(UpdateBackendAuthVerificationMessageConfigSchema).and(
    type('unknown').describe(
      'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
    ),
  ),
})
  .describe(
    'Describes the Amazon Cognito user pool configuration for the authorization resource to be configured for your Amplify project on an update.',
  )
  .configure({ ref: 'UpdateBackendAuthUserPoolConfig' })

export type UpdateBackendAuthUserPoolConfig = typeof UpdateBackendAuthUserPoolConfigSchema.infer

export const LoginAuthConfigReqObjSchema = type({
  'AwsCognitoIdentityPoolId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
    ),
  ),
  'AwsCognitoRegion?': type(StringSchema).and(
    type('unknown').describe('The AWS Region for the Amplify Admin UI login.'),
  ),
  'AwsUserPoolsId?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
    ),
  ),
  'AwsUserPoolsWebClientId?': type(StringSchema).and(
    type('unknown').describe('The web client ID for the Amazon Cognito user pools.'),
  ),
})
  .describe('The request object for this operation.')
  .configure({ ref: 'LoginAuthConfigReqObj' })

export type LoginAuthConfigReqObj = typeof LoginAuthConfigReqObjSchema.infer

export const UpdateBackendConfigResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendManagerAppId?': type(StringSchema).and(
    type('unknown').describe('The app ID for the backend manager.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'LoginAuthConfig?': type(LoginAuthConfigReqObjSchema).and(
    type('unknown').describe(
      'Describes the Amazon Cognito configurations for the Admin UI auth resource to log in with.',
    ),
  ),
}).configure({ ref: 'UpdateBackendConfigResponse' })

export type UpdateBackendConfigResponse = typeof UpdateBackendConfigResponseSchema.infer

export const UpdateBackendJobResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'CreateTime?': type(StringSchema).and(
    type('unknown').describe('The time when the job was created.'),
  ),
  'Error?': type(StringSchema).and(
    type('unknown').describe('If the request fails, this error is returned.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Operation?': type(StringSchema).and(type('unknown').describe('The name of the operation.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
  'UpdateTime?': type(StringSchema).and(
    type('unknown').describe('The time when the job was last updated.'),
  ),
}).configure({ ref: 'UpdateBackendJobResponse' })

export type UpdateBackendJobResponse = typeof UpdateBackendJobResponseSchema.infer

export const UpdateBackendStorageResponseSchema = type({
  'AppId?': type(StringSchema).and(type('unknown').describe('The app ID.')),
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'Status?': type(StringSchema).and(type('unknown').describe('The current status of the request.')),
}).configure({ ref: 'UpdateBackendStorageResponse' })

export type UpdateBackendStorageResponse = typeof UpdateBackendStorageResponseSchema.infer

export const CloneBackendRequestSchema = type({
  TargetEnvironmentName: type(StringSchema).and(
    type('unknown').describe('The name of the destination backend environment to be created.'),
  ),
})
  .describe('The request body for CloneBackend.')
  .configure({ ref: 'CloneBackendRequest' })

export type CloneBackendRequest = typeof CloneBackendRequestSchema.infer

export const CreateBackendAPIRequestSchema = type({
  BackendEnvironmentName: type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  ResourceConfig: type(BackendAPIResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for this request.'),
  ),
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for CreateBackendAPI.')
  .configure({ ref: 'CreateBackendAPIRequest' })

export type CreateBackendAPIRequest = typeof CreateBackendAPIRequestSchema.infer

export const CreateBackendAuthRequestSchema = type({
  BackendEnvironmentName: type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  ResourceConfig: type(CreateBackendAuthResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for this request object.'),
  ),
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for CreateBackendAuth.')
  .configure({ ref: 'CreateBackendAuthRequest' })

export type CreateBackendAuthRequest = typeof CreateBackendAuthRequestSchema.infer

export const CreateBackendConfigRequestSchema = type({
  'BackendManagerAppId?': type(StringSchema).and(
    type('unknown').describe('The app ID for the backend manager.'),
  ),
})
  .describe('The request body for CreateBackendConfig.')
  .configure({ ref: 'CreateBackendConfigRequest' })

export type CreateBackendConfigRequest = typeof CreateBackendConfigRequestSchema.infer

export const ResourceConfigSchema = type({})
  .describe('Defines the resource configuration for the data model in your Amplify project.')
  .configure({ ref: 'ResourceConfig' })

export type ResourceConfig = typeof ResourceConfigSchema.infer

export const CreateBackendRequestSchema = type({
  AppId: type(StringSchema).and(type('unknown').describe('The app ID.')),
  AppName: type(StringSchema).and(type('unknown').describe('The name of the app.')),
  BackendEnvironmentName: type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  'ResourceConfig?': type(ResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for creating a backend.'),
  ),
  'ResourceName?': type(StringSchema).and(type('unknown').describe('The name of the resource.')),
})
  .describe('The request body for CreateBackend.')
  .configure({ ref: 'CreateBackendRequest' })

export type CreateBackendRequest = typeof CreateBackendRequestSchema.infer

export const CreateBackendStorageResourceConfigSchema = type({
  'BucketName?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
  Permissions: type(BackendStoragePermissionsSchema).and(
    type('unknown').describe('The authorization configuration for the storage S3 bucket.'),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name of the storage service.'),
  ),
})
  .describe('The resource configuration for creating backend storage.')
  .configure({ ref: 'CreateBackendStorageResourceConfig' })

export type CreateBackendStorageResourceConfig =
  typeof CreateBackendStorageResourceConfigSchema.infer

export const CreateBackendStorageRequestSchema = type({
  BackendEnvironmentName: type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
  ResourceConfig: type(CreateBackendStorageResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for creating backend storage.'),
  ),
  ResourceName: type(StringSchema).and(
    type('unknown').describe('The name of the storage resource.'),
  ),
})
  .describe('The request body for CreateBackendStorage.')
  .configure({ ref: 'CreateBackendStorageRequest' })

export type CreateBackendStorageRequest = typeof CreateBackendStorageRequestSchema.infer

export const CreateTokenRequestSchema = type({}).configure({ ref: 'CreateTokenRequest' })

export type CreateTokenRequest = typeof CreateTokenRequestSchema.infer

export const DeleteBackendAPIRequestSchema = type({
  'ResourceConfig?': type(BackendAPIResourceConfigSchema).and(
    type('unknown').describe(
      'Defines the resource configuration for the data model in your Amplify project.',
    ),
  ),
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for DeleteBackendAPI.')
  .configure({ ref: 'DeleteBackendAPIRequest' })

export type DeleteBackendAPIRequest = typeof DeleteBackendAPIRequestSchema.infer

export const DeleteBackendAuthRequestSchema = type({
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for DeleteBackendAuth.')
  .configure({ ref: 'DeleteBackendAuthRequest' })

export type DeleteBackendAuthRequest = typeof DeleteBackendAuthRequestSchema.infer

export const DeleteBackendRequestSchema = type({}).configure({ ref: 'DeleteBackendRequest' })

export type DeleteBackendRequest = typeof DeleteBackendRequestSchema.infer

export const DeleteBackendStorageRequestSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe('The name of the storage resource.'),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name of the storage service.'),
  ),
})
  .describe('The request body for DeleteBackendStorage.')
  .configure({ ref: 'DeleteBackendStorageRequest' })

export type DeleteBackendStorageRequest = typeof DeleteBackendStorageRequestSchema.infer

export const DeleteTokenRequestSchema = type({}).configure({ ref: 'DeleteTokenRequest' })

export type DeleteTokenRequest = typeof DeleteTokenRequestSchema.infer

export const GenerateBackendAPIModelsRequestSchema = type({
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for GenerateBackendAPIModels.')
  .configure({ ref: 'GenerateBackendAPIModelsRequest' })

export type GenerateBackendAPIModelsRequest = typeof GenerateBackendAPIModelsRequestSchema.infer

export const GetBackendAPIModelsRequestSchema = type({
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for GetBackendAPIModels.')
  .configure({ ref: 'GetBackendAPIModelsRequest' })

export type GetBackendAPIModelsRequest = typeof GetBackendAPIModelsRequestSchema.infer

export const GetBackendAPIRequestSchema = type({
  'ResourceConfig?': type(BackendAPIResourceConfigSchema).and(
    type('unknown').describe(
      'Defines the resource configuration for the data model in your Amplify project.',
    ),
  ),
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for GetBackendAPI.')
  .configure({ ref: 'GetBackendAPIRequest' })

export type GetBackendAPIRequest = typeof GetBackendAPIRequestSchema.infer

export const GetBackendAuthRequestSchema = type({
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for GetBackendAuth.')
  .configure({ ref: 'GetBackendAuthRequest' })

export type GetBackendAuthRequest = typeof GetBackendAuthRequestSchema.infer

export const GetBackendJobRequestSchema = type({}).configure({ ref: 'GetBackendJobRequest' })

export type GetBackendJobRequest = typeof GetBackendJobRequestSchema.infer

export const GetBackendRequestSchema = type({
  'BackendEnvironmentName?': type(StringSchema).and(
    type('unknown').describe('The name of the backend environment.'),
  ),
})
  .describe('The request body for GetBackend.')
  .configure({ ref: 'GetBackendRequest' })

export type GetBackendRequest = typeof GetBackendRequestSchema.infer

export const GetBackendStorageRequestSchema = type({
  ResourceName: type(StringSchema).and(
    type('unknown').describe('The name of the storage resource.'),
  ),
})
  .describe('The request body for GetBackendStorage.')
  .configure({ ref: 'GetBackendStorageRequest' })

export type GetBackendStorageRequest = typeof GetBackendStorageRequestSchema.infer

export const GetTokenRequestSchema = type({}).configure({ ref: 'GetTokenRequest' })

export type GetTokenRequest = typeof GetTokenRequestSchema.infer

export const ImportBackendAuthRequestSchema = type({
  'IdentityPoolId?': type(StringSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito identity pool.'),
  ),
  NativeClientId: type(StringSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito native client.'),
  ),
  UserPoolId: type(StringSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito user pool.'),
  ),
  WebClientId: type(StringSchema).and(
    type('unknown').describe('The ID of the Amazon Cognito web client.'),
  ),
})
  .describe('The request body for ImportBackendAuth.')
  .configure({ ref: 'ImportBackendAuthRequest' })

export type ImportBackendAuthRequest = typeof ImportBackendAuthRequestSchema.infer

export const ImportBackendStorageRequestSchema = type({
  'BucketName?': type(StringSchema).and(type('unknown').describe('The name of the S3 bucket.')),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name of the storage service.'),
  ),
})
  .describe('The request body for ImportBackendStorage.')
  .configure({ ref: 'ImportBackendStorageRequest' })

export type ImportBackendStorageRequest = typeof ImportBackendStorageRequestSchema.infer

export const IntegerMin1Max25Schema = type('number.integer >= 1 & number.integer <= 25').configure({
  ref: '__integerMin1Max25',
})

export type IntegerMin1Max25 = typeof IntegerMin1Max25Schema.infer

export const ListBackendJobsRequestSchema = type({
  'JobId?': type(StringSchema).and(type('unknown').describe('The ID for the job.')),
  'MaxResults?': type(IntegerMin1Max25Schema).and(
    type('unknown').describe('The maximum number of results that you want in the response.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('The token for the next set of results.'),
  ),
  'Operation?': type(StringSchema).and(
    type('unknown').describe(
      'Filters the list of response objects to include only those with the specified operation name.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Filters the list of response objects to include only those with the specified status.',
    ),
  ),
})
  .describe('The request body for ListBackendJobs.')
  .configure({ ref: 'ListBackendJobsRequest' })

export type ListBackendJobsRequest = typeof ListBackendJobsRequestSchema.infer

export const ListS3BucketsRequestSchema = type({
  'NextToken?': type(StringSchema).and(type('unknown').describe('Reserved for future use.')),
})
  .describe('The request body for S3Buckets.')
  .configure({ ref: 'ListS3BucketsRequest' })

export type ListS3BucketsRequest = typeof ListS3BucketsRequestSchema.infer

export const RemoveAllBackendsRequestSchema = type({
  'CleanAmplifyApp?': type(BooleanSchema).and(
    type('unknown').describe('Cleans up the Amplify Console app if this value is set to true.'),
  ),
})
  .describe('The request body for RemoveAllBackends.')
  .configure({ ref: 'RemoveAllBackendsRequest' })

export type RemoveAllBackendsRequest = typeof RemoveAllBackendsRequestSchema.infer

export const RemoveBackendConfigRequestSchema = type({}).configure({
  ref: 'RemoveBackendConfigRequest',
})

export type RemoveBackendConfigRequest = typeof RemoveBackendConfigRequestSchema.infer

export const UpdateBackendAPIRequestSchema = type({
  'ResourceConfig?': type(BackendAPIResourceConfigSchema).and(
    type('unknown').describe(
      'Defines the resource configuration for the data model in your Amplify project.',
    ),
  ),
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for UpdateBackendAPI.')
  .configure({ ref: 'UpdateBackendAPIRequest' })

export type UpdateBackendAPIRequest = typeof UpdateBackendAPIRequestSchema.infer

export const UpdateBackendAuthResourceConfigSchema = type({
  AuthResources: type(AuthResourcesSchema).and(
    type('unknown').describe(
      'Defines the service name to use when configuring an authentication resource in your Amplify project.',
    ),
  ),
  'IdentityPoolConfigs?': type(UpdateBackendAuthIdentityPoolConfigSchema).and(
    type('unknown').describe(
      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
    ),
  ),
  Service: type(ServiceSchema).and(
    type('unknown').describe(
      'Defines the service name to use when configuring an authentication resource in your Amplify project.',
    ),
  ),
  UserPoolConfigs: type(UpdateBackendAuthUserPoolConfigSchema).and(
    type('unknown').describe(
      'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
    ),
  ),
})
  .describe(
    'Defines the resource configuration when updating an authentication resource in your Amplify project.',
  )
  .configure({ ref: 'UpdateBackendAuthResourceConfig' })

export type UpdateBackendAuthResourceConfig = typeof UpdateBackendAuthResourceConfigSchema.infer

export const UpdateBackendAuthRequestSchema = type({
  ResourceConfig: type(UpdateBackendAuthResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for this request object.'),
  ),
  ResourceName: type(StringSchema).and(type('unknown').describe('The name of this resource.')),
})
  .describe('The request body for UpdateBackendAuth.')
  .configure({ ref: 'UpdateBackendAuthRequest' })

export type UpdateBackendAuthRequest = typeof UpdateBackendAuthRequestSchema.infer

export const UpdateBackendConfigRequestSchema = type({
  'LoginAuthConfig?': type(LoginAuthConfigReqObjSchema).and(
    type('unknown').describe('Describes the Amazon Cognito configuration for Admin UI access.'),
  ),
})
  .describe('The request body for UpdateBackendConfig.')
  .configure({ ref: 'UpdateBackendConfigRequest' })

export type UpdateBackendConfigRequest = typeof UpdateBackendConfigRequestSchema.infer

export const UpdateBackendJobRequestSchema = type({
  'Operation?': type(StringSchema).and(
    type('unknown').describe(
      'Filters the list of response objects to include only those with the specified operation name.',
    ),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Filters the list of response objects to include only those with the specified status.',
    ),
  ),
})
  .describe('The request body for GetBackendJob.')
  .configure({ ref: 'UpdateBackendJobRequest' })

export type UpdateBackendJobRequest = typeof UpdateBackendJobRequestSchema.infer

export const UpdateBackendStorageResourceConfigSchema = type({
  Permissions: type(BackendStoragePermissionsSchema).and(
    type('unknown').describe('The authorization configuration for the storage S3 bucket.'),
  ),
  ServiceName: type(ServiceNameSchema).and(
    type('unknown').describe('The name of the storage service.'),
  ),
})
  .describe('The resource configuration for updating backend storage.')
  .configure({ ref: 'UpdateBackendStorageResourceConfig' })

export type UpdateBackendStorageResourceConfig =
  typeof UpdateBackendStorageResourceConfigSchema.infer

export const UpdateBackendStorageRequestSchema = type({
  ResourceConfig: type(UpdateBackendStorageResourceConfigSchema).and(
    type('unknown').describe('The resource configuration for updating backend storage.'),
  ),
  ResourceName: type(StringSchema).and(
    type('unknown').describe('The name of the storage resource.'),
  ),
})
  .describe('The request body for UpdateBackendStorage.')
  .configure({ ref: 'UpdateBackendStorageRequest' })

export type UpdateBackendStorageRequest = typeof UpdateBackendStorageRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
