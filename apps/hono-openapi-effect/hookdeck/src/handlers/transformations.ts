import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  APIErrorResponseSchema,
  TransformationExecutionSchema,
  TransformationSchema,
  TransformationPaginatedResultSchema,
  TransformationExecutorOutputSchema,
  TransformationExecutionPaginatedResultSchema,
} from '../components'

export const transformationsHandler = new Hono()
  .get(
    '/transformations',
    describeRoute({
      operationId: 'getTransformations',
      summary: 'Get transformations',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'List of transformations',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransformationPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ]).annotate({ description: 'Filter by transformation IDs' }),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^[A-z0-9-_]+$/),
                  Schema.makeFilter((input) => [...input].length <= 155, {
                    expected: 'a string of at most 155 characters',
                  }),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  gt: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  gte: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  le: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  lte: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  any: Schema.optionalKey(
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
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['gt', 'gte', 'le', 'lte', 'any'].includes(key),
                  ),
                ),
              ),
            ]).annotate({ description: 'Filter by transformation name' }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('created_at'),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Literal('created_at')).check(Schema.isBetweenLength(2, 2)),
                ),
              ),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Literals(['asc', 'desc'])).check(
                    Schema.isBetweenLength(2, 2),
                  ),
                ),
              ),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(255),
              )
              .annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations',
    describeRoute({
      operationId: 'upsertTransformation',
      summary: 'Update or create a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransformationSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'A unique, human-friendly name for the transformation' }),
            code: Schema.String.annotate({
              description: 'JavaScript code to be executed as string',
            }),
            env: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    Object.values(input).every((value) =>
                      Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({
                  description: 'Key-value environment variables to be passed to the transformation',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'code', 'env'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transformations',
    describeRoute({
      operationId: 'createTransformation',
      summary: 'Create a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransformationSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String.check(
              Schema.isPattern(/^[A-z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 155, {
                expected: 'a string of at most 155 characters',
              }),
            ).annotate({ description: 'A unique, human-friendly name for the transformation' }),
            code: Schema.String.annotate({
              description: 'JavaScript code to be executed as string',
            }),
            env: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    Object.values(input).every((value) =>
                      Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({
                  description: 'Key-value environment variables to be passed to the transformation',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'code', 'env'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id',
    describeRoute({
      operationId: 'getTransformation',
      summary: 'Get a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransformationSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Transformation ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations/:id',
    describeRoute({
      operationId: 'updateTransformation',
      summary: 'Update a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransformationSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Transformation ID' }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[A-z0-9-_]+$/),
                Schema.makeFilter((input) => [...input].length <= 155, {
                  expected: 'a string of at most 155 characters',
                }),
              ).annotate({ description: 'A unique, human-friendly name for the transformation' }),
            ),
            code: Schema.optionalKey(
              Schema.String.annotate({ description: 'JavaScript code to be executed' }),
            ),
            env: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    Object.values(input).every((value) =>
                      Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({
                  description: 'Key-value environment variables to be passed to the transformation',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'code', 'env'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transformations/:id',
    describeRoute({
      operationId: 'deleteTransformation',
      summary: 'Delete a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'An object with deleted transformation id',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'ID of the Transformation' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Transformation ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations/run',
    describeRoute({
      operationId: 'testTransformation',
      summary: 'Test a transformation code',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'Transformation run output',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransformationExecutorOutputSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            env: Schema.optionalKey(
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    Object.values(input).every((value) =>
                      Schema.is(Schema.toEncoded(Schema.String))(value),
                    ),
                  ),
                )
                .annotate({
                  description: 'Key-value environment variables to be passed to the transformation',
                }),
            ),
            webhook_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'ID of the connection to use for the execution `context`',
              }),
            ),
            code: Schema.optionalKey(
              Schema.String.annotate({ description: 'JavaScript code to be executed' }),
            ),
            transformation_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Transformation ID' }),
            ),
            request: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  headers: Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ])
                    .check(
                      Schema.makeFilter((input) =>
                        Object.values(input).every((value) =>
                          Schema.is(Schema.toEncoded(Schema.String))(value),
                        ),
                      ),
                    )
                    .annotate({ description: 'Headers of the request' }),
                  body: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(Schema.Struct({}), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                      Schema.String,
                    ]).annotate({ description: 'Body of the request' }),
                  ),
                  path: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Path of the request' }),
                  ),
                  query: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'String representation of the query params of the request',
                    }),
                  ),
                  parsed_query: Schema.optionalKey(
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ])
                      .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
                      .annotate({ description: 'JSON representation of the query params' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['headers', 'body', 'path', 'query', 'parsed_query'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Request input to use for the transformation execution' }),
            ),
            event_id: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['env', 'webhook_id', 'code', 'transformation_id', 'request', 'event_id'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id/executions',
    describeRoute({
      operationId: 'getTransformationExecutions',
      summary: 'Get transformation executions',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'List of transformation executions',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TransformationExecutionPaginatedResultSchema),
              ),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'Transformation ID' }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          log_level: Schema.optionalKey(
            Schema.Union([
              Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error', 'fatal'])),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.NullOr(Schema.Literals(['debug', 'info', 'warn', 'error', 'fatal'])),
                  ),
                ),
              ),
            ]).annotate({ description: 'Log level of the execution' }),
          ),
          webhook_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ]).annotate({ description: 'ID of the connection the execution was run for' }),
          ),
          issue_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ),
                ),
              ),
            ]).annotate({ description: 'ID of the associated issue' }),
          ),
          created_at: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  gt: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  gte: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  le: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  lte: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                  ),
                  any: Schema.optionalKey(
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
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['gt', 'gte', 'le', 'lte', 'any'].includes(key),
                  ),
                ),
              ),
            ]).annotate({ description: "ISO date of the transformation's execution" }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('created_at'),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Literal('created_at')).check(Schema.isBetweenLength(2, 2)),
                ),
              ),
            ]).annotate({ description: 'Sort key(s)' }),
          ),
          dir: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['asc', 'desc']),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(Schema.Literals(['asc', 'desc'])).check(
                    Schema.isBetweenLength(2, 2),
                  ),
                ),
              ),
            ]).annotate({ description: 'Sort direction(s)' }),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(255),
              )
              .annotate({ description: 'Result set size' }),
          ),
          next: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The ID to provide in the query to get the previous set of results',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id/executions/:execution_id',
    describeRoute({
      operationId: 'getTransformationExecution',
      summary: 'Get a transformation execution',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation execution',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransformationExecutionSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(APIErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'Transformation ID' }),
          execution_id: Schema.String.annotate({ description: 'Execution ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
