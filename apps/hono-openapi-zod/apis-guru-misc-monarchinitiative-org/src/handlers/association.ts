import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

export const associationHandler = new Hono()
  .get(
    '/association/between/:subject/:object',
    describeRoute({
      description:
        'Given two entities (e.g. a particular gene and a particular disease), if these two entities\nare connected (directly or indirectly), then return the association objects describing\nthe connection.',
      operationId: 'get_associations_between',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns associations connecting two entities',
      tags: ['association'],
    }),
    validator('param', z.object({ object: z.string(), subject: z.string() })),
    validator(
      'query',
      z.object({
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
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/find/:subject_category',
    describeRoute({
      operationId: 'get_association_by_subject_category_search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations for a given subject category',
      tags: ['association'],
    }),
    validator('param', z.object({ subject_category: z.string() })),
    validator(
      'query',
      z.object({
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
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/find/:subject_category/:object_category',
    describeRoute({
      operationId: 'get_association_by_subject_and_object_category_search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations between a given subject and object category',
      tags: ['association'],
    }),
    validator('param', z.object({ object_category: z.string(), subject_category: z.string() })),
    validator(
      'query',
      z.object({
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
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
        subject_taxon: z.string().exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/from/:subject',
    describeRoute({
      operationId: 'get_associations_from',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations starting from a given subject (source)',
      tags: ['association'],
    }),
    validator('param', z.object({ subject: z.string() })),
    validator(
      'query',
      z.object({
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
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        object_taxon: z.string().exactOptional(),
        relation: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/to/:object',
    describeRoute({
      operationId: 'get_associations_to',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations pointing to a given object (target)',
      tags: ['association'],
    }),
    validator('param', z.object({ object: z.string() })),
    validator(
      'query',
      z.object({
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
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/type/:association_type',
    describeRoute({
      operationId: 'get_association_by_subject_and_assoc_type',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns list of matching associations of a given type',
      tags: ['association'],
    }),
    validator('param', z.object({ association_type: z.string() })),
    validator(
      'query',
      z.object({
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
        evidence: z.string().exactOptional(),
        unselect_evidence: z.stringbool().default(false).exactOptional(),
        exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
        use_compact_associations: z.stringbool().default(false).exactOptional(),
        subject: z.string().exactOptional(),
        object: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/association/:id',
    describeRoute({
      description:
        'An association connects, at a minimum, two things, designated subject and object,\nvia some relationship. Associations also include evidence, provenance etc.',
      operationId: 'get_association_object',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Returns the association with a given identifier',
      tags: ['association'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
