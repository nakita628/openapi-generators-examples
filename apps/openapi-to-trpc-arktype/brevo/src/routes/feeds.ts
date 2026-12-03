import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure
    .input(
      type({
        'search?': 'string',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort?': "'asc' | 'desc'",
        'authType?': "'basic' | 'token' | 'noAuth'",
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        count: type('number.integer').describe('Total number of feeds'),
        feeds: type(
          type({
            id: type('string.uuid.v4').describe('Unique identifier of the feed'),
            name: type('string').describe('Name of the feed'),
            url: type('string.url').describe('URL of the external data source'),
            authType: type("'basic' | 'token' | 'noAuth'").describe(
              'Authentication type for accessing the feed',
            ),
            'username?': type('string').describe(
              "Username for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
            ),
            'password?': type('string').describe(
              "Password for basic authentication. Only returned when authType is 'basic'. Excluded when authType is 'token'.",
            ),
            'token?': type('string').describe(
              "Token for token-based authentication. Only returned when authType is 'token'. Excluded when authType is 'basic' or 'noAuth'.",
            ),
            maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
              'Maximum number of retry attempts for failed requests',
            ),
            cache: type('boolean').describe('Whether to cache the feed response'),
            'headers?': type(
              type(
                type({
                  name: type('string').describe('Header name'),
                  value: type('string').describe('Header value'),
                }),
              ).array(),
            )
              .or('null')
              .describe('Custom HTTP headers for the feed request'),
            createdAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Feed creation timestamp'),
            modifiedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Feed last modification timestamp'),
          }),
        )
          .array()
          .describe('List of external feeds'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeeds: t.procedure
    .input(
      type({
        name: type('string').describe('Name of the feed'),
        url: type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe(
          "Username for basic authentication (required if authType is 'basic')",
        ),
        'password?': type('string').describe(
          "Password for basic authentication (required if authType is 'basic')",
        ),
        'token?': type('string').describe(
          "Token for token-based authentication (required if authType is 'token')",
        ),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
      }),
    )
    .output(type({ id: type('string.uuid.v4').describe('UUID of the created feed') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedsUuid: t.procedure
    .input(type({ uuid: 'string.uuid.v4' }))
    .output(
      type({
        id: type('string.uuid.v4').describe('Unique identifier of the feed'),
        name: type('string').describe('Name of the feed'),
        url: type('string.url').describe('URL of the external data source'),
        authType: type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string | null').describe(
          "Username for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        ),
        'password?': type('string | null').describe(
          "Password for basic authentication. Only returned when authType is 'basic'. Excluded from response when authType is 'token'.",
        ),
        'token?': type('string | null').describe(
          "Token for token-based authentication. Only returned when authType is 'token'. Excluded from response when authType is 'basic' or 'noAuth'.",
        ),
        'headers?': type(
          type(
            type({
              name: type('string').describe('Header name'),
              value: type('string').describe('Header value'),
            }),
          ).array(),
        )
          .or('null')
          .describe('Custom HTTP headers for the feed request'),
        maxRetries: type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        cache: type('boolean').describe('Whether to cache the feed response'),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Feed creation timestamp'),
        modifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Feed last modification timestamp'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid.v4',
        'name?': type('string').describe('Name of the feed'),
        'url?': type('string.url').describe('URL of the external data source'),
        'authType?': type("'basic' | 'token' | 'noAuth'").describe(
          'Authentication type for accessing the feed',
        ),
        'username?': type('string').describe('Username for basic authentication'),
        'password?': type('string').describe('Password for basic authentication'),
        'token?': type('string').describe('Token for token-based authentication'),
        'headers?': type(
          type({
            name: type('string').describe('Header name'),
            value: type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom HTTP headers for the feed request'),
        'maxRetries?': type('number.integer >= 1 & number.integer <= 5').describe(
          'Maximum number of retry attempts for failed requests',
        ),
        'cache?': type('boolean').describe('Whether to cache the feed response'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFeedsUuid: t.procedure.input(type({ uuid: 'string.uuid.v4' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
