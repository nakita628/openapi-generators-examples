import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CompareInputSchema, SufficiencyPostInputSchema } from '../components'

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    sValidator(
      'query',
      z.object({
        is_feature_set: z.stringbool().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        ref_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        query_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/compare', sValidator('json', CompareInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/score',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        absent_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/score', sValidator('json', SufficiencyPostInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/search',
    sValidator(
      'query',
      z.object({
        is_feature_set: z.stringbool().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        taxon: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
