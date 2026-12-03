import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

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

export const emulationOutputHandler = new Hono().post(
  '/emulation-output',
  describeRoute({
    description: 'try to get the emulation output after unpacking the file',
    operationId: 'emulationOutput',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ output: Type.Array(Type.String()) })),
            ),
          },
        },
        description: 'emulation output after unpacking the file',
      },
      '400': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'request error',
      },
      '500': {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'server error',
      },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(Type.Object({ file: Type.String({ description: 'file' }) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
