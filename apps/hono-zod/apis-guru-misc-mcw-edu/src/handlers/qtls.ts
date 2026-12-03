import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const qtlsHandler = new Hono()
  .get(
    '/qtls/mapped/:chr/:start/:stop/:mapKey',
    sValidator(
      'param',
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qtls/:chr/:start/:stop/:mapKey',
    sValidator(
      'param',
      z.object({
        chr: z.string(),
        start: z.coerce.bigint().pipe(z.int64()),
        stop: z.coerce.bigint().pipe(z.int64()),
        mapKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qtls/:rgdId',
    sValidator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
