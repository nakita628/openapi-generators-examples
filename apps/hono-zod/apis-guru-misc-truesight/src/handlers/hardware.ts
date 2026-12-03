import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GroupConfigurationSchema, ReinitializeActionConfigurationSchema } from '../components'

export const hardwareHandler = new Hono()
  .post(
    '/hardware/actions/:deviceId/collect-now',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ monitorClass: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/rediscover',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reinitialize',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ monitorClass: z.string(), monitorSid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hardware/actions/:deviceId/reset-error-count',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ monitorClass: z.string(), monitorSid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications',
    sValidator(
      'query',
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/applications/:applicationId',
    sValidator('param', z.object({ applicationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/device-monitors/:deviceId',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices',
    sValidator(
      'query',
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/hardware/devices-summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/hardware/devices/:deviceId',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/agent-devices',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/devices/:deviceId/parameter-history',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        parameterName: z.string(),
        monitorType: z.string(),
        from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        monitorSid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/energy-usage/:deviceId',
    sValidator(
      'param',
      z.object({
        deviceId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        rollPeriod: z
          .enum(['ONE_DAY', 'ONE_WEEK', 'ONE_MONTH', 'SIX_MONTHS', 'ONE_YEAR'])
          .default('ONE_DAY')
          .exactOptional(),
        basis: z.enum(['MONTHLY', 'DAILY', 'HOURLY']).default('HOURLY').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/groups',
    sValidator(
      'query',
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/groups/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hardware/groups/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator('json', GroupConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/heating-margin-devices',
    sValidator(
      'query',
      z.object({
        covered: z.stringbool().default(true).exactOptional(),
        page: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/history',
    sValidator(
      'query',
      z.object({
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/search-devices',
    sValidator(
      'query',
      z.object({
        searchTerms: z.string(),
        groupId: z.string().exactOptional(),
        applicationId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
        page: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services',
    sValidator(
      'query',
      z.object({
        page: z.string().default('0').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        direction: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        sort: z.string().default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/services/:serviceId',
    sValidator('param', z.object({ serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
