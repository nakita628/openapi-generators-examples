import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CompareInputSchema, SufficiencyPostInputSchema } from '../components'

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    sValidator(
      'query',
      v.object({
        is_feature_set: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        metric: v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
        ref_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        query_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/compare', sValidator('json', CompareInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/score',
    sValidator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        absent_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/score', sValidator('json', SufficiencyPostInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/search',
    sValidator(
      'query',
      v.object({
        is_feature_set: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        metric: v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        taxon: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
