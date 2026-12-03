import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OrderEligibleForRestaurantCompensationSchema } from '../components'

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

export const orderEligibleForRestaurantCompensationHandler = new Hono().post(
  '/order-eligible-for-restaurant-compensation',
  describeRoute({
    description:
      'This webhook will be invoked for every cancelled order and it will inform if the order is eligible for compensation.\n',
    responses: {
      '200': {
        description:
          'Respond with a 200 status code to indicate that you have received the notification.',
      },
    },
    summary: 'Order Eligible For Restaurant Compensation',
    tags: ['RestaurantQueries Webhooks', 'publicly-accessible'],
  }),
  validator('json', toStandardSchemaV1(OrderEligibleForRestaurantCompensationSchema)),
  (c) => { throw new Error('Not implemented') },
)
