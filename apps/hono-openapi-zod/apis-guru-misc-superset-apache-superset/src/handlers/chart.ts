import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ChartCacheScreenshotResponseSchemaSchema,
  ChartDataAsyncResponseSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartRestApiGetSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  GetFavStarIdsSchemaSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const chartHandler = new Hono()
  .get(
    '/chart/',
    describeRoute({
      description:
        'Get a list of charts, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z
                    .number()
                    .meta({ description: 'The total record count on the backend' })
                    .exactOptional(),
                  description_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description:
                            'The description for the column name. Will be translated by babel',
                          examples: ['A Nice description for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  ids: z
                    .array(z.string())
                    .meta({
                      description: "A list of item ids, useful when you don't know the column id",
                    })
                    .exactOptional(),
                  label_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description: 'The label for the column name. Will be translated by babel',
                          examples: ['A Nice label for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  list_columns: z
                    .array(z.string())
                    .meta({ description: 'A list of columns' })
                    .exactOptional(),
                  list_title: z
                    .string()
                    .meta({
                      description: 'A title to render. Will be translated by babel',
                      examples: ['List Items'],
                    })
                    .exactOptional(),
                  order_columns: z
                    .array(z.string())
                    .meta({ description: 'A list of allowed columns to sort' })
                    .exactOptional(),
                  result: z
                    .array(ChartRestApiGetListSchema)
                    .meta({ description: 'The result from the get list query' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Items from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart/',
    describeRoute({
      description: 'Create a new Chart.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.number().exactOptional(),
                  result: ChartRestApiPostSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Chart added',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('json', ChartRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chart/',
    describeRoute({
      description: 'Deletes multiple Charts in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Charts bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/_info',
    describeRoute({
      description: 'Several metadata information about chart API endpoints.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  add_columns: z.object({}).exactOptional(),
                  edit_columns: z.object({}).exactOptional(),
                  filters: z
                    .object({
                      column_name: z
                        .array(
                          z.object({
                            name: z
                              .string()
                              .meta({ description: 'The filter name. Will be translated by babel' })
                              .exactOptional(),
                            operator: z
                              .string()
                              .meta({
                                description: 'The filter operation key to use on list filters',
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  permissions: z
                    .array(z.string())
                    .meta({ description: 'The user permissions for this API resource' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart/data',
    describeRoute({
      description:
        'Takes a query context constructed in the client and returns payload data response for the given query.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartDataResponseSchemaSchema) } },
          description: 'Query result',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ChartDataAsyncResponseSchemaSchema) } },
          description: 'Async job details',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('json', ChartDataQueryContextSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/data/:cache_key',
    describeRoute({
      description:
        'Takes a query context cache key and returns payload data response for the given query.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartDataResponseSchemaSchema) } },
          description: 'Query result',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('param', z.object({ cache_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/export/',
    describeRoute({
      description: 'Exports multiple charts and downloads them as YAML files',
      responses: {
        '200': {
          content: { 'application/zip': { schema: resolver(z.file()) } },
          description: 'A zip file with chart(s), dataset(s) and database(s) as YAML',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/favorite_status/',
    describeRoute({
      description: 'Check favorited dashboards for current user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetFavStarIdsSchemaSchema) } },
          description: 'None',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Chart import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'form',
      z.object({
        formData: z.file().meta({ description: 'upload file (ZIP)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing databases?' })
          .exactOptional(),
        passwords: z
          .string()
          .meta({ description: 'JSON map of passwords for each file' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/related/:column_name',
    describeRoute({
      description:
        'Get a list of all possible owners for a chart. Use `owners` has the `column_name` parameter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RelatedResponseSchemaSchema) } },
          description: 'Related column data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk',
    describeRoute({
      description: 'Get a chart detail information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  description_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description:
                            'The description for the column name. Will be translated by babel',
                          examples: ['A Nice description for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  id: z.string().meta({ description: 'The item id' }).exactOptional(),
                  label_columns: z
                    .object({
                      column_name: z
                        .string()
                        .meta({
                          description: 'The label for the column name. Will be translated by babel',
                          examples: ['A Nice label for the column'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  result: ChartRestApiGetSchema.exactOptional(),
                  show_columns: z
                    .array(z.string())
                    .meta({ description: 'A list of columns' })
                    .exactOptional(),
                  show_title: z
                    .string()
                    .meta({
                      description: 'A title to render. Will be translated by babel',
                      examples: ['Show Item Details'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Item from Model',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chart/:pk',
    describeRoute({
      description: 'Changes a Chart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.number().exactOptional(),
                  result: ChartRestApiPutSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Chart changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', ChartRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chart/:pk',
    describeRoute({
      description: 'Deletes a Chart.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Chart delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/cache_screenshot/',
    describeRoute({
      description: 'Compute and cache a screenshot.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ChartCacheScreenshotResponseSchemaSchema) },
          },
          description: 'Chart async result',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/data/',
    describeRoute({
      description:
        'Takes a chart ID and uses the query context stored when the chart was saved to return payload data response.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChartDataResponseSchemaSchema) } },
          description: 'Query result',
        },
        '202': {
          content: { 'application/json': { schema: resolver(ChartDataAsyncResponseSchemaSchema) } },
          description: 'Async job details',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ format: z.string().exactOptional(), type: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/screenshot/:digest/',
    describeRoute({
      description: 'Get a computed screenshot from cache.',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Chart thumbnail image',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        digest: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chart/:pk/thumbnail/:digest/',
    describeRoute({
      description: 'Compute or get already computed chart thumbnail from cache.',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Chart thumbnail image',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Charts'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        digest: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
