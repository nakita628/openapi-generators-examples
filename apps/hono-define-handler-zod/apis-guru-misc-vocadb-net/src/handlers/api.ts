import { Hono } from 'hono'
import {
  getApiActivityEntriesHandler,
  getApiAlbumsHandler,
  postApiAlbumsCommentsCommentIdHandler,
  deleteApiAlbumsCommentsCommentIdHandler,
  getApiAlbumsNamesHandler,
  getApiAlbumsNewHandler,
  getApiAlbumsTopHandler,
  getApiAlbumsIdHandler,
  deleteApiAlbumsIdHandler,
  getApiAlbumsIdCommentsHandler,
  postApiAlbumsIdCommentsHandler,
  getApiAlbumsIdReviewsHandler,
  postApiAlbumsIdReviewsHandler,
  deleteApiAlbumsIdReviewsReviewIdHandler,
  getApiAlbumsIdTracksHandler,
  getApiAlbumsIdTracksFieldsHandler,
  getApiAlbumsIdUserCollectionsHandler,
  getApiArtistsHandler,
  postApiArtistsCommentsCommentIdHandler,
  deleteApiArtistsCommentsCommentIdHandler,
  getApiArtistsNamesHandler,
  getApiArtistsIdHandler,
  deleteApiArtistsIdHandler,
  getApiArtistsIdCommentsHandler,
  postApiArtistsIdCommentsHandler,
  getApiCommentsHandler,
  getApiCommentsEntryTypeCommentsHandler,
  postApiCommentsEntryTypeCommentsHandler,
  postApiCommentsEntryTypeCommentsCommentIdHandler,
  deleteApiCommentsEntryTypeCommentsCommentIdHandler,
  postApiDiscussionsCommentsCommentIdHandler,
  deleteApiDiscussionsCommentsCommentIdHandler,
  getApiDiscussionsFoldersHandler,
  postApiDiscussionsFoldersHandler,
  getApiDiscussionsFoldersFolderIdTopicsHandler,
  postApiDiscussionsFoldersFolderIdTopicsHandler,
  getApiDiscussionsTopicsHandler,
  getApiDiscussionsTopicsTopicIdHandler,
  postApiDiscussionsTopicsTopicIdHandler,
  deleteApiDiscussionsTopicsTopicIdHandler,
  postApiDiscussionsTopicsTopicIdCommentsHandler,
  getApiEntriesHandler,
  getApiEntriesNamesHandler,
  getApiEntryTypesEntryTypeSubTypeTagHandler,
  getApiPvsForSongsHandler,
  getApiReleaseEventSeriesHandler,
  getApiReleaseEventSeriesIdHandler,
  deleteApiReleaseEventSeriesIdHandler,
  getApiReleaseEventSeriesIdForEditHandler,
  getApiReleaseEventsHandler,
  getApiReleaseEventsNamesHandler,
  getApiReleaseEventsEventIdAlbumsHandler,
  getApiReleaseEventsEventIdPublishedSongsHandler,
  postApiReleaseEventsEventIdReportsHandler,
  getApiReleaseEventsIdHandler,
  deleteApiReleaseEventsIdHandler,
  getApiResourcesCultureCodeHandler,
  postApiSongListsHandler,
  postApiSongListsCommentsCommentIdHandler,
  deleteApiSongListsCommentsCommentIdHandler,
  getApiSongListsFeaturedHandler,
  getApiSongListsFeaturedNamesHandler,
  deleteApiSongListsIdHandler,
  getApiSongListsListIdCommentsHandler,
  postApiSongListsListIdCommentsHandler,
  getApiSongListsListIdSongsHandler,
  getApiSongsHandler,
  getApiSongsByPvHandler,
  postApiSongsCommentsCommentIdHandler,
  deleteApiSongsCommentsCommentIdHandler,
  getApiSongsHighlightedHandler,
  getApiSongsLyricsLyricsIdHandler,
  getApiSongsNamesHandler,
  getApiSongsTopRatedHandler,
  getApiSongsIdHandler,
  deleteApiSongsIdHandler,
  getApiSongsIdCommentsHandler,
  postApiSongsIdCommentsHandler,
  getApiSongsIdDerivedHandler,
  getApiSongsIdRatingsHandler,
  postApiSongsIdRatingsHandler,
  getApiSongsIdRelatedHandler,
  getApiTagsHandler,
  postApiTagsHandler,
  getApiTagsByNameNameHandler,
  getApiTagsCategoryNamesHandler,
  postApiTagsCommentsCommentIdHandler,
  deleteApiTagsCommentsCommentIdHandler,
  getApiTagsNamesHandler,
  getApiTagsTopHandler,
  getApiTagsIdHandler,
  deleteApiTagsIdHandler,
  getApiTagsTagIdChildrenHandler,
  getApiTagsTagIdCommentsHandler,
  postApiTagsTagIdCommentsHandler,
  postApiTagsTagIdReportsHandler,
  getApiUsersHandler,
  getApiUsersCurrentHandler,
  getApiUsersCurrentAlbumCollectionStatusesAlbumIdHandler,
  postApiUsersCurrentAlbumsAlbumIdHandler,
  getApiUsersCurrentFollowedArtistsArtistIdHandler,
  postApiUsersCurrentFollowedTagsTagIdHandler,
  deleteApiUsersCurrentFollowedTagsTagIdHandler,
  getApiUsersCurrentRatedSongsSongIdHandler,
  postApiUsersCurrentRefreshEntryEditHandler,
  postApiUsersCurrentSongTagsSongIdHandler,
  getApiUsersMessagesMessageIdHandler,
  getApiUsersNamesHandler,
  postApiUsersProfileCommentsCommentIdHandler,
  deleteApiUsersProfileCommentsCommentIdHandler,
  getApiUsersIdHandler,
  getApiUsersIdAlbumCollectionStatusesAlbumIdHandler,
  getApiUsersIdAlbumsHandler,
  getApiUsersIdEventsHandler,
  getApiUsersIdFollowedArtistsHandler,
  getApiUsersIdFollowedArtistsArtistIdHandler,
  getApiUsersIdMessagesHandler,
  postApiUsersIdMessagesHandler,
  deleteApiUsersIdMessagesHandler,
  getApiUsersIdProfileCommentsHandler,
  postApiUsersIdProfileCommentsHandler,
  getApiUsersIdRatedSongsHandler,
  getApiUsersIdRatedSongsSongIdHandler,
  postApiUsersIdReportsHandler,
  postApiUsersIdSettingsSettingNameHandler,
  getApiUsersIdSongListsHandler,
  getApiVenuesHandler,
  deleteApiVenuesIdHandler,
  postApiVenuesIdReportsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/activityEntries',
    getApiActivityEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums',
    getApiAlbumsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/albums/comments/:commentId',
    postApiAlbumsCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/albums/comments/:commentId',
    deleteApiAlbumsCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/names',
    getApiAlbumsNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/new',
    getApiAlbumsNewHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/top',
    getApiAlbumsTopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/:id',
    getApiAlbumsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/albums/:id',
    deleteApiAlbumsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/:id/comments',
    getApiAlbumsIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/albums/:id/comments',
    postApiAlbumsIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/:id/reviews',
    getApiAlbumsIdReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/albums/:id/reviews',
    postApiAlbumsIdReviewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/albums/:id/reviews/:reviewId',
    deleteApiAlbumsIdReviewsReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/:id/tracks',
    getApiAlbumsIdTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/:id/tracks/fields',
    getApiAlbumsIdTracksFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/albums/:id/user-collections',
    getApiAlbumsIdUserCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/artists',
    getApiArtistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/artists/comments/:commentId',
    postApiArtistsCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/artists/comments/:commentId',
    deleteApiArtistsCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/artists/names',
    getApiArtistsNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/artists/:id',
    getApiArtistsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/artists/:id',
    deleteApiArtistsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/artists/:id/comments',
    getApiArtistsIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/artists/:id/comments',
    postApiArtistsIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments',
    getApiCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments/:entryType-comments',
    getApiCommentsEntryTypeCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/comments/:entryType-comments',
    postApiCommentsEntryTypeCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/comments/:entryType-comments/:commentId',
    postApiCommentsEntryTypeCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/comments/:entryType-comments/:commentId',
    deleteApiCommentsEntryTypeCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/discussions/comments/:commentId',
    postApiDiscussionsCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/discussions/comments/:commentId',
    deleteApiDiscussionsCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/discussions/folders',
    getApiDiscussionsFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/discussions/folders',
    postApiDiscussionsFoldersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/discussions/folders/:folderId/topics',
    getApiDiscussionsFoldersFolderIdTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/discussions/folders/:folderId/topics',
    postApiDiscussionsFoldersFolderIdTopicsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/discussions/topics',
    getApiDiscussionsTopicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/discussions/topics/:topicId',
    getApiDiscussionsTopicsTopicIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/discussions/topics/:topicId',
    postApiDiscussionsTopicsTopicIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/discussions/topics/:topicId',
    deleteApiDiscussionsTopicsTopicIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/discussions/topics/:topicId/comments',
    postApiDiscussionsTopicsTopicIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entries',
    getApiEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entries/names',
    getApiEntriesNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/entry-types/:entryType/:subType/tag',
    getApiEntryTypesEntryTypeSubTypeTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pvs/for-songs',
    getApiPvsForSongsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEventSeries',
    getApiReleaseEventSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEventSeries/:id',
    getApiReleaseEventSeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/releaseEventSeries/:id',
    deleteApiReleaseEventSeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEventSeries/:id/for-edit',
    getApiReleaseEventSeriesIdForEditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEvents',
    getApiReleaseEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEvents/names',
    getApiReleaseEventsNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEvents/:eventId/albums',
    getApiReleaseEventsEventIdAlbumsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEvents/:eventId/published-songs',
    getApiReleaseEventsEventIdPublishedSongsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/releaseEvents/:eventId/reports',
    postApiReleaseEventsEventIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/releaseEvents/:id',
    getApiReleaseEventsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/releaseEvents/:id',
    deleteApiReleaseEventsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/resources/:cultureCode',
    getApiResourcesCultureCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/songLists',
    postApiSongListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/songLists/comments/:commentId',
    postApiSongListsCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/songLists/comments/:commentId',
    deleteApiSongListsCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songLists/featured',
    getApiSongListsFeaturedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songLists/featured/names',
    getApiSongListsFeaturedNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/songLists/:id',
    deleteApiSongListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songLists/:listId/comments',
    getApiSongListsListIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/songLists/:listId/comments',
    postApiSongListsListIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songLists/:listId/songs',
    getApiSongListsListIdSongsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs',
    getApiSongsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/byPv',
    getApiSongsByPvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/songs/comments/:commentId',
    postApiSongsCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/songs/comments/:commentId',
    deleteApiSongsCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/highlighted',
    getApiSongsHighlightedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/lyrics/:lyricsId',
    getApiSongsLyricsLyricsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/names',
    getApiSongsNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/top-rated',
    getApiSongsTopRatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/:id',
    getApiSongsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/songs/:id',
    deleteApiSongsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/:id/comments',
    getApiSongsIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/songs/:id/comments',
    postApiSongsIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/:id/derived',
    getApiSongsIdDerivedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/:id/ratings',
    getApiSongsIdRatingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/songs/:id/ratings',
    postApiSongsIdRatingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/songs/:id/related',
    getApiSongsIdRelatedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags',
    getApiTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tags',
    postApiTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/byName/:name',
    getApiTagsByNameNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/categoryNames',
    getApiTagsCategoryNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tags/comments/:commentId',
    postApiTagsCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/tags/comments/:commentId',
    deleteApiTagsCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/names',
    getApiTagsNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/top',
    getApiTagsTopHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/:id',
    getApiTagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/tags/:id',
    deleteApiTagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/:tagId/children',
    getApiTagsTagIdChildrenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/:tagId/comments',
    getApiTagsTagIdCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tags/:tagId/comments',
    postApiTagsTagIdCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tags/:tagId/reports',
    postApiTagsTagIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users',
    getApiUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/current',
    getApiUsersCurrentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/current/album-collection-statuses/:albumId',
    getApiUsersCurrentAlbumCollectionStatusesAlbumIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/current/albums/:albumId',
    postApiUsersCurrentAlbumsAlbumIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/current/followedArtists/:artistId',
    getApiUsersCurrentFollowedArtistsArtistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/current/followedTags/:tagId',
    postApiUsersCurrentFollowedTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/current/followedTags/:tagId',
    deleteApiUsersCurrentFollowedTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/current/ratedSongs/:songId',
    getApiUsersCurrentRatedSongsSongIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/current/refreshEntryEdit',
    postApiUsersCurrentRefreshEntryEditHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/current/songTags/:songId',
    postApiUsersCurrentSongTagsSongIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/messages/:messageId',
    getApiUsersMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/names',
    getApiUsersNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/profileComments/:commentId',
    postApiUsersProfileCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/profileComments/:commentId',
    deleteApiUsersProfileCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id',
    getApiUsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/album-collection-statuses/:albumId',
    getApiUsersIdAlbumCollectionStatusesAlbumIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/albums',
    getApiUsersIdAlbumsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/events',
    getApiUsersIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/followedArtists',
    getApiUsersIdFollowedArtistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/followedArtists/:artistId',
    getApiUsersIdFollowedArtistsArtistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/messages',
    getApiUsersIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:id/messages',
    postApiUsersIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:id/messages',
    deleteApiUsersIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/profileComments',
    getApiUsersIdProfileCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:id/profileComments',
    postApiUsersIdProfileCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/ratedSongs',
    getApiUsersIdRatedSongsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/ratedSongs/:songId',
    getApiUsersIdRatedSongsSongIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:id/reports',
    postApiUsersIdReportsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:id/settings/:settingName',
    postApiUsersIdSettingsSettingNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id/songLists',
    getApiUsersIdSongListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/venues',
    getApiVenuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/venues/:id',
    deleteApiVenuesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/venues/:id/reports',
    postApiVenuesIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
