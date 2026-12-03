import { t, type UnwrapSchema } from 'elysia'
import {
  AdvancedSearchFilterParamsSchema,
  AlbumForApiContractSchema,
  AlbumForUserForApiContractSchema,
  AlbumReviewContractSchema,
  CommentForApiContractSchema,
  DiscussionFolderContractSchema,
  DiscussionTopicContractSchema,
  RatedSongForUserForApiContractSchema,
  ReleaseEventForApiContractSchema,
  SongForApiContractSchema,
  SongInAlbumForApiContractSchema,
  TagBaseContractSchema,
  TagForApiContractSchema,
} from '../../components/schemas'

export const ApiModel = {
  getApiActivityEntriesQuery: t.Object({
    before: t.Optional(t.Date()),
    since: t.Optional(t.Date()),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    editEvent: t.Optional(
      t.UnionEnum(['Created', 'Updated', 'Deleted', 'Restored'], { default: undefined }),
    ),
    entryType: t.Optional(
      t.UnionEnum(
        [
          'Undefined',
          'Album',
          'Artist',
          'DiscussionTopic',
          'PV',
          'ReleaseEvent',
          'ReleaseEventSeries',
          'Song',
          'SongList',
          'Tag',
          'User',
          'Venue',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.UnionEnum(['None', 'ArchivedVersion', 'Entry'], { default: undefined })),
    entryFields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Description',
          'MainPicture',
          'Names',
          'PVs',
          'Tags',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    sortRule: t.Optional(
      t.UnionEnum(['CreateDateDescending', 'CreateDate'], { default: undefined }),
    ),
  }),
  getApiAlbumsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    discTypes: t.Optional(
      t.UnionEnum(
        [
          'Unknown',
          'Album',
          'Single',
          'EP',
          'SplitAlbum',
          'Compilation',
          'Video',
          'Artbook',
          'Game',
          'Fanmade',
          'Instrumental',
          'Other',
        ],
        { default: undefined },
      ),
    ),
    'tagName[]': t.Optional(t.Array(t.String())),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childTags: t.Optional(t.Boolean({ default: false })),
    'artistId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    artistParticipationStatus: t.Optional(
      t.UnionEnum(['Everything', 'OnlyMainAlbums', 'OnlyCollaborations'], { default: undefined }),
    ),
    childVoicebanks: t.Optional(t.Boolean({ default: false })),
    includeMembers: t.Optional(t.Boolean({ default: false })),
    barcode: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['Draft', 'Finished', 'Approved', 'Locked'], { default: undefined }),
    ),
    releaseDateAfter: t.Optional(t.Date()),
    releaseDateBefore: t.Optional(t.Date()),
    advancedFilters: t.Optional(t.Array(AdvancedSearchFilterParamsSchema)),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'None',
          'Name',
          'ReleaseDate',
          'ReleaseDateWithNulls',
          'AdditionDate',
          'RatingAverage',
          'RatingTotal',
          'NameThenReleaseDate',
          'CollectionCount',
        ],
        { default: undefined },
      ),
    ),
    preferAccurateMatches: t.Optional(t.Boolean({ default: false })),
    deleted: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'Discs',
          'Identifiers',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'Tracks',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  postApiAlbumsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiAlbumsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
  }),
  getApiAlbumsNamesResponse200: t.Array(t.String()),
  getApiAlbumsNewQuery: t.Object({
    languagePreference: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'Discs',
          'Identifiers',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'Tracks',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
  }),
  getApiAlbumsNewResponse200: t.Array(AlbumForApiContractSchema),
  getApiAlbumsTopQuery: t.Object({
    'ignoreIds[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    languagePreference: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'Discs',
          'Identifiers',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'Tracks',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
  }),
  getApiAlbumsTopResponse200: t.Array(AlbumForApiContractSchema),
  getApiAlbumsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsByIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'Discs',
          'Identifiers',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'Tracks',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    songFields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  deleteApiAlbumsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiAlbumsByIdQuery: t.Object({ notes: t.Optional(t.String({ default: '' })) }),
  getApiAlbumsByIdCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsByIdCommentsResponse200: t.Array(CommentForApiContractSchema),
  postApiAlbumsByIdCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsByIdReviewsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsByIdReviewsQuery: t.Object({ languageCode: t.Optional(t.String()) }),
  getApiAlbumsByIdReviewsResponse200: t.Array(AlbumReviewContractSchema),
  postApiAlbumsByIdReviewsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiAlbumsByIdReviewsByReviewIdParams: t.Object({
    reviewId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    id: t.String(),
  }),
  getApiAlbumsByIdTracksParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsByIdTracksQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiAlbumsByIdTracksResponse200: t.Array(SongInAlbumForApiContractSchema),
  getApiAlbumsByIdTracksFieldsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsByIdTracksFieldsQuery: t.Object({
    'field[]': t.Optional(t.Array(t.String())),
    discNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiAlbumsByIdTracksFieldsResponse200: t.Array(t.Record(t.String(), t.String())),
  getApiAlbumsByIdUserCollectionsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiAlbumsByIdUserCollectionsQuery: t.Object({
    languagePreference: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiAlbumsByIdUserCollectionsResponse200: t.Array(AlbumForUserForApiContractSchema),
  getApiArtistsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    artistTypes: t.Optional(t.String()),
    allowBaseVoicebanks: t.Optional(t.Boolean({ default: true })),
    'tagName[]': t.Optional(t.Array(t.String())),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childTags: t.Optional(t.Boolean({ default: false })),
    followedByUserId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(
      t.UnionEnum(['Draft', 'Finished', 'Approved', 'Locked'], { default: undefined }),
    ),
    advancedFilters: t.Optional(t.Array(AdvancedSearchFilterParamsSchema)),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'None',
          'Name',
          'AdditionDate',
          'AdditionDateAsc',
          'ReleaseDate',
          'SongCount',
          'SongRating',
          'FollowerCount',
          'ArtistType',
        ],
        { default: undefined },
      ),
    ),
    preferAccurateMatches: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'ArtistLinks',
          'ArtistLinksReverse',
          'BaseVoicebank',
          'Description',
          'MainPicture',
          'Names',
          'Tags',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  postApiArtistsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiArtistsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiArtistsNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
  }),
  getApiArtistsNamesResponse200: t.Array(t.String()),
  getApiArtistsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiArtistsByIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'ArtistLinks',
          'ArtistLinksReverse',
          'BaseVoicebank',
          'Description',
          'MainPicture',
          'Names',
          'Tags',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    relations: t.Optional(
      t.UnionEnum(
        [
          'None',
          'LatestAlbums',
          'LatestEvents',
          'LatestSongs',
          'PopularAlbums',
          'PopularSongs',
          'All',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  deleteApiArtistsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiArtistsByIdQuery: t.Object({ notes: t.Optional(t.String({ default: '' })) }),
  getApiArtistsByIdCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiArtistsByIdCommentsResponse200: t.Array(CommentForApiContractSchema),
  postApiArtistsByIdCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiCommentsQuery: t.Object({
    before: t.Optional(t.Date()),
    since: t.Optional(t.Date()),
    userId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    entryType: t.Optional(
      t.UnionEnum(
        [
          'Undefined',
          'Album',
          'Artist',
          'DiscussionTopic',
          'PV',
          'ReleaseEvent',
          'ReleaseEventSeries',
          'Song',
          'SongList',
          'Tag',
          'User',
          'Venue',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.UnionEnum(['None', 'Entry'], { default: undefined })),
    entryFields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Description',
          'MainPicture',
          'Names',
          'PVs',
          'Tags',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    sortRule: t.Optional(
      t.UnionEnum(['CreateDateDescending', 'CreateDate'], { default: undefined }),
    ),
  }),
  postApiDiscussionsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiDiscussionsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiDiscussionsFoldersQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['None', 'LastTopic', 'TopicCount'], { default: undefined })),
  }),
  getApiDiscussionsFoldersResponse200: t.Array(DiscussionFolderContractSchema),
  getApiDiscussionsFoldersByFolderIdTopicsParams: t.Object({
    folderId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiDiscussionsFoldersByFolderIdTopicsQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(['None', 'Comments', 'CommentCount', 'Content', 'LastComment', 'All'], {
        default: undefined,
      }),
    ),
  }),
  getApiDiscussionsFoldersByFolderIdTopicsResponse200: t.Array(DiscussionTopicContractSchema),
  postApiDiscussionsFoldersByFolderIdTopicsParams: t.Object({
    folderId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiDiscussionsTopicsQuery: t.Object({
    folderId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(['None', 'Name', 'DateCreated', 'LastCommentDate'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(['None', 'Comments', 'CommentCount', 'Content', 'LastComment', 'All'], {
        default: undefined,
      }),
    ),
  }),
  getApiDiscussionsTopicsByTopicIdParams: t.Object({
    topicId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiDiscussionsTopicsByTopicIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(['None', 'Comments', 'CommentCount', 'Content', 'LastComment', 'All'], {
        default: undefined,
      }),
    ),
  }),
  postApiDiscussionsTopicsByTopicIdParams: t.Object({
    topicId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiDiscussionsTopicsByTopicIdParams: t.Object({
    topicId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiDiscussionsTopicsByTopicIdCommentsParams: t.Object({
    topicId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiEntriesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    'tagName[]': t.Optional(t.Array(t.String())),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childTags: t.Optional(t.Boolean({ default: false })),
    entryTypes: t.Optional(
      t.UnionEnum(
        [
          'Nothing',
          'Album',
          'Artist',
          'DiscussionTopic',
          'PV',
          'ReleaseEvent',
          'ReleaseEventSeries',
          'Song',
          'SongList',
          'Tag',
          'User',
          'Venue',
        ],
        { default: undefined },
      ),
    ),
    status: t.Optional(
      t.UnionEnum(['Draft', 'Finished', 'Approved', 'Locked'], { default: undefined }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(['None', 'Name', 'AdditionDate', 'ActivityDate'], { default: undefined }),
    ),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Description',
          'MainPicture',
          'Names',
          'PVs',
          'Tags',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiEntriesNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getApiEntriesNamesResponse200: t.Array(t.String()),
  getApiEntryTypesByEntryTypeBySubTypeTagParams: t.Object({
    entryType: t.UnionEnum(
      [
        'Undefined',
        'Album',
        'Artist',
        'DiscussionTopic',
        'PV',
        'ReleaseEvent',
        'ReleaseEventSeries',
        'Song',
        'SongList',
        'Tag',
        'User',
        'Venue',
      ],
      { default: undefined },
    ),
    subType: t.String(),
  }),
  getApiEntryTypesByEntryTypeBySubTypeTagQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'AliasedTo',
          'Description',
          'MainPicture',
          'Names',
          'Parent',
          'RelatedTags',
          'TranslatedDescription',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
  }),
  getApiPvsForSongsQuery: t.Object({
    name: t.Optional(t.String()),
    author: t.Optional(t.String()),
    service: t.Optional(
      t.UnionEnum(
        [
          'NicoNicoDouga',
          'Youtube',
          'SoundCloud',
          'Vimeo',
          'Piapro',
          'Bilibili',
          'File',
          'LocalFile',
          'Creofuga',
          'Bandcamp',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiReleaseEventSeriesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    fields: t.Optional(
      t.UnionEnum(
        ['None', 'AdditionalNames', 'Description', 'Events', 'MainPicture', 'Names', 'WebLinks'],
        { default: undefined },
      ),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiReleaseEventSeriesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiReleaseEventSeriesByIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        ['None', 'AdditionalNames', 'Description', 'Events', 'MainPicture', 'Names', 'WebLinks'],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  deleteApiReleaseEventSeriesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiReleaseEventSeriesByIdQuery: t.Object({
    notes: t.Optional(t.String({ default: '' })),
    hardDelete: t.Optional(t.Boolean({ default: false })),
  }),
  getApiReleaseEventSeriesByIdForEditParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiReleaseEventsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    seriesId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    afterDate: t.Optional(t.Date()),
    beforeDate: t.Optional(t.Date()),
    category: t.Optional(
      t.UnionEnum(
        [
          'Unspecified',
          'AlbumRelease',
          'Anniversary',
          'Club',
          'Concert',
          'Contest',
          'Convention',
          'Other',
          'Festival',
        ],
        { default: undefined },
      ),
    ),
    userCollectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childTags: t.Optional(t.Boolean({ default: false })),
    'artistId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childVoicebanks: t.Optional(t.Boolean({ default: false })),
    includeMembers: t.Optional(t.Boolean({ default: false })),
    status: t.Optional(
      t.UnionEnum(['Draft', 'Finished', 'Approved', 'Locked'], { default: undefined }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(['None', 'Name', 'Date', 'AdditionDate', 'SeriesName', 'VenueName'], {
        default: undefined,
      }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'MainPicture',
          'Names',
          'Series',
          'SongList',
          'Tags',
          'Venue',
          'WebLinks',
          'PVs',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    sortDirection: t.Optional(t.UnionEnum(['Ascending', 'Descending'], { default: undefined })),
  }),
  getApiReleaseEventsNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getApiReleaseEventsNamesResponse200: t.Array(t.String()),
  getApiReleaseEventsByEventIdAlbumsParams: t.Object({
    eventId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiReleaseEventsByEventIdAlbumsQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'Discs',
          'Identifiers',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'Tracks',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiReleaseEventsByEventIdAlbumsResponse200: t.Array(AlbumForApiContractSchema),
  getApiReleaseEventsByEventIdPublishedSongsParams: t.Object({
    eventId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiReleaseEventsByEventIdPublishedSongsQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiReleaseEventsByEventIdPublishedSongsResponse200: t.Array(SongForApiContractSchema),
  postApiReleaseEventsByEventIdReportsParams: t.Object({
    eventId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiReleaseEventsByEventIdReportsQuery: t.Object({
    reportType: t.Optional(
      t.UnionEnum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'], { default: undefined }),
    ),
    notes: t.Optional(t.String()),
    versionNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiReleaseEventsByEventIdParams: t.Object({
    eventId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiReleaseEventsByEventIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'MainPicture',
          'Names',
          'Series',
          'SongList',
          'Tags',
          'Venue',
          'WebLinks',
          'PVs',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  deleteApiReleaseEventsByEventIdParams: t.Object({
    eventId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiReleaseEventsByEventIdQuery: t.Object({
    notes: t.Optional(t.String({ default: '' })),
    hardDelete: t.Optional(t.Boolean({ default: false })),
  }),
  getApiResourcesByCultureCodeParams: t.Object({ cultureCode: t.String() }),
  getApiResourcesByCultureCodeQuery: t.Object({ 'setNames[]': t.Optional(t.Array(t.String())) }),
  getApiResourcesByCultureCodeResponse200: t.Record(t.String(), t.Record(t.String(), t.String())),
  postApiSongListsResponse200: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
  }),
  postApiSongListsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiSongListsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongListsFeaturedQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childTags: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    featuredCategory: t.Optional(
      t.UnionEnum(['Nothing', 'Concerts', 'VocaloidRanking', 'Pools', 'Other'], {
        default: undefined,
      }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.UnionEnum(['None', 'Name', 'Date', 'CreateDate'], { default: undefined })),
    fields: t.Optional(
      t.UnionEnum(['None', 'Description', 'Events', 'MainPicture', 'Tags'], { default: undefined }),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiSongListsFeaturedNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    featuredCategory: t.Optional(
      t.UnionEnum(['Nothing', 'Concerts', 'VocaloidRanking', 'Pools', 'Other'], {
        default: undefined,
      }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getApiSongListsFeaturedNamesResponse200: t.Array(t.String()),
  deleteApiSongListsByListIdParams: t.Object({
    listId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiSongListsByListIdQuery: t.Object({
    notes: t.Optional(t.String({ default: '' })),
    hardDelete: t.Optional(t.Boolean({ default: false })),
  }),
  getApiSongListsByListIdCommentsParams: t.Object({
    listId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiSongListsByListIdCommentsParams: t.Object({
    listId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongListsByListIdSongsParams: t.Object({
    listId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongListsByListIdSongsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    songTypes: t.Optional(t.String()),
    pvServices: t.Optional(
      t.UnionEnum(
        [
          'Nothing',
          'NicoNicoDouga',
          'Youtube',
          'SoundCloud',
          'Vimeo',
          'Piapro',
          'Bilibili',
          'File',
          'LocalFile',
          'Creofuga',
          'Bandcamp',
        ],
        { default: undefined },
      ),
    ),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    'artistId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childVoicebanks: t.Optional(t.Boolean({ default: false })),
    advancedFilters: t.Optional(t.Array(AdvancedSearchFilterParamsSchema)),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'None',
          'Name',
          'AdditionDate',
          'PublishDate',
          'FavoritedTimes',
          'RatingScore',
          'TagUsageCount',
          'SongType',
        ],
        { default: undefined },
      ),
    ),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiSongsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    songTypes: t.Optional(t.String()),
    afterDate: t.Optional(t.Date()),
    beforeDate: t.Optional(t.Date()),
    'tagName[]': t.Optional(t.Array(t.String())),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childTags: t.Optional(t.Boolean({ default: false })),
    unifyTypesAndTags: t.Optional(t.Boolean({ default: false })),
    'artistId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    artistParticipationStatus: t.Optional(
      t.UnionEnum(['Everything', 'OnlyMainAlbums', 'OnlyCollaborations'], { default: undefined }),
    ),
    childVoicebanks: t.Optional(t.Boolean({ default: false })),
    includeMembers: t.Optional(t.Boolean({ default: false })),
    onlyWithPvs: t.Optional(t.Boolean({ default: false })),
    pvServices: t.Optional(
      t.UnionEnum(
        [
          'Nothing',
          'NicoNicoDouga',
          'Youtube',
          'SoundCloud',
          'Vimeo',
          'Piapro',
          'Bilibili',
          'File',
          'LocalFile',
          'Creofuga',
          'Bandcamp',
        ],
        { default: undefined },
      ),
    ),
    since: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minScore: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    userCollectionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseEventId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    parentSongId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    status: t.Optional(
      t.UnionEnum(['Draft', 'Finished', 'Approved', 'Locked'], { default: undefined }),
    ),
    advancedFilters: t.Optional(t.Array(AdvancedSearchFilterParamsSchema)),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'None',
          'Name',
          'AdditionDate',
          'PublishDate',
          'FavoritedTimes',
          'RatingScore',
          'TagUsageCount',
          'SongType',
        ],
        { default: undefined },
      ),
    ),
    preferAccurateMatches: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    minMilliBpm: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxMilliBpm: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    minLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maxLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiSongsByPvQuery: t.Object({
    pvService: t.Optional(
      t.UnionEnum(
        [
          'NicoNicoDouga',
          'Youtube',
          'SoundCloud',
          'Vimeo',
          'Piapro',
          'Bilibili',
          'File',
          'LocalFile',
          'Creofuga',
          'Bandcamp',
        ],
        { default: undefined },
      ),
    ),
    pvId: t.Optional(t.String()),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  postApiSongsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiSongsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsHighlightedQuery: t.Object({
    languagePreference: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
  }),
  getApiSongsHighlightedResponse200: t.Array(SongForApiContractSchema),
  getApiSongsLyricsByLyricsIdParams: t.Object({
    lyricsId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
  }),
  getApiSongsNamesResponse200: t.Array(t.String()),
  getApiSongsTopRatedQuery: t.Object({
    durationHours: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    startDate: t.Optional(t.Date()),
    filterBy: t.Optional(
      t.UnionEnum(['CreateDate', 'PublishDate', 'Popularity'], { default: undefined }),
    ),
    vocalist: t.Optional(
      t.UnionEnum(['Nothing', 'Vocaloid', 'UTAU', 'Other'], { default: undefined }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 25 }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    languagePreference: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiSongsTopRatedResponse200: t.Array(SongForApiContractSchema),
  getApiSongsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsByIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  deleteApiSongsByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiSongsByIdQuery: t.Object({ notes: t.Optional(t.String({ default: '' })) }),
  getApiSongsByIdCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsByIdCommentsResponse200: t.Array(CommentForApiContractSchema),
  postApiSongsByIdCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsByIdDerivedParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsByIdDerivedQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiSongsByIdDerivedResponse200: t.Array(SongForApiContractSchema),
  getApiSongsByIdRatingsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsByIdRatingsQuery: t.Object({
    userFields: t.Optional(
      t.UnionEnum(['None', 'KnownLanguages', 'MainPicture', 'OldUsernames'], {
        default: undefined,
      }),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiSongsByIdRatingsResponse200: t.Array(RatedSongForUserForApiContractSchema),
  postApiSongsByIdRatingsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsByIdRelatedParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiSongsByIdRelatedQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiTagsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    allowChildren: t.Optional(t.Boolean({ default: true })),
    categoryName: t.Optional(t.String({ default: '' })),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    sort: t.Optional(
      t.UnionEnum(['Nothing', 'Name', 'AdditionDate', 'UsageCount'], { default: undefined }),
    ),
    preferAccurateMatches: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'AliasedTo',
          'Description',
          'MainPicture',
          'Names',
          'Parent',
          'RelatedTags',
          'TranslatedDescription',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    target: t.Optional(
      t.UnionEnum(
        [
          'Nothing',
          'Album',
          'Artist',
          'AlbumArtist',
          'Event',
          'Song',
          'AlbumSong',
          'ArtistSong',
          'SongList',
          'All',
        ],
        { default: undefined },
      ),
    ),
  }),
  postApiTagsQuery: t.Object({ name: t.Optional(t.String()) }),
  getApiTagsByNameByNameParams: t.Object({ name: t.String() }),
  getApiTagsByNameByNameQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'AliasedTo',
          'Description',
          'MainPicture',
          'Names',
          'Parent',
          'RelatedTags',
          'TranslatedDescription',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiTagsCategoryNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
  }),
  getApiTagsCategoryNamesResponse200: t.Array(t.String()),
  postApiTagsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiTagsCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiTagsNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    allowAliases: t.Optional(t.Boolean({ default: true })),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
  getApiTagsNamesResponse200: t.Array(t.String()),
  getApiTagsTopQuery: t.Object({
    categoryName: t.Optional(t.String()),
    entryType: t.Optional(
      t.UnionEnum(
        [
          'Undefined',
          'Album',
          'Artist',
          'DiscussionTopic',
          'PV',
          'ReleaseEvent',
          'ReleaseEventSeries',
          'Song',
          'SongList',
          'Tag',
          'User',
          'Venue',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 15 }),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiTagsTopResponse200: t.Array(TagBaseContractSchema),
  getApiTagsByTagIdParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiTagsByTagIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'AliasedTo',
          'Description',
          'MainPicture',
          'Names',
          'Parent',
          'RelatedTags',
          'TranslatedDescription',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  deleteApiTagsByTagIdParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiTagsByTagIdQuery: t.Object({
    notes: t.Optional(t.String({ default: '' })),
    hardDelete: t.Optional(t.Boolean({ default: false })),
  }),
  getApiTagsByTagIdChildrenParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiTagsByTagIdChildrenQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'AliasedTo',
          'Description',
          'MainPicture',
          'Names',
          'Parent',
          'RelatedTags',
          'TranslatedDescription',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiTagsByTagIdChildrenResponse200: t.Array(TagForApiContractSchema),
  getApiTagsByTagIdCommentsParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiTagsByTagIdCommentsParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiTagsByTagIdReportsParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiTagsByTagIdReportsQuery: t.Object({
    reportType: t.Optional(
      t.UnionEnum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'], { default: undefined }),
    ),
    notes: t.Optional(t.String()),
    versionNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getApiUsersQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    groups: t.Optional(
      t.UnionEnum(['Nothing', 'Limited', 'Regular', 'Trusted', 'Moderator', 'Admin'], {
        default: undefined,
      }),
    ),
    joinDateAfter: t.Optional(t.Date()),
    joinDateBefore: t.Optional(t.Date()),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.UnionEnum(['RegisterDate', 'Name', 'Group'], { default: undefined })),
    includeDisabled: t.Optional(t.Boolean({ default: false })),
    onlyVerified: t.Optional(t.Boolean({ default: false })),
    knowsLanguage: t.Optional(t.String()),
    fields: t.Optional(
      t.UnionEnum(['None', 'KnownLanguages', 'MainPicture', 'OldUsernames'], {
        default: undefined,
      }),
    ),
  }),
  getApiUsersCurrentQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(['None', 'KnownLanguages', 'MainPicture', 'OldUsernames'], {
        default: undefined,
      }),
    ),
  }),
  getApiUsersCurrentAlbumCollectionStatusesByAlbumIdParams: t.Object({
    albumId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiUsersCurrentAlbumsByAlbumIdParams: t.Object({
    albumId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiUsersCurrentAlbumsByAlbumIdQuery: t.Object({
    collectionStatus: t.Optional(
      t.UnionEnum(['Nothing', 'Wishlisted', 'Ordered', 'Owned'], { default: undefined }),
    ),
    mediaType: t.Optional(
      t.UnionEnum(['PhysicalDisc', 'DigitalDownload', 'Other'], { default: undefined }),
    ),
    rating: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiUsersCurrentAlbumsByAlbumIdResponse200: t.String(),
  getApiUsersCurrentFollowedArtistsByArtistIdParams: t.Object({
    artistId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiUsersCurrentFollowedTagsByTagIdParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiUsersCurrentFollowedTagsByTagIdParams: t.Object({
    tagId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersCurrentRatedSongsBySongIdParams: t.Object({
    songId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiUsersCurrentRefreshEntryEditQuery: t.Object({
    entryType: t.Optional(
      t.UnionEnum(
        [
          'Undefined',
          'Album',
          'Artist',
          'DiscussionTopic',
          'PV',
          'ReleaseEvent',
          'ReleaseEventSeries',
          'Song',
          'SongList',
          'Tag',
          'User',
          'Venue',
        ],
        { default: undefined },
      ),
    ),
    entryId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  postApiUsersCurrentSongTagsBySongIdParams: t.Object({
    songId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersMessagesByMessageIdParams: t.Object({
    messageId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersNamesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    includeDisabled: t.Optional(t.Boolean({ default: false })),
  }),
  getApiUsersNamesResponse200: t.Array(t.String()),
  postApiUsersProfileCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiUsersProfileCommentsByCommentIdParams: t.Object({
    commentId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(['None', 'KnownLanguages', 'MainPicture', 'OldUsernames'], {
        default: undefined,
      }),
    ),
  }),
  getApiUsersByIdAlbumCollectionStatusesByAlbumIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    albumId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdAlbumsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdAlbumsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    tagId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tag: t.Optional(t.String()),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    purchaseStatuses: t.Optional(
      t.UnionEnum(['Nothing', 'Wishlisted', 'Ordered', 'Owned', 'All'], { default: undefined }),
    ),
    releaseEventId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    albumTypes: t.Optional(
      t.UnionEnum(
        [
          'Unknown',
          'Album',
          'Single',
          'EP',
          'SplitAlbum',
          'Compilation',
          'Video',
          'Artbook',
          'Game',
          'Fanmade',
          'Instrumental',
          'Other',
        ],
        { default: undefined },
      ),
    ),
    advancedFilters: t.Optional(t.Array(AdvancedSearchFilterParamsSchema)),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'None',
          'Name',
          'ReleaseDate',
          'ReleaseDateWithNulls',
          'AdditionDate',
          'RatingAverage',
          'RatingTotal',
          'NameThenReleaseDate',
          'CollectionCount',
        ],
        { default: undefined },
      ),
    ),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Artists',
          'Description',
          'Discs',
          'Identifiers',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'Tracks',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    mediaType: t.Optional(
      t.UnionEnum(['PhysicalDisc', 'DigitalDownload', 'Other'], { default: undefined }),
    ),
  }),
  getApiUsersByIdEventsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdEventsQuery: t.Object({
    relationshipType: t.Optional(t.UnionEnum(['Interested', 'Attending'], { default: undefined })),
  }),
  getApiUsersByIdEventsResponse200: t.Array(ReleaseEventForApiContractSchema),
  getApiUsersByIdFollowedArtistsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdFollowedArtistsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    artistType: t.Optional(
      t.UnionEnum(
        [
          'Unknown',
          'Circle',
          'Label',
          'Producer',
          'Animator',
          'Illustrator',
          'Lyricist',
          'Vocaloid',
          'UTAU',
          'CeVIO',
          'OtherVoiceSynthesizer',
          'OtherVocalist',
          'OtherGroup',
          'OtherIndividual',
          'Utaite',
          'Band',
          'Vocalist',
          'Character',
          'SynthesizerV',
          'CoverArtist',
        ],
        { default: undefined },
      ),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'None',
          'Name',
          'AdditionDate',
          'AdditionDateAsc',
          'ReleaseDate',
          'SongCount',
          'SongRating',
          'FollowerCount',
          'ArtistType',
        ],
        { default: undefined },
      ),
    ),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'ArtistLinks',
          'ArtistLinksReverse',
          'BaseVoicebank',
          'Description',
          'MainPicture',
          'Names',
          'Tags',
          'WebLinks',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiUsersByIdFollowedArtistsByArtistIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    artistId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdMessagesParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdMessagesQuery: t.Object({
    inbox: t.Optional(
      t.UnionEnum(['Nothing', 'Received', 'Sent', 'Notifications'], { default: undefined }),
    ),
    unread: t.Optional(t.Boolean({ default: false })),
    anotherUserId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
  }),
  postApiUsersByIdMessagesParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiUsersByIdMessagesParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiUsersByIdMessagesQuery: t.Object({
    messageId: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
  }),
  getApiUsersByIdProfileCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdProfileCommentsQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
  }),
  postApiUsersByIdProfileCommentsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdRatedSongsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdRatedSongsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    tagName: t.Optional(t.String()),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    'artistId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childVoicebanks: t.Optional(t.Boolean({ default: false })),
    artistGrouping: t.Optional(t.UnionEnum(['And', 'Or'], { default: undefined })),
    rating: t.Optional(
      t.UnionEnum(['Nothing', 'Dislike', 'Like', 'Favorite'], { default: undefined }),
    ),
    songListId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    groupByRating: t.Optional(t.Boolean({ default: true })),
    pvServices: t.Optional(
      t.UnionEnum(
        [
          'Nothing',
          'NicoNicoDouga',
          'Youtube',
          'SoundCloud',
          'Vimeo',
          'Piapro',
          'Bilibili',
          'File',
          'LocalFile',
          'Creofuga',
          'Bandcamp',
        ],
        { default: undefined },
      ),
    ),
    advancedFilters: t.Optional(t.Array(AdvancedSearchFilterParamsSchema)),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'None',
          'Name',
          'AdditionDate',
          'PublishDate',
          'FavoritedTimes',
          'RatingScore',
          'RatingDate',
        ],
        { default: undefined },
      ),
    ),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'None',
          'AdditionalNames',
          'Albums',
          'Artists',
          'Lyrics',
          'MainPicture',
          'Names',
          'PVs',
          'ReleaseEvent',
          'Tags',
          'ThumbUrl',
          'WebLinks',
          'Bpm',
        ],
        { default: undefined },
      ),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
  }),
  getApiUsersByIdRatedSongsBySongIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    songId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiUsersByIdReportsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiUsersByIdReportsResponse200: t.Boolean(),
  postApiUsersByIdSettingsBySettingNameParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    settingName: t.String(),
  }),
  postApiUsersByIdSettingsBySettingNameBody: t.String(),
  getApiUsersByIdSongListsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getApiUsersByIdSongListsQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    'tagId[]': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    childTags: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.UnionEnum(['None', 'Name', 'Date', 'CreateDate'], { default: undefined })),
    fields: t.Optional(
      t.UnionEnum(['None', 'Description', 'Events', 'MainPicture', 'Tags'], { default: undefined }),
    ),
  }),
  getApiVenuesQuery: t.Object({
    query: t.Optional(t.String({ default: '' })),
    fields: t.Optional(
      t.UnionEnum(['None', 'AdditionalNames', 'Description', 'Events', 'Names', 'WebLinks'], {
        default: undefined,
      }),
    ),
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    maxResults: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    getTotalCount: t.Optional(t.Boolean({ default: false })),
    nameMatchMode: t.Optional(
      t.UnionEnum(['Auto', 'Partial', 'StartsWith', 'Exact', 'Words'], { default: undefined }),
    ),
    lang: t.Optional(
      t.UnionEnum(['Default', 'Japanese', 'Romaji', 'English'], { default: undefined }),
    ),
    sortRule: t.Optional(t.UnionEnum(['None', 'Name', 'Distance'], { default: undefined })),
    latitude: t.Optional(t.Number({ format: 'double' })),
    longitude: t.Optional(t.Number({ format: 'double' })),
    radius: t.Optional(t.Number({ format: 'double' })),
    distanceUnit: t.Optional(t.UnionEnum(['Kilometers', 'Miles'], { default: undefined })),
  }),
  deleteApiVenuesByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteApiVenuesByIdQuery: t.Object({
    notes: t.Optional(t.String({ default: '' })),
    hardDelete: t.Optional(t.Boolean({ default: false })),
  }),
  postApiVenuesByIdReportsParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  postApiVenuesByIdReportsQuery: t.Object({
    reportType: t.Optional(
      t.UnionEnum(['InvalidInfo', 'Duplicate', 'Inappropriate', 'Other'], { default: undefined }),
    ),
    notes: t.Optional(t.String()),
    versionNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
