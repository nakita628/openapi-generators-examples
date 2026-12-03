import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateRelationshipBodySchema,
  ErrorGenericSchema,
  RelationshipSchema,
  RelationshipPatchSchema,
  EmptyResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const adminHandler = new Hono()
  .put(
    '/admin/relation-tuples',
    describeRoute({
      description: 'Use this endpoint to create a relationship.',
      operationId: 'createRelationship',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RelationshipSchema)) },
          },
          description: 'relationship',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Create a Relationship',
      tags: ['relationship'],
    }),
    validator('json', toStandardSchemaV1(CreateRelationshipBodySchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Delete Relationships',
      tags: ['relationship'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.Optional(Type.String()),
          object: Type.Optional(Type.String()),
          relation: Type.Optional(Type.String()),
          subject_id: Type.Optional(Type.String()),
          'subject_set.namespace': Type.Optional(Type.String()),
          'subject_set.object': Type.Optional(Type.String()),
          'subject_set.relation': Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorGenericSchema)) },
          },
          description: 'errorGeneric',
        },
      },
      summary: 'Patch Multiple Relationships',
      tags: ['relationship'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(RelationshipPatchSchema))),
    (c) => { throw new Error('Not implemented') },
  )
