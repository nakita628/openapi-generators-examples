import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OptionsFetchSettingsSchema } from '../components'

export const syncHandler = new Hono()
  .post('/sync/settings/fetch', tbValidator('json', OptionsFetchSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/sync/settings/set',
    tbValidator(
      'query',
      Type.Object({
        timestamp: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator('json', Type.Record(Type.String(), Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sync/unreads', (c) => { throw new Error('Not implemented') })
