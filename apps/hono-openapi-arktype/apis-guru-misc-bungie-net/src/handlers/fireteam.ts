import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  FireteamFireteamResponseSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
} from '../components'

export const fireteamHandler = new Hono()
  .get(
    '/Fireteam/Clan/:groupId/ActiveCount/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a count of all active non-public fireteams for the specified clan. Maximum value returned is 25.',
      operationId: 'Fireteam.GetActivePrivateClanFireteamCount',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/Available/:platform/:activityType/:dateRange/:slotFilter/:publicOnly/:page/',
    describeRoute({
      deprecated: false,
      description:
        "Gets a listing of all of this clan's fireteams that are have available slots. Caller is not checked for join criteria so caching is maximized.",
      operationId: 'Fireteam.GetAvailableClanFireteams',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': SearchResultOfFireteamSummarySchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      type({
        activityType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateRange: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        platform: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        publicOnly: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        slotFilter: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'excludeImmediate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'langFilter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/My/:platform/:includeClosed/:page/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a listing of all fireteams that caller is an applicant, a member, or an alternate of.',
      operationId: 'Fireteam.GetMyClanFireteams',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': SearchResultOfFireteamResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        includeClosed: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        platform: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'groupFilter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'langFilter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/Summary/:fireteamId/',
    describeRoute({
      deprecated: false,
      description: 'Gets a specific fireteam.',
      operationId: 'Fireteam.GetClanFireteam',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': FireteamFireteamResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      type({
        fireteamId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Search/Available/:platform/:activityType/:dateRange/:slotFilter/:page/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a listing of all public fireteams starting now with open slots. Caller is not checked for join criteria so caching is maximized.',
      operationId: 'Fireteam.SearchPublicAvailableClanFireteams',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': SearchResultOfFireteamSummarySchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['Fireteam'],
    }),
    validator(
      'param',
      type({
        activityType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        dateRange: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        page: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        platform: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        slotFilter: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'excludeImmediate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'langFilter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
