import { t } from 'elysia'
import {
  AlbumObjectSchema,
  ArtistObjectSchema,
  AudioAnalysisObjectSchema,
  AudioFeaturesObjectSchema,
  AudiobookObjectSchema,
  CategoryObjectSchema,
  ChapterObjectSchema,
  CurrentlyPlayingContextObjectSchema,
  CurrentlyPlayingObjectSchema,
  CursorPagingPlayHistoryObjectSchema,
  CursorPagingSimplifiedArtistObjectSchema,
  DevicesObjectSchema,
  EpisodeObjectSchema,
  ErrorObjectSchema,
  ImageObjectSchema,
  PagingArtistObjectSchema,
  PagingFeaturedPlaylistObjectSchema,
  PagingObjectSchema,
  PagingPlaylistObjectSchema,
  PagingPlaylistTrackObjectSchema,
  PagingSavedAlbumObjectSchema,
  PagingSavedAudiobookObjectSchema,
  PagingSavedEpisodeObjectSchema,
  PagingSavedShowObjectSchema,
  PagingSavedTrackObjectSchema,
  PagingSimplifiedAlbumObjectSchema,
  PagingSimplifiedArtistObjectSchema,
  PagingSimplifiedAudiobookObjectSchema,
  PagingSimplifiedChapterObjectSchema,
  PagingSimplifiedEpisodeObjectSchema,
  PagingSimplifiedShowObjectSchema,
  PagingSimplifiedTrackObjectSchema,
  PagingTrackObjectSchema,
  PlaylistObjectSchema,
  PrivateUserObjectSchema,
  PublicUserObjectSchema,
  QueueObjectSchema,
  RecommendationsObjectSchema,
  ShowObjectSchema,
  SimplifiedShowObjectSchema,
  TrackObjectSchema,
} from './schemas'

export const ArrayOfBooleansResponseSchema = t.Array(t.Boolean(), { example: [false, true] })

export const ArrayOfImagesResponseSchema = t.Array(ImageObjectSchema)

export const CursorPagedArtistsResponseSchema = t.Object({
  artists: CursorPagingSimplifiedArtistObjectSchema,
})

export const CursorPagedPlayHistoryResponseSchema = CursorPagingPlayHistoryObjectSchema

export const ForbiddenResponseSchema = t.Object({ error: ErrorObjectSchema })

export const ManyAlbumsResponseSchema = t.Object({ albums: t.Array(AlbumObjectSchema) })

export const ManyArtistsResponseSchema = t.Object({ artists: t.Array(ArtistObjectSchema) })

export const ManyAudioFeaturesResponseSchema = t.Object({
  audio_features: t.Array(AudioFeaturesObjectSchema),
})

export const ManyAudiobooksResponseSchema = t.Object({ audiobooks: t.Array(AudiobookObjectSchema) })

export const ManyChaptersResponseSchema = t.Object({ chapters: t.Array(ChapterObjectSchema) })

export const ManyDevicesResponseSchema = DevicesObjectSchema

export const ManyEpisodesResponseSchema = t.Object({ episodes: t.Array(EpisodeObjectSchema) })

export const ManyGenresResponseSchema = t.Object({
  genres: t.Array(t.String(), { example: ['alternative', 'samba'] }),
})

export const ManySimplifiedShowsResponseSchema = t.Object({
  shows: t.Array(SimplifiedShowObjectSchema),
})

export const ManyTracksResponseSchema = t.Object({ tracks: t.Array(TrackObjectSchema) })

export const MarketsResponseSchema = t.Object({
  markets: t.Optional(t.Array(t.String(), { example: ['CA', 'BR', 'IT'] })),
})

export const OneAlbumResponseSchema = AlbumObjectSchema

export const OneArtistResponseSchema = ArtistObjectSchema

export const OneAudioAnalysisResponseSchema = AudioAnalysisObjectSchema

export const OneAudioFeaturesResponseSchema = AudioFeaturesObjectSchema

export const OneAudiobookResponseSchema = AudiobookObjectSchema

export const OneCategoryResponseSchema = CategoryObjectSchema

export const OneChapterResponseSchema = ChapterObjectSchema

export const OneCurrentlyPlayingResponseSchema = CurrentlyPlayingContextObjectSchema

export const OneCurrentlyPlayingTrackResponseSchema = CurrentlyPlayingObjectSchema

export const OneEpisodeResponseSchema = EpisodeObjectSchema

export const OnePlaylistResponseSchema = PlaylistObjectSchema

export const OnePrivateUserResponseSchema = PrivateUserObjectSchema

export const OnePublicUserResponseSchema = PublicUserObjectSchema

export const OneRecommendationsResponseSchema = RecommendationsObjectSchema

export const OneShowResponseSchema = ShowObjectSchema

export const OneTrackResponseSchema = TrackObjectSchema

export const PagedAlbumsResponseSchema = t.Object({ albums: PagingSimplifiedAlbumObjectSchema })

export const PagedCategoriesResponseSchema = t.Object({
  categories: t.Intersect([
    PagingObjectSchema,
    t.Object({ items: t.Optional(t.Array(CategoryObjectSchema)) }),
  ]),
})

export const PagedFeaturedPlaylistsResponseSchema = PagingFeaturedPlaylistObjectSchema

export const PagedPlaylistsResponseSchema = PagingPlaylistObjectSchema

export const PagingArtistObjectResponseSchema = PagingArtistObjectSchema

export const PagingPlaylistTrackObjectResponseSchema = PagingPlaylistTrackObjectSchema

export const PagingSavedAlbumObjectResponseSchema = PagingSavedAlbumObjectSchema

export const PagingSavedAudiobookObjectResponseSchema = PagingSavedAudiobookObjectSchema

export const PagingSavedEpisodeObjectResponseSchema = PagingSavedEpisodeObjectSchema

export const PagingSavedShowObjectResponseSchema = PagingSavedShowObjectSchema

export const PagingSavedTrackObjectResponseSchema = PagingSavedTrackObjectSchema

export const PagingSimplifiedAlbumObjectResponseSchema = PagingSimplifiedAlbumObjectSchema

export const PagingSimplifiedArtistObjectResponseSchema = PagingSimplifiedArtistObjectSchema

export const PagingSimplifiedAudiobookObjectResponseSchema = PagingSimplifiedAudiobookObjectSchema

export const PagingSimplifiedChapterObjectResponseSchema = PagingSimplifiedChapterObjectSchema

export const PagingSimplifiedEpisodeObjectResponseSchema = PagingSimplifiedEpisodeObjectSchema

export const PagingSimplifiedShowObjectResponseSchema = PagingSimplifiedShowObjectSchema

export const PagingSimplifiedTrackObjectResponseSchema = PagingSimplifiedTrackObjectSchema

export const PagingTrackObjectResponseSchema = PagingTrackObjectSchema

export const PlaylistSnapshotIdResponseSchema = t.Object({
  snapshot_id: t.Optional(t.String({ example: 'abc' })),
})

export const QueueResponseSchema = QueueObjectSchema

export const SearchItemsResponseSchema = t.Object({
  albums: t.Optional(PagingSimplifiedAlbumObjectSchema),
  artists: t.Optional(PagingArtistObjectSchema),
  audiobooks: t.Optional(PagingSimplifiedAudiobookObjectSchema),
  episodes: t.Optional(PagingSimplifiedEpisodeObjectSchema),
  playlists: t.Optional(PagingPlaylistObjectSchema),
  shows: t.Optional(PagingSimplifiedShowObjectSchema),
  tracks: t.Optional(PagingTrackObjectSchema),
})

export const TooManyRequestsResponseSchema = t.Object({ error: ErrorObjectSchema })

export const UnauthorizedResponseSchema = t.Object({ error: ErrorObjectSchema })
