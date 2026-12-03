import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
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
        receiver: Type.Optional(ReceiverSchema),
        site: Type.Optional(
          Type.String({ minLength: 1, maxLength: 24, description: 'Site name', default: 'A1' }),
        ),
        transmitter: Type.Optional(TransmitterSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
