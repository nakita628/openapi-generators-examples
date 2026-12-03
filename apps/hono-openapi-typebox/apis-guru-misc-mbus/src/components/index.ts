import { Type, type Static } from 'typebox'

export const AddressSchema = Type.String({
  ref: 'address',
  minLength: 1,
  maxLength: 16,
  description: 'Slave address (primary or secondary)',
  examples: ['48'],
})

export type Address = Static<typeof AddressSchema>

export const BaudrateSchema = Type.Union(
  [
    Type.Literal(300),
    Type.Literal(600),
    Type.Literal(1200),
    Type.Literal(2400),
    Type.Literal(4800),
    Type.Literal(9600),
  ],
  {
    ref: 'baudrate',
    description:
      'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
    examples: [2400],
  },
)

export type Baudrate = Static<typeof BaudrateSchema>

export const DeviceSchema = Type.String({
  ref: 'device',
  description:
    'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
  examples: ['ttyAMA0'],
})

export type Device = Static<typeof DeviceSchema>

export const HatSchema = Type.Object(
  {
    product: Type.Optional(Type.String({ description: 'Product', examples: ['M-Bus Master'] })),
    productId: Type.Optional(Type.String({ description: 'Product ID', examples: [1] })),
    productVer: Type.Optional(Type.String({ description: 'Product Version', examples: [2] })),
    uuid: Type.Optional(
      Type.String({ description: 'Hat UUID', examples: ['148fa981-a33b-a07a-a13f-a2405d08e0fe'] }),
    ),
    vendor: Type.Optional(Type.String({ description: 'Hat Vendor', examples: ['packom.net'] })),
  },
  {
    ref: 'hat',
    description: 'Raspberry Pi Hat Information',
    examples: [{ addr: 30, enabled: true, index: 1 }],
  },
)

export type Hat = Static<typeof HatSchema>

export const MaxframesSchema = Type.Integer({
  ref: 'maxframes',
  minimum: 1,
  maximum: 250,
  description: 'Max frames to listen for',
  examples: [16],
})

export type Maxframes = Static<typeof MaxframesSchema>

export const MbusDataSchema = Type.String({
  ref: 'mbusData',
  description: 'M-Bus device data as an XML document',
  examples: ['<?xml version="1.0" encoding="UTF-8"?>...'],
})

export type MbusData = Static<typeof MbusDataSchema>

export const SlavesSchema = Type.String({
  ref: 'slaves',
  description: 'Output of libmbus scan command',
  examples: ['Found a M-Bus device at address 1'],
})

export type Slaves = Static<typeof SlavesSchema>

export const TextErrorSchema = Type.String({
  ref: 'textError',
  description: 'Some error text',
  examples: ['Device /dev/{device} does not exist'],
})

export type TextError = Static<typeof TextErrorSchema>

export const YamlSchema = Type.String({
  ref: 'yaml',
  description: 'A YAML file',
  examples: ['A YAML file'],
})

export type Yaml = Static<typeof YamlSchema>
