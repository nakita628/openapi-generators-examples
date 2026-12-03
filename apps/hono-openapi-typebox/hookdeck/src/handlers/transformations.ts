import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorResponseSchema,
  TransformationExecutionSchema,
  TransformationSchema,
  TransformationPaginatedResultSchema,
  TransformationExecutorOutputSchema,
  TransformationExecutionPaginatedResultSchema,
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
              schema: resolver(toStandardSchemaV1(TransformationPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'Filter by transformation IDs' },
            ),
          ),
          name: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }),
                  Type.Null(),
                ]),
                Type.Object(
                  {
                    gt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    gte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    le: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    lte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    any: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ],
              { description: 'Filter by transformation name' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('created_at'),
                Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
              ],
              { description: 'Sort key(s)' },
            ),
          ),
          dir: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                  minItems: 2,
                  maxItems: 2,
                }),
              ],
              { description: 'Sort direction(s)' },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 255,
                () => 'must be <= 255',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Type.Optional(
            Type.String({
              maxLength: 255,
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
            'application/json': { schema: resolver(toStandardSchemaV1(TransformationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique, human-friendly name for the transformation',
            }),
            code: Type.String({ description: 'JavaScript code to be executed as string' }),
            env: Type.Optional(
              Type.Object(
                {},
                {
                  additionalProperties: Type.String(),
                  description: 'Key-value environment variables to be passed to the transformation',
                },
              ),
            ),
          },
          { additionalProperties: false },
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
            'application/json': { schema: resolver(toStandardSchemaV1(TransformationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique, human-friendly name for the transformation',
            }),
            code: Type.String({ description: 'JavaScript code to be executed as string' }),
            env: Type.Optional(
              Type.Object(
                {},
                {
                  additionalProperties: Type.String(),
                  description: 'Key-value environment variables to be passed to the transformation',
                },
              ),
            ),
          },
          { additionalProperties: false },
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
            'application/json': { schema: resolver(toStandardSchemaV1(TransformationSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TransformationSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                pattern: '^[A-z0-9-_]+$',
                maxLength: 155,
                description: 'A unique, human-friendly name for the transformation',
              }),
            ),
            code: Type.Optional(Type.String({ description: 'JavaScript code to be executed' })),
            env: Type.Optional(
              Type.Object(
                {},
                {
                  additionalProperties: Type.String(),
                  description: 'Key-value environment variables to be passed to the transformation',
                },
              ),
            ),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    { id: Type.String({ description: 'ID of the Transformation' }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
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
              schema: resolver(toStandardSchemaV1(TransformationExecutorOutputSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            env: Type.Optional(
              Type.Object(
                {},
                {
                  additionalProperties: Type.String(),
                  description: 'Key-value environment variables to be passed to the transformation',
                },
              ),
            ),
            webhook_id: Type.Optional(
              Type.String({
                description: 'ID of the connection to use for the execution `context`',
              }),
            ),
            code: Type.Optional(Type.String({ description: 'JavaScript code to be executed' })),
            transformation_id: Type.Optional(Type.String({ description: 'Transformation ID' })),
            request: Type.Optional(
              Type.Object(
                {
                  headers: Type.Object(
                    {},
                    { additionalProperties: Type.String(), description: 'Headers of the request' },
                  ),
                  body: Type.Optional(
                    Type.Union([Type.Object({}, { additionalProperties: false }), Type.String()], {
                      description: 'Body of the request',
                    }),
                  ),
                  path: Type.Optional(
                    Type.Union([Type.String({ description: 'Path of the request' }), Type.Null()]),
                  ),
                  query: Type.Optional(
                    Type.Union([
                      Type.String({
                        description: 'String representation of the query params of the request',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  parsed_query: Type.Optional(
                    Type.Object(
                      {},
                      {
                        additionalProperties: false,
                        description: 'JSON representation of the query params',
                      },
                    ),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Request input to use for the transformation execution',
                },
              ),
            ),
            event_id: Type.Optional(Type.String()),
          },
          { additionalProperties: false },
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
              schema: resolver(toStandardSchemaV1(TransformationExecutionPaginatedResultSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          log_level: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.Union([
                    Type.Literal('debug'),
                    Type.Literal('info'),
                    Type.Literal('warn'),
                    Type.Literal('error'),
                    Type.Literal('fatal'),
                  ]),
                  Type.Null(),
                ]),
                Type.Array(
                  Type.Union([
                    Type.Union([
                      Type.Literal('debug'),
                      Type.Literal('info'),
                      Type.Literal('warn'),
                      Type.Literal('error'),
                      Type.Literal('fatal'),
                    ]),
                    Type.Null(),
                  ]),
                ),
              ],
              { description: 'Log level of the execution' },
            ),
          ),
          webhook_id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'ID of the connection the execution was run for' },
            ),
          ),
          issue_id: Type.Optional(
            Type.Union(
              [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
              { description: 'ID of the associated issue' },
            ),
          ),
          created_at: Type.Optional(
            Type.Union(
              [
                Type.String({ format: 'date-time' }),
                Type.Object(
                  {
                    gt: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    gte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    le: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    lte: Type.Optional(
                      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                    ),
                    any: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ],
              { description: "ISO date of the transformation's execution" },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Literal('created_at'),
                Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
              ],
              { description: 'Sort key(s)' },
            ),
          ),
          dir: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                  minItems: 2,
                  maxItems: 2,
                }),
              ],
              { description: 'Sort direction(s)' },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 255,
                () => 'must be <= 255',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          next: Type.Optional(
            Type.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: Type.Optional(
            Type.String({
              maxLength: 255,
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
              schema: resolver(toStandardSchemaV1(TransformationExecutionSchema)),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ description: 'Transformation ID' }),
          execution_id: Type.String({ description: 'Execution ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
