import { Hono } from 'hono'
import {
  getUserEpisodesHandler,
  getUserEpisodesEpisodeIdHandler,
  putUserEpisodesEpisodeIdHandler,
  deleteUserEpisodesEpisodeIdHandler,
  getUserFollowsNetworksHandler,
  getUserFollowsNetworksNetworkIdHandler,
  putUserFollowsNetworksNetworkIdHandler,
  deleteUserFollowsNetworksNetworkIdHandler,
  getUserFollowsPeopleHandler,
  getUserFollowsPeoplePersonIdHandler,
  putUserFollowsPeoplePersonIdHandler,
  deleteUserFollowsPeoplePersonIdHandler,
  getUserFollowsShowsHandler,
  getUserFollowsShowsShowIdHandler,
  putUserFollowsShowsShowIdHandler,
  deleteUserFollowsShowsShowIdHandler,
  getUserFollowsWebchannelsHandler,
  getUserFollowsWebchannelsWebchannelIdHandler,
  putUserFollowsWebchannelsWebchannelIdHandler,
  deleteUserFollowsWebchannelsWebchannelIdHandler,
  getUserTagsHandler,
  postUserTagsHandler,
  deleteUserTagsTagIdHandler,
  patchUserTagsTagIdHandler,
  getUserTagsTagIdShowsHandler,
  putUserTagsTagIdShowsShowIdHandler,
  deleteUserTagsTagIdShowsShowIdHandler,
  getUserVotesEpisodesHandler,
  getUserVotesEpisodesEpisodeIdHandler,
  putUserVotesEpisodesEpisodeIdHandler,
  deleteUserVotesEpisodesEpisodeIdHandler,
  getUserVotesShowsHandler,
  getUserVotesShowsShowIdHandler,
  putUserVotesShowsShowIdHandler,
  deleteUserVotesShowsShowIdHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user/episodes',
    getUserEpisodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/episodes/:episode_id',
    getUserEpisodesEpisodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/episodes/:episode_id',
    putUserEpisodesEpisodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/episodes/:episode_id',
    deleteUserEpisodesEpisodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/networks',
    getUserFollowsNetworksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/networks/:network_id',
    getUserFollowsNetworksNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/follows/networks/:network_id',
    putUserFollowsNetworksNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/follows/networks/:network_id',
    deleteUserFollowsNetworksNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/people',
    getUserFollowsPeopleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/people/:person_id',
    getUserFollowsPeoplePersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/follows/people/:person_id',
    putUserFollowsPeoplePersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/follows/people/:person_id',
    deleteUserFollowsPeoplePersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/shows',
    getUserFollowsShowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/shows/:show_id',
    getUserFollowsShowsShowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/follows/shows/:show_id',
    putUserFollowsShowsShowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/follows/shows/:show_id',
    deleteUserFollowsShowsShowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/webchannels',
    getUserFollowsWebchannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/follows/webchannels/:webchannel_id',
    getUserFollowsWebchannelsWebchannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/follows/webchannels/:webchannel_id',
    putUserFollowsWebchannelsWebchannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/follows/webchannels/:webchannel_id',
    deleteUserFollowsWebchannelsWebchannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/tags',
    getUserTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user/tags',
    postUserTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/tags/:tag_id',
    deleteUserTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user/tags/:tag_id',
    patchUserTagsTagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/tags/:tag_id/shows',
    getUserTagsTagIdShowsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/tags/:tag_id/shows/:show_id',
    putUserTagsTagIdShowsShowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/tags/:tag_id/shows/:show_id',
    deleteUserTagsTagIdShowsShowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/votes/episodes',
    getUserVotesEpisodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/votes/episodes/:episode_id',
    getUserVotesEpisodesEpisodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/votes/episodes/:episode_id',
    putUserVotesEpisodesEpisodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/votes/episodes/:episode_id',
    deleteUserVotesEpisodesEpisodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/votes/shows',
    getUserVotesShowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/votes/shows/:show_id',
    getUserVotesShowsShowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/user/votes/shows/:show_id',
    putUserVotesShowsShowIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user/votes/shows/:show_id',
    deleteUserVotesShowsShowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
