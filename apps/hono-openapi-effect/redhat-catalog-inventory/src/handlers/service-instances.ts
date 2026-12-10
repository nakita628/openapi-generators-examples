import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorNotFoundSchema,
  ServiceInstanceSchema,
  ServiceInstancesCollectionSchema,
} from '../components'

export const serviceInstancesHandler = new Hono()
  .get(
    '/service_instances',
    describeRoute({
      tags: ['ServiceInstance'],
      summary: 'List ServiceInstances',
      operationId: 'listServiceInstances',
      description: 'Returns an array of ServiceInstance objects',
      responses: {
        '200': {
          description: 'ServiceInstances collection',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceInstancesCollectionSchema)),
            },
          },
        },
      },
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
    '/service_instances/:id',
    describeRoute({
      tags: ['ServiceInstance'],
      summary: 'Show an existing ServiceInstance',
      operationId: 'showServiceInstance',
      description: 'Returns a ServiceInstance object',
      responses: {
        '200': {
          description: 'ServiceInstance info',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceInstanceSchema)),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorNotFoundSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
