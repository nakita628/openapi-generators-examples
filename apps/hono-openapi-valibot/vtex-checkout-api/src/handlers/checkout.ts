import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const checkoutHandler = new Hono().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  describeRoute({
    deprecated: false,
    description:
      'This call removes all user information, making a cart anonymous while leaving the items.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information about it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nThis call works by creating a new orderForm, setting a new cookie, and returning a redirect 302 to the cart URL (`/checkout/#/orderform`).',
    operationId: 'Removeallpersonaldata',
    responses: {
      '200': {
        content: { 'text/plain': { example: {}, schema: resolver(v.object({})) } },
        description: 'OK',
      },
    },
    security: [],
    summary: 'Remove all personal data',
    tags: ['Shopping cart'],
  }),
  validator(
    'param',
    v.object({ orderFormId: v.optional(v.string(), 'ede846222cd44046ba6c638442c3505a') }),
  ),
  validator(
    'header',
    v.object({
      'content-type': v.optional(v.string(), 'application/json'),
      accept: v.optional(v.string(), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
