import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SetEqualizerValuesRequestSchema } from '../components'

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

export const userEqHandler = new Hono().post(
  '/user_eq/set_equalizer',
  describeRoute({
    deprecated: false,
    description:
      'This can only set new equalizer values. To get already set values, use /setup/eureka_info.\n\nThe body is mandatory. It can either contain `low_shelf` or `high_shelf` or both.\n\n`low_shelf.gain_db` and `high_shelf.gain_db` refer to **bass** and **treble** respectively.\n\nDefault values are 0 for both.  \nWhile the slider in the Home app only ranges from -6 to +6, they can be set to any integer like 50 or -100. These changes persist.',
    operationId: 'SetEqualizerValues',
    responses: {
      '200': {
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
        description: '',
        headers: {},
      },
    },
    summary: 'Set Equalizer Values',
    tags: ['Assistant'],
  }),
  validator('json', toStandardSchemaV1(SetEqualizerValuesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
