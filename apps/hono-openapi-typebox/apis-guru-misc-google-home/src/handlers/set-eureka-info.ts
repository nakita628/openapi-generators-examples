import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SetEurekaInfoRequestSchema } from '../components'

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

export const setEurekaInfoHandler = new Hono().post(
  '/set_eureka_info',
  describeRoute({
    deprecated: false,
    description:
      'This can set custom values to some options.\n\nOnly fields to be modified need to be sent, not all. The example has some modifiable fields.\n\nTODO: List all modifiable fields.\n\nSending non-existant fields will still return a 200 OK, but they are not saved.',
    operationId: 'SetEurekaInfo',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
        description: '',
        headers: {},
      },
    },
    summary: 'Set Eureka Info',
    tags: ['Device Settings'],
  }),
  validator('json', toStandardSchemaV1(SetEurekaInfoRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
