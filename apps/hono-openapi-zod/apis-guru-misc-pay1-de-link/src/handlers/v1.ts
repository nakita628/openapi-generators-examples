import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        merchantId: z.string().regex(/[0-9]+/),
        accountId: z.string().regex(/[0-9]+/),
        portalId: z.string().regex(/[0-9]+/),
        mode: z.string().regex(/live|test/),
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
      z.object({ linkId: z.string().regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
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
      z.object({ linkId: z.string().regex(/[0N1RWU4X6F8Z9ALBQC3EG5HJKM2PS7TVDY]{32}/) }),
    ),
    validator('json', LinkCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
