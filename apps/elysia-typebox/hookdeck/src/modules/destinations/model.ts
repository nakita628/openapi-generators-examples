import { t, type UnwrapSchema } from 'elysia'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  OperatorsSchema,
} from '../../components/schemas'

export const DestinationsModel = {
  getDestinationsQuery: t.Object({
    id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by destination IDs',
      }),
    ),
    name: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }),
          OperatorsSchema,
          t.Array(t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 })),
        ],
        { description: 'The destination name' },
      ),
    ),
    disabled: t.Optional(t.Boolean({ description: 'Include disabled resources in the response' })),
    disabled_at: t.Optional(
      t.Union([t.Union([t.Date(), t.Null()]), OperatorsSchema], {
        description: 'Date the destination was disabled',
      }),
    ),
    url: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description: 'HTTP endpoint of the destination',
      }),
    ),
    cli_path: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255 }),
          t.Object(
            { any: t.Optional(t.Boolean()), all: t.Optional(t.Boolean()) },
            { additionalProperties: false },
          ),
          t.Array(t.String({ maxLength: 255 })),
        ],
        { description: 'Path for the CLI destination' },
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
  upsertDestinationBody: t.Object(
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
    { additionalProperties: false },
  ),
  createDestinationBody: t.Object(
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
    { additionalProperties: false },
  ),
  getDestinationParams: t.Object({ id: t.String({ description: 'Destination ID' }) }),
  updateDestinationParams: t.Object({ id: t.String({ description: 'Destination ID' }) }),
  updateDestinationBody: t.Object(
    {
      name: t.Optional(
        t.String({
          pattern: '^[A-z0-9-_]+$',
          maxLength: 155,
          description: 'Name for the destination',
        }),
      ),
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
    { additionalProperties: false },
  ),
  deleteDestinationParams: t.Object({ id: t.String() }),
  deleteDestinationResponse200: t.Object(
    { id: t.String({ description: 'ID of the destination' }) },
    { additionalProperties: false },
  ),
  disableDestinationParams: t.Object({ id: t.String({ description: 'Destination ID' }) }),
  disableDestination_archiveParams: t.Object({ id: t.String({ description: 'Destination ID' }) }),
  enableDestinationParams: t.Object({ id: t.String({ description: 'Destination ID' }) }),
  enableDestination_unarchiveParams: t.Object({ id: t.String({ description: 'Destination ID' }) }),
} as const

export type DestinationsModel = {
  [k in keyof typeof DestinationsModel]: UnwrapSchema<(typeof DestinationsModel)[k]>
}
