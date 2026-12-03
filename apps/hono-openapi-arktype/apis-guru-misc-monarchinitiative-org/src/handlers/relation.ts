import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AssociationResultsSchema } from '../components'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    describeRoute({
      operationId: 'get_relation_usage_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'All relations used plus count of associations',
      tags: ['relation/usage'],
    }),
    validator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    describeRoute({
      operationId: 'get_relation_usage_between_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'All relations used plus count of associations',
      tags: ['relation/usage'],
    }),
    validator('param', type({ subject_category: 'string', object_category: 'string' })),
    validator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    describeRoute({
      operationId: 'get_relation_usage_pivot_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Relation usage count for all subj x obj category combinations',
      tags: ['relation/usage'],
    }),
    validator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    describeRoute({
      operationId: 'get_relation_usage_pivot_label_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(AssociationResultsSchema).array()) },
          },
          description: 'Success',
        },
      },
      summary: 'Relation usage count for all subj x obj category combinations, showing label',
      tags: ['relation/usage'],
    }),
    validator('query', type({ 'subject_taxon?': 'string', 'evidence?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
