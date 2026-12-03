import { Elysia, t } from 'elysia'
import {
  CreateCustomRewardsBodySchema,
  CreateCustomRewardsResponseSchema,
  CustomRewardSchema,
  CustomRewardRedemptionSchema,
  GetCustomRewardRedemptionResponseSchema,
  GetCustomRewardResponseSchema,
  UpdateCustomRewardBodySchema,
  UpdateCustomRewardResponseSchema,
  UpdateRedemptionStatusBodySchema,
  UpdateRedemptionStatusResponseSchema,
} from '../../components/schemas'
import { ChannelPointsModel } from './model'

export const channelPoints = new Elysia()
  .model({
    CreateCustomRewardsBody: CreateCustomRewardsBodySchema,
    CreateCustomRewardsResponse: CreateCustomRewardsResponseSchema,
    CustomReward: CustomRewardSchema,
    CustomRewardRedemption: CustomRewardRedemptionSchema,
    GetCustomRewardRedemptionResponse: GetCustomRewardRedemptionResponseSchema,
    GetCustomRewardResponse: GetCustomRewardResponseSchema,
    UpdateCustomRewardBody: UpdateCustomRewardBodySchema,
    UpdateCustomRewardResponse: UpdateCustomRewardResponseSchema,
    UpdateRedemptionStatusBody: UpdateRedemptionStatusBodySchema,
    UpdateRedemptionStatusResponse: UpdateRedemptionStatusResponseSchema,
  })
  .get('/channel_points/custom_rewards', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelPointsModel.getCustomRewardQuery,
    response: {
      200: 'GetCustomRewardResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channel Points'],
      summary: 'Gets a list of custom rewards that the specified broadcaster created.',
      description:
        'Gets a list of custom rewards that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 rewards, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
      operationId: 'get-custom-reward',
      security: [{ twitch_auth: ['channel:read:redemptions', 'channel:manage:redemptions'] }],
    },
  })
  .post('/channel_points/custom_rewards', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChannelPointsModel.createCustomRewardsQuery,
    body: 'CreateCustomRewardsBody',
    response: {
      200: 'CreateCustomRewardsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channel Points'],
      summary: 'Creates a Custom Reward in the broadcaster’s channel.',
      description:
        'Creates a Custom Reward in the broadcaster’s channel. The maximum number of custom rewards per channel is 50, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      operationId: 'create-custom-rewards',
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    },
  })
  .delete('/channel_points/custom_rewards', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelPointsModel.deleteCustomRewardQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channel Points'],
      summary: 'Deletes a custom reward that the broadcaster created.',
      description:
        'Deletes a custom reward that the broadcaster created.\n\nThe app used to create the reward is the only app that may delete it. If the reward’s redemption status is UNFULFILLED at the time the reward is deleted, its redemption status is marked as FULFILLED.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      operationId: 'delete-custom-reward',
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    },
  })
  .patch('/channel_points/custom_rewards', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChannelPointsModel.updateCustomRewardQuery,
    body: 'UpdateCustomRewardBody',
    response: {
      200: 'UpdateCustomRewardResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channel Points'],
      summary: 'Updates a custom reward.',
      description:
        'Updates a custom reward. The app used to create the reward is the only app that may update the reward.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.\n\n__Request Body:__\n\nThe body of the request should contain only the fields you’re updating.',
      operationId: 'update-custom-reward',
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    },
  })
  .get('/channel_points/custom_rewards/redemptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChannelPointsModel.getCustomRewardRedemptionQuery,
    response: {
      200: 'GetCustomRewardRedemptionResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channel Points'],
      summary: 'Gets a list of redemptions for a custom reward.',
      description:
        'Gets a list of redemptions for the specified custom reward. The app used to create the reward is the only app that may get the redemptions.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
      operationId: 'get-custom-reward-redemption',
      security: [{ twitch_auth: ['channel:read:redemptions', 'channel:manage:redemptions'] }],
    },
  })
  .patch('/channel_points/custom_rewards/redemptions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ChannelPointsModel.updateRedemptionStatusQuery,
    body: 'UpdateRedemptionStatusBody',
    response: {
      200: 'UpdateRedemptionStatusResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Channel Points'],
      summary: 'Updates a redemption’s status.',
      description:
        'Updates a redemption’s status. You may update a redemption only if its status is UNFULFILLED. The app used to create the reward is the only app that may update the redemption.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      operationId: 'update-redemption-status',
      security: [{ twitch_auth: ['channel:manage:redemptions'] }],
    },
  })
