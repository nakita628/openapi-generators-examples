import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OBErrorResponse1Schema, OBReadParty2Schema } from '../components'

export const partyHandler = new Hono().get(
  '/party',
  describeRoute({
    description: 'Get Party',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(OBReadParty2Schema) },
          'application/json; charset=utf-8': { schema: resolver(OBReadParty2Schema) },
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
    'header',
    type({
      'x-fapi-auth-date?': 'string',
      'x-fapi-customer-ip-address?': 'string',
      'x-fapi-interaction-id?': 'string',
      'x-customer-user-agent?': 'string',
      'sandbox-id': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
