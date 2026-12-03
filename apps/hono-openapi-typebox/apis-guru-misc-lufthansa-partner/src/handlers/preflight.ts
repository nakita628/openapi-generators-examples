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

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  describeRoute({
    description:
      'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    operationId: 'Auto Check-In',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Auto Check-In',
    tags: ['Preflight'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ ticketnumber: Type.String() }))),
  validator('query', toStandardSchemaV1(Type.Object({ emailAddress: Type.String() }))),
  validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
