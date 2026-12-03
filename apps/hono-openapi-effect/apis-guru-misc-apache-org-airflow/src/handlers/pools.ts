import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PoolSchema,
  PoolCollectionSchema,
  AlreadyExistsResponse,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const poolsHandler = new Hono()
  .get(
    '/pools',
    describeRoute({
      operationId: 'get_pools',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PoolCollectionSchema)),
            },
          },
          description: 'List of pools.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List pools',
      tags: ['Pool'],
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
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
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
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pools',
    describeRoute({
      operationId: 'post_pool',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PoolSchema)) },
          },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a pool',
      tags: ['Pool'],
    }),
    validator('json', Schema.toStandardSchemaV1(PoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'get_pool',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PoolSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a pool',
      tags: ['Pool'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'delete_pool',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a pool',
      tags: ['Pool'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/pools/:pool_name',
    describeRoute({
      operationId: 'patch_pool',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PoolSchema)) },
          },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
        '409': AlreadyExistsResponse,
      },
      summary: 'Update a pool',
      tags: ['Pool'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ pool_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          update_mask: Schema.optionalKey(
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
    validator('json', Schema.toStandardSchemaV1(PoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
