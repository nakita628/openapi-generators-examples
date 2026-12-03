import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PartialSkinInfoSchema, SkinInfoSchema, DelayInfoResponse } from '../components'

export const getHandler = new Hono()
  .get(
    '/get/delay',
    describeRoute({
      responses: { '200': DelayInfoResponse },
      security: [{ apiKey: [], bearerAuth: [] }],
      tags: ['get'],
    }),
    validator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/id/:id',
    describeRoute({
      description: 'Deprecated. Use /get/uuid instead.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SkinInfoSchema) } },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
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
    validator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/list/:page',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'filter?': 'string',
                  page: type({
                    'amount?': 'number.integer',
                    'index?': 'number.integer',
                    'total?': 'number.integer',
                  }),
                  skins: type(PartialSkinInfoSchema).array(),
                }),
              ),
            },
          },
          description: 'Skin Info List',
        },
      },
      tags: ['get'],
    }),
    validator(
      'param',
      type({
        page: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/get/uuid/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SkinInfoSchema) } },
          description: 'Skin Info',
        },
      },
      tags: ['get'],
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
