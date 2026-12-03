import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    validator('param', v.object({ registrierkasseUuid: v.string() })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its DEP131 / CSV representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', v.object({ registrierkasseUuid: v.string() })),
    validator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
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
    validator('param', v.object({ registrierkasseUuid: v.string() })),
    validator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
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
    validator('param', v.object({ registrierkasseUuid: v.string() })),
    validator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its HTML representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', v.object({ belegUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its PDF representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', v.object({ belegUuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'The RKSV QR-Code as PNG file.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', v.object({ belegUuid: v.string() })),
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
    validator('param', v.object({ belegUuid: v.string() })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its Microsoft Excel representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', v.object({ registrierkasseUuid: v.string() })),
    validator('query', v.partial(v.object({ before: v.string(), after: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
