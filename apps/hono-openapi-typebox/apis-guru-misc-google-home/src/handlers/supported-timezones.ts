import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Example14Schema } from '../components'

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

export const supportedTimezonesHandler = new Hono().get(
  '/supported_timezones',
  describeRoute({
    deprecated: false,
    description: 'Simply returns a list of all supported timezones.',
    operationId: 'Timezones',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: [
              {
                display_string: 'Samoa Standard Time (Midway)',
                offset: -660,
                timezone: 'Pacific/Midway',
              },
              {
                display_string: 'Hawaii-Aleutian Standard Time (Honolulu)',
                offset: -600,
                timezone: 'Pacific/Honolulu',
              },
            ],
            schema: resolver(toStandardSchemaV1(Type.Array(Example14Schema))),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Timezones',
    tags: ['Device Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
