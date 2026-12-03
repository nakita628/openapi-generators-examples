import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _400Response, _403Response, _418Response, _429Response, _500Response } from '../components'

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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    tags: ['Health'],
    summary: 'Root endpoint',
    description: 'Root endpoint has no other function than to point end users to documentation.\n',
    responses: {
      '200': {
        description: 'Information pointing to the documentation.',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  url: Type.String({ examples: ['https://blockfrost.io/'] }),
                  version: Type.String({ examples: ['0.1.0'] }),
                }),
              ),
            ),
          },
        },
      },
      '400': _400Response,
      '403': _403Response,
      '418': _418Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
