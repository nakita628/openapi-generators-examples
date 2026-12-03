import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
  {
    ref: 'BulkResponse',
    description: 'A list of responses to your bulk input, ordered the same as your input',
  },
)

export type BulkResponse = Static<typeof BulkResponseSchema>

export const EpisodeSchema = Type.Object({}, { ref: 'Episode' })

export type Episode = Static<typeof EpisodeSchema>

export const EpisodeVoteSchema = Type.Object(
  {
    episode_id: Type.Optional(Type.Integer({ readOnly: true })),
    vote: Type.Optional(Type.Integer({ minimum: 1, maximum: 10, description: 'The vote number' })),
    voted_at: Type.Optional(
      Type.Integer({
        description: 'Epoch timestamp for when the user voted for the episode',
        readOnly: true,
      }),
    ),
  },
  { ref: 'EpisodeVote' },
)

export type EpisodeVote = Static<typeof EpisodeVoteSchema>

export const MarkTypeSchema = Type.Any({
  ref: 'MarkType',
  description: '0 for watched, 1 for acquired, 2 for skipped',
})

export type MarkType = Static<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = Type.Object(
  {
    _embedded: Type.Optional(Type.Object({ episode: Type.Optional(EpisodeSchema) })),
    episode_id: Type.Optional(Type.Integer({ readOnly: true })),
    marked_at: Type.Optional(
      Type.Integer({
        description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
      }),
    ),
    type: Type.Optional(MarkTypeSchema),
  },
  { ref: 'MarkedEpisode' },
)

export type MarkedEpisode = Static<typeof MarkedEpisodeSchema>

export const NetworkSchema = Type.Object({}, { ref: 'Network' })

export type Network = Static<typeof NetworkSchema>

export const NetworkFollowSchema = Type.Object(
  {
    _embedded: Type.Optional(Type.Object({ network: Type.Optional(NetworkSchema) })),
    network_id: Type.Optional(Type.Integer()),
  },
  { ref: 'NetworkFollow' },
)

export type NetworkFollow = Static<typeof NetworkFollowSchema>

export const PersonSchema = Type.Object({}, { ref: 'Person' })

export type Person = Static<typeof PersonSchema>

export const PersonFollowSchema = Type.Object(
  {
    _embedded: Type.Optional(Type.Object({ person: Type.Optional(PersonSchema) })),
    person_id: Type.Optional(Type.Integer()),
  },
  { ref: 'PersonFollow' },
)

export type PersonFollow = Static<typeof PersonFollowSchema>

export const ShowSchema = Type.Object({}, { ref: 'Show' })

export type Show = Static<typeof ShowSchema>

export const ShowFollowSchema = Type.Object(
  {
    _embedded: Type.Optional(Type.Object({ show: Type.Optional(ShowSchema) })),
    show_id: Type.Optional(Type.Integer()),
  },
  { ref: 'ShowFollow' },
)

export type ShowFollow = Static<typeof ShowFollowSchema>

export const ShowVoteSchema = Type.Object(
  {
    show_id: Type.Optional(Type.Integer({ readOnly: true })),
    vote: Type.Optional(Type.Integer({ minimum: 1, maximum: 10, description: 'The vote number' })),
    voted_at: Type.Optional(
      Type.Integer({
        description: 'Epoch timestamp for when the user voted for the episode',
        readOnly: true,
      }),
    ),
  },
  { ref: 'ShowVote' },
)

export type ShowVote = Static<typeof ShowVoteSchema>

export const TagSchema = Type.Object(
  { id: Type.Optional(Type.Integer({ readOnly: true })), name: Type.Optional(Type.String()) },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagInstanceSchema = Type.Object(
  {
    _embedded: Type.Optional(Type.Object({ show: Type.Optional(ShowSchema) })),
    show_id: Type.Optional(Type.Integer()),
  },
  { ref: 'TagInstance' },
)

export type TagInstance = Static<typeof TagInstanceSchema>

export const WebchannelSchema = Type.Object({}, { ref: 'Webchannel' })

export type Webchannel = Static<typeof WebchannelSchema>

export const WebchannelFollowSchema = Type.Object(
  {
    _embedded: Type.Optional(Type.Object({ webchannel: Type.Optional(WebchannelSchema) })),
    webchannel_id: Type.Optional(Type.Integer()),
  },
  { ref: 'WebchannelFollow' },
)

export type WebchannelFollow = Static<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(MarkedEpisodeSchema)) } },
}
export const TagRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
}
