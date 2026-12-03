import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ term: 'string' })),
    validator(
      'query',
      type({
        'fq?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'category?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'prefix?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_eqs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'boost_fx?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'boost_q?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'taxon?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': 'string',
        'highlight_class?': 'string',
        'min_match?': 'string',
        'exclude_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'minimal_tokenizer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ term: 'string' })),
    validator(
      'query',
      type({
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': 'string',
        'phenotype_group?': 'string',
        'phenotype_group_label?': 'string',
        'anatomical_system?': 'string',
        'anatomical_system_label?': 'string',
        'highlight_class?': 'string',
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
    validator('param', type({ term: 'string' })),
    validator(
      'query',
      type({
        'fq?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'category?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'prefix?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_eqs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'boost_fx?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'boost_q?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'taxon?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': 'string',
        'highlight_class?': 'string',
        'min_match?': 'string',
        'exclude_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'minimal_tokenizer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
