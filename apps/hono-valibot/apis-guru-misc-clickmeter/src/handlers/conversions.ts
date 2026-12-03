import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ApiCoreDtoConversionsConversionSchema,
  ApiCoreRequestsConversionPatchBodySchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreRequestsPatchBodyBatchSchema,
} from '../components'

export const conversionsHandler = new Hono()
  .get(
    '/conversions',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          status: v.picklist(['deleted', 'active']),
          textSearch: v.string(),
          createdAfter: v.string(),
          createdBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversions',
    sValidator('json', ApiCoreDtoConversionsConversionSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          code: v.string(),
          creationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          description: v.string(),
          id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          name: v.string(),
          protocol: v.picklist(['Http', 'Https']),
          value: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/aggregated/list',
    sValidator(
      'query',
      v.object({
        timeFrame: v.picklist([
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
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        status: v.optional(v.picklist(['deleted', 'active'])),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/count',
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.picklist(['deleted', 'active']),
          textSearch: v.string(),
          createdAfter: v.string(),
          createdBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversions/:conversionId',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ApiCoreDtoConversionsConversionSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          code: v.string(),
          creationDate: v.pipe(
            v.string(),
            v.description(' (A date in "YmdHis" format)'),
            v.metadata({ examples: ['20120203120530'] }),
          ),
          deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          description: v.string(),
          id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          name: v.string(),
          protocol: v.picklist(['Http', 'Https']),
          value: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversions/:conversionId',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/aggregated',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        timeFrame: v.picklist([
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
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        tag: v.optional(v.string()),
        favourite: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        hourly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/aggregated/list',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        timeFrame: v.picklist([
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
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        groupBy: v.optional(v.picklist(['week', 'month'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/datapoints',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          type: v.picklist(['tp', 'tl']),
          status: v.picklist(['deleted', 'active', 'paused', 'spam']),
          tags: v.string(),
          textSearch: v.string(),
          createdAfter: v.string(),
          createdBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/datapoints/batch/patch',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ApiCoreRequestsPatchBodyBatchSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          PatchRequests: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Action: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/datapoints/count',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          type: v.string(),
          status: v.string(),
          tags: v.string(),
          textSearch: v.string(),
          createdAfter: v.string(),
          createdBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/datapoints/patch',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ApiCoreRequestsConversionPatchBodySchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          Action: v.string(),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          ReplaceId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversions/:conversionId/hits',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        timeframe: v.picklist([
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
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        offset: v.optional(v.string()),
        fromDay: v.optional(v.string()),
        toDay: v.optional(v.string()),
        filter: v.optional(v.picklist(['spiders', 'uniques', 'nonuniques', 'conversions'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversions/:conversionId/notes',
    sValidator(
      'param',
      v.object({
        conversionId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ApiCoreRequestsGenericTextPatchSchema),
    sValidator('form', ApiCoreRequestsGenericTextPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
