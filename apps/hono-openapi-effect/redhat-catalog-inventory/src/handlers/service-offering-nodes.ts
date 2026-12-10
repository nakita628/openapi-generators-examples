import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorNotFoundSchema,
  ServiceOfferingNodeSchema,
  ServiceOfferingNodesCollectionSchema,
} from '../components'

export const serviceOfferingNodesHandler = new Hono()
  .get(
    '/service_offering_nodes',
    describeRoute({
      tags: ['ServiceOfferingNode'],
      summary: 'List ServiceOfferingNodes',
      operationId: 'listServiceOfferingNodes',
      description: 'Returns an array of ServiceOfferingNode objects',
      responses: {
        '200': {
          description: 'ServiceOfferingNodes collection',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOfferingNodesCollectionSchema)),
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
    '/service_offering_nodes/:id',
    describeRoute({
      tags: ['ServiceOfferingNode'],
      summary: 'Show an existing ServiceOfferingNode',
      operationId: 'showServiceOfferingNode',
      description: 'Returns a ServiceOfferingNode object',
      responses: {
        '200': {
          description: 'ServiceOfferingNode info',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceOfferingNodeSchema)),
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
