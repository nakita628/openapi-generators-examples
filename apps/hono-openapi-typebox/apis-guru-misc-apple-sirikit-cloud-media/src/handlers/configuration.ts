import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExtensionConfigSchema, ExtensionConfigTagSchema } from '../components'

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

export const configurationHandler = new Hono().get(
  '/configuration',
  describeRoute({
    operationId: 'extensionConfiguration',
    responses: {
      '200': {
        content: {
          'application/jose': { schema: resolver(toStandardSchemaV1(ExtensionConfigSchema)) },
        },
        description: '',
        headers: {
          'Cache-Control': {
            example: 'max-age=1800, must-revalidate, private',
            required: true,
            schema: { type: 'string' },
          },
          ETag: { required: true, schema: ExtensionConfigTagSchema },
          'x-applecloudextension-session-id': {
            schema: { maxLength: 128, minLength: 1, type: 'string' },
          },
        },
      },
      '304': {
        description: '',
        headers: {
          'Cache-Control': {
            example: 'max-age=1800, must-revalidate, private',
            required: true,
            schema: { type: 'string' },
          },
          'x-applecloudextension-session-id': {
            schema: { maxLength: 128, minLength: 1, type: 'string' },
          },
        },
      },
    },
    summary: 'Configuration Resource',
    tags: ['config'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-applecloudextension-session-id': Type.String({ minLength: 1, maxLength: 128 }),
        'x-applecloudextension-retry-count': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'request-timeout': Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'user-agent': Type.String({
          pattern: 'AppleCloudExtension/([0-9]+\\.[0-9]+\\.[0-9]+) *.*',
          maxLength: 250,
        }),
        'accept-language': Type.String(),
        'if-none-match': Type.Optional(ExtensionConfigTagSchema),
        'cache-control': Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
