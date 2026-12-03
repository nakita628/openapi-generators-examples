import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

export const pathHandler = new Hono().post(
  '/path',
  describeRoute({
    description:
      'A path profile is a single link from A to B. It is much faster than an area calculation and can be used out to 300km. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.',
    operationId: 'path',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Point-to-point path profile analysis (Tx to Rx)',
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
        receiver: Schema.optionalKey(ReceiverSchema),
        site: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed('Link')))
          .annotate({ description: 'Site name' }),
        transmitter: Schema.optionalKey(TransmitterSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
