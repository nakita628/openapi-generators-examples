import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Slave address (primary or secondary)')

export type Address = typeof AddressSchema.infer

export const BaudrateSchema = type('300 | 600 | 1200 | 2400 | 4800 | 9600').describe(
  'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
)

export type Baudrate = typeof BaudrateSchema.infer

export const DeviceSchema = type('string').describe(
  'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
)

export type Device = typeof DeviceSchema.infer

export const HatSchema = type({
  'product?': type('string').describe('Product'),
  'productId?': type('string').describe('Product ID'),
  'productVer?': type('string').describe('Product Version'),
  'uuid?': type('string').describe('Hat UUID'),
  'vendor?': type('string').describe('Hat Vendor'),
}).describe('Raspberry Pi Hat Information')

export type Hat = typeof HatSchema.infer

export const MaxframesSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 250',
).describe('Max frames to listen for')

export type Maxframes = typeof MaxframesSchema.infer

export const MbusDataSchema = type('string').describe('M-Bus device data as an XML document')

export type MbusData = typeof MbusDataSchema.infer

export const SlavesSchema = type('string').describe('Output of libmbus scan command')

export type Slaves = typeof SlavesSchema.infer

export const TextErrorSchema = type('string').describe('Some error text')

export type TextError = typeof TextErrorSchema.infer

export const YamlSchema = type('string').describe('A YAML file')

export type Yaml = typeof YamlSchema.infer

export const getMbusApiHandler = defineHandler({})

export const postMbusGetDeviceBaudrateAddressHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postMbusGetMultiDeviceBaudrateAddressMaxframesHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getMbusHatHandler = defineHandler({
  response: { '~standard': HatSchema['~standard'] },
})

export const postMbusHatOffHandler = defineHandler({})

export const postMbusHatOnHandler = defineHandler({})

export const postMbusScanDeviceBaudrateHandler = defineHandler({
  param: {
    '~standard': type({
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
    })['~standard'],
  },
})
