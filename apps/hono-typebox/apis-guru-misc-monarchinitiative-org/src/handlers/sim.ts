import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CompareInputSchema, SufficiencyPostInputSchema } from '../components'

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    tbValidator(
      'query',
      Type.Object({
        is_feature_set: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        metric: Type.Optional(
          Type.Union(
            [
              Type.Literal('phenodigm'),
              Type.Literal('jaccard'),
              Type.Literal('simGIC'),
              Type.Literal('resnik'),
              Type.Literal('symmetric_resnik'),
            ],
            { default: 'phenodigm' },
          ),
        ),
        ref_id: Type.Optional(Type.Array(Type.String(), { default: [] })),
        query_id: Type.Optional(Type.Array(Type.String(), { default: [] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/compare', tbValidator('json', CompareInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/score',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.Array(Type.String())),
        absent_id: Type.Optional(Type.Array(Type.String(), { default: [] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim/score', tbValidator('json', SufficiencyPostInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim/search',
    tbValidator(
      'query',
      Type.Object({
        is_feature_set: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        metric: Type.Optional(
          Type.Union(
            [
              Type.Literal('phenodigm'),
              Type.Literal('jaccard'),
              Type.Literal('simGIC'),
              Type.Literal('resnik'),
              Type.Literal('symmetric_resnik'),
            ],
            { default: 'phenodigm' },
          ),
        ),
        id: Type.Optional(Type.Array(Type.String(), { default: [] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        taxon: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
