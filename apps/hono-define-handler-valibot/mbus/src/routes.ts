import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const YamlSchema = v.pipe(
  v.string(),
  v.description('A YAML file'),
  v.metadata({ examples: ['A YAML file'] }),
)

export type Yaml = v.InferOutput<typeof YamlSchema>

export const TextErrorSchema = v.pipe(
  v.string(),
  v.description('Some error text'),
  v.metadata({ examples: ['Device /dev/{device} does not exist'] }),
)

export type TextError = v.InferOutput<typeof TextErrorSchema>

export const DeviceSchema = v.pipe(
  v.string(),
  v.description(
    'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
  ),
  v.metadata({ examples: ['ttyAMA0'] }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const BaudrateSchema = v.pipe(
  v.union([
    v.literal(300),
    v.literal(600),
    v.literal(1200),
    v.literal(2400),
    v.literal(4800),
    v.literal(9600),
  ]),
  v.description(
    'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
  ),
  v.metadata({ examples: [2400] }),
)

export type Baudrate = v.InferOutput<typeof BaudrateSchema>

export const SlavesSchema = v.pipe(
  v.string(),
  v.description('Output of libmbus scan command'),
  v.metadata({ examples: ['Found a M-Bus device at address 1'] }),
)

export type Slaves = v.InferOutput<typeof SlavesSchema>

export const MbusDataSchema = v.pipe(
  v.string(),
  v.description('M-Bus device data as an XML document'),
  v.metadata({ examples: ['<?xml version="1.0" encoding="UTF-8"?>...'] }),
)

export type MbusData = v.InferOutput<typeof MbusDataSchema>

export const AddressSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description('Slave address (primary or secondary)'),
  v.metadata({ examples: ['48'] }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const MaxframesSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(1),
    v.maxValue(250),
  ),
  v.description('Max frames to listen for'),
  v.metadata({ examples: [16] }),
)

export type Maxframes = v.InferOutput<typeof MaxframesSchema>

export const HatSchema = v.pipe(
  v.partial(
    v.object({
      product: v.pipe(
        v.string(),
        v.description('Product'),
        v.metadata({ examples: ['M-Bus Master'] }),
      ),
      productId: v.pipe(v.string(), v.description('Product ID'), v.metadata({ examples: [1] })),
      productVer: v.pipe(
        v.string(),
        v.description('Product Version'),
        v.metadata({ examples: [2] }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('Hat UUID'),
        v.metadata({ examples: ['148fa981-a33b-a07a-a13f-a2405d08e0fe'] }),
      ),
      vendor: v.pipe(
        v.string(),
        v.description('Hat Vendor'),
        v.metadata({ examples: ['packom.net'] }),
      ),
    }),
  ),
  v.description('Raspberry Pi Hat Information'),
  v.metadata({ examples: [{ index: 1, addr: 30, enabled: true }] }),
)

export type Hat = v.InferOutput<typeof HatSchema>

export const getMbusApiHandler = defineHandler({})

export const getMbusHatHandler = defineHandler({ response: HatSchema })

export const postMbusHatOnHandler = defineHandler({})

export const postMbusHatOffHandler = defineHandler({})

export const postMbusScanDeviceBaudrateHandler = defineHandler({
  param: v.object({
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
})

export const postMbusGetDeviceBaudrateAddressHandler = defineHandler({
  param: v.object({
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
})

export const postMbusGetMultiDeviceBaudrateAddressMaxframesHandler = defineHandler({
  param: v.object({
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
})
