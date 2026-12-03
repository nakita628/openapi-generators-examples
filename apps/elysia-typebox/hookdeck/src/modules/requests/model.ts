import { t, type UnwrapSchema } from 'elysia'
import { OperatorsSchema } from '../../components/schemas'

export const RequestsModel = {
  getRequestsQuery: t.Object({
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
        t.Union(
          [
            t.UnionEnum(
              [
                'SOURCE_DISABLED',
                'NO_CONNECTION',
                'VERIFICATION_FAILED',
                'UNSUPPORTED_HTTP_METHOD',
                'UNSUPPORTED_CONTENT_TYPE',
                'UNPARSABLE_JSON',
                'PAYLOAD_TOO_LARGE',
                'INGESTION_FATAL',
                'UNKNOWN',
              ],
              { default: undefined },
            ),
            t.Array(
              t.UnionEnum(
                [
                  'SOURCE_DISABLED',
                  'NO_CONNECTION',
                  'VERIFICATION_FAILED',
                  'UNSUPPORTED_HTTP_METHOD',
                  'UNSUPPORTED_CONTENT_TYPE',
                  'UNPARSABLE_JSON',
                  'PAYLOAD_TOO_LARGE',
                  'INGESTION_FATAL',
                  'UNKNOWN',
                ],
                { default: undefined },
              ),
            ),
          ],
          { description: 'Filter by rejection cause' },
        ),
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
      t.String({ description: 'URL Encoded string of the value to match partially to the path' }),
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
      t.UnionEnum(['ingested_at', 'created_at'], { description: 'Sort key', default: undefined }),
    ),
    dir: t.Optional(
      t.UnionEnum(['asc', 'desc'], { description: 'Sort direction', default: undefined }),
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
  getRequestParams: t.Object({ id: t.String({ description: 'Request ID' }) }),
  getRequestRawBodyParams: t.Object({ id: t.String({ description: 'Request ID' }) }),
  retryRequestParams: t.Object({ id: t.String({ description: 'Request ID' }) }),
  retryRequestBody: t.Object(
    {
      webhook_ids: t.Array(t.String({ maxLength: 255, description: 'Webhook ID' }), {
        description:
          'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
      }),
    },
    { additionalProperties: false },
  ),
  getRequestEventsParams: t.Object({ id: t.String({ description: 'Request ID' }) }),
  getRequestEventsQuery: t.Object({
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
      t.Union(
        [
          t.UnionEnum(['SCHEDULED', 'QUEUED', 'HOLD', 'SUCCESSFUL', 'FAILED'], {
            default: undefined,
          }),
          t.Array(
            t.UnionEnum(['SCHEDULED', 'QUEUED', 'HOLD', 'SUCCESSFUL', 'FAILED'], {
              default: undefined,
            }),
          ),
        ],
        { description: 'Lifecyle status of the event' },
      ),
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
      t.Union(
        [
          t.UnionEnum(
            [
              'CANCELLED',
              'TIMEOUT',
              'NOT_FOUND',
              'CONNECTION_REFUSED',
              'CONNECTION_RESET',
              'MISSING_URL',
              'CLI',
              'CLI_UNAVAILABLE',
              'SELF_SIGNED_CERT',
              'ERR_TLS_CERT_ALTNAME_INVALID',
              'ERR_SSL_WRONG_VERSION_NUMBER',
              'SSL_ERROR_CA_UNKNOWN',
              'TTL_EXPIRED',
              'DATA_ARCHIVED',
              'SSL_CERT_EXPIRED',
              'BULK_RETRY_CANCELLED',
              'DNS_LOOKUP_FAILED',
              'HOST_UNREACHABLE',
              'PROTOCOL_ERROR',
              'SOCKET_CLOSED',
              'OAUTH2_HANDSHAKE_FAILED',
              'UNKNOWN',
            ],
            { description: 'Error code of the delivery attempt', default: undefined },
          ),
          t.Array(
            t.UnionEnum(
              [
                'CANCELLED',
                'TIMEOUT',
                'NOT_FOUND',
                'CONNECTION_REFUSED',
                'CONNECTION_RESET',
                'MISSING_URL',
                'CLI',
                'CLI_UNAVAILABLE',
                'SELF_SIGNED_CERT',
                'ERR_TLS_CERT_ALTNAME_INVALID',
                'ERR_SSL_WRONG_VERSION_NUMBER',
                'SSL_ERROR_CA_UNKNOWN',
                'TTL_EXPIRED',
                'DATA_ARCHIVED',
                'SSL_CERT_EXPIRED',
                'BULK_RETRY_CANCELLED',
                'DNS_LOOKUP_FAILED',
                'HOST_UNREACHABLE',
                'PROTOCOL_ERROR',
                'SOCKET_CLOSED',
                'OAUTH2_HANDSHAKE_FAILED',
                'UNKNOWN',
              ],
              { description: 'Error code of the delivery attempt', default: undefined },
            ),
          ),
        ],
        { description: 'Filter by error code code' },
      ),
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
      t.String({ description: 'URL Encoded string of the value to match partially to the path' }),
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
    include: t.Optional(
      t.Literal('data', { description: 'Include the data object in the event model' }),
    ),
    order_by: t.Optional(
      t.UnionEnum(['last_attempt_at', 'created_at'], {
        description: 'Sort key',
        default: undefined,
      }),
    ),
    dir: t.Optional(
      t.UnionEnum(['asc', 'desc'], { description: 'Sort direction', default: undefined }),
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
  getRequestIgnoredEventsParams: t.Object({ id: t.String({ description: 'Request ID' }) }),
  getRequestIgnoredEventsQuery: t.Object({
    id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Event ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Event ID' })),
        ],
        { description: 'Filter by ignored events IDs' },
      ),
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
} as const

export type RequestsModel = {
  [k in keyof typeof RequestsModel]: UnwrapSchema<(typeof RequestsModel)[k]>
}
