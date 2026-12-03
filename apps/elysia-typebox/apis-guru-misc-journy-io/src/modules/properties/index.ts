import { Elysia } from 'elysia'
import { PropertiesModel } from './model'

export const properties = new Elysia()
  .get('/properties/accounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: PropertiesModel.getAccountPropertiesResponse200,
      400: PropertiesModel.getAccountPropertiesResponse400,
      401: PropertiesModel.getAccountPropertiesResponse401,
      403: PropertiesModel.getAccountPropertiesResponse403,
      429: PropertiesModel.getAccountPropertiesResponse429,
      500: PropertiesModel.getAccountPropertiesResponse500,
    },
    detail: {
      tags: ['Properties'],
      summary: 'Get account properties',
      description: 'Endpoint to list account properties.',
      operationId: 'getAccountProperties',
    },
  })
  .get('/properties/users', () => { throw new Error('Not implemented') }, {
    response: {
      200: PropertiesModel.getUserPropertiesResponse200,
      400: PropertiesModel.getUserPropertiesResponse400,
      401: PropertiesModel.getUserPropertiesResponse401,
      403: PropertiesModel.getUserPropertiesResponse403,
      429: PropertiesModel.getUserPropertiesResponse429,
      500: PropertiesModel.getUserPropertiesResponse500,
    },
    detail: {
      tags: ['Properties'],
      summary: 'Get user properties',
      description: 'Endpoint to list user properties.',
      operationId: 'getUserProperties',
    },
  })
