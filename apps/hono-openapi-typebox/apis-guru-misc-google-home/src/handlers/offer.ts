import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Example12Schema } from '../components'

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

export const offerHandler = new Hono().get(
  '/offer',
  describeRoute({
    deprecated: false,
    description:
      'This gives a token which is used by the Home app to get offers. The offers themselves are not stored on the device.  \nA new token is generated for every request.',
    operationId: 'Offer',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { token: 'ADtq...' },
            schema: resolver(toStandardSchemaV1(Example12Schema)),
          },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Offer',
    tags: ['Device Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
