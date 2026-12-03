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
