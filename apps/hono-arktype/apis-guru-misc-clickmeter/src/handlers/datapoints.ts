import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsMultipleDestinationItemSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoDatapointsUniqueDestinationItemSchema,
  ApiCoreDtoDatapointsUrlByLanguageItemSchema,
  ApiCoreDtoDatapointsUrlByNationItemSchema,
  ApiCoreRequestsDatapointsBatchSchema,
  ApiCoreRequestsDeleteBatchSchema,
  ApiCoreRequestsGenericTextPatchSchema,
} from '../components'

export const datapointsHandler = new Hono()
  .get(
    '/datapoints',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'type?': "'tp' | 'tl'",
        'status?': "'deleted' | 'active' | 'paused' | 'spam'",
        'tags?': 'string',
        'textSearch?': 'string',
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sortBy?': 'string',
        'sortDirection?': "'asc' | 'desc'",
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datapoints',
    sValidator('json', ApiCoreDtoDatapointsDatapointSchema),
    sValidator(
      'form',
      type({
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fifthConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fifthConversionName?': 'string',
        'firstConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'firstConversionName?': 'string',
        'fourthConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fourthConversionName?': 'string',
        'groupId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'groupName?': 'string',
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lightTracking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'notes?': 'string',
        'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'secondConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'secondConversionName?': 'string',
        'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'datapoints?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
              'groups?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'name?': 'string',
            }),
          ).array(),
        ),
        'thirdConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'thirdConversionName?': 'string',
        'title?': 'string',
        'trackingCode?': 'string',
        'type?': "'TrackingLink' | 'TrackingPixel'",
        'typeTL?': type({
          'appendQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          'destinationMode?':
            "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
          'domainId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'expirationClicks?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
          'firstUrl?': 'string',
          'goDomainId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideUrlTitle?': 'string',
          'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'password?': 'string',
          'pauseAfterClicksExpiration?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'pauseAfterDateExpiration?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'randomDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
          ),
          'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
          'referrerClean?': "'None' | 'Clean' | 'Myself'",
          'scripts?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'name?': 'string',
              }),
            ).array(),
          ),
          'sequentialDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
          ),
          'spilloverDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
          ),
          'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          'url?': 'string',
          'urlAfterClicksExpiration?': 'string',
          'urlAfterDateExpiration?': 'string',
          'urlsByLanguage?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
          ),
          'urlsByNation?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
          ),
          'weightedDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'url?': 'string',
                'weight?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
        }),
        'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
        'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/aggregated',
    sValidator(
      'query',
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'type?': "'tp' | 'tl'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'deleted' | 'active' | 'paused' | 'spam'",
        'tag?': 'string',
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/aggregated/list',
    sValidator(
      'query',
      type({
        type: "'tp' | 'tl'",
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'status?': "'deleted' | 'active' | 'paused' | 'spam'",
        'tag?': 'string',
        'favourite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'groupBy?': "'week' | 'month'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datapoints/batch',
    sValidator('json', ApiCoreRequestsDatapointsBatchSchema),
    sValidator(
      'form',
      type({
        'List?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
              'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'fifthConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'fifthConversionName?': 'string',
              'firstConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'firstConversionName?': 'string',
              'fourthConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'fourthConversionName?': 'string',
              'groupId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'groupName?': 'string',
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'lightTracking?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'name?': 'string',
              'notes?': 'string',
              'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'redirectOnly?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'secondConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'secondConversionName?': 'string',
              'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
              'tags?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'datapoints?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).array(),
                    ),
                    'groups?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).array(),
                    ),
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'name?': 'string',
                  }),
                ).array(),
              ),
              'thirdConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'thirdConversionName?': 'string',
              'title?': 'string',
              'trackingCode?': 'string',
              'type?': "'TrackingLink' | 'TrackingPixel'",
              'typeTL?': type({
                'appendQuery?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
                'destinationMode?':
                  "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
                'domainId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'expirationClicks?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
                'firstUrl?': 'string',
                'goDomainId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'hideUrlTitle?': 'string',
                'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'password?': 'string',
                'pauseAfterClicksExpiration?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'pauseAfterDateExpiration?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'randomDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
                ),
                'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
                'referrerClean?': "'None' | 'Clean' | 'Myself'",
                'scripts?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'id?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'name?': 'string',
                    }),
                  ).array(),
                ),
                'sequentialDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
                ),
                'spilloverDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
                ),
                'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
                'url?': 'string',
                'urlAfterClicksExpiration?': 'string',
                'urlAfterDateExpiration?': 'string',
                'urlsByLanguage?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
                ),
                'urlsByNation?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
                ),
                'weightedDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'url?': 'string',
                      'weight?': type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                    }),
                  ).array(),
                ),
              }),
              'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
              'writePermited?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datapoints/batch',
    sValidator('json', ApiCoreRequestsDatapointsBatchSchema),
    sValidator(
      'form',
      type({
        'List?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
              'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'fifthConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'fifthConversionName?': 'string',
              'firstConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'firstConversionName?': 'string',
              'fourthConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'fourthConversionName?': 'string',
              'groupId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'groupName?': 'string',
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'lightTracking?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'name?': 'string',
              'notes?': 'string',
              'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'redirectOnly?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'secondConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'secondConversionName?': 'string',
              'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
              'tags?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'datapoints?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).array(),
                    ),
                    'groups?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).array(),
                    ),
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'name?': 'string',
                  }),
                ).array(),
              ),
              'thirdConversionId?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'thirdConversionName?': 'string',
              'title?': 'string',
              'trackingCode?': 'string',
              'type?': "'TrackingLink' | 'TrackingPixel'",
              'typeTL?': type({
                'appendQuery?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
                'destinationMode?':
                  "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
                'domainId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'expirationClicks?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
                'firstUrl?': 'string',
                'goDomainId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'hideUrlTitle?': 'string',
                'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'password?': 'string',
                'pauseAfterClicksExpiration?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'pauseAfterDateExpiration?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'randomDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
                ),
                'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
                'referrerClean?': "'None' | 'Clean' | 'Myself'",
                'scripts?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'id?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'name?': 'string',
                    }),
                  ).array(),
                ),
                'sequentialDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
                ),
                'spilloverDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
                ),
                'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
                'url?': 'string',
                'urlAfterClicksExpiration?': 'string',
                'urlAfterDateExpiration?': 'string',
                'urlsByLanguage?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
                ),
                'urlsByNation?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
                ),
                'weightedDestinationItems?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'url?': 'string',
                      'weight?': type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                    }),
                  ).array(),
                ),
              }),
              'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
              'writePermited?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datapoints/batch',
    sValidator('json', ApiCoreRequestsDeleteBatchSchema),
    sValidator(
      'form',
      type({
        'Entities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'uri?': 'string',
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/count',
    sValidator(
      'query',
      type({
        'type?': "'tp' | 'tl'",
        'status?': "'deleted' | 'active' | 'paused' | 'spam'",
        'tags?': 'string',
        'textSearch?': 'string',
        'onlyFavorites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/:id',
    sValidator(
      'param',
      type({
        id: type('string')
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
  .post(
    '/datapoints/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ApiCoreDtoDatapointsDatapointSchema),
    sValidator(
      'form',
      type({
        'creationDate?': type('string').describe(' (A date in "YmdHis" format)'),
        'encodeIp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fifthConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fifthConversionName?': 'string',
        'firstConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'firstConversionName?': 'string',
        'fourthConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'fourthConversionName?': 'string',
        'groupId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'groupName?': 'string',
        'id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'isPublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isSecured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lightTracking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': 'string',
        'notes?': 'string',
        'preferred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'redirectOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'secondConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'secondConversionName?': 'string',
        'status?': "'Active' | 'Paused' | 'Abuse' | 'Deleted'",
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'datapoints?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
              'groups?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ).array(),
              ),
              'id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
              'name?': 'string',
            }),
          ).array(),
        ),
        'thirdConversionId?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'thirdConversionName?': 'string',
        'title?': 'string',
        'trackingCode?': 'string',
        'type?': "'TrackingLink' | 'TrackingPixel'",
        'typeTL?': type({
          'appendQuery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'browserDestinationItem?': ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
          'destinationMode?':
            "'Simple' | 'RandomDestination' | 'DestinationByLanguage' | 'SpilloverDestination' | 'DynamicUrl' | 'BrowserDestination' | 'DestinationByNation' | 'UniqueDestination' | 'SequentialDestination' | 'WeightedDestination'",
          'domainId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'encodeUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'expirationClicks?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'expirationDate?': type('string').describe(' (A date in "YmdHis" format)'),
          'firstUrl?': 'string',
          'goDomainId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'hideUrl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'hideUrlTitle?': 'string',
          'isABTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'password?': 'string',
          'pauseAfterClicksExpiration?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'pauseAfterDateExpiration?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'randomDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
          ),
          'redirectType?': "'PermanentRedirect' | 'TemporaryRedirect'",
          'referrerClean?': "'None' | 'Clean' | 'Myself'",
          'scripts?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'id?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'name?': 'string',
              }),
            ).array(),
          ),
          'sequentialDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
          ),
          'spilloverDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsMultipleDestinationItemSchema).array(),
          ),
          'uniqueDestinationItem?': ApiCoreDtoDatapointsUniqueDestinationItemSchema,
          'url?': 'string',
          'urlAfterClicksExpiration?': 'string',
          'urlAfterDateExpiration?': 'string',
          'urlsByLanguage?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsUrlByLanguageItemSchema).array(),
          ),
          'urlsByNation?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ApiCoreDtoDatapointsUrlByNationItemSchema).array(),
          ),
          'weightedDestinationItems?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'url?': 'string',
                'weight?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
        }),
        'typeTP?': ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
        'writePermited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datapoints/:id',
    sValidator(
      'param',
      type({
        id: type('string')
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
    '/datapoints/:id/aggregated',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'hourly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datapoints/:id/aggregated/list',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        timeFrame:
          "'today' | 'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'last12months' | 'lastyear' | 'currentyear' | 'beginning' | 'custom'",
        'fromDay?': 'string',
        'toDay?': 'string',
        'groupBy?': "'week' | 'month'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datapoints/:id/favourite',
    sValidator(
      'param',
      type({
        id: type('string')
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
    '/datapoints/:id/hits',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        timeframe:
          "'yesterday' | 'last7' | 'last30' | 'lastmonth' | 'currentmonth' | 'previousmonth' | 'last90' | 'last120' | 'last180' | 'custom'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'offset?': 'string',
        'fromDay?': 'string',
        'toDay?': 'string',
        'filter?': "'spiders' | 'uniques' | 'nonuniques' | 'conversions'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/datapoints/:id/notes',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ApiCoreRequestsGenericTextPatchSchema),
    sValidator('form', ApiCoreRequestsGenericTextPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
