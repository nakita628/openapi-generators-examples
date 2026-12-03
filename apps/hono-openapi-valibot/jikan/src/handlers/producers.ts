import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.partial(v.object({ data: ProducerSchema }))) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
              schema: resolver(v.partial(v.object({ data: ProducerFullSchema }))),
            },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          q: v.string(),
          order_by: ProducersQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
