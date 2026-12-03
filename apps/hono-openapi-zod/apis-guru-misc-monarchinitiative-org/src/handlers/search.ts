import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AutocompleteResultsSchema, LayResultsSchema, SearchResultSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/entity/autocomplete/:term',
    describeRoute({
      operationId: 'get_autocomplete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AutocompleteResultsSchema) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching concepts or entities using lexical search',
      tags: ['search'],
    }),
    validator('param', z.object({ term: z.string() })),
    validator(
      'query',
      z.object({
        fq: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_eqs: z.stringbool().default(false).exactOptional(),
        boost_fx: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        boost_q: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        start: z.string().default('0').exactOptional(),
        highlight_class: z.string().exactOptional(),
        min_match: z.string().exactOptional(),
        exclude_groups: z.stringbool().default(false).exactOptional(),
        minimal_tokenizer: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/entity/hpo-pl/:term',
    describeRoute({
      operationId: 'get_search_hpo_entities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LayResultsSchema) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching concepts or entities using lexical search',
      tags: ['search'],
    }),
    validator('param', z.object({ term: z.string() })),
    validator(
      'query',
      z.object({
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        start: z.string().default('0').exactOptional(),
        phenotype_group: z.string().exactOptional(),
        phenotype_group_label: z.string().exactOptional(),
        anatomical_system: z.string().exactOptional(),
        anatomical_system_label: z.string().exactOptional(),
        highlight_class: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/entity/:term',
    describeRoute({
      operationId: 'get_search_entities',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResultSchema) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching concepts or entities using lexical search',
      tags: ['search'],
    }),
    validator('param', z.object({ term: z.string() })),
    validator(
      'query',
      z.object({
        fq: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        category: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        prefix: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_eqs: z.stringbool().default(false).exactOptional(),
        boost_fx: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        boost_q: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taxon: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        start: z.string().default('0').exactOptional(),
        highlight_class: z.string().exactOptional(),
        min_match: z.string().exactOptional(),
        exclude_groups: z.stringbool().default(false).exactOptional(),
        minimal_tokenizer: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
