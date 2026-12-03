import { Schema } from 'effect'

export const APIResponseSimilaritySchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the request was successfully processed or not.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message if the request was unsuccessful.' }),
  ),
  response: Schema.optionalKey(
    Schema.Struct({
      similarity_list: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            artist_name: Schema.optionalKey(
              Schema.String.annotate({ description: "Artist's song name." }),
            ),
            artist_url: Schema.optionalKey(Schema.String.annotate({ description: 'Artist URL.' })),
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Song internal identifier.',
              }),
            ),
            index_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Index internal identifier.',
              }),
            ),
            lyrics: Schema.optionalKey(Schema.String.annotate({ description: 'Song lyrics.' })),
            percentage: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'Similarity percentage.' }),
            ),
            song_name: Schema.optionalKey(Schema.String.annotate({ description: 'Song name.' })),
            song_url: Schema.optionalKey(Schema.String.annotate({ description: 'Song URL.' })),
          }).annotate({ description: 'Song similarity item.' }),
        ).annotate({ description: 'Contains all the similarity items representing songs.' }),
      ),
    }).annotate({ description: 'Contains the response data if the request was successful.' }),
  ),
}).annotate({ identifier: 'APIResponseSimilarity' })

export type APIResponseSimilarity = Schema.Schema.Type<typeof APIResponseSimilaritySchema>

export const APIResponseSongSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the request was successfully processed or not.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message if the request was unsuccessful.' }),
  ),
  response: Schema.optionalKey(
    Schema.Struct({
      results: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Song internal identifier.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Song and Artist name.' }),
            ),
          }).annotate({ description: 'Song item.' }),
        ).annotate({ description: 'Contains all the songs.' }),
      ),
    }).annotate({ description: 'Contains the response data if the request was successful.' }),
  ),
}).annotate({ identifier: 'APIResponseSong' })

export type APIResponseSong = Schema.Schema.Type<typeof APIResponseSongSchema>
