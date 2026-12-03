import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIResponseSimilaritySchema = z.object({
  error: z
    .boolean()
    .meta({ description: 'Whether or not the request was successfully processed or not.' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Error message if the request was unsuccessful.' })
    .exactOptional(),
  response: z
    .object({
      similarity_list: z
        .array(
          z
            .object({
              artist_name: z.string().meta({ description: "Artist's song name." }).exactOptional(),
              artist_url: z.string().meta({ description: 'Artist URL.' }).exactOptional(),
              id: z.int().meta({ description: 'Song internal identifier.' }).exactOptional(),
              index_id: z.int().meta({ description: 'Index internal identifier.' }).exactOptional(),
              lyrics: z.string().meta({ description: 'Song lyrics.' }).exactOptional(),
              percentage: z
                .float32()
                .meta({ description: 'Similarity percentage.' })
                .exactOptional(),
              song_name: z.string().meta({ description: 'Song name.' }).exactOptional(),
              song_url: z.string().meta({ description: 'Song URL.' }).exactOptional(),
            })
            .meta({ description: 'Song similarity item.' }),
        )
        .meta({ description: 'Contains all the similarity items representing songs.' })
        .exactOptional(),
    })
    .meta({ description: 'Contains the response data if the request was successful.' })
    .exactOptional(),
})

export type APIResponseSimilarity = z.infer<typeof APIResponseSimilaritySchema>

export const APIResponseSongSchema = z.object({
  error: z
    .boolean()
    .meta({ description: 'Whether or not the request was successfully processed or not.' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Error message if the request was unsuccessful.' })
    .exactOptional(),
  response: z
    .object({
      results: z
        .array(
          z
            .object({
              id: z.int().meta({ description: 'Song internal identifier.' }).exactOptional(),
              name: z.string().meta({ description: 'Song and Artist name.' }).exactOptional(),
            })
            .meta({ description: 'Song item.' }),
        )
        .meta({ description: 'Contains all the songs.' })
        .exactOptional(),
    })
    .meta({ description: 'Contains the response data if the request was successful.' })
    .exactOptional(),
})

export type APIResponseSong = z.infer<typeof APIResponseSongSchema>

export const postSimilarityByContentHandler = defineHandler({
  json: z.object({
    content: z.string().meta({ description: 'Content for searching similarity.' }).exactOptional(),
  }),
  response: APIResponseSimilaritySchema,
})

export const getSimilarityBySongHandler = defineHandler({
  query: z.object({
    song_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: APIResponseSimilaritySchema,
})

export const getSongSearchHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: APIResponseSongSchema,
})
