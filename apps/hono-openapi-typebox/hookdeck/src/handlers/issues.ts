import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  IssueWithDataSchema,
  IssueWithDataPaginatedResultSchema,
  IssueCountSchema,
  IssueSchema,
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

export const issuesHandler = new Hono()
  .get(
    '/issues',
    describeRoute({
      operationId: 'getIssues',
      summary: 'Get issues',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'List of issues',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IssueWithDataPaginatedResultSchema)),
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
              [
                Type.String({ maxLength: 255, examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                Type.Array(Type.String({ maxLength: 255, examples: ['iss_YXKv5OdJXCiVwkPhGy'] })),
              ],
              { description: 'Filter by Issue IDs' },
            ),
          ),
          issue_trigger_id: Type.Optional(
            Type.Union(
              [
                Type.String({
                  maxLength: 255,
                  description: 'Issue trigger ID',
                  examples: ['it_BXKv5OdJXCiVwkPhGy'],
                }),
                Type.Array(
                  Type.String({
                    maxLength: 255,
                    description: 'Issue trigger ID',
                    examples: ['it_BXKv5OdJXCiVwkPhGy'],
                  }),
                ),
              ],
              { description: 'Filter by Issue trigger IDs' },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Union(
                  [
                    Type.Literal('delivery'),
                    Type.Literal('transformation'),
                    Type.Literal('backpressure'),
                  ],
                  { description: 'Issue type', examples: ['delivery'] },
                ),
                Type.Array(
                  Type.Union(
                    [
                      Type.Literal('delivery'),
                      Type.Literal('transformation'),
                      Type.Literal('backpressure'),
                    ],
                    { description: 'Issue type', examples: ['delivery'] },
                  ),
                ),
              ],
              { description: 'Filter by Issue types' },
            ),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Union(
                  [
                    Type.Literal('OPENED'),
                    Type.Literal('IGNORED'),
                    Type.Literal('ACKNOWLEDGED'),
                    Type.Literal('RESOLVED'),
                  ],
                  { description: 'Issue status', examples: ['OPENED'] },
                ),
                Type.Array(
                  Type.Union(
                    [
                      Type.Literal('OPENED'),
                      Type.Literal('IGNORED'),
                      Type.Literal('ACKNOWLEDGED'),
                      Type.Literal('RESOLVED'),
                    ],
                    { description: 'Issue status', examples: ['OPENED'] },
                  ),
                ),
              ],
              { description: 'Filter by Issue statuses' },
            ),
          ),
          merged_with: Type.Optional(
            Type.Union(
              [
                Type.String({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                Type.Array(
                  Type.String({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                ),
              ],
              { description: 'Filter by Merged Issue IDs' },
            ),
          ),
          aggregation_keys: Type.Optional(
            Type.Object(
              {
                webhook_id: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
                response_status: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  ]),
                ),
                error_code: Type.Optional(
                  Type.Union([AttemptErrorCodesSchema, Type.Array(AttemptErrorCodesSchema)]),
                ),
              },
              { additionalProperties: false, description: 'Filter by aggregation keys' },
            ),
          ),
          created_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by created dates' },
            ),
          ),
          first_seen_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by first seen dates' },
            ),
          ),
          last_seen_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by last seen dates' },
            ),
          ),
          dismissed_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by dismissed dates' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.Literal('created_at'),
                  Type.Literal('first_seen_at'),
                  Type.Literal('last_seen_at'),
                  Type.Literal('opened_at'),
                  Type.Literal('status'),
                ]),
                Type.Array(
                  Type.Union([
                    Type.Literal('created_at'),
                    Type.Literal('first_seen_at'),
                    Type.Literal('last_seen_at'),
                    Type.Literal('opened_at'),
                    Type.Literal('status'),
                  ]),
                  { minItems: 2, maxItems: 2 },
                ),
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
    '/issues/count',
    describeRoute({
      operationId: 'getIssueCount',
      summary: 'Get the number of issues',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'Issue count',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueCountSchema)) },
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
              [
                Type.String({ maxLength: 255, examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                Type.Array(Type.String({ maxLength: 255, examples: ['iss_YXKv5OdJXCiVwkPhGy'] })),
              ],
              { description: 'Filter by Issue IDs' },
            ),
          ),
          issue_trigger_id: Type.Optional(
            Type.Union(
              [
                Type.String({
                  maxLength: 255,
                  description: 'Issue trigger ID',
                  examples: ['it_BXKv5OdJXCiVwkPhGy'],
                }),
                Type.Array(
                  Type.String({
                    maxLength: 255,
                    description: 'Issue trigger ID',
                    examples: ['it_BXKv5OdJXCiVwkPhGy'],
                  }),
                ),
              ],
              { description: 'Filter by Issue trigger IDs' },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Union(
                  [
                    Type.Literal('delivery'),
                    Type.Literal('transformation'),
                    Type.Literal('backpressure'),
                  ],
                  { description: 'Issue type', examples: ['delivery'] },
                ),
                Type.Array(
                  Type.Union(
                    [
                      Type.Literal('delivery'),
                      Type.Literal('transformation'),
                      Type.Literal('backpressure'),
                    ],
                    { description: 'Issue type', examples: ['delivery'] },
                  ),
                ),
              ],
              { description: 'Filter by Issue types' },
            ),
          ),
          status: Type.Optional(
            Type.Union(
              [
                Type.Union(
                  [
                    Type.Literal('OPENED'),
                    Type.Literal('IGNORED'),
                    Type.Literal('ACKNOWLEDGED'),
                    Type.Literal('RESOLVED'),
                  ],
                  { description: 'Issue status', examples: ['OPENED'] },
                ),
                Type.Array(
                  Type.Union(
                    [
                      Type.Literal('OPENED'),
                      Type.Literal('IGNORED'),
                      Type.Literal('ACKNOWLEDGED'),
                      Type.Literal('RESOLVED'),
                    ],
                    { description: 'Issue status', examples: ['OPENED'] },
                  ),
                ),
              ],
              { description: 'Filter by Issue statuses' },
            ),
          ),
          merged_with: Type.Optional(
            Type.Union(
              [
                Type.String({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                Type.Array(
                  Type.String({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                ),
              ],
              { description: 'Filter by Merged Issue IDs' },
            ),
          ),
          aggregation_keys: Type.Optional(
            Type.Object(
              {
                webhook_id: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
                response_status: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Array(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  ]),
                ),
                error_code: Type.Optional(
                  Type.Union([AttemptErrorCodesSchema, Type.Array(AttemptErrorCodesSchema)]),
                ),
              },
              { additionalProperties: false, description: 'Filter by aggregation keys' },
            ),
          ),
          created_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by created dates' },
            ),
          ),
          first_seen_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by first seen dates' },
            ),
          ),
          last_seen_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by last seen dates' },
            ),
          ),
          dismissed_at: Type.Optional(
            Type.Union(
              [
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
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
              { description: 'Filter by dismissed dates' },
            ),
          ),
          order_by: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.Literal('created_at'),
                  Type.Literal('first_seen_at'),
                  Type.Literal('last_seen_at'),
                  Type.Literal('opened_at'),
                  Type.Literal('status'),
                ]),
                Type.Array(
                  Type.Union([
                    Type.Literal('created_at'),
                    Type.Literal('first_seen_at'),
                    Type.Literal('last_seen_at'),
                    Type.Literal('opened_at'),
                    Type.Literal('status'),
                  ]),
                  { minItems: 2, maxItems: 2 },
                ),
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
    '/issues/:id',
    describeRoute({
      operationId: 'getIssue',
      summary: 'Get a single issue',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'A single issue',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IssueWithDataSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issues/:id',
    describeRoute({
      operationId: 'updateIssue',
      summary: 'Update issue',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'Updated issue',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IssueSchema)) } },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue ID' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            status: Type.Union(
              [
                Type.Literal('OPENED'),
                Type.Literal('IGNORED'),
                Type.Literal('ACKNOWLEDGED'),
                Type.Literal('RESOLVED'),
              ],
              { description: 'New status' },
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issues/:id',
    describeRoute({
      operationId: 'dismissIssue',
      summary: 'Dismiss an issue',
      description: '',
      tags: ['Issues'],
      responses: {
        '200': {
          description: 'Dismissed issue',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(IssueSchema)) } },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Issue ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
