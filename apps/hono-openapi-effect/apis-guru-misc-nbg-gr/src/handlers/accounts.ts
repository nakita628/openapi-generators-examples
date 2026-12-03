import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OBErrorResponse1Schema,
  OBReadAccount5Schema,
  OBReadBalance1Schema,
  OBReadBeneficiary5Schema,
  OBReadParty2Schema,
  OBReadParty3Schema,
  OBReadScheduledPayment3Schema,
  OBReadStandingOrder6Schema,
  OBReadStatement2Schema,
  OBReadTransaction6Schema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description: 'Get Accounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadAccount5Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadAccount5Schema)),
            },
          },
          description: 'Accounts Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Accounts',
      tags: ['Accounts'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    describeRoute({
      description: 'Get Accounts by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadAccount5Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadAccount5Schema)),
            },
          },
          description: 'Accounts Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Accounts',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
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
  .get(
    '/accounts/:accountId/balances',
    describeRoute({
      description: 'Get Balances by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadBalance1Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadBalance1Schema)),
            },
          },
          description: 'Balances Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Balances',
      tags: ['Balances'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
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
  .get(
    '/accounts/:accountId/beneficiaries',
    describeRoute({
      description: 'Get Beneficiaries by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadBeneficiary5Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadBeneficiary5Schema)),
            },
          },
          description: 'Beneficiaries Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Beneficiaries',
      tags: ['Beneficiaries'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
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
  .get(
    '/accounts/:accountId/parties',
    describeRoute({
      description: 'Get Parties by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OBReadParty3Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadParty3Schema)),
            },
          },
          description: 'Party Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Parties',
      tags: ['Parties'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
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
  .get(
    '/accounts/:accountId/party',
    describeRoute({
      description: 'Get Party by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OBReadParty2Schema)) },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadParty2Schema)),
            },
          },
          description: 'Party Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Party',
      tags: ['Parties'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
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
  .get(
    '/accounts/:accountId/scheduled-payments',
    describeRoute({
      description: 'Get Scheduled Payments by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadScheduledPayment3Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadScheduledPayment3Schema)),
            },
          },
          description: 'Scheduled Payments Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Scheduled Payments',
      tags: ['ScheduledPayments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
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
  .get(
    '/accounts/:accountId/standing-orders',
    describeRoute({
      description: 'Get Standing Orders by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadStandingOrder6Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadStandingOrder6Schema)),
            },
          },
          description: 'Standing Orders Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Standing Orders',
      tags: ['StandingOrders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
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
  .get(
    '/accounts/:accountId/statements',
    describeRoute({
      description: 'Get Statements by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadStatement2Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadStatement2Schema)),
            },
          },
          description: 'Statements Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Statements',
      tags: ['Statements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromStatementDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
          ),
          toStatementDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
          ),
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
  .get(
    '/accounts/:accountId/statements/:statementId',
    describeRoute({
      description: 'Get Statements by Account ID and Statement ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadStatement2Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadStatement2Schema)),
            },
          },
          description: 'Statements Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Statements',
      tags: ['Statements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
          statementId: Schema.NullOr(Schema.String).annotate({ description: 'StatementId' }),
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
  .get(
    '/accounts/:accountId/statements/:statementId/file',
    describeRoute({
      description: 'Get Statement PDF File by Account ID and Statement ID',
      responses: {
        '200': {
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Statements Read',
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
            'application/pdf': {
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
            'application/pdf': {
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
            'application/pdf': {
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Statements',
      tags: ['Statements'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
          statementId: Schema.NullOr(Schema.String).annotate({ description: 'StatementId' }),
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
  .get(
    '/accounts/:accountId/statements/:statementId/transactions',
    describeRoute({
      description: 'Get Transactions by Account ID and Statement ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadTransaction6Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadTransaction6Schema)),
            },
          },
          description: 'Transactions Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Transactions',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
          statementId: Schema.NullOr(Schema.String).annotate({ description: 'StatementId' }),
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
  .get(
    '/accounts/:accountId/transactions',
    describeRoute({
      description: 'Get Transactions by Account ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadTransaction6Schema)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(OBReadTransaction6Schema)),
            },
          },
          description: 'Transactions Read',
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
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
      summary: 'Get Transactions',
      tags: ['Transactions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.NullOr(Schema.String).annotate({ description: 'AccountId' }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromBookingDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
          ),
          toBookingDateTime: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
          ),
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
