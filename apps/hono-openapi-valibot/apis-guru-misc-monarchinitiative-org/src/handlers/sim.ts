import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CompareInputSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
} from '../components'

export const simHandler = new Hono()
  .get(
    '/sim/compare',
    describeRoute({
      operationId: 'get_sim_compare',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SimResultSchema) } },
          description: 'Success',
        },
      },
      summary: 'Compare a reference profile vs one profiles',
      tags: ['sim'],
    }),
    validator(
      'query',
      v.object({
        is_feature_set: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        metric: v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
        ref_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        query_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim/compare',
    describeRoute({
      operationId: 'post_sim_compare',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SimResultSchema) } },
          description: 'Success',
        },
      },
      summary: 'Compare a reference profile vs one or more profiles',
      tags: ['sim'],
    }),
    validator('json', CompareInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim/score',
    describeRoute({
      operationId: 'get_annotation_score',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SufficiencyOutputSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get annotation score',
      tags: ['sim'],
    }),
    validator(
      'query',
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        absent_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim/score',
    describeRoute({
      operationId: 'post_annotation_score',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SufficiencyOutputSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get annotation score',
      tags: ['sim'],
    }),
    validator('json', SufficiencyPostInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim/search',
    describeRoute({
      operationId: 'get_sim_search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SimResultSchema) } },
          description: 'Success',
        },
      },
      summary: 'Search for phenotypically similar diseases or model genes',
      tags: ['sim'],
    }),
    validator(
      'query',
      v.object({
        is_feature_set: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        metric: v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        taxon: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
