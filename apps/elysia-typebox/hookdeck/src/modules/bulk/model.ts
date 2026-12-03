import { t, type UnwrapSchema } from 'elysia'
import {
  AttemptErrorCodesSchema,
  EventStatusSchema,
  OperatorsSchema,
  RequestRejectionCauseSchema,
} from '../../components/schemas'

export const BulkModel = {
  getEventBulkRetriesQuery: t.Object({
    cancelled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry was cancelled',
      }),
    ),
    completed_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry completed',
      }),
    ),
    created_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry was created',
      }),
    ),
    id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Bulk retry ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Bulk retry ID' })),
        ],
        { description: 'Filter by bulk retry IDs' },
      ),
    ),
    query: t.Optional(
      t.ObjectString(
        {
          id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Event ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Event ID' })),
              ],
              { description: 'Filter by event IDs' },
            ),
          ),
          status: t.Optional(
            t.Union([EventStatusSchema, t.Array(EventStatusSchema)], {
              description: 'Lifecyle status of the event',
            }),
          ),
          webhook_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Webhook ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Webhook ID' })),
              ],
              { description: 'Filter by webhook connection IDs' },
            ),
          ),
          destination_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Destination ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Destination ID' })),
              ],
              { description: 'Filter by destination IDs' },
            ),
          ),
          source_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Source ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Source ID' })),
              ],
              { description: 'Filter by source IDs' },
            ),
          ),
          attempts: t.Optional(
            t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), OperatorsSchema], {
              description: 'Filter by number of attempts',
            }),
          ),
          response_status: t.Optional(
            t.Union([
              t.Union(
                [
                  t.Integer({ minimum: 200, maximum: 600 }),
                  OperatorsSchema,
                  t.Array(t.Integer({ minimum: 200, maximum: 600 })),
                ],
                { description: 'Filter by HTTP response status code' },
              ),
              t.Null(),
            ]),
          ),
          successful_at: t.Optional(
            t.Union([
              t.Union([t.Date(), OperatorsSchema], {
                description: 'Filter by `successful_at` date using a date operator',
              }),
              t.Null(),
            ]),
          ),
          created_at: t.Optional(
            t.Union([t.Date(), OperatorsSchema], {
              description: 'Filter by `created_at` date using a date operator',
            }),
          ),
          error_code: t.Optional(
            t.Union([AttemptErrorCodesSchema, t.Array(AttemptErrorCodesSchema)], {
              description: 'Filter by error code code',
            }),
          ),
          cli_id: t.Optional(
            t.Union([
              t.Union(
                [
                  t.String(),
                  t.Object(
                    { any: t.Optional(t.Boolean()), all: t.Optional(t.Boolean()) },
                    { additionalProperties: false },
                  ),
                  t.Array(t.String()),
                ],
                { description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' },
              ),
              t.Null(),
            ]),
          ),
          last_attempt_at: t.Optional(
            t.Union([
              t.Union([t.Date(), OperatorsSchema], {
                description: 'Filter by `last_attempt_at` date using a date operator',
              }),
              t.Null(),
            ]),
          ),
          search_term: t.Optional(
            t.String({
              minLength: 3,
              description:
                'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
            }),
          ),
          headers: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data headers',
            }),
          ),
          body: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data body',
            }),
          ),
          parsed_query: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description:
                'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
            }),
          ),
          path: t.Optional(
            t.String({
              description: 'URL Encoded string of the value to match partially to the path',
            }),
          ),
          cli_user_id: t.Optional(t.Union([t.Union([t.String(), t.Array(t.String())]), t.Null()])),
          issue_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
          ),
          event_data_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
          ),
          bulk_retry_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
        },
      ),
    ),
    query_partial_match: t.Optional(
      t.Boolean({ description: 'Allow partial filter match on query property' }),
    ),
    in_progress: t.Optional(
      t.Boolean({ description: 'Indicates if the bulk retry is currently in progress' }),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  createEventBulkRetryBody: t.Object(
    {
      query: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Union(
                [
                  t.String({ maxLength: 255, description: 'Event ID' }),
                  t.Array(t.String({ maxLength: 255, description: 'Event ID' })),
                ],
                { description: 'Filter by event IDs' },
              ),
            ),
            status: t.Optional(
              t.Union([EventStatusSchema, t.Array(EventStatusSchema)], {
                description: 'Lifecyle status of the event',
              }),
            ),
            webhook_id: t.Optional(
              t.Union(
                [
                  t.String({ maxLength: 255, description: 'Webhook ID' }),
                  t.Array(t.String({ maxLength: 255, description: 'Webhook ID' })),
                ],
                { description: 'Filter by webhook connection IDs' },
              ),
            ),
            destination_id: t.Optional(
              t.Union(
                [
                  t.String({ maxLength: 255, description: 'Destination ID' }),
                  t.Array(t.String({ maxLength: 255, description: 'Destination ID' })),
                ],
                { description: 'Filter by destination IDs' },
              ),
            ),
            source_id: t.Optional(
              t.Union(
                [
                  t.String({ maxLength: 255, description: 'Source ID' }),
                  t.Array(t.String({ maxLength: 255, description: 'Source ID' })),
                ],
                { description: 'Filter by source IDs' },
              ),
            ),
            attempts: t.Optional(
              t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), OperatorsSchema], {
                description: 'Filter by number of attempts',
              }),
            ),
            response_status: t.Optional(
              t.Union([
                t.Union(
                  [
                    t.Integer({ minimum: 200, maximum: 600 }),
                    OperatorsSchema,
                    t.Array(t.Integer({ minimum: 200, maximum: 600 })),
                  ],
                  { description: 'Filter by HTTP response status code' },
                ),
                t.Null(),
              ]),
            ),
            successful_at: t.Optional(
              t.Union([
                t.Union([t.Date(), OperatorsSchema], {
                  description: 'Filter by `successful_at` date using a date operator',
                }),
                t.Null(),
              ]),
            ),
            created_at: t.Optional(
              t.Union([t.Date(), OperatorsSchema], {
                description: 'Filter by `created_at` date using a date operator',
              }),
            ),
            error_code: t.Optional(
              t.Union([AttemptErrorCodesSchema, t.Array(AttemptErrorCodesSchema)], {
                description: 'Filter by error code code',
              }),
            ),
            cli_id: t.Optional(
              t.Union([
                t.Union(
                  [
                    t.String(),
                    t.Object(
                      { any: t.Optional(t.Boolean()), all: t.Optional(t.Boolean()) },
                      { additionalProperties: false },
                    ),
                    t.Array(t.String()),
                  ],
                  { description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' },
                ),
                t.Null(),
              ]),
            ),
            last_attempt_at: t.Optional(
              t.Union([
                t.Union([t.Date(), OperatorsSchema], {
                  description: 'Filter by `last_attempt_at` date using a date operator',
                }),
                t.Null(),
              ]),
            ),
            search_term: t.Optional(
              t.String({
                minLength: 3,
                description:
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
              }),
            ),
            headers: t.Optional(
              t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
                description: 'URL Encoded string of the JSON to match to the data headers',
              }),
            ),
            body: t.Optional(
              t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
                description: 'URL Encoded string of the JSON to match to the data body',
              }),
            ),
            parsed_query: t.Optional(
              t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
                description:
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
              }),
            ),
            path: t.Optional(
              t.String({
                description: 'URL Encoded string of the value to match partially to the path',
              }),
            ),
            cli_user_id: t.Optional(
              t.Union([t.Union([t.String(), t.Array(t.String())]), t.Null()]),
            ),
            issue_id: t.Optional(
              t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
            ),
            event_data_id: t.Optional(
              t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
            ),
            bulk_retry_id: t.Optional(
              t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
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
  generateEventBulkRetryPlanQuery: t.Object({
    query: t.Optional(
      t.ObjectString(
        {
          id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Event ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Event ID' })),
              ],
              { description: 'Filter by event IDs' },
            ),
          ),
          status: t.Optional(
            t.Union([EventStatusSchema, t.Array(EventStatusSchema)], {
              description: 'Lifecyle status of the event',
            }),
          ),
          webhook_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Webhook ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Webhook ID' })),
              ],
              { description: 'Filter by webhook connection IDs' },
            ),
          ),
          destination_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Destination ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Destination ID' })),
              ],
              { description: 'Filter by destination IDs' },
            ),
          ),
          source_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Source ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Source ID' })),
              ],
              { description: 'Filter by source IDs' },
            ),
          ),
          attempts: t.Optional(
            t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), OperatorsSchema], {
              description: 'Filter by number of attempts',
            }),
          ),
          response_status: t.Optional(
            t.Union([
              t.Union(
                [
                  t.Integer({ minimum: 200, maximum: 600 }),
                  OperatorsSchema,
                  t.Array(t.Integer({ minimum: 200, maximum: 600 })),
                ],
                { description: 'Filter by HTTP response status code' },
              ),
              t.Null(),
            ]),
          ),
          successful_at: t.Optional(
            t.Union([
              t.Union([t.Date(), OperatorsSchema], {
                description: 'Filter by `successful_at` date using a date operator',
              }),
              t.Null(),
            ]),
          ),
          created_at: t.Optional(
            t.Union([t.Date(), OperatorsSchema], {
              description: 'Filter by `created_at` date using a date operator',
            }),
          ),
          error_code: t.Optional(
            t.Union([AttemptErrorCodesSchema, t.Array(AttemptErrorCodesSchema)], {
              description: 'Filter by error code code',
            }),
          ),
          cli_id: t.Optional(
            t.Union([
              t.Union(
                [
                  t.String(),
                  t.Object(
                    { any: t.Optional(t.Boolean()), all: t.Optional(t.Boolean()) },
                    { additionalProperties: false },
                  ),
                  t.Array(t.String()),
                ],
                { description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' },
              ),
              t.Null(),
            ]),
          ),
          last_attempt_at: t.Optional(
            t.Union([
              t.Union([t.Date(), OperatorsSchema], {
                description: 'Filter by `last_attempt_at` date using a date operator',
              }),
              t.Null(),
            ]),
          ),
          search_term: t.Optional(
            t.String({
              minLength: 3,
              description:
                'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
            }),
          ),
          headers: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data headers',
            }),
          ),
          body: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data body',
            }),
          ),
          parsed_query: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description:
                'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
            }),
          ),
          path: t.Optional(
            t.String({
              description: 'URL Encoded string of the value to match partially to the path',
            }),
          ),
          cli_user_id: t.Optional(t.Union([t.Union([t.String(), t.Array(t.String())]), t.Null()])),
          issue_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
          ),
          event_data_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
          ),
          bulk_retry_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
          ),
        },
        {
          additionalProperties: false,
          description: 'Filter properties for the events to be included in the bulk retry',
        },
      ),
    ),
  }),
  generateEventBulkRetryPlanResponse200: t.Object(
    {
      estimated_batch: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of batches required to complete the bulk retry',
          }),
          t.Null(),
        ]),
      ),
      estimated_count: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of estimated events to be retried',
          }),
          t.Null(),
        ]),
      ),
      progress: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            description: 'Progression of the batch operations, values 0 - 1',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  getEventBulkRetryParams: t.Object({ id: t.String({ description: 'Bulk retry ID' }) }),
  cancelEventBulkRetryParams: t.Object({ id: t.String({ description: 'Bulk retry ID' }) }),
  getIgnoredEventBulkRetriesQuery: t.Object({
    cancelled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry was cancelled',
      }),
    ),
    completed_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry completed',
      }),
    ),
    created_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry was created',
      }),
    ),
    id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Bulk retry ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Bulk retry ID' })),
        ],
        { description: 'Filter by bulk retry IDs' },
      ),
    ),
    query: t.Optional(
      t.ObjectString(
        {
          cause: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
              description: 'The cause of the ignored event',
            }),
          ),
          webhook_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
              description: 'Connection ID of the ignored event',
            }),
          ),
          transformation_id: t.Optional(
            t.String({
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
    query_partial_match: t.Optional(
      t.Boolean({ description: 'Allow partial filter match on query property' }),
    ),
    in_progress: t.Optional(
      t.Boolean({ description: 'Indicates if the bulk retry is currently in progress' }),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  createIgnoredEventBulkRetryBody: t.Object(
    {
      query: t.Optional(
        t.Object(
          {
            cause: t.Optional(
              t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
                description: 'The cause of the ignored event',
              }),
            ),
            webhook_id: t.Optional(
              t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
                description: 'Connection ID of the ignored event',
              }),
            ),
            transformation_id: t.Optional(
              t.String({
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
  generateIgnoredEventBulkRetryPlanQuery: t.Object({
    query: t.Optional(
      t.ObjectString(
        {
          cause: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
              description: 'The cause of the ignored event',
            }),
          ),
          webhook_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
              description: 'Connection ID of the ignored event',
            }),
          ),
          transformation_id: t.Optional(
            t.String({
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
  generateIgnoredEventBulkRetryPlanResponse200: t.Object(
    {
      estimated_batch: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of batches required to complete the bulk retry',
          }),
          t.Null(),
        ]),
      ),
      estimated_count: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of estimated events to be retried',
          }),
          t.Null(),
        ]),
      ),
      progress: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            description: 'Progression of the batch operations, values 0 - 1',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  getIgnoredEventBulkRetryParams: t.Object({ id: t.String({ description: 'Bulk retry ID' }) }),
  cancelIgnoredEventBulkRetryParams: t.Object({ id: t.String({ description: 'Bulk retry ID' }) }),
  getRequestBulkRetriesQuery: t.Object({
    cancelled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry was cancelled',
      }),
    ),
    completed_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry completed',
      }),
    ),
    created_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Filter by date the bulk retry was created',
      }),
    ),
    id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Bulk retry ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Bulk retry ID' })),
        ],
        { description: 'Filter by bulk retry IDs' },
      ),
    ),
    in_progress: t.Optional(
      t.Boolean({ description: 'Indicates if the bulk retry is currently in progress' }),
    ),
    query: t.Optional(
      t.ObjectString(
        {
          id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Request ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Request ID' })),
              ],
              { description: 'Filter by requests IDs' },
            ),
          ),
          status: t.Optional(
            t.UnionEnum(['accepted', 'rejected'], {
              description: 'Filter by status',
              default: undefined,
            }),
          ),
          rejection_cause: t.Optional(
            t.Union([
              t.Union([RequestRejectionCauseSchema, t.Array(RequestRejectionCauseSchema)], {
                description: 'Filter by rejection cause',
              }),
              t.Null(),
            ]),
          ),
          source_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Source ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Source ID' })),
              ],
              { description: 'Filter by source IDs' },
            ),
          ),
          verified: t.Optional(t.Boolean({ description: 'Filter by verification status' })),
          search_term: t.Optional(
            t.String({
              minLength: 3,
              description:
                'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
            }),
          ),
          headers: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data headers',
            }),
          ),
          body: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data body',
            }),
          ),
          parsed_query: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description:
                'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
            }),
          ),
          path: t.Optional(
            t.String({
              description: 'URL Encoded string of the value to match partially to the path',
            }),
          ),
          ignored_count: t.Optional(
            t.Union(
              [
                t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                OperatorsSchema,
                t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
              ],
              { description: 'Filter by count of ignored events' },
            ),
          ),
          events_count: t.Optional(
            t.Union(
              [
                t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                OperatorsSchema,
                t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
              ],
              { description: 'Filter by count of events' },
            ),
          ),
          ingested_at: t.Optional(
            t.Union([t.Date(), OperatorsSchema], { description: 'Filter by event ingested date' }),
          ),
          bulk_retry_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
          ),
          include: t.Optional(t.Literal('data')),
          order_by: t.Optional(
            t.UnionEnum(['ingested_at', 'created_at'], {
              description: 'Sort key',
              default: undefined,
            }),
          ),
          dir: t.Optional(
            t.UnionEnum(['asc', 'desc'], { description: 'Sort direction', default: undefined }),
          ),
          limit: t.Optional(
            t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' }),
          ),
          next: t.Optional(
            t.String({
              maxLength: 255,
              description: 'The ID to provide in the query to get the next set of results',
            }),
          ),
          prev: t.Optional(
            t.String({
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
    query_partial_match: t.Optional(
      t.Boolean({ description: 'Allow partial filter match on query property' }),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  createRequestBulkRetryBody: t.Object(
    {
      query: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Union(
                [
                  t.String({ maxLength: 255, description: 'Request ID' }),
                  t.Array(t.String({ maxLength: 255, description: 'Request ID' })),
                ],
                { description: 'Filter by requests IDs' },
              ),
            ),
            status: t.Optional(
              t.UnionEnum(['accepted', 'rejected'], {
                description: 'Filter by status',
                default: undefined,
              }),
            ),
            rejection_cause: t.Optional(
              t.Union([
                t.Union([RequestRejectionCauseSchema, t.Array(RequestRejectionCauseSchema)], {
                  description: 'Filter by rejection cause',
                }),
                t.Null(),
              ]),
            ),
            source_id: t.Optional(
              t.Union(
                [
                  t.String({ maxLength: 255, description: 'Source ID' }),
                  t.Array(t.String({ maxLength: 255, description: 'Source ID' })),
                ],
                { description: 'Filter by source IDs' },
              ),
            ),
            verified: t.Optional(t.Boolean({ description: 'Filter by verification status' })),
            search_term: t.Optional(
              t.String({
                minLength: 3,
                description:
                  'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
              }),
            ),
            headers: t.Optional(
              t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
                description: 'URL Encoded string of the JSON to match to the data headers',
              }),
            ),
            body: t.Optional(
              t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
                description: 'URL Encoded string of the JSON to match to the data body',
              }),
            ),
            parsed_query: t.Optional(
              t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
                description:
                  'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
              }),
            ),
            path: t.Optional(
              t.String({
                description: 'URL Encoded string of the value to match partially to the path',
              }),
            ),
            ignored_count: t.Optional(
              t.Union(
                [
                  t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  OperatorsSchema,
                  t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
                ],
                { description: 'Filter by count of ignored events' },
              ),
            ),
            events_count: t.Optional(
              t.Union(
                [
                  t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                  OperatorsSchema,
                  t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
                ],
                { description: 'Filter by count of events' },
              ),
            ),
            ingested_at: t.Optional(
              t.Union([t.Date(), OperatorsSchema], {
                description: 'Filter by event ingested date',
              }),
            ),
            bulk_retry_id: t.Optional(
              t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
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
  generateRequestBulkRetryPlanQuery: t.Object({
    query: t.Optional(
      t.ObjectString(
        {
          id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Request ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Request ID' })),
              ],
              { description: 'Filter by requests IDs' },
            ),
          ),
          status: t.Optional(
            t.UnionEnum(['accepted', 'rejected'], {
              description: 'Filter by status',
              default: undefined,
            }),
          ),
          rejection_cause: t.Optional(
            t.Union([
              t.Union([RequestRejectionCauseSchema, t.Array(RequestRejectionCauseSchema)], {
                description: 'Filter by rejection cause',
              }),
              t.Null(),
            ]),
          ),
          source_id: t.Optional(
            t.Union(
              [
                t.String({ maxLength: 255, description: 'Source ID' }),
                t.Array(t.String({ maxLength: 255, description: 'Source ID' })),
              ],
              { description: 'Filter by source IDs' },
            ),
          ),
          verified: t.Optional(t.Boolean({ description: 'Filter by verification status' })),
          search_term: t.Optional(
            t.String({
              minLength: 3,
              description:
                'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
            }),
          ),
          headers: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data headers',
            }),
          ),
          body: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description: 'URL Encoded string of the JSON to match to the data body',
            }),
          ),
          parsed_query: t.Optional(
            t.Union([t.String(), t.Object({}, { additionalProperties: false })], {
              description:
                'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
            }),
          ),
          path: t.Optional(
            t.String({
              description: 'URL Encoded string of the value to match partially to the path',
            }),
          ),
          ignored_count: t.Optional(
            t.Union(
              [
                t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                OperatorsSchema,
                t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
              ],
              { description: 'Filter by count of ignored events' },
            ),
          ),
          events_count: t.Optional(
            t.Union(
              [
                t.Integer({ minimum: 0, maximum: 9007199254740991 }),
                OperatorsSchema,
                t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
              ],
              { description: 'Filter by count of events' },
            ),
          ),
          ingested_at: t.Optional(
            t.Union([t.Date(), OperatorsSchema], { description: 'Filter by event ingested date' }),
          ),
          bulk_retry_id: t.Optional(
            t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))]),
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
  generateRequestBulkRetryPlanResponse200: t.Object(
    {
      estimated_batch: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of batches required to complete the bulk retry',
          }),
          t.Null(),
        ]),
      ),
      estimated_count: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of estimated events to be retried',
          }),
          t.Null(),
        ]),
      ),
      progress: t.Optional(
        t.Union([
          t.Number({
            format: 'float',
            description: 'Progression of the batch operations, values 0 - 1',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  getRequestBulkRetryParams: t.Object({ id: t.String({ description: 'Bulk retry ID' }) }),
  cancelRequestBulkRetryParams: t.Object({ id: t.String({ description: 'Bulk retry ID' }) }),
} as const

export type BulkModel = { [k in keyof typeof BulkModel]: UnwrapSchema<(typeof BulkModel)[k]> }
