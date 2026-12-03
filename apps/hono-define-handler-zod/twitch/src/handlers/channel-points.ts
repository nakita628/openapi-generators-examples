import { Hono } from 'hono'
import {
  getChannelPointsCustomRewardsHandler,
  postChannelPointsCustomRewardsHandler,
  deleteChannelPointsCustomRewardsHandler,
  patchChannelPointsCustomRewardsHandler,
  getChannelPointsCustomRewardsRedemptionsHandler,
  patchChannelPointsCustomRewardsRedemptionsHandler,
} from '../routes'

export const channelPointsHandler = new Hono()
  .get(
    '/channel_points/custom_rewards',
    getChannelPointsCustomRewardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channel_points/custom_rewards',
    postChannelPointsCustomRewardsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channel_points/custom_rewards',
    deleteChannelPointsCustomRewardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channel_points/custom_rewards',
    patchChannelPointsCustomRewardsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channel_points/custom_rewards/redemptions',
    getChannelPointsCustomRewardsRedemptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channel_points/custom_rewards/redemptions',
    patchChannelPointsCustomRewardsRedemptionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
