import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AdvancedAuctionItemsSchema,
  AdvancedAuctionItemsGetRequestSchema,
  AdvancedAuctionItemsSubmitRequestSchema,
  AdvancedAuctionProcessedItemsSchema,
  PinterestLibErrorSchema,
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

export const advancedAuctionHandler = new Hono()
  .post(
    '/advanced_auction/items/get',
    describeRoute({
      operationId: 'advanced_auction_items_get/post',
      summary: 'Get item bid options (POST)',
      description:
        'Get the bid options for a batch of retail catalog items.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdvancedAuctionItemsSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:read', 'catalogs:read'] }],
      tags: ['advanced_auction'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvancedAuctionItemsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced_auction/items/submit',
    describeRoute({
      operationId: 'advanced_auction_items_submit/post',
      summary: 'Operate on item level bid options',
      description:
        'This endpoint supports multiple operations on a set of one or more bid options (bid price and bid adjustments for targeting categories) for retail catalog items. These advanced auction settings are applied in campaigns using objective_type `CATALOG_SALES` and ad groups using bid_strategy_type `MAX_BID`.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/modify-items-in-batch/) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
      responses: {
        '200': {
          description: 'The request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdvancedAuctionProcessedItemsSchema)),
            },
          },
        },
        '206': {
          description: 'Successful',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdvancedAuctionProcessedItemsSchema)),
            },
          },
        },
        '400': {
          description: 'The request could not be understood by the server due to unexpected data.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '401': {
          description: 'Authentication is required and has either failed or not been provided.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '403': {
          description:
            'The request was valid, but the server is refusing action. The user might not have the necessary permissions for a resource.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '404': {
          description: 'The requested resource could not be found on this server.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '429': {
          description:
            'The user has sent too many requests in a given amount of time and is being rate limited.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        '500': {
          description:
            'The server encountered an unexpected condition that prevented it from fulfilling the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PinterestLibErrorSchema)) },
          },
        },
      },
      security: [{ pinterest_oauth2: ['ads:write', 'catalogs:read'] }],
      tags: ['advanced_auction'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdvancedAuctionItemsSubmitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
