import { Elysia, t } from 'elysia'
import {
  AdminUserSchema,
  AuthAdminSessionResponseSchema,
  AuthCallbackResponseSchema,
  AuthProviderSchema,
  AuthProvidersListResponseSchema,
  AuthResponseSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    AdminUser: AdminUserSchema,
    AuthAdminSessionResponse: AuthAdminSessionResponseSchema,
    AuthCallbackResponse: AuthCallbackResponseSchema,
    AuthProvider: AuthProviderSchema,
    AuthProvidersListResponse: AuthProvidersListResponseSchema,
    AuthResponse: AuthResponseSchema,
    Error: ErrorSchema,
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
      tags: ['Multi-Factor Authentication'],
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
      tags: ['Multi-Factor Authentication'],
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
      tags: ['Multi-Factor Authentication'],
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
      tags: ['Auth'],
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
      tags: ['Multi-Factor Authentication'],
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
      tags: ['Multi-Factor Authentication'],
      summary: 'Generate Multi-Factor Authentication (MFA) Recovery Codes',
      description:
        'Generate a new set of single-use recovery codes for the authenticated user. Recovery codes can\nbe used to verify MFA challenges when the user does not have access to their primary MFA\nfactor. Generating new codes replaces any previously issued codes, so they should be stored in\na safe place. At least one enabled MFA factor is required to generate recovery codes.\n',
      operationId: 'PostMfaRecoveryCodes',
    },
  })
  .post('/auth/session', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AuthAdminSessionResponse',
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
        'Set the cookie session ID of an admin user. The admin must be previously authenticated with the `/auth/user/{provider}` API route first, as the JWT token is required in the header of the request.',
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
        "Refresh the authentication token of a user. This is useful after authenticating a user with a third-party service to ensure the token holds the new user's details, or when you don't want users to re-login every day.",
      operationId: 'PostAdminAuthTokenRefresh',
    },
  })
  .get('/auth/user/providers', () => { throw new Error('Not implemented') }, {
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
      summary: 'List Auth Providers for Admin Users',
      description:
        'Retrieve a list of auth providers for the user actor type. This is useful to show the authentication option for the available providers.',
      operationId: 'GetUserProviders',
    },
  })
  .post('/auth/user/:auth_provider', ({ params, body }) => { throw new Error('Not implemented') }, {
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
      summary: 'Authenticate User',
      description:
        'Authenticate a user and receive the JWT token to be used in the header of subsequent requests.\n\nWhen used with a third-party provider, such as Google, the request returns a `location` property. You redirect to the specified URL in your frontend to continue authentication with the third-party service.\n',
      operationId: 'PostActor_typeAuth_provider',
    },
  })
  .post('/auth/user/:auth_provider/callback', ({ params }) => { throw new Error('Not implemented') }, {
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
        "This API route is used by your dashboard or frontend application when a third-party provider redirects to it after authentication. It validates the authentication with the third-party provider and, if successful, returns an authentication token. All query parameters received from the third-party provider, such as `code`, `state`, and `error`, must be passed as query parameters to this route.\n\nYou can decode the JWT token using libraries like [react-jwt](https://www.npmjs.com/package/react-jwt) in the frontend. If the decoded data doesn't  have an `actor_id` property, then you must create a user, typically using the Accept Invite route passing the token in the request's Authorization header.\n",
      operationId: 'PostActor_typeAuth_providerCallback',
    },
  })
  .post('/auth/user/:auth_provider/register', ({ params, body }) => { throw new Error('Not implemented') }, {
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
        "This API route retrieves a registration JWT token of a user that hasn't been registered yet. The token is used in the header of requests that create a user, such as the Accept Invite API route.",
      operationId: 'PostActor_typeAuth_provider_register',
    },
  })
  .post('/auth/user/:auth_provider/reset-password', ({ params, body }) => { throw new Error('Not implemented') }, {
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
      summary: 'Generate Reset Password Token for Admin User',
      description:
        "Generate a reset password token for an admin user. This API route doesn't reset the admin's password or send them the reset instructions in a notification.\n\nInstead, This API route emits the `auth.password_reset` event, passing it the token as a payload. You can listen to that event in a subscriber as explained in [this guide](https://docs.medusajs.com/resources/commerce-modules/auth/reset-password), then send the user a notification. The notification is sent using a [Notification Module Provider](https://docs.medusajs.com/resources/infrastructure-modules/notification), and it should have the URL to reset the password in the Medusa Admin dashboard, such as `http://localhost:9000/app/reset-password?token=123`.\n\n\n Use the generated token to update the user's password using the [Reset Password API route](https://docs.medusajs.com/api/admin#auth_postactor_typeauth_providerupdate).\n",
      operationId: 'PostActor_typeAuth_providerResetPassword',
    },
  })
  .post('/auth/user/:auth_provider/update', ({ params, body }) => { throw new Error('Not implemented') }, {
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
      summary: "Reset an Admin User's Password",
      description:
        "Reset an admin user's password using a reset-password token generated with the [Generate Reset Password Token API route](https://docs.medusajs.com/api/admin#auth_postactor_typeauth_providerresetpassword). You pass the token as a bearer token in the request's Authorization header.",
      operationId: 'PostActor_typeAuth_providerUpdate',
      security: [{ reset_password: [] }],
    },
  })
  .post('/auth/:auth_provider/user', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthModel.PostAuth_providerUserParams,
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
      tags: ['[auth_provider]'],
      summary: 'Create an Admin User for an Auth Provider',
      description:
        'Create an admin user for an auth provider. This is useful for providers like OIDC where the user is created in the provider and then needs to be created in Medusa. Be careful of using this endpoint with providers like Google or GitHub, as any one can sign up as an admin user. Make sure to disable these providers for admin users using the [http.authMethodsPerActor](https://docs.medusajs.com/resources/commerce-modules/auth/auth-providers#configure-allowed-auth-providers-of-actor-types) configuration.',
      operationId: 'PostAuth_providerUser',
    },
  })
