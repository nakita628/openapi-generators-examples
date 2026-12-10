import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DeviceSchema, AddressSchema } from '../components'

export const mbusHandler = new Hono()
  .get('/mbus/api', (c) => { throw new Error('Not implemented') })
  .get('/mbus/hat', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/on', (c) => { throw new Error('Not implemented') })
  .post('/mbus/hat/off', (c) => { throw new Error('Not implemented') })
  .post(
    '/mbus/scan/:device/:baudrate',
    sValidator(
      'param',
      v.object({
        device: DeviceSchema,
        baudrate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              enum: [300, 600, 1200, 2400, 4800, 9600],
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              examples: [2400],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(300),
              v.literal(600),
              v.literal(1200),
              v.literal(2400),
              v.literal(4800),
              v.literal(9600),
            ]),
          ),
          v.description(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
          v.metadata({ examples: [2400] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mbus/get/:device/:baudrate/:address',
    sValidator(
      'param',
      v.object({
        device: DeviceSchema,
        baudrate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              enum: [300, 600, 1200, 2400, 4800, 9600],
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              examples: [2400],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(300),
              v.literal(600),
              v.literal(1200),
              v.literal(2400),
              v.literal(4800),
              v.literal(9600),
            ]),
          ),
          v.description(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
          v.metadata({ examples: [2400] }),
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
      v.object({
        device: DeviceSchema,
        baudrate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              enum: [300, 600, 1200, 2400, 4800, 9600],
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
              examples: [2400],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(300),
              v.literal(600),
              v.literal(1200),
              v.literal(2400),
              v.literal(4800),
              v.literal(9600),
            ]),
          ),
          v.description(
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          ),
          v.metadata({ examples: [2400] }),
        ),
        address: AddressSchema,
        maxframes: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: 1,
              maximum: 250,
              description: 'Max frames to listen for',
              examples: [16],
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(250),
          ),
          v.description('Max frames to listen for'),
          v.metadata({ examples: [16] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
