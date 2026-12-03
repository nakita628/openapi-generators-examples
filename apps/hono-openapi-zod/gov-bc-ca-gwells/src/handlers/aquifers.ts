import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z.int(),
                  next: z.url().exactOptional(),
                  previous: z.url().exactOptional(),
                  results: z.array(AquiferSchema),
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
      z.object({
        aquifer_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(AquiferSerializerBasicSchema)) },
          },
          description: '',
        },
      },
      tags: ['aquifers'],
    }),
    validator('query', z.object({ search: z.string().exactOptional() })),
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
      z.object({
        aquifer_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  private: z
                    .array(
                      z.object({
                        name: z.string().exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  public: z
                    .array(
                      z.object({
                        name: z.string().exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['aquifers'],
    }),
    validator('param', z.object({ aquifer_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
