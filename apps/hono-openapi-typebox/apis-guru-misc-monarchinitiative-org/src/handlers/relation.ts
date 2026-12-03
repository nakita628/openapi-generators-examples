import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssociationResultsSchema } from '../components'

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

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    describeRoute({
      operationId: 'get_relation_usage_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationResultsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'All relations used plus count of associations',
      tags: ['relation/usage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject_taxon: Type.Optional(Type.String()),
          evidence: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    describeRoute({
      operationId: 'get_relation_usage_between_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationResultsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'All relations used plus count of associations',
      tags: ['relation/usage'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subject_category: Type.String(), object_category: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject_taxon: Type.Optional(Type.String()),
          evidence: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    describeRoute({
      operationId: 'get_relation_usage_pivot_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationResultsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Relation usage count for all subj x obj category combinations',
      tags: ['relation/usage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject_taxon: Type.Optional(Type.String()),
          evidence: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    describeRoute({
      operationId: 'get_relation_usage_pivot_label_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssociationResultsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Relation usage count for all subj x obj category combinations, showing label',
      tags: ['relation/usage'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          subject_taxon: Type.Optional(Type.String()),
          evidence: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
