import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  IntercomVersionSchema,
  SubscriptionTypeSchema,
  SubscriptionTypeListSchema,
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

export const subscriptionTypesHandler = new Hono()
  .get(
    '/subscription_types',
    describeRoute({
      summary: 'List subscription types',
      tags: ['Subscription Types'],
      operationId: 'listSubscriptionTypes',
      description:
        'You can list all subscription types. A list of subscription type objects will be returned.\n\nRequires the `read_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'list',
                    data: [
                      {
                        type: 'subscription',
                        id: '135',
                        state: 'live',
                        consent_type: 'opt_out',
                        default_translation: {
                          name: 'Newsletters',
                          description: 'Lorem ipsum dolor sit amet',
                          locale: 'en',
                        },
                        translations: [
                          {
                            name: 'Newsletters',
                            description: 'Lorem ipsum dolor sit amet',
                            locale: 'en',
                          },
                        ],
                        content_types: ['email'],
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SubscriptionTypeListSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '06d15b1f-19b0-42cc-aff9-a9d9db39402b',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'e8471b06-3d25-4c9f-b0a8-57fe2d619c3a',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription_types/:id',
    describeRoute({
      summary: 'Retrieve a subscription type',
      tags: ['Subscription Types'],
      operationId: 'getSubscriptionType',
      description:
        'You can fetch the details of a single subscription type by making a GET request to `https://api.intercom.io/subscription_types/<id>`.\n\nRequires the `read_users_companies` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Successful',
          content: {
            'application/json': {
              examples: {
                Successful: {
                  value: {
                    type: 'subscription',
                    id: '135',
                    state: 'live',
                    consent_type: 'opt_out',
                    default_translation: {
                      name: 'Newsletters',
                      description: 'Lorem ipsum dolor sit amet',
                      locale: 'en',
                    },
                    translations: [
                      {
                        name: 'Newsletters',
                        description: 'Lorem ipsum dolor sit amet',
                        locale: 'en',
                      },
                    ],
                    content_types: ['email'],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SubscriptionTypeSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '9d3f28a5-6e07-4b14-8c92-45a0f7d6b318',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: '41c7e95b-08a3-4d62-97f1-6b2d5c8a034e',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Subscription type not found',
          content: {
            'application/json': {
              examples: {
                'Subscription type not found': {
                  value: {
                    type: 'error.list',
                    request_id: '5c1d8f0e-3b7a-4a52-9c21-7e6d4b8f2a10',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
