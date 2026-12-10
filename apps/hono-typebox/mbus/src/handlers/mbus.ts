import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DeviceSchema, BaudrateSchema, AddressSchema } from '../components'

export const mbusHandler = new Hono()
  .get('/mbus/api', (c) => { throw new Error('Not implemented') })
  .get('/mbus/hat', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/on', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/off', (c) => { throw new Error('Not implemented') })
  .post(
    '/mbus/scan/:device/:baudrate',
    tbValidator('param', Type.Object({ device: DeviceSchema, baudrate: BaudrateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/get/:device/:baudrate/:address',
    tbValidator(
      'param',
      Type.Object({ device: DeviceSchema, baudrate: BaudrateSchema, address: AddressSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/getMulti/:device/:baudrate/:address/:maxframes',
    tbValidator(
      'param',
      Type.Object({
        device: DeviceSchema,
        baudrate: BaudrateSchema,
        address: AddressSchema,
        maxframes: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'Max frames to listen for',
                  examples: ['16'],
                  pattern: '^-?(?:0|[1-9]\\d*)$',
                }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 250,
            () => 'must be <= 250',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
