import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UUIDv4Schema, ShortUUIDSchema } from '../components'

export const downloadHandler = new Hono().get(
  '/download/videos/generate/:videoIdOrUUID',
  sValidator(
    'param',
    z.object({
      videoIdOrUUID: z.union([
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .meta({ examples: [42] }),
        UUIDv4Schema,
        ShortUUIDSchema,
      ]),
    }),
  ),
  sValidator(
    'query',
    z.object({
      videoFileIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      ),
      videoFileToken: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
