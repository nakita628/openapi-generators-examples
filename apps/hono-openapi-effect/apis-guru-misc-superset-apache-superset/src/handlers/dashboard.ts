import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'The total record count on the backend',
                      }),
                    ),
                    description_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The description for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The label for the column name. Will be translated by babel',
                            jsonSchemaExamples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    list_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['List Items'],
                      }),
                    ),
                    order_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(DashboardRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DashboardRestApiPostSchema),
                  }),
                ),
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
    validator('json', Schema.toStandardSchemaV1(DashboardRestApiPostSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    add_columns: Schema.optionalKey(Schema.Struct({})),
                    edit_columns: Schema.optionalKey(Schema.Struct({})),
                    filters: Schema.optionalKey(
                      Schema.Struct({
                        column_name: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The user permissions for this API resource',
                      }),
                    ),
                  }),
                ),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema)),
            },
          },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP or JSON)' }),
          ),
          overwrite: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'overwrite existing databases?' }),
          ),
          passwords: Schema.optionalKey(
            Schema.String.annotate({ description: 'JSON map of passwords for each file' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/related/:column_name',
    describeRoute({
      description: 'Get a list of all possible owners for a dashboard.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(DashboardGetResponseSchemaSchema) }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Array(ChartEntityResponseSchemaSchema)),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(Schema.Array(DashboardDatasetSchemaSchema)),
                  }),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DashboardRestApiPutSchema),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DashboardRestApiPutSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboard/:pk/thumbnail/:digest/',
    describeRoute({
      description: 'Compute async or get already computed dashboard thumbnail from cache.',
      responses: {
        '200': {
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'Dashboard thumbnail image',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          digest: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
