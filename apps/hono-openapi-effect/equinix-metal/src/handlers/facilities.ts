import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  FacilityListSchema,
  FindFacilitiesIncludeParameterInnerSchema,
} from '../components'

export const facilitiesHandler = new Hono().get(
  '/facilities',
  describeRoute({
    deprecated: true,
    description:
      'Provides a listing of available datacenters where you can provision Packet devices.',
    operationId: 'findFacilities',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(FacilityListSchema)) },
        },
        description: 'ok',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'unauthorized',
      },
    },
    summary: 'Retrieve all facilities',
    tags: ['Facilities'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        include: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(FindFacilitiesIncludeParameterInnerSchema)),
          ),
        ),
        exclude: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FindFacilitiesIncludeParameterInnerSchema)),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['address']))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
