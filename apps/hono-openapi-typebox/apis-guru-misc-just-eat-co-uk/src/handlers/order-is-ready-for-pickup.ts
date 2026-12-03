import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ReadyForPickupSchema } from '../components'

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

export const orderIsReadyForPickupHandler = new Hono().put(
  '/order-is-ready-for-pickup',
  describeRoute({
    description:
      '<p>The "Ready for pickup" event lets the delivery partner know that the food has been cooked and is now ready for collection up from the restaurant.</p><p>When this event is received, it is important that you let your driver know that the order should now be collected from inside the restaurant. For example, this driver notification could take the form of an in-app notification or an SMS message.</p><p>This communication is needed to support restaurants who are unable to accommodate drivers inside their premises, as it allows restaurants to notify drivers waiting outside that they should come inside to collect their order.</p><p>NB&semi; This event can be sent by the restaurant at any point after the order is accepted by the restaurant (for instance, this event may be sent before the driver has arrived at the restaurant).</p>',
    responses: {
      '200': {
        description:
          'Upon successful receipt of the event, delivery partners should return a 200 HTTP status code indicating acknowledgement of transmission.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  Details: Type.Optional(Type.String()),
                  Message: Type.Optional(Type.String()),
                  OrderId: Type.Optional(Type.String()),
                  Timestamp: Type.Optional(Type.String({ format: 'date-time' })),
                }),
              ),
            ),
          },
        },
        description:
          'In the unlikely case of unknown errors, JUST EAT will log a raw response. If possible, the response should have the following format',
      },
    },
    summary: 'Order ready for pickup',
    tags: ['Order Delivery Webhooks', 'publicly-accessible'],
  }),
  validator('json', toStandardSchemaV1(ReadyForPickupSchema)),
  (c) => { throw new Error('Not implemented') },
)
