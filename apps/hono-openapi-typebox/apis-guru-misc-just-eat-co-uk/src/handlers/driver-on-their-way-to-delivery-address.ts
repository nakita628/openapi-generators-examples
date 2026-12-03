import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DriverStatusSchema } from '../components'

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

export const driverOnTheirWayToDeliveryAddressHandler = new Hono().put(
  '/driver-on-their-way-to-delivery-address',
  describeRoute({
    description: 'Driver on their way to delivery address',
    responses: { '200': { description: 'OK' } },
    summary: 'Driver on their way to delivery address',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', toStandardSchemaV1(DriverStatusSchema)),
  (c) => { throw new Error('Not implemented') },
)
