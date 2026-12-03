import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const ordersHandler = new Hono()
  .get(
    '/orders/:order_id/feedback/buyer',
    describeRoute({
      description: "Feedback details for an order's buyer",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Feedback details for an order's buyer",
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ order_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/buyer',
    describeRoute({
      description: "Add feedback about an order's buyer",
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_feedback'] }],
      summary: "Add feedback about an order's buyer",
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ order_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order_id/feedback/seller',
    describeRoute({
      description: "Feedback details for an order's seller",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Feedback details for an order's seller",
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ order_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order_id/feedback/seller',
    describeRoute({
      description: "Add feedback about an order's seller",
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_feedback'] }],
      summary: "Add feedback about an order's seller",
      tags: ['orders'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ order_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
