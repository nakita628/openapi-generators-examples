import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OBErrorResponse1Schema,
  OBReadConsent1Schema,
  OBReadConsentResponse1Schema,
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

export const accountAccessConsentsHandler = new Hono()
  .post(
    '/account-access-consents',
    describeRoute({
      description: 'Create Account Access Consents',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
            },
          },
          description: 'Account Access Consents Created',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Bad request',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Forbidden',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '406': {
          description: 'Not Acceptable',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Internal Server Error',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
      },
      security: [
        {
          'Client-Credentials-Token': ['sandbox-uk-account-info-api-v1', 'accounts'],
          'Client-Id': [],
        },
      ],
      summary: 'Create Account Access Consents',
      tags: ['AccountAccess'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(Type.String()),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          'x-customer-user-agent': Type.Optional(Type.String()),
          'sandbox-id': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OBReadConsent1Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-access-consents/:consentId',
    describeRoute({
      description: 'Get Account Access Consents by Consent ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBReadConsentResponse1Schema)),
            },
          },
          description: 'Account Access Consents Read',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Bad request',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Forbidden',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '406': {
          description: 'Not Acceptable',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Internal Server Error',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
      },
      security: [
        {
          'Client-Credentials-Token': ['sandbox-uk-account-info-api-v1', 'accounts'],
          'Client-Id': [],
        },
      ],
      summary: 'Get Account Access Consents',
      tags: ['AccountAccess'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          consentId: Type.Union([Type.String({ description: 'ConsentId' }), Type.Null()]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(Type.String()),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          'x-customer-user-agent': Type.Optional(Type.String()),
          'sandbox-id': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account-access-consents/:consentId',
    describeRoute({
      description: 'Delete Account Access Consents by Consent ID',
      responses: {
        '204': {
          description: 'Account Access Consents Deleted',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Bad request',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Forbidden',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '405': {
          description: 'Method Not Allowed',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '406': {
          description: 'Not Acceptable',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
            },
          },
          description: 'Internal Server Error',
          headers: {
            'x-fapi-interaction-id': {
              description: 'An RFC4122 UID used as a correlation id',
              schema: {
                description: 'An RFC4122 UID used as a correlation id',
                format: '',
                type: 'string',
              },
            },
          },
        },
      },
      security: [
        {
          'Client-Credentials-Token': ['sandbox-uk-account-info-api-v1', 'accounts'],
          'Client-Id': [],
        },
      ],
      summary: 'Delete Account Access Consents',
      tags: ['AccountAccess'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          consentId: Type.Union([Type.String({ description: 'ConsentId' }), Type.Null()]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-fapi-auth-date': Type.Optional(Type.String()),
          'x-fapi-customer-ip-address': Type.Optional(Type.String()),
          'x-fapi-interaction-id': Type.Optional(Type.String()),
          'x-customer-user-agent': Type.Optional(Type.String()),
          'sandbox-id': Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
