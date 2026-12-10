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

export const exportHandler = new Hono().get(
  '/export',
  describeRoute({
    tags: ['mock'],
    responses: {
      '200': {
        headers: {
          'Content-Disposition': {
            schema: { type: 'string' },
            examples: { filename: { value: 'attachment; filename=microcks-repository.json' } },
          },
        },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        description: 'Snapshot file representing the export of requested services',
      },
    },
    security: [{ 'jwt-bearer': ['admin'] }],
    operationId: 'exportSnapshot',
    summary: 'Export a snapshot',
    description: 'Export a repostiory snapshot with requested services',
  }),
  validator('query', toStandardSchemaV1(Type.Object({ serviceIds: Type.Array(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
