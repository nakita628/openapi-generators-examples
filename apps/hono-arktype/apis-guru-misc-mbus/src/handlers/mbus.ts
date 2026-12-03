import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AddressSchema, DeviceSchema } from '../components'

export const mbusHandler = new Hono()
  .get('/mbus/api', (c) => { throw new Error('Not implemented') })
  .post(
    '/mbus/get/:device/:baudrate/:address',
    sValidator(
      'param',
      type({
        device: DeviceSchema,
        baudrate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('300 | 600 | 1200 | 2400 | 4800 | 9600')
          .describe(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
        address: AddressSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/getMulti/:device/:baudrate/:address/:maxframes',
    sValidator(
      'param',
      type({
        device: DeviceSchema,
        baudrate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('300 | 600 | 1200 | 2400 | 4800 | 9600')
          .describe(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
        address: AddressSchema,
        maxframes: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 250',
          )
          .describe('Max frames to listen for'),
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
      type({
        device: DeviceSchema,
        baudrate: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('300 | 600 | 1200 | 2400 | 4800 | 9600')
          .describe(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
