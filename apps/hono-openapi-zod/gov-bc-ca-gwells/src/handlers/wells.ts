import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z.int(),
                  next: z.url().exactOptional(),
                  previous: z.url().exactOptional(),
                  results: z.array(WellListSchema),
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
      z.object({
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
    '/wells/tags/',
    describeRoute({
      description: 'seach for wells by tag or owner',
      operationId: 'wells_tags_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(WellTagSearchSchema)) } },
          description: '',
        },
      },
      tags: ['wells'],
    }),
    validator(
      'query',
      z.object({ search: z.string().exactOptional(), ordering: z.string().exactOptional() }),
    ),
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
      tags: ['wells'],
    }),
    validator('param', z.object({ tag: z.string() })),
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
      z.object({
        well_tag_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
