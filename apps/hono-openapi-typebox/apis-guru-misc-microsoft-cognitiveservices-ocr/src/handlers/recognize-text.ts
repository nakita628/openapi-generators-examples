import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComputerVisionErrorSchema, ImageUrlSchema } from '../components'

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

export const recognizeTextHandler = new Hono().post(
  '/recognizeText',
  describeRoute({
    description:
      "Recognize Text operation. When you use the Recognize Text interface, the response contains a field called 'Operation-Location'. The 'Operation-Location' field contains the URL that you must use for your Get Recognize Text Operation Result operation.",
    operationId: 'RecognizeText',
    responses: {
      '202': {
        description:
          "The service has accepted the request and will start processing later. It will return Accepted immediately and include an 'Operation-Location' header. Client side should further query the operation status using the URL specified in this header. The operation ID will expire in 48 hours.",
        headers: {
          'Operation-Location': {
            description:
              'URL to query for status of the operation. The operation ID will expire in 48 hours. ',
            schema: { type: 'string' },
          },
        },
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ComputerVisionErrorSchema)) },
        },
        description: 'Error response.',
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ mode: Type.Union([Type.Literal('Handwritten'), Type.Literal('Printed')]) }),
    ),
  ),
  validator('json', toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
