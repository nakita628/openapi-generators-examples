import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { DateFilterSchema } from '../components'

export const qrCodeAnalyticsHandler = new Hono().get(
  '/qr_code_analytics',
  describeRoute({
    operationId: 'qr_codes_list',
    summary: 'List',
    description:
      'Returns a list of your QR codes. The QR codes are returned sorted by scan date, with the most recently scanned QR codes appearing first.',
    tags: ['QR Codes'],
    responses: {
      '200': {
        description: 'Returns a list of QR Codes and their analytics.',
        content: { $ref: '#/components/mediaTypes/all_qr_codes' },
      },
    },
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      date_created: DateFilterSchema.exactOptional(),
      scanned: z.stringbool().exactOptional(),
      resource_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()).max(100),
        )
        .default([])
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
