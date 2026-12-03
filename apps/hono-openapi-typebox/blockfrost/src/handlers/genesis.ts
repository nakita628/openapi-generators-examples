import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GenesisContentSchema,
  _400Response,
  _403Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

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

export const genesisHandler = new Hono().get(
  '/genesis',
  describeRoute({
    tags: ['Cardano » Ledger'],
    summary: 'Blockchain genesis',
    description: 'Return the information about blockchain genesis.',
    responses: {
      '200': {
        description: 'Return the genesis parameters.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenesisContentSchema)) },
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
