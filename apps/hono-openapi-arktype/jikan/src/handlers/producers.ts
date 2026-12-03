import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type({ 'data?': ProducerSchema })) } },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
            'application/json': { schema: resolver(type({ 'data?': ProducerFullSchema })) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': 'string',
        'order_by?': ProducersQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
