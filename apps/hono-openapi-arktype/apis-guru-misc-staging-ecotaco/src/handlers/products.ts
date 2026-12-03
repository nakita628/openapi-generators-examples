import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productsHandler = new Hono()
  .get(
    '/products',
    describeRoute({
      description: '',
      operationId: 'List all products',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      product: {
                        description: 'Transport de personne à la demande (VTC / DREAL / Taxi)',
                        id: 1,
                        name: 'Transport à la demande',
                        product_type: 'transport_person',
                      },
                    },
                    {
                      product: {
                        description: 'Transport de colis',
                        id: 2,
                        name: 'Transport de colis',
                        product_type: 'package_delivery',
                      },
                    },
                  ],
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List all products',
      tags: ['Products'],
    }),
    validator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:id',
    describeRoute({
      description: '',
      operationId: 'Get a Product',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    product: {
                      description: 'Transport de personne à la demande (VTC / DREAL / Taxi)',
                      id: 1,
                      name: 'Transport à la demande',
                      product_type: 'transport_person',
                    },
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Product',
      tags: ['Products'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'accept?': 'string', 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
