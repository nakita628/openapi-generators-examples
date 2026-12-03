import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Slave address (primary or secondary)', examples: ['48'] })

export type Address = z.infer<typeof AddressSchema>

export const BaudrateSchema = z
  .union([
    z.literal(300),
    z.literal(600),
    z.literal(1200),
    z.literal(2400),
    z.literal(4800),
    z.literal(9600),
  ])
  .meta({
    description:
      'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
    examples: [2400],
  })

export type Baudrate = z.infer<typeof BaudrateSchema>

export const DeviceSchema = z
  .string()
  .meta({
    description:
      'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
    examples: ['ttyAMA0'],
  })

export type Device = z.infer<typeof DeviceSchema>

export const HatSchema = z
  .object({
    product: z
      .string()
      .meta({ description: 'Product', examples: ['M-Bus Master'] })
      .exactOptional(),
    productId: z
      .string()
      .meta({ description: 'Product ID', examples: [1] })
      .exactOptional(),
    productVer: z
      .string()
      .meta({ description: 'Product Version', examples: [2] })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'Hat UUID', examples: ['148fa981-a33b-a07a-a13f-a2405d08e0fe'] })
      .exactOptional(),
    vendor: z
      .string()
      .meta({ description: 'Hat Vendor', examples: ['packom.net'] })
      .exactOptional(),
  })
  .meta({
    description: 'Raspberry Pi Hat Information',
    examples: [{ addr: 30, enabled: true, index: 1 }],
  })

export type Hat = z.infer<typeof HatSchema>

export const MaxframesSchema = z
  .int32()
  .min(1)
  .max(250)
  .meta({ description: 'Max frames to listen for', examples: [16] })

export type Maxframes = z.infer<typeof MaxframesSchema>

export const MbusDataSchema = z
  .string()
  .meta({
    description: 'M-Bus device data as an XML document',
    examples: ['<?xml version="1.0" encoding="UTF-8"?>...'],
  })

export type MbusData = z.infer<typeof MbusDataSchema>

export const SlavesSchema = z
  .string()
  .meta({
    description: 'Output of libmbus scan command',
    examples: ['Found a M-Bus device at address 1'],
  })

export type Slaves = z.infer<typeof SlavesSchema>

export const TextErrorSchema = z
  .string()
  .meta({ description: 'Some error text', examples: ['Device /dev/{device} does not exist'] })

export type TextError = z.infer<typeof TextErrorSchema>

export const YamlSchema = z.string().meta({ description: 'A YAML file', examples: ['A YAML file'] })

export type Yaml = z.infer<typeof YamlSchema>

export const getMbusApiHandler = defineHandler({})

export const postMbusGetDeviceBaudrateAddressHandler = defineHandler({
  param: z.object({
    device: DeviceSchema,
    baudrate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const postMbusGetMultiDeviceBaudrateAddressMaxframesHandler = defineHandler({
  param: z.object({
    device: DeviceSchema,
    baudrate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(250),
      )
      .meta({ description: 'Max frames to listen for', examples: [16] }),
  }),
})

export const getMbusHatHandler = defineHandler({ response: HatSchema })

export const postMbusHatOffHandler = defineHandler({})

export const postMbusHatOnHandler = defineHandler({})

export const postMbusScanDeviceBaudrateHandler = defineHandler({
  param: z.object({
    device: DeviceSchema,
    baudrate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})
