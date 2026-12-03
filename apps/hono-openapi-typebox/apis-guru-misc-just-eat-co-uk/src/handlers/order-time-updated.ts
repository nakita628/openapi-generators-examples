import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OrderTimeUpdatedSchema } from '../components'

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

export const orderTimeUpdatedHandler = new Hono().post(
  '/order-time-updated',
  describeRoute({
    description:
      'Callback to notify recipients that there has been a change to the restaurant order times for a given day and service type',
    responses: { '200': { description: 'OK' } },
    summary: 'Order time updated',
    tags: ['Restaurant Webhooks', 'publicly-accessible'],
  }),
  validator('json', toStandardSchemaV1(OrderTimeUpdatedSchema)),
  (c) => { throw new Error('Not implemented') },
)
