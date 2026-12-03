import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationResultsSchema } from '../components'

export const bioentitysetHandler = new Hono()
  .get(
    '/bioentityset/associations',
    describeRoute({
      operationId: 'get_entity_set_associations',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns compact associations for a given input set',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      type({
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'background?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object_category?': 'string',
        'object_slim?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/descriptor/counts',
    describeRoute({
      operationId: 'get_entity_set_summary',
      responses: { '200': { description: 'Success' } },
      summary: 'Summary statistics for objects associated',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      type({
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'background?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object_category?': 'string',
        'object_slim?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/graph',
    describeRoute({
      operationId: 'get_entity_set_graph_resource',
      responses: { '200': { description: 'Success' } },
      summary: 'TODO Graph object spanning all entities',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      type({
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'background?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'object_category?': 'string',
        'object_slim?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/homologs/',
    describeRoute({
      operationId: 'get_entity_set_homologs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns homology associations for a given input set of genes',
      tags: ['bioentityset/homologs'],
    }),
    validator(
      'query',
      type({
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/overrepresentation',
    describeRoute({
      operationId: 'get_over_representation',
      responses: { '200': { description: 'Success' } },
      summary: 'Summary statistics for objects associated',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      type({
        'object_category?': 'string',
        'subject?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'background?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subject_category?': 'string',
        'max_p_value?': 'string',
        'ontology?': 'string',
        'taxon?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/slimmer/anatomy',
    describeRoute({
      operationId: 'get_entity_set_anatomy_slimmer',
      responses: { '200': { description: 'Success' } },
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      tags: ['bioentityset/slimmer'],
    }),
    validator(
      'query',
      type({
        subject: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        slim: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/slimmer/function',
    describeRoute({
      operationId: 'get_entity_set_function_slimmer',
      responses: { '200': { description: 'Success' } },
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      tags: ['bioentityset/slimmer'],
    }),
    validator(
      'query',
      type({
        'relationship_type?': "'involved_in' | 'acts_upstream_of_or_within'",
        subject: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        slim: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/slimmer/phenotype',
    describeRoute({
      operationId: 'get_entity_set_phenotype_slimmer',
      responses: { '200': { description: 'Success' } },
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      tags: ['bioentityset/slimmer'],
    }),
    validator(
      'query',
      type({
        subject: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        slim: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'exclude_automatic_assertions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'rows?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
