import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  describeRoute({
    deprecated: false,
    description:
      'This call removes all user information, making a cart anonymous while leaving the items.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information about it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nThis call works by creating a new orderForm, setting a new cookie, and returning a redirect 302 to the cart URL (`/checkout/#/orderform`).',
    operationId: 'Removeallpersonaldata',
    responses: {
      '200': {
        content: {
          'text/plain': {
            example: {},
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
          },
        },
        description: 'OK',
      },
    },
    security: [],
    summary: 'Remove all personal data',
    tags: ['Shopping cart'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        orderFormId: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('ede846222cd44046ba6c638442c3505a')),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
