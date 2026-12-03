import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  Int32Response,
  SearchResultOfFireteamSummaryResponse,
  SearchResultOfFireteamResponseResponse,
  FireteamFireteamResponseResponse,
} from '../components'

export const fireteamHandler = new Hono()
  .get(
    '/Fireteam/Clan/:groupId/ActiveCount/',
    describeRoute({
      tags: ['Fireteam'],
      description:
        'Gets a count of all active non-public fireteams for the specified clan. Maximum value returned is 25.',
      operationId: 'Fireteam.GetActivePrivateClanFireteamCount',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['ReadGroups'] }],
    }),
    validator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/Available/:platform/:activityType/:dateRange/:slotFilter/:publicOnly/:page/',
    describeRoute({
      tags: ['Fireteam'],
      description:
        "Gets a listing of all of this clan's fireteams that are have available slots. Caller is not checked for join criteria so caching is maximized.",
      operationId: 'Fireteam.GetAvailableClanFireteams',
      responses: { '200': SearchResultOfFireteamSummaryResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadGroups'] }],
    }),
    validator(
      'param',
      z.object({
        activityType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateRange: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        groupId: z.coerce.bigint().pipe(z.int64()),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        platform: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        publicOnly: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        slotFilter: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        excludeImmediate: z.stringbool().exactOptional(),
        langFilter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Search/Available/:platform/:activityType/:dateRange/:slotFilter/:page/',
    describeRoute({
      tags: ['Fireteam'],
      description:
        'Gets a listing of all public fireteams starting now with open slots. Caller is not checked for join criteria so caching is maximized.',
      operationId: 'Fireteam.SearchPublicAvailableClanFireteams',
      responses: { '200': SearchResultOfFireteamSummaryResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadGroups'] }],
    }),
    validator(
      'param',
      z.object({
        activityType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        dateRange: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        platform: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        slotFilter: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        excludeImmediate: z.stringbool().exactOptional(),
        langFilter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/My/:platform/:includeClosed/:page/',
    describeRoute({
      tags: ['Fireteam'],
      description:
        'Gets a listing of all fireteams that caller is an applicant, a member, or an alternate of.',
      operationId: 'Fireteam.GetMyClanFireteams',
      responses: { '200': SearchResultOfFireteamResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadGroups'] }],
    }),
    validator(
      'param',
      z.object({
        groupId: z.coerce.bigint().pipe(z.int64()),
        includeClosed: z.stringbool(),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        platform: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        groupFilter: z.stringbool().exactOptional(),
        langFilter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Fireteam/Clan/:groupId/Summary/:fireteamId/',
    describeRoute({
      tags: ['Fireteam'],
      description: 'Gets a specific fireteam.',
      operationId: 'Fireteam.GetClanFireteam',
      responses: { '200': FireteamFireteamResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadGroups'] }],
    }),
    validator(
      'param',
      z.object({
        fireteamId: z.coerce.bigint().pipe(z.int64()),
        groupId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
