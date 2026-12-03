import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its DEP131 / CSV representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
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
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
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
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/html/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its HTML representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', z.object({ belegUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'A particular `Beleg` in its PDF representation.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', z.object({ belegUuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/export/qr/belege/:belegUuid',
    describeRoute({
      responses: { '200': { description: 'The RKSV QR-Code as PNG file.' } },
      security: [],
      tags: ['export'],
    }),
    validator('param', z.object({ belegUuid: z.string() })),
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
    validator('param', z.object({ belegUuid: z.string() })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          description:
            'The exported data of a particular `Registrierkasse` in its Microsoft Excel representation.',
        },
      },
      tags: ['export'],
    }),
    validator('param', z.object({ registrierkasseUuid: z.string() })),
    validator(
      'query',
      z.object({ before: z.string().exactOptional(), after: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
