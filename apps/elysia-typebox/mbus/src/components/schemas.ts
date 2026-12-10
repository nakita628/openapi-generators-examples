import { t } from 'elysia'

export const YamlSchema = t.String({ example: 'A YAML file', description: 'A YAML file' })

export const TextErrorSchema = t.String({
  example: 'Device /dev/{device} does not exist',
  description: 'Some error text',
})

export const DeviceSchema = t.String({
  example: 'ttyAMA0',
  description:
    'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
})

export const BaudrateSchema = t.UnionEnum([300, 600, 1200, 2400, 4800, 9600], {
  example: 2400,
  description:
    'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
  default: undefined,
})

export const SlavesSchema = t.String({
  example: 'Found a M-Bus device at address 1',
  description: 'Output of libmbus scan command',
})

export const MbusDataSchema = t.String({
  example: '<?xml version="1.0" encoding="UTF-8"?>...',
  description: 'M-Bus device data as an XML document',
})

export const AddressSchema = t.String({
  minLength: 1,
  maxLength: 16,
  example: '48',
  description: 'Slave address (primary or secondary)',
})

export const MaxframesSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 250,
  example: 16,
  description: 'Max frames to listen for',
})

export const HatSchema = t.Object(
  {
    product: t.Optional(t.String({ example: 'M-Bus Master', description: 'Product' })),
    productId: t.Optional(t.String({ example: 1, description: 'Product ID' })),
    productVer: t.Optional(t.String({ example: 2, description: 'Product Version' })),
    uuid: t.Optional(
      t.String({ example: '148fa981-a33b-a07a-a13f-a2405d08e0fe', description: 'Hat UUID' }),
    ),
    vendor: t.Optional(t.String({ example: 'packom.net', description: 'Hat Vendor' })),
  },
  { example: { index: 1, addr: 30, enabled: true }, description: 'Raspberry Pi Hat Information' },
)
