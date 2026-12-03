import { t, type UnwrapSchema } from 'elysia'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  OperatorsSchema,
  RuleSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  VerificationConfigSchema,
} from '../../components/schemas'

export const ConnectionsModel = {
  getConnectionsQuery: t.Object({
    id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by connection IDs',
      }),
    ),
    name: t.Optional(
      t.Union(
        [
          t.Union([t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }), t.Null()]),
          OperatorsSchema,
          t.Array(t.Union([t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }), t.Null()])),
        ],
        { description: 'Filter by connection name' },
      ),
    ),
    destination_id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by associated destination IDs',
      }),
    ),
    source_id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by associated source IDs',
      }),
    ),
    disabled: t.Optional(t.Boolean({ description: 'Include disabled resources in the response' })),
    disabled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Date the connection was disabled',
      }),
    ),
    full_name: t.Optional(
      t.String({
        pattern: '^[a-z0-9-_>\\s]+$',
        maxLength: 155,
        description:
          'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
      }),
    ),
    paused_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Date the connection was paused',
      }),
    ),
    order_by: t.Optional(
      t.Union(
        [
          t.UnionEnum(
            [
              'created_at',
              'updated_at',
              'sources.updated_at',
              'sources.created_at',
              'destinations.updated_at',
              'destinations.created_at',
            ],
            { default: undefined },
          ),
          t.Array(
            t.UnionEnum(
              [
                'created_at',
                'updated_at',
                'sources.updated_at',
                'sources.created_at',
                'destinations.updated_at',
                'destinations.created_at',
              ],
              { default: undefined },
            ),
            { minItems: 2, maxItems: 2 },
          ),
        ],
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
  upsertConnectionBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({
            pattern: '^[A-z0-9-_]+$',
            maxLength: 155,
            description: 'A unique name of the connection for the source',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.Union([
          t.String({ maxLength: 500, description: 'Description for the connection' }),
          t.Null(),
        ]),
      ),
      destination_id: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            description: 'ID of a destination to bind to the connection',
          }),
          t.Null(),
        ]),
      ),
      source_id: t.Optional(
        t.Union([
          t.String({ maxLength: 255, description: 'ID of a source to bind to the connection' }),
          t.Null(),
        ]),
      ),
      destination: t.Optional(
        t.Object(
          {
            name: t.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'Name for the destination',
            }),
            description: t.Optional(
              t.Union([
                t.String({ maxLength: 500, description: 'Description for the destination' }),
                t.Null(),
              ]),
            ),
            url: t.Optional(
              t.Union([t.String({ description: 'Endpoint of the destination' }), t.Null()]),
            ),
            cli_path: t.Optional(
              t.Union([t.String({ description: 'Path for the CLI destination' }), t.Null()]),
            ),
            rate_limit: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                }),
                t.Null(),
              ]),
            ),
            rate_limit_period: t.Optional(
              t.Union([
                t.UnionEnum(['second', 'minute', 'hour', 'concurrent'], {
                  description:
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            http_method: t.Optional(DestinationHTTPMethodSchema),
            auth_method: t.Optional(DestinationAuthMethodConfigSchema),
            path_forwarding_disabled: t.Optional(t.Boolean()),
          },
          { additionalProperties: false, description: 'Destination input object' },
        ),
      ),
      source: t.Optional(
        t.Object(
          {
            name: t.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique name for the source',
            }),
            description: t.Optional(
              t.Union([
                t.String({ maxLength: 500, description: 'Description for the source' }),
                t.Null(),
              ]),
            ),
            allowed_http_methods: t.Optional(SourceAllowedHTTPMethodSchema),
            custom_response: t.Optional(SourceCustomResponseSchema),
            verification: t.Optional(VerificationConfigSchema),
          },
          { additionalProperties: false, description: 'Source input object' },
        ),
      ),
      rules: t.Optional(t.Array(RuleSchema)),
    },
    { additionalProperties: false },
  ),
  createConnectionBody: t.Object(
    {
      name: t.Optional(
        t.Union([
          t.String({
            pattern: '^[A-z0-9-_]+$',
            maxLength: 155,
            description: 'A unique name of the connection for the source',
          }),
          t.Null(),
        ]),
      ),
      description: t.Optional(
        t.Union([
          t.String({ maxLength: 500, description: 'Description for the connection' }),
          t.Null(),
        ]),
      ),
      destination_id: t.Optional(
        t.Union([
          t.String({
            maxLength: 255,
            description: 'ID of a destination to bind to the connection',
          }),
          t.Null(),
        ]),
      ),
      source_id: t.Optional(
        t.Union([
          t.String({ maxLength: 255, description: 'ID of a source to bind to the connection' }),
          t.Null(),
        ]),
      ),
      destination: t.Optional(
        t.Object(
          {
            name: t.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'Name for the destination',
            }),
            description: t.Optional(
              t.Union([
                t.String({ maxLength: 500, description: 'Description for the destination' }),
                t.Null(),
              ]),
            ),
            url: t.Optional(
              t.Union([t.String({ description: 'Endpoint of the destination' }), t.Null()]),
            ),
            cli_path: t.Optional(
              t.Union([t.String({ description: 'Path for the CLI destination' }), t.Null()]),
            ),
            rate_limit: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                }),
                t.Null(),
              ]),
            ),
            rate_limit_period: t.Optional(
              t.Union([
                t.UnionEnum(['second', 'minute', 'hour', 'concurrent'], {
                  description:
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  default: undefined,
                }),
                t.Null(),
              ]),
            ),
            http_method: t.Optional(DestinationHTTPMethodSchema),
            auth_method: t.Optional(DestinationAuthMethodConfigSchema),
            path_forwarding_disabled: t.Optional(t.Boolean()),
          },
          { additionalProperties: false, description: 'Destination input object' },
        ),
      ),
      source: t.Optional(
        t.Object(
          {
            name: t.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique name for the source',
            }),
            description: t.Optional(
              t.Union([
                t.String({ maxLength: 500, description: 'Description for the source' }),
                t.Null(),
              ]),
            ),
            allowed_http_methods: t.Optional(SourceAllowedHTTPMethodSchema),
            custom_response: t.Optional(SourceCustomResponseSchema),
            verification: t.Optional(VerificationConfigSchema),
          },
          { additionalProperties: false, description: 'Source input object' },
        ),
      ),
      rules: t.Optional(t.Array(RuleSchema)),
    },
    { additionalProperties: false },
  ),
  countConnectionsQuery: t.Object({
    destination_id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by associated destination IDs',
      }),
    ),
    source_id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by associated source IDs',
      }),
    ),
    disabled: t.Optional(t.Boolean({ description: 'Include disabled resources in the response' })),
    disabled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Date the connection was disabled',
      }),
    ),
    paused_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Date the connection was paused',
      }),
    ),
  }),
  countConnectionsResponse200: t.Object(
    { count: t.Number({ format: 'float', description: 'Count of connections' }) },
    { additionalProperties: false },
  ),
  getConnectionParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
  updateConnectionParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
  updateConnectionBody: t.Object(
    {
      name: t.Optional(t.Union([t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }), t.Null()])),
      description: t.Optional(
        t.Union([
          t.String({ maxLength: 500, description: 'Description for the connection' }),
          t.Null(),
        ]),
      ),
      rules: t.Optional(t.Array(RuleSchema)),
    },
    { additionalProperties: false },
  ),
  deleteConnectionParams: t.Object({ id: t.String() }),
  deleteConnectionResponse200: t.Object(
    { id: t.String({ description: 'ID of the connection' }) },
    { additionalProperties: false },
  ),
  disableConnectionParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
  disableConnection_archiveParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
  enableConnectionParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
  enableConnection_unarchiveParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
  pauseConnectionParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
  unpauseConnectionParams: t.Object({ id: t.String({ description: 'Connection ID' }) }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
