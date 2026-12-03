import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SetEqualizerValuesRequestSchema } from '../components'

export const userEqHandler = new Hono().post(
  '/user_eq/set_equalizer',
  describeRoute({
    deprecated: false,
    description:
      'This can only set new equalizer values. To get already set values, use /setup/eureka_info.\n\nThe body is mandatory. It can either contain `low_shelf` or `high_shelf` or both.\n\n`low_shelf.gain_db` and `high_shelf.gain_db` refer to **bass** and **treble** respectively.\n\nDefault values are 0 for both.  \nWhile the slider in the Home app only ranges from -6 to +6, they can be set to any integer like 50 or -100. These changes persist.',
    operationId: 'SetEqualizerValues',
    responses: {
      '200': {
        content: {
          'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: '',
        headers: {},
      },
    },
    summary: 'Set Equalizer Values',
    tags: ['Assistant'],
  }),
  validator('json', Schema.toStandardSchemaV1(SetEqualizerValuesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
