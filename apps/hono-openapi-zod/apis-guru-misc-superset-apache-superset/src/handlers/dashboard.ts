import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ChartEntityResponseSchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  GetFavStarIdsSchemaSchema,
  RelatedResponseSchemaSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const dashboardHandler = new Hono()
  .get(
    '/dashboard/',
    describeRoute({
      description:
        'Get a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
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
                    .array(DashboardRestApiGetListSchema)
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
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboard/',
    describeRoute({
      description: 'Create a new Dashboard.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.number().exactOptional(),
                  result: DashboardRestApiPostSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Dashboard added',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
    }),
    validator('json', DashboardRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboard/',
    describeRoute({
      description: 'Deletes multiple Dashboards in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Dashboard bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/_info',
    describeRoute({
      description: 'Several metadata information about dashboard API endpoints.',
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
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/export/',
    describeRoute({
      description: 'Exports multiple Dashboards and downloads them as YAML files.',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Dashboard export',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/favorite_status/',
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
      tags: ['Dashboards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboard/import/',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Dashboard import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
    }),
    validator(
      'form',
      z.object({
        formData: z.file().meta({ description: 'upload file (ZIP or JSON)' }).exactOptional(),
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
    '/dashboard/related/:column_name',
    describeRoute({
      description: 'Get a list of all possible owners for a dashboard.',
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
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ column_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug',
    describeRoute({
      description: 'Get a dashboard detail information.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ result: DashboardGetResponseSchemaSchema.exactOptional() }),
              ),
            },
          },
          description: 'Dashboard',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug/charts',
    describeRoute({
      description: 'Get the chart definitions for a given dashboard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ result: z.array(ChartEntityResponseSchemaSchema).exactOptional() }),
              ),
            },
          },
          description: 'Dashboard chart definitions',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:id_or_slug/datasets',
    describeRoute({
      description:
        "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({ result: z.array(DashboardDatasetSchemaSchema).exactOptional() }),
              ),
            },
          },
          description: 'Dashboard dataset definitions',
        },
        '302': { description: 'Redirects to the current digest' },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
    }),
    validator('param', z.object({ id_or_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboard/:pk',
    describeRoute({
      description: 'Changes a Dashboard.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: z.number().exactOptional(),
                  result: DashboardRestApiPutSchema.exactOptional(),
                }),
              ),
            },
          },
          description: 'Dashboard changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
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
    validator('json', DashboardRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboard/:pk',
    describeRoute({
      description: 'Deletes a Dashboard.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Dashboard deleted',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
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
    '/dashboard/:pk/thumbnail/:digest/',
    describeRoute({
      description: 'Compute async or get already computed dashboard thumbnail from cache.',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Dashboard thumbnail image',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Thumbnail does not exist on cache, fired async to compute',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Dashboards'],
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
