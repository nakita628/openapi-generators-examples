import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CertificateLoadingRequestSchema,
  CertificateLoadingResponseSchema,
  DefaultErrorResponseEntitySchema,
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

export const authHandler = new Hono().post(
  '/auth/certificate',
  describeRoute({
    tags: ['Session authentication'],
    summary: 'Create a communication session',
    description:
      'Establishes a secure communication session between the Mobile SDK and the Adyen payments platform, through mutual authentication. The request sends a setup token that identifies the SDK and the device. The response returns a session token that the SDK can use to authenticate responses received from the Adyen payments platform.',
    operationId: 'post-auth-certificate',
    responses: {
      '201': {
        description: 'OK - the request has succeeded.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CertificateLoadingResponseSchema)),
            examples: {
              'authentication-session-status-201': {
                summary: 'Create a communication session',
                description: 'The response returned when creating a communication session',
                value: {
                  id: 'APP_SESSION_ID',
                  installationId: 'INSTALLATION_ID',
                  merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
                  store: 'YOUR_STORE_REFERENCE',
                  sdkData: 'SDK_DATA_BLOB',
                },
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad request - validation failed.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'authentication-session-status-400': {
                summary: 'Bad request',
                description: 'Merchant or request data failed validation.',
                value: {
                  type: 'https://docs.adyen.com/errors/bad-request',
                  title: 'Bad request',
                  status: 400,
                  errorCode: '00_400',
                },
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'authentication-session-status-401': {
                summary: 'Unauthorized',
                description: 'Authentication failed.',
                value: {
                  type: 'https://docs.adyen.com/errors/unauthorized',
                  title: 'Unauthorized',
                  status: 401,
                  errorCode: '00_401',
                },
              },
            },
          },
        },
      },
      '422': {
        description: 'Unprocessable entity - session request could not be processed.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'authentication-session-status-422': {
                summary: 'Unprocessable entity',
                description: 'Session token or request fields are semantically invalid.',
                value: {
                  type: 'https://docs.adyen.com/errors/unprocessable-entity',
                  title: 'Unprocessable entity',
                  status: 422,
                  errorCode: '00_422',
                },
              },
            },
          },
        },
      },
      '500': {
        description: 'Internal server error.',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'authentication-session-status-500': {
                summary: 'Internal server error',
                description: 'An internal error occurred while creating a communication session.',
                value: {
                  type: 'https://docs.adyen.com/errors/internal',
                  title: 'Internal error',
                  status: 500,
                  errorCode: '00_500',
                },
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
  ),
  validator('json', toStandardSchemaV1(CertificateLoadingRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
