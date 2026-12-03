import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ActivityEntryOptionalFieldsSchema,
  ActivityEntrySortRuleSchema,
  AdvancedFilterTypeSchema,
  AlbumOptionalFieldsSchema,
  AlbumReviewContractSchema,
  AlbumSortRuleSchema,
  ArtistAlbumParticipationStatusSchema,
  ArtistOptionalFieldsSchema,
  ArtistRelationsFieldsSchema,
  ArtistSortRuleSchema,
  ArtistTypeSchema,
  CommentForApiContractSchema,
  CommentOptionalFieldsSchema,
  CommentSortRuleSchema,
  ContentLanguagePreferenceSchema,
  CreateReportModelSchema,
  DiscTypeSchema,
  DiscussionFolderContractSchema,
  DiscussionFolderOptionalFieldsSchema,
  DiscussionTopicContractSchema,
  DiscussionTopicOptionalFieldsSchema,
  DiscussionTopicSortRuleSchema,
  DistanceUnitSchema,
  EntryEditEventSchema,
  EntryOptionalFieldsSchema,
  EntrySortRuleSchema,
  EntryStatusSchema,
  EntryTypeSchema,
  EntryTypesSchema,
  EventCategorySchema,
  EventReportTypeSchema,
  EventSortRuleSchema,
  LogicalGroupingSchema,
  MediaTypeSchema,
  NameMatchModeSchema,
  PVServiceSchema,
  PVServicesSchema,
  PurchaseStatusSchema,
  PurchaseStatusesSchema,
  RatedSongForUserSortRuleSchema,
  ReleaseEventOptionalFieldsSchema,
  ReleaseEventSeriesOptionalFieldsSchema,
  SongListFeaturedCategorySchema,
  SongListForEditForApiContractSchema,
  SongListOptionalFieldsSchema,
  SongListSortRuleSchema,
  SongOptionalFieldsSchema,
  SongRatingContractSchema,
  SongSortRuleSchema,
  SongVocalistSelectionSchema,
  SongVoteRatingSchema,
  SortDirectionSchema,
  TagOptionalFieldsSchema,
  TagReportTypeSchema,
  TagSortRuleSchema,
  TagTargetTypesSchema,
  TopSongsDateFilterTypeSchema,
  UserEventRelationshipTypeSchema,
  UserGroupIdSchema,
  UserInboxTypeSchema,
  UserMessageContractSchema,
  UserOptionalFieldsSchema,
  UserSortRuleSchema,
  VenueOptionalFieldsSchema,
  VenueReportTypeSchema,
  VenueSortRuleSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/activityEntries',
    sValidator(
      'query',
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        editEvent: EntryEditEventSchema.exactOptional(),
        entryType: EntryTypeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        fields: ActivityEntryOptionalFieldsSchema.exactOptional(),
        entryFields: EntryOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortRule: ActivityEntrySortRuleSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        discTypes: DiscTypeSchema.exactOptional(),
        'tagName[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childTags: z.stringbool().default(false).exactOptional(),
        'artistId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
        childVoicebanks: z.stringbool().default(false).exactOptional(),
        includeMembers: z.stringbool().default(false).exactOptional(),
        barcode: z.string().exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        releaseDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
        releaseDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
        advancedFilters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                filterType: AdvancedFilterTypeSchema.exactOptional(),
                negate: z.stringbool().exactOptional(),
                param: z.string().nullable().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: AlbumSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.stringbool().default(false).exactOptional(),
        deleted: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/albums/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/albums/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/new',
    sValidator(
      'query',
      z.object({
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/top',
    sValidator(
      'query',
      z.object({
        'ignoreIds[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        songFields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/albums/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ notes: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/albums/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/reviews',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ languageCode: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/albums/:id/reviews',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', AlbumReviewContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/albums/:id/reviews/:reviewId',
    sValidator(
      'param',
      z.object({
        reviewId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/tracks',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/tracks/fields',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        discNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/user-collections',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ languagePreference: ContentLanguagePreferenceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/artists',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        artistTypes: z.string().exactOptional(),
        allowBaseVoicebanks: z.stringbool().default(true).exactOptional(),
        'tagName[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childTags: z.stringbool().default(false).exactOptional(),
        followedByUserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        advancedFilters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                filterType: AdvancedFilterTypeSchema.exactOptional(),
                negate: z.stringbool().exactOptional(),
                param: z.string().nullable().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: ArtistSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: ArtistOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/artists/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/artists/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/artists/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/artists/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: ArtistOptionalFieldsSchema.exactOptional(),
        relations: ArtistRelationsFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/artists/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ notes: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/artists/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/artists/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    sValidator(
      'query',
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        userId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        entryType: EntryTypeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        fields: CommentOptionalFieldsSchema.exactOptional(),
        entryFields: EntryOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortRule: CommentSortRuleSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:entryType-comments',
    sValidator('param', z.object({ entryType: EntryTypeSchema })),
    sValidator(
      'query',
      z.object({
        entryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments/:entryType-comments',
    sValidator('param', z.object({ entryType: EntryTypeSchema })),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments/:entryType-comments/:commentId',
    sValidator(
      'param',
      z.object({
        entryType: EntryTypeSchema,
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/comments/:entryType-comments/:commentId',
    sValidator(
      'param',
      z.object({
        entryType: EntryTypeSchema,
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/discussions/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/discussions/folders',
    sValidator('query', z.object({ fields: DiscussionFolderOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/discussions/folders', sValidator('json', DiscussionFolderContractSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/discussions/folders/:folderId/topics',
    sValidator(
      'param',
      z.object({
        folderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ fields: DiscussionTopicOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/folders/:folderId/topics',
    sValidator(
      'param',
      z.object({
        folderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', DiscussionTopicContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/discussions/topics',
    sValidator(
      'query',
      z.object({
        folderId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: DiscussionTopicSortRuleSchema.exactOptional(),
        fields: DiscussionTopicOptionalFieldsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/discussions/topics/:topicId',
    sValidator(
      'param',
      z.object({
        topicId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ fields: DiscussionTopicOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/topics/:topicId',
    sValidator(
      'param',
      z.object({
        topicId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', DiscussionTopicContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/discussions/topics/:topicId',
    sValidator(
      'param',
      z.object({
        topicId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/topics/:topicId/comments',
    sValidator(
      'param',
      z.object({
        topicId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entries',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        'tagName[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childTags: z.stringbool().default(false).exactOptional(),
        entryTypes: EntryTypesSchema.exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: EntrySortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: EntryOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entries/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entry-types/:entryType/:subType/tag',
    sValidator('param', z.object({ entryType: EntryTypeSchema, subType: z.string() })),
    sValidator('query', z.object({ fields: TagOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvs/for-songs',
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        author: z.string().exactOptional(),
        service: PVServiceSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEventSeries',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEventSeries/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/releaseEventSeries/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        notes: z.string().default('').exactOptional(),
        hardDelete: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEventSeries/:id/for-edit',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEvents',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        afterDate: z.iso.datetime({ offset: true }).exactOptional(),
        beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
        category: EventCategorySchema.exactOptional(),
        userCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childTags: z.stringbool().default(false).exactOptional(),
        'artistId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childVoicebanks: z.stringbool().default(false).exactOptional(),
        includeMembers: z.stringbool().default(false).exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: EventSortRuleSchema.exactOptional(),
        fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEvents/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEvents/:eventId/albums',
    sValidator(
      'param',
      z.object({
        eventId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEvents/:eventId/published-songs',
    sValidator(
      'param',
      z.object({
        eventId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/releaseEvents/:eventId/reports',
    sValidator(
      'param',
      z.object({
        eventId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reportType: EventReportTypeSchema.exactOptional(),
        notes: z.string().exactOptional(),
        versionNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEvents/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/releaseEvents/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        notes: z.string().default('').exactOptional(),
        hardDelete: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/resources/:cultureCode',
    sValidator('param', z.object({ cultureCode: z.string() })),
    sValidator(
      'query',
      z.object({
        'setNames[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/songLists', sValidator('json', SongListForEditForApiContractSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/songLists/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songLists/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songLists/featured',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childTags: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: SongListSortRuleSchema.exactOptional(),
        fields: SongListOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songLists/featured/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songLists/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        notes: z.string().default('').exactOptional(),
        hardDelete: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songLists/:listId/comments',
    sValidator(
      'param',
      z.object({
        listId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/songLists/:listId/comments',
    sValidator(
      'param',
      z.object({
        listId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songLists/:listId/songs',
    sValidator(
      'param',
      z.object({
        listId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        songTypes: z.string().exactOptional(),
        pvServices: PVServicesSchema.exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'artistId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childVoicebanks: z.stringbool().default(false).exactOptional(),
        advancedFilters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                filterType: AdvancedFilterTypeSchema.exactOptional(),
                negate: z.stringbool().exactOptional(),
                param: z.string().nullable().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: SongSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        songTypes: z.string().exactOptional(),
        afterDate: z.iso.datetime({ offset: true }).exactOptional(),
        beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
        'tagName[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childTags: z.stringbool().default(false).exactOptional(),
        unifyTypesAndTags: z.stringbool().default(false).exactOptional(),
        'artistId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
        childVoicebanks: z.stringbool().default(false).exactOptional(),
        includeMembers: z.stringbool().default(false).exactOptional(),
        onlyWithPvs: z.stringbool().default(false).exactOptional(),
        pvServices: PVServicesSchema.exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minScore: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userCollectionId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        releaseEventId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        parentSongId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: EntryStatusSchema.exactOptional(),
        advancedFilters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                filterType: AdvancedFilterTypeSchema.exactOptional(),
                negate: z.stringbool().exactOptional(),
                param: z.string().nullable().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: SongSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        minMilliBpm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxMilliBpm: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/byPv',
    sValidator(
      'query',
      z.object({
        pvService: PVServiceSchema.exactOptional(),
        pvId: z.string().exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/songs/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songs/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/highlighted',
    sValidator(
      'query',
      z.object({
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/lyrics/:lyricsId',
    sValidator(
      'param',
      z.object({
        lyricsId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/top-rated',
    sValidator(
      'query',
      z.object({
        durationHours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        filterBy: TopSongsDateFilterTypeSchema.exactOptional(),
        vocalist: SongVocalistSelectionSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songs/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ notes: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/songs/:id/comments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/derived',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/ratings',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        userFields: UserOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/songs/:id/ratings',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', SongRatingContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/related',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        allowChildren: z.stringbool().default(true).exactOptional(),
        categoryName: z.string().default('').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        sort: TagSortRuleSchema.exactOptional(),
        preferAccurateMatches: z.stringbool().default(false).exactOptional(),
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        target: TagTargetTypesSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/tags', sValidator('query', z.object({ name: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/tags/byName/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/categoryNames',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tags/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tags/comments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        allowAliases: z.stringbool().default(true).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/top',
    sValidator(
      'query',
      z.object({
        categoryName: z.string().exactOptional(),
        entryType: EntryTypeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tags/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        notes: z.string().default('').exactOptional(),
        hardDelete: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/:tagId/children',
    sValidator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: TagOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/:tagId/comments',
    sValidator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tags/:tagId/comments',
    sValidator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tags/:tagId/reports',
    sValidator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reportType: TagReportTypeSchema.exactOptional(),
        notes: z.string().exactOptional(),
        versionNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        groups: UserGroupIdSchema.exactOptional(),
        joinDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
        joinDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: UserSortRuleSchema.exactOptional(),
        includeDisabled: z.stringbool().default(false).exactOptional(),
        onlyVerified: z.stringbool().default(false).exactOptional(),
        knowsLanguage: z.string().exactOptional(),
        fields: UserOptionalFieldsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/current',
    sValidator('query', z.object({ fields: UserOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/current/album-collection-statuses/:albumId',
    sValidator(
      'param',
      z.object({
        albumId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/current/albums/:albumId',
    sValidator(
      'param',
      z.object({
        albumId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        collectionStatus: PurchaseStatusSchema.exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
        rating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/current/followedArtists/:artistId',
    sValidator(
      'param',
      z.object({
        artistId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/current/followedTags/:tagId',
    sValidator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/current/followedTags/:tagId',
    sValidator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/current/ratedSongs/:songId',
    sValidator(
      'param',
      z.object({
        songId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/current/refreshEntryEdit',
    sValidator(
      'query',
      z.object({
        entryType: EntryTypeSchema.exactOptional(),
        entryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/current/songTags/:songId',
    sValidator(
      'param',
      z.object({
        songId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/messages/:messageId',
    sValidator(
      'param',
      z.object({
        messageId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/names',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        includeDisabled: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/profileComments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/profileComments/:commentId',
    sValidator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ fields: UserOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/album-collection-statuses/:albumId',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        albumId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/albums',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        tagId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tag: z.string().exactOptional(),
        artistId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        purchaseStatuses: PurchaseStatusesSchema.exactOptional(),
        releaseEventId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        albumTypes: DiscTypeSchema.exactOptional(),
        advancedFilters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                filterType: AdvancedFilterTypeSchema.exactOptional(),
                negate: z.stringbool().exactOptional(),
                param: z.string().nullable().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: AlbumSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: AlbumOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/events',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ relationshipType: UserEventRelationshipTypeSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/followedArtists',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        artistType: ArtistTypeSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: ArtistSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: ArtistOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/followedArtists/:artistId',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        artistId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/messages',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        inbox: UserInboxTypeSchema.exactOptional(),
        unread: z.stringbool().default(false).exactOptional(),
        anotherUserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:id/messages',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', UserMessageContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id/messages',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        messageId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/profileComments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:id/profileComments',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/ratedSongs',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        tagName: z.string().exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'artistId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childVoicebanks: z.stringbool().default(false).exactOptional(),
        artistGrouping: LogicalGroupingSchema.exactOptional(),
        rating: SongVoteRatingSchema.exactOptional(),
        songListId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        groupByRating: z.stringbool().default(true).exactOptional(),
        pvServices: PVServicesSchema.exactOptional(),
        advancedFilters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.strictObject({
                filterType: AdvancedFilterTypeSchema.exactOptional(),
                negate: z.stringbool().exactOptional(),
                param: z.string().nullable().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: RatedSongForUserSortRuleSchema.exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        fields: SongOptionalFieldsSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/ratedSongs/:songId',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        songId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:id/reports',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', CreateReportModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:id/settings/:settingName',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        settingName: z.string(),
      }),
    ),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/songLists',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        'tagId[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        childTags: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        sort: SongListSortRuleSchema.exactOptional(),
        fields: SongListOptionalFieldsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/venues',
    sValidator(
      'query',
      z.object({
        query: z.string().default('').exactOptional(),
        fields: VenueOptionalFieldsSchema.exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        getTotalCount: z.stringbool().default(false).exactOptional(),
        nameMatchMode: NameMatchModeSchema.exactOptional(),
        lang: ContentLanguagePreferenceSchema.exactOptional(),
        sortRule: VenueSortRuleSchema.exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        distanceUnit: DistanceUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/venues/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        notes: z.string().default('').exactOptional(),
        hardDelete: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/venues/:id/reports',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        reportType: VenueReportTypeSchema.exactOptional(),
        notes: z.string().exactOptional(),
        versionNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
