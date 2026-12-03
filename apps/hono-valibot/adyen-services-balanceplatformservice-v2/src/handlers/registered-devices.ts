import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        paymentInstrumentId: v.string(),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/registeredDevices', sValidator('json', RegisterSCARequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator('json', AssociationInitiateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', v.object({ deviceId: v.string() })),
    sValidator('json', AssociationFinaliseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registeredDevices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ paymentInstrumentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', RegisterSCARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
