import { Elysia } from 'elysia'
import {
  GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema,
  GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema,
  GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema,
  GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema,
  GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema,
  GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2InheritanceSchema,
  GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema,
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
  GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema,
  GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema,
  GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema,
  GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema,
  GoogleCloudIdentitytoolkitAdminV2SpConfigSchema,
  GoogleCloudIdentitytoolkitAdminV2TenantSchema,
  GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
  GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema,
  GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema,
  GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema,
  GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema,
  GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema,
  GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema,
  GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema,
  GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema,
  GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema,
  GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema,
  GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema,
  GoogleCloudIdentitytoolkitV2RpEntitySchema,
  GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema,
  GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema,
  GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema,
  GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema,
  GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
  GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema,
  GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema,
  GoogleCloudIdentitytoolkitV2UserEntitySchema,
  GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema,
  GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema,
  GoogleProtobufEmptySchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    GoogleCloudIdentitytoolkitAdminV2AllowByDefault:
      GoogleCloudIdentitytoolkitAdminV2AllowByDefaultSchema,
    GoogleCloudIdentitytoolkitAdminV2AllowlistOnly:
      GoogleCloudIdentitytoolkitAdminV2AllowlistOnlySchema,
    GoogleCloudIdentitytoolkitAdminV2AppleSignInConfig:
      GoogleCloudIdentitytoolkitAdminV2AppleSignInConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfig:
      GoogleCloudIdentitytoolkitAdminV2ClientPermissionConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2ClientPermissions:
      GoogleCloudIdentitytoolkitAdminV2ClientPermissionsSchema,
    GoogleCloudIdentitytoolkitAdminV2CodeFlowConfig:
      GoogleCloudIdentitytoolkitAdminV2CodeFlowConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdp:
      GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpSchema,
    GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig:
      GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfig:
      GoogleCloudIdentitytoolkitAdminV2EmailPrivacyConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2HashConfig: GoogleCloudIdentitytoolkitAdminV2HashConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2IdpCertificate:
      GoogleCloudIdentitytoolkitAdminV2IdpCertificateSchema,
    GoogleCloudIdentitytoolkitAdminV2IdpConfig: GoogleCloudIdentitytoolkitAdminV2IdpConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig:
      GoogleCloudIdentitytoolkitAdminV2InboundSamlConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2Inheritance:
      GoogleCloudIdentitytoolkitAdminV2InheritanceSchema,
    GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest:
      GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequestSchema,
    GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse:
      GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponseSchema,
    GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse:
      GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponseSchema,
    GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse:
      GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponseSchema,
    GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse:
      GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponseSchema,
    GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse:
      GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponseSchema,
    GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse:
      GoogleCloudIdentitytoolkitAdminV2ListTenantsResponseSchema,
    GoogleCloudIdentitytoolkitAdminV2MonitoringConfig:
      GoogleCloudIdentitytoolkitAdminV2MonitoringConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfig:
      GoogleCloudIdentitytoolkitAdminV2MultiFactorAuthConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig:
      GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2OAuthResponseType:
      GoogleCloudIdentitytoolkitAdminV2OAuthResponseTypeSchema,
    GoogleCloudIdentitytoolkitAdminV2ProviderConfig:
      GoogleCloudIdentitytoolkitAdminV2ProviderConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2RecaptchaConfig:
      GoogleCloudIdentitytoolkitAdminV2RecaptchaConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2RecaptchaKey:
      GoogleCloudIdentitytoolkitAdminV2RecaptchaKeySchema,
    GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRule:
      GoogleCloudIdentitytoolkitAdminV2RecaptchaManagedRuleSchema,
    GoogleCloudIdentitytoolkitAdminV2RequestLogging:
      GoogleCloudIdentitytoolkitAdminV2RequestLoggingSchema,
    GoogleCloudIdentitytoolkitAdminV2SmsRegionConfig:
      GoogleCloudIdentitytoolkitAdminV2SmsRegionConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2SpCertificate:
      GoogleCloudIdentitytoolkitAdminV2SpCertificateSchema,
    GoogleCloudIdentitytoolkitAdminV2SpConfig: GoogleCloudIdentitytoolkitAdminV2SpConfigSchema,
    GoogleCloudIdentitytoolkitAdminV2Tenant: GoogleCloudIdentitytoolkitAdminV2TenantSchema,
    GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfig:
      GoogleCloudIdentitytoolkitAdminV2TotpMfaProviderConfigSchema,
    GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorAssertionResponseSchema,
    GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorAttestationResponseSchema,
    GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorAuthenticationResponseSchema,
    GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponse:
      GoogleCloudIdentitytoolkitV2AuthenticatorRegistrationResponseSchema,
    GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteria:
      GoogleCloudIdentitytoolkitV2AuthenticatorSelectionCriteriaSchema,
    GoogleCloudIdentitytoolkitV2AutoRetrievalInfo:
      GoogleCloudIdentitytoolkitV2AutoRetrievalInfoSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest:
      GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequestSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse:
      GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponseSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfo:
      GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneRequestInfoSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfo:
      GoogleCloudIdentitytoolkitV2FinalizeMfaPhoneResponseInfoSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest:
      GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequestSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse:
      GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponseSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfo:
      GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentRequestInfoSchema,
    GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfo:
      GoogleCloudIdentitytoolkitV2FinalizeMfaTotpEnrollmentResponseInfoSchema,
    GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest:
      GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequestSchema,
    GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse:
      GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponseSchema,
    GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest:
      GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequestSchema,
    GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse:
      GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponseSchema,
    GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfo:
      GoogleCloudIdentitytoolkitV2MfaTotpSignInRequestInfoSchema,
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptions:
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialCreationOptionsSchema,
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptor:
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialDescriptorSchema,
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialParameters:
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialParametersSchema,
    GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptions:
      GoogleCloudIdentitytoolkitV2PublicKeyCredentialRequestOptionsSchema,
    GoogleCloudIdentitytoolkitV2RecaptchaConfig: GoogleCloudIdentitytoolkitV2RecaptchaConfigSchema,
    GoogleCloudIdentitytoolkitV2RecaptchaEnforcementState:
      GoogleCloudIdentitytoolkitV2RecaptchaEnforcementStateSchema,
    GoogleCloudIdentitytoolkitV2RevokeTokenRequest:
      GoogleCloudIdentitytoolkitV2RevokeTokenRequestSchema,
    GoogleCloudIdentitytoolkitV2RevokeTokenResponse:
      GoogleCloudIdentitytoolkitV2RevokeTokenResponseSchema,
    GoogleCloudIdentitytoolkitV2RpEntity: GoogleCloudIdentitytoolkitV2RpEntitySchema,
    GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest:
      GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequestSchema,
    GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse:
      GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponseSchema,
    GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfo:
      GoogleCloudIdentitytoolkitV2StartMfaPhoneRequestInfoSchema,
    GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfo:
      GoogleCloudIdentitytoolkitV2StartMfaPhoneResponseInfoSchema,
    GoogleCloudIdentitytoolkitV2StartMfaSignInRequest:
      GoogleCloudIdentitytoolkitV2StartMfaSignInRequestSchema,
    GoogleCloudIdentitytoolkitV2StartMfaSignInResponse:
      GoogleCloudIdentitytoolkitV2StartMfaSignInResponseSchema,
    GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfo:
      GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentRequestInfoSchema,
    GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfo:
      GoogleCloudIdentitytoolkitV2StartMfaTotpEnrollmentResponseInfoSchema,
    GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest:
      GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequestSchema,
    GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse:
      GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponseSchema,
    GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest:
      GoogleCloudIdentitytoolkitV2StartPasskeySignInRequestSchema,
    GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse:
      GoogleCloudIdentitytoolkitV2StartPasskeySignInResponseSchema,
    GoogleCloudIdentitytoolkitV2UserEntity: GoogleCloudIdentitytoolkitV2UserEntitySchema,
    GoogleCloudIdentitytoolkitV2WithdrawMfaRequest:
      GoogleCloudIdentitytoolkitV2WithdrawMfaRequestSchema,
    GoogleCloudIdentitytoolkitV2WithdrawMfaResponse:
      GoogleCloudIdentitytoolkitV2WithdrawMfaResponseSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
  })
  .post('/v2/accounts/mfaEnrollment:finalize', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsMfaEnrollmentFinalizeQuery,
    body: 'GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2FinalizeMfaEnrollmentResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Finishes enrolling a second factor for the user.',
      operationId: 'identitytoolkit.accounts.mfaEnrollment.finalize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/mfaEnrollment:start', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsMfaEnrollmentStartQuery,
    body: 'GoogleCloudIdentitytoolkitV2StartMfaEnrollmentRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2StartMfaEnrollmentResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Step one of the MFA enrollment process. In SMS case, this sends an SMS verification code to the user.',
      operationId: 'identitytoolkit.accounts.mfaEnrollment.start',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/mfaEnrollment:withdraw', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsMfaEnrollmentWithdrawQuery,
    body: 'GoogleCloudIdentitytoolkitV2WithdrawMfaRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2WithdrawMfaResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Revokes one second factor from the enrolled second factors for an account.',
      operationId: 'identitytoolkit.accounts.mfaEnrollment.withdraw',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/mfaSignIn:finalize', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsMfaSignInFinalizeQuery,
    body: 'GoogleCloudIdentitytoolkitV2FinalizeMfaSignInRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2FinalizeMfaSignInResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Verifies the MFA challenge and performs sign-in',
      operationId: 'identitytoolkit.accounts.mfaSignIn.finalize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/mfaSignIn:start', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsMfaSignInStartQuery,
    body: 'GoogleCloudIdentitytoolkitV2StartMfaSignInRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2StartMfaSignInResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Sends the MFA challenge',
      operationId: 'identitytoolkit.accounts.mfaSignIn.start',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/passkeyEnrollment:finalize', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsPasskeyEnrollmentFinalizeQuery,
    body: 'GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2FinalizePasskeyEnrollmentResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Finishes enrolling a passkey credential for the user.',
      operationId: 'identitytoolkit.accounts.passkeyEnrollment.finalize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/passkeyEnrollment:start', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsPasskeyEnrollmentStartQuery,
    body: 'GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2StartPasskeyEnrollmentResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Step one of the passkey enrollment process. Returns a challenge and parameters for creation of the passkey credential.',
      operationId: 'identitytoolkit.accounts.passkeyEnrollment.start',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/passkeySignIn:finalize', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsPasskeySignInFinalizeQuery,
    body: 'GoogleCloudIdentitytoolkitV2FinalizePasskeySignInRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2FinalizePasskeySignInResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Verifies the passkey assertion and signs the user in.',
      operationId: 'identitytoolkit.accounts.passkeySignIn.finalize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts/passkeySignIn:start', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsPasskeySignInStartQuery,
    body: 'GoogleCloudIdentitytoolkitV2StartPasskeySignInRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2StartPasskeySignInResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Creates and returns the passkey challenge',
      operationId: 'identitytoolkit.accounts.passkeySignIn.start',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/accounts:revokeToken', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitAccountsRevokeTokenQuery,
    body: 'GoogleCloudIdentitytoolkitV2RevokeTokenRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitV2RevokeTokenResponse' },
    detail: {
      tags: ['accounts'],
      description:
        "Revokes a user's token from an Identity Provider (IdP). This is done by manually providing an IdP credential, and the token types for revocation. An [API key](https://cloud.google.com/docs/authentication/api-keys) is required in the request in order to identify the Google Cloud project.",
      operationId: 'identitytoolkit.accounts.revokeToken',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/defaultSupportedIdps', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitDefaultSupportedIdpsListQuery,
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpsResponse' },
    detail: {
      tags: ['defaultSupportedIdps'],
      description: 'List all default supported Idps.',
      operationId: 'identitytoolkit.defaultSupportedIdps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v2/recaptchaConfig', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.identitytoolkitGetRecaptchaConfigQuery,
    response: { 200: 'GoogleCloudIdentitytoolkitV2RecaptchaConfig' },
    detail: {
      tags: ['v2'],
      description: 'Gets parameters needed for reCAPTCHA analysis.',
      operationId: 'identitytoolkit.getRecaptchaConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsGetParams,
    query: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsGetQuery,
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig' },
    detail: {
      tags: ['projects'],
      description: 'Retrieve an Oidc Idp configuration for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.oauthIdpConfigs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .delete('/v2/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsDeleteParams,
    query: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Delete an Oidc Idp configuration for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.oauthIdpConfigs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .patch('/v2/:project', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsPatchParams,
    query: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsPatchQuery,
    body: 'GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig',
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig' },
    detail: {
      tags: ['projects'],
      description: 'Update an Oidc Idp configuration for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.oauthIdpConfigs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v2/:project/defaultSupportedIdpConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsDefaultSupportedIdpConfigsListParams,
    query: V2Model.identitytoolkitProjectsTenantsDefaultSupportedIdpConfigsListQuery,
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2ListDefaultSupportedIdpConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all default supported Idp configurations for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.defaultSupportedIdpConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v2/:project/defaultSupportedIdpConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsDefaultSupportedIdpConfigsCreateParams,
    query: V2Model.identitytoolkitProjectsTenantsDefaultSupportedIdpConfigsCreateQuery,
    body: 'GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig',
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2DefaultSupportedIdpConfig' },
    detail: {
      tags: ['projects'],
      description: 'Create a default supported Idp configuration for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.defaultSupportedIdpConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v2/:project/inboundSamlConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsInboundSamlConfigsListParams,
    query: V2Model.identitytoolkitProjectsTenantsInboundSamlConfigsListQuery,
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2ListInboundSamlConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all inbound SAML configurations for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.inboundSamlConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v2/:project/inboundSamlConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsInboundSamlConfigsCreateParams,
    query: V2Model.identitytoolkitProjectsTenantsInboundSamlConfigsCreateQuery,
    body: 'GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig',
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2InboundSamlConfig' },
    detail: {
      tags: ['projects'],
      description: 'Create an inbound SAML configuration for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.inboundSamlConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v2/:project/oauthIdpConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsListParams,
    query: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsListQuery,
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2ListOAuthIdpConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all Oidc Idp configurations for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.oauthIdpConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v2/:project/oauthIdpConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsCreateParams,
    query: V2Model.identitytoolkitProjectsTenantsOauthIdpConfigsCreateQuery,
    body: 'GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig',
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2OAuthIdpConfig' },
    detail: {
      tags: ['projects'],
      description: 'Create an Oidc Idp configuration for an Identity Toolkit project.',
      operationId: 'identitytoolkit.projects.tenants.oauthIdpConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .get('/v2/:project/tenants', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsListParams,
    query: V2Model.identitytoolkitProjectsTenantsListQuery,
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2ListTenantsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'List tenants under the given agent project. Requires read permission on the Agent project.',
      operationId: 'identitytoolkit.projects.tenants.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v2/:project/tenants', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsTenantsCreateParams,
    query: V2Model.identitytoolkitProjectsTenantsCreateQuery,
    body: 'GoogleCloudIdentitytoolkitAdminV2Tenant',
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2Tenant' },
    detail: {
      tags: ['projects'],
      description: 'Create a tenant. Requires write permission on the Agent project.',
      operationId: 'identitytoolkit.projects.tenants.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase'],
        },
      ],
    },
  })
  .post('/v2/:project/identityPlatform:initializeAuth', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.identitytoolkitProjectsIdentityPlatformInitializeAuthParams,
    query: V2Model.identitytoolkitProjectsIdentityPlatformInitializeAuthQuery,
    body: 'GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformRequest',
    response: { 200: 'GoogleCloudIdentitytoolkitAdminV2InitializeIdentityPlatformResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Initialize Identity Platform for a Cloud project. Identity Platform is an end-to-end authentication system for third-party users to access your apps and services. These could include mobile/web apps, games, APIs and beyond. This is the publicly available variant of EnableIdentityPlatform that is only available to billing-enabled projects.',
      operationId: 'identitytoolkit.projects.identityPlatform.initializeAuth',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
