import { t } from 'elysia'

export const BulkResponseSchema = t.Array(
  t.Object({
    code: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The HTTP code that corresponds to this item',
      }),
    ),
    errors: t.Optional(
      t.Object({}, { description: 'A list of validation errors for this item (in case of error)' }),
    ),
    input: t.Optional(
      t.Object(
        {},
        { description: 'The request data that belonged to this response (in case of error)' },
      ),
    ),
    message: t.Optional(
      t.String({ description: 'A human-readable error message (in case of error)' }),
    ),
    result: t.Optional(
      t.Object({}, { description: 'The resulting created/updated object (in case of success)' }),
    ),
  }),
  { description: 'A list of responses to your bulk input, ordered the same as your input' },
)

export const EpisodeSchema = t.Object({})

export const EpisodeVoteSchema = t.Object({
  episode_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  vote: t.Optional(t.Integer({ minimum: 1, maximum: 10, description: 'The vote number' })),
  voted_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
})

export const MarkTypeSchema = t.Unknown()

export const MarkedEpisodeSchema = t.Object({
  _embedded: t.Optional(t.Object({ episode: t.Optional(EpisodeSchema) })),
  episode_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  marked_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
    }),
  ),
  type: t.Optional(MarkTypeSchema),
})

export const NetworkSchema = t.Object({})

export const NetworkFollowSchema = t.Object({
  _embedded: t.Optional(t.Object({ network: t.Optional(NetworkSchema) })),
  network_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PersonSchema = t.Object({})

export const PersonFollowSchema = t.Object({
  _embedded: t.Optional(t.Object({ person: t.Optional(PersonSchema) })),
  person_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ShowSchema = t.Object({})

export const ShowFollowSchema = t.Object({
  _embedded: t.Optional(t.Object({ show: t.Optional(ShowSchema) })),
  show_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ShowVoteSchema = t.Object({
  show_id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  vote: t.Optional(t.Integer({ minimum: 1, maximum: 10, description: 'The vote number' })),
  voted_at: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    }),
  ),
})

export const TagSchema = t.Object({
  id: t.ReadonlyOptional(t.Integer({ maximum: 9007199254740991, readOnly: true })),
  name: t.Optional(t.String()),
})

export const TagInstanceSchema = t.Object({
  _embedded: t.Optional(t.Object({ show: t.Optional(ShowSchema) })),
  show_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WebchannelSchema = t.Object({})

export const WebchannelFollowSchema = t.Object({
  _embedded: t.Optional(t.Object({ webchannel: t.Optional(WebchannelSchema) })),
  webchannel_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})
