import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { SellingPrivilegesSchema } from '../components'

export const privilegeHandler = new Hono().get(
  '/privilege',
  describeRoute({
    description:
      "This method retrieves the seller's current set of privileges, including whether or not the seller's eBay registration has been completed, as well as the details of their site-wide <b>sellingLimt</b> (the amount and quantity they can sell on a given day).",
    operationId: 'getPrivileges',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SellingPrivilegesSchema)),
          },
        },
        description: 'Success',
      },
      '400': { description: 'Bad Request' },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '20500': {
              category: 'APPLICATION',
              description: 'System error.',
              domain: 'API_ACCOUNT',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.account',
          'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
        ],
      },
    ],
    tags: ['privilege'],
  }),
  (c) => { throw new Error('Not implemented') },
)
