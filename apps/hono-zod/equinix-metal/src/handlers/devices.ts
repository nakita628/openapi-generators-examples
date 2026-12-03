import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BGPSessionInputSchema,
  DeviceUpdateInputSchema,
  IPAssignmentInputSchema,
  DeviceActionInputSchema,
  FindTrafficDirectionParameterSchema,
  FindTrafficIntervalParameterSchema,
  FindTrafficBucketParameterSchema,
  FindTrafficTimeframeParameterSchema,
} from '../components'

export const devicesHandler = new Hono()
  .get(
    '/devices/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', DeviceUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ force_delete: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:id/actions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', DeviceActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/bandwidth',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ from: z.string(), until: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/bgp/neighbors',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/bgp/sessions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:id/bgp/sessions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', BGPSessionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:id/customdata', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:id/diagnostics/screenshot',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/diagnostics/health/rollup',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/events',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:id/firmware-sets', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:id/ips',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:id/ips',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', IPAssignmentInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:id/metadata', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:id/ssh-keys',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        'Search string': z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/traffic',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        direction: FindTrafficDirectionParameterSchema,
        interval: FindTrafficIntervalParameterSchema.exactOptional(),
        bucket: FindTrafficBucketParameterSchema.exactOptional(),
        timeframe: FindTrafficTimeframeParameterSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/usages',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        'created[after]': z.string().exactOptional(),
        'created[before]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/devices/:id/userdata', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/devices/:instance_id/ips/:id/customdata',
    sValidator('param', z.object({ instance_id: z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
