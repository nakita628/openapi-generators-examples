import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AddressSchema, DeviceSchema } from '../components'

export const mbusHandler = new Hono()
  .get('/mbus/api', (c) => { throw new Error('Not implemented') })
  .post(
    '/mbus/get/:device/:baudrate/:address',
    sValidator(
      'param',
      z.object({
        device: DeviceSchema,
        baudrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(300),
              z.literal(600),
              z.literal(1200),
              z.literal(2400),
              z.literal(4800),
              z.literal(9600),
            ]),
          )
          .meta({
            description:
              'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
            examples: [2400],
          }),
        address: AddressSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/getMulti/:device/:baudrate/:address/:maxframes',
    sValidator(
      'param',
      z.object({
        device: DeviceSchema,
        baudrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(300),
              z.literal(600),
              z.literal(1200),
              z.literal(2400),
              z.literal(4800),
              z.literal(9600),
            ]),
          )
          .meta({
            description:
              'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
            examples: [2400],
          }),
        address: AddressSchema,
        maxframes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(250),
          )
          .meta({ description: 'Max frames to listen for', examples: [16] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mbus/hat', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/off', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/on', (c) => { throw new Error('Not implemented') })
  .post(
    '/mbus/scan/:device/:baudrate',
    sValidator(
      'param',
      z.object({
        device: DeviceSchema,
        baudrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(300),
              z.literal(600),
              z.literal(1200),
              z.literal(2400),
              z.literal(4800),
              z.literal(9600),
            ]),
          )
          .meta({
            description:
              'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
            examples: [2400],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
