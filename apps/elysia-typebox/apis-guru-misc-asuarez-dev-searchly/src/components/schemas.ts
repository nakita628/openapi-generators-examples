import { t } from 'elysia'

export const APIResponseSimilaritySchema = t.Object({
  error: t.Optional(
    t.Boolean({ description: 'Whether or not the request was successfully processed or not.' }),
  ),
  message: t.Optional(t.String({ description: 'Error message if the request was unsuccessful.' })),
  response: t.Optional(
    t.Object(
      {
        similarity_list: t.Optional(
          t.Array(
            t.Object(
              {
                artist_name: t.Optional(t.String({ description: "Artist's song name." })),
                artist_url: t.Optional(t.String({ description: 'Artist URL.' })),
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Song internal identifier.',
                  }),
                ),
                index_id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Index internal identifier.',
                  }),
                ),
                lyrics: t.Optional(t.String({ description: 'Song lyrics.' })),
                percentage: t.Optional(
                  t.Number({ format: 'float', description: 'Similarity percentage.' }),
                ),
                song_name: t.Optional(t.String({ description: 'Song name.' })),
                song_url: t.Optional(t.String({ description: 'Song URL.' })),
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
})

export const APIResponseSongSchema = t.Object({
  error: t.Optional(
    t.Boolean({ description: 'Whether or not the request was successfully processed or not.' }),
  ),
  message: t.Optional(t.String({ description: 'Error message if the request was unsuccessful.' })),
  response: t.Optional(
    t.Object(
      {
        results: t.Optional(
          t.Array(
            t.Object(
              {
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Song internal identifier.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Song and Artist name.' })),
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
})
