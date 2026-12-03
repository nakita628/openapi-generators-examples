import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const exportHandler = new Hono()
  .get(
    '/export/csv/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          before: v.string(),
          after: v.string(),
          posten: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep131/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep7/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/gobd/registrierkassen/:registrierkasseUuid',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    sValidator('param', v.object({ belegUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    sValidator('param', v.object({ belegUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    sValidator('param', v.object({ belegUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/thermal-print/belege/:belegUuid',
    sValidator('param', v.object({ belegUuid: v.string() })),
    sValidator(
      'query',
      v.object({
        qr: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        width: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '42',
          ),
          v.metadata({ default: 42 }),
        ),
        dialect: v.optional(v.picklist(['escpos', 'escposlite', 'star', 'text']), 'escpos'),
        encoding: v.optional(v.picklist(['raw', 'base64']), 'raw'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/xls/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', v.object({ registrierkasseUuid: v.string() })),
    sValidator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
