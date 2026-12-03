import { Elysia, t } from 'elysia'
import { AmountSchema, SellingLimitSchema, SellingPrivilegesSchema } from '../../components/schemas'
import { PrivilegeModel } from './model'

export const privilege = new Elysia()
  .model({
    Amount: AmountSchema,
    SellingLimit: SellingLimitSchema,
    SellingPrivileges: SellingPrivilegesSchema,
  })
  .get('/privilege', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SellingPrivileges', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['privilege'],
      description:
        "This method retrieves the seller's current set of privileges, including whether or not the seller's eBay registration has been completed, as well as the details of their site-wide <b>sellingLimt</b> (the amount and quantity they can sell on a given day).",
      operationId: 'getPrivileges',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.account',
            'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
          ],
        },
      ],
    },
  })
