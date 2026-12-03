import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JsonObjectSchema,
  EntitySchema,
  EntityAncestryResponseSchema,
  EntitiesBatchResponseSchema,
  EntitiesQueryResponseSchema,
  ErrorResponseResponse,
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

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    describeRoute({
      operationId: 'GetEntities',
      tags: ['Entity'],
      description: 'Get all entities matching a given filter.',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EntitySchema))) },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.Array(Type.String())),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String({ minLength: 1 })),
          order: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-uid/:uid',
    describeRoute({
      operationId: 'GetEntityByUid',
      tags: ['Entity'],
      description: 'Get a single entity by the UID.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EntitySchema)) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/entities/by-uid/:uid',
    describeRoute({
      operationId: 'DeleteEntityByUid',
      tags: ['Entity'],
      description: 'Delete a single entity by UID.',
      responses: {
        '204': { description: 'Deleted successfully.' },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name',
    describeRoute({
      operationId: 'GetEntityByName',
      tags: ['Entity'],
      description: 'Get an entity by an entity ref.',
      responses: {
        '200': {
          description: 'Ok',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EntitySchema)) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ kind: Type.String(), namespace: Type.String(), name: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name/ancestry',
    describeRoute({
      operationId: 'GetEntityAncestryByName',
      tags: ['Entity'],
      description: "Get an entity's ancestry by entity ref.",
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityAncestryResponseSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ kind: Type.String(), namespace: Type.String(), name: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-refs',
    describeRoute({
      operationId: 'GetEntitiesByRefs',
      tags: ['Entity'],
      description: 'Get a batch set of entities given an array of entityRefs.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntitiesBatchResponseSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ filter: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          entityRefs: Type.Array(Type.String()),
          fields: Type.Optional(Type.Array(Type.String())),
          query: Type.Optional(JsonObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-query',
    describeRoute({
      operationId: 'GetEntitiesByQuery',
      tags: ['Entity'],
      description: 'Search for entities by a given query.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntitiesQueryResponseSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orderField: Type.Optional(
            Type.Array(Type.String({ description: 'A two-item tuple of [field, order].' })),
          ),
          cursor: Type.Optional(Type.String({ minLength: 1 })),
          filter: Type.Optional(Type.Array(Type.String())),
          totalItems: Type.Optional(Type.Union([Type.Literal('include'), Type.Literal('exclude')])),
          fullTextFilterTerm: Type.Optional(Type.String()),
          fullTextFilterFields: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-query',
    describeRoute({
      operationId: 'QueryEntitiesByPredicate',
      tags: ['Entity'],
      description: 'Query entities using predicate-based filters.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntitiesQueryResponseSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(Type.Number()),
          offset: Type.Optional(Type.Number()),
          orderBy: Type.Optional(
            Type.Array(
              Type.Object({
                field: Type.String(),
                order: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
              }),
            ),
          ),
          fullTextFilter: Type.Optional(
            Type.Object({
              term: Type.Optional(Type.String()),
              fields: Type.Optional(Type.Array(Type.String())),
            }),
          ),
          fields: Type.Optional(Type.Array(Type.String())),
          totalItems: Type.Optional(
            Type.Union([Type.Literal('include'), Type.Literal('exclude')], {
              description:
                "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
            }),
          ),
          query: Type.Optional(JsonObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
