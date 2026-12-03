import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BatchInputPublicStatusRequestSchema,
  BatchInputStringSchema,
  PartialPublicStatusRequestSchema,
} from '../components'

export const communicationPreferencesHandler = new Hono()
  .get(
    '/communication-preferences/2026-09/definitions',
    sValidator(
      'query',
      z.object({
        businessUnitId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        includeTranslations: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/read',
    sValidator(
      'query',
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    sValidator(
      'query',
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        verbose: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    sValidator(
      'query',
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BatchInputStringSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/write',
    sValidator('json', BatchInputPublicStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    sValidator('param', z.object({ subscriberIdString: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    sValidator('param', z.object({ subscriberIdString: z.string().meta({ examples: [null] }) })),
    sValidator('json', PartialPublicStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    sValidator('param', z.object({ subscriberIdString: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        verbose: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    sValidator('param', z.object({ subscriberIdString: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        channel: z.literal('EMAIL').meta({ examples: [null] }),
        businessUnitId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        verbose: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
