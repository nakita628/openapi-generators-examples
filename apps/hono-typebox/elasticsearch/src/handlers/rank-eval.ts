import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesExpandWildcardsSchema,
  TypesSearchTypeSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalTemplateSchema,
} from '../components'

export const rankEvalHandler = new Hono()
  .get(
    '/_rank_eval',
    tbValidator(
      'query',
      Type.Object({
        allow_no_indices: Type.Optional(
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
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        ignore_unavailable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_type: Type.Optional(TypesSearchTypeSchema),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        requests: Type.Array(GlobalRankEvalRankEvalRequestItemSchema, {
          description: 'A set of typical search requests, together with their provided ratings.',
        }),
        metric: Type.Optional(GlobalRankEvalRankEvalMetricSchema),
        templates: Type.Optional(
          Type.Array(GlobalRankEvalRankEvalTemplateSchema, {
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_rank_eval',
    tbValidator(
      'query',
      Type.Object({
        allow_no_indices: Type.Optional(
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
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        ignore_unavailable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search_type: Type.Optional(TypesSearchTypeSchema),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        requests: Type.Array(GlobalRankEvalRankEvalRequestItemSchema, {
          description: 'A set of typical search requests, together with their provided ratings.',
        }),
        metric: Type.Optional(GlobalRankEvalRankEvalMetricSchema),
        templates: Type.Optional(
          Type.Array(GlobalRankEvalRankEvalTemplateSchema, {
            description:
              "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
