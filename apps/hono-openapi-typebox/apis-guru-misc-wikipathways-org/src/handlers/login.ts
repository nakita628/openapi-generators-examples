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

export const loginHandler = new Hono().get(
  '/login',
  describeRoute({
    description:
      'loginStart a logged in session, using an existing WikiPathways account. This function will return an authentication code that can be used to excecute methods that need authentication (e.g. updatePathway).',
    responses: { '200': { description: 'everything ok' } },
    tags: ['User management', 'All functions'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        name: Type.String(),
        pass: Type.String(),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('html'),
              Type.Literal('dump'),
              Type.Literal('jpg'),
              Type.Literal('pdf'),
            ],
            { default: 'xml' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
