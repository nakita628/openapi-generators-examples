import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, DevicePinnersSchema } from '../components'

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

export const enterprisesHandler = new Hono().get(
  '/enterprises/:enterprise_id/device_pinners',
  describeRoute({
    operationId: 'get_enterprises_id_device_pinners',
    summary: 'List enterprise device pins',
    description:
      'Retrieves all the device pins within an enterprise.\n\nThe user must have admin privileges, and the application\nneeds the "manage enterprise" scope to make this call.',
    responses: {
      '200': {
        description: 'Returns a list of device pins for a given enterprise.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DevicePinnersSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Device pinners'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ enterprise_id: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
