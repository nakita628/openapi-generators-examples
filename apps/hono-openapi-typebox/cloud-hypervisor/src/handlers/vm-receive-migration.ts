import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ReceiveMigrationDataSchema } from '../components'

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

export const vmReceiveMigrationHandler = new Hono().put(
  '/vm.receive-migration',
  describeRoute({
    summary: 'Receive a VM migration from URL',
    responses: {
      '204': { description: 'The VM migration was successfully received.' },
      '409': { description: 'The operation conflicts with the current state of the VMM.' },
      '500': { description: 'The VM migration could not be received.' },
    },
  }),
  validator('json', toStandardSchemaV1(ReceiveMigrationDataSchema)),
  (c) => { throw new Error('Not implemented') },
)
