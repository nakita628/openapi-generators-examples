import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SnapshotUploadSchema } from '../components'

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

export const importHandler = new Hono().post(
  '/import',
  describeRoute({
    description: 'Import a repository snapshot previsouly exported into Microcks',
    operationId: 'importSnapshot',
    responses: { '201': { description: 'Snasphot has been correctly imported' } },
    security: [{ 'jwt-bearer': ['admin'] }],
    summary: 'Import a snapshot',
    tags: ['mock'],
  }),
  validator('form', toStandardSchemaV1(SnapshotUploadSchema)),
  (c) => { throw new Error('Not implemented') },
)
