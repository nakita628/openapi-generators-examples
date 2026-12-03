import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  describeRoute({
    description: 'Gets page load performance from a specified geography\n',
    operationId: 'globalpageload',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Code: Type.Optional(Type.String()),
                  Contents: Type.Optional(Type.String()),
                  Credits: Type.Optional(Type.String()),
                  Origin: Type.Optional(Type.String()),
                  PageResponseStatus: Type.Optional(Type.String()),
                  Seconds: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'Page load performance measurement response',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'origin or url note found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary:
      'Gets page load (or an API call) performance from a specified global geography such as Paris, Tokyo, Virginia, Mumbai, Frankfurt, London, Seoul, California, Sao Paolo, and many more.',
    tags: ['Page Load Performance Time'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ license: Type.String(), origin: Type.String(), url: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
