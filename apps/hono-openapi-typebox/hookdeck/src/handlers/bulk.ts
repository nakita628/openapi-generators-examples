import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorResponseSchema,
  OperatorsSchema,
  AttemptErrorCodesSchema,
  EventStatusSchema,
  BatchOperationSchema,
  BatchOperationPaginatedResultSchema,
  RequestRejectionCauseSchema,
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

export const bulkHandler = new Hono()
  .get(
    '/bulk/events/retry',
    describeRoute({
      operationId: 'getEventBulkRetries',
      summary: 'Get events bulk retries',
      description: '',
      tags: ['Bulk retry events'],
      responses: {
        '200': {
          description: 'List of events bulk retries',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchOperationPaginatedResultSchema)),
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
          cancelled_at: Type.Optional(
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
              { description: 'Filter by date the bulk retry was cancelled' },
            ),
          ),
          completed_at: Type.Optional(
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
              { description: 'Filter by date the bulk retry completed' },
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
              { description: 'Filter by date the bulk retry was created' },
            ),
          ),
          id: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255, description: 'Bulk retry ID' }),
                Type.Array(Type.String({ maxLength: 255, description: 'Bulk retry ID' })),
              ],
              { description: 'Filter by bulk retry IDs' },
            ),
          ),
          query: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Event ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Event ID' })),
                    ],
                    { description: 'Filter by event IDs' },
                  ),
                ),
                status: Type.Optional(
                  Type.Union([EventStatusSchema, Type.Array(EventStatusSchema)], {
                    description: 'Lifecyle status of the event',
                  }),
                ),
                webhook_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Webhook ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Webhook ID' })),
                    ],
                    { description: 'Filter by webhook connection IDs' },
                  ),
                ),
                destination_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Destination ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Destination ID' })),
                    ],
                    { description: 'Filter by destination IDs' },
                  ),
                ),
                source_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Source ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Source ID' })),
                    ],
                    { description: 'Filter by source IDs' },
                  ),
                ),
                attempts: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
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
                    { description: 'Filter by number of attempts' },
                  ),
                ),
                response_status: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 200,
                              () => 'must be >= 200',
                            ),
                            (value) => Number(value) <= 600,
                            () => 'must be <= 600',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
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
                        Type.Array(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 200,
                                () => 'must be >= 200',
                              ),
                              (value) => Number(value) <= 600,
                              () => 'must be <= 600',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      ],
                      { description: 'Filter by HTTP response status code' },
                    ),
                    Type.Null(),
                  ]),
                ),
                successful_at: Type.Optional(
                  Type.Union([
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
                      { description: 'Filter by `successful_at` date using a date operator' },
                    ),
                    Type.Null(),
                  ]),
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
                    { description: 'Filter by `created_at` date using a date operator' },
                  ),
                ),
                error_code: Type.Optional(
                  Type.Union([AttemptErrorCodesSchema, Type.Array(AttemptErrorCodesSchema)], {
                    description: 'Filter by error code code',
                  }),
                ),
                cli_id: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.String(),
                        Type.Object(
                          {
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
                            all: Type.Optional(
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
                        Type.Array(Type.String()),
                      ],
                      { description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                last_attempt_at: Type.Optional(
                  Type.Union([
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
                      { description: 'Filter by `last_attempt_at` date using a date operator' },
                    ),
                    Type.Null(),
                  ]),
                ),
                search_term: Type.Optional(
                  Type.String({
                    minLength: 3,
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Type.Optional(
                  Type.String({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                cli_user_id: Type.Optional(
                  Type.Union([Type.Union([Type.String(), Type.Array(Type.String())]), Type.Null()]),
                ),
                issue_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
                event_data_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
                bulk_retry_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
              },
            ),
          ),
          query_partial_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          in_progress: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
  .post(
    '/bulk/events/retry',
    describeRoute({
      operationId: 'createEventBulkRetry',
      summary: 'Create an events bulk retry',
      description: '',
      tags: ['Bulk retry events'],
      responses: {
        '200': {
          description: 'A single events bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
            query: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255, description: 'Event ID' }),
                        Type.Array(Type.String({ maxLength: 255, description: 'Event ID' })),
                      ],
                      { description: 'Filter by event IDs' },
                    ),
                  ),
                  status: Type.Optional(
                    Type.Union([EventStatusSchema, Type.Array(EventStatusSchema)], {
                      description: 'Lifecyle status of the event',
                    }),
                  ),
                  webhook_id: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255, description: 'Webhook ID' }),
                        Type.Array(Type.String({ maxLength: 255, description: 'Webhook ID' })),
                      ],
                      { description: 'Filter by webhook connection IDs' },
                    ),
                  ),
                  destination_id: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255, description: 'Destination ID' }),
                        Type.Array(Type.String({ maxLength: 255, description: 'Destination ID' })),
                      ],
                      { description: 'Filter by destination IDs' },
                    ),
                  ),
                  source_id: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255, description: 'Source ID' }),
                        Type.Array(Type.String({ maxLength: 255, description: 'Source ID' })),
                      ],
                      { description: 'Filter by source IDs' },
                    ),
                  ),
                  attempts: Type.Optional(
                    Type.Union([Type.Integer({ minimum: 0 }), OperatorsSchema], {
                      description: 'Filter by number of attempts',
                    }),
                  ),
                  response_status: Type.Optional(
                    Type.Union([
                      Type.Union(
                        [
                          Type.Integer({ minimum: 200, maximum: 600 }),
                          OperatorsSchema,
                          Type.Array(Type.Integer({ minimum: 200, maximum: 600 })),
                        ],
                        { description: 'Filter by HTTP response status code' },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  successful_at: Type.Optional(
                    Type.Union([
                      Type.Union([Type.String({ format: 'date-time' }), OperatorsSchema], {
                        description: 'Filter by `successful_at` date using a date operator',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  created_at: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), OperatorsSchema], {
                      description: 'Filter by `created_at` date using a date operator',
                    }),
                  ),
                  error_code: Type.Optional(
                    Type.Union([AttemptErrorCodesSchema, Type.Array(AttemptErrorCodesSchema)], {
                      description: 'Filter by error code code',
                    }),
                  ),
                  cli_id: Type.Optional(
                    Type.Union([
                      Type.Union(
                        [
                          Type.String(),
                          Type.Object(
                            {
                              any: Type.Optional(Type.Boolean()),
                              all: Type.Optional(Type.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Array(Type.String()),
                        ],
                        { description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  last_attempt_at: Type.Optional(
                    Type.Union([
                      Type.Union([Type.String({ format: 'date-time' }), OperatorsSchema], {
                        description: 'Filter by `last_attempt_at` date using a date operator',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  search_term: Type.Optional(
                    Type.String({
                      minLength: 3,
                      description:
                        'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                    }),
                  ),
                  headers: Type.Optional(
                    Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                      description: 'URL Encoded string of the JSON to match to the data headers',
                    }),
                  ),
                  body: Type.Optional(
                    Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                      description: 'URL Encoded string of the JSON to match to the data body',
                    }),
                  ),
                  parsed_query: Type.Optional(
                    Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                      description:
                        'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                    }),
                  ),
                  path: Type.Optional(
                    Type.String({
                      description: 'URL Encoded string of the value to match partially to the path',
                    }),
                  ),
                  cli_user_id: Type.Optional(
                    Type.Union([
                      Type.Union([Type.String(), Type.Array(Type.String())]),
                      Type.Null(),
                    ]),
                  ),
                  issue_id: Type.Optional(
                    Type.Union([
                      Type.String({ maxLength: 255 }),
                      Type.Array(Type.String({ maxLength: 255 })),
                    ]),
                  ),
                  event_data_id: Type.Optional(
                    Type.Union([
                      Type.String({ maxLength: 255 }),
                      Type.Array(Type.String({ maxLength: 255 })),
                    ]),
                  ),
                  bulk_retry_id: Type.Optional(
                    Type.Union([
                      Type.String({ maxLength: 255 }),
                      Type.Array(Type.String({ maxLength: 255 })),
                    ]),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Filter properties for the events to be included in the bulk retry',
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
    '/bulk/events/retry/plan',
    describeRoute({
      operationId: 'generateEventBulkRetryPlan',
      summary: 'Generate an events bulk retry plan',
      description: '',
      tags: ['Bulk retry events'],
      responses: {
        '200': {
          description: 'Events bulk retry plan',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      estimated_batch: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description: 'Number of batches required to complete the bulk retry',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      estimated_count: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'Number of estimated events to be retried' }),
                          Type.Null(),
                        ]),
                      ),
                      progress: Type.Optional(
                        Type.Union([
                          Type.Number({
                            description: 'Progression of the batch operations, values 0 - 1',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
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
          query: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Event ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Event ID' })),
                    ],
                    { description: 'Filter by event IDs' },
                  ),
                ),
                status: Type.Optional(
                  Type.Union([EventStatusSchema, Type.Array(EventStatusSchema)], {
                    description: 'Lifecyle status of the event',
                  }),
                ),
                webhook_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Webhook ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Webhook ID' })),
                    ],
                    { description: 'Filter by webhook connection IDs' },
                  ),
                ),
                destination_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Destination ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Destination ID' })),
                    ],
                    { description: 'Filter by destination IDs' },
                  ),
                ),
                source_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Source ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Source ID' })),
                    ],
                    { description: 'Filter by source IDs' },
                  ),
                ),
                attempts: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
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
                    { description: 'Filter by number of attempts' },
                  ),
                ),
                response_status: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 200,
                              () => 'must be >= 200',
                            ),
                            (value) => Number(value) <= 600,
                            () => 'must be <= 600',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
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
                        Type.Array(
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                                (value) => Number(value) >= 200,
                                () => 'must be >= 200',
                              ),
                              (value) => Number(value) <= 600,
                              () => 'must be <= 600',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      ],
                      { description: 'Filter by HTTP response status code' },
                    ),
                    Type.Null(),
                  ]),
                ),
                successful_at: Type.Optional(
                  Type.Union([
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
                      { description: 'Filter by `successful_at` date using a date operator' },
                    ),
                    Type.Null(),
                  ]),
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
                    { description: 'Filter by `created_at` date using a date operator' },
                  ),
                ),
                error_code: Type.Optional(
                  Type.Union([AttemptErrorCodesSchema, Type.Array(AttemptErrorCodesSchema)], {
                    description: 'Filter by error code code',
                  }),
                ),
                cli_id: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.String(),
                        Type.Object(
                          {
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
                            all: Type.Optional(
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
                        Type.Array(Type.String()),
                      ],
                      { description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                last_attempt_at: Type.Optional(
                  Type.Union([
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
                      { description: 'Filter by `last_attempt_at` date using a date operator' },
                    ),
                    Type.Null(),
                  ]),
                ),
                search_term: Type.Optional(
                  Type.String({
                    minLength: 3,
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Type.Optional(
                  Type.String({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                cli_user_id: Type.Optional(
                  Type.Union([Type.Union([Type.String(), Type.Array(Type.String())]), Type.Null()]),
                ),
                issue_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
                event_data_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
                bulk_retry_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
              },
              {
                additionalProperties: false,
                description: 'Filter properties for the events to be included in the bulk retry',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/events/retry/:id',
    describeRoute({
      operationId: 'getEventBulkRetry',
      summary: 'Get an events bulk retry',
      description: '',
      tags: ['Bulk retry events'],
      responses: {
        '200': {
          description: 'A single events bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/events/retry/:id/cancel',
    describeRoute({
      operationId: 'cancelEventBulkRetry',
      summary: 'Cancel an events bulk retry',
      description: '',
      tags: ['Bulk retry events'],
      responses: {
        '200': {
          description: 'A single events bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/ignored-events/retry',
    describeRoute({
      operationId: 'getIgnoredEventBulkRetries',
      summary: 'Get ignored events bulk retries',
      description: '',
      tags: ['Bulk retry ignored events'],
      responses: {
        '200': {
          description: 'List of ignored events bulk retries',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchOperationPaginatedResultSchema)),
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
          cancelled_at: Type.Optional(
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
              { description: 'Filter by date the bulk retry was cancelled' },
            ),
          ),
          completed_at: Type.Optional(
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
              { description: 'Filter by date the bulk retry completed' },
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
              { description: 'Filter by date the bulk retry was created' },
            ),
          ),
          id: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255, description: 'Bulk retry ID' }),
                Type.Array(Type.String({ maxLength: 255, description: 'Bulk retry ID' })),
              ],
              { description: 'Filter by bulk retry IDs' },
            ),
          ),
          query: Type.Optional(
            Type.Object(
              {
                cause: Type.Optional(
                  Type.Union(
                    [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
                    { description: 'The cause of the ignored event' },
                  ),
                ),
                webhook_id: Type.Optional(
                  Type.Union(
                    [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
                    { description: 'Connection ID of the ignored event' },
                  ),
                ),
                transformation_id: Type.Optional(
                  Type.String({
                    maxLength: 255,
                    description:
                      'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Filter by the bulk retry ignored event query object',
              },
            ),
          ),
          query_partial_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          in_progress: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
  .post(
    '/bulk/ignored-events/retry',
    describeRoute({
      operationId: 'createIgnoredEventBulkRetry',
      summary: 'Create an ignored events bulk retry',
      description: '',
      tags: ['Bulk retry ignored events'],
      responses: {
        '200': {
          description: 'A single ignored events bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
            query: Type.Optional(
              Type.Object(
                {
                  cause: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255 }),
                        Type.Array(Type.String({ maxLength: 255 })),
                      ],
                      { description: 'The cause of the ignored event' },
                    ),
                  ),
                  webhook_id: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255 }),
                        Type.Array(Type.String({ maxLength: 255 })),
                      ],
                      { description: 'Connection ID of the ignored event' },
                    ),
                  ),
                  transformation_id: Type.Optional(
                    Type.String({
                      maxLength: 255,
                      description:
                        'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Filter by the bulk retry ignored event query object',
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
    '/bulk/ignored-events/retry/plan',
    describeRoute({
      operationId: 'generateIgnoredEventBulkRetryPlan',
      summary: 'Generate an ignored events bulk retry plan',
      description: '',
      tags: ['Bulk retry ignored events'],
      responses: {
        '200': {
          description: 'Ignored events bulk retry plan',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      estimated_batch: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description: 'Number of batches required to complete the bulk retry',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      estimated_count: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'Number of estimated events to be retried' }),
                          Type.Null(),
                        ]),
                      ),
                      progress: Type.Optional(
                        Type.Union([
                          Type.Number({
                            description: 'Progression of the batch operations, values 0 - 1',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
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
          query: Type.Optional(
            Type.Object(
              {
                cause: Type.Optional(
                  Type.Union(
                    [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
                    { description: 'The cause of the ignored event' },
                  ),
                ),
                webhook_id: Type.Optional(
                  Type.Union(
                    [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
                    { description: 'Connection ID of the ignored event' },
                  ),
                ),
                transformation_id: Type.Optional(
                  Type.String({
                    maxLength: 255,
                    description:
                      'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description: 'Filter by the bulk retry ignored event query object',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/ignored-events/retry/:id',
    describeRoute({
      operationId: 'getIgnoredEventBulkRetry',
      summary: 'Get an ignored events bulk retry',
      description: '',
      tags: ['Bulk retry ignored events'],
      responses: {
        '200': {
          description: 'A single ignored events bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/ignored-events/retry/:id/cancel',
    describeRoute({
      operationId: 'cancelIgnoredEventBulkRetry',
      summary: 'Cancel an ignored events bulk retry',
      description: '',
      tags: ['Bulk retry ignored events'],
      responses: {
        '200': {
          description: 'A single ignored events bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/requests/retry',
    describeRoute({
      operationId: 'getRequestBulkRetries',
      summary: 'Get request bulk retries',
      description: '',
      tags: ['Bulk retry requests'],
      responses: {
        '200': {
          description: 'List of request bulk retries',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchOperationPaginatedResultSchema)),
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
          cancelled_at: Type.Optional(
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
              { description: 'Filter by date the bulk retry was cancelled' },
            ),
          ),
          completed_at: Type.Optional(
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
              { description: 'Filter by date the bulk retry completed' },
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
              { description: 'Filter by date the bulk retry was created' },
            ),
          ),
          id: Type.Optional(
            Type.Union(
              [
                Type.String({ maxLength: 255, description: 'Bulk retry ID' }),
                Type.Array(Type.String({ maxLength: 255, description: 'Bulk retry ID' })),
              ],
              { description: 'Filter by bulk retry IDs' },
            ),
          ),
          in_progress: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          query: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Request ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Request ID' })),
                    ],
                    { description: 'Filter by requests IDs' },
                  ),
                ),
                status: Type.Optional(
                  Type.Union([Type.Literal('accepted'), Type.Literal('rejected')], {
                    description: 'Filter by status',
                  }),
                ),
                rejection_cause: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [RequestRejectionCauseSchema, Type.Array(RequestRejectionCauseSchema)],
                      { description: 'Filter by rejection cause' },
                    ),
                    Type.Null(),
                  ]),
                ),
                source_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Source ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Source ID' })),
                    ],
                    { description: 'Filter by source IDs' },
                  ),
                ),
                verified: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                search_term: Type.Optional(
                  Type.String({
                    minLength: 3,
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Type.Optional(
                  Type.String({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                ignored_count: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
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
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ],
                    { description: 'Filter by count of ignored events' },
                  ),
                ),
                events_count: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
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
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ],
                    { description: 'Filter by count of events' },
                  ),
                ),
                ingested_at: Type.Optional(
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
                    { description: 'Filter by event ingested date' },
                  ),
                ),
                bulk_retry_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
                include: Type.Optional(Type.Literal('data')),
                order_by: Type.Optional(
                  Type.Union([Type.Literal('ingested_at'), Type.Literal('created_at')], {
                    description: 'Sort key',
                  }),
                ),
                dir: Type.Optional(
                  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
                    description: 'Sort direction',
                  }),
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
                    description:
                      'The ID to provide in the query to get the previous set of results',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
              },
            ),
          ),
          query_partial_match: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
  .post(
    '/bulk/requests/retry',
    describeRoute({
      operationId: 'createRequestBulkRetry',
      summary: 'Create a requests bulk retry',
      description: '',
      tags: ['Bulk retry requests'],
      responses: {
        '200': {
          description: 'A single requests bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
            query: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255, description: 'Request ID' }),
                        Type.Array(Type.String({ maxLength: 255, description: 'Request ID' })),
                      ],
                      { description: 'Filter by requests IDs' },
                    ),
                  ),
                  status: Type.Optional(
                    Type.Union([Type.Literal('accepted'), Type.Literal('rejected')], {
                      description: 'Filter by status',
                    }),
                  ),
                  rejection_cause: Type.Optional(
                    Type.Union([
                      Type.Union(
                        [RequestRejectionCauseSchema, Type.Array(RequestRejectionCauseSchema)],
                        { description: 'Filter by rejection cause' },
                      ),
                      Type.Null(),
                    ]),
                  ),
                  source_id: Type.Optional(
                    Type.Union(
                      [
                        Type.String({ maxLength: 255, description: 'Source ID' }),
                        Type.Array(Type.String({ maxLength: 255, description: 'Source ID' })),
                      ],
                      { description: 'Filter by source IDs' },
                    ),
                  ),
                  verified: Type.Optional(
                    Type.Boolean({ description: 'Filter by verification status' }),
                  ),
                  search_term: Type.Optional(
                    Type.String({
                      minLength: 3,
                      description:
                        'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                    }),
                  ),
                  headers: Type.Optional(
                    Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                      description: 'URL Encoded string of the JSON to match to the data headers',
                    }),
                  ),
                  body: Type.Optional(
                    Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                      description: 'URL Encoded string of the JSON to match to the data body',
                    }),
                  ),
                  parsed_query: Type.Optional(
                    Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                      description:
                        'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                    }),
                  ),
                  path: Type.Optional(
                    Type.String({
                      description: 'URL Encoded string of the value to match partially to the path',
                    }),
                  ),
                  ignored_count: Type.Optional(
                    Type.Union(
                      [
                        Type.Integer({ minimum: 0 }),
                        OperatorsSchema,
                        Type.Array(Type.Integer({ minimum: 0 })),
                      ],
                      { description: 'Filter by count of ignored events' },
                    ),
                  ),
                  events_count: Type.Optional(
                    Type.Union(
                      [
                        Type.Integer({ minimum: 0 }),
                        OperatorsSchema,
                        Type.Array(Type.Integer({ minimum: 0 })),
                      ],
                      { description: 'Filter by count of events' },
                    ),
                  ),
                  ingested_at: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), OperatorsSchema], {
                      description: 'Filter by event ingested date',
                    }),
                  ),
                  bulk_retry_id: Type.Optional(
                    Type.Union([
                      Type.String({ maxLength: 255 }),
                      Type.Array(Type.String({ maxLength: 255 })),
                    ]),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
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
    '/bulk/requests/retry/plan',
    describeRoute({
      operationId: 'generateRequestBulkRetryPlan',
      summary: 'Generate a requests bulk retry plan',
      description: '',
      tags: ['Bulk retry requests'],
      responses: {
        '200': {
          description: 'Requests bulk retry plan',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      estimated_batch: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description: 'Number of batches required to complete the bulk retry',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      estimated_count: Type.Optional(
                        Type.Union([
                          Type.Integer({ description: 'Number of estimated events to be retried' }),
                          Type.Null(),
                        ]),
                      ),
                      progress: Type.Optional(
                        Type.Union([
                          Type.Number({
                            description: 'Progression of the batch operations, values 0 - 1',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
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
          query: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Request ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Request ID' })),
                    ],
                    { description: 'Filter by requests IDs' },
                  ),
                ),
                status: Type.Optional(
                  Type.Union([Type.Literal('accepted'), Type.Literal('rejected')], {
                    description: 'Filter by status',
                  }),
                ),
                rejection_cause: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [RequestRejectionCauseSchema, Type.Array(RequestRejectionCauseSchema)],
                      { description: 'Filter by rejection cause' },
                    ),
                    Type.Null(),
                  ]),
                ),
                source_id: Type.Optional(
                  Type.Union(
                    [
                      Type.String({ maxLength: 255, description: 'Source ID' }),
                      Type.Array(Type.String({ maxLength: 255, description: 'Source ID' })),
                    ],
                    { description: 'Filter by source IDs' },
                  ),
                ),
                verified: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                search_term: Type.Optional(
                  Type.String({
                    minLength: 3,
                    description:
                      'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  }),
                ),
                headers: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data headers',
                  }),
                ),
                body: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description: 'URL Encoded string of the JSON to match to the data body',
                  }),
                ),
                parsed_query: Type.Optional(
                  Type.Union([Type.String(), Type.Object({}, { additionalProperties: false })], {
                    description:
                      'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  }),
                ),
                path: Type.Optional(
                  Type.String({
                    description: 'URL Encoded string of the value to match partially to the path',
                  }),
                ),
                ignored_count: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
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
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ],
                    { description: 'Filter by count of ignored events' },
                  ),
                ),
                events_count: Type.Optional(
                  Type.Union(
                    [
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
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
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ],
                    { description: 'Filter by count of events' },
                  ),
                ),
                ingested_at: Type.Optional(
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
                    { description: 'Filter by event ingested date' },
                  ),
                ),
                bulk_retry_id: Type.Optional(
                  Type.Union([
                    Type.String({ maxLength: 255 }),
                    Type.Array(Type.String({ maxLength: 255 })),
                  ]),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/requests/retry/:id',
    describeRoute({
      operationId: 'getRequestBulkRetry',
      summary: 'Get a requests bulk retry',
      description: '',
      tags: ['Bulk retry requests'],
      responses: {
        '200': {
          description: 'A single requests bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/requests/retry/:id/cancel',
    describeRoute({
      operationId: 'cancelRequestBulkRetry',
      summary: 'Cancel a requests bulk retry',
      description: '',
      tags: ['Bulk retry requests'],
      responses: {
        '200': {
          description: 'A single requests bulk retry',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchOperationSchema)) },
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
