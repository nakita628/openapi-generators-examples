import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(EntitySchema)) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        after: z.string().min(1).exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ uid: z.string() })),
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
    validator('param', z.object({ uid: z.string() })),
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
    validator('param', z.object({ kind: z.string(), namespace: z.string(), name: z.string() })),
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
    validator('param', z.object({ kind: z.string(), namespace: z.string(), name: z.string() })),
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
      z.object({
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        entityRefs: z.array(z.string()),
        fields: z.array(z.string()).exactOptional(),
        query: JsonObjectSchema.exactOptional(),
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
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        orderField: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ description: 'A two-item tuple of [field, order].' })),
          )
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        totalItems: z.enum(['include', 'exclude']).exactOptional(),
        fullTextFilterTerm: z.string().exactOptional(),
        fullTextFilterFields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        offset: z.number().exactOptional(),
        orderBy: z
          .array(z.object({ field: z.string(), order: z.enum(['asc', 'desc']) }))
          .exactOptional(),
        fullTextFilter: z
          .object({ term: z.string().exactOptional(), fields: z.array(z.string()).exactOptional() })
          .exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        totalItems: z
          .enum(['include', 'exclude'])
          .meta({
            description:
              "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
          })
          .exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
