import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BulkResponseSchema = z
  .array(
    z.object({
      code: z
        .int()
        .meta({ description: 'The HTTP code that corresponds to this item' })
        .exactOptional(),
      errors: z
        .object({})
        .meta({ description: 'A list of validation errors for this item (in case of error)' })
        .exactOptional(),
      input: z
        .object({})
        .meta({ description: 'The request data that belonged to this response (in case of error)' })
        .exactOptional(),
      message: z
        .string()
        .meta({ description: 'A human-readable error message (in case of error)' })
        .exactOptional(),
      result: z
        .object({})
        .meta({ description: 'The resulting created/updated object (in case of success)' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A list of responses to your bulk input, ordered the same as your input' })

export type BulkResponse = z.infer<typeof BulkResponseSchema>

export const EpisodeSchema = z.object({})

export type Episode = z.infer<typeof EpisodeSchema>

export const EpisodeVoteSchema = z.object({
  episode_id: z.int().meta({ readOnly: true }).exactOptional(),
  vote: z.int().min(1).max(10).meta({ description: 'The vote number' }).exactOptional(),
  voted_at: z
    .int()
    .meta({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    })
    .exactOptional(),
})

export type EpisodeVote = z.infer<typeof EpisodeVoteSchema>

export const MarkTypeSchema = z
  .any()
  .meta({ description: '0 for watched, 1 for acquired, 2 for skipped' })

export type MarkType = z.infer<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = z.object({
  _embedded: z.object({ episode: EpisodeSchema.exactOptional() }).exactOptional(),
  episode_id: z.int().meta({ readOnly: true }).exactOptional(),
  marked_at: z
    .int()
    .meta({
      description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
    })
    .exactOptional(),
  type: MarkTypeSchema.exactOptional(),
})

export type MarkedEpisode = z.infer<typeof MarkedEpisodeSchema>

export const NetworkSchema = z.object({})

export type Network = z.infer<typeof NetworkSchema>

export const NetworkFollowSchema = z.object({
  _embedded: z.object({ network: NetworkSchema.exactOptional() }).exactOptional(),
  network_id: z.int().exactOptional(),
})

export type NetworkFollow = z.infer<typeof NetworkFollowSchema>

export const PersonSchema = z.object({})

export type Person = z.infer<typeof PersonSchema>

export const PersonFollowSchema = z.object({
  _embedded: z.object({ person: PersonSchema.exactOptional() }).exactOptional(),
  person_id: z.int().exactOptional(),
})

export type PersonFollow = z.infer<typeof PersonFollowSchema>

export const ShowSchema = z.object({})

export type Show = z.infer<typeof ShowSchema>

export const ShowFollowSchema = z.object({
  _embedded: z.object({ show: ShowSchema.exactOptional() }).exactOptional(),
  show_id: z.int().exactOptional(),
})

export type ShowFollow = z.infer<typeof ShowFollowSchema>

export const ShowVoteSchema = z.object({
  show_id: z.int().meta({ readOnly: true }).exactOptional(),
  vote: z.int().min(1).max(10).meta({ description: 'The vote number' }).exactOptional(),
  voted_at: z
    .int()
    .meta({
      description: 'Epoch timestamp for when the user voted for the episode',
      readOnly: true,
    })
    .exactOptional(),
})

export type ShowVote = z.infer<typeof ShowVoteSchema>

export const TagSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TagInstanceSchema = z.object({
  _embedded: z.object({ show: ShowSchema.exactOptional() }).exactOptional(),
  show_id: z.int().exactOptional(),
})

export type TagInstance = z.infer<typeof TagInstanceSchema>

export const WebchannelSchema = z.object({})

export type Webchannel = z.infer<typeof WebchannelSchema>

export const WebchannelFollowSchema = z.object({
  _embedded: z.object({ webchannel: WebchannelSchema.exactOptional() }).exactOptional(),
  webchannel_id: z.int().exactOptional(),
})

export type WebchannelFollow = z.infer<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: MarkedEpisodeSchema } },
}
export const TagRequestBody = { content: { 'application/json': { schema: TagSchema } } }

export const postAuthPollHandler = defineHandler({
  json: z.object({ token: z.string().exactOptional() }),
  response: z.object({
    apikey: z.string().meta({ description: "The user's API key" }).exactOptional(),
    username: z.string().meta({ description: "The user's username" }).exactOptional(),
  }),
})

export const postAuthStartHandler = defineHandler({
  json: z.object({
    email: z.string().meta({ description: "The user's email address" }).exactOptional(),
    email_confirmation: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to email the user a confirmation link' })
      .exactOptional(),
  }),
  response: z.object({
    confirm_url: z
      .string()
      .meta({ description: 'URL where the user can confirm the authentication request' })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'Authentication token to use in the `poll` endpoint' })
      .exactOptional(),
  }),
})

export const getAuthValidateHandler = defineHandler({
  response: z.object({
    premium: z
      .int()
      .meta({
        description:
          "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
      })
      .exactOptional(),
  }),
})

export const postScrobbleEpisodesHandler = defineHandler({
  json: z.array(
    z.object({
      episode_id: z.int().meta({ description: 'The TVmaze episode ID' }).exactOptional(),
      marked_at: z
        .int()
        .meta({
          description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        })
        .exactOptional(),
      type: MarkTypeSchema.exactOptional(),
    }),
  ),
  response: BulkResponseSchema,
})

export const putScrobbleEpisodesEpisodeIdHandler = defineHandler({
  param: z.object({
    episode_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: MarkedEpisodeSchema,
  response: MarkedEpisodeSchema,
})

export const postScrobbleShowsHandler = defineHandler({
  query: z.object({
    tvmaze_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    thetvdb_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    imdb_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: z.array(
    z.object({
      airdate: z.iso.date().meta({ description: 'The episode airdate' }).exactOptional(),
      episode: z.int().meta({ description: 'The episode number' }).exactOptional(),
      marked_at: z
        .int()
        .meta({
          description: 'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
        })
        .exactOptional(),
      season: z.int().meta({ description: 'The season number' }).exactOptional(),
      type: MarkTypeSchema.exactOptional(),
    }),
  ),
  response: BulkResponseSchema,
})

export const getScrobbleShowsShowIdHandler = defineHandler({
  param: z.object({
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ embed: z.literal('episode').exactOptional() }),
  response: z.array(MarkedEpisodeSchema),
})

export const getUserEpisodesHandler = defineHandler({
  query: z.object({
    show_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(MarkedEpisodeSchema),
})

export const getUserEpisodesEpisodeIdHandler = defineHandler({
  param: z.object({
    episode_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: MarkedEpisodeSchema,
})

export const putUserEpisodesEpisodeIdHandler = defineHandler({
  param: z.object({
    episode_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: MarkedEpisodeSchema,
  response: MarkedEpisodeSchema,
})

export const deleteUserEpisodesEpisodeIdHandler = defineHandler({
  param: z.object({
    episode_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserFollowsNetworksHandler = defineHandler({
  query: z.object({ embed: z.literal('network').exactOptional() }),
  response: z.array(NetworkFollowSchema),
})

export const getUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: z.object({
    network_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: NetworkFollowSchema,
})

export const putUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: z.object({
    network_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: NetworkFollowSchema,
})

export const deleteUserFollowsNetworksNetworkIdHandler = defineHandler({
  param: z.object({
    network_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserFollowsPeopleHandler = defineHandler({
  query: z.object({ embed: z.literal('person').exactOptional() }),
  response: z.array(PersonFollowSchema),
})

export const getUserFollowsPeoplePersonIdHandler = defineHandler({
  param: z.object({
    person_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PersonFollowSchema,
})

export const putUserFollowsPeoplePersonIdHandler = defineHandler({
  param: z.object({
    person_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PersonFollowSchema,
})

export const deleteUserFollowsPeoplePersonIdHandler = defineHandler({
  param: z.object({
    person_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserFollowsShowsHandler = defineHandler({
  query: z.object({ embed: z.literal('show').exactOptional() }),
  response: z.array(ShowFollowSchema),
})

export const getUserFollowsShowsShowIdHandler = defineHandler({
  param: z.object({
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ShowFollowSchema,
})

export const putUserFollowsShowsShowIdHandler = defineHandler({
  param: z.object({
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ShowFollowSchema,
})

export const deleteUserFollowsShowsShowIdHandler = defineHandler({
  param: z.object({
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserFollowsWebchannelsHandler = defineHandler({
  query: z.object({ embed: z.literal('webchannel').exactOptional() }),
  response: z.array(WebchannelFollowSchema),
})

export const getUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: z.object({
    webchannel_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WebchannelFollowSchema,
})

export const putUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: z.object({
    webchannel_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: WebchannelFollowSchema,
})

export const deleteUserFollowsWebchannelsWebchannelIdHandler = defineHandler({
  param: z.object({
    webchannel_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserTagsHandler = defineHandler({ response: z.array(TagSchema) })

export const postUserTagsHandler = defineHandler({ json: TagSchema, response: TagSchema })

export const deleteUserTagsTagIdHandler = defineHandler({
  param: z.object({
    tag_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchUserTagsTagIdHandler = defineHandler({
  param: z.object({
    tag_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TagSchema,
  response: TagSchema,
})

export const getUserTagsTagIdShowsHandler = defineHandler({
  param: z.object({
    tag_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ embed: z.literal('show').exactOptional() }),
  response: z.array(TagInstanceSchema),
})

export const putUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: z.object({
    tag_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TagInstanceSchema,
})

export const deleteUserTagsTagIdShowsShowIdHandler = defineHandler({
  param: z.object({
    tag_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserVotesEpisodesHandler = defineHandler({ response: z.array(EpisodeVoteSchema) })

export const getUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: z.object({
    episode_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: EpisodeVoteSchema,
})

export const putUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: z.object({
    episode_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EpisodeVoteSchema,
  response: EpisodeVoteSchema,
})

export const deleteUserVotesEpisodesEpisodeIdHandler = defineHandler({
  param: z.object({
    episode_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserVotesShowsHandler = defineHandler({
  query: z.object({ embed: z.literal('show').exactOptional() }),
  response: z.array(ShowVoteSchema),
})

export const getUserVotesShowsShowIdHandler = defineHandler({
  param: z.object({
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ShowVoteSchema,
})

export const putUserVotesShowsShowIdHandler = defineHandler({
  param: z.object({
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ShowVoteSchema,
  response: ShowVoteSchema,
})

export const deleteUserVotesShowsShowIdHandler = defineHandler({
  param: z.object({
    show_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})
