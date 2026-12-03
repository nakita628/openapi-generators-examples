import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const exportHandler = new Hono()
  .get(
    '/export/csv/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator(
      'query',
      type({
        'before?': 'string',
        'after?': 'string',
        'posten?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep131/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep7/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/gobd/registrierkassen/:registrierkasseUuid',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    sValidator('param', type({ belegUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    sValidator('param', type({ belegUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    sValidator('param', type({ belegUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/thermal-print/belege/:belegUuid',
    sValidator('param', type({ belegUuid: 'string' })),
    sValidator(
      'query',
      type({
        'qr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dialect?': "'escpos' | 'escposlite' | 'star' | 'text'",
        'encoding?': "'raw' | 'base64'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/xls/registrierkassen/:registrierkasseUuid/belege',
    sValidator('param', type({ registrierkasseUuid: 'string' })),
    sValidator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
