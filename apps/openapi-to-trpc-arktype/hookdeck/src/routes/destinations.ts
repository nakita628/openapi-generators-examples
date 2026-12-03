import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const destinationsRouter = t.router({
  getDestinations: t.procedure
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
          .describe('Filter by destination IDs'),
        'name?': type(
          type(
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
          ).or(OperatorsSchema),
        )
          .or(
            type(
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                ),
            ).array(),
          )
          .describe('The destination name'),
        'disabled?': type('boolean').describe('Include disabled resources in the response'),
        'disabled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date the destination was disabled'),
        'url?': type('string.url | string.url[]').describe('HTTP endpoint of the destination'),
        'cli_path?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).or(type({ 'any?': 'boolean', 'all?': 'boolean', '+': 'reject' })),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Path for the CLI destination'),
        'order_by?': type("'created_at'")
          .or(type("'created_at'[]").and(type('unknown[] == 2')))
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
    .output(DestinationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinations: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestinations: t.procedure
    .input(
      type({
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
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestinationsId: t.procedure
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsId: t.procedure
    .input(
      type({
        id: type('string').describe('Destination ID'),
        'name?': type('string')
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
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDestinationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ id: type('string').describe('ID of the destination'), '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdDisable: t.procedure
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdArchive: t.procedure
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdEnable: t.procedure
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdUnarchive: t.procedure
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
