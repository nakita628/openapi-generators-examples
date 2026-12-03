import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorNotFoundSchema,
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  TagSchema,
  TagsCollectionSchema,
} from '../components'

export const serviceInventoriesHandler = new Hono()
  .get(
    '/service_inventories',
    describeRoute({
      description: 'Returns an array of ServiceInventory objects',
      operationId: 'listServiceInventories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceInventoriesCollectionSchema)),
            },
          },
          description: 'ServiceInventories collection',
        },
      },
      summary: 'List ServiceInventories',
      tags: ['ServiceInventory'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_inventories/:id',
    describeRoute({
      description: 'Returns a ServiceInventory object',
      operationId: 'showServiceInventory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceInventorySchema)),
            },
          },
          description: 'ServiceInventory info',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'Show an existing ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_inventories/:id/tag',
    describeRoute({
      description: 'Tags a ServiceInventory object',
      operationId: 'tagServiceInventory',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
            },
          },
          description: 'ServiceInventory tagged successful',
        },
        '304': { description: 'Not modified' },
      },
      summary: 'Tag a ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_inventories/:id/tags',
    describeRoute({
      description: 'Returns an array of Tag objects',
      operationId: 'listServiceInventoryTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagsCollectionSchema)),
            },
          },
          description: 'Tags collection',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
          description: 'Not found',
        },
      },
      summary: 'List Tags for ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.Struct({})),
          sort_by: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/service_inventories/:id/untag',
    describeRoute({
      description: 'Untags a ServiceInventory object',
      operationId: 'untagServiceInventory',
      responses: { '204': { description: 'ServiceInventory untagged successfully' } },
      summary: 'Untag a ServiceInventory',
      tags: ['ServiceInventory'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(TagSchema))),
    (c) => { throw new Error('Not implemented') },
  )
