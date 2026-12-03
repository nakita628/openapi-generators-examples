import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    toStandardSchemaV1(
      Type.Object({
        antenna: Type.Optional(AntennaSchema),
        environment: Type.Optional(EnvironmentSchema),
        model: Type.Optional(ModelSchema),
        network: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 24,
            description: 'Network name/group',
            default: 'Testing',
          }),
        ),
        output: Type.Optional(OutputSchema),
        points: Type.Optional(Type.Array(PointSchema)),
        receiver: Type.Optional(ReceiverSchema),
        site: Type.Optional(
          Type.String({ minLength: 1, maxLength: 24, description: 'Site name', default: 'Points' }),
        ),
        transmitter: Type.Optional(TransmitterSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
