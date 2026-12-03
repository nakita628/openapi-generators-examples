import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConnectionPaginatedResultSchema,
  ConnectionSchema,
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  OperatorsSchema,
  RuleSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  VerificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      type({
        'id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Filter by connection IDs'),
        'name?': type(
          type(
            type(
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                ),
            ).or('null'),
          ).or(OperatorsSchema),
        )
          .or(
            type(
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  ),
              ).or('null'),
            ).array(),
          )
          .describe('Filter by connection name'),
        'destination_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Filter by associated destination IDs'),
        'source_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Filter by associated source IDs'),
        'disabled?': type('boolean').describe('Include disabled resources in the response'),
        'disabled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date the connection was disabled'),
        'full_name?': type('string')
          .and(/^[a-z0-9-_>\s]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe(
            'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
          ),
        'paused_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date the connection was paused'),
        'order_by?': type(
          "'created_at' | 'updated_at' | 'sources.updated_at' | 'sources.created_at' | 'destinations.updated_at' | 'destinations.created_at'",
        )
          .or(
            type(
              type(
                "'created_at' | 'updated_at' | 'sources.updated_at' | 'sources.created_at' | 'destinations.updated_at' | 'destinations.created_at'",
              ).array(),
            ).and(type('unknown[] == 2')),
          )
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(ConnectionPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnections: t.procedure
    .input(
      type({
        'name?': type(
          type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
        )
          .or('null')
          .describe('A unique name of the connection for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the connection'),
        'destination_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('ID of a destination to bind to the connection'),
        'source_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('ID of a source to bind to the connection'),
        'destination?': type({
          name: type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
            .describe('Name for the destination'),
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
          )
            .or('null')
            .describe('Description for the destination'),
          'url?': type('string.url | null').describe('Endpoint of the destination'),
          'cli_path?': type('string | null').describe('Path for the CLI destination'),
          'rate_limit?': type('number.integer | null').describe(
            'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
          ),
          'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
            'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
          ),
          'http_method?': DestinationHTTPMethodSchema,
          'auth_method?': DestinationAuthMethodConfigSchema,
          'path_forwarding_disabled?': 'boolean',
          '+': 'reject',
        }).describe('Destination input object'),
        'source?': type({
          name: type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
            .describe('A unique name for the source'),
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
          )
            .or('null')
            .describe('Description for the source'),
          'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
          'custom_response?': SourceCustomResponseSchema,
          'verification?': VerificationConfigSchema,
          '+': 'reject',
        }).describe('Source input object'),
        'rules?': type(RuleSchema).array(),
        '+': 'reject',
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
    .input(
      type({
        'name?': type(
          type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
        )
          .or('null')
          .describe('A unique name of the connection for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the connection'),
        'destination_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('ID of a destination to bind to the connection'),
        'source_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('ID of a source to bind to the connection'),
        'destination?': type({
          name: type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
            .describe('Name for the destination'),
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
          )
            .or('null')
            .describe('Description for the destination'),
          'url?': type('string.url | null').describe('Endpoint of the destination'),
          'cli_path?': type('string | null').describe('Path for the CLI destination'),
          'rate_limit?': type('number.integer | null').describe(
            'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
          ),
          'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
            'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
          ),
          'http_method?': DestinationHTTPMethodSchema,
          'auth_method?': DestinationAuthMethodConfigSchema,
          'path_forwarding_disabled?': 'boolean',
          '+': 'reject',
        }).describe('Destination input object'),
        'source?': type({
          name: type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
            .describe('A unique name for the source'),
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
          )
            .or('null')
            .describe('Description for the source'),
          'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
          'custom_response?': SourceCustomResponseSchema,
          'verification?': VerificationConfigSchema,
          '+': 'reject',
        }).describe('Source input object'),
        'rules?': type(RuleSchema).array(),
        '+': 'reject',
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsCount: t.procedure
    .input(
      type({
        'destination_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Filter by associated destination IDs'),
        'source_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Filter by associated source IDs'),
        'disabled?': type('boolean').describe('Include disabled resources in the response'),
        'disabled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date the connection was disabled'),
        'paused_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date the connection was paused'),
      }),
    )
    .output(
      type({
        count: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Count of connections'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsId: t.procedure
    .input(
      type({
        id: type('string').describe('Connection ID'),
        'name?': type(
          type('string')
            .and(/^[A-z0-9-_]+$/)
            .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
        ).or('null'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the connection'),
        'rules?': type(RuleSchema).array(),
      }),
    )
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ id: type('string').describe('ID of the connection'), '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdDisable: t.procedure
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdArchive: t.procedure
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdEnable: t.procedure
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnarchive: t.procedure
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdPause: t.procedure
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnpause: t.procedure
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
