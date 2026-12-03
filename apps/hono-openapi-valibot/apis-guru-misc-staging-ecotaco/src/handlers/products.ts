import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('header', v.partial(v.object({ accept: v.string(), 'accept-language': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ accept: v.string(), 'accept-language': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
