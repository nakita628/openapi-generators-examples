import { Type, type Static } from 'typebox'

export const BulkResponseSchema = Type.Array(
  Type.Object({
    code: Type.Optional(
      Type.Integer({ description: 'The HTTP code that corresponds to this item' }),
    ),
    errors: Type.Optional(
      Type.Object(
        {},
        { description: 'A list of validation errors for this item (in case of error)' },
      ),
    ),
    input: Type.Optional(
      Type.Object(
        {},
        { description: 'The request data that belonged to this response (in case of error)' },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'A human-readable error message (in case of error)' }),
    ),
    result: Type.Optional(
      Type.Object({}, { description: 'The resulting created/updated object (in case of success)' }),
    ),
  }),
  { description: 'A list of responses to your bulk input, ordered the same as your input' },
)

export type BulkResponse = Static<typeof BulkResponseSchema>

export const EpisodeSchema = Type.Object({})

export type Episode = Static<typeof EpisodeSchema>

export const EpisodeVoteSchema = Type.Object({
  episode_id: Type.Optional(Type.Integer({ readOnly: true })),
  vote: Type.Optional(Type.Integer({ minimum: 1, maximum: 10, description: 'The vote number' })),
  voted_at: Type.Optional(
    Type.Integer({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
})

export type EpisodeVote = Static<typeof EpisodeVoteSchema>

export const MarkTypeSchema = Type.Any({
  description: '0 for watched, 1 for acquired, 2 for skipped',
})

export type MarkType = Static<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = Type.Object({
  _embedded: Type.Optional(Type.Object({ episode: Type.Optional(EpisodeSchema) })),
  episode_id: Type.Optional(Type.Integer({ readOnly: true })),
  marked_at: Type.Optional(
    Type.Integer({
      description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
    }),
  ),
  type: Type.Optional(MarkTypeSchema),
})

export type MarkedEpisode = Static<typeof MarkedEpisodeSchema>

export const NetworkSchema = Type.Object({})

export type Network = Static<typeof NetworkSchema>

export const NetworkFollowSchema = Type.Object({
  _embedded: Type.Optional(Type.Object({ network: Type.Optional(NetworkSchema) })),
  network_id: Type.Optional(Type.Integer()),
})

export type NetworkFollow = Static<typeof NetworkFollowSchema>

export const PersonSchema = Type.Object({})

export type Person = Static<typeof PersonSchema>

export const PersonFollowSchema = Type.Object({
  _embedded: Type.Optional(Type.Object({ person: Type.Optional(PersonSchema) })),
  person_id: Type.Optional(Type.Integer()),
})

export type PersonFollow = Static<typeof PersonFollowSchema>

export const ShowSchema = Type.Object({})

export type Show = Static<typeof ShowSchema>

export const ShowFollowSchema = Type.Object({
  _embedded: Type.Optional(Type.Object({ show: Type.Optional(ShowSchema) })),
  show_id: Type.Optional(Type.Integer()),
})

export type ShowFollow = Static<typeof ShowFollowSchema>

export const ShowVoteSchema = Type.Object({
  show_id: Type.Optional(Type.Integer({ readOnly: true })),
  vote: Type.Optional(Type.Integer({ minimum: 1, maximum: 10, description: 'The vote number' })),
  voted_at: Type.Optional(
    Type.Integer({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
})

export type ShowVote = Static<typeof ShowVoteSchema>

export const TagSchema = Type.Object({
  id: Type.Optional(Type.Integer({ readOnly: true })),
  name: Type.Optional(Type.String()),
})

export type Tag = Static<typeof TagSchema>

export const TagInstanceSchema = Type.Object({
  _embedded: Type.Optional(Type.Object({ show: Type.Optional(ShowSchema) })),
  show_id: Type.Optional(Type.Integer()),
})

export type TagInstance = Static<typeof TagInstanceSchema>

export const WebchannelSchema = Type.Object({})

export type Webchannel = Static<typeof WebchannelSchema>

export const WebchannelFollowSchema = Type.Object({
  _embedded: Type.Optional(Type.Object({ webchannel: Type.Optional(WebchannelSchema) })),
  webchannel_id: Type.Optional(Type.Integer()),
})

export type WebchannelFollow = Static<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: MarkedEpisodeSchema } },
}
export const TagRequestBody = { content: { 'application/json': { schema: TagSchema } } }
