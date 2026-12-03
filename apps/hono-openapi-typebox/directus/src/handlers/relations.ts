import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RelationsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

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

export const relationsHandler = new Hono()
  .get(
    '/relations',
    describeRoute({
      summary: 'List Relations',
      description: 'List the relations.',
      operationId: 'getRelations',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(RelationsSchema)) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relations',
    describeRoute({
      summary: 'Create a Relation',
      description: 'Create a new relation.',
      operationId: 'createRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(RelationsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          collection_many: Type.Optional(
            Type.String({
              description: 'Collection that has the field that holds the foreign key.',
              examples: ['articles'],
            }),
          ),
          collection_one: Type.Optional(
            Type.String({
              description: 'Collection on the _one_ side of the relationship.',
              examples: ['authors'],
            }),
          ),
          field_many: Type.Optional(
            Type.String({
              description:
                'Foreign key. Field that holds the primary key of the related collection.',
              examples: ['author'],
            }),
          ),
          field_one: Type.Optional(
            Type.String({
              description: 'Alias column that serves as the _one_ side of the relationship.',
              examples: ['books'],
            }),
          ),
          junction_field: Type.Optional(
            Type.String({
              description:
                'Field on the junction table that holds the primary key of the related collection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relations/:id',
    describeRoute({
      summary: 'Retrieve a Relation',
      description: 'Retrieve a single relation by unique identifier.',
      operationId: 'getRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(RelationsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/relations/:id',
    describeRoute({
      summary: 'Delete a Relation',
      description: 'Delete an existing relation.',
      operationId: 'deleteRelation',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/relations/:id',
    describeRoute({
      summary: 'Update a Relation',
      description: 'Update an existing relation',
      operationId: 'updateRelation',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(RelationsSchema) })),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Relations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          collection_many: Type.Optional(
            Type.String({
              description: 'Collection that has the field that holds the foreign key.',
            }),
          ),
          collection_one: Type.Optional(
            Type.String({ description: 'Collection on the _one_ side of the relationship.' }),
          ),
          field_many: Type.Optional(
            Type.String({
              description:
                'Foreign key. Field that holds the primary key of the related collection.',
            }),
          ),
          field_one: Type.Optional(
            Type.String({
              description: 'Alias column that serves as the _one_ side of the relationship.',
              examples: ['books'],
            }),
          ),
          junction_field: Type.Optional(
            Type.String({
              description:
                'Field on the junction table that holds the primary key of the related collection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
