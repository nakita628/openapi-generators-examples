import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const APIResponseSimilaritySchema = type({
  'error?': type('boolean').describe(
    'Whether or not the request was successfully processed or not.',
  ),
  'message?': type('string').describe('Error message if the request was unsuccessful.'),
  'response?': type({
    'similarity_list?': type(
      type({
        'artist_name?': type('string').describe("Artist's song name."),
        'artist_url?': type('string').describe('Artist URL.'),
        'id?': type('number.integer').describe('Song internal identifier.'),
        'index_id?': type('number.integer').describe('Index internal identifier.'),
        'lyrics?': type('string').describe('Song lyrics.'),
        'percentage?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Similarity percentage.'),
        'song_name?': type('string').describe('Song name.'),
        'song_url?': type('string').describe('Song URL.'),
      }).describe('Song similarity item.'),
    )
      .array()
      .describe('Contains all the similarity items representing songs.'),
  }).describe('Contains the response data if the request was successful.'),
}).configure({ ref: 'APIResponseSimilarity' })

export type APIResponseSimilarity = typeof APIResponseSimilaritySchema.infer

export const APIResponseSongSchema = type({
  'error?': type('boolean').describe(
    'Whether or not the request was successfully processed or not.',
  ),
  'message?': type('string').describe('Error message if the request was unsuccessful.'),
  'response?': type({
    'results?': type(
      type({
        'id?': type('number.integer').describe('Song internal identifier.'),
        'name?': type('string').describe('Song and Artist name.'),
      }).describe('Song item.'),
    )
      .array()
      .describe('Contains all the songs.'),
  }).describe('Contains the response data if the request was successful.'),
}).configure({ ref: 'APIResponseSong' })

export type APIResponseSong = typeof APIResponseSongSchema.infer
