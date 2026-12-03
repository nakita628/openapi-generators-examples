import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EntitySchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          order: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EntitySchema)) },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EntitySchema)) },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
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
              schema: resolver(Schema.toStandardSchemaV1(EntityAncestryResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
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
              schema: resolver(Schema.toStandardSchemaV1(EntitiesBatchResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityRefs: Schema.Array(Schema.String),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          query: Schema.optionalKey(JsonObjectSchema),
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
              schema: resolver(Schema.toStandardSchemaV1(EntitiesQueryResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          orderField: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.annotate({ description: 'A two-item tuple of [field, order].' }),
                ),
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          filter: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          totalItems: Schema.optionalKey(Schema.Literals(['include', 'exclude'])),
          fullTextFilterTerm: Schema.optionalKey(Schema.String),
          fullTextFilterFields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EntitiesQueryResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          offset: Schema.optionalKey(Schema.Number),
          orderBy: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ field: Schema.String, order: Schema.Literals(['asc', 'desc']) }),
            ),
          ),
          fullTextFilter: Schema.optionalKey(
            Schema.Struct({
              term: Schema.optionalKey(Schema.String),
              fields: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          totalItems: Schema.optionalKey(
            Schema.Literals(['include', 'exclude']).annotate({
              description:
                "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
            }),
          ),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
