import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HTTPValidationErrorSchema } from '../components'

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

export const reolinkHandler = new Hono().get(
  '/reolink/detect',
  describeRoute({
    tags: ['Camera'],
    summary: 'Reolink Detect',
    description:
      "**Access:** Admin role required.\n\nDetect Reolink camera capabilities and recommend optimal protocol.\n\nQueries the Reolink camera API to determine the camera's resolution\nand recommends either http-flv (for 5MP and below) or rtsp (for higher resolutions).",
    operationId: 'reolink_detect_reolink_detect_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
        },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        host: Type.Optional(Type.String({ default: '' })),
        username: Type.Optional(Type.String({ default: '' })),
        password: Type.Optional(Type.String({ default: '' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
