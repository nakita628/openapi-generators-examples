import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  OperatorsSchema,
  AttemptErrorCodesSchema,
  EventStatusSchema,
  RequestRejectionCauseSchema,
} from '../components'

export const bulkHandler = new Hono()
  .get(
    '/bulk/events/retry',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/events/retry',
    tbValidator(
      'json',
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
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/events/retry/plan',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/events/retry/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/events/retry/:id/cancel',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/ignored-events/retry',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/ignored-events/retry',
    tbValidator(
      'json',
      Type.Object(
        {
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
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/ignored-events/retry/plan',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/ignored-events/retry/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/ignored-events/retry/:id/cancel',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/requests/retry',
    tbValidator(
      'query',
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
                  description: 'The ID to provide in the query to get the previous set of results',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/requests/retry',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/requests/retry/plan',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bulk/requests/retry/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/requests/retry/:id/cancel',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Bulk retry ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
