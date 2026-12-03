import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MenuIngestionCompleteSchema } from '../components'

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

export const menuIngestionCompleteHandler = new Hono().post(
  '/menu-ingestion-complete',
  describeRoute({
    description:
      'Callback to confirm that an attempt to ingest a menu has completed either successfully or unsuccessfully',
    responses: { '200': { description: 'OK' } },
    summary: 'Menu ingestion complete',
    tags: ['Restaurant Webhooks', 'publicly-accessible'],
  }),
  validator('json', toStandardSchemaV1(MenuIngestionCompleteSchema)),
  (c) => { throw new Error('Not implemented') },
)
