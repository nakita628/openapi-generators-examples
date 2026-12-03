import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const countryHandler = new Hono()
  .get('/:country', tbValidator('param', Type.Object({ country: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:country/:region',
    tbValidator('param', Type.Object({ country: Type.String(), region: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district',
    tbValidator(
      'param',
      Type.Object({ country: Type.String(), region: Type.String(), district: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward',
    tbValidator(
      'param',
      Type.Object({
        country: Type.String(),
        region: Type.String(),
        district: Type.String(),
        ward: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    tbValidator(
      'param',
      Type.Object({
        country: Type.String(),
        region: Type.String(),
        district: Type.String(),
        ward: Type.String(),
        street: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
