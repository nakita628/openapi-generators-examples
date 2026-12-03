import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const servicesHandler = new Hono().get(
  '/services',
  sValidator(
    'query',
    z.object({
      end_from: z.iso.datetime({ offset: true }).exactOptional(),
      end_to: z.iso.datetime({ offset: true }).exactOptional(),
      mid: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(10)
        .exactOptional(),
      partner_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      partner_pid: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8)
              .default('s0000001'),
          ),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      service_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'Interactive',
              'Local Radio',
              'Master Brand Only',
              'National Radio',
              'On Demand',
              'Regional Radio',
              'Simulcast',
              'TV',
              'Web Only',
              'Webcast',
            ]),
          ),
        )
        .exactOptional(),
      sid: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      start_from: z.iso.datetime({ offset: true }).exactOptional(),
      start_to: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
