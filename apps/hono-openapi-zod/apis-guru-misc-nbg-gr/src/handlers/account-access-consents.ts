import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(OBReadConsentResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBReadConsentResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    validator('json', OBReadConsent1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account-access-consents/:consentId',
    describeRoute({
      description: 'Get Account Access Consents by Consent ID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OBReadConsentResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBReadConsentResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
      z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) }),
    ),
    validator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
            'application/json': { schema: resolver(OBErrorResponse1Schema) },
            'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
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
      z.object({ consentId: z.string().nullable().meta({ description: 'ConsentId' }) }),
    ),
    validator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
