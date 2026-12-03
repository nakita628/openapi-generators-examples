import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const BulkResponseSchema = Schema.Array(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The HTTP code that corresponds to this item',
      }),
    ),
    errors: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'A list of validation errors for this item (in case of error)',
      }),
    ),
    input: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The request data that belonged to this response (in case of error)',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A human-readable error message (in case of error)' }),
    ),
    result: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The resulting created/updated object (in case of success)',
      }),
    ),
  }),
)
  .annotate({
    description: 'A list of responses to your bulk input, ordered the same as your input',
  })
  .annotate({ identifier: 'BulkResponse' })

export type BulkResponse = Schema.Schema.Type<typeof BulkResponseSchema>

export const EpisodeSchema = Schema.Struct({}).annotate({ identifier: 'Episode' })

export type Episode = Schema.Schema.Type<typeof EpisodeSchema>

export const EpisodeVoteSchema = Schema.Struct({
  episode_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vote: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({ description: 'The vote number' }),
  ),
  voted_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'EpisodeVote' })

export type EpisodeVote = Schema.Schema.Type<typeof EpisodeVoteSchema>

export const MarkTypeSchema = Schema.Unknown.annotate({
  description: '0 for watched, 1 for acquired, 2 for skipped',
}).annotate({ identifier: 'MarkType' })

export type MarkType = Schema.Schema.Type<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ episode: Schema.optionalKey(EpisodeSchema) })),
  episode_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  marked_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
    }),
  ),
  type: Schema.optionalKey(MarkTypeSchema),
}).annotate({ identifier: 'MarkedEpisode' })

export type MarkedEpisode = Schema.Schema.Type<typeof MarkedEpisodeSchema>

export const NetworkSchema = Schema.Struct({}).annotate({ identifier: 'Network' })

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const NetworkFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ network: Schema.optionalKey(NetworkSchema) })),
  network_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'NetworkFollow' })

export type NetworkFollow = Schema.Schema.Type<typeof NetworkFollowSchema>

export const PersonSchema = Schema.Struct({}).annotate({ identifier: 'Person' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const PersonFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ person: Schema.optionalKey(PersonSchema) })),
  person_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'PersonFollow' })

export type PersonFollow = Schema.Schema.Type<typeof PersonFollowSchema>

export const ShowSchema = Schema.Struct({}).annotate({ identifier: 'Show' })

export type Show = Schema.Schema.Type<typeof ShowSchema>

export const ShowFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ show: Schema.optionalKey(ShowSchema) })),
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ShowFollow' })

export type ShowFollow = Schema.Schema.Type<typeof ShowFollowSchema>

export const ShowVoteSchema = Schema.Struct({
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  vote: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({ description: 'The vote number' }),
  ),
  voted_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
}).annotate({ identifier: 'ShowVote' })

export type ShowVote = Schema.Schema.Type<typeof ShowVoteSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagInstanceSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ show: Schema.optionalKey(ShowSchema) })),
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'TagInstance' })

export type TagInstance = Schema.Schema.Type<typeof TagInstanceSchema>

export const WebchannelSchema = Schema.Struct({}).annotate({ identifier: 'Webchannel' })

export type Webchannel = Schema.Schema.Type<typeof WebchannelSchema>

export const WebchannelFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({ webchannel: Schema.optionalKey(WebchannelSchema) }),
  ),
  webchannel_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'WebchannelFollow' })

export type WebchannelFollow = Schema.Schema.Type<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(MarkedEpisodeSchema)) },
  },
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagSchema)) } },
}
