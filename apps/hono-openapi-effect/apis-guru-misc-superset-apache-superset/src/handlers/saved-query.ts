import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DistincResponseSchemaSchema,
  RelatedResponseSchemaSchema,
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  _400Response,
  _401Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const savedQueryHandler = new Hono()
  .get(
    '/saved_query/',
    describeRoute({
      description:
        'Get a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
                      Schema.Array(SavedQueryRestApiGetListSchema).annotate({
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
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saved_query/',
    describeRoute({
      description: 'Create a saved query',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String),
                    result: Schema.optionalKey(SavedQueryRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item inserted',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    validator('json', Schema.toStandardSchemaV1(SavedQueryRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_query/',
    describeRoute({
      description: 'Deletes multiple saved queries in a bulk operation.',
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
          description: 'Saved queries bulk delete',
        },
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/_info',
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
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/distinct/:column_name',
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
      tags: ['Queries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/export/',
    describeRoute({
      description: 'Exports multiple saved queries and downloads them as YAML files',
      responses: {
        '200': {
          content: {
            'application/zip': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'A zip file with saved query(ies) and database(s) as YAML',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/saved_query/import/',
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
          description: 'Saved Query import result',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          formData: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'upload file (ZIP)' }),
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
              .annotate({ description: 'overwrite existing saved queries?' }),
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
    '/saved_query/related/:column_name',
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
      tags: ['Queries'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/saved_query/:pk',
    describeRoute({
      description: 'Get a saved query',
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
                    result: Schema.optionalKey(SavedQueryRestApiGetSchema),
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
      tags: ['Queries'],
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
    '/saved_query/:pk',
    describeRoute({
      description: 'Update a saved query',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(SavedQueryRestApiPutSchema) }),
                ),
              ),
            },
          },
          description: 'Item changed',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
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
    validator('json', Schema.toStandardSchemaV1(SavedQueryRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/saved_query/:pk',
    describeRoute({
      description: 'Delete saved query',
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
          description: 'Item deleted',
        },
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Queries'],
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
