import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AquiferSchema, AquiferSerializerBasicSchema } from '../components'

export const aquifersHandler = new Hono()
  .get(
    '/aquifers/',
    describeRoute({
      description: 'return a list of aquifers',
      operationId: 'aquifers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(AquiferSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['aquifers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          aquifer_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          ordering: v.string(),
          search: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifers/names/',
    describeRoute({
      description: 'List all aquifers in a simplified format',
      operationId: 'aquifers_names_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(AquiferSerializerBasicSchema)) },
          },
          description: '',
        },
      },
      tags: ['aquifers'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aquifers/:aquifer_id/',
    describeRoute({
      description: 'return details of aquifers',
      operationId: 'aquifers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AquiferSchema) } },
          description: '',
        },
      },
      tags: ['aquifers'],
    }),
    validator(
      'param',
      v.object({
        aquifer_id: v.pipe(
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
    '/aquifers/:aquifer_id/files',
    describeRoute({
      description: 'list files found for the aquifer identified in the uri',
      operationId: 'aquifers_files_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
                    public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['aquifers'],
    }),
    validator('param', v.object({ aquifer_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
