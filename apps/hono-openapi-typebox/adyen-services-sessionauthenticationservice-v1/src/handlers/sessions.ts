import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthenticationSessionRequestSchema,
  AuthenticationSessionResponseSchema,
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

export const sessionsHandler = new Hono().post(
  '/sessions',
  describeRoute({
    tags: ['Session authentication'],
    summary: 'Create a session token',
    description:
      'Creates a session token that is required to integrate [components](https://docs.adyen.com/platforms/components-overview).\n\nThe response contains encrypted session data. The front end then uses the session data to make the required server-side calls for the component.\n\nTo create a token, you must meet specific requirements. These requirements vary depending on the type of component. For more information, see the documentation for [Onboarding](https://docs.adyen.com/platforms/onboard-users/components) and [Platform Experience](https://docs.adyen.com/platforms/build-user-dashboards) components.\n\n',
    operationId: 'post-sessions',
    responses: {
      '200': {
        description: 'Successful operation',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AuthenticationSessionResponseSchema)),
            examples: {
              'create-session-onboarding': {
                summary: 'Session token created',
                description: 'Response to be proxied to embedded components',
                value: {
                  id: '11a1e60a-18b0-4dda-9258-e0ae29e1e2a3',
                  token: 'eyJraWQiOiJwbGF0Zm9ybWNvbGRlciI...',
                },
              },
              'create-session-platform': {
                summary: 'Session token created',
                description: 'Response to be proxied to embedded components',
                value: {
                  id: '11a1e60a-18b0-4dda-9258-e0ae29e1e2a3',
                  token: 'eyJraWQiOiJwbGF0Zm9ybWNvbGRlciI...',
                },
              },
            },
          },
        },
      },
      '400': {
        description: 'Bad request',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'create-session-400': {
                summary: 'Bad request',
                description:
                  'Response returned when request parsing has failed or some request fields were invalid.',
                value: {
                  type: 'https://docs.adyen.com/errors/bad-request',
                  errorCode: '00_400',
                  title: 'Bad request',
                  detail: 'Unable to map request body',
                  requestId: 'c49d45e20aec9a0f20c908343da5ebc3',
                  status: 400,
                  invalidFields: [{ name: 'product', message: 'Field key/value incorrect' }],
                },
              },
            },
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'create-session-401': {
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
      '403': {
        description: 'Forbidden',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            examples: {
              'create-session-403': {
                summary: 'Forbidden',
                description:
                  "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                value: {
                  type: 'https://docs.adyen.com/errors/forbidden',
                  errorCode: '00_403',
                  title: 'Forbidden',
                  detail: "User doesn't have access to all token policy resources",
                  requestId: 'd42c493b5176df89e51516c6060cc34c',
                  status: 403,
                },
              },
            },
          },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(AuthenticationSessionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
