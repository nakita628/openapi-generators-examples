import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const exportHandler = new Hono()
  .get(
    '/export/csv/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its CSV representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', type({ registrierkasseUuid: 'string' })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its DEP131 / CSV representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', type({ registrierkasseUuid: 'string' })),
    validator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/dep7/registrierkassen/:registrierkasseUuid/belege',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its DEP7 representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', type({ registrierkasseUuid: 'string' })),
    validator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/gobd/registrierkassen/:registrierkasseUuid',
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its GoBD representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', type({ registrierkasseUuid: 'string' })),
    validator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its HTML representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', type({ belegUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its PDF representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', type({ belegUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'The RKSV QR-Code as PNG file.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', type({ belegUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/thermal-print/belege/:belegUuid',
    describeRoute({
      responses: {
        '200': { description: 'A particular `Beleg` in its ESC/POS or STAR representation.' },
      },
      security: [],
      tags: ['export'],
    }),
    validator('param', type({ belegUuid: 'string' })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its Microsoft Excel representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', type({ registrierkasseUuid: 'string' })),
    validator('query', type({ 'before?': 'string', 'after?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
