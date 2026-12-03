import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIdSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsTypesSynonymRuleSchema,
} from '../components'

export const synonymsHandler = new Hono()
  .get(
    '/_synonyms/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
        search_after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_synonyms/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        refresh: z.stringbool().default(true).exactOptional(),
        append: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        synonyms_set: z
          .xor([SynonymsTypesSynonymRuleSchema, z.array(SynonymsTypesSynonymRuleSchema)])
          .meta({ description: 'The synonym rules definitions for the synonyms set.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_synonyms/:id', sValidator('param', z.object({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_synonyms/:set_id/:rule_id',
    sValidator('param', z.object({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_synonyms/:set_id/:rule_id',
    sValidator('param', z.object({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    sValidator('query', z.object({ refresh: z.stringbool().default(true).exactOptional() })),
    sValidator(
      'json',
      z.object({
        synonyms: SynonymsTypesSynonymStringSchema.meta({
          description: 'The synonym rule information definition, which must be in Solr format.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/text-analysis/analysis-synonym-graph-tokenfilter#analysis-synonym-graph-define-synonyms',
          },
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_synonyms/:set_id/:rule_id',
    sValidator('param', z.object({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    sValidator('query', z.object({ refresh: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_synonyms',
    sValidator(
      'query',
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
