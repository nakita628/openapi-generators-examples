import { Elysia, t } from 'elysia'
import { CheckoutModel } from './model'

export const checkout = new Elysia().get(
  '/checkout/changeToAnonymousUser/:orderFormId',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: CheckoutModel.RemoveallpersonaldataParams,
    headers: CheckoutModel.RemoveallpersonaldataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Shopping cart'],
      summary: 'Remove all personal data',
      description:
        'This call removes all user information, making a cart anonymous while leaving the items.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information about it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nThis call works by creating a new orderForm, setting a new cookie, and returning a redirect 302 to the cart URL (`/checkout/#/orderform`).',
      operationId: 'Removeallpersonaldata',
    },
  },
)
