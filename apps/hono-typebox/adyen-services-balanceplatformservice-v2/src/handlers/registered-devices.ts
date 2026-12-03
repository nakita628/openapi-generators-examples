import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AssociationFinaliseRequestSchema,
  AssociationInitiateRequestSchema,
  RegisterSCARequestSchema,
} from '../components'

export const registeredDevicesHandler = new Hono()
  .get(
    '/registeredDevices',
    tbValidator(
      'query',
      Type.Object({
        paymentInstrumentId: Type.String(),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/registeredDevices', tbValidator('json', RegisterSCARequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/registeredDevices/:deviceId/associations',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator('json', AssociationInitiateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:deviceId/associations',
    tbValidator('param', Type.Object({ deviceId: Type.String() })),
    tbValidator('json', AssociationFinaliseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registeredDevices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ paymentInstrumentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', RegisterSCARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
