import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  JsonObjectSchema,
  EntitySchema,
  EntityAncestryResponseSchema,
  EntitiesBatchResponseSchema,
  EntitiesQueryResponseSchema,
  ErrorResponseResponse,
} from '../components'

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
          content: { 'application/json': { schema: resolver(v.array(EntitySchema)) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          filter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          after: v.pipe(v.string(), v.minCodePoints(1)),
          order: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
          content: { 'application/json': { schema: resolver(EntitySchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', v.object({ uid: v.string() })),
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
    validator('param', v.object({ uid: v.string() })),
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
          content: { 'application/json': { schema: resolver(EntitySchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', v.object({ kind: v.string(), namespace: v.string(), name: v.string() })),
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
          content: { 'application/json': { schema: resolver(EntityAncestryResponseSchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', v.object({ kind: v.string(), namespace: v.string(), name: v.string() })),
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
          content: { 'application/json': { schema: resolver(EntitiesBatchResponseSchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        entityRefs: v.array(v.string()),
        fields: v.optional(v.array(v.string())),
        query: v.optional(JsonObjectSchema),
      }),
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
          content: { 'application/json': { schema: resolver(EntitiesQueryResponseSchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          orderField: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.description('A two-item tuple of [field, order].'))),
          ),
          cursor: v.pipe(v.string(), v.minCodePoints(1)),
          filter: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          totalItems: v.picklist(['include', 'exclude']),
          fullTextFilterTerm: v.string(),
          fullTextFilterFields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
          content: { 'application/json': { schema: resolver(EntitiesQueryResponseSchema) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.number(),
          offset: v.number(),
          orderBy: v.array(v.object({ field: v.string(), order: v.picklist(['asc', 'desc']) })),
          fullTextFilter: v.partial(v.object({ term: v.string(), fields: v.array(v.string()) })),
          fields: v.array(v.string()),
          totalItems: v.pipe(
            v.picklist(['include', 'exclude']),
            v.description(
              "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
            ),
          ),
          query: JsonObjectSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
