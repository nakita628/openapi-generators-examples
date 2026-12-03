import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BulkResponseSchema = type(
  type({
    'code?': type('number.integer').describe('The HTTP code that corresponds to this item'),
    'errors?': type({}).describe('A list of validation errors for this item (in case of error)'),
    'input?': type({}).describe(
      'The request data that belonged to this response (in case of error)',
    ),
    'message?': type('string').describe('A human-readable error message (in case of error)'),
    'result?': type({}).describe('The resulting created/updated object (in case of success)'),
  }),
)
  .array()
  .describe('A list of responses to your bulk input, ordered the same as your input')

export type BulkResponse = typeof BulkResponseSchema.infer

export const EpisodeSchema = type({})

export type Episode = typeof EpisodeSchema.infer

export const EpisodeVoteSchema = type({
  'episode_id?': 'number.integer',
  'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
  'voted_at?': type('number.integer').describe(
    'Epoch timestamp for when the user voted for the episode',
  ),
})

export type EpisodeVote = typeof EpisodeVoteSchema.infer

export const MarkTypeSchema = type('unknown').describe(
  '0 for watched, 1 for acquired, 2 for skipped',
)

export type MarkType = typeof MarkTypeSchema.infer

export const MarkedEpisodeSchema = type({
  '_embedded?': type({ 'episode?': EpisodeSchema }),
  'episode_id?': 'number.integer',
  'marked_at?': type('number.integer').describe(
    'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
  ),
  'type?': MarkTypeSchema,
})

export type MarkedEpisode = typeof MarkedEpisodeSchema.infer

export const NetworkSchema = type({})

export type Network = typeof NetworkSchema.infer

export const NetworkFollowSchema = type({
  '_embedded?': type({ 'network?': NetworkSchema }),
  'network_id?': 'number.integer',
})

export type NetworkFollow = typeof NetworkFollowSchema.infer

export const PersonSchema = type({})

export type Person = typeof PersonSchema.infer

export const PersonFollowSchema = type({
  '_embedded?': type({ 'person?': PersonSchema }),
  'person_id?': 'number.integer',
})

export type PersonFollow = typeof PersonFollowSchema.infer

export const ShowSchema = type({})

export type Show = typeof ShowSchema.infer

export const ShowFollowSchema = type({
  '_embedded?': type({ 'show?': ShowSchema }),
  'show_id?': 'number.integer',
})

export type ShowFollow = typeof ShowFollowSchema.infer

export const ShowVoteSchema = type({
  'show_id?': 'number.integer',
  'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
  'voted_at?': type('number.integer').describe(
    'Epoch timestamp for when the user voted for the episode',
  ),
})

export type ShowVote = typeof ShowVoteSchema.infer

export const TagSchema = type({ 'id?': 'number.integer', 'name?': 'string' })

export type Tag = typeof TagSchema.infer

export const TagInstanceSchema = type({
  '_embedded?': type({ 'show?': ShowSchema }),
  'show_id?': 'number.integer',
})

export type TagInstance = typeof TagInstanceSchema.infer

export const WebchannelSchema = type({})

export type Webchannel = typeof WebchannelSchema.infer

export const WebchannelFollowSchema = type({
  '_embedded?': type({ 'webchannel?': WebchannelSchema }),
  'webchannel_id?': 'number.integer',
})

export type WebchannelFollow = typeof WebchannelFollowSchema.infer

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: MarkedEpisodeSchema } },
}
export const TagRequestBody = { content: { 'application/json': { schema: TagSchema } } }

export const postAuthPollHandler = defineHandler({
  json: { '~standard': type({ 'token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'apikey?': type('string').describe("The user's API key"),
      'username?': type('string').describe("The user's username"),
    })['~standard'],
  },
})

export const postAuthStartHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': type('string').describe("The user's email address"),
      'email_confirmation?': type('boolean').describe(
        'Whether to email the user a confirmation link',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'confirm_url?': type('string').describe(
        'URL where the user can confirm the authentication request',
      ),
      'token?': type('string').describe('Authentication token to use in the `poll` endpoint'),
    })['~standard'],
  },
})

export const getAuthValidateHandler = defineHandler({
  response: {
    '~standard': type({
      'premium?': type('number.integer').describe(
        "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
      ),
    })['~standard'],
  },
})

export const postScrobbleEpisodesHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        'episode_id?': type('number.integer').describe('The TVmaze episode ID'),
        'marked_at?': type('number.integer').describe(
          'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        ),
        'type?': MarkTypeSchema,
      }),
    ).array()['~standard'],
  },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const putScrobbleEpisodesEpisodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': MarkedEpisodeSchema['~standard'] },
  response: { '~standard': MarkedEpisodeSchema['~standard'] },
})

export const postScrobbleShowsHandler = defineHandler({
  query: {
    '~standard': type({
      'tvmaze_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'thetvdb_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'imdb_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'airdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The episode airdate'),
        'episode?': type('number.integer').describe('The episode number'),
        'marked_at?': type('number.integer').describe(
          'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        ),
        'season?': type('number.integer').describe('The season number'),
        'type?': MarkTypeSchema,
      }),
    ).array()['~standard'],
  },
  response: { '~standard': BulkResponseSchema['~standard'] },
})

export const getScrobbleShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'embed?': "'episode'" })['~standard'] },
  response: { '~standard': type(MarkedEpisodeSchema).array()['~standard'] },
})

export const getUserEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      'show_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(MarkedEpisodeSchema).array()['~standard'] },
})

export const getUserEpisodesEpisodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': MarkedEpisodeSchema['~standard'] },
})

export const putUserEpisodesEpisodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': MarkedEpisodeSchema['~standard'] },
  response: { '~standard': MarkedEpisodeSchema['~standard'] },
})

export const deleteUserEpisodesEpisodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserFollowsNetworksHandler = defineHandler({
  query: { '~standard': type({ 'embed?': "'network'" })['~standard'] },
  response: { '~standard': type(NetworkFollowSchema).array()['~standard'] },
})

export const getUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      network_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': NetworkFollowSchema['~standard'] },
})

export const putUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      network_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': NetworkFollowSchema['~standard'] },
})

export const deleteUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: {
    '~standard': type({
      network_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserFollowsPeopleHandler = defineHandler({
  query: { '~standard': type({ 'embed?': "'person'" })['~standard'] },
  response: { '~standard': type(PersonFollowSchema).array()['~standard'] },
})

export const getUserFollowsPeoplePersonIdHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PersonFollowSchema['~standard'] },
})

export const putUserFollowsPeoplePersonIdHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PersonFollowSchema['~standard'] },
})

export const deleteUserFollowsPeoplePersonIdHandler = defineHandler({
  param: {
    '~standard': type({
      person_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserFollowsShowsHandler = defineHandler({
  query: { '~standard': type({ 'embed?': "'show'" })['~standard'] },
  response: { '~standard': type(ShowFollowSchema).array()['~standard'] },
})

export const getUserFollowsShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ShowFollowSchema['~standard'] },
})

export const putUserFollowsShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ShowFollowSchema['~standard'] },
})

export const deleteUserFollowsShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserFollowsWebchannelsHandler = defineHandler({
  query: { '~standard': type({ 'embed?': "'webchannel'" })['~standard'] },
  response: { '~standard': type(WebchannelFollowSchema).array()['~standard'] },
})

export const getUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      webchannel_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebchannelFollowSchema['~standard'] },
})

export const putUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      webchannel_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebchannelFollowSchema['~standard'] },
})

export const deleteUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: {
    '~standard': type({
      webchannel_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserTagsHandler = defineHandler({
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const postUserTagsHandler = defineHandler({
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const deleteUserTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tag_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchUserTagsTagIdHandler = defineHandler({
  param: {
    '~standard': type({
      tag_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TagSchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const getUserTagsTagIdShowsHandler = defineHandler({
  param: {
    '~standard': type({
      tag_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'embed?': "'show'" })['~standard'] },
  response: { '~standard': type(TagInstanceSchema).array()['~standard'] },
})

export const putUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      tag_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TagInstanceSchema['~standard'] },
})

export const deleteUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      tag_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserVotesEpisodesHandler = defineHandler({
  response: { '~standard': type(EpisodeVoteSchema).array()['~standard'] },
})

export const getUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EpisodeVoteSchema['~standard'] },
})

export const putUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EpisodeVoteSchema['~standard'] },
  response: { '~standard': EpisodeVoteSchema['~standard'] },
})

export const deleteUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: {
    '~standard': type({
      episode_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserVotesShowsHandler = defineHandler({
  query: { '~standard': type({ 'embed?': "'show'" })['~standard'] },
  response: { '~standard': type(ShowVoteSchema).array()['~standard'] },
})

export const getUserVotesShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ShowVoteSchema['~standard'] },
})

export const putUserVotesShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ShowVoteSchema['~standard'] },
  response: { '~standard': ShowVoteSchema['~standard'] },
})

export const deleteUserVotesShowsShowIdHandler = defineHandler({
  param: {
    '~standard': type({
      show_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})
