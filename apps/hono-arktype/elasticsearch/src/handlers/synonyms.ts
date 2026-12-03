import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsTypesSynonymRuleSchema,
} from '../components'

export const synonymsHandler = new Hono()
  .get(
    '/_synonyms/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'search_after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_synonyms/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'append?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        synonyms_set: type(SynonymsTypesSynonymRuleSchema)
          .or(type(SynonymsTypesSynonymRuleSchema).array())
          .describe('The synonym rules definitions for the synonyms set.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/_synonyms/:id', sValidator('param', type({ id: TypesIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/_synonyms/:set_id/:rule_id',
    sValidator('param', type({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_synonyms/:set_id/:rule_id',
    sValidator('param', type({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        synonyms: SynonymsTypesSynonymStringSchema.describe(
          'The synonym rule information definition, which must be in Solr format.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_synonyms/:set_id/:rule_id',
    sValidator('param', type({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_synonyms',
    sValidator(
      'query',
      type({
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
