import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RelationshipSchema)) },
          },
          description: 'relationship',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Create a Relationship',
      tags: ['relationship'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateRelationshipBodySchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Delete Relationships',
      tags: ['relationship'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
          subject_id: Schema.optionalKey(Schema.String),
          'subject_set.namespace': Schema.optionalKey(Schema.String),
          'subject_set.object': Schema.optionalKey(Schema.String),
          'subject_set.relation': Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Patch Multiple Relationships',
      tags: ['relationship'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(RelationshipPatchSchema))),
    (c) => { throw new Error('Not implemented') },
  )
