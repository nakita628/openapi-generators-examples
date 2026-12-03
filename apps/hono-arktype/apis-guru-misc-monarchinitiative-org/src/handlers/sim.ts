import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CompareInputSchema, SufficiencyPostInputSchema } from '../components'

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    sValidator(
      'query',
      type({
        'is_feature_set?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metric?': "'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'",
        'ref_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'query_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/compare', sValidator('json', CompareInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/score',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'absent_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/score', sValidator('json', SufficiencyPostInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/search',
    sValidator(
      'query',
      type({
        'is_feature_set?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metric?': "'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'",
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'taxon?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
