import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  RelatedResponseSchemaSchema,
  ReportExecutionLogRestApiGetSchema,
  ReportExecutionLogRestApiGetListSchema,
  ReportScheduleRestApiGetSchema,
  ReportScheduleRestApiGetListSchema,
  ReportScheduleRestApiPostSchema,
  ReportScheduleRestApiPutSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _422Response,
  _500Response,
} from '../components'

export const reportHandler = new Hono()
  .get(
    '/report/',
    describeRoute({
      description:
        'Get a list of report schedules, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
                      Schema.Array(ReportScheduleRestApiGetListSchema).annotate({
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
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/report/',
    describeRoute({
      description: 'Create a report schedule',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ReportScheduleRestApiPostSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Report schedule added',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Report Schedules'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReportScheduleRestApiPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/report/',
    describeRoute({
      description: 'Deletes multiple report schedules in a bulk operation.',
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
          description: 'Report Schedule bulk delete',
        },
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/_info',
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
      tags: ['Report Schedules'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/related/:column_name',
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
      tags: ['Report Schedules'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/:pk',
    describeRoute({
      description: 'Get a report schedule',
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
                    result: Schema.optionalKey(ReportScheduleRestApiGetSchema),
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
      tags: ['Report Schedules'],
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
    '/report/:pk',
    describeRoute({
      description: 'Update a report schedule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number),
                    result: Schema.optionalKey(ReportScheduleRestApiPutSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Report Schedule changed',
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Report Schedules'],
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
    validator('json', Schema.toStandardSchemaV1(ReportScheduleRestApiPutSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/report/:pk',
    describeRoute({
      description: 'Delete a report schedule',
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
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Report Schedules'],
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
    '/report/:pk/log/',
    describeRoute({
      description:
        'Get a list of report schedule logs, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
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
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'A list of log ids' }),
                    ),
                    result: Schema.optionalKey(
                      Schema.Array(ReportExecutionLogRestApiGetListSchema).annotate({
                        description: 'The result from the get list query',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Items from logs',
        },
        '400': _400Response,
        '401': _401Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Report Schedules'],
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
    '/report/:pk/log/:log_id',
    describeRoute({
      description: 'Get a report schedule log',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The log id' })),
                    result: Schema.optionalKey(ReportExecutionLogRestApiGetSchema),
                  }),
                ),
              ),
            },
          },
          description: 'Item log',
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '422': _422Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Report Schedules'],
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
          log_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
