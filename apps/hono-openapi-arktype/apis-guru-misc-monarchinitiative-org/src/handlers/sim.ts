import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'is_feature_set?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metric?': "'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'",
        'ref_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'query_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'absent_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'is_feature_set?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'metric?': "'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'",
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'taxon?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
