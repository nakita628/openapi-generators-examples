import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InputQRCodeSchema, OutputStringSchema } from '../components'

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

export const generateQrCodeHandler = new Hono().post(
  '/GenerateQRCode',
  describeRoute({
    description: 'Generate a QR code image',
    operationId: 'GenerateQRCode',
    responses: {
      '200': {
        content: { 'image/png': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'OK',
      },
      '400': {
        content: { 'image/png': { schema: resolver(toStandardSchemaV1(OutputStringSchema)) } },
        description: 'ERROR',
      },
    },
    summary: 'Files - Generate QR code',
    tags: ['Files'],
  }),
  validator('json', toStandardSchemaV1(InputQRCodeSchema)),
  (c) => { throw new Error('Not implemented') },
)
