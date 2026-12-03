import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AssociationResultsSchema } from '../components'

export const bioentitysetHandler = new Hono()
  .get(
    '/bioentityset/associations',
    describeRoute({
      operationId: 'get_entity_set_associations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns compact associations for a given input set',
      tags: ['bioentityset'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          subject: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          background: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          object_category: v.string(),
          object_slim: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          subject: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          background: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          object_category: v.string(),
          object_slim: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          subject: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          background: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          object_category: v.string(),
          object_slim: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bioentityset/homologs/',
    describeRoute({
      operationId: 'get_entity_set_homologs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns homology associations for a given input set of genes',
      tags: ['bioentityset/homologs'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          subject: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
      v.object({
        object_category: v.optional(v.string()),
        subject: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        background: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        subject_category: v.optional(v.string(), 'gene'),
        max_p_value: v.optional(v.string(), '0.05'),
        ontology: v.optional(v.string()),
        taxon: v.optional(v.string()),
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
      v.object({
        subject: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        slim: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        exclude_automatic_assertions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        relationship_type: v.optional(
          v.picklist(['involved_in', 'acts_upstream_of_or_within']),
          'acts_upstream_of_or_within',
        ),
        subject: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        slim: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        exclude_automatic_assertions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        subject: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        slim: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        exclude_automatic_assertions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        rows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
