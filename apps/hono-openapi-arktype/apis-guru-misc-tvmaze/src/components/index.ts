import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
  .configure({ ref: 'BulkResponse' })

export type BulkResponse = typeof BulkResponseSchema.infer

export const EpisodeSchema = type({}).configure({ ref: 'Episode' })

export type Episode = typeof EpisodeSchema.infer

export const EpisodeVoteSchema = type({
  'episode_id?': 'number.integer',
  'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
  'voted_at?': type('number.integer').describe(
    'Epoch timestamp for when the user voted for the episode',
  ),
}).configure({ ref: 'EpisodeVote' })

export type EpisodeVote = typeof EpisodeVoteSchema.infer

export const MarkTypeSchema = type('unknown')
  .describe('0 for watched, 1 for acquired, 2 for skipped')
  .configure({ ref: 'MarkType' })

export type MarkType = typeof MarkTypeSchema.infer

export const MarkedEpisodeSchema = type({
  '_embedded?': type({ 'episode?': EpisodeSchema }),
  'episode_id?': 'number.integer',
  'marked_at?': type('number.integer').describe(
    'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
  ),
  'type?': MarkTypeSchema,
}).configure({ ref: 'MarkedEpisode' })

export type MarkedEpisode = typeof MarkedEpisodeSchema.infer

export const NetworkSchema = type({}).configure({ ref: 'Network' })

export type Network = typeof NetworkSchema.infer

export const NetworkFollowSchema = type({
  '_embedded?': type({ 'network?': NetworkSchema }),
  'network_id?': 'number.integer',
}).configure({ ref: 'NetworkFollow' })

export type NetworkFollow = typeof NetworkFollowSchema.infer

export const PersonSchema = type({}).configure({ ref: 'Person' })

export type Person = typeof PersonSchema.infer

export const PersonFollowSchema = type({
  '_embedded?': type({ 'person?': PersonSchema }),
  'person_id?': 'number.integer',
}).configure({ ref: 'PersonFollow' })

export type PersonFollow = typeof PersonFollowSchema.infer

export const ShowSchema = type({}).configure({ ref: 'Show' })

export type Show = typeof ShowSchema.infer

export const ShowFollowSchema = type({
  '_embedded?': type({ 'show?': ShowSchema }),
  'show_id?': 'number.integer',
}).configure({ ref: 'ShowFollow' })

export type ShowFollow = typeof ShowFollowSchema.infer

export const ShowVoteSchema = type({
  'show_id?': 'number.integer',
  'vote?': type('number.integer >= 1 & number.integer <= 10').describe('The vote number'),
  'voted_at?': type('number.integer').describe(
    'Epoch timestamp for when the user voted for the episode',
  ),
}).configure({ ref: 'ShowVote' })

export type ShowVote = typeof ShowVoteSchema.infer

export const TagSchema = type({ 'id?': 'number.integer', 'name?': 'string' }).configure({
  ref: 'Tag',
})

export type Tag = typeof TagSchema.infer

export const TagInstanceSchema = type({
  '_embedded?': type({ 'show?': ShowSchema }),
  'show_id?': 'number.integer',
}).configure({ ref: 'TagInstance' })

export type TagInstance = typeof TagInstanceSchema.infer

export const WebchannelSchema = type({}).configure({ ref: 'Webchannel' })

export type Webchannel = typeof WebchannelSchema.infer

export const WebchannelFollowSchema = type({
  '_embedded?': type({ 'webchannel?': WebchannelSchema }),
  'webchannel_id?': 'number.integer',
}).configure({ ref: 'WebchannelFollow' })

export type WebchannelFollow = typeof WebchannelFollowSchema.infer

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: resolver(MarkedEpisodeSchema) } },
}
export const TagRequestBody = { content: { 'application/json': { schema: resolver(TagSchema) } } }
