import { Elysia, t } from 'elysia'
import {
  HighShelf1Schema,
  LowShelf1Schema,
  SetEqualizerValuesRequestSchema,
} from '../../components/schemas'
import { UserEqModel } from './model'

export const userEq = new Elysia()
  .model({
    HighShelf1: HighShelf1Schema,
    LowShelf1: LowShelf1Schema,
    SetEqualizerValuesRequest: SetEqualizerValuesRequestSchema,
  })
  .post('/user_eq/set_equalizer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetEqualizerValuesRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Assistant'],
      summary: 'Set Equalizer Values',
      description:
        'This can only set new equalizer values. To get already set values, use /setup/eureka_info.\n\nThe body is mandatory. It can either contain `low_shelf` or `high_shelf` or both.\n\n`low_shelf.gain_db` and `high_shelf.gain_db` refer to **bass** and **treble** respectively.\n\nDefault values are 0 for both.  \nWhile the slider in the Home app only ranges from -6 to +6, they can be set to any integer like 50 or -100. These changes persist.',
      operationId: 'SetEqualizerValues',
    },
  })
