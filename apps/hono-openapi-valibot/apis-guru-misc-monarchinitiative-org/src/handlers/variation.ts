import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [2, 10, 20, 30, 40, 50] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2),
                v.literal(10),
                v.literal(20),
                v.literal(30),
                v.literal(40),
                v.literal(50),
              ]),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(AssociationSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matches',
      tags: ['variation/set'],
    }),
    validator('param', v.object({ id: v.string() })),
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
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        month: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        day: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [2, 10, 20, 30, 40, 50] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2),
                v.literal(10),
                v.literal(20),
                v.literal(30),
                v.literal(40),
                v.literal(50),
              ]),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
