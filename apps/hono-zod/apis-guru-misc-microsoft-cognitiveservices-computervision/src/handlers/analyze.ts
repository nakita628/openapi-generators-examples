import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const analyzeHandler = new Hono().post(
  '/analyze',
  sValidator(
    'query',
    z.object({
      visualFeatures: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'ImageType',
              'Faces',
              'Adult',
              'Categories',
              'Color',
              'Tags',
              'Description',
              'Objects',
              'Brands',
            ]),
          ),
        )
        .exactOptional(),
      details: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['Celebrities', 'Landmarks'])),
        )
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
