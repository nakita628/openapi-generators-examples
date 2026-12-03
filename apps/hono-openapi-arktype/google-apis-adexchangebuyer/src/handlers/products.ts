import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetOffersResponseSchema, ProductSchema } from '../components'

export const productsHandler = new Hono()
  .get(
    '/products/search',
    describeRoute({
      description: 'Gets the requested product.',
      operationId: 'adexchangebuyer.products.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetOffersResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['products'],
    }),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'pqlQuery?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:productId',
    describeRoute({
      description: 'Gets the requested product by id.',
      operationId: 'adexchangebuyer.products.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', type({ productId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
