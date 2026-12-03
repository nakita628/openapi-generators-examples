import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: '__string' }))

export type String = v.InferOutput<typeof StringSchema>

export const CloneBackendResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CloneBackendResponse' }),
)

export type CloneBackendResponse = v.InferOutput<typeof CloneBackendResponseSchema>

export const NotFoundExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'NotFoundException' }))

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const GatewayTimeoutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'GatewayTimeoutException' }),
)

export type GatewayTimeoutException = v.InferOutput<typeof GatewayTimeoutExceptionSchema>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequestException' }))

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const CreateBackendResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackendResponse' }),
)

export type CreateBackendResponse = v.InferOutput<typeof CreateBackendResponseSchema>

export const CreateBackendAPIResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackendAPIResponse' }),
)

export type CreateBackendAPIResponse = v.InferOutput<typeof CreateBackendAPIResponseSchema>

export const ModeSchema = v.pipe(
  v.picklist(['API_KEY', 'AWS_IAM', 'AMAZON_COGNITO_USER_POOLS', 'OPENID_CONNECT']),
  v.metadata({ ref: 'Mode' }),
)

export type Mode = v.InferOutput<typeof ModeSchema>

export const DoubleSchema = v.pipe(v.number(), v.metadata({ ref: '__double' }))

export type Double = v.InferOutput<typeof DoubleSchema>

export const BackendAPIAppSyncAuthSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CognitoUserPoolId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Cognito user pool ID, if Amazon Cognito was used as an authentication setting to access your data models.',
            ),
          ),
        ]),
        Description: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The API key description for API_KEY, if it was used as an authentication mechanism to access your data models.',
            ),
          ),
        ]),
        ExpirationTime: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The API key expiration time for API_KEY, if it was used as an authentication mechanism to access your data models.',
            ),
          ),
        ]),
        OpenIDAuthTTL: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The expiry time for the OpenID authentication mechanism.'),
          ),
        ]),
        OpenIDClientId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The clientID for openID, if openID was used as an authentication setting to access your data models.',
            ),
          ),
        ]),
        OpenIDIatTTL: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The expiry time for the OpenID authentication mechanism.'),
          ),
        ]),
        OpenIDIssueURL: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The openID issuer URL, if openID was used as an authentication setting to access your data models.',
            ),
          ),
        ]),
        OpenIDProviderName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The OpenID provider name, if OpenID was used as an authentication mechanism to access your data models.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The authentication settings for accessing provisioned data models in your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'BackendAPIAppSyncAuthSettings' }),
)

export type BackendAPIAppSyncAuthSettings = v.InferOutput<
  typeof BackendAPIAppSyncAuthSettingsSchema
>

export const BackendAPIAuthTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Mode: v.intersect([
          ModeSchema,
          v.pipe(v.any(), v.description('Describes the authentication mode.')),
        ]),
        Settings: v.intersect([
          BackendAPIAppSyncAuthSettingsSchema,
          v.pipe(v.any(), v.description('Describes settings for the authentication mode.')),
        ]),
      }),
    ),
    v.description('Describes the auth types for your configured data models.'),
  ),
  v.metadata({ ref: 'BackendAPIAuthType' }),
)

export type BackendAPIAuthType = v.InferOutput<typeof BackendAPIAuthTypeSchema>

export const ListOfBackendAPIAuthTypeSchema = v.pipe(
  v.array(BackendAPIAuthTypeSchema),
  v.metadata({ ref: 'ListOfBackendAPIAuthType' }),
)

export type ListOfBackendAPIAuthType = v.InferOutput<typeof ListOfBackendAPIAuthTypeSchema>

export const ResolutionStrategySchema = v.pipe(
  v.picklist(['OPTIMISTIC_CONCURRENCY', 'LAMBDA', 'AUTOMERGE', 'NONE']),
  v.metadata({ ref: 'ResolutionStrategy' }),
)

export type ResolutionStrategy = v.InferOutput<typeof ResolutionStrategySchema>

export const BackendAPIConflictResolutionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResolutionStrategy: v.intersect([
          ResolutionStrategySchema,
          v.pipe(v.any(), v.description('The strategy for conflict resolution.')),
        ]),
      }),
    ),
    v.description(
      'Describes the conflict resolution configuration for your data model configured in your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'BackendAPIConflictResolution' }),
)

export type BackendAPIConflictResolution = v.InferOutput<typeof BackendAPIConflictResolutionSchema>

export const CreateBackendAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackendAuthResponse' }),
)

export type CreateBackendAuthResponse = v.InferOutput<typeof CreateBackendAuthResponseSchema>

export const AuthResourcesSchema = v.pipe(
  v.picklist(['USER_POOL_ONLY', 'IDENTITY_POOL_AND_USER_POOL']),
  v.metadata({ ref: 'AuthResources' }),
)

export type AuthResources = v.InferOutput<typeof AuthResourcesSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: '__boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CreateBackendAuthIdentityPoolConfigSchema = v.pipe(
  v.pipe(
    v.object({
      IdentityPoolName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Name of the Amazon Cognito identity pool used for authorization.'),
        ),
      ]),
      UnauthenticatedLogin: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to true or false based on whether you want to enable guest authorization to your Amplify app.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes authorization configurations for the auth resources, configured as a part of your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'CreateBackendAuthIdentityPoolConfig' }),
)

export type CreateBackendAuthIdentityPoolConfig = v.InferOutput<
  typeof CreateBackendAuthIdentityPoolConfigSchema
>

export const ServiceSchema = v.pipe(v.literal('COGNITO'), v.metadata({ ref: 'Service' }))

export type Service = v.InferOutput<typeof ServiceSchema>

export const DeliveryMethodSchema = v.pipe(
  v.pipe(v.picklist(['EMAIL', 'SMS']), v.description('The type of verification message to send.')),
  v.metadata({ ref: 'DeliveryMethod' }),
)

export type DeliveryMethod = v.InferOutput<typeof DeliveryMethodSchema>

export const EmailSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EmailMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The contents of the email message.')),
        ]),
        EmailSubject: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The contents of the subject line of the email message.')),
        ]),
      }),
    ),
    v.description('The configuration for the email sent when an app user forgets their password.'),
  ),
  v.metadata({ ref: 'EmailSettings' }),
)

export type EmailSettings = v.InferOutput<typeof EmailSettingsSchema>

export const SmsSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SmsMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The contents of the SMS message.')),
        ]),
      }),
    ),
    v.description('SMS settings for authentication.'),
  ),
  v.metadata({ ref: 'SmsSettings' }),
)

export type SmsSettings = v.InferOutput<typeof SmsSettingsSchema>

export const CreateBackendAuthForgotPasswordConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DeliveryMethod: v.intersect([
        DeliveryMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users who want to recover their password.',
          ),
        ),
      ]),
      EmailSettings: v.optional(
        v.intersect([
          EmailSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
            ),
          ),
        ]),
      ),
      SmsSettings: v.optional(
        v.intersect([
          SmsSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an app user forgets their password.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
    ),
  ),
  v.metadata({ ref: 'CreateBackendAuthForgotPasswordConfig' }),
)

export type CreateBackendAuthForgotPasswordConfig = v.InferOutput<
  typeof CreateBackendAuthForgotPasswordConfigSchema
>

export const MFAModeSchema = v.pipe(
  v.picklist(['ON', 'OFF', 'OPTIONAL']),
  v.metadata({ ref: 'MFAMode' }),
)

export type MFAMode = v.InferOutput<typeof MFAModeSchema>

export const MfaTypesElementSchema = v.pipe(
  v.picklist(['SMS', 'TOTP']),
  v.metadata({ ref: 'MfaTypesElement' }),
)

export type MfaTypesElement = v.InferOutput<typeof MfaTypesElementSchema>

export const ListOfMfaTypesElementSchema = v.pipe(
  v.array(MfaTypesElementSchema),
  v.metadata({ ref: 'ListOfMfaTypesElement' }),
)

export type ListOfMfaTypesElement = v.InferOutput<typeof ListOfMfaTypesElementSchema>

export const SettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MfaTypes: v.intersect([
          ListOfMfaTypesElementSchema,
          v.pipe(v.any(), v.description('The supported MFA types.')),
        ]),
        SmsMessage: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The body of the SMS message.')),
        ]),
      }),
    ),
    v.description(
      'The settings of your MFA configuration for the backend of your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'Settings' }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const CreateBackendAuthMFAConfigSchema = v.pipe(
  v.pipe(
    v.object({
      MFAMode: v.intersect([
        MFAModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether MFA should be [ON, OFF, or OPTIONAL] for authentication in your Amplify project.',
          ),
        ),
      ]),
      Settings: v.optional(
        v.intersect([
          SettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configuration settings and methods for your Amplify app users to use MFA.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'CreateBackendAuthMFAConfig' }),
)

export type CreateBackendAuthMFAConfig = v.InferOutput<typeof CreateBackendAuthMFAConfigSchema>

export const OAuthGrantTypeSchema = v.pipe(
  v.picklist(['CODE', 'IMPLICIT']),
  v.metadata({ ref: 'OAuthGrantType' }),
)

export type OAuthGrantType = v.InferOutput<typeof OAuthGrantTypeSchema>

export const OAuthScopesElementSchema = v.pipe(
  v.picklist(['PHONE', 'EMAIL', 'OPENID', 'PROFILE', 'AWS_COGNITO_SIGNIN_USER_ADMIN']),
  v.metadata({ ref: 'OAuthScopesElement' }),
)

export type OAuthScopesElement = v.InferOutput<typeof OAuthScopesElementSchema>

export const ListOfOAuthScopesElementSchema = v.pipe(
  v.array(OAuthScopesElementSchema),
  v.metadata({ ref: 'ListOfOAuthScopesElement' }),
)

export type ListOfOAuthScopesElement = v.InferOutput<typeof ListOfOAuthScopesElementSchema>

export const ListOfStringSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'ListOf__string' }),
)

export type ListOfString = v.InferOutput<typeof ListOfStringSchema>

export const BackendAuthSocialProviderConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the client_id, which can be obtained from the third-party social federation provider.',
            ),
          ),
        ]),
        ClientSecret: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the client_secret, which can be obtained from third-party social federation providers.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes third-party social federation configurations for allowing your app users to sign in using OAuth.',
    ),
  ),
  v.metadata({ ref: 'BackendAuthSocialProviderConfig' }),
)

export type BackendAuthSocialProviderConfig = v.InferOutput<
  typeof BackendAuthSocialProviderConfigSchema
>

export const BackendAuthAppleProviderConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ClientId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the client_id (also called Services ID) that comes from Apple.',
            ),
          ),
        ]),
        KeyId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Describes the key_id that comes from Apple.')),
        ]),
        PrivateKey: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Describes the private_key that comes from Apple.')),
        ]),
        TeamId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Describes the team_id that comes from Apple.')),
        ]),
      }),
    ),
    v.description(
      'Describes Apple social federation configurations for allowing your app users to sign in using OAuth.',
    ),
  ),
  v.metadata({ ref: 'BackendAuthAppleProviderConfig' }),
)

export type BackendAuthAppleProviderConfig = v.InferOutput<
  typeof BackendAuthAppleProviderConfigSchema
>

export const SocialProviderSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Facebook: BackendAuthSocialProviderConfigSchema,
        Google: BackendAuthSocialProviderConfigSchema,
        LoginWithAmazon: BackendAuthSocialProviderConfigSchema,
        SignInWithApple: BackendAuthAppleProviderConfigSchema,
      }),
    ),
    v.description(
      'The settings for using the social identity providers for access to your Amplify app.',
    ),
  ),
  v.metadata({ ref: 'SocialProviderSettings' }),
)

export type SocialProviderSettings = v.InferOutput<typeof SocialProviderSettingsSchema>

export const CreateBackendAuthOAuthConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DomainPrefix: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The domain prefix for your Amplify app.')),
        ]),
      ),
      OAuthGrantType: v.intersect([
        OAuthGrantTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The OAuth grant type that you use to allow app users to authenticate from your Amplify app.',
          ),
        ),
      ]),
      OAuthScopes: v.intersect([
        ListOfOAuthScopesElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of OAuth-related flows used to allow your app users to authenticate from your Amplify app.',
          ),
        ),
      ]),
      RedirectSignInURIs: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('The redirected URI for signing in to your Amplify app.')),
      ]),
      RedirectSignOutURIs: v.intersect([
        ListOfStringSchema,
        v.pipe(
          v.any(),
          v.description('Redirect URLs that OAuth uses when a user signs out of an Amplify app.'),
        ),
      ]),
      SocialProviderSettings: v.optional(
        v.intersect([
          SocialProviderSettingsSchema,
          v.pipe(
            v.any(),
            v.description('The settings for using social providers to access your Amplify app.'),
          ),
        ]),
      ),
    }),
    v.description('Creates the OAuth configuration for your Amplify project.'),
  ),
  v.metadata({ ref: 'CreateBackendAuthOAuthConfig' }),
)

export type CreateBackendAuthOAuthConfig = v.InferOutput<typeof CreateBackendAuthOAuthConfigSchema>

export const AdditionalConstraintsElementSchema = v.pipe(
  v.picklist(['REQUIRE_DIGIT', 'REQUIRE_LOWERCASE', 'REQUIRE_SYMBOL', 'REQUIRE_UPPERCASE']),
  v.metadata({ ref: 'AdditionalConstraintsElement' }),
)

export type AdditionalConstraintsElement = v.InferOutput<typeof AdditionalConstraintsElementSchema>

export const ListOfAdditionalConstraintsElementSchema = v.pipe(
  v.array(AdditionalConstraintsElementSchema),
  v.metadata({ ref: 'ListOfAdditionalConstraintsElement' }),
)

export type ListOfAdditionalConstraintsElement = v.InferOutput<
  typeof ListOfAdditionalConstraintsElementSchema
>

export const CreateBackendAuthPasswordPolicyConfigSchema = v.pipe(
  v.pipe(
    v.object({
      AdditionalConstraints: v.optional(
        v.intersect([
          ListOfAdditionalConstraintsElementSchema,
          v.pipe(
            v.any(),
            v.description(
              'Additional constraints for the password used to access the backend of your Amplify project.',
            ),
          ),
        ]),
      ),
      MinimumLength: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum length of the password used to access the backend of your Amplify project.',
          ),
        ),
      ]),
    }),
    v.description('The password policy configuration for the backend to your Amplify project.'),
  ),
  v.metadata({ ref: 'CreateBackendAuthPasswordPolicyConfig' }),
)

export type CreateBackendAuthPasswordPolicyConfig = v.InferOutput<
  typeof CreateBackendAuthPasswordPolicyConfigSchema
>

export const RequiredSignUpAttributesElementSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'RequiredSignUpAttributesElement' }),
)

export type RequiredSignUpAttributesElement = v.InferOutput<
  typeof RequiredSignUpAttributesElementSchema
>

export const ListOfRequiredSignUpAttributesElementSchema = v.pipe(
  v.array(RequiredSignUpAttributesElementSchema),
  v.metadata({ ref: 'ListOfRequiredSignUpAttributesElement' }),
)

export type ListOfRequiredSignUpAttributesElement = v.InferOutput<
  typeof ListOfRequiredSignUpAttributesElementSchema
>

export const SignInMethodSchema = v.pipe(
  v.picklist(['EMAIL', 'EMAIL_AND_PHONE_NUMBER', 'PHONE_NUMBER', 'USERNAME']),
  v.metadata({ ref: 'SignInMethod' }),
)

export type SignInMethod = v.InferOutput<typeof SignInMethodSchema>

export const CreateBackendAuthVerificationMessageConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DeliveryMethod: v.intersect([
        DeliveryMethodSchema,
        v.pipe(v.any(), v.description('The type of verification message to send.')),
      ]),
      EmailSettings: v.optional(
        v.intersect([
          EmailSettingsSchema,
          v.pipe(v.any(), v.description('The settings for the email message.')),
        ]),
      ),
      SmsSettings: v.optional(
        v.intersect([
          SmsSettingsSchema,
          v.pipe(v.any(), v.description('The settings for the SMS message.')),
        ]),
      ),
    }),
    v.description(
      'Creates an email or SMS verification message for the auth resource configured for your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'CreateBackendAuthVerificationMessageConfig' }),
)

export type CreateBackendAuthVerificationMessageConfig = v.InferOutput<
  typeof CreateBackendAuthVerificationMessageConfigSchema
>

export const CreateBackendAuthUserPoolConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ForgotPassword: v.optional(
        v.intersect([
          CreateBackendAuthForgotPasswordConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '<b>(DEPRECATED)</b> Describes the forgotten password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
      ),
      Mfa: v.optional(
        v.intersect([
          CreateBackendAuthMFAConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
            ),
          ),
        ]),
      ),
      OAuth: v.optional(
        v.intersect([
          CreateBackendAuthOAuthConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
      ),
      PasswordPolicy: v.optional(
        v.intersect([
          CreateBackendAuthPasswordPolicyConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
      ),
      RequiredSignUpAttributes: v.intersect([
        ListOfRequiredSignUpAttributesElementSchema,
        v.pipe(
          v.any(),
          v.description('The required attributes to sign up new users in the user pool.'),
        ),
      ]),
      SignInMethod: v.intersect([
        SignInMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the sign-in methods that your Amplify app users use to log in using the Amazon Cognito user pool, configured as a part of your Amplify project.',
          ),
        ),
      ]),
      UserPoolName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Cognito user pool name.')),
      ]),
      VerificationMessage: v.optional(
        v.intersect([
          CreateBackendAuthVerificationMessageConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes the Amazon Cognito user pool configuration for the auth resource to be configured for your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'CreateBackendAuthUserPoolConfig' }),
)

export type CreateBackendAuthUserPoolConfig = v.InferOutput<
  typeof CreateBackendAuthUserPoolConfigSchema
>

export const CreateBackendConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackendConfigResponse' }),
)

export type CreateBackendConfigResponse = v.InferOutput<typeof CreateBackendConfigResponseSchema>

export const CreateBackendStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateBackendStorageResponse' }),
)

export type CreateBackendStorageResponse = v.InferOutput<typeof CreateBackendStorageResponseSchema>

export const AuthenticatedElementSchema = v.pipe(
  v.picklist(['READ', 'CREATE_AND_UPDATE', 'DELETE']),
  v.metadata({ ref: 'AuthenticatedElement' }),
)

export type AuthenticatedElement = v.InferOutput<typeof AuthenticatedElementSchema>

export const ListOfAuthenticatedElementSchema = v.pipe(
  v.array(AuthenticatedElementSchema),
  v.metadata({ ref: 'ListOfAuthenticatedElement' }),
)

export type ListOfAuthenticatedElement = v.InferOutput<typeof ListOfAuthenticatedElementSchema>

export const UnAuthenticatedElementSchema = v.pipe(
  v.picklist(['READ', 'CREATE_AND_UPDATE', 'DELETE']),
  v.metadata({ ref: 'UnAuthenticatedElement' }),
)

export type UnAuthenticatedElement = v.InferOutput<typeof UnAuthenticatedElementSchema>

export const ListOfUnAuthenticatedElementSchema = v.pipe(
  v.array(UnAuthenticatedElementSchema),
  v.metadata({ ref: 'ListOfUnAuthenticatedElement' }),
)

export type ListOfUnAuthenticatedElement = v.InferOutput<typeof ListOfUnAuthenticatedElementSchema>

export const BackendStoragePermissionsSchema = v.pipe(
  v.pipe(
    v.object({
      Authenticated: v.intersect([
        ListOfAuthenticatedElementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lists all authenticated user read, write, and delete permissions for your S3 bucket.',
          ),
        ),
      ]),
      UnAuthenticated: v.optional(
        v.intersect([
          ListOfUnAuthenticatedElementSchema,
          v.pipe(
            v.any(),
            v.description(
              'Lists all unauthenticated user read, write, and delete permissions for your S3 bucket.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes the read, write, and delete permissions users have against your storage S3 bucket.',
    ),
  ),
  v.metadata({ ref: 'BackendStoragePermissions' }),
)

export type BackendStoragePermissions = v.InferOutput<typeof BackendStoragePermissionsSchema>

export const ServiceNameSchema = v.pipe(v.literal('S3'), v.metadata({ ref: 'ServiceName' }))

export type ServiceName = v.InferOutput<typeof ServiceNameSchema>

export const CreateTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      ChallengeCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('One-time challenge code for authenticating into the Amplify Admin UI.'),
        ),
      ]),
      SessionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique ID provided when creating a new challenge token.')),
      ]),
      Ttl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The expiry time for the one-time generated token code.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateTokenResponse' }),
)

export type CreateTokenResponse = v.InferOutput<typeof CreateTokenResponseSchema>

export const DeleteBackendResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBackendResponse' }),
)

export type DeleteBackendResponse = v.InferOutput<typeof DeleteBackendResponseSchema>

export const DeleteBackendAPIResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBackendAPIResponse' }),
)

export type DeleteBackendAPIResponse = v.InferOutput<typeof DeleteBackendAPIResponseSchema>

export const DeleteBackendAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBackendAuthResponse' }),
)

export type DeleteBackendAuthResponse = v.InferOutput<typeof DeleteBackendAuthResponseSchema>

export const DeleteBackendStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteBackendStorageResponse' }),
)

export type DeleteBackendStorageResponse = v.InferOutput<typeof DeleteBackendStorageResponseSchema>

export const DeleteTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      IsSuccess: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether the request succeeded or failed.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteTokenResponse' }),
)

export type DeleteTokenResponse = v.InferOutput<typeof DeleteTokenResponseSchema>

export const GenerateBackendAPIModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GenerateBackendAPIModelsResponse' }),
)

export type GenerateBackendAPIModelsResponse = v.InferOutput<
  typeof GenerateBackendAPIModelsResponseSchema
>

export const GetBackendResponseSchema = v.pipe(
  v.partial(
    v.object({
      AmplifyFeatureFlags: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A stringified version of the cli.json file for your Amplify project.'),
        ),
      ]),
      AmplifyMetaConfig: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('A stringified version of the current configs for your Amplify project.'),
        ),
      ]),
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      AppName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the app.'))]),
      BackendEnvironmentList: v.intersect([
        ListOfStringSchema,
        v.pipe(v.any(), v.description('A list of backend environments in an array.')),
      ]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request failed, this is the returned error.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackendResponse' }),
)

export type GetBackendResponse = v.InferOutput<typeof GetBackendResponseSchema>

export const BackendAPIResourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionalAuthTypes: v.intersect([
          ListOfBackendAPIAuthTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Additional authentication methods used to interact with your data models.',
            ),
          ),
        ]),
        ApiName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The API name used to interact with the data model, configured as a part of your Amplify project.',
            ),
          ),
        ]),
        ConflictResolution: v.intersect([
          BackendAPIConflictResolutionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The conflict resolution strategy for your data stored in the data models.',
            ),
          ),
        ]),
        DefaultAuthType: v.intersect([
          BackendAPIAuthTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The default authentication type for interacting with the configured data models in your Amplify project.',
            ),
          ),
        ]),
        Service: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The service used to provision and interact with the data model.'),
          ),
        ]),
        TransformSchema: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The definition of the data model in the annotated transform of the GraphQL schema.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The resource config for the data model, configured as a part of the Amplify project.',
    ),
  ),
  v.metadata({ ref: 'BackendAPIResourceConfig' }),
)

export type BackendAPIResourceConfig = v.InferOutput<typeof BackendAPIResourceConfigSchema>

export const GetBackendAPIResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      ResourceConfig: v.intersect([
        BackendAPIResourceConfigSchema,
        v.pipe(v.any(), v.description('The resource configuration for this response object.')),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackendAPIResponse' }),
)

export type GetBackendAPIResponse = v.InferOutput<typeof GetBackendAPIResponseSchema>

export const StatusSchema = v.pipe(v.picklist(['LATEST', 'STALE']), v.metadata({ ref: 'Status' }))

export type Status = v.InferOutput<typeof StatusSchema>

export const GetBackendAPIModelsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Models: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Stringified JSON of the datastore model.')),
      ]),
      Status: v.intersect([
        StatusSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
      ModelIntrospectionSchema: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Stringified JSON of the model introspection schema for an existing backend API resource.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackendAPIModelsResponse' }),
)

export type GetBackendAPIModelsResponse = v.InferOutput<typeof GetBackendAPIModelsResponseSchema>

export const CreateBackendAuthResourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      AuthResources: v.intersect([
        AuthResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines whether you want to configure only authentication or both authentication and authorization settings.',
          ),
        ),
      ]),
      IdentityPoolConfigs: v.optional(
        v.intersect([
          CreateBackendAuthIdentityPoolConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
        ]),
      ),
      Service: v.intersect([
        ServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the service name to use when configuring an authentication resource in your Amplify project.',
          ),
        ),
      ]),
      UserPoolConfigs: v.intersect([
        CreateBackendAuthUserPoolConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
          ),
        ),
      ]),
    }),
    v.description(
      'Defines the resource configuration when creating an auth resource in your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'CreateBackendAuthResourceConfig' }),
)

export type CreateBackendAuthResourceConfig = v.InferOutput<
  typeof CreateBackendAuthResourceConfigSchema
>

export const GetBackendAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      ResourceConfig: v.intersect([
        CreateBackendAuthResourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The resource configuration for authorization requests to the backend of your Amplify project.',
          ),
        ),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackendAuthResponse' }),
)

export type GetBackendAuthResponse = v.InferOutput<typeof GetBackendAuthResponseSchema>

export const GetBackendJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      CreateTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time when the job was created.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
      UpdateTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time when the job was last updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackendJobResponse' }),
)

export type GetBackendJobResponse = v.InferOutput<typeof GetBackendJobResponseSchema>

export const GetBackendStorageResourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      BucketName: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the S3 bucket.'))]),
      ),
      Imported: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Returns True if the storage resource has been imported.')),
      ]),
      Permissions: v.optional(
        v.intersect([
          BackendStoragePermissionsSchema,
          v.pipe(
            v.any(),
            v.description('The authorization configuration for the storage S3 bucket.'),
          ),
        ]),
      ),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the storage service.')),
      ]),
    }),
    v.description('The details for a backend storage resource.'),
  ),
  v.metadata({ ref: 'GetBackendStorageResourceConfig' }),
)

export type GetBackendStorageResourceConfig = v.InferOutput<
  typeof GetBackendStorageResourceConfigSchema
>

export const GetBackendStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      ResourceConfig: v.intersect([
        GetBackendStorageResourceConfigSchema,
        v.pipe(
          v.any(),
          v.description('The resource configuration for the backend storage resource.'),
        ),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the storage resource.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetBackendStorageResponse' }),
)

export type GetBackendStorageResponse = v.InferOutput<typeof GetBackendStorageResponseSchema>

export const GetTokenResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      ChallengeCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The one-time challenge code for authenticating into the Amplify Admin UI.',
          ),
        ),
      ]),
      SessionId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique ID provided when creating a new challenge token.')),
      ]),
      Ttl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The expiry time for the one-time generated token code.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetTokenResponse' }),
)

export type GetTokenResponse = v.InferOutput<typeof GetTokenResponseSchema>

export const ImportBackendAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ImportBackendAuthResponse' }),
)

export type ImportBackendAuthResponse = v.InferOutput<typeof ImportBackendAuthResponseSchema>

export const ImportBackendStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ImportBackendStorageResponse' }),
)

export type ImportBackendStorageResponse = v.InferOutput<typeof ImportBackendStorageResponseSchema>

export const BackendJobRespObjSchema = v.pipe(
  v.pipe(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      CreateTime: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The time when the job was created.')),
        ]),
      ),
      Error: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
        ]),
      ),
      JobId: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      ),
      Operation: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the operation.'))]),
      ),
      Status: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The current status of the request.')),
        ]),
      ),
      UpdateTime: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The time when the job was last updated.')),
        ]),
      ),
    }),
    v.description('The response object for this operation.'),
  ),
  v.metadata({ ref: 'BackendJobRespObj' }),
)

export type BackendJobRespObj = v.InferOutput<typeof BackendJobRespObjSchema>

export const ListOfBackendJobRespObjSchema = v.pipe(
  v.array(BackendJobRespObjSchema),
  v.metadata({ ref: 'ListOfBackendJobRespObj' }),
)

export type ListOfBackendJobRespObj = v.InferOutput<typeof ListOfBackendJobRespObjSchema>

export const ListBackendJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Jobs: v.intersect([
        ListOfBackendJobRespObjSchema,
        v.pipe(v.any(), v.description('An array of jobs and their properties.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The token for the next set of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListBackendJobsResponse' }),
)

export type ListBackendJobsResponse = v.InferOutput<typeof ListBackendJobsResponseSchema>

export const S3BucketInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreationDate: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The creation date of the S3 bucket.')),
        ]),
        Name: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the S3 bucket.')),
        ]),
      }),
    ),
    v.description('Describes the metadata of the S3 bucket.'),
  ),
  v.metadata({ ref: 'S3BucketInfo' }),
)

export type S3BucketInfo = v.InferOutput<typeof S3BucketInfoSchema>

export const ListOfS3BucketInfoSchema = v.pipe(
  v.array(S3BucketInfoSchema),
  v.metadata({ ref: 'ListOfS3BucketInfo' }),
)

export type ListOfS3BucketInfo = v.InferOutput<typeof ListOfS3BucketInfoSchema>

export const ListS3BucketsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Buckets: v.intersect([
        ListOfS3BucketInfoSchema,
        v.pipe(v.any(), v.description('The list of S3 buckets.')),
      ]),
      NextToken: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListS3BucketsResponse' }),
)

export type ListS3BucketsResponse = v.InferOutput<typeof ListS3BucketsResponseSchema>

export const RemoveAllBackendsResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveAllBackendsResponse' }),
)

export type RemoveAllBackendsResponse = v.InferOutput<typeof RemoveAllBackendsResponseSchema>

export const RemoveBackendConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'RemoveBackendConfigResponse' }),
)

export type RemoveBackendConfigResponse = v.InferOutput<typeof RemoveBackendConfigResponseSchema>

export const UpdateBackendAPIResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBackendAPIResponse' }),
)

export type UpdateBackendAPIResponse = v.InferOutput<typeof UpdateBackendAPIResponseSchema>

export const UpdateBackendAuthResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBackendAuthResponse' }),
)

export type UpdateBackendAuthResponse = v.InferOutput<typeof UpdateBackendAuthResponseSchema>

export const UpdateBackendAuthIdentityPoolConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UnauthenticatedLogin: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean value that can be set to allow or disallow guest-level authorization into your Amplify app.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
    ),
  ),
  v.metadata({ ref: 'UpdateBackendAuthIdentityPoolConfig' }),
)

export type UpdateBackendAuthIdentityPoolConfig = v.InferOutput<
  typeof UpdateBackendAuthIdentityPoolConfigSchema
>

export const UpdateBackendAuthForgotPasswordConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeliveryMethod: v.intersect([
          DeliveryMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              '<b>(DEPRECATED)</b> Describes which mode to use (either SMS or email) to deliver messages to app users that want to recover their password.',
            ),
          ),
        ]),
        EmailSettings: v.intersect([
          EmailSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<b>(DEPRECATED)</b> The configuration for the email sent when an app user forgets their password.',
            ),
          ),
        ]),
        SmsSettings: v.intersect([
          SmsSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<b>(DEPRECATED)</b> The configuration for the SMS message sent when an Amplify app user forgets their password.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<b>(DEPRECATED)</b> Describes the forgot password policy for authenticating into the Amplify app.',
    ),
  ),
  v.metadata({ ref: 'UpdateBackendAuthForgotPasswordConfig' }),
)

export type UpdateBackendAuthForgotPasswordConfig = v.InferOutput<
  typeof UpdateBackendAuthForgotPasswordConfigSchema
>

export const UpdateBackendAuthMFAConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MFAMode: v.intersect([
          MFAModeSchema,
          v.pipe(v.any(), v.description('The MFA mode for the backend of your Amplify project.')),
        ]),
        Settings: v.intersect([
          SettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The settings of your MFA configuration for the backend of your Amplify project.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Updates the multi-factor authentication (MFA) configuration for the backend of your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'UpdateBackendAuthMFAConfig' }),
)

export type UpdateBackendAuthMFAConfig = v.InferOutput<typeof UpdateBackendAuthMFAConfigSchema>

export const UpdateBackendAuthOAuthConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DomainPrefix: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Cognito domain prefix used to create a hosted UI for authentication.',
            ),
          ),
        ]),
        OAuthGrantType: v.intersect([
          OAuthGrantTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The OAuth grant type to allow app users to authenticate from your Amplify app.',
            ),
          ),
        ]),
        OAuthScopes: v.intersect([
          ListOfOAuthScopesElementSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of OAuth-related flows that can allow users to authenticate from your Amplify app.',
            ),
          ),
        ]),
        RedirectSignInURIs: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description('Redirect URLs that OAuth uses when a user signs in to an Amplify app.'),
          ),
        ]),
        RedirectSignOutURIs: v.intersect([
          ListOfStringSchema,
          v.pipe(
            v.any(),
            v.description('Redirect URLs that OAuth uses when a user signs out of an Amplify app.'),
          ),
        ]),
        SocialProviderSettings: v.intersect([
          SocialProviderSettingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes third-party social federation configurations for allowing your users to sign in with OAuth.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The OAuth configurations for authenticating users into your Amplify app.'),
  ),
  v.metadata({ ref: 'UpdateBackendAuthOAuthConfig' }),
)

export type UpdateBackendAuthOAuthConfig = v.InferOutput<typeof UpdateBackendAuthOAuthConfigSchema>

export const UpdateBackendAuthPasswordPolicyConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdditionalConstraints: v.intersect([
          ListOfAdditionalConstraintsElementSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes additional constraints on password requirements to sign in to the auth resource, configured as a part of your Amplify project.',
            ),
          ),
        ]),
        MinimumLength: v.intersect([
          DoubleSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the minimum length of the password required to sign in to the auth resource, configured as a part of your Amplify project.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the password policy for your Amazon Cognito user pool configured as a part of your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'UpdateBackendAuthPasswordPolicyConfig' }),
)

export type UpdateBackendAuthPasswordPolicyConfig = v.InferOutput<
  typeof UpdateBackendAuthPasswordPolicyConfigSchema
>

export const UpdateBackendAuthVerificationMessageConfigSchema = v.pipe(
  v.pipe(
    v.object({
      DeliveryMethod: v.intersect([
        DeliveryMethodSchema,
        v.pipe(v.any(), v.description('The type of verification message to send.')),
      ]),
      EmailSettings: v.optional(
        v.intersect([
          EmailSettingsSchema,
          v.pipe(v.any(), v.description('The settings for the email message.')),
        ]),
      ),
      SmsSettings: v.optional(
        v.intersect([
          SmsSettingsSchema,
          v.pipe(v.any(), v.description('The settings for the SMS message.')),
        ]),
      ),
    }),
    v.description(
      'Updates the configuration of the email or SMS message for the auth resource configured for your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'UpdateBackendAuthVerificationMessageConfig' }),
)

export type UpdateBackendAuthVerificationMessageConfig = v.InferOutput<
  typeof UpdateBackendAuthVerificationMessageConfigSchema
>

export const UpdateBackendAuthUserPoolConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ForgotPassword: v.intersect([
          UpdateBackendAuthForgotPasswordConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '<b>(DEPRECATED)</b> Describes the forgot password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
        Mfa: v.intersect([
          UpdateBackendAuthMFAConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether to apply multi-factor authentication policies for your Amazon Cognito user pool configured as a part of your Amplify project.',
            ),
          ),
        ]),
        OAuth: v.intersect([
          UpdateBackendAuthOAuthConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the OAuth policy and rules for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
        PasswordPolicy: v.intersect([
          UpdateBackendAuthPasswordPolicyConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the password policy for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
        VerificationMessage: v.intersect([
          UpdateBackendAuthVerificationMessageConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the email or SMS verification message for your Amazon Cognito user pool, configured as a part of your Amplify project.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the Amazon Cognito user pool configuration for the authorization resource to be configured for your Amplify project on an update.',
    ),
  ),
  v.metadata({ ref: 'UpdateBackendAuthUserPoolConfig' }),
)

export type UpdateBackendAuthUserPoolConfig = v.InferOutput<
  typeof UpdateBackendAuthUserPoolConfigSchema
>

export const LoginAuthConfigReqObjSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AwsCognitoIdentityPoolId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Cognito identity pool ID used for the Amplify Admin UI login authorization.',
            ),
          ),
        ]),
        AwsCognitoRegion: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The AWS Region for the Amplify Admin UI login.')),
        ]),
        AwsUserPoolsId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Cognito user pool ID used for Amplify Admin UI login authentication.',
            ),
          ),
        ]),
        AwsUserPoolsWebClientId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The web client ID for the Amazon Cognito user pools.')),
        ]),
      }),
    ),
    v.description('The request object for this operation.'),
  ),
  v.metadata({ ref: 'LoginAuthConfigReqObj' }),
)

export type LoginAuthConfigReqObj = v.InferOutput<typeof LoginAuthConfigReqObjSchema>

export const UpdateBackendConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendManagerAppId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The app ID for the backend manager.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      LoginAuthConfig: v.intersect([
        LoginAuthConfigReqObjSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the Amazon Cognito configurations for the Admin UI auth resource to log in with.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBackendConfigResponse' }),
)

export type UpdateBackendConfigResponse = v.InferOutput<typeof UpdateBackendConfigResponseSchema>

export const UpdateBackendJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      CreateTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time when the job was created.')),
      ]),
      Error: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('If the request fails, this error is returned.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Operation: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the operation.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
      UpdateTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The time when the job was last updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBackendJobResponse' }),
)

export type UpdateBackendJobResponse = v.InferOutput<typeof UpdateBackendJobResponseSchema>

export const UpdateBackendStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The current status of the request.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateBackendStorageResponse' }),
)

export type UpdateBackendStorageResponse = v.InferOutput<typeof UpdateBackendStorageResponseSchema>

export const CloneBackendRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TargetEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the destination backend environment to be created.'),
        ),
      ]),
    }),
    v.description('The request body for CloneBackend.'),
  ),
  v.metadata({ ref: 'CloneBackendRequest' }),
)

export type CloneBackendRequest = v.InferOutput<typeof CloneBackendRequestSchema>

export const CreateBackendAPIRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      ResourceConfig: v.intersect([
        BackendAPIResourceConfigSchema,
        v.pipe(v.any(), v.description('The resource configuration for this request.')),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for CreateBackendAPI.'),
  ),
  v.metadata({ ref: 'CreateBackendAPIRequest' }),
)

export type CreateBackendAPIRequest = v.InferOutput<typeof CreateBackendAPIRequestSchema>

export const CreateBackendAuthRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      ResourceConfig: v.intersect([
        CreateBackendAuthResourceConfigSchema,
        v.pipe(v.any(), v.description('The resource configuration for this request object.')),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for CreateBackendAuth.'),
  ),
  v.metadata({ ref: 'CreateBackendAuthRequest' }),
)

export type CreateBackendAuthRequest = v.InferOutput<typeof CreateBackendAuthRequestSchema>

export const CreateBackendConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackendManagerAppId: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The app ID for the backend manager.')),
        ]),
      }),
    ),
    v.description('The request body for CreateBackendConfig.'),
  ),
  v.metadata({ ref: 'CreateBackendConfigRequest' }),
)

export type CreateBackendConfigRequest = v.InferOutput<typeof CreateBackendConfigRequestSchema>

export const ResourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Defines the resource configuration for the data model in your Amplify project.'),
  ),
  v.metadata({ ref: 'ResourceConfig' }),
)

export type ResourceConfig = v.InferOutput<typeof ResourceConfigSchema>

export const CreateBackendRequestSchema = v.pipe(
  v.pipe(
    v.object({
      AppId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The app ID.'))]),
      AppName: v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the app.'))]),
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      ResourceConfig: v.optional(
        v.intersect([
          ResourceConfigSchema,
          v.pipe(v.any(), v.description('The resource configuration for creating a backend.')),
        ]),
      ),
      ResourceName: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the resource.'))]),
      ),
    }),
    v.description('The request body for CreateBackend.'),
  ),
  v.metadata({ ref: 'CreateBackendRequest' }),
)

export type CreateBackendRequest = v.InferOutput<typeof CreateBackendRequestSchema>

export const CreateBackendStorageResourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      BucketName: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the S3 bucket.'))]),
      ),
      Permissions: v.intersect([
        BackendStoragePermissionsSchema,
        v.pipe(
          v.any(),
          v.description('The authorization configuration for the storage S3 bucket.'),
        ),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the storage service.')),
      ]),
    }),
    v.description('The resource configuration for creating backend storage.'),
  ),
  v.metadata({ ref: 'CreateBackendStorageResourceConfig' }),
)

export type CreateBackendStorageResourceConfig = v.InferOutput<
  typeof CreateBackendStorageResourceConfigSchema
>

export const CreateBackendStorageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BackendEnvironmentName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the backend environment.')),
      ]),
      ResourceConfig: v.intersect([
        CreateBackendStorageResourceConfigSchema,
        v.pipe(v.any(), v.description('The resource configuration for creating backend storage.')),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the storage resource.')),
      ]),
    }),
    v.description('The request body for CreateBackendStorage.'),
  ),
  v.metadata({ ref: 'CreateBackendStorageRequest' }),
)

export type CreateBackendStorageRequest = v.InferOutput<typeof CreateBackendStorageRequestSchema>

export const CreateTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateTokenRequest' }),
)

export type CreateTokenRequest = v.InferOutput<typeof CreateTokenRequestSchema>

export const DeleteBackendAPIRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceConfig: v.optional(
        v.intersect([
          BackendAPIResourceConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines the resource configuration for the data model in your Amplify project.',
            ),
          ),
        ]),
      ),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for DeleteBackendAPI.'),
  ),
  v.metadata({ ref: 'DeleteBackendAPIRequest' }),
)

export type DeleteBackendAPIRequest = v.InferOutput<typeof DeleteBackendAPIRequestSchema>

export const DeleteBackendAuthRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for DeleteBackendAuth.'),
  ),
  v.metadata({ ref: 'DeleteBackendAuthRequest' }),
)

export type DeleteBackendAuthRequest = v.InferOutput<typeof DeleteBackendAuthRequestSchema>

export const DeleteBackendRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteBackendRequest' }),
)

export type DeleteBackendRequest = v.InferOutput<typeof DeleteBackendRequestSchema>

export const DeleteBackendStorageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the storage resource.')),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the storage service.')),
      ]),
    }),
    v.description('The request body for DeleteBackendStorage.'),
  ),
  v.metadata({ ref: 'DeleteBackendStorageRequest' }),
)

export type DeleteBackendStorageRequest = v.InferOutput<typeof DeleteBackendStorageRequestSchema>

export const DeleteTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteTokenRequest' }),
)

export type DeleteTokenRequest = v.InferOutput<typeof DeleteTokenRequestSchema>

export const GenerateBackendAPIModelsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for GenerateBackendAPIModels.'),
  ),
  v.metadata({ ref: 'GenerateBackendAPIModelsRequest' }),
)

export type GenerateBackendAPIModelsRequest = v.InferOutput<
  typeof GenerateBackendAPIModelsRequestSchema
>

export const GetBackendAPIModelsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for GetBackendAPIModels.'),
  ),
  v.metadata({ ref: 'GetBackendAPIModelsRequest' }),
)

export type GetBackendAPIModelsRequest = v.InferOutput<typeof GetBackendAPIModelsRequestSchema>

export const GetBackendAPIRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceConfig: v.optional(
        v.intersect([
          BackendAPIResourceConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines the resource configuration for the data model in your Amplify project.',
            ),
          ),
        ]),
      ),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for GetBackendAPI.'),
  ),
  v.metadata({ ref: 'GetBackendAPIRequest' }),
)

export type GetBackendAPIRequest = v.InferOutput<typeof GetBackendAPIRequestSchema>

export const GetBackendAuthRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for GetBackendAuth.'),
  ),
  v.metadata({ ref: 'GetBackendAuthRequest' }),
)

export type GetBackendAuthRequest = v.InferOutput<typeof GetBackendAuthRequestSchema>

export const GetBackendJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetBackendJobRequest' }),
)

export type GetBackendJobRequest = v.InferOutput<typeof GetBackendJobRequestSchema>

export const GetBackendRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackendEnvironmentName: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The name of the backend environment.')),
        ]),
      }),
    ),
    v.description('The request body for GetBackend.'),
  ),
  v.metadata({ ref: 'GetBackendRequest' }),
)

export type GetBackendRequest = v.InferOutput<typeof GetBackendRequestSchema>

export const GetBackendStorageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the storage resource.')),
      ]),
    }),
    v.description('The request body for GetBackendStorage.'),
  ),
  v.metadata({ ref: 'GetBackendStorageRequest' }),
)

export type GetBackendStorageRequest = v.InferOutput<typeof GetBackendStorageRequestSchema>

export const GetTokenRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetTokenRequest' }),
)

export type GetTokenRequest = v.InferOutput<typeof GetTokenRequestSchema>

export const ImportBackendAuthRequestSchema = v.pipe(
  v.pipe(
    v.object({
      IdentityPoolId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
        ]),
      ),
      NativeClientId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Cognito native client.')),
      ]),
      UserPoolId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Cognito user pool.')),
      ]),
      WebClientId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the Amazon Cognito web client.')),
      ]),
    }),
    v.description('The request body for ImportBackendAuth.'),
  ),
  v.metadata({ ref: 'ImportBackendAuthRequest' }),
)

export type ImportBackendAuthRequest = v.InferOutput<typeof ImportBackendAuthRequestSchema>

export const ImportBackendStorageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BucketName: v.optional(
        v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of the S3 bucket.'))]),
      ),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the storage service.')),
      ]),
    }),
    v.description('The request body for ImportBackendStorage.'),
  ),
  v.metadata({ ref: 'ImportBackendStorageRequest' }),
)

export type ImportBackendStorageRequest = v.InferOutput<typeof ImportBackendStorageRequestSchema>

export const IntegerMin1Max25Schema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: '__integerMin1Max25' }),
)

export type IntegerMin1Max25 = v.InferOutput<typeof IntegerMin1Max25Schema>

export const ListBackendJobsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JobId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID for the job.'))]),
        MaxResults: v.intersect([
          IntegerMin1Max25Schema,
          v.pipe(
            v.any(),
            v.description('The maximum number of results that you want in the response.'),
          ),
        ]),
        NextToken: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The token for the next set of results.')),
        ]),
        Operation: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list of response objects to include only those with the specified operation name.',
            ),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list of response objects to include only those with the specified status.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The request body for ListBackendJobs.'),
  ),
  v.metadata({ ref: 'ListBackendJobsRequest' }),
)

export type ListBackendJobsRequest = v.InferOutput<typeof ListBackendJobsRequestSchema>

export const ListS3BucketsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NextToken: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('Reserved for future use.')),
        ]),
      }),
    ),
    v.description('The request body for S3Buckets.'),
  ),
  v.metadata({ ref: 'ListS3BucketsRequest' }),
)

export type ListS3BucketsRequest = v.InferOutput<typeof ListS3BucketsRequestSchema>

export const RemoveAllBackendsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CleanAmplifyApp: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('Cleans up the Amplify Console app if this value is set to true.'),
          ),
        ]),
      }),
    ),
    v.description('The request body for RemoveAllBackends.'),
  ),
  v.metadata({ ref: 'RemoveAllBackendsRequest' }),
)

export type RemoveAllBackendsRequest = v.InferOutput<typeof RemoveAllBackendsRequestSchema>

export const RemoveBackendConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveBackendConfigRequest' }),
)

export type RemoveBackendConfigRequest = v.InferOutput<typeof RemoveBackendConfigRequestSchema>

export const UpdateBackendAPIRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceConfig: v.optional(
        v.intersect([
          BackendAPIResourceConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines the resource configuration for the data model in your Amplify project.',
            ),
          ),
        ]),
      ),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for UpdateBackendAPI.'),
  ),
  v.metadata({ ref: 'UpdateBackendAPIRequest' }),
)

export type UpdateBackendAPIRequest = v.InferOutput<typeof UpdateBackendAPIRequestSchema>

export const UpdateBackendAuthResourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      AuthResources: v.intersect([
        AuthResourcesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the service name to use when configuring an authentication resource in your Amplify project.',
          ),
        ),
      ]),
      IdentityPoolConfigs: v.optional(
        v.intersect([
          UpdateBackendAuthIdentityPoolConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the authorization configuration for the Amazon Cognito identity pool, provisioned as a part of your auth resource in the Amplify project.',
            ),
          ),
        ]),
      ),
      Service: v.intersect([
        ServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the service name to use when configuring an authentication resource in your Amplify project.',
          ),
        ),
      ]),
      UserPoolConfigs: v.intersect([
        UpdateBackendAuthUserPoolConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the authentication configuration for the Amazon Cognito user pool, provisioned as a part of your auth resource in the Amplify project.',
          ),
        ),
      ]),
    }),
    v.description(
      'Defines the resource configuration when updating an authentication resource in your Amplify project.',
    ),
  ),
  v.metadata({ ref: 'UpdateBackendAuthResourceConfig' }),
)

export type UpdateBackendAuthResourceConfig = v.InferOutput<
  typeof UpdateBackendAuthResourceConfigSchema
>

export const UpdateBackendAuthRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceConfig: v.intersect([
        UpdateBackendAuthResourceConfigSchema,
        v.pipe(v.any(), v.description('The resource configuration for this request object.')),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of this resource.')),
      ]),
    }),
    v.description('The request body for UpdateBackendAuth.'),
  ),
  v.metadata({ ref: 'UpdateBackendAuthRequest' }),
)

export type UpdateBackendAuthRequest = v.InferOutput<typeof UpdateBackendAuthRequestSchema>

export const UpdateBackendConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LoginAuthConfig: v.intersect([
          LoginAuthConfigReqObjSchema,
          v.pipe(
            v.any(),
            v.description('Describes the Amazon Cognito configuration for Admin UI access.'),
          ),
        ]),
      }),
    ),
    v.description('The request body for UpdateBackendConfig.'),
  ),
  v.metadata({ ref: 'UpdateBackendConfigRequest' }),
)

export type UpdateBackendConfigRequest = v.InferOutput<typeof UpdateBackendConfigRequestSchema>

export const UpdateBackendJobRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Operation: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list of response objects to include only those with the specified operation name.',
            ),
          ),
        ]),
        Status: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list of response objects to include only those with the specified status.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The request body for GetBackendJob.'),
  ),
  v.metadata({ ref: 'UpdateBackendJobRequest' }),
)

export type UpdateBackendJobRequest = v.InferOutput<typeof UpdateBackendJobRequestSchema>

export const UpdateBackendStorageResourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Permissions: v.intersect([
        BackendStoragePermissionsSchema,
        v.pipe(
          v.any(),
          v.description('The authorization configuration for the storage S3 bucket.'),
        ),
      ]),
      ServiceName: v.intersect([
        ServiceNameSchema,
        v.pipe(v.any(), v.description('The name of the storage service.')),
      ]),
    }),
    v.description('The resource configuration for updating backend storage.'),
  ),
  v.metadata({ ref: 'UpdateBackendStorageResourceConfig' }),
)

export type UpdateBackendStorageResourceConfig = v.InferOutput<
  typeof UpdateBackendStorageResourceConfigSchema
>

export const UpdateBackendStorageRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceConfig: v.intersect([
        UpdateBackendStorageResourceConfigSchema,
        v.pipe(v.any(), v.description('The resource configuration for updating backend storage.')),
      ]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the storage resource.')),
      ]),
    }),
    v.description('The request body for UpdateBackendStorage.'),
  ),
  v.metadata({ ref: 'UpdateBackendStorageRequest' }),
)

export type UpdateBackendStorageRequest = v.InferOutput<typeof UpdateBackendStorageRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
