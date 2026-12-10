import * as z from 'zod'

export const YamlSchema = z
  .string()
  .meta({ description: 'A YAML file', examples: ['A YAML file'] })
  .meta({ ref: 'yaml' })

export type Yaml = z.infer<typeof YamlSchema>

export const TextErrorSchema = z
  .string()
  .meta({ description: 'Some error text', examples: ['Device /dev/{device} does not exist'] })
  .meta({ ref: 'textError' })

export type TextError = z.infer<typeof TextErrorSchema>

export const DeviceSchema = z
  .string()
  .meta({
    description:
      'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
    examples: ['ttyAMA0'],
  })
  .meta({ ref: 'device' })

export type Device = z.infer<typeof DeviceSchema>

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
  .meta({ ref: 'baudrate' })

export type Baudrate = z.infer<typeof BaudrateSchema>

export const SlavesSchema = z
  .string()
  .meta({
    description: 'Output of libmbus scan command',
    examples: ['Found a M-Bus device at address 1'],
  })
  .meta({ ref: 'slaves' })

export type Slaves = z.infer<typeof SlavesSchema>

export const MbusDataSchema = z
  .string()
  .meta({
    description: 'M-Bus device data as an XML document',
    examples: ['<?xml version="1.0" encoding="UTF-8"?>...'],
  })
  .meta({ ref: 'mbusData' })

export type MbusData = z.infer<typeof MbusDataSchema>

export const AddressSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Slave address (primary or secondary)', examples: ['48'] })
  .meta({ ref: 'address' })

export type Address = z.infer<typeof AddressSchema>

export const MaxframesSchema = z
  .int32()
  .min(1)
  .max(250)
  .meta({ description: 'Max frames to listen for', examples: [16] })
  .meta({ ref: 'maxframes' })

export type Maxframes = z.infer<typeof MaxframesSchema>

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
    examples: [{ index: 1, addr: 30, enabled: true }],
  })
  .meta({ ref: 'hat' })

export type Hat = z.infer<typeof HatSchema>
