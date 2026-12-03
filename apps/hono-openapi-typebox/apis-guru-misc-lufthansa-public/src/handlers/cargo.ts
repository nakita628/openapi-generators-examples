import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const cargoHandler = new Hono()
  .get(
    '/cargo/getRoute/:origin-:destination/:fromDate/:productCode',
    describeRoute({
      description:
        'Retrieve a list of all possible flights (both direct and connecting) between two airports on a given date. Routes are available for today and up to days in the future.',
      operationId: 'CargoGetRouteFromDateProductCodeByOriginAndDestinationGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Retrieve all flights',
      tags: ['Cargo'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          origin: Type.String(),
          destination: Type.String(),
          fromDate: Type.String(),
          productCode: Type.Union([
            Type.Literal('FAN'),
            Type.Literal('FCO'),
            Type.Literal('FCP'),
            Type.Literal('FDG'),
            Type.Literal('FTF'),
            Type.Literal('FUN'),
            Type.Literal('FWN'),
            Type.Literal('YCO'),
            Type.Literal('YCP'),
            Type.Literal('YDG'),
            Type.Literal('YNB'),
            Type.Literal('YNZ'),
            Type.Literal('YTF'),
            Type.Literal('YUN'),
            Type.Literal('ZXB'),
            Type.Literal('ZXF'),
            Type.Literal('ZXR'),
          ]),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cargo/shipmentTracking/:aWBPrefix-:aWBNumber',
    describeRoute({
      description:
        'With this tracking service you can easily retrieve your shipment or flight status information.',
      operationId: 'CargoShipmentTrackingByAWBPrefixAndAWBNumberGet',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Shipment Tracking',
      tags: ['Cargo'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ aWBPrefix: Type.String(), aWBNumber: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
