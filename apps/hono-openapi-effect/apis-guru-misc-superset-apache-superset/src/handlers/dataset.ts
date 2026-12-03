import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                      Schema.Array(DatasetRestApiGetListSchema).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DatasetRestApiPostSchema),
                  }),
                ),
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
    validator('json', Schema.toStandardSchemaV1(DatasetRestApiPostSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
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
      tags: ['Datasets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/distinct/:column_name',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DistincResponseSchemaSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dataset/export/',
    describeRoute({
      description: 'Exports multiple datasets and downloads them as YAML files',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP or YAML)' }),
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
              .annotate({ description: 'overwrite existing datasets?' }),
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
    '/dataset/related/:column_name',
    describeRoute({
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
      tags: ['Datasets'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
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
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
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
                    result: Schema.optionalKey(DatasetRestApiGetSchema),
                    show_columns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
                    ),
                    show_title: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A title to render. Will be translated by babel',
                        jsonSchemaExamples: ['Show Item Details'],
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
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Datasets'],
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
  .put(
    '/dataset/:pk',
    describeRoute({
      description: 'Changes a Dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(DatasetRestApiPutSchema),
                  }),
                ),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override_columns: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DatasetRestApiPutSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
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
  .delete(
    '/dataset/:pk/column/:column_id',
    describeRoute({
      description: 'Delete a Dataset column',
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
          column_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .delete(
    '/dataset/:pk/metric/:metric_id',
    describeRoute({
      description: 'Delete a Dataset metric',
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
          metric_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .put(
    '/dataset/:pk/refresh',
    describeRoute({
      description: 'Refreshes and updates columns of a dataset',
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
    '/dataset/:pk/related_objects',
    describeRoute({
      description: 'Get charts and dashboards count associated to a dataset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetRelatedObjectsResponseSchema)),
            },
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
