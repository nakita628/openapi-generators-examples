import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ProducersQueryOrderbySchema,
  SearchQuerySortSchema,
  ExternalLinksSchema,
  ProducersSchema,
  ProducerFullSchema,
  ProducerSchema,
} from '../components'

export const producersHandler = new Hono()
  .get(
    '/producers/:id',
    describeRoute({
      tags: ['producers'],
      operationId: 'getProducerById',
      responses: {
        '200': {
          description: 'Returns producer resource',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: ProducerSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/producers/:id/full',
    describeRoute({
      tags: ['producers'],
      operationId: 'getProducerFullById',
      responses: {
        '200': {
          description: 'Returns producer resource',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: ProducerFullSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/producers/:id/external',
    describeRoute({
      tags: ['producers'],
      operationId: 'getProducerExternal',
      responses: {
        '200': {
          description: "Returns producer's external links",
          content: { 'application/json': { schema: resolver(ExternalLinksSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/producers',
    describeRoute({
      tags: ['producers'],
      operationId: 'getProducers',
      responses: {
        '200': {
          description: 'Returns producers collection',
          content: { 'application/json': { schema: resolver(ProducersSchema) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        order_by: ProducersQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
