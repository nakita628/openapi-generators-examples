import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(EntitySchema).array()) } },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'after?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'order?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    validator('param', type({ uid: 'string' })),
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
    validator('param', type({ uid: 'string' })),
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
    validator('param', type({ kind: 'string', namespace: 'string', name: 'string' })),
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
    validator('param', type({ kind: 'string', namespace: 'string', name: 'string' })),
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
      type({
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'json',
      type({ entityRefs: 'string[]', 'fields?': 'string[]', 'query?': JsonObjectSchema }),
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
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'orderField?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').describe('A two-item tuple of [field, order].')).array(),
        ),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'totalItems?': "'include' | 'exclude'",
        'fullTextFilterTerm?': 'string',
        'fullTextFilterFields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        'cursor?': 'string',
        'limit?': 'number',
        'offset?': 'number',
        'orderBy?': type(type({ field: 'string', order: "'asc' | 'desc'" })).array(),
        'fullTextFilter?': type({ 'term?': 'string', 'fields?': 'string[]' }),
        'fields?': 'string[]',
        'totalItems?': type("'include' | 'exclude'").describe(
          "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
        ),
        'query?': JsonObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
