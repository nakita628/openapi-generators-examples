import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Number({ description: 'The total record count on the backend' }),
                    ),
                    description_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The description for the column name. Will be translated by babel',
                            examples: ['A Nice description for the column'],
                          }),
                        ),
                      }),
                    ),
                    ids: Type.Optional(
                      Type.Array(Type.String(), {
                        description: "A list of item ids, useful when you don't know the column id",
                      }),
                    ),
                    label_columns: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.String({
                            description:
                              'The label for the column name. Will be translated by babel',
                            examples: ['A Nice label for the column'],
                          }),
                        ),
                      }),
                    ),
                    list_columns: Type.Optional(
                      Type.Array(Type.String(), { description: 'A list of columns' }),
                    ),
                    list_title: Type.Optional(
                      Type.String({
                        description: 'A title to render. Will be translated by babel',
                        examples: ['List Items'],
                      }),
                    ),
                    order_columns: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'A list of allowed columns to sort',
                      }),
                    ),
                    result: Type.Optional(
                      Type.Array(DashboardRestApiGetListSchema, {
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(DashboardRestApiPostSchema),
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
    validator('json', toStandardSchemaV1(DashboardRestApiPostSchema)),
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
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    add_columns: Type.Optional(Type.Object({})),
                    edit_columns: Type.Optional(Type.Object({})),
                    filters: Type.Optional(
                      Type.Object({
                        column_name: Type.Optional(
                          Type.Array(
                            Type.Object({
                              name: Type.Optional(
                                Type.String({
                                  description: 'The filter name. Will be translated by babel',
                                }),
                              ),
                              operator: Type.Optional(
                                Type.String({
                                  description: 'The filter operation key to use on list filters',
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: Type.Optional(
                      Type.Array(Type.String(), {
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
            'application/json': { schema: resolver(toStandardSchemaV1(GetFavStarIdsSchemaSchema)) },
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
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(
        Type.Object({
          formData: Type.Optional(Type.String({ description: 'upload file (ZIP or JSON)' })),
          overwrite: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          passwords: Type.Optional(
            Type.String({ description: 'JSON map of passwords for each file' }),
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
              schema: resolver(toStandardSchemaV1(RelatedResponseSchemaSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ column_name: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({ result: Type.Optional(DashboardGetResponseSchemaSchema) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id_or_slug: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(Type.Array(ChartEntityResponseSchemaSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id_or_slug: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({ result: Type.Optional(Type.Array(DashboardDatasetSchemaSchema)) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ id_or_slug: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Number()),
                    result: Type.Optional(DashboardRestApiPutSchema),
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
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DashboardRestApiPutSchema)),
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
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dashboard thumbnail image',
        },
        '202': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ message: Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(
        Type.Object({
          pk: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          digest: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
