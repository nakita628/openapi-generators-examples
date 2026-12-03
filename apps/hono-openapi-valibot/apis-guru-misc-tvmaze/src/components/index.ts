import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BulkResponseSchema = v.pipe(
  v.pipe(
    v.array(
      v.partial(
        v.object({
          code: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The HTTP code that corresponds to this item'),
          ),
          errors: v.pipe(
            v.object({}),
            v.description('A list of validation errors for this item (in case of error)'),
          ),
          input: v.pipe(
            v.object({}),
            v.description('The request data that belonged to this response (in case of error)'),
          ),
          message: v.pipe(
            v.string(),
            v.description('A human-readable error message (in case of error)'),
          ),
          result: v.pipe(
            v.object({}),
            v.description('The resulting created/updated object (in case of success)'),
          ),
        }),
      ),
    ),
    v.description('A list of responses to your bulk input, ordered the same as your input'),
  ),
  v.metadata({ ref: 'BulkResponse' }),
)

export type BulkResponse = v.InferOutput<typeof BulkResponseSchema>

export const EpisodeSchema = v.pipe(v.object({}), v.metadata({ ref: 'Episode' }))

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const EpisodeVoteSchema = v.pipe(
  v.partial(
    v.object({
      episode_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      vote: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
        v.description('The vote number'),
      ),
      voted_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Epoch timestamp for when the user voted for the episode'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'EpisodeVote' }),
)

export type EpisodeVote = v.InferOutput<typeof EpisodeVoteSchema>

export const MarkTypeSchema = v.pipe(
  v.pipe(v.any(), v.description('0 for watched, 1 for acquired, 2 for skipped')),
  v.metadata({ ref: 'MarkType' }),
)

export type MarkType = v.InferOutput<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.partial(v.object({ episode: EpisodeSchema })),
      episode_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      marked_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Epoch timestamp for when the user watched the episode, or 0 for unknown.'),
      ),
      type: MarkTypeSchema,
    }),
  ),
  v.metadata({ ref: 'MarkedEpisode' }),
)

export type MarkedEpisode = v.InferOutput<typeof MarkedEpisodeSchema>

export const NetworkSchema = v.pipe(v.object({}), v.metadata({ ref: 'Network' }))

export type Network = v.InferOutput<typeof NetworkSchema>

export const NetworkFollowSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.partial(v.object({ network: NetworkSchema })),
      network_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'NetworkFollow' }),
)

export type NetworkFollow = v.InferOutput<typeof NetworkFollowSchema>

export const PersonSchema = v.pipe(v.object({}), v.metadata({ ref: 'Person' }))

export type Person = v.InferOutput<typeof PersonSchema>

export const PersonFollowSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.partial(v.object({ person: PersonSchema })),
      person_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'PersonFollow' }),
)

export type PersonFollow = v.InferOutput<typeof PersonFollowSchema>

export const ShowSchema = v.pipe(v.object({}), v.metadata({ ref: 'Show' }))

export type Show = v.InferOutput<typeof ShowSchema>

export const ShowFollowSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.partial(v.object({ show: ShowSchema })),
      show_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'ShowFollow' }),
)

export type ShowFollow = v.InferOutput<typeof ShowFollowSchema>

export const ShowVoteSchema = v.pipe(
  v.partial(
    v.object({
      show_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      vote: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
        v.description('The vote number'),
      ),
      voted_at: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Epoch timestamp for when the user voted for the episode'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShowVote' }),
)

export type ShowVote = v.InferOutput<typeof ShowVoteSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagInstanceSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.partial(v.object({ show: ShowSchema })),
      show_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'TagInstance' }),
)

export type TagInstance = v.InferOutput<typeof TagInstanceSchema>

export const WebchannelSchema = v.pipe(v.object({}), v.metadata({ ref: 'Webchannel' }))

export type Webchannel = v.InferOutput<typeof WebchannelSchema>

export const WebchannelFollowSchema = v.pipe(
  v.partial(
    v.object({
      _embedded: v.partial(v.object({ webchannel: WebchannelSchema })),
      webchannel_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'WebchannelFollow' }),
)

export type WebchannelFollow = v.InferOutput<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: resolver(MarkedEpisodeSchema) } },
}
export const TagRequestBody = { content: { 'application/json': { schema: resolver(TagSchema) } } }
