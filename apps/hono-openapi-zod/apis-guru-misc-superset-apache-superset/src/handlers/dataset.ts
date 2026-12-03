import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DistincResponseSchemaSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const datasetHandler = new Hono()
  .get(
    '/dataset/',
    describeRoute({
      description: 'Get a list of models',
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
                    .array(DatasetRestApiGetListSchema)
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
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dataset/',
    describeRoute({
      description: 'Create a new Dataset',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.number().exactOptional(),
                  result: DatasetRestApiPostSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Dataset added',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator('json', DatasetRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/',
    describeRoute({
      description: 'Deletes multiple Datasets in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Dataset bulk delete',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/_info',
    describeRoute({
      description: 'Get metadata information about this API resource',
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
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DistincResponseSchemaSchema) } },
          description: 'Distinct field data',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/export/',
    describeRoute({
      description: 'Exports multiple datasets and downloads them as YAML files',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Dataset export',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dataset/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Dataset import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator(
      'form',
      z.object({
        formData: z.file().meta({ description: 'upload file (ZIP or YAML)' }).exactOptional(),
        overwrite: z
          .stringbool()
          .meta({ description: 'overwrite existing datasets?' })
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
    '/dataset/related/:column_name',
    describeRoute({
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
      tags: ['Datasets'],
    }),
    validator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/:pk',
    describeRoute({
      description: 'Get an item model',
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
                  result: DatasetRestApiGetSchema.exactOptional(),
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
      tags: ['Datasets'],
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
    '/dataset/:pk',
    describeRoute({
      description: 'Changes a Dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.number().exactOptional(),
                  result: DatasetRestApiPutSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Dataset changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
    validator('query', z.object({ override_columns: z.stringbool().exactOptional() })),
    validator('json', DatasetRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/:pk',
    describeRoute({
      description: 'Deletes a Dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Dataset delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
  .delete(
    '/dataset/:pk/column/:column_id',
    describeRoute({
      description: 'Delete a Dataset column',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Column deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        column_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dataset/:pk/metric/:metric_id',
    describeRoute({
      description: 'Delete a Dataset metric',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Metric deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
    }),
    validator(
      'param',
      z.object({
        pk: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        metric_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dataset/:pk/refresh',
    describeRoute({
      description: 'Refreshes and updates columns of a dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Dataset delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
    '/dataset/:pk/related_objects',
    describeRoute({
      description: 'Get charts and dashboards count associated to a dataset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DatasetRelatedObjectsResponseSchema) },
          },
          description: 'Query result',
        },
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
