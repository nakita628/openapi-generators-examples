import { Elysia, t } from 'elysia'
import { APIResponseSongSchema } from '../../components/schemas'
import { SongModel } from './model'

export const song = new Elysia()
  .model({ APIResponseSong: APIResponseSongSchema })
  .get('/song/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SongModel.srcSearchlyApiV1ControllersSongSearchQuery,
    response: { 200: 'APIResponseSong', default: t.Void() },
    detail: {
      tags: ['song'],
      summary: 'API endpoint to search songs from the database given a query',
      description:
        'Endpoint for an end-user client to search songs from the database given a String query.\n\nIf you want to run the /song/search operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/song/search\n```\n',
      operationId: 'src.searchly.api.v1.controllers.song.search',
    },
  })
