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

export const areaHandler = new Hono().post(
  '/area',
  describeRoute({
    description:
      "An area coverage assumes the same receiver height at all locations out to fixed radius (maximum 300km). Due to it's exhaustive processing it is the slowest of all the API calls. Speed can be improved significantly by adjusting the resolution 'res' parameter. A basic request needs transmitter, receiver, antenna and output objects defined as a minimum. Model and environment options will enhance accuracy.",
    operationId: 'area',
    responses: { '200': { content: {}, description: 'Request OK' } },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Create a point-to-multipoint heatmap',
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
          .pipe(Schema.withDecodingDefault(Effect.succeed('A1')))
          .annotate({ description: 'Site name' }),
        transmitter: Schema.optionalKey(TransmitterSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
