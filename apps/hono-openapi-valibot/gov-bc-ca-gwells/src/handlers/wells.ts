import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { WellDetailSchema, WellListSchema, WellTagSearchSchema } from '../components'

export const wellsHandler = new Hono()
  .get(
    '/wells/',
    describeRoute({
      description: 'returns a list of wells',
      operationId: 'wells_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.pipe(v.string(), v.url())),
                  previous: v.optional(v.pipe(v.string(), v.url())),
                  results: v.array(WellListSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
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
    '/wells/tags/',
    describeRoute({
      description: 'seach for wells by tag or owner',
      operationId: 'wells_tags_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(WellTagSearchSchema)) } },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator('query', v.partial(v.object({ search: v.string(), ordering: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:tag/files',
    describeRoute({
      description: 'list files found for the well identified in the uri',
      operationId: 'wells_files_list',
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
      tags: ['wells'],
    }),
    validator('param', v.object({ tag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wells/:well_tag_number',
    describeRoute({
      description: 'Return well detail.\nThis view is open to all, and has no permissions.',
      operationId: 'wells_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WellDetailSchema) } },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'param',
      v.object({
        well_tag_number: v.pipe(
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
