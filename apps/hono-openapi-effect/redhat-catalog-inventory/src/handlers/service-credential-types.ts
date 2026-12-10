import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorNotFoundSchema,
  ServiceCredentialTypeSchema,
  ServiceCredentialTypesCollectionSchema,
} from '../components'

export const serviceCredentialTypesHandler = new Hono()
  .get(
    '/service_credential_types',
    describeRoute({
      tags: ['ServiceCredentialType'],
      summary: 'List ServiceCredentialTypes',
      operationId: 'listServiceCredentialTypes',
      description: 'Returns an array of ServiceCredentialType objects',
      responses: {
        '200': {
          description: 'ServiceCredentialTypes collection',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceCredentialTypesCollectionSchema)),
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
    '/service_credential_types/:id',
    describeRoute({
      tags: ['ServiceCredentialType'],
      summary: 'Show an existing ServiceCredentialType',
      operationId: 'showServiceCredentialType',
      description: 'Returns a ServiceCredentialType object',
      responses: {
        '200': {
          description: 'ServiceCredentialType info',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceCredentialTypeSchema)),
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
