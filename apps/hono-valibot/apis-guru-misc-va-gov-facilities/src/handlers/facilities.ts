import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const facilitiesHandler = new Hono()
  .get(
    '/facilities',
    sValidator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        zip: v.optional(v.string()),
        state: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        long: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        'bbox[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.length(4),
          ),
        ),
        visn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        type: v.optional(v.picklist(['health', 'cemetery', 'benefits', 'vet_center'])),
        'services[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        mobile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/all',
    sValidator(
      'header',
      v.object({
        accept: v.picklist(['application/geo+json', 'application/vnd.geo+json', 'text/csv']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/facilities/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
