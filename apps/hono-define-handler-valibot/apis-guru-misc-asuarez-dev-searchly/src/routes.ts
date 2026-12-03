import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIResponseSimilaritySchema = v.partial(
  v.object({
    error: v.pipe(
      v.boolean(),
      v.description('Whether or not the request was successfully processed or not.'),
    ),
    message: v.pipe(v.string(), v.description('Error message if the request was unsuccessful.')),
    response: v.pipe(
      v.partial(
        v.object({
          similarity_list: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    artist_name: v.pipe(v.string(), v.description("Artist's song name.")),
                    artist_url: v.pipe(v.string(), v.description('Artist URL.')),
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Song internal identifier.'),
                    ),
                    index_id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Index internal identifier.'),
                    ),
                    lyrics: v.pipe(v.string(), v.description('Song lyrics.')),
                    percentage: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Similarity percentage.'),
                    ),
                    song_name: v.pipe(v.string(), v.description('Song name.')),
                    song_url: v.pipe(v.string(), v.description('Song URL.')),
                  }),
                ),
                v.description('Song similarity item.'),
              ),
            ),
            v.description('Contains all the similarity items representing songs.'),
          ),
        }),
      ),
      v.description('Contains the response data if the request was successful.'),
    ),
  }),
)

export type APIResponseSimilarity = v.InferOutput<typeof APIResponseSimilaritySchema>

export const APIResponseSongSchema = v.partial(
  v.object({
    error: v.pipe(
      v.boolean(),
      v.description('Whether or not the request was successfully processed or not.'),
    ),
    message: v.pipe(v.string(), v.description('Error message if the request was unsuccessful.')),
    response: v.pipe(
      v.partial(
        v.object({
          results: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Song internal identifier.'),
                    ),
                    name: v.pipe(v.string(), v.description('Song and Artist name.')),
                  }),
                ),
                v.description('Song item.'),
              ),
            ),
            v.description('Contains all the songs.'),
          ),
        }),
      ),
      v.description('Contains the response data if the request was successful.'),
    ),
  }),
)

export type APIResponseSong = v.InferOutput<typeof APIResponseSongSchema>

export const postSimilarityByContentHandler = defineHandler({
  json: v.partial(
    v.object({ content: v.pipe(v.string(), v.description('Content for searching similarity.')) }),
  ),
  response: APIResponseSimilaritySchema,
})

export const getSimilarityBySongHandler = defineHandler({
  query: v.object({
    song_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: APIResponseSimilaritySchema,
})

export const getSongSearchHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: APIResponseSongSchema,
})
