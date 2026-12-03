import { type } from 'arktype'

export const AddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Slave address (primary or secondary)')

export type AddressSchema = typeof AddressSchema.infer

export const BaudrateSchema = type('300 | 600 | 1200 | 2400 | 4800 | 9600').describe(
  'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
)

export type BaudrateSchema = typeof BaudrateSchema.infer

export const DeviceSchema = type('string').describe(
  'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
)

export type DeviceSchema = typeof DeviceSchema.infer

export const HatSchema = type({
  'product?': type('string').describe('Product'),
  'productId?': type('string').describe('Product ID'),
  'productVer?': type('string').describe('Product Version'),
  'uuid?': type('string').describe('Hat UUID'),
  'vendor?': type('string').describe('Hat Vendor'),
}).describe('Raspberry Pi Hat Information')

export type HatSchema = typeof HatSchema.infer

export const MaxframesSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 250',
).describe('Max frames to listen for')

export type MaxframesSchema = typeof MaxframesSchema.infer

export const MbusDataSchema = type('string').describe('M-Bus device data as an XML document')

export type MbusDataSchema = typeof MbusDataSchema.infer

export const SlavesSchema = type('string').describe('Output of libmbus scan command')

export type SlavesSchema = typeof SlavesSchema.infer

export const TextErrorSchema = type('string').describe('Some error text')

export type TextErrorSchema = typeof TextErrorSchema.infer

export const YamlSchema = type('string').describe('A YAML file')

export type YamlSchema = typeof YamlSchema.infer
