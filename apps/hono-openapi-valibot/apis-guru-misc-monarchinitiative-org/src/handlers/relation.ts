import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AssociationResultsSchema } from '../components'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    describeRoute({
      operationId: 'get_relation_usage_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'All relations used plus count of associations',
      tags: ['relation/usage'],
    }),
    validator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    describeRoute({
      operationId: 'get_relation_usage_between_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'All relations used plus count of associations',
      tags: ['relation/usage'],
    }),
    validator('param', v.object({ subject_category: v.string(), object_category: v.string() })),
    validator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    describeRoute({
      operationId: 'get_relation_usage_pivot_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Relation usage count for all subj x obj category combinations',
      tags: ['relation/usage'],
    }),
    validator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    describeRoute({
      operationId: 'get_relation_usage_pivot_label_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AssociationResultsSchema)) } },
          description: 'Success',
        },
      },
      summary: 'Relation usage count for all subj x obj category combinations, showing label',
      tags: ['relation/usage'],
    }),
    validator('query', v.partial(v.object({ subject_taxon: v.string(), evidence: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
