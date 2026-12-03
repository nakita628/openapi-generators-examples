import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DatasetSchema,
  DatasetCollectionSchema,
  DatasetEventCollectionSchema,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    describeRoute({
      operationId: 'get_datasets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetCollectionSchema)),
            },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List datasets',
      tags: ['Dataset'],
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
          uri_pattern: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/events',
    describeRoute({
      description: 'Get dataset events',
      operationId: 'get_dataset_events',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DatasetEventCollectionSchema)),
            },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get dataset events',
      tags: ['Dataset'],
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
          dataset_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          source_dag_id: Schema.optionalKey(Schema.String),
          source_task_id: Schema.optionalKey(Schema.String),
          source_run_id: Schema.optionalKey(Schema.String),
          source_map_index: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datasets/:uri',
    describeRoute({
      description: 'Get a dataset by uri.',
      operationId: 'get_dataset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a dataset',
      tags: ['Dataset'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ uri: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
