import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const meteringHandler = new Hono()
  .get(
    '/metering/reading',
    tbValidator('query', Type.Object({ account: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metering/reading',
    tbValidator(
      'json',
      Type.Object({
        '1.8.0': Type.Optional(Type.Integer({ description: 'Meter Reading (prefered in Wh)' })),
        account: Type.Optional(
          Type.String({
            description: 'Stromkonto account (address) associated with this metering.',
          }),
        ),
        energy: Type.Optional(Type.Integer({ description: 'Alias for 1.8.0' })),
        secret: Type.Optional(
          Type.String({
            description:
              'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
          }),
        ),
        value: Type.Optional(Type.Integer({ description: 'Alias for 1.8.0' })),
        zip: Type.Optional(
          Type.String({ description: 'Zipcode (Postleitzahl) of metered location' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
