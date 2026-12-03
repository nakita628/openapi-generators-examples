import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2InheritanceSchema,
  GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema,
  GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
  GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2SpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2TenantSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema,
  GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema,
  GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema,
  GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema,
  GoogleIamV1GetPolicyOptionsSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2AccountsMfaEnrollmentFinalize: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'displayName?': type('string').describe(
          'Display name which is entered by users to distinguish between different second factors with same type or different type.',
        ),
        'idToken?': type('string').describe('Required. ID token.'),
        'phoneVerificationInfo?':
          GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.describe(
            'Verification info to authorize sending an SMS for phone verification.',
          ),
        'tenantId?': type('string').describe(
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        ),
        'totpVerificationInfo?':
          GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema.describe(
            'Verification information for TOTP.',
          ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentStart: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'idToken?': type('string').describe("Required. User's ID token."),
        'phoneEnrollmentInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.describe(
          'Verification info to authorize sending an SMS for phone verification.',
        ),
        'tenantId?': type('string').describe(
          'The ID of the Identity Platform tenant that the user enrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        ),
        'totpEnrollmentInfo?':
          GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema.describe(
            'Sign-in info specific to TOTP auth.',
          ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaEnrollmentWithdraw: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'idToken?': type('string').describe("Required. User's ID token."),
        'mfaEnrollmentId?': type('string').describe(
          'Required. MFA enrollment id from a current MFA enrollment.',
        ),
        'tenantId?': type('string').describe(
          'The ID of the Identity Platform tenant that the user unenrolling MFA belongs to. If not set, the user belongs to the default Identity Platform project.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInFinalize: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'mfaEnrollmentId?': type('string').describe(
          "The MFA enrollment ID from the user's list of current MFA enrollments.",
        ),
        'mfaPendingCredential?': type('string').describe(
          'Required. Pending credential from first factor sign-in.',
        ),
        'phoneVerificationInfo?':
          GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema.describe(
            'Proof of completion of the SMS based MFA challenge.',
          ),
        'tenantId?': type('string').describe(
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
        'totpVerificationInfo?':
          GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema.describe(
            'Proof of completion of the TOTP based MFA challenge.',
          ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsMfaSignInStart: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'mfaEnrollmentId?': type('string').describe(
          "Required. MFA enrollment id from the user's list of current MFA enrollments.",
        ),
        'mfaPendingCredential?': type('string').describe(
          'Required. Pending credential from first factor sign-in.',
        ),
        'phoneSignInInfo?': GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema.describe(
          'Verification info to authorize sending an SMS for phone verification.',
        ),
        'tenantId?': type('string').describe(
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentFinalize: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'authenticatorRegistrationResponse?':
          GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema.describe(
            'Optional. The registration object from the authenticator.',
          ),
        'idToken?': type('string').describe('Required. The GCIP ID token of the signed-in user'),
        'tenantId?': type('string').describe(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeyEnrollmentStart: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'idToken?': type('string').describe('Required. The GCIP ID token of the signed-in user'),
        'tenantId?': type('string').describe(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInFinalize: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'authenticatorAuthenticationResponse?':
          GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema.describe(
            'Required. The authentication response object from the authenticator.',
          ),
        'sessionId?': type('string').describe(
          'Optional. The session ID that was passed into StartPasskeySignIn, if any.',
        ),
        'tenantId?': type('string').describe(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsPasskeySignInStart: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'sessionId?': type('string').describe(
          'Optional. The developer can bind their own concept of a user session to this flow.',
        ),
        'tenantId?': type('string').describe(
          'Optional. The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AccountsRevokeToken: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'idToken?': type('string').describe(
          'Required. A valid Identity Platform ID token to link the account. If there was a successful token revocation request on the account and no tokens are generated after the revocation, the duplicate requests will be ignored and returned immediately.',
        ),
        'providerId?': type('string').describe(
          'Required. The idp provider for the token. Currently only supports Apple Idp. The format should be "apple.com".',
        ),
        'redirectUri?': type('string').describe(
          'The redirect URI provided in the initial authorization request made by the client to the IDP. The URI must use the HTTPS protocol, include a domain name, and can’t contain an IP address or localhost. Required if token_type is CODE.',
        ),
        'tenantId?': type('string').describe(
          'The ID of the Identity Platform tenant the user is signing in to. If not set, the user will sign in to the default Identity Platform project.',
        ),
        'token?': type('string').describe(
          'Required. The token to be revoked. If an authorization_code is passed in, the API will first exchange the code for access token and then revoke the token exchanged.',
        ),
        'tokenType?': type(
          "'TOKEN_TYPE_UNSPECIFIED' | 'REFRESH_TOKEN' | 'ACCESS_TOKEN' | 'CODE'",
        ).describe('Required. The type of the token to be revoked.'),
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DefaultSupportedIdps: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2RecaptchaConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'clientType?':
          "'CLIENT_TYPE_UNSPECIFIED' | 'CLIENT_TYPE_WEB' | 'CLIENT_TYPE_ANDROID' | 'CLIENT_TYPE_IOS'",
        'tenantId?': 'string',
        'version?': "'RECAPTCHA_VERSION_UNSPECIFIED' | 'RECAPTCHA_ENTERPRISE'",
      }),
    )
    .output(GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'clientId?': type('string').describe('The client id of an OAuth client.'),
        'clientSecret?': type('string').describe(
          'The client secret of the OAuth client, to enable OIDC code flow.',
        ),
        'displayName?': type('string').describe("The config's display name set by developers."),
        'enabled?': type('boolean').describe(
          'True if allows the user to sign in with the provider.',
        ),
        'issuer?': type('string').describe('For OIDC Idps, the issuer identifier.'),
        'responseType?': GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.describe(
          'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentDefaultSupportedIdpConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentDefaultSupportedIdpConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'idpId?': 'string',
        'appleSignInConfig?': GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema.describe(
          'Additional config for Apple-based projects.',
        ),
        'clientId?': type('string').describe('OAuth client ID.'),
        'clientSecret?': type('string').describe('OAuth client secret.'),
        'enabled?': type('boolean').describe(
          'True if allows the user to sign in with the provider.',
        ),
        'name?': type('string').describe(
          'The name of the DefaultSupportedIdpConfig resource, for example: "projects/my-awesome-project/defaultSupportedIdpConfigs/google.com"',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentInboundSamlConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentInboundSamlConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'inboundSamlConfigId?': 'string',
        'displayName?': type('string').describe("The config's display name set by developers."),
        'enabled?': type('boolean').describe(
          'True if allows the user to sign in with the provider.',
        ),
        'idpConfig?': GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema.describe(
          'The SAML IdP (Identity Provider) configuration when the project acts as the relying party.',
        ),
        'name?': type('string').describe(
          "The name of the InboundSamlConfig resource, for example: 'projects/my-awesome-project/inboundSamlConfigs/my-config-id'. Ignored during create requests.",
        ),
        'spConfig?': GoogleCloudIdentitytoolkitAdminV2SpConfigSchema.describe(
          'The SAML SP (Service Provider) configuration when the project acts as the relying party to receive and accept an authentication assertion issued by a SAML identity provider.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentOauthIdpConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentOauthIdpConfigs: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'oauthIdpConfigId?': 'string',
        'clientId?': type('string').describe('The client id of an OAuth client.'),
        'clientSecret?': type('string').describe(
          'The client secret of the OAuth client, to enable OIDC code flow.',
        ),
        'displayName?': type('string').describe("The config's display name set by developers."),
        'enabled?': type('boolean').describe(
          'True if allows the user to sign in with the provider.',
        ),
        'issuer?': type('string').describe('For OIDC Idps, the issuer identifier.'),
        'name?': type('string').describe(
          "The name of the OAuthIdpConfig resource, for example: 'projects/my-awesome-project/oauthIdpConfigs/oauth-config-id'. Ignored during create requests.",
        ),
        'responseType?': GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema.describe(
          'The response type to request for in the OAuth authorization flow. You can set either `id_token` or `code` to true, but not both. Setting both types to be simultaneously true (`{code: true, id_token: true}`) is not yet supported.',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentTenants: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentTenants: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'allowPasswordSignup?': type('boolean').describe(
          'Whether to allow email/password user authentication.',
        ),
        'autodeleteAnonymousUsers?': type('boolean').describe(
          'Whether anonymous users will be auto-deleted after a period of 30 days.',
        ),
        'client?': GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema.describe(
          'Options related to how clients making requests on behalf of a project should be configured.',
        ),
        'disableAuth?': type('boolean').describe(
          'Whether authentication is disabled for the tenant. If true, the users under the disabled tenant are not allowed to sign-in. Admins of the disabled tenant are not able to manage its users.',
        ),
        'displayName?': type('string').describe('Display name of the tenant.'),
        'emailPrivacyConfig?': GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema.describe(
          'Configuration for settings related to email privacy and public visibility.',
        ),
        'enableAnonymousUser?': type('boolean').describe(
          'Whether to enable anonymous user authentication.',
        ),
        'enableEmailLinkSignin?': type('boolean').describe(
          'Whether to enable email link user authentication.',
        ),
        'hashConfig?': GoogleCloudIdentitytoolkitAdminV2HashConfigSchema.describe(
          'Output only. Hash config information of a tenant for display on Pantheon. This can only be displayed on Pantheon to avoid the sensitive information to get accidentally leaked. Only returned in GetTenant response to restrict reading of this information. Requires firebaseauth.configs.getHashConfig permission on the agent project for returning this field.',
        ),
        'inheritance?': GoogleCloudIdentitytoolkitAdminV2InheritanceSchema.describe(
          'Specify the settings that the tenant could inherit.',
        ),
        'mfaConfig?': GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema.describe(
          'The tenant-level configuration of MFA options.',
        ),
        'monitoring?': GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema.describe(
          'Configuration related to monitoring project activity.',
        ),
        'name?': type('string').describe(
          'Output only. Resource name of a tenant. For example: "projects/{project-id}/tenants/{tenant-id}"',
        ),
        'recaptchaConfig?': GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema.describe(
          'The tenant-level reCAPTCHA config.',
        ),
        'smsRegionConfig?': GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema.describe(
          'Configures which regions are enabled for SMS verification code sending.',
        ),
        'testPhoneNumbers?': type({ '[string]': 'string' }).describe(
          'A map of pairs that can be used for MFA. The phone number should be in E.164 format (https://www.itu.int/rec/T-REC-E.164/) and a maximum of 10 pairs can be added (error will be thrown once exceeded).',
        ),
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectIdentityPlatformInitializeAuth: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
      }),
    )
    .output(GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'options?': GoogleIamV1GetPolicyOptionsSchema.describe(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'policy?': GoogleIamV1PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
        'updateMask?': type('string').describe(
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
