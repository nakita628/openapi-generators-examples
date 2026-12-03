import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        is_feature_set: z.stringbool().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        ref_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        query_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        absent_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        is_feature_set: z.stringbool().default(true).exactOptional(),
        metric: z
          .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
          .default('phenodigm')
          .exactOptional(),
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        taxon: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
