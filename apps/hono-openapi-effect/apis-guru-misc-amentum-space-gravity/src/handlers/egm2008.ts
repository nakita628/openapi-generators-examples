import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AnomalySchema, HeightSchema } from '../components'

export const egm2008Handler = new Hono()
  .get(
    '/egm2008/geoid_height',
    describeRoute({
      description: 'for a given latitude / longitude. \n',
      operationId: 'app.api_egm2008.endpoints.EGM2008.calculate_height',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { height: { units: 'm', value: 45.88107058892659 } },
              schema: resolver(Schema.toStandardSchemaV1(HeightSchema)),
            },
          },
          description: 'Successful geoid height calculation',
        },
      },
      summary: 'Calculate the geoid height\n',
      tags: ['egm2008'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [-45] }),
          longitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [45] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/egm2008/gravity_anomaly',
    describeRoute({
      description: 'for a given latitude / longitude.\n',
      operationId: 'app.api_egm2008.endpoints.EGM2008.calculate_anomaly',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                eta: { units: 'arcsec', value: -0.9413662219916251 },
                gravity_anomaly: { units: 'mGal', value: 27.954737031742376 },
                xi: { units: 'arcsec', value: 1.371151956763653 },
              },
              schema: resolver(Schema.toStandardSchemaV1(AnomalySchema)),
            },
          },
          description: 'Successful anomaly calculation',
        },
      },
      summary: 'Calculate gravity anomaly values\n',
      tags: ['egm2008'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [-45] }),
          longitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [45] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
