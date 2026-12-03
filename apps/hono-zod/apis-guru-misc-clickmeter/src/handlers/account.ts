import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApiCoreDtoAccountingDomainWhitelistEntrySchema,
  ApiCoreDtoAccountingGuestSchema,
  ApiCoreDtoAccountingIpBlacklistEntrySchema,
  ApiCoreDtoAccountingUserSchema,
  ApiCoreRequestsPermissionPatchRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/account',
    sValidator('json', ApiCoreDtoAccountingUserSchema),
    sValidator(
      'form',
      z.object({
        boGoVal: z.string().exactOptional(),
        bonusClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        companyName: z.string().exactOptional(),
        companyRole: z.string().exactOptional(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        redirectOnly: z.stringbool().exactOptional(),
        registrationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timeframeMinDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timezone: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timezonename: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/domainwhitelist',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/domainwhitelist',
    sValidator('json', ApiCoreDtoAccountingDomainWhitelistEntrySchema),
    sValidator('form', ApiCoreDtoAccountingDomainWhitelistEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/domainwhitelist/:whitelistId',
    sValidator('param', z.object({ whitelistId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        textSearch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/guests',
    sValidator('json', ApiCoreDtoAccountingGuestSchema),
    sValidator(
      'form',
      z.object({
        apiKey: z.string().exactOptional(),
        conversionOptions: z
          .object({
            hideComCost: z.stringbool().exactOptional(),
            hideCost: z.stringbool().exactOptional(),
            hideCount: z.stringbool().exactOptional(),
            hideParams: z.stringbool().exactOptional(),
            hideValue: z.stringbool().exactOptional(),
            percentCommission: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            percentValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        currentGrant: z
          .object({
            DatapointType: z.string().exactOptional(),
            Entity: z
              .object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                uri: z.string().exactOptional(),
              })
              .exactOptional(),
            EntityName: z.string().exactOptional(),
            EntityType: z.string().exactOptional(),
            Type: z.string().exactOptional(),
          })
          .exactOptional(),
        dateFormat: z.string().exactOptional(),
        decimalSeparator: z.string().exactOptional(),
        email: z.string().exactOptional(),
        extendedGrants: z
          .object({
            allowAllGrants: z.stringbool().exactOptional(),
            allowGroupCreation: z.stringbool().exactOptional(),
          })
          .exactOptional(),
        groupGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        hitOptions: z.object({ hideReferrer: z.stringbool().exactOptional() }).exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        key: z.string().exactOptional(),
        language: z.string().exactOptional(),
        loginCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        numberGroupSeparator: z.string().exactOptional(),
        password: z.string().exactOptional(),
        timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
        timeZone: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeframeMinDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timezonename: z.string().exactOptional(),
        tlGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tpGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        userName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests/count',
    sValidator('query', z.object({ textSearch: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests/:guestId',
    sValidator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/guests/:guestId',
    sValidator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreDtoAccountingGuestSchema),
    sValidator(
      'form',
      z.object({
        apiKey: z.string().exactOptional(),
        conversionOptions: z
          .object({
            hideComCost: z.stringbool().exactOptional(),
            hideCost: z.stringbool().exactOptional(),
            hideCount: z.stringbool().exactOptional(),
            hideParams: z.stringbool().exactOptional(),
            hideValue: z.stringbool().exactOptional(),
            percentCommission: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            percentValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        currentGrant: z
          .object({
            DatapointType: z.string().exactOptional(),
            Entity: z
              .object({
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                uri: z.string().exactOptional(),
              })
              .exactOptional(),
            EntityName: z.string().exactOptional(),
            EntityType: z.string().exactOptional(),
            Type: z.string().exactOptional(),
          })
          .exactOptional(),
        dateFormat: z.string().exactOptional(),
        decimalSeparator: z.string().exactOptional(),
        email: z.string().exactOptional(),
        extendedGrants: z
          .object({
            allowAllGrants: z.stringbool().exactOptional(),
            allowGroupCreation: z.stringbool().exactOptional(),
          })
          .exactOptional(),
        groupGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        hitOptions: z.object({ hideReferrer: z.stringbool().exactOptional() }).exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        key: z.string().exactOptional(),
        language: z.string().exactOptional(),
        loginCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        numberGroupSeparator: z.string().exactOptional(),
        password: z.string().exactOptional(),
        timeFormat: z.enum(['AmPm', 'H24']).exactOptional(),
        timeZone: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeframeMinDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        timezonename: z.string().exactOptional(),
        tlGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tpGrants: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        userName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/guests/:guestId',
    sValidator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests/:guestId/permissions',
    sValidator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/guests/:guestId/permissions/count',
    sValidator('param', z.object({ guestId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        entityType: z.enum(['datapoint', 'group']).exactOptional(),
        type: z.enum(['r', 'w']).exactOptional(),
        entityId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/guests/:guestId/:type/permissions/patch',
    sValidator(
      'param',
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['datapoint', 'group']),
      }),
    ),
    sValidator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    sValidator(
      'form',
      z.object({
        Action: z.string().exactOptional(),
        Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        Verb: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/guests/:guestId/:type/permissions/patch',
    sValidator(
      'param',
      z.object({
        guestId: z.coerce.bigint().pipe(z.int64()),
        type: z.enum(['datapoint', 'group']),
      }),
    ),
    sValidator('json', ApiCoreRequestsPermissionPatchRequestSchema),
    sValidator(
      'form',
      z.object({
        Action: z.string().exactOptional(),
        Id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        Verb: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/ipblacklist',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/ipblacklist',
    sValidator('json', ApiCoreDtoAccountingIpBlacklistEntrySchema),
    sValidator('form', ApiCoreDtoAccountingIpBlacklistEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/ipblacklist/:blacklistId',
    sValidator('param', z.object({ blacklistId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/plan', (c) => { throw new Error('Not implemented') })
