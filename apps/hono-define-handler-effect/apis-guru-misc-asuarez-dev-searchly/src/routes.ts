import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
})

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
})

export type APIResponseSong = Schema.Schema.Type<typeof APIResponseSongSchema>

export const postSimilarityByContentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.optionalKey(
        Schema.String.annotate({ description: 'Content for searching similarity.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIResponseSimilaritySchema),
})

export const getSimilarityBySongHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      song_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  response: Schema.toStandardSchemaV1(APIResponseSimilaritySchema),
})

export const getSongSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(APIResponseSongSchema),
})
