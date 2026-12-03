import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16, {
    expected: 'a string of at most 16 characters',
  }),
).annotate({ description: 'Slave address (primary or secondary)', jsonSchemaExamples: ['48'] })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const BaudrateSchema = Schema.Literals([300, 600, 1200, 2400, 4800, 9600]).annotate({
  description:
    'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
  jsonSchemaExamples: [2400],
})

export type Baudrate = Schema.Schema.Type<typeof BaudrateSchema>

export const DeviceSchema = Schema.String.annotate({
  description:
    'The device the M-Bus is connected to - /dev/ is prepended to {device} by M-Bus HTTPD',
  jsonSchemaExamples: ['ttyAMA0'],
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const HatSchema = Schema.Struct({
  product: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product', jsonSchemaExamples: ['M-Bus Master'] }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product ID', jsonSchemaExamples: [1] }),
  ),
  productVer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Product Version', jsonSchemaExamples: [2] }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hat UUID',
      jsonSchemaExamples: ['148fa981-a33b-a07a-a13f-a2405d08e0fe'],
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hat Vendor', jsonSchemaExamples: ['packom.net'] }),
  ),
}).annotate({
  description: 'Raspberry Pi Hat Information',
  jsonSchemaExamples: [{ addr: 30, enabled: true, index: 1 }],
})

export type Hat = Schema.Schema.Type<typeof HatSchema>

export const MaxframesSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(250),
).annotate({ description: 'Max frames to listen for', jsonSchemaExamples: [16] })

export type Maxframes = Schema.Schema.Type<typeof MaxframesSchema>

export const MbusDataSchema = Schema.String.annotate({
  description: 'M-Bus device data as an XML document',
  jsonSchemaExamples: ['<?xml version="1.0" encoding="UTF-8"?>...'],
})

export type MbusData = Schema.Schema.Type<typeof MbusDataSchema>

export const SlavesSchema = Schema.String.annotate({
  description: 'Output of libmbus scan command',
  jsonSchemaExamples: ['Found a M-Bus device at address 1'],
})

export type Slaves = Schema.Schema.Type<typeof SlavesSchema>

export const TextErrorSchema = Schema.String.annotate({
  description: 'Some error text',
  jsonSchemaExamples: ['Device /dev/{device} does not exist'],
})

export type TextError = Schema.Schema.Type<typeof TextErrorSchema>

export const YamlSchema = Schema.String.annotate({
  description: 'A YAML file',
  jsonSchemaExamples: ['A YAML file'],
})

export type Yaml = Schema.Schema.Type<typeof YamlSchema>

export const getMbusApiHandler = defineHandler({})

export const postMbusGetDeviceBaudrateAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      device: DeviceSchema,
      baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
        .annotate({
          description:
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          jsonSchemaExamples: [2400],
        }),
      address: AddressSchema,
    }),
  ),
})

export const postMbusGetMultiDeviceBaudrateAddressMaxframesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      device: DeviceSchema,
      baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
        .annotate({
          description:
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          jsonSchemaExamples: [2400],
        }),
      address: AddressSchema,
      maxframes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(250))
        .annotate({ description: 'Max frames to listen for', jsonSchemaExamples: [16] }),
    }),
  ),
})

export const getMbusHatHandler = defineHandler({ response: Schema.toStandardSchemaV1(HatSchema) })

export const postMbusHatOffHandler = defineHandler({})

export const postMbusHatOnHandler = defineHandler({})

export const postMbusScanDeviceBaudrateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      device: DeviceSchema,
      baudrate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([300, 600, 1200, 2400, 4800, 9600])))
        .annotate({
          description:
            'Baudrate to use for the communication - valid values 300, 600, 1200, 2400, 4800, 9600',
          jsonSchemaExamples: [2400],
        }),
    }),
  ),
})
