import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthCallbackResponseSchema,
  AuthProvidersListResponseSchema,
  AuthResponseSchema,
  AuthStoreSessionResponseSchema,
  InvalidStateErrorResponse,
  InvalidRequestErrorResponse,
  NotFoundErrorResponse,
  _400ErrorResponse,
  _500ErrorResponse,
  UnauthorizedResponse,
} from '../components'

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

export const authHandler = new Hono()
  .post(
    '/auth/customer/emailpass/verification/confirm',
    describeRoute({
      operationId: 'PostActor_typeAuth_providerVerificationConfirm',
      summary: "Verify the Customer's Email",
      description:
        "Verifies the customer's email using a token that is typically sent to their email address. This is used to confirm the customer's email during registration or authentication when [email verification is required](https://docs.medusajs.com/resources/commerce-modules/auth/auth-providers/emailpass). You can listen to the `auth.verification_requested` event in a subscriber and send an email to the customer with the verification token.",
      tags: ['Auth'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            token: Type.String({
              description: "The verification token sent to the customer's email address.",
            }),
          },
          { description: "The details required to verify the customer's email." },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/customer/providers',
    describeRoute({
      operationId: 'GetCustomerProviders',
      summary: 'List Auth Providers for Customers',
      description:
        'Retrieve a list of auth providers for the customer actor type. This is useful to show the authentication option for the available providers.',
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthProvidersListResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/customer/:auth_provider',
    describeRoute({
      operationId: 'PostActor_typeAuth_provider',
      summary: 'Authenticate Customer',
      description:
        'Authenticate a customer and receive the JWT token to be used in the header of subsequent requests.\n\nWhen used with a third-party provider, such as Google, the request returns a `location` property. You redirect to the specified URL in your storefront to continue authentication with the third-party service.\n',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/login#1-using-a-jwt-token',
        description: 'Storefront development: How to login as a customer',
      },
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([AuthResponseSchema, AuthCallbackResponseSchema])),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ auth_provider: Type.String({ examples: ['emailpass'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          {
            description:
              "The input data necessary for authentication. \nFor example, for email-pass authentication, pass `email` and `password` properties. \nFor the Google and GitHub authentication providers, you can pass `callback_url` to indicate the URL in the frontend that the customer should be redirected to after completing their authentication. This will override the provider's `callbackUrl` configurations in `medusa-config.ts`.\n",
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/customer/:auth_provider/callback',
    describeRoute({
      operationId: 'PostActor_typeAuth_providerCallback',
      summary: 'Validate Authentication Callback',
      description:
        "This API route is used by your storefront or frontend application when a third-party provider redirects to it after authentication. It validates the authentication with the third-party provider and, if successful, returns an authentication token. All query parameters received from the third-party provider, such as `code`, `state`, and `error`, must be passed as query parameters to this route.\nYou can decode the JWT token using libraries like [react-jwt](https://www.npmjs.com/package/react-jwt) in the storefront. If the decoded data doesn't  have an `actor_id` property, then you must register the customer using the Create Customer API route passing the token in the request's Authorization header.\n",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/third-party-login',
        description: 'Storefront development: Implement third-party (social) login.',
      },
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthResponseSchema)) },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ auth_provider: Type.String({ examples: ['google'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/customer/:auth_provider/register',
    describeRoute({
      operationId: 'PostActor_typeAuth_provider_register',
      summary: 'Retrieve Registration JWT Token',
      description:
        "This API route retrieves a registration JWT token of a customer that hasn't been registered yet. The token is used in the header of requests that create a customer.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/register',
        description: 'Storefront development: How to register a customer',
      },
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthResponseSchema)) },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ auth_provider: Type.String({ examples: ['emailpass'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          {
            description:
              'The input data necessary for authentication. For example, for email-pass authentication, pass `email` and `password` properties.',
            examples: [{ email: 'customer@gmail.com', password: 'supersecret' }],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/customer/:auth_provider/reset-password',
    describeRoute({
      operationId: 'PostActor_typeAuth_providerResetPassword',
      summary: 'Generate Reset Password Token for Customer',
      description:
        "Generate a reset password token for a customer. This API route doesn't reset the customer password or send them the reset instructions in a notification.\n\nInstead, This API route emits the `auth.password_reset` event, passing it the token as a payload. You can listen to that event in a subscriber as explained in [this guide](https://docs.medusajs.com/resources/commerce-modules/auth/reset-password), then send the customer a notification. The notification is sent using a [Notification Module Provider](https://docs.medusajs.com/resources/infrastructure-modules/notification), and it should have a URL that accepts a `token` query parameter, allowing the customer to reset their password from the storefront.\n\n\n Use the generated token to update the customer's password using the [Reset Password API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerupdate).\n",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/reset-password#1-request-reset-password-page',
        description: 'Storefront development: How to create the request reset password page.',
      },
      tags: ['Auth'],
      responses: {
        '201': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    description: "The 201 status code's message.",
                    examples: ['Created'],
                  }),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ auth_provider: Type.String({ examples: ['emailpass'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            identifier: Type.String({
              description:
                "The customer's identifier for the selected auth provider. For example, for the `emailpass` auth provider, the value is the customer's email.",
              examples: ['customer@gmail.com'],
            }),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Optional metadata to include with the reset password token generation request.',
                },
              ),
            ),
          },
          { description: 'The input data necessary to generate a reset password token.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/customer/:auth_provider/update',
    describeRoute({
      operationId: 'PostActor_typeAuth_providerUpdate',
      summary: "Reset a Customer's Password",
      description:
        "Reset a customer's password using a reset-password token generated with the [Generate Reset Password Token API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerresetpassword). You pass the token as a bearer token in the request's Authorization header.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/reset-password#2-reset-password-page',
        description: 'Storefront development: How to create the reset password page.',
      },
      security: [{ reset_password: [] }],
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      success: Type.Boolean({
                        description: 'Whether the password was reset successfully.',
                      }),
                    },
                    { description: "Details on the reset password's status." },
                  ),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ auth_provider: Type.String({ examples: ['emailpass'] }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          {
            description:
              'The input data necessary for authentication with the specified auth provider. For example, for email-pass authentication, pass `email` and `password` properties.',
            examples: [{ email: 'customer@gmail.com', password: 'supersecret' }],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/mfa/challenges/:id/verify',
    describeRoute({
      operationId: 'PostMfaChallengesIdVerify',
      summary: 'Verify a Multi-Factor Authentication (MFA) Challenge',
      description:
        'Verify a multi-factor authentication (MFA) challenge issued during login. On success, this\ncompletes the authentication flow and returns a JWT token that can be used to authenticate\nsubsequent requests.\n',
      externalDocs: {
        description: 'Learn more about MFA in Medusa',
        url: 'https://docs.medusajs.com/resources/commerce-modules/auth/mfa',
      },
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            method: Type.String({
              description:
                'The MFA method used to verify the challenge (for example, `totp` or `recovery-code`).',
            }),
            code: Type.String({
              description: 'The verification code generated by the chosen MFA method.',
            }),
          },
          { description: 'The details required to verify the MFA challenge.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/mfa/factors',
    describeRoute({
      operationId: 'GetMfaFactors',
      summary: 'List Multifactor Authentication (MFA) Factors',
      description:
        'Retrieve the list of multi-factor authentication (MFA) factors registered for the authenticated user,\nincluding both pending (not yet verified) and enabled factors.\n',
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/mfa/factors',
    describeRoute({
      operationId: 'PostMfaFactors',
      summary: 'Start Multi-Factor Authentication (MFA) Factor Enrollment',
      description:
        'Start the enrollment of a new multi-factor authentication (MFA) factor for the authenticated\nuser. The response contains the factor along with provider-specific setup data (such as a\nsecret and an `otpauth_url` for TOTP) that can be used to display a QR code. The factor must\nthen be verified via the verify endpoint before it can be used.\n',
      externalDocs: {
        description: 'Learn more about MFA in Medusa',
        url: 'https://docs.medusajs.com/resources/commerce-modules/auth/mfa',
      },
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            provider: Type.String({
              description:
                'The ID of the MFA provider to enroll the factor with (for example, `totp`).',
            }),
            label: Type.Optional(
              Type.String({
                description:
                  'A human-readable label to identify the factor (for example, the name of the authenticator app or device).',
              }),
            ),
            issuer: Type.Optional(
              Type.String({
                description:
                  'The issuer name shown in authenticator apps for this factor. Defaults to the application name when omitted.',
              }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                { description: 'Additional provider-specific data to associate with the factor.' },
              ),
            ),
          },
          { description: 'The details of the MFA factor to enroll.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/mfa/factors/:id',
    describeRoute({
      operationId: 'DeleteMfaFactorsId',
      summary: 'Disable a Multi-Factor Authentication (MFA) Factor',
      description:
        'Disable a multi-factor authentication (MFA) factor for the authenticated user. Once disabled,\nthe factor can no longer be used to verify MFA challenges. When disabling a recovery-code\nfactor, a valid recovery code must be provided in the request body.\n',
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            method: Type.Optional(
              Type.String({
                description:
                  'The MFA method used to authorize disabling the factor (for example, `recovery-code`).',
              }),
            ),
            code: Type.Optional(
              Type.String({
                description:
                  'The verification code associated with the provided `method`, used to confirm the disable action.',
              }),
            ),
          },
          { description: 'The details required to disable the MFA factor.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/mfa/factors/:id/verify',
    describeRoute({
      operationId: 'PostMfaFactorsIdVerify',
      summary: 'Verify and Enable a Multi-Factor Authentication (MFA) Factor',
      description:
        'Verify a pending multi-factor authentication (MFA) factor by submitting a code generated from\nit. A successful verification enables the factor, after which it can be used to verify MFA\nchallenges during login.\n',
      externalDocs: {
        description: 'Learn more about MFA in Medusa',
        url: 'https://docs.medusajs.com/resources/commerce-modules/auth/mfa',
      },
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            code: Type.String({
              description:
                'The verification code generated by the MFA factor (for example, the current TOTP code from the authenticator app).',
            }),
          },
          { description: 'The details required to verify and enable the MFA factor.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/mfa/recovery-codes',
    describeRoute({
      operationId: 'PostMfaRecoveryCodes',
      summary: 'Generate Multi-Factor Authentication (MFA) Recovery Codes',
      description:
        'Generate a new set of single-use recovery codes for the authenticated user. Recovery codes can\nbe used to verify MFA challenges when the user does not have access to their primary MFA\nfactor. Generating new codes replaces any previously issued codes, so they should be stored in\na safe place. At least one enabled MFA factor is required to generate recovery codes.\n',
      externalDocs: {
        description: 'Learn more about MFA in Medusa',
        url: 'https://docs.medusajs.com/resources/commerce-modules/auth/mfa',
      },
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            count: Type.Optional(
              Type.Number({
                description:
                  "The number of recovery codes to generate. Must be between 1 and 50. Defaults to the provider's configured value when omitted.",
              }),
            ),
          },
          { description: 'The options to use when generating recovery codes.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/session',
    describeRoute({
      operationId: 'PostSession',
      summary: 'Set Authentication Session',
      description:
        'Set the cookie session ID of a customer. The customer must be previously authenticated with the `/auth/customer/{provider}` API route first, as the JWT token is required in the header of the request.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/login#2-using-a-cookie-session',
        description: 'Storefront development: How to login as a customer',
      },
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthStoreSessionResponseSchema)),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/session',
    describeRoute({
      operationId: 'DeleteSession',
      summary: 'Delete Authentication Session',
      description: 'Deletes the cookie session ID previously set for authentication.',
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      success: Type.Boolean({
                        description: 'Whether the session was deleted successfully.',
                      }),
                    },
                    { description: "The deletion's details." },
                  ),
                ),
              ),
            },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token/refresh',
    describeRoute({
      operationId: 'PostAdminAuthTokenRefresh',
      summary: 'Refresh Authentication Token',
      description:
        "Refresh the authentication token of a customer. This is useful after authenticating a customer with a third-party service to ensure the token holds the new user's details, or when you don't want customers to re-login every day.",
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/third-party-login',
        description: 'Storefront development: Implement third-party (social) login.',
      },
      tags: ['Auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthResponseSchema)) },
          },
        },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/verification/confirm',
    describeRoute({
      operationId: 'PostVerificationConfirm',
      summary: 'Confirm Customer Verification',
      description:
        'Confirm a verification token of the customer. This API route is used as the last step part of the email verification flow. It can also be used for custom flows, such as phone number verification. Once successfully verified, a customer can complete their registration and log into their account.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/verify-account',
        description: 'Storefront guide: Register Customer with Email Verification.',
      },
      tags: ['Auth'],
      responses: {
        '200': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            code: Type.String({
              description:
                'The token, OTP, or any other code that was sent to the customer for verification.',
            }),
            code_provider: Type.Optional(
              Type.String({
                description:
                  'The provider to use for verification. This is optional. When not provided, the default `token` provider is used.',
              }),
            ),
          },
          { description: 'The verification details' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/verification/request',
    describeRoute({
      operationId: 'PostVerificationRequest',
      summary: 'Request Customer Verification',
      description:
        'Create a verification request for a customer. This API route is used when a customer logs in, but their email requires verification. It can also be used for custom flows, such as phone number verification. Once successfully requested, a verification code will be generated and an `auth.verification_requested` event will be emitted. You can listen to this event and decide how to deliver the code to the customer.',
      externalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/customers/verify-account',
        description: 'Storefront guide: Register Customer with Email Verification.',
      },
      tags: ['Auth'],
      responses: {
        '201': { description: 'OK' },
        '400': _400ErrorResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundErrorResponse,
        '409': InvalidStateErrorResponse,
        '422': InvalidRequestErrorResponse,
        '500': _500ErrorResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            entity_id: Type.String({
              description: 'The identifier of the user or customer. For example, an email address.',
            }),
            entity_type: Type.String({
              description:
                'The type of identity being verified. For example, "email" or "phone_number".',
            }),
            code_provider: Type.String({
              description:
                'The provider to use to create the verification token or code. By default, Medusa provides a `token` provider that generates a random token. You can also implement your own provider to generate a code or OTP.',
            }),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Custom key-value pairs that can be passed to the verification request. This is optional and can be used to store additional information related to the verification request.',
                },
              ),
            ),
          },
          { description: 'The verification request details' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
