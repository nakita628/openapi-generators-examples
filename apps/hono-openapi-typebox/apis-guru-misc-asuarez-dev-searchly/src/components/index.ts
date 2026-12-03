import { Type, type Static } from 'typebox'

export const APIResponseSimilaritySchema = Type.Object(
  {
    error: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the request was successfully processed or not.',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error message if the request was unsuccessful.' }),
    ),
    response: Type.Optional(
      Type.Object(
        {
          similarity_list: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  artist_name: Type.Optional(Type.String({ description: "Artist's song name." })),
                  artist_url: Type.Optional(Type.String({ description: 'Artist URL.' })),
                  id: Type.Optional(Type.Integer({ description: 'Song internal identifier.' })),
                  index_id: Type.Optional(
                    Type.Integer({ description: 'Index internal identifier.' }),
                  ),
                  lyrics: Type.Optional(Type.String({ description: 'Song lyrics.' })),
                  percentage: Type.Optional(Type.Number({ description: 'Similarity percentage.' })),
                  song_name: Type.Optional(Type.String({ description: 'Song name.' })),
                  song_url: Type.Optional(Type.String({ description: 'Song URL.' })),
                },
                { description: 'Song similarity item.' },
              ),
              { description: 'Contains all the similarity items representing songs.' },
            ),
          ),
        },
        { description: 'Contains the response data if the request was successful.' },
      ),
    ),
  },
  { ref: 'APIResponseSimilarity' },
)

export type APIResponseSimilarity = Static<typeof APIResponseSimilaritySchema>

export const APIResponseSongSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the request was successfully processed or not.',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Error message if the request was unsuccessful.' }),
    ),
    response: Type.Optional(
      Type.Object(
        {
          results: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.Integer({ description: 'Song internal identifier.' })),
                  name: Type.Optional(Type.String({ description: 'Song and Artist name.' })),
                },
                { description: 'Song item.' },
              ),
              { description: 'Contains all the songs.' },
            ),
          ),
        },
        { description: 'Contains the response data if the request was successful.' },
      ),
    ),
  },
  { ref: 'APIResponseSong' },
)

export type APIResponseSong = Static<typeof APIResponseSongSchema>
