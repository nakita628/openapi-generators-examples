import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateRelationshipBodySchema,
  ErrorGenericSchema,
  RelationshipSchema,
  RelationshipPatchSchema,
  EmptyResponseResponse,
} from '../components'

export const adminHandler = new Hono()
  .put(
    '/admin/relation-tuples',
    describeRoute({
      description: 'Use this endpoint to create a relationship.',
      operationId: 'createRelationship',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RelationshipSchema) } },
          description: 'relationship',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Create a Relationship',
      tags: ['relationship'],
    }),
    validator('json', CreateRelationshipBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/relation-tuples',
    describeRoute({
      description: 'Use this endpoint to delete relationships',
      operationId: 'deleteRelationships',
      responses: {
        '204': EmptyResponseResponse,
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Delete Relationships',
      tags: ['relationship'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          namespace: v.string(),
          object: v.string(),
          relation: v.string(),
          subject_id: v.string(),
          'subject_set.namespace': v.string(),
          'subject_set.object': v.string(),
          'subject_set.relation': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/relation-tuples',
    describeRoute({
      description: 'Use this endpoint to patch one or more relationships.',
      operationId: 'patchRelationships',
      responses: {
        '204': EmptyResponseResponse,
        '400': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorGenericSchema) } },
          description: 'errorGeneric',
        },
      },
      summary: 'Patch Multiple Relationships',
      tags: ['relationship'],
    }),
    validator('json', v.array(RelationshipPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
