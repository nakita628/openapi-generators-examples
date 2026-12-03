import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { TokenModel } from './model'

export const token = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/token', () => { throw new Error('Not implemented') }, {
    response: {
      200: TokenModel.listTokensResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Token'],
      summary: 'List Tokens',
      description: 'Return a list of all tokens for the current Vendor',
      operationId: 'listTokens',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: TokenModel.createTokenBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Token'],
      summary: 'Create token',
      description: "Create token by 'tokenType' and additional token parameters",
      operationId: 'createToken',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/token/:tokenNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokenModel.getTokenParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Token'],
      summary: 'Get token',
      description: "Return a token by 'tokenNumber'",
      operationId: 'getToken',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/token/:tokenNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokenModel.deleteTokenParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Token'],
      summary: 'Delete token',
      description: "Delete a token by 'number'",
      operationId: 'deleteToken',
      security: [{ basicAuth: [] }],
    },
  })
