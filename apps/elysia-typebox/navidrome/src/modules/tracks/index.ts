import { Elysia, t } from 'elysia'
import {
  EntityRefSchema,
  TrackSchema,
  TrackAudioSchema,
  TrackDatesSchema,
  TrackFileSchema,
  TrackLibrarySchema,
  TrackListSchema,
  TrackMusicBrainzSchema,
  TrackParticipantSchema,
  TrackReplayGainSchema,
  TrackResponseSchema,
} from '../../components/schemas'
import { TracksModel } from './model'

export const tracks = new Elysia()
  .model({
    EntityRef: EntityRefSchema,
    Track: TrackSchema,
    TrackAudio: TrackAudioSchema,
    TrackDates: TrackDatesSchema,
    TrackFile: TrackFileSchema,
    TrackLibrary: TrackLibrarySchema,
    TrackList: TrackListSchema,
    TrackMusicBrainz: TrackMusicBrainzSchema,
    TrackParticipant: TrackParticipantSchema,
    TrackReplayGain: TrackReplayGainSchema,
    TrackResponse: TrackResponseSchema,
  })
  .get('/tracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TracksModel.listTracksQuery,
    response: { 200: 'TrackList', 400: t.Void(), 401: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['tracks'],
      summary: 'List tracks',
      description:
        'Tracks in the libraries the caller can access, with the extras named in `include`. Tracks whose file is missing are not listed.',
      operationId: 'listTracks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/tracks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TracksModel.getTrackParams,
    query: TracksModel.getTrackQuery,
    response: {
      200: 'TrackResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tracks'],
      summary: 'Get a track',
      description:
        'One track, with the extras named in `include`. A track in a library the caller cannot access, or whose file is missing, answers 404.',
      operationId: 'getTrack',
      security: [{ bearerAuth: [] }],
    },
  })
