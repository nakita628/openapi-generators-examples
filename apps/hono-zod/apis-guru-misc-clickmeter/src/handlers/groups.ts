import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsMultipleDestinationItemSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoDatapointsUniqueDestinationItemSchema,
  ApiCoreDtoDatapointsUrlByLanguageItemSchema,
  ApiCoreDtoDatapointsUrlByNationItemSchema,
  ApiCoreDtoGroupsGroupSchema,
  ApiCoreRequestsGenericTextPatchSchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        write: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    sValidator('json', ApiCoreDtoGroupsGroupSchema),
    sValidator(
      'form',
      z.object({
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.stringbool().exactOptional(),
        redirectOnly: z.stringbool().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                datapoints: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                groups: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        writePermited: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/aggregated',
    sValidator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/aggregated/list',
    sValidator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        groupBy: z.enum(['deleted', 'active']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/count',
    sValidator(
      'query',
      z.object({
        status: z.enum(['deleted', 'active']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
        write: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreDtoGroupsGroupSchema),
    sValidator(
      'form',
      z.object({
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.stringbool().exactOptional(),
        redirectOnly: z.stringbool().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                datapoints: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                groups: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        writePermited: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id/aggregated',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        hourly: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id/aggregated/list',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        groupBy: z.enum(['week', 'month']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id/aggregated/summary',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        timeFrame: z.enum([
          'today',
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'last12months',
          'lastyear',
          'currentyear',
          'beginning',
          'custom',
        ]),
        type: z.enum(['tp', 'tl']).exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        status: z.enum(['deleted', 'active']).exactOptional(),
        tag: z.string().exactOptional(),
        favourite: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        textSearch: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id/datapoints',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(20)
          .exactOptional(),
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortDirection: z.enum(['asc', 'desc']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:id/datapoints',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreDtoDatapointsDatapointSchema),
    sValidator(
      'form',
      z.object({
        creationDate: z
          .string()
          .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
          .exactOptional(),
        encodeIp: z.stringbool().exactOptional(),
        fifthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fifthConversionName: z.string().exactOptional(),
        firstConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        firstConversionName: z.string().exactOptional(),
        fourthConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        fourthConversionName: z.string().exactOptional(),
        groupId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        groupName: z.string().exactOptional(),
        id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        isPublic: z.stringbool().exactOptional(),
        isSecured: z.stringbool().exactOptional(),
        lightTracking: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        preferred: z.stringbool().exactOptional(),
        redirectOnly: z.stringbool().exactOptional(),
        secondConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        secondConversionName: z.string().exactOptional(),
        status: z.enum(['Active', 'Paused', 'Abuse', 'Deleted']).exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                datapoints: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                groups: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.coerce.bigint().pipe(z.int64())),
                  )
                  .exactOptional(),
                id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        thirdConversionId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        thirdConversionName: z.string().exactOptional(),
        title: z.string().exactOptional(),
        trackingCode: z.string().exactOptional(),
        type: z.enum(['TrackingLink', 'TrackingPixel']).exactOptional(),
        typeTL: z
          .object({
            appendQuery: z.stringbool().exactOptional(),
            browserDestinationItem:
              ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema.exactOptional(),
            destinationMode: z
              .enum([
                'Simple',
                'RandomDestination',
                'DestinationByLanguage',
                'SpilloverDestination',
                'DynamicUrl',
                'BrowserDestination',
                'DestinationByNation',
                'UniqueDestination',
                'SequentialDestination',
                'WeightedDestination',
              ])
              .exactOptional(),
            domainId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            encodeUrl: z.stringbool().exactOptional(),
            expirationClicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            expirationDate: z
              .string()
              .meta({ description: ' (A date in "YmdHis" format)', examples: ['20120203120530'] })
              .exactOptional(),
            firstUrl: z.string().exactOptional(),
            goDomainId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            hideUrl: z.stringbool().exactOptional(),
            hideUrlTitle: z.string().exactOptional(),
            isABTest: z.stringbool().exactOptional(),
            password: z.string().exactOptional(),
            pauseAfterClicksExpiration: z.stringbool().exactOptional(),
            pauseAfterDateExpiration: z.stringbool().exactOptional(),
            randomDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            redirectType: z.enum(['PermanentRedirect', 'TemporaryRedirect']).exactOptional(),
            referrerClean: z.enum(['None', 'Clean', 'Myself']).exactOptional(),
            scripts: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            sequentialDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            spilloverDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsMultipleDestinationItemSchema),
              )
              .exactOptional(),
            uniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema.exactOptional(),
            url: z.string().exactOptional(),
            urlAfterClicksExpiration: z.string().exactOptional(),
            urlAfterDateExpiration: z.string().exactOptional(),
            urlsByLanguage: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsUrlByLanguageItemSchema),
              )
              .exactOptional(),
            urlsByNation: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ApiCoreDtoDatapointsUrlByNationItemSchema),
              )
              .exactOptional(),
            weightedDestinationItems: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    url: z.string().exactOptional(),
                    weight: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
          })
          .exactOptional(),
        typeTP: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema.exactOptional(),
        writePermited: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id/datapoints/count',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        type: z.enum(['tp', 'tl']).exactOptional(),
        status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
        tags: z.string().exactOptional(),
        textSearch: z.string().exactOptional(),
        onlyFavorites: z.stringbool().exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/favourite',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id/hits',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        timeframe: z.enum([
          'yesterday',
          'last7',
          'last30',
          'lastmonth',
          'currentmonth',
          'previousmonth',
          'last90',
          'last120',
          'last180',
          'custom',
        ]),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z.string().exactOptional(),
        fromDay: z.string().exactOptional(),
        toDay: z.string().exactOptional(),
        filter: z.enum(['spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/notes',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ApiCoreRequestsGenericTextPatchSchema),
    sValidator('form', ApiCoreRequestsGenericTextPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
