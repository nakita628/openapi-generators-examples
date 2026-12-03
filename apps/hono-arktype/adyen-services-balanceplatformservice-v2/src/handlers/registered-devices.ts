import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AssociationFinaliseRequestSchema,
  AssociationInitiateRequestSchema,
  RegisterSCARequestSchema,
} from '../components'

export const registeredDevicesHandler = new Hono()
  .get(
    '/registeredDevices',
    sValidator(
      'query',
      type({
        paymentInstrumentId: 'string',
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/registeredDevices', sValidator('json', RegisterSCARequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', type({ deviceId: 'string' })),
    sValidator('json', AssociationInitiateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', type({ deviceId: 'string' })),
    sValidator('json', AssociationFinaliseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registeredDevices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ paymentInstrumentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', RegisterSCARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
