import { Elysia, t } from 'elysia'
import {
  DropsEntitlementSchema,
  DropsEntitlementUpdatedSchema,
  GetDropsEntitlementsResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
} from '../../components/schemas'
import { EntitlementsModel } from './model'

export const entitlements = new Elysia()
  .model({
    DropsEntitlement: DropsEntitlementSchema,
    DropsEntitlementUpdated: DropsEntitlementUpdatedSchema,
    GetDropsEntitlementsResponse: GetDropsEntitlementsResponseSchema,
    UpdateDropsEntitlementsBody: UpdateDropsEntitlementsBodySchema,
    UpdateDropsEntitlementsResponse: UpdateDropsEntitlementsResponseSchema,
  })
  .get('/entitlements/drops', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitlementsModel.getDropsEntitlementsQuery,
    response: {
      200: 'GetDropsEntitlementsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entitlements'],
      summary:
        'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.',
      description:
        'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.\n\n**NOTE:** Entitlements returned in the response body data are not guaranteed to be sorted by any field returned by the API. To retrieve **CLAIMED** or **FULFILLED** entitlements, use the `fulfillment_status` query parameter to filter results. To retrieve entitlements for a specific game, use the `game_id` query parameter to filter results.\n\nThe following table identifies the request parameters that you may specify based on the type of access token used.\n\n| Access token type | Parameter | Description |\n| - | - | - |\n| App | None | If you don’t specify request parameters, the request returns all entitlements that your organization owns. |\n| App | user_id | The request returns all entitlements for any game that the organization granted to the specified user. |\n| App | user_id, game_id | The request returns all entitlements that the specified game granted to the specified user. |\n| App | game_id | The request returns all entitlements that the specified game granted to all entitled users. |\n| User | None | If you don’t specify request parameters, the request returns all entitlements for any game that the organization granted to the user identified in the access token. |\n| User | user_id | Invalid. |\n| User | user_id, game_id | Invalid. |\n| User | game_id | The request returns all entitlements that the specified game granted to the user identified in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
      operationId: 'get-drops-entitlements',
      security: [{ twitch_auth: [] }],
    },
  })
  .patch('/entitlements/drops', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateDropsEntitlementsBody',
    response: {
      200: 'UpdateDropsEntitlementsResponse',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entitlements'],
      summary: 'Updates the Drop entitlement’s fulfillment status.',
      description:
        'Updates the Drop entitlement’s fulfillment status.\n\nThe following table identifies which entitlements are updated based on the type of access token used.\n\n| Access token type | Data that’s updated |\n| - | - |\n| App | Updates all entitlements with benefits owned by the organization in the access token. |\n| User | Updates all entitlements owned by the user in the access token and where the benefits are owned by the organization in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
      operationId: 'update-drops-entitlements',
      security: [{ twitch_auth: [] }],
    },
  })
