import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAttemptedDeliverySchema,
  ResolveAttemptedDeliveryRedeliverSchema,
} from '../components'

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

export const tenantHandler = new Hono()
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery',
    describeRoute({
      description:
        "If the customer hasn't answered the door to collect the order, then an attempted delivery event can be created using this endpoint.",
      responses: {
        '200': { description: 'OK' },
        '400': {
          description:
            'Bad Request - returned if providing invalid data such as an unacceptable reason code',
        },
        '401': {
          description: 'Unauthorized - consumer has not provided the necessary credentials',
        },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal server error' },
      },
      summary: 'Delivery Attempt Failed',
      tags: ['Attempted Delivery API', 'publicly-accessible'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ authorization: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateAttemptedDeliverySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    describeRoute({
      description:
        'If the customer responds, then you can trigger the redelivery of an order through this endpoint',
      responses: {
        '200': { description: 'OK' },
        '400': {
          description:
            'Bad Request - returned if providing invalid data such as an unacceptable reason code',
        },
        '401': {
          description: 'Unauthorized - consumer has not provided the necessary credentials',
        },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal server error' },
      },
      summary: 'Request Redelivery of the Order',
      tags: ['Attempted Delivery API', 'publicly-accessible'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ tenant: Type.String(), orderId: Type.String() })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ authorization: Type.String() }))),
    validator('json', toStandardSchemaV1(ResolveAttemptedDeliveryRedeliverSchema)),
    (c) => { throw new Error('Not implemented') },
  )
