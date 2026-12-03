import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const exportHandler = new Hono()
  .get(
    '/export/csv/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', z.object({ registrierkasseUuid: z.string() })),
    sValidator(
      'query',
      z.object({
        before: z.string().exactOptional(),
        after: z.string().exactOptional(),
        posten: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep131/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', z.object({ registrierkasseUuid: z.string() })),
    sValidator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep7/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', z.object({ registrierkasseUuid: z.string() })),
    sValidator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/gobd/registrierkassen/:registrierkasseUuid',
    sValidator('param', z.object({ registrierkasseUuid: z.string() })),
    sValidator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    sValidator('param', z.object({ belegUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    sValidator('param', z.object({ belegUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    sValidator('param', z.object({ belegUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/thermal-print/belege/:belegUuid',
    sValidator('param', z.object({ belegUuid: z.string() })),
    sValidator(
      'query',
      z.object({
        qr: z.stringbool().default(true).exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(42)
          .exactOptional(),
        dialect: z.enum(['escpos', 'escposlite', 'star', 'text']).default('escpos').exactOptional(),
        encoding: z.enum(['raw', 'base64']).default('raw').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/xls/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', z.object({ registrierkasseUuid: z.string() })),
    sValidator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
