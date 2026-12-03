import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NetworkSchema,
  NetworkErasSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _425Response,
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

export const networkHandler = new Hono()
  .get(
    '/network',
    describeRoute({
      tags: ['Cardano » Network'],
      summary: 'Network information',
      description: 'Return detailed network information.',
      responses: {
        '200': {
          description: 'Return detailed network information.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NetworkSchema)) } },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network/eras',
    describeRoute({
      tags: ['Cardano » Network'],
      summary: 'Query summary of blockchain eras',
      description:
        'Returns start and end of each era along with\nparameters that can vary between hard forks.\n',
      responses: {
        '200': {
          description: 'Returns era summaries content.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetworkErasSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '425': _425Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
