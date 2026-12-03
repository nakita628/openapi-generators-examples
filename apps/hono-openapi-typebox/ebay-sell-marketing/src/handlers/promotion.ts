import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ItemsPagedCollectionSchema, PromotionsPagedCollectionSchema } from '../components'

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

export const promotionHandler = new Hono()
  .get(
    '/promotion',
    describeRoute({
      description:
        "This method returns a list of a seller's undeleted promotions. <p>The call returns up to 200 currently-available promotions on the specified marketplace. While the response body does not include the promotion's <b>discountRules</b> or <b>inventoryCriterion</b> containers, it does include the <b>promotionHref</b> (which you can use to retrieve the complete details of the promotion).</p>  <p>Use query parameters to sort and filter the results by the number of promotions to return, the promotion state or type, and the eBay marketplace. You can also supply keywords to limit the response to the promotions that contain that keywords in the title of the promotion.</p> <p><b>Maximum returned:</b> 200</p>",
      operationId: 'getPromotions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PromotionsPagedCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38211': {
                category: 'REQUEST',
                description:
                  'The offset value must be an integer value greater than or equal to zero.',
                domain: 'API_MARKETING',
              },
              '38212': {
                category: 'REQUEST',
                description:
                  'The sort value was not valid. For the valid values, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38213': {
                category: 'REQUEST',
                description:
                  'You can query a limit of between 0 and 200 promotion records at a time. Update the request and resubmit the call.',
                domain: 'API_MARKETING',
              },
              '38240': {
                category: 'REQUEST',
                description:
                  "Invalid input for the 'promotionStatus' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345141': {
                category: 'REQUEST',
                description:
                  "Invalid input for the 'promotionType' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, contact the eBay Developers Program for support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['promotion'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String()),
          marketplace_id: Type.String(),
          offset: Type.Optional(Type.String()),
          promotion_status: Type.Optional(Type.String()),
          promotion_type: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/promotion/:promotion_id/get_listing_set',
    describeRoute({
      description:
        'This method returns the set of listings associated with the <b>promotion_id</b> specified in the path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.  <p>The listing details are returned in a paginated set and you can control and results returned using the following query parameters: <b>limit</b>, <b>offset</b>, <b>q</b>, <b>sort</b>, and <b>status</b>.</p>  <ul><li><b>Maximum associated listings returned:</b> 200</li>  <li><b>Default number of listings returned:</b> 200</li></ul>',
      operationId: 'getListingSet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemsPagedCollectionSchema)),
            },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '345062': {
                category: 'REQUEST',
                description:
                  'Sort is not supported for this promotion type. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345068': {
                category: 'REQUEST',
                description:
                  "The value of the 'Status' parameter is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345069': {
                category: 'REQUEST',
                description:
                  "The 'Status' parameter is only supported for itemPriceMarkdownPromotions. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38203': {
                category: 'REQUEST',
                description: 'Resource not found. Check the ID and try the call again.',
                domain: 'API_MARKETING',
              },
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38211': {
                category: 'REQUEST',
                description:
                  'The offset value must be an integer value greater than or equal to zero.',
                domain: 'API_MARKETING',
              },
              '38212': {
                category: 'REQUEST',
                description:
                  'The sort value was not valid. For the valid values, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38213': {
                category: 'REQUEST',
                description:
                  'You can query a limit of between 0 and 200 promotion records at a time. Update the request and resubmit the call.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, contact the eBay Developers Program for support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['promotion'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/pause',
    describeRoute({
      description:
        'This method pauses a currently-active (RUNNING) threshold promotion and changes the state of the promotion from <code>RUNNING</code> to <code>PAUSED</code>. Pausing a promotion makes the promotion temporarily unavailable to buyers and any currently-incomplete transactions will not receive the promotional offer until the promotion is resumed. Also, promotion teasers are not displayed when a promotion is paused.  <br><br>Pass the ID of the promotion you want to pause using the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of the seller\'s promotions. <br><br><b>Note:</b> You can only pause threshold promotions (you cannot pause markdown promotions).',
      operationId: 'pausePromotion',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38203': {
                category: 'REQUEST',
                description: 'Resource not found. Check the ID and try the call again.',
                domain: 'API_MARKETING',
              },
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38214': {
                category: 'REQUEST',
                description: 'A promotion can only be paused if it is scheduled or running.',
                domain: 'API_MARKETING',
              },
              '345077': {
                category: 'REQUEST',
                description: 'You cannot update a promotion that was not created through the API.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, contact the eBay Developers Program for support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['promotion'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotion/:promotion_id/resume',
    describeRoute({
      description:
        'This method restarts a threshold promotion that was previously paused and changes the state of the promotion from <code>PAUSED</code> to <code>RUNNING</code>. Only promotions that have been previously paused can be resumed. Resuming a promotion reinstates the promotional teasers and any transactions that were in motion before the promotion was paused will again be eligible for the promotion.  <br><br>Pass the ID of the promotion you want to resume using the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of the seller\'s promotions.',
      operationId: 'resumePromotion',
      responses: {
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38203': {
                category: 'REQUEST',
                description: 'Resource not found. Check the ID and try the call again.',
                domain: 'API_MARKETING',
              },
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38209': {
                category: 'REQUEST',
                description:
                  'You cannot resume a promotion that is not paused or has already ended.',
                domain: 'API_MARKETING',
              },
              '345077': {
                category: 'REQUEST',
                description: 'You cannot update a promotion that was not created through the API.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, contact the eBay Developers Program for support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['promotion'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
