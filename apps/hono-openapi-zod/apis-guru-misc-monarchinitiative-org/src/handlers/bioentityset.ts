import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

export const bioentitysetHandler = new Hono()
  .get(
    '/bioentityset/associations',
    describeRoute({
      operationId: 'get_entity_set_associations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns compact associations for a given input set',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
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
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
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
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_category: z.string().exactOptional(),
        object_slim: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns homology associations for a given input set of genes',
      tags: ['bioentityset/homologs'],
    }),
    validator(
      'query',
      z.object({
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        object_category: z.string().exactOptional(),
        subject: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        background: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subject_category: z.string().default('gene').exactOptional(),
        max_p_value: z.string().default('0.05').exactOptional(),
        ontology: z.string().exactOptional(),
        taxon: z.string().exactOptional(),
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
      z.object({
        subject: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        slim: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        relationship_type: z
          .enum(['involved_in', 'acts_upstream_of_or_within'])
          .default('acts_upstream_of_or_within')
          .exactOptional(),
        subject: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        slim: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        subject: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        slim: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        rows: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
