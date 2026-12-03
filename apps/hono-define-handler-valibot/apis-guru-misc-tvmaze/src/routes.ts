import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BulkResponseSchema = v.pipe(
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
)

export type BulkResponse = v.InferOutput<typeof BulkResponseSchema>

export const EpisodeSchema = v.object({})

export type Episode = v.InferOutput<typeof EpisodeSchema>

export const EpisodeVoteSchema = v.partial(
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
)

export type EpisodeVote = v.InferOutput<typeof EpisodeVoteSchema>

export const MarkTypeSchema = v.pipe(
  v.any(),
  v.description('0 for watched, 1 for acquired, 2 for skipped'),
)

export type MarkType = v.InferOutput<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ episode: EpisodeSchema })),
    episode_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    marked_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Epoch timestamp for when the user watched the episode, or 0 for unknown.'),
    ),
    type: MarkTypeSchema,
  }),
)

export type MarkedEpisode = v.InferOutput<typeof MarkedEpisodeSchema>

export const NetworkSchema = v.object({})

export type Network = v.InferOutput<typeof NetworkSchema>

export const NetworkFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ network: NetworkSchema })),
    network_id: v.pipe(v.number(), v.integer()),
  }),
)

export type NetworkFollow = v.InferOutput<typeof NetworkFollowSchema>

export const PersonSchema = v.object({})

export type Person = v.InferOutput<typeof PersonSchema>

export const PersonFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ person: PersonSchema })),
    person_id: v.pipe(v.number(), v.integer()),
  }),
)

export type PersonFollow = v.InferOutput<typeof PersonFollowSchema>

export const ShowSchema = v.object({})

export type Show = v.InferOutput<typeof ShowSchema>

export const ShowFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ show: ShowSchema })),
    show_id: v.pipe(v.number(), v.integer()),
  }),
)

export type ShowFollow = v.InferOutput<typeof ShowFollowSchema>

export const ShowVoteSchema = v.partial(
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
)

export type ShowVote = v.InferOutput<typeof ShowVoteSchema>

export const TagSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
    name: v.string(),
  }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagInstanceSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ show: ShowSchema })),
    show_id: v.pipe(v.number(), v.integer()),
  }),
)

export type TagInstance = v.InferOutput<typeof TagInstanceSchema>

export const WebchannelSchema = v.object({})

export type Webchannel = v.InferOutput<typeof WebchannelSchema>

export const WebchannelFollowSchema = v.partial(
  v.object({
    _embedded: v.partial(v.object({ webchannel: WebchannelSchema })),
    webchannel_id: v.pipe(v.number(), v.integer()),
  }),
)

export type WebchannelFollow = v.InferOutput<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: MarkedEpisodeSchema } },
}
export const TagRequestBody = { content: { 'application/json': { schema: TagSchema } } }

export const postAuthPollHandler = defineHandler({
  json: v.partial(v.object({ token: v.string() })),
  response: v.partial(
    v.object({
      apikey: v.pipe(v.string(), v.description("The user's API key")),
      username: v.pipe(v.string(), v.description("The user's username")),
    }),
  ),
})

export const postAuthStartHandler = defineHandler({
  json: v.object({
    email: v.optional(v.pipe(v.string(), v.description("The user's email address"))),
    email_confirmation: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to email the user a confirmation link'),
    ),
  }),
  response: v.partial(
    v.object({
      confirm_url: v.pipe(
        v.string(),
        v.description('URL where the user can confirm the authentication request'),
      ),
      token: v.pipe(
        v.string(),
        v.description('Authentication token to use in the `poll` endpoint'),
      ),
    }),
  ),
})

export const getAuthValidateHandler = defineHandler({
  response: v.partial(
    v.object({
      premium: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
        ),
      ),
    }),
  ),
})

export const postScrobbleEpisodesHandler = defineHandler({
  json: v.array(
    v.partial(
      v.object({
        episode_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The TVmaze episode ID')),
        marked_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Epoch timestamp for when the user watched the episode, or 0 for unknown.'),
        ),
        type: MarkTypeSchema,
      }),
    ),
  ),
  response: BulkResponseSchema,
})

export const putScrobbleEpisodesEpisodeIdHandler = defineHandler({
  param: v.object({
    episode_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: MarkedEpisodeSchema,
  response: MarkedEpisodeSchema,
})

export const postScrobbleShowsHandler = defineHandler({
  query: v.partial(
    v.object({
      tvmaze_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      thetvdb_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      imdb_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: v.array(
    v.partial(
      v.object({
        airdate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The episode airdate'),
        ),
        episode: v.pipe(v.pipe(v.number(), v.integer()), v.description('The episode number')),
        marked_at: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Epoch timestamp for when the user watched the episode, or 0 for unknown.'),
        ),
        season: v.pipe(v.pipe(v.number(), v.integer()), v.description('The season number')),
        type: MarkTypeSchema,
      }),
    ),
  ),
  response: BulkResponseSchema,
})

export const getScrobbleShowsShowIdHandler = defineHandler({
  param: v.object({
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ embed: v.literal('episode') })),
  response: v.array(MarkedEpisodeSchema),
})

export const getUserEpisodesHandler = defineHandler({
  query: v.partial(
    v.object({
      show_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(MarkedEpisodeSchema),
})

export const getUserEpisodesEpisodeIdHandler = defineHandler({
  param: v.object({
    episode_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: MarkedEpisodeSchema,
})

export const putUserEpisodesEpisodeIdHandler = defineHandler({
  param: v.object({
    episode_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: MarkedEpisodeSchema,
  response: MarkedEpisodeSchema,
})

export const deleteUserEpisodesEpisodeIdHandler = defineHandler({
  param: v.object({
    episode_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserFollowsNetworksHandler = defineHandler({
  query: v.partial(v.object({ embed: v.literal('network') })),
  response: v.array(NetworkFollowSchema),
})

export const getUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: v.object({
    network_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: NetworkFollowSchema,
})

export const putUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: v.object({
    network_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: NetworkFollowSchema,
})

export const deleteUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: v.object({
    network_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserFollowsPeopleHandler = defineHandler({
  query: v.partial(v.object({ embed: v.literal('person') })),
  response: v.array(PersonFollowSchema),
})

export const getUserFollowsPeoplePersonIdHandler = defineHandler({
  param: v.object({
    person_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PersonFollowSchema,
})

export const putUserFollowsPeoplePersonIdHandler = defineHandler({
  param: v.object({
    person_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PersonFollowSchema,
})

export const deleteUserFollowsPeoplePersonIdHandler = defineHandler({
  param: v.object({
    person_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserFollowsShowsHandler = defineHandler({
  query: v.partial(v.object({ embed: v.literal('show') })),
  response: v.array(ShowFollowSchema),
})

export const getUserFollowsShowsShowIdHandler = defineHandler({
  param: v.object({
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ShowFollowSchema,
})

export const putUserFollowsShowsShowIdHandler = defineHandler({
  param: v.object({
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ShowFollowSchema,
})

export const deleteUserFollowsShowsShowIdHandler = defineHandler({
  param: v.object({
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserFollowsWebchannelsHandler = defineHandler({
  query: v.partial(v.object({ embed: v.literal('webchannel') })),
  response: v.array(WebchannelFollowSchema),
})

export const getUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: v.object({
    webchannel_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: WebchannelFollowSchema,
})

export const putUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: v.object({
    webchannel_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: WebchannelFollowSchema,
})

export const deleteUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: v.object({
    webchannel_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserTagsHandler = defineHandler({ response: v.array(TagSchema) })

export const postUserTagsHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const deleteUserTagsTagIdHandler = defineHandler({
  param: v.object({
    tag_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchUserTagsTagIdHandler = defineHandler({
  param: v.object({
    tag_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const getUserTagsTagIdShowsHandler = defineHandler({
  param: v.object({
    tag_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ embed: v.literal('show') })),
  response: v.array(TagInstanceSchema),
})

export const putUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: v.object({
    tag_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TagInstanceSchema,
})

export const deleteUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: v.object({
    tag_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserVotesEpisodesHandler = defineHandler({ response: v.array(EpisodeVoteSchema) })

export const getUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: v.object({
    episode_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: EpisodeVoteSchema,
})

export const putUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: v.object({
    episode_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EpisodeVoteSchema,
  response: EpisodeVoteSchema,
})

export const deleteUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: v.object({
    episode_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserVotesShowsHandler = defineHandler({
  query: v.partial(v.object({ embed: v.literal('show') })),
  response: v.array(ShowVoteSchema),
})

export const getUserVotesShowsShowIdHandler = defineHandler({
  param: v.object({
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ShowVoteSchema,
})

export const putUserVotesShowsShowIdHandler = defineHandler({
  param: v.object({
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ShowVoteSchema,
  response: ShowVoteSchema,
})

export const deleteUserVotesShowsShowIdHandler = defineHandler({
  param: v.object({
    show_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})
