import { resolver } from 'hono-openapi'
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
  .meta({ ref: 'BulkResponse' })

export type BulkResponse = z.infer<typeof BulkResponseSchema>

export const EpisodeSchema = z.object({}).meta({ ref: 'Episode' })

export type Episode = z.infer<typeof EpisodeSchema>

export const EpisodeVoteSchema = z
  .object({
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
  .meta({ ref: 'EpisodeVote' })

export type EpisodeVote = z.infer<typeof EpisodeVoteSchema>

export const MarkTypeSchema = z
  .any()
  .meta({ description: '0 for watched, 1 for acquired, 2 for skipped' })
  .meta({ ref: 'MarkType' })

export type MarkType = z.infer<typeof MarkTypeSchema>

export const MarkedEpisodeSchema = z
  .object({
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
  .meta({ ref: 'MarkedEpisode' })

export type MarkedEpisode = z.infer<typeof MarkedEpisodeSchema>

export const NetworkSchema = z.object({}).meta({ ref: 'Network' })

export type Network = z.infer<typeof NetworkSchema>

export const NetworkFollowSchema = z
  .object({
    _embedded: z.object({ network: NetworkSchema.exactOptional() }).exactOptional(),
    network_id: z.int().exactOptional(),
  })
  .meta({ ref: 'NetworkFollow' })

export type NetworkFollow = z.infer<typeof NetworkFollowSchema>

export const PersonSchema = z.object({}).meta({ ref: 'Person' })

export type Person = z.infer<typeof PersonSchema>

export const PersonFollowSchema = z
  .object({
    _embedded: z.object({ person: PersonSchema.exactOptional() }).exactOptional(),
    person_id: z.int().exactOptional(),
  })
  .meta({ ref: 'PersonFollow' })

export type PersonFollow = z.infer<typeof PersonFollowSchema>

export const ShowSchema = z.object({}).meta({ ref: 'Show' })

export type Show = z.infer<typeof ShowSchema>

export const ShowFollowSchema = z
  .object({
    _embedded: z.object({ show: ShowSchema.exactOptional() }).exactOptional(),
    show_id: z.int().exactOptional(),
  })
  .meta({ ref: 'ShowFollow' })

export type ShowFollow = z.infer<typeof ShowFollowSchema>

export const ShowVoteSchema = z
  .object({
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
  .meta({ ref: 'ShowVote' })

export type ShowVote = z.infer<typeof ShowVoteSchema>

export const TagSchema = z
  .object({
    id: z.int().meta({ readOnly: true }).exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagInstanceSchema = z
  .object({
    _embedded: z.object({ show: ShowSchema.exactOptional() }).exactOptional(),
    show_id: z.int().exactOptional(),
  })
  .meta({ ref: 'TagInstance' })

export type TagInstance = z.infer<typeof TagInstanceSchema>

export const WebchannelSchema = z.object({}).meta({ ref: 'Webchannel' })

export type Webchannel = z.infer<typeof WebchannelSchema>

export const WebchannelFollowSchema = z
  .object({
    _embedded: z.object({ webchannel: WebchannelSchema.exactOptional() }).exactOptional(),
    webchannel_id: z.int().exactOptional(),
  })
  .meta({ ref: 'WebchannelFollow' })

export type WebchannelFollow = z.infer<typeof WebchannelFollowSchema>

export const UsertokenSecurityScheme = { scheme: 'basic', type: 'http' }

export const MarkedEpisodeRequestBody = {
  content: { 'application/json': { schema: resolver(MarkedEpisodeSchema) } },
}
export const TagRequestBody = { content: { 'application/json': { schema: resolver(TagSchema) } } }
