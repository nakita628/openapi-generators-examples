import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefaultErrorResponseEntitySchema,
  IdealAuthLinkRequestSchema,
  IdealAuthLinkResponseSchema,
  IdealAuthenticateRequestSchema,
  IdealAuthenticateResponseSchema,
  ProfileRegistrationRequestSchema,
  ProfileRegistrationResponseSchema,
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

export const idealHandler = new Hono()
  .post(
    '/ideal/profile/auth-link',
    describeRoute({
      tags: ['iDEAL profiles'],
      summary: 'Manage an iDEAL profile',
      description:
        'Manage an already registered iDEAL profile. Generates a redirection URL to manage the iDEAL profile linked to the account holder from the request.',
      operationId: 'post-ideal-profile-auth-link',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdealAuthLinkResponseSchema)),
              examples: {
                'Manage iDEAL profile response': {
                  summary: 'Redirect URL to manage the iDEAL profile.',
                  description:
                    'Specifies the redirect URL the user must be redirected to, to manage their iDEAL profile.',
                  value: { redirectUrl: { href: 'https://ideal.auth/someUrl' } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_400': {
                  summary: '00_400 - Bad request',
                  description: 'Bad request, tunable to map the request body',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad request',
                    detail: 'Unable to map request body',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_008': {
                  summary: '1069_008 - iDEAL profile not found',
                  description:
                    'Unprocessable entity, the received account holder does not have an iDEAL profile registered.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_008',
                    title: 'No iDEAL profile is registered. Register a profile before continuing',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '29_001': {
                  summary: '29_001 - Request has missing or invalid fields.',
                  description: 'Unprocessable entity, request has missing or invalid fields.',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                    invalidFields: [
                      { name: 'payload', value: 'null', message: 'must not be null' },
                    ],
                  },
                },
                '30_012': {
                  summary: '30_012 - Account holder not found',
                  description: 'Not found, the requested account holder could not be not found.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity/',
                    errorCode: '30_012',
                    title: 'Account holder not found',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_001': {
                  summary: '1069_001 - Internal error.',
                  description: 'Internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_001',
                    title: 'An unexpected internal error has occurred',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
                '1069_002': {
                  summary: '1069_002 - Internal error in the payment method.',
                  description: 'Internal error, payment method returned an internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_002',
                    title: 'The payment method returned an error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(IdealAuthLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ideal/profile/authenticate',
    describeRoute({
      tags: ['iDEAL profiles'],
      summary: 'Authenticate iDEAL profile',
      description:
        'Generates an redirection URL to finish the authentication flow when requested by iDEAL. Before calling this endpoint, make sure that your user has completed multi-factor authentication.',
      operationId: 'post-ideal-profile-authenticate',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IdealAuthenticateResponseSchema)),
              examples: {
                'Authenticate iDEAL profile response': {
                  summary: 'Redirect URL to finish iDEAL profile authentication',
                  description:
                    'Specifies the redirect URL the user must be redirected to, to complete the iDEAL authentication flow.',
                  value: { redirectUrl: { href: 'https://ideal.auth/someUrl' } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_400': {
                  summary: '00_400 - Bad request',
                  description: 'Bad request, tunable to map the request body',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad request',
                    detail: 'Unable to map request body',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_008': {
                  summary: '1069_008 - iDEAL profile not found',
                  description:
                    'Unprocessable entity, the received account holder does not have an iDEAL profile registered.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_008',
                    title: 'No iDEAL profile is registered. Register a profile before continuing',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '1069_009': {
                  summary: '1069_009 - iDEAL authenticate payload expired',
                  description:
                    'Unprocessable entity, the iDEAL authenticate payload has expired and is no longer available.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_009',
                    title: 'iDEAL authenticate payload has expired and is no longer available',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '30_012': {
                  summary: '30_012 - Account holder not found',
                  description: 'Not found, the requested account holder could not be not found.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity/',
                    errorCode: '30_012',
                    title: 'Account holder not found',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_001': {
                  summary: '1069_001 - Internal error.',
                  description: 'Internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_001',
                    title: 'An unexpected internal error has occurred',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
                '1069_002': {
                  summary: '1069_002 - Internal error in the payment method.',
                  description: 'Internal error, payment method returned an internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_002',
                    title: 'The payment method returned an error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(IdealAuthenticateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ideal/profile/register',
    describeRoute({
      tags: ['iDEAL profiles'],
      summary: 'Register an iDEAL profile',
      description:
        'Register a new iDEAL profile. The profile is linked to the account holder and payment instruments included in the request. The user must be redirected to the URL in the response to finish their IDEAL profile registration.',
      operationId: 'post-ideal-profile-register',
      responses: {
        '200': {
          description: 'OK - The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProfileRegistrationResponseSchema)),
              examples: {
                'Register iDEAL profile response': {
                  summary: 'Redirect URL to finish iDEAL profile registration.',
                  description:
                    'Specifies the redirect URL the user must be redirected to, to finish the iDEAL profile registration.',
                  value: { redirectUrl: { href: 'https://ideal.auth/someUrl' } },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request is malformed or is not the expected format.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '00_400': {
                  summary: '00_400 - Bad request',
                  description: 'Bad request, tunable to map the request body',
                  value: {
                    type: 'https://docs.adyen.com/errors/bad-request',
                    errorCode: '00_400',
                    title: 'Bad request',
                    detail: 'Unable to map request body',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 400,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_007': {
                  summary: '1069_007 - iDEAL profile already registered',
                  description:
                    'Unprocessable entity, the received account holder already has an iDEAL profile registered.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_007',
                    title: 'A iDEAL profile is already registered',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '29_001': {
                  summary: '29_001 - Request has missing or invalid fields.',
                  description: 'Unprocessable entity, request has missing or invalid fields.',
                  value: {
                    type: 'https://docs.adyen.com/errors/validation',
                    errorCode: '29_001',
                    title: 'The request is missing required fields or contains invalid data.',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                    invalidFields: [
                      { name: 'payload', value: 'null', message: 'must not be null' },
                    ],
                  },
                },
                '30_012': {
                  summary: '30_012 - Account holder not found',
                  description: 'Not found, the requested account holder could not be not found.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity/',
                    errorCode: '30_012',
                    title: 'Account holder not found',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
                '30_032': {
                  summary: '30_032 - Payment instrument not found',
                  description:
                    'Not found, the requested payment instrument could not be not found.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unprocessable-entity/',
                    errorCode: '30_032',
                    title: 'Payment instrument not found',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 422,
                  },
                },
              },
            },
          },
        },
        '500': {
          description:
            'Internal Service Error - An unrecoverable error occurred while trying to perform the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                '1069_001': {
                  summary: '1069_001 - Internal error.',
                  description: 'Internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_001',
                    title: 'An unexpected internal error has occurred',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
                '1069_002': {
                  summary: '1069_002 - Internal error in the payment method.',
                  description: 'Internal error, payment method returned an internal error.',
                  value: {
                    type: 'https://docs.adyen.com/development-resources/error-codes',
                    errorCode: '1069_002',
                    title: 'The payment method returned an error',
                    requestId: 'ba5e16ca1ac7e15abcdef01234567890',
                    status: 500,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ProfileRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
