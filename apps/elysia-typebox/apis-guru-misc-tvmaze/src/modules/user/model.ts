import { t, type UnwrapSchema } from 'elysia'
import {
  EpisodeVoteSchema,
  MarkedEpisodeSchema,
  NetworkFollowSchema,
  PersonFollowSchema,
  ShowFollowSchema,
  ShowVoteSchema,
  TagSchema,
  TagInstanceSchema,
  WebchannelFollowSchema,
} from '../../components/schemas'

export const UserModel = {
  getUserEpisodesQuery: t.Object({ show_id: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getUserEpisodesResponse200: t.Array(MarkedEpisodeSchema),
  getUserEpisodesByEpisode_idParams: t.Object({
    episode_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUserEpisodesByEpisode_idParams: t.Object({
    episode_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUserEpisodesByEpisode_idParams: t.Object({
    episode_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserFollowsNetworksQuery: t.Object({ embed: t.Optional(t.Literal('network')) }),
  getUserFollowsNetworksResponse200: t.Array(NetworkFollowSchema),
  getUserFollowsNetworksByNetwork_idParams: t.Object({
    network_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUserFollowsNetworksByNetwork_idParams: t.Object({
    network_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUserFollowsNetworksByNetwork_idParams: t.Object({
    network_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserFollowsPeopleQuery: t.Object({ embed: t.Optional(t.Literal('person')) }),
  getUserFollowsPeopleResponse200: t.Array(PersonFollowSchema),
  getUserFollowsPeopleByPerson_idParams: t.Object({
    person_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUserFollowsPeopleByPerson_idParams: t.Object({
    person_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUserFollowsPeopleByPerson_idParams: t.Object({
    person_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserFollowsShowsQuery: t.Object({ embed: t.Optional(t.Literal('show')) }),
  getUserFollowsShowsResponse200: t.Array(ShowFollowSchema),
  getUserFollowsShowsByShow_idParams: t.Object({
    show_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUserFollowsShowsByShow_idParams: t.Object({
    show_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUserFollowsShowsByShow_idParams: t.Object({
    show_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserFollowsWebchannelsQuery: t.Object({ embed: t.Optional(t.Literal('webchannel')) }),
  getUserFollowsWebchannelsResponse200: t.Array(WebchannelFollowSchema),
  getUserFollowsWebchannelsByWebchannel_idParams: t.Object({
    webchannel_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUserFollowsWebchannelsByWebchannel_idParams: t.Object({
    webchannel_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUserFollowsWebchannelsByWebchannel_idParams: t.Object({
    webchannel_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserTagsResponse200: t.Array(TagSchema),
  deleteUserTagsByTag_idParams: t.Object({ tag_id: t.Integer({ maximum: 9007199254740991 }) }),
  patchUserTagsByTag_idParams: t.Object({ tag_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUserTagsByTag_idShowsParams: t.Object({ tag_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUserTagsByTag_idShowsQuery: t.Object({ embed: t.Optional(t.Literal('show')) }),
  getUserTagsByTag_idShowsResponse200: t.Array(TagInstanceSchema),
  putUserTagsByTag_idShowsByShow_idParams: t.Object({
    tag_id: t.Integer({ maximum: 9007199254740991 }),
    show_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUserTagsByTag_idShowsByShow_idParams: t.Object({
    tag_id: t.Integer({ maximum: 9007199254740991 }),
    show_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserVotesEpisodesResponse200: t.Array(EpisodeVoteSchema),
  getUserVotesEpisodesByEpisode_idParams: t.Object({
    episode_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  putUserVotesEpisodesByEpisode_idParams: t.Object({
    episode_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteUserVotesEpisodesByEpisode_idParams: t.Object({
    episode_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUserVotesShowsQuery: t.Object({ embed: t.Optional(t.Literal('show')) }),
  getUserVotesShowsResponse200: t.Array(ShowVoteSchema),
  getUserVotesShowsByShow_idParams: t.Object({ show_id: t.Integer({ maximum: 9007199254740991 }) }),
  putUserVotesShowsByShow_idParams: t.Object({ show_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteUserVotesShowsByShow_idParams: t.Object({
    show_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
