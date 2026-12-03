import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EpisodeSchema,
  EpisodeVoteSchema,
  MarkTypeSchema,
  MarkedEpisodeSchema,
  NetworkFollowSchema,
  PersonFollowSchema,
  ShowFollowSchema,
  ShowVoteSchema,
  TagInstanceSchema,
  TagSchema,
  WebchannelFollowSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserEpisodes: t.procedure
    .input(type({ 'show_id?': 'number.integer' }))
    .output(type(MarkedEpisodeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserEpisodesEpisodeId: t.procedure
    .input(type({ episode_id: 'number.integer' }))
    .output(MarkedEpisodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserEpisodesEpisodeId: t.procedure
    .input(
      type({
        episode_id: 'number.integer',
        '_embedded?': type({ 'episode?': EpisodeSchema }),
        'marked_at?': type('number.integer').describe(
          'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        ),
        'type?': MarkTypeSchema,
      }),
    )
    .output(MarkedEpisodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserEpisodesEpisodeId: t.procedure
    .input(type({ episode_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsNetworks: t.procedure
    .input(type({ 'embed?': "'network'" }))
    .output(type(NetworkFollowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsNetworksNetworkId: t.procedure
    .input(type({ network_id: 'number.integer' }))
    .output(NetworkFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsNetworksNetworkId: t.procedure
    .input(type({ network_id: 'number.integer' }))
    .output(NetworkFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsNetworksNetworkId: t.procedure
    .input(type({ network_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeople: t.procedure
    .input(type({ 'embed?': "'person'" }))
    .output(type(PersonFollowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsPeoplePersonId: t.procedure
    .input(type({ person_id: 'number.integer' }))
    .output(PersonFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsPeoplePersonId: t.procedure
    .input(type({ person_id: 'number.integer' }))
    .output(PersonFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsPeoplePersonId: t.procedure
    .input(type({ person_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShows: t.procedure
    .input(type({ 'embed?': "'show'" }))
    .output(type(ShowFollowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsShowsShowId: t.procedure
    .input(type({ show_id: 'number.integer' }))
    .output(ShowFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsShowsShowId: t.procedure
    .input(type({ show_id: 'number.integer' }))
    .output(ShowFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsShowsShowId: t.procedure
    .input(type({ show_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsWebchannels: t.procedure
    .input(type({ 'embed?': "'webchannel'" }))
    .output(type(WebchannelFollowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFollowsWebchannelsWebchannelId: t.procedure
    .input(type({ webchannel_id: 'number.integer' }))
    .output(WebchannelFollowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserFollowsWebchannelsWebchannelId: t.procedure
    .input(type({ webchannel_id: 'number.integer' }))
    .output(WebchannelFollowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFollowsWebchannelsWebchannelId: t.procedure
    .input(type({ webchannel_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTags: t.procedure.output(type(TagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserTags: t.procedure
    .input(TagSchema)
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagId: t.procedure.input(type({ tag_id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserTagsTagId: t.procedure
    .input(type({ tag_id: 'number.integer', 'id?': 'number.integer', 'name?': 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTagsTagIdShows: t.procedure
    .input(type({ tag_id: 'number.integer', 'embed?': "'show'" }))
    .output(type(TagInstanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserTagsTagIdShowsShowId: t.procedure
    .input(type({ tag_id: 'number.integer', show_id: 'number.integer' }))
    .output(TagInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserTagsTagIdShowsShowId: t.procedure
    .input(type({ tag_id: 'number.integer', show_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesEpisodes: t.procedure.output(type(EpisodeVoteSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserVotesEpisodesEpisodeId: t.procedure
    .input(type({ episode_id: 'number.integer' }))
    .output(EpisodeVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesEpisodesEpisodeId: t.procedure
    .input(
      type({
        episode_id: 'number.integer',
        'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
        'voted_at?': type('number.integer').describe(
          'Epoch timestamp for when the user voted for the episode',
        ),
      }),
    )
    .output(EpisodeVoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesEpisodesEpisodeId: t.procedure
    .input(type({ episode_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShows: t.procedure
    .input(type({ 'embed?': "'show'" }))
    .output(type(ShowVoteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserVotesShowsShowId: t.procedure
    .input(type({ show_id: 'number.integer' }))
    .output(ShowVoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserVotesShowsShowId: t.procedure
    .input(
      type({
        show_id: 'number.integer',
        'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
        'voted_at?': type('number.integer').describe(
          'Epoch timestamp for when the user voted for the episode',
        ),
      }),
    )
    .output(ShowVoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserVotesShowsShowId: t.procedure
    .input(type({ show_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
