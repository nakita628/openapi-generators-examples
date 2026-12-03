import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OBErrorResponse1Schema,
  OBReadConsent1Schema,
  OBReadConsentResponse1Schema,
} from '../components'

export const accountAccessConsentsHandler = new Hono()
  .post(
    '/account-access-consents',
    describeRoute({
      description: 'Create Account Access Consents',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadConsentResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadConsentResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(Schema.String),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'sandbox-id': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OBReadConsent1Schema)),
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
              schema: resolver(Schema.toStandardSchemaV1(OBReadConsentResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadConsentResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentId: Schema.NullOr(Schema.String).annotate({ description: 'ConsentId' }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(Schema.String),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'sandbox-id': Schema.String,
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBErrorResponse1Schema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentId: Schema.NullOr(Schema.String).annotate({ description: 'ConsentId' }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-fapi-auth-date': Schema.optionalKey(Schema.String),
          'x-fapi-customer-ip-address': Schema.optionalKey(Schema.String),
          'x-fapi-interaction-id': Schema.optionalKey(Schema.String),
          'x-customer-user-agent': Schema.optionalKey(Schema.String),
          'sandbox-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
