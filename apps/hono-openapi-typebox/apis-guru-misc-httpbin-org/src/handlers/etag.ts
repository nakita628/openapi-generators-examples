import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const etagHandler = new Hono().get(
  '/etag/:etag',
  describeRoute({
    responses: { '200': { description: 'Normal response' }, '412': { description: 'match' } },
    summary:
      'Assumes the resource has the given etag and responds to If-None-Match and If-Match headers appropriately.',
    tags: ['Response inspection'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ etag: Type.String() }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'if-none-match': Type.Optional(Type.String()),
        'if-match': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
