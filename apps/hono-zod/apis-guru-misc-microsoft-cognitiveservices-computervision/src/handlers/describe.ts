import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const describeHandler = new Hono().post(
  '/describe',
  sValidator(
    'query',
    z.object({
      maxCandidates: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .exactOptional(),
      language: z.enum(['en', 'es', 'ja', 'pt', 'zh']).default('en').exactOptional(),
      descriptionExclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['Celebrities', 'Landmarks'])),
        )
        .exactOptional(),
    }),
  ),
  sValidator('json', ImageUrlSchema),
  (c) => { throw new Error('Not implemented') },
)
