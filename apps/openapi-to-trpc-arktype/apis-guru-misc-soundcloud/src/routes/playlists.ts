import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateUpdatePlaylistRequestSchema,
  MetaUserSchema,
  MetaUsersSchema,
  PlaylistSchema,
  PlaylistsArraySchema,
  PlaylistsSchema,
  TracksListSchema,
  TracksSchema,
} from '../components'

const t = initTRPC.create()

export const playlistsRouter = t.router({
  getPlaylists: t.procedure
    .input(
      type({
        q: 'string',
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'offset?': 'number.integer',
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(PlaylistsSchema).or(PlaylistsArraySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylists: t.procedure
    .input(CreateUpdatePlaylistRequestSchema)
    .output(
      type({
        'artwork_url?': type('string').describe('URL to a JPEG image.'),
        'created_at?': type('string').describe('Created timestamp.'),
        'description?': type('string').describe('Playlist description.'),
        'downloadable?': type('boolean').describe('is downloadable.'),
        'duration?': type('number.integer').describe('Playlist duration.'),
        'ean?': type('string').describe('European Article Number.'),
        'embeddable_by?': type('string').describe('Embeddable by.'),
        'genre?': type('string').describe('Playlist genre.'),
        'id?': type('number.integer').describe('Playlist identifier.'),
        'kind?': type('string').describe('Type of Soundcloud object (playlist).'),
        'label_id?': type('number.integer').describe('Label user identifier.'),
        'label_name?': type('string').describe('Label name.'),
        'last_modified?': type('string').describe('Last modified timestamp.'),
        'license?': type('string').describe('License.'),
        'permalink?': type('string').describe('Playlist permalink.'),
        'permalink_url?': type('string').describe('Playlist permalink URL.'),
        'playlist_type?': type('string').describe('Type of playlist.'),
        'purchase_title?': type('string').describe('Purchase title.'),
        'purchase_url?': type('string').describe('Purchase URL.'),
        'release?': type('string').describe('Release.'),
        'release_day?': type('number.integer').describe('Day of release.'),
        'release_month?': type('number.integer').describe('Month of release.'),
        'release_year?': type('number.integer').describe('Year of release.'),
        'sharing?': type('string').describe('Type of sharing (private/public).'),
        'streamable?': type('boolean').describe('Is streamable.'),
        'tag_list?': type('string').describe('Tags.'),
        'title?': type('string').describe('Playlist title.'),
        'track_count?': type('number.integer').describe('Count of tracks.'),
        'tracks?': type(
          type({
            'artwork_url?': type('string').describe('URL to a JPEG image.'),
            'bpm?': type('number.integer').describe('Tempo.'),
            'comment_count?': type('number.integer').describe('Number of comments.'),
            'commentable?': type('boolean').describe('Is commentable.'),
            'created_at?': type('string').describe('Created timestamp.'),
            'description?': type('string').describe('Track description.'),
            'download_count?': type('number.integer').describe('NUmber of downloads.'),
            'downloadable?': type('string').describe('Is downloadable.'),
            'duration?': type('number.integer').describe('Track duration.'),
            'embeddable_by?': type('string').describe('Embeddable by.'),
            'favoritings_count?': type('number.integer').describe('Number of favoritings.'),
            'genre?': type('string').describe('Genre'),
            'id?': type('number.integer').describe('Track identifier.'),
            'isrc?': type('string').describe('ISRC code.'),
            'key_signature?': type('string').describe('Key signature.'),
            'kind?': type('string').describe('Type of object (track).'),
            'label_name?': type('string').describe('Label user name.'),
            'license?': type('string').describe('License'),
            'permalink_url?': type('string').describe('Permalink URL.'),
            'playback_count?': type('number.integer').describe('Number of plays.'),
            'purchase_title?': type('string').describe('Purchase title.'),
            'purchase_url?': type('string').describe('Purchase URL.'),
            'release?': type('string').describe('Release.'),
            'release_day?': type('number.integer').describe('Day of release.'),
            'release_month?': type('number.integer').describe('Month of release.'),
            'release_year?': type('number.integer').describe('Year of release.'),
            'sharing?': type('string').describe('Type of sharing (public/private).'),
            'stream_url?': type('string').describe('URL to stream.'),
            'streamable?': type('boolean').describe('Is streamable.'),
            'tag_list?': type('string').describe('Tags.'),
            'title?': type('string').describe('Track title.'),
            'uri?': type('string').describe('Track URI.'),
            'user?': MetaUserSchema.describe('User who uploaded a track'),
            'user_favorite?': type('boolean').describe("Is user's favourite."),
            'user_playback_count?': type('number.integer').describe('Number of plays by a user.'),
            'waveform_url?': type('string').describe('Waveform URL.'),
          }).describe('Soundcloud Track object.'),
        )
          .array()
          .describe('List of tracks.'),
        'type?': type('string').describe('Playlist type.'),
        'uri?': type('string').describe('Playlist URI.'),
        'user?': MetaUserSchema,
        'user_id?': type('number.integer').describe('User identifier.'),
      }).describe('Soundcloud Playlist Object'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistId: t.procedure
    .input(
      type({
        playlist_id: 'number.integer',
        'secret_token?': 'string',
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
      }),
    )
    .output(PlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlaylistsPlaylistId: t.procedure
    .input(
      type({
        playlist_id: 'number.integer',
        'playlist?': type({
          'description?': type('string').describe('Description of the playlist'),
          'sharing?': type("'public' | 'private'").describe('public or private'),
          'title?': type('string').describe('Title of the playlist'),
          'tracks?': type(type({ id: type('string').describe('SoundCloud track id') }))
            .array()
            .describe('List of tracks to add to playlist'),
        }),
      }),
    )
    .output(
      type({
        'artwork_url?': type('string').describe('URL to a JPEG image.'),
        'created_at?': type('string').describe('Created timestamp.'),
        'description?': type('string').describe('Playlist description.'),
        'downloadable?': type('boolean').describe('is downloadable.'),
        'duration?': type('number.integer').describe('Playlist duration.'),
        'ean?': type('string').describe('European Article Number.'),
        'embeddable_by?': type('string').describe('Embeddable by.'),
        'genre?': type('string').describe('Playlist genre.'),
        'id?': type('number.integer').describe('Playlist identifier.'),
        'kind?': type('string').describe('Type of Soundcloud object (playlist).'),
        'label_id?': type('number.integer').describe('Label user identifier.'),
        'label_name?': type('string').describe('Label name.'),
        'last_modified?': type('string').describe('Last modified timestamp.'),
        'license?': type('string').describe('License.'),
        'permalink?': type('string').describe('Playlist permalink.'),
        'permalink_url?': type('string').describe('Playlist permalink URL.'),
        'playlist_type?': type('string').describe('Type of playlist.'),
        'purchase_title?': type('string').describe('Purchase title.'),
        'purchase_url?': type('string').describe('Purchase URL.'),
        'release?': type('string').describe('Release.'),
        'release_day?': type('number.integer').describe('Day of release.'),
        'release_month?': type('number.integer').describe('Month of release.'),
        'release_year?': type('number.integer').describe('Year of release.'),
        'sharing?': type('string').describe('Type of sharing (private/public).'),
        'streamable?': type('boolean').describe('Is streamable.'),
        'tag_list?': type('string').describe('Tags.'),
        'title?': type('string').describe('Playlist title.'),
        'track_count?': type('number.integer').describe('Count of tracks.'),
        'tracks?': type(
          type({
            'artwork_url?': type('string').describe('URL to a JPEG image.'),
            'bpm?': type('number.integer').describe('Tempo.'),
            'comment_count?': type('number.integer').describe('Number of comments.'),
            'commentable?': type('boolean').describe('Is commentable.'),
            'created_at?': type('string').describe('Created timestamp.'),
            'description?': type('string').describe('Track description.'),
            'download_count?': type('number.integer').describe('NUmber of downloads.'),
            'downloadable?': type('string').describe('Is downloadable.'),
            'duration?': type('number.integer').describe('Track duration.'),
            'embeddable_by?': type('string').describe('Embeddable by.'),
            'favoritings_count?': type('number.integer').describe('Number of favoritings.'),
            'genre?': type('string').describe('Genre'),
            'id?': type('number.integer').describe('Track identifier.'),
            'isrc?': type('string').describe('ISRC code.'),
            'key_signature?': type('string').describe('Key signature.'),
            'kind?': type('string').describe('Type of object (track).'),
            'label_name?': type('string').describe('Label user name.'),
            'license?': type('string').describe('License'),
            'permalink_url?': type('string').describe('Permalink URL.'),
            'playback_count?': type('number.integer').describe('Number of plays.'),
            'purchase_title?': type('string').describe('Purchase title.'),
            'purchase_url?': type('string').describe('Purchase URL.'),
            'release?': type('string').describe('Release.'),
            'release_day?': type('number.integer').describe('Day of release.'),
            'release_month?': type('number.integer').describe('Month of release.'),
            'release_year?': type('number.integer').describe('Year of release.'),
            'sharing?': type('string').describe('Type of sharing (public/private).'),
            'stream_url?': type('string').describe('URL to stream.'),
            'streamable?': type('boolean').describe('Is streamable.'),
            'tag_list?': type('string').describe('Tags.'),
            'title?': type('string').describe('Track title.'),
            'uri?': type('string').describe('Track URI.'),
            'user?': MetaUserSchema.describe('User who uploaded a track'),
            'user_favorite?': type('boolean').describe("Is user's favourite."),
            'user_playback_count?': type('number.integer').describe('Number of plays by a user.'),
            'waveform_url?': type('string').describe('Waveform URL.'),
          }).describe('Soundcloud Track object.'),
        )
          .array()
          .describe('List of tracks.'),
        'type?': type('string').describe('Playlist type.'),
        'uri?': type('string').describe('Playlist URI.'),
        'user?': MetaUserSchema,
        'user_id?': type('number.integer').describe('User identifier.'),
      }).describe('Soundcloud Playlist Object'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistId: t.procedure
    .input(type({ playlist_id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdReposters: t.procedure
    .input(
      type({
        playlist_id: 'number.integer',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(MetaUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdTracks: t.procedure
    .input(
      type({
        playlist_id: 'number.integer',
        'secret_token?': 'string',
        'access?': type("'playable' | 'preview' | 'blocked'").array(),
        'linked_partitioning?': 'boolean',
      }),
    )
    .output(type(TracksSchema).or(TracksListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
