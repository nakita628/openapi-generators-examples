import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
).annotate({
  description: 'A list of responses to your bulk input, ordered the same as your input',
})

export type BulkResponse = Schema.Schema.Type<typeof BulkResponseSchema>

export const EpisodeSchema = Schema.Struct({})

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
})

export type EpisodeVote = Schema.Schema.Type<typeof EpisodeVoteSchema>

export const MarkTypeSchema = Schema.Unknown.annotate({
  description: '0 for watched, 1 for acquired, 2 for skipped',
})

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
})

export type MarkedEpisode = Schema.Schema.Type<typeof MarkedEpisodeSchema>

export const NetworkSchema = Schema.Struct({})

export type Network = Schema.Schema.Type<typeof NetworkSchema>

export const NetworkFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ network: Schema.optionalKey(NetworkSchema) })),
  network_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type NetworkFollow = Schema.Schema.Type<typeof NetworkFollowSchema>

export const PersonSchema = Schema.Struct({})

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const PersonFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ person: Schema.optionalKey(PersonSchema) })),
  person_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PersonFollow = Schema.Schema.Type<typeof PersonFollowSchema>

export const ShowSchema = Schema.Struct({})

export type Show = Schema.Schema.Type<typeof ShowSchema>

export const ShowFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ show: Schema.optionalKey(ShowSchema) })),
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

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
})

export type ShowVote = Schema.Schema.Type<typeof ShowVoteSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ readOnly: true })),
  name: Schema.optionalKey(Schema.String),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagInstanceSchema = Schema.Struct({
  _embedded: Schema.optionalKey(Schema.Struct({ show: Schema.optionalKey(ShowSchema) })),
  show_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TagInstance = Schema.Schema.Type<typeof TagInstanceSchema>

export const WebchannelSchema = Schema.Struct({})

export type Webchannel = Schema.Schema.Type<typeof WebchannelSchema>

export const WebchannelFollowSchema = Schema.Struct({
  _embedded: Schema.optionalKey(
    Schema.Struct({ webchannel: Schema.optionalKey(WebchannelSchema) }),
  ),
  webchannel_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WebchannelFollow = Schema.Schema.Type<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: MarkedEpisodeSchema } },
}
export const TagRequestBody = { content: { 'application/json': { schema: TagSchema } } }

export const postAuthPollHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      apikey: Schema.optionalKey(Schema.String.annotate({ description: "The user's API key" })),
      username: Schema.optionalKey(Schema.String.annotate({ description: "The user's username" })),
    }),
  ),
})

export const postAuthStartHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({ description: "The user's email address" }),
      ),
      email_confirmation: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({ description: 'Whether to email the user a confirmation link' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      confirm_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'URL where the user can confirm the authentication request',
        }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Authentication token to use in the `poll` endpoint',
        }),
      ),
    }),
  ),
})

export const getAuthValidateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      premium: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
        }),
      ),
    }),
  ),
})

export const postScrobbleEpisodesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        episode_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'The TVmaze episode ID' }),
        ),
        marked_at: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          }),
        ),
        type: Schema.optionalKey(MarkTypeSchema),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const putScrobbleEpisodesEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(MarkedEpisodeSchema),
  response: Schema.toStandardSchemaV1(MarkedEpisodeSchema),
})

export const postScrobbleShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tvmaze_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      thetvdb_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      imdb_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        airdate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({ description: 'The episode airdate' }),
        ),
        episode: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'The episode number' }),
        ),
        marked_at: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
          }),
        ),
        season: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'The season number' }),
        ),
        type: Schema.optionalKey(MarkTypeSchema),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(BulkResponseSchema),
})

export const getScrobbleShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('episode')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MarkedEpisodeSchema)),
})

export const getUserEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MarkedEpisodeSchema)),
})

export const getUserEpisodesEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(MarkedEpisodeSchema),
})

export const putUserEpisodesEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(MarkedEpisodeSchema),
  response: Schema.toStandardSchemaV1(MarkedEpisodeSchema),
})

export const deleteUserEpisodesEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUserFollowsNetworksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('network')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NetworkFollowSchema)),
})

export const getUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      network_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetworkFollowSchema),
})

export const putUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      network_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(NetworkFollowSchema),
})

export const deleteUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      network_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUserFollowsPeopleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('person')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PersonFollowSchema)),
})

export const getUserFollowsPeoplePersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      person_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonFollowSchema),
})

export const putUserFollowsPeoplePersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      person_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(PersonFollowSchema),
})

export const deleteUserFollowsPeoplePersonIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      person_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUserFollowsShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('show')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ShowFollowSchema)),
})

export const getUserFollowsShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShowFollowSchema),
})

export const putUserFollowsShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShowFollowSchema),
})

export const deleteUserFollowsShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUserFollowsWebchannelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('webchannel')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WebchannelFollowSchema)),
})

export const getUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webchannel_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebchannelFollowSchema),
})

export const putUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webchannel_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebchannelFollowSchema),
})

export const deleteUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      webchannel_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUserTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const postUserTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteUserTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchUserTagsTagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(TagSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getUserTagsTagIdShowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('show')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagInstanceSchema)),
})

export const putUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagInstanceSchema),
})

export const deleteUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUserVotesEpisodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EpisodeVoteSchema)),
})

export const getUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EpisodeVoteSchema),
})

export const putUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EpisodeVoteSchema),
  response: Schema.toStandardSchemaV1(EpisodeVoteSchema),
})

export const deleteUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      episode_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getUserVotesShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('show')) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ShowVoteSchema)),
})

export const getUserVotesShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShowVoteSchema),
})

export const putUserVotesShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ShowVoteSchema),
  response: Schema.toStandardSchemaV1(ShowVoteSchema),
})

export const deleteUserVotesShowsShowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})
