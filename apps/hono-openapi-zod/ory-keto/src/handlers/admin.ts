import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        namespace: z.string().exactOptional(),
        object: z.string().exactOptional(),
        relation: z.string().exactOptional(),
        subject_id: z.string().exactOptional(),
        'subject_set.namespace': z.string().exactOptional(),
        'subject_set.object': z.string().exactOptional(),
        'subject_set.relation': z.string().exactOptional(),
      }),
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
    validator('json', z.array(RelationshipPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
