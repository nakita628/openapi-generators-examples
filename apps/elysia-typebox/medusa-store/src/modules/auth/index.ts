import { Elysia, t } from 'elysia'
import {
  AuthCallbackResponseSchema,
  AuthProviderSchema,
  AuthProvidersListResponseSchema,
  AuthResponseSchema,
  AuthStoreSessionResponseSchema,
  ErrorSchema,
  StoreCustomerSchema,
  StoreCustomerAddressSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AuthCallbackResponse: AuthCallbackResponseSchema,
    AuthProvider: AuthProviderSchema,
    AuthProvidersListResponse: AuthProvidersListResponseSchema,
    AuthResponse: AuthResponseSchema,
    AuthStoreSessionResponse: AuthStoreSessionResponseSchema,
    Error: ErrorSchema,
    StoreCustomer: StoreCustomerSchema,
    StoreCustomerAddress: StoreCustomerAddressSchema,
  })
  .post('/auth/customer/emailpass/verification/confirm', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.PostActor_typeAuth_providerVerificationConfirmBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: "Verify the Customer's Email",
      description:
        "Verifies the customer's email using a token that is typically sent to their email address. This is used to confirm the customer's email during registration or authentication when [email verification is required](https://docs.medusajs.com/resources/commerce-modules/auth/auth-providers/emailpass). You can listen to the `auth.verification_requested` event in a subscriber and send an email to the customer with the verification token.",
      operationId: 'PostActor_typeAuth_providerVerificationConfirm',
    },
  })
  .get('/auth/customer/providers', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AuthProvidersListResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'List Auth Providers for Customers',
      description:
        'Retrieve a list of auth providers for the customer actor type. This is useful to show the authentication option for the available providers.',
      operationId: 'GetCustomerProviders',
    },
  })
  .post('/auth/customer/:auth_provider', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostActor_typeAuth_providerParams,
    body: AuthModel.PostActor_typeAuth_providerBody,
    response: {
      200: AuthModel.PostActor_typeAuth_providerResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Authenticate Customer',
      description:
        'Authenticate a customer and receive the JWT token to be used in the header of subsequent requests.\n\nWhen used with a third-party provider, such as Google, the request returns a `location` property. You redirect to the specified URL in your storefront to continue authentication with the third-party service.\n',
      operationId: 'PostActor_typeAuth_provider',
    },
  })
  .post('/auth/customer/:auth_provider/callback', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostActor_typeAuth_providerCallbackParams,
    response: {
      200: 'AuthResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Validate Authentication Callback',
      description:
        "This API route is used by your storefront or frontend application when a third-party provider redirects to it after authentication. It validates the authentication with the third-party provider and, if successful, returns an authentication token. All query parameters received from the third-party provider, such as `code`, `state`, and `error`, must be passed as query parameters to this route.\nYou can decode the JWT token using libraries like [react-jwt](https://www.npmjs.com/package/react-jwt) in the storefront. If the decoded data doesn't  have an `actor_id` property, then you must register the customer using the Create Customer API route passing the token in the request's Authorization header.\n",
      operationId: 'PostActor_typeAuth_providerCallback',
    },
  })
  .post('/auth/customer/:auth_provider/register', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostActor_typeAuth_provider_registerParams,
    body: AuthModel.PostActor_typeAuth_provider_registerBody,
    response: {
      200: 'AuthResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Retrieve Registration JWT Token',
      description:
        "This API route retrieves a registration JWT token of a customer that hasn't been registered yet. The token is used in the header of requests that create a customer.",
      operationId: 'PostActor_typeAuth_provider_register',
    },
  })
  .post('/auth/customer/:auth_provider/reset-password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostActor_typeAuth_providerResetPasswordParams,
    body: AuthModel.PostActor_typeAuth_providerResetPasswordBody,
    response: {
      201: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Generate Reset Password Token for Customer',
      description:
        "Generate a reset password token for a customer. This API route doesn't reset the customer password or send them the reset instructions in a notification.\n\nInstead, This API route emits the `auth.password_reset` event, passing it the token as a payload. You can listen to that event in a subscriber as explained in [this guide](https://docs.medusajs.com/resources/commerce-modules/auth/reset-password), then send the customer a notification. The notification is sent using a [Notification Module Provider](https://docs.medusajs.com/resources/infrastructure-modules/notification), and it should have a URL that accepts a `token` query parameter, allowing the customer to reset their password from the storefront.\n\n\n Use the generated token to update the customer's password using the [Reset Password API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerupdate).\n",
      operationId: 'PostActor_typeAuth_providerResetPassword',
    },
  })
  .post('/auth/customer/:auth_provider/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostActor_typeAuth_providerUpdateParams,
    body: AuthModel.PostActor_typeAuth_providerUpdateBody,
    response: {
      200: AuthModel.PostActor_typeAuth_providerUpdateResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: "Reset a Customer's Password",
      description:
        "Reset a customer's password using a reset-password token generated with the [Generate Reset Password Token API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerresetpassword). You pass the token as a bearer token in the request's Authorization header.",
      operationId: 'PostActor_typeAuth_providerUpdate',
      security: [{ reset_password: [] }],
    },
  })
  .post('/auth/mfa/challenges/:id/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostMfaChallengesIdVerifyParams,
    body: AuthModel.PostMfaChallengesIdVerifyBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Verify a Multi-Factor Authentication (MFA) Challenge',
      description:
        'Verify a multi-factor authentication (MFA) challenge issued during login. On success, this\ncompletes the authentication flow and returns a JWT token that can be used to authenticate\nsubsequent requests.\n',
      operationId: 'PostMfaChallengesIdVerify',
    },
  })
  .get('/auth/mfa/factors', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'List Multifactor Authentication (MFA) Factors',
      description:
        'Retrieve the list of multi-factor authentication (MFA) factors registered for the authenticated user,\nincluding both pending (not yet verified) and enabled factors.\n',
      operationId: 'GetMfaFactors',
    },
  })
  .post('/auth/mfa/factors', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.PostMfaFactorsBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Start Multi-Factor Authentication (MFA) Factor Enrollment',
      description:
        'Start the enrollment of a new multi-factor authentication (MFA) factor for the authenticated\nuser. The response contains the factor along with provider-specific setup data (such as a\nsecret and an `otpauth_url` for TOTP) that can be used to display a QR code. The factor must\nthen be verified via the verify endpoint before it can be used.\n',
      operationId: 'PostMfaFactors',
    },
  })
  .delete('/auth/mfa/factors/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.DeleteMfaFactorsIdParams,
    body: AuthModel.DeleteMfaFactorsIdBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Disable a Multi-Factor Authentication (MFA) Factor',
      description:
        'Disable a multi-factor authentication (MFA) factor for the authenticated user. Once disabled,\nthe factor can no longer be used to verify MFA challenges. When disabling a recovery-code\nfactor, a valid recovery code must be provided in the request body.\n',
      operationId: 'DeleteMfaFactorsId',
    },
  })
  .post('/auth/mfa/factors/:id/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostMfaFactorsIdVerifyParams,
    body: AuthModel.PostMfaFactorsIdVerifyBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Verify and Enable a Multi-Factor Authentication (MFA) Factor',
      description:
        'Verify a pending multi-factor authentication (MFA) factor by submitting a code generated from\nit. A successful verification enables the factor, after which it can be used to verify MFA\nchallenges during login.\n',
      operationId: 'PostMfaFactorsIdVerify',
    },
  })
  .post('/auth/mfa/recovery-codes', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.PostMfaRecoveryCodesBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Generate Multi-Factor Authentication (MFA) Recovery Codes',
      description:
        'Generate a new set of single-use recovery codes for the authenticated user. Recovery codes can\nbe used to verify MFA challenges when the user does not have access to their primary MFA\nfactor. Generating new codes replaces any previously issued codes, so they should be stored in\na safe place. At least one enabled MFA factor is required to generate recovery codes.\n',
      operationId: 'PostMfaRecoveryCodes',
    },
  })
  .post('/auth/session', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AuthStoreSessionResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Set Authentication Session',
      description:
        'Set the cookie session ID of a customer. The customer must be previously authenticated with the `/auth/customer/{provider}` API route first, as the JWT token is required in the header of the request.',
      operationId: 'PostSession',
    },
  })
  .delete('/auth/session', () => { throw new Error('Not implemented') }, {
    response: {
      200: AuthModel.DeleteSessionResponse200,
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Delete Authentication Session',
      description: 'Deletes the cookie session ID previously set for authentication.',
      operationId: 'DeleteSession',
    },
  })
  .post('/auth/token/refresh', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AuthResponse',
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Refresh Authentication Token',
      description:
        "Refresh the authentication token of a customer. This is useful after authenticating a customer with a third-party service to ensure the token holds the new user's details, or when you don't want customers to re-login every day.",
      operationId: 'PostAdminAuthTokenRefresh',
    },
  })
  .post('/auth/verification/confirm', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.PostVerificationConfirmBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Confirm Customer Verification',
      description:
        'Confirm a verification token of the customer. This API route is used as the last step part of the email verification flow. It can also be used for custom flows, such as phone number verification. Once successfully verified, a customer can complete their registration and log into their account.',
      operationId: 'PostVerificationConfirm',
    },
  })
  .post('/auth/verification/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.PostVerificationRequestBody,
    response: {
      201: t.Void(),
      400: 'Error',
      401: t.Void(),
      404: 'Error',
      409: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Auth'],
      summary: 'Request Customer Verification',
      description:
        'Create a verification request for a customer. This API route is used when a customer logs in, but their email requires verification. It can also be used for custom flows, such as phone number verification. Once successfully requested, a verification code will be generated and an `auth.verification_requested` event will be emitted. You can listen to this event and decide how to deliver the code to the customer.',
      operationId: 'PostVerificationRequest',
    },
  })
