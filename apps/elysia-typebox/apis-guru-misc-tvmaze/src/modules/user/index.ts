import { Elysia, t } from 'elysia'
import {
  EpisodeSchema,
  EpisodeVoteSchema,
  MarkTypeSchema,
  MarkedEpisodeSchema,
  NetworkSchema,
  NetworkFollowSchema,
  PersonSchema,
  PersonFollowSchema,
  ShowSchema,
  ShowFollowSchema,
  ShowVoteSchema,
  TagSchema,
  TagInstanceSchema,
  WebchannelSchema,
  WebchannelFollowSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    Episode: EpisodeSchema,
    EpisodeVote: EpisodeVoteSchema,
    MarkType: MarkTypeSchema,
    MarkedEpisode: MarkedEpisodeSchema,
    Network: NetworkSchema,
    NetworkFollow: NetworkFollowSchema,
    Person: PersonSchema,
    PersonFollow: PersonFollowSchema,
    Show: ShowSchema,
    ShowFollow: ShowFollowSchema,
    ShowVote: ShowVoteSchema,
    Tag: TagSchema,
    TagInstance: TagInstanceSchema,
    Webchannel: WebchannelSchema,
    WebchannelFollow: WebchannelFollowSchema,
  })
  .get('/user/episodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserEpisodesQuery,
    response: { 200: UserModel.getUserEpisodesResponse200 },
    detail: {
      tags: ['marked episodes'],
      summary: 'List the marked episodes',
      operationId: 'getUserEpisodes',
    },
  })
  .get('/user/episodes/:episode_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserEpisodesByEpisode_idParams,
    response: { 200: 'MarkedEpisode', 404: t.Void() },
    detail: {
      tags: ['marked episodes'],
      summary: 'Check if an episode is marked',
      operationId: 'getUserEpisodesByEpisode_id',
    },
  })
  .put('/user/episodes/:episode_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserEpisodesByEpisode_idParams,
    body: 'MarkedEpisode',
    response: { 200: 'MarkedEpisode', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['marked episodes'],
      summary: 'Mark an episode',
      description: 'Set `marked_at` to `NULL` or leave it out to use the current time.',
      operationId: 'putUserEpisodesByEpisode_id',
    },
  })
  .delete('/user/episodes/:episode_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserEpisodesByEpisode_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['marked episodes'],
      summary: 'Unmark an episode',
      operationId: 'deleteUserEpisodesByEpisode_id',
    },
  })
  .get('/user/follows/networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserFollowsNetworksQuery,
    response: { 200: UserModel.getUserFollowsNetworksResponse200 },
    detail: {
      tags: ['followed networks'],
      summary: 'List the followed networks',
      operationId: 'getUserFollowsNetworks',
    },
  })
  .get('/user/follows/networks/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserFollowsNetworksByNetwork_idParams,
    response: { 200: 'NetworkFollow', 404: t.Void() },
    detail: {
      tags: ['followed networks'],
      summary: 'Check if a network is followed',
      operationId: 'getUserFollowsNetworksByNetwork_id',
    },
  })
  .put('/user/follows/networks/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserFollowsNetworksByNetwork_idParams,
    response: { 200: 'NetworkFollow', 404: t.Void() },
    detail: {
      tags: ['followed networks'],
      summary: 'Follow a network',
      operationId: 'putUserFollowsNetworksByNetwork_id',
    },
  })
  .delete('/user/follows/networks/:network_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserFollowsNetworksByNetwork_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['followed networks'],
      summary: 'Unfollow a network',
      operationId: 'deleteUserFollowsNetworksByNetwork_id',
    },
  })
  .get('/user/follows/people', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserFollowsPeopleQuery,
    response: { 200: UserModel.getUserFollowsPeopleResponse200 },
    detail: {
      tags: ['followed people'],
      summary: 'List the followed people',
      operationId: 'getUserFollowsPeople',
    },
  })
  .get('/user/follows/people/:person_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserFollowsPeopleByPerson_idParams,
    response: { 200: 'PersonFollow', 404: t.Void() },
    detail: {
      tags: ['followed people'],
      summary: 'Check if a person is followed',
      operationId: 'getUserFollowsPeopleByPerson_id',
    },
  })
  .put('/user/follows/people/:person_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserFollowsPeopleByPerson_idParams,
    response: { 200: 'PersonFollow', 404: t.Void() },
    detail: {
      tags: ['followed people'],
      summary: 'Follow a person',
      operationId: 'putUserFollowsPeopleByPerson_id',
    },
  })
  .delete('/user/follows/people/:person_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserFollowsPeopleByPerson_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['followed people'],
      summary: 'Unfollow a person',
      operationId: 'deleteUserFollowsPeopleByPerson_id',
    },
  })
  .get('/user/follows/shows', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserFollowsShowsQuery,
    response: { 200: UserModel.getUserFollowsShowsResponse200 },
    detail: {
      tags: ['followed shows'],
      summary: 'List the followed shows',
      operationId: 'getUserFollowsShows',
    },
  })
  .get('/user/follows/shows/:show_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserFollowsShowsByShow_idParams,
    response: { 200: 'ShowFollow', 404: t.Void() },
    detail: {
      tags: ['followed shows'],
      summary: 'Check if a show is followed',
      operationId: 'getUserFollowsShowsByShow_id',
    },
  })
  .put('/user/follows/shows/:show_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserFollowsShowsByShow_idParams,
    response: { 200: 'ShowFollow', 404: t.Void() },
    detail: {
      tags: ['followed shows'],
      summary: 'Follow a show',
      operationId: 'putUserFollowsShowsByShow_id',
    },
  })
  .delete('/user/follows/shows/:show_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserFollowsShowsByShow_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['followed shows'],
      summary: 'Unfollow a show',
      operationId: 'deleteUserFollowsShowsByShow_id',
    },
  })
  .get('/user/follows/webchannels', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserFollowsWebchannelsQuery,
    response: { 200: UserModel.getUserFollowsWebchannelsResponse200 },
    detail: {
      tags: ['followed webchannels'],
      summary: 'List the followed webchannels',
      operationId: 'getUserFollowsWebchannels',
    },
  })
  .get('/user/follows/webchannels/:webchannel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserFollowsWebchannelsByWebchannel_idParams,
    response: { 200: 'WebchannelFollow', 404: t.Void() },
    detail: {
      tags: ['followed webchannels'],
      summary: 'Check if a webchannel is followed',
      operationId: 'getUserFollowsWebchannelsByWebchannel_id',
    },
  })
  .put('/user/follows/webchannels/:webchannel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserFollowsWebchannelsByWebchannel_idParams,
    response: { 200: 'WebchannelFollow', 404: t.Void() },
    detail: {
      tags: ['followed webchannels'],
      summary: 'Follow a webchannel',
      operationId: 'putUserFollowsWebchannelsByWebchannel_id',
    },
  })
  .delete('/user/follows/webchannels/:webchannel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserFollowsWebchannelsByWebchannel_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['followed webchannels'],
      summary: 'Unfollow a webchannel',
      operationId: 'deleteUserFollowsWebchannelsByWebchannel_id',
    },
  })
  .get('/user/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: UserModel.getUserTagsResponse200 },
    detail: { tags: ['tagged shows'], summary: 'List all tags', operationId: 'getUserTags' },
  })
  .post('/user/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Tag',
    response: { 200: 'Tag', 422: t.Void() },
    detail: { tags: ['tagged shows'], summary: 'Create a new tag', operationId: 'postUserTags' },
  })
  .delete('/user/tags/:tag_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserTagsByTag_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['tagged shows'],
      summary: 'Delete a specific tag',
      operationId: 'deleteUserTagsByTag_id',
    },
  })
  .patch('/user/tags/:tag_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.patchUserTagsByTag_idParams,
    body: 'Tag',
    response: { 200: 'Tag', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['tagged shows'],
      summary: 'Update a specific tag',
      operationId: 'patchUserTagsByTag_id',
    },
  })
  .get('/user/tags/:tag_id/shows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserTagsByTag_idShowsParams,
    query: UserModel.getUserTagsByTag_idShowsQuery,
    response: { 200: UserModel.getUserTagsByTag_idShowsResponse200, 404: t.Void() },
    detail: {
      tags: ['tagged shows'],
      summary: 'List all shows under this tag',
      operationId: 'getUserTagsByTag_idShows',
    },
  })
  .put('/user/tags/:tag_id/shows/:show_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserTagsByTag_idShowsByShow_idParams,
    response: { 200: 'TagInstance', 404: t.Void() },
    detail: {
      tags: ['tagged shows'],
      summary: 'Tag a show',
      operationId: 'putUserTagsByTag_idShowsByShow_id',
    },
  })
  .delete('/user/tags/:tag_id/shows/:show_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserTagsByTag_idShowsByShow_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['tagged shows'],
      summary: 'Untag a show',
      operationId: 'deleteUserTagsByTag_idShowsByShow_id',
    },
  })
  .get('/user/votes/episodes', () => { throw new Error('Not implemented') }, {
    response: { 200: UserModel.getUserVotesEpisodesResponse200 },
    detail: {
      tags: ['voted episodes'],
      summary: 'List the episodes voted for',
      operationId: 'getUserVotesEpisodes',
    },
  })
  .get('/user/votes/episodes/:episode_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserVotesEpisodesByEpisode_idParams,
    response: { 200: 'EpisodeVote', 404: t.Void() },
    detail: {
      tags: ['voted episodes'],
      summary: 'Check if an episode is voted for',
      operationId: 'getUserVotesEpisodesByEpisode_id',
    },
  })
  .put('/user/votes/episodes/:episode_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserVotesEpisodesByEpisode_idParams,
    body: 'EpisodeVote',
    response: { 200: 'EpisodeVote', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['voted episodes'],
      summary: 'Vote for an episode',
      operationId: 'putUserVotesEpisodesByEpisode_id',
    },
  })
  .delete('/user/votes/episodes/:episode_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserVotesEpisodesByEpisode_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['voted episodes'],
      summary: 'Remove an episode vote',
      operationId: 'deleteUserVotesEpisodesByEpisode_id',
    },
  })
  .get('/user/votes/shows', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserVotesShowsQuery,
    response: { 200: UserModel.getUserVotesShowsResponse200 },
    detail: {
      tags: ['voted shows'],
      summary: 'List the shows voted for',
      operationId: 'getUserVotesShows',
    },
  })
  .get('/user/votes/shows/:show_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserVotesShowsByShow_idParams,
    response: { 200: 'ShowVote', 404: t.Void() },
    detail: {
      tags: ['voted shows'],
      summary: 'Check if a show is voted for',
      operationId: 'getUserVotesShowsByShow_id',
    },
  })
  .put('/user/votes/shows/:show_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.putUserVotesShowsByShow_idParams,
    body: 'ShowVote',
    response: { 200: 'ShowVote', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['voted shows'],
      summary: 'Vote for a show',
      description: 'Set `voted_at` to `NULL` or leave it out to use the current time.',
      operationId: 'putUserVotesShowsByShow_id',
    },
  })
  .delete('/user/votes/shows/:show_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserVotesShowsByShow_idParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['voted shows'],
      summary: 'Remove a show vote',
      operationId: 'deleteUserVotesShowsByShow_id',
    },
  })
