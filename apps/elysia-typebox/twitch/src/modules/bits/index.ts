import { Elysia, t } from 'elysia'
import {
  BitsLeaderboardSchema,
  CheermoteSchema,
  CheermoteImageFormatSchema,
  CheermoteImageThemeSchema,
  CheermoteImagesSchema,
  ExtensionBitsProductSchema,
  GetBitsLeaderboardResponseSchema,
  GetCheermotesResponseSchema,
  GetCustomPowerUpResponseSchema,
  GetExtensionBitsProductsResponseSchema,
  UpdateExtensionBitsProductBodySchema,
  UpdateExtensionBitsProductResponseSchema,
} from '../../components/schemas'
import { BitsModel } from './model'

export const bits = new Elysia()
  .model({
    BitsLeaderboard: BitsLeaderboardSchema,
    Cheermote: CheermoteSchema,
    CheermoteImageFormat: CheermoteImageFormatSchema,
    CheermoteImageTheme: CheermoteImageThemeSchema,
    CheermoteImages: CheermoteImagesSchema,
    ExtensionBitsProduct: ExtensionBitsProductSchema,
    GetBitsLeaderboardResponse: GetBitsLeaderboardResponseSchema,
    GetCheermotesResponse: GetCheermotesResponseSchema,
    GetCustomPowerUpResponse: GetCustomPowerUpResponseSchema,
    GetExtensionBitsProductsResponse: GetExtensionBitsProductsResponseSchema,
    UpdateExtensionBitsProductBody: UpdateExtensionBitsProductBodySchema,
    UpdateExtensionBitsProductResponse: UpdateExtensionBitsProductResponseSchema,
  })
  .get('/bits/leaderboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: BitsModel.getBitsLeaderboardQuery,
    response: { 200: 'GetBitsLeaderboardResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Bits'],
      summary: 'Gets the Bits leaderboard for the authenticated broadcaster.',
      description:
        'Gets the Bits leaderboard for the authenticated broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
      operationId: 'get-bits-leaderboard',
      security: [{ twitch_auth: ['bits:read'] }],
    },
  })
  .get('/bits/cheermotes', ({ query }) => { throw new Error('Not implemented') }, {
    query: BitsModel.getCheermotesQuery,
    response: { 200: 'GetCheermotesResponse', 401: t.Void() },
    detail: {
      tags: ['Bits'],
      summary: 'Gets a list of Cheermotes that users can use to cheer Bits.',
      description:
        'Gets a list of Cheermotes that users can use to cheer Bits in any Bits-enabled channel’s chat room. Cheermotes are animated emotes that viewers can assign Bits to.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-cheermotes',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/bits/custom_power_ups', ({ query }) => { throw new Error('Not implemented') }, {
    query: BitsModel.getCustomPowerUpQuery,
    response: {
      200: 'GetCustomPowerUpResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Bits'],
      summary: 'NEW Gets a list of custom Power-ups that the specified broadcaster created.',
      description:
        'NEW Gets a list of custom Power-ups that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 custom Power-ups, which includes both enabled and disabled Power-ups.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
      operationId: 'get-custom-power-up',
      security: [{ twitch_auth: ['bits:read'] }],
    },
  })
  .get('/bits/extensions', ({ query }) => { throw new Error('Not implemented') }, {
    query: BitsModel.getExtensionBitsProductsQuery,
    response: { 200: 'GetExtensionBitsProductsResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Gets the list of Bits products that belongs to the extension.',
      description:
        'Gets the list of Bits products that belongs to the extension. The client ID in the app access token identifies the extension.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must be the extension’s client ID.',
      operationId: 'get-extension-bits-products',
      security: [{ twitch_auth: [] }],
    },
  })
  .put('/bits/extensions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateExtensionBitsProductBody',
    response: { 200: 'UpdateExtensionBitsProductResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Extensions'],
      summary: 'Adds or updates a Bits product that the extension created.',
      description:
        'Adds or updates a Bits product that the extension created. If the SKU doesn’t exist, the product is added. You may update all fields except the `sku` field.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must match the extension’s client ID.',
      operationId: 'update-extension-bits-product',
      security: [{ twitch_auth: [] }],
    },
  })
