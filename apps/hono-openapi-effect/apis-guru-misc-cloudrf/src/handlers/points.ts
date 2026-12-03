import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

export const pointsHandler = new Hono().post(
  '/points',
  describeRoute({
    description:
      'The points function tests many transmitters and one receiver and is designed for route analysis. A minimal request needs a transmitters array of (latitude,longitude,altitude) locations, antenna, receiver and output objects defined as a minimum. Model and environment options will enhance accuracy.',
    operationId: 'points',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Point-to-multipoint path profile analysis (Many Tx, one Rx)',
    tags: ['Create'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        antenna: Schema.optionalKey(AntennaSchema),
        environment: Schema.optionalKey(EnvironmentSchema),
        model: Schema.optionalKey(ModelSchema),
        network: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed('Testing')))
          .annotate({ description: 'Network name/group' }),
        output: Schema.optionalKey(OutputSchema),
        points: Schema.optionalKey(Schema.Array(PointSchema)),
        receiver: Schema.optionalKey(ReceiverSchema),
        site: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed('Points')))
          .annotate({ description: 'Site name' }),
        transmitter: Schema.optionalKey(TransmitterSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
