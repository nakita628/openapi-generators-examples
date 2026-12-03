import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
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
      z.object({
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
