import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociationSchema, PageOfVariantSetsSchema, VariantSetSchema } from '../components'

export const variationHandler = new Hono()
  .get(
    '/variation/set/',
    describeRoute({
      operationId: 'get_variant_sets_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageOfVariantSetsSchema) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of variant sets',
      tags: ['variation/set'],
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
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2),
              z.literal(10),
              z.literal(20),
              z.literal(30),
              z.literal(40),
              z.literal(50),
            ]),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variation/set/',
    describeRoute({
      operationId: 'post_variant_sets_collection',
      responses: { '200': { description: 'Success' } },
      summary: 'Creates a new variant set',
      tags: ['variation/set'],
    }),
    validator('json', VariantSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/analyze/:id',
    describeRoute({
      operationId: 'get_variant_analyze',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['variation/set'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/archive/:year/:month/:day',
    describeRoute({
      operationId: 'get_variant_sets_archive_collection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PageOfVariantSetsSchema) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of variant sets from a specified time period',
      tags: ['variation/set'],
    }),
    validator(
      'param',
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        month: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        day: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(2),
              z.literal(10),
              z.literal(20),
              z.literal(30),
              z.literal(40),
              z.literal(50),
            ]),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variation/set/:id',
    describeRoute({
      operationId: 'get_variant_set_item',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariantSetSchema) } },
          description: 'Success',
        },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Returns a variant set',
      tags: ['variation/set'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/variation/set/:id',
    describeRoute({
      operationId: 'put_variant_set_item',
      responses: {
        '204': { description: 'VariantSet successfully updated.' },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Updates a variant set',
      tags: ['variation/set'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', VariantSetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variation/set/:id',
    describeRoute({
      operationId: 'delete_variant_set_item',
      responses: {
        '204': { description: 'VariantSet successfully deleted.' },
        '404': { description: 'VariantSet not found.' },
      },
      summary: 'Deletes variant set',
      tags: ['variation/set'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
