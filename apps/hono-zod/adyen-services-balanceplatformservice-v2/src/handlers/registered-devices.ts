import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        paymentInstrumentId: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/registeredDevices', sValidator('json', RegisterSCARequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator('json', AssociationInitiateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:deviceId/associations',
    sValidator('param', z.object({ deviceId: z.string() })),
    sValidator('json', AssociationFinaliseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registeredDevices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ paymentInstrumentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', RegisterSCARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
