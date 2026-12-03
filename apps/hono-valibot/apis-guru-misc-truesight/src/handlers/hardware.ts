import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GroupConfigurationSchema, ReinitializeActionConfigurationSchema } from '../components'

export const hardwareHandler = new Hono()
  .post(
    '/hardware/actions/:deviceId/collect-now',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('query', v.object({ monitorClass: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/rediscover',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reinitialize',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('json', ReinitializeActionConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/remove',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('query', v.object({ monitorClass: v.string(), monitorSid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reset-error-count',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator('query', v.object({ monitorClass: v.string(), monitorSid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications',
    sValidator(
      'query',
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.pipe(
          v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications/:applicationId',
    sValidator('param', v.object({ applicationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/device-monitors/:deviceId',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices',
    sValidator(
      'query',
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.pipe(
          v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
        groupId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hardware/devices-summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/hardware/devices/:deviceId',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent-devices',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/parameter-history',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        parameterName: v.string(),
        monitorType: v.string(),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        monitorSid: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/energy-usage/:deviceId',
    sValidator(
      'param',
      v.object({
        deviceId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        rollPeriod: v.optional(
          v.picklist(['ONE_DAY', 'ONE_WEEK', 'ONE_MONTH', 'SIX_MONTHS', 'ONE_YEAR']),
          'ONE_DAY',
        ),
        basis: v.optional(v.picklist(['MONTHLY', 'DAILY', 'HOURLY']), 'HOURLY'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/groups',
    sValidator(
      'query',
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.pipe(
          v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/groups/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hardware/groups/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator('json', GroupConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/heating-margin-devices',
    sValidator(
      'query',
      v.object({
        covered: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        page: v.optional(v.string(), '0'),
        limit: v.pipe(
          v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
        groupId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/history',
    sValidator(
      'query',
      v.partial(
        v.object({
          groupId: v.string(),
          applicationId: v.string(),
          serviceId: v.string(),
          from: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          to: v.pipe(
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
    '/hardware/search-devices',
    sValidator(
      'query',
      v.object({
        searchTerms: v.string(),
        groupId: v.optional(v.string()),
        applicationId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        limit: v.pipe(
          v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services',
    sValidator(
      'query',
      v.object({
        page: v.optional(v.string(), '0'),
        limit: v.pipe(
          v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        direction: v.optional(v.picklist(['asc', 'desc']), 'asc'),
        sort: v.optional(v.string(), 'name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services/:serviceId',
    sValidator('param', v.object({ serviceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
