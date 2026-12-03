import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.number(),
                      v.description('The total record count on the backend'),
                    ),
                    description_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The description for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice description for the column'] }),
                        ),
                      }),
                    ),
                    ids: v.pipe(
                      v.array(v.string()),
                      v.description("A list of item ids, useful when you don't know the column id"),
                    ),
                    label_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The label for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice label for the column'] }),
                        ),
                      }),
                    ),
                    list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
                    list_title: v.pipe(
                      v.string(),
                      v.description('A title to render. Will be translated by babel'),
                      v.metadata({ examples: ['List Items'] }),
                    ),
                    order_columns: v.pipe(
                      v.array(v.string()),
                      v.description('A list of allowed columns to sort'),
                    ),
                    result: v.pipe(
                      v.array(ReportScheduleRestApiGetListSchema),
                      v.description('The result from the get list query'),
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
                v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPostSchema })),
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
    validator('json', ReportScheduleRestApiPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/report/',
    describeRoute({
      description: 'Deletes multiple report schedules in a bulk operation.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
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
                v.partial(
                  v.object({
                    add_columns: v.object({}),
                    edit_columns: v.object({}),
                    filters: v.partial(
                      v.object({
                        column_name: v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.string(),
                                v.description('The filter name. Will be translated by babel'),
                              ),
                              operator: v.pipe(
                                v.string(),
                                v.description('The filter operation key to use on list filters'),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    permissions: v.pipe(
                      v.array(v.string()),
                      v.description('The user permissions for this API resource'),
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
          content: { 'application/json': { schema: resolver(RelatedResponseSchemaSchema) } },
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
    validator('param', v.object({ column_name: v.string() })),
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
                v.partial(
                  v.object({
                    description_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The description for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice description for the column'] }),
                        ),
                      }),
                    ),
                    id: v.pipe(v.string(), v.description('The item id')),
                    label_columns: v.partial(
                      v.object({
                        column_name: v.pipe(
                          v.string(),
                          v.description(
                            'The label for the column name. Will be translated by babel',
                          ),
                          v.metadata({ examples: ['A Nice label for the column'] }),
                        ),
                      }),
                    ),
                    result: ReportScheduleRestApiGetSchema,
                    show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
                    show_title: v.pipe(
                      v.string(),
                      v.description('A title to render. Will be translated by babel'),
                      v.metadata({ examples: ['Show Item Details'] }),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
                v.partial(v.object({ id: v.number(), result: ReportScheduleRestApiPutSchema })),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', ReportScheduleRestApiPutSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/report/:pk',
    describeRoute({
      description: 'Delete a report schedule',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ message: v.string() }))) },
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
                v.partial(
                  v.object({
                    count: v.pipe(
                      v.number(),
                      v.description('The total record count on the backend'),
                    ),
                    ids: v.pipe(v.array(v.string()), v.description('A list of log ids')),
                    result: v.pipe(
                      v.array(ReportExecutionLogRestApiGetListSchema),
                      v.description('The result from the get list query'),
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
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
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('The log id')),
                    result: ReportExecutionLogRestApiGetSchema,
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
      v.object({
        pk: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        log_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
