import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { LinkCreateRequestSchema, LinkResponseSchema, PageLinkResponseSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/payment-links',
    describeRoute({
      operationId: 'getPaymentLinks',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageLinkResponseSchema) } },
          description: 'default response',
        },
      },
      security: [{ getMultipleAuth: [] }],
      summary: 'List all payment links.',
      tags: ['Link Management'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        merchantId: type('string').and(/[0-9]+/),
        accountId: type('string').and(/[0-9]+/),
        portalId: type('string').and(/[0-9]+/),
        mode: type('string').and(/live|test/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment-links',
    describeRoute({
      operationId: 'createPaymentLink',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkResponseSchema) } },
          description: 'default response',
        },
      },
      security: [{ createAuth: [] }],
      summary: 'Create a payment link.',
      tags: ['Link Management'],
    }),
    validator('json', LinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment-links/:linkId',
    describeRoute({
      operationId: 'getPaymentLink',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkResponseSchema) } },
          description: 'default response',
        },
      },
      security: [{ getSingleAuth: [] }],
      summary: 'Get payment link by id.',
      tags: ['Link Management'],
    }),
    validator(
      'param',
      type({ linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payment-links/:linkId',
    describeRoute({
      operationId: 'updatePaymentLink',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkResponseSchema) } },
          description: 'default response',
        },
      },
      security: [{ createAuth: [] }],
      summary: 'Update a payment link.',
      tags: ['Link Management'],
    }),
    validator(
      'param',
      type({ linkId: type('string').and(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
    ),
    validator('json', LinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
