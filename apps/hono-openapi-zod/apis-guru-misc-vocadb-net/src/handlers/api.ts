import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ActivityEntryForApiContractPartialFindResultSchema,
  ActivityEntryOptionalFieldsSchema,
  ActivityEntrySortRuleSchema,
  AdvancedFilterTypeSchema,
  AlbumForApiContractSchema,
  AlbumForApiContractPartialFindResultSchema,
  AlbumForUserForApiContractSchema,
  AlbumForUserForApiContractPartialFindResultSchema,
  AlbumOptionalFieldsSchema,
  AlbumReviewContractSchema,
  AlbumSortRuleSchema,
  ArtistAlbumParticipationStatusSchema,
  ArtistForApiContractSchema,
  ArtistForApiContractPartialFindResultSchema,
  ArtistForUserForApiContractSchema,
  ArtistForUserForApiContractPartialFindResultSchema,
  ArtistOptionalFieldsSchema,
  ArtistRelationsFieldsSchema,
  ArtistSortRuleSchema,
  ArtistTypeSchema,
  CommentForApiContractSchema,
  CommentForApiContractPartialFindResultSchema,
  CommentOptionalFieldsSchema,
  CommentSortRuleSchema,
  ContentLanguagePreferenceSchema,
  CreateReportModelSchema,
  DiscTypeSchema,
  DiscussionFolderContractSchema,
  DiscussionFolderOptionalFieldsSchema,
  DiscussionTopicContractSchema,
  DiscussionTopicContractPartialFindResultSchema,
  DiscussionTopicOptionalFieldsSchema,
  DiscussionTopicSortRuleSchema,
  DistanceUnitSchema,
  EntryEditDataContractSchema,
  EntryEditEventSchema,
  EntryForApiContractPartialFindResultSchema,
  EntryOptionalFieldsSchema,
  EntrySortRuleSchema,
  EntryStatusSchema,
  EntryTypeSchema,
  EntryTypesSchema,
  EventCategorySchema,
  EventReportTypeSchema,
  EventSortRuleSchema,
  LogicalGroupingSchema,
  LyricsForSongContractSchema,
  MediaTypeSchema,
  NameMatchModeSchema,
  PVForSongContractPartialFindResultSchema,
  PVServiceSchema,
  PVServicesSchema,
  PurchaseStatusSchema,
  PurchaseStatusesSchema,
  RatedSongForUserForApiContractSchema,
  RatedSongForUserForApiContractPartialFindResultSchema,
  RatedSongForUserSortRuleSchema,
  RelatedSongsContractSchema,
  ReleaseEventForApiContractSchema,
  ReleaseEventForApiContractPartialFindResultSchema,
  ReleaseEventOptionalFieldsSchema,
  ReleaseEventSeriesForApiContractSchema,
  ReleaseEventSeriesForApiContractPartialFindResultSchema,
  ReleaseEventSeriesForEditForApiContractSchema,
  ReleaseEventSeriesOptionalFieldsSchema,
  SongForApiContractSchema,
  SongForApiContractPartialFindResultSchema,
  SongInAlbumForApiContractSchema,
  SongInListForApiContractPartialFindResultSchema,
  SongListFeaturedCategorySchema,
  SongListForApiContractPartialFindResultSchema,
  SongListForEditForApiContractSchema,
  SongListOptionalFieldsSchema,
  SongListSortRuleSchema,
  SongOptionalFieldsSchema,
  SongRatingContractSchema,
  SongSortRuleSchema,
  SongVocalistSelectionSchema,
  SongVoteRatingSchema,
  SortDirectionSchema,
  TagBaseContractSchema,
  TagForApiContractSchema,
  TagForApiContractPartialFindResultSchema,
  TagOptionalFieldsSchema,
  TagReportTypeSchema,
  TagSortRuleSchema,
  TagTargetTypesSchema,
  TopSongsDateFilterTypeSchema,
  UserEventRelationshipTypeSchema,
  UserForApiContractSchema,
  UserForApiContractPartialFindResultSchema,
  UserGroupIdSchema,
  UserInboxTypeSchema,
  UserMessageContractSchema,
  UserMessageContractPartialFindResultSchema,
  UserOptionalFieldsSchema,
  UserSortRuleSchema,
  VenueForApiContractPartialFindResultSchema,
  VenueOptionalFieldsSchema,
  VenueReportTypeSchema,
  VenueSortRuleSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/activityEntries',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ActivityEntryForApiContractPartialFindResultSchema),
            },
            'text/json': { schema: resolver(ActivityEntryForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(ActivityEntryForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ActivityEntryApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlbumForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(AlbumForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(AlbumForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['AlbumApi'] }),
    validator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/albums/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['AlbumApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AlbumForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(AlbumForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(AlbumForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AlbumForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(AlbumForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(AlbumForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlbumForApiContractSchema) },
            'text/json': { schema: resolver(AlbumForApiContractSchema) },
            'text/plain': { schema: resolver(AlbumForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['AlbumApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ notes: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/comments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(CommentForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(CommentForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(CommentForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/reviews',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AlbumReviewContractSchema)) },
            'text/json': { schema: resolver(z.array(AlbumReviewContractSchema)) },
            'text/plain': { schema: resolver(z.array(AlbumReviewContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ languageCode: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/albums/:id/reviews',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlbumReviewContractSchema) },
            'text/json': { schema: resolver(AlbumReviewContractSchema) },
            'text/plain': { schema: resolver(AlbumReviewContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', AlbumReviewContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/albums/:id/reviews/:reviewId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['AlbumApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SongInAlbumForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(SongInAlbumForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(SongInAlbumForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.record(z.string(), z.string()))) },
            'text/json': { schema: resolver(z.array(z.record(z.string(), z.string()))) },
            'text/plain': { schema: resolver(z.array(z.record(z.string(), z.string()))) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AlbumForUserForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(AlbumForUserForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(AlbumForUserForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ languagePreference: ContentLanguagePreferenceSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/artists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ArtistForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(ArtistForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(ArtistForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ArtistApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ArtistApi'] }),
    validator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/artists/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ArtistApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['ArtistApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ArtistForApiContractSchema) },
            'text/json': { schema: resolver(ArtistForApiContractSchema) },
            'text/plain': { schema: resolver(ArtistForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ArtistApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ArtistApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ notes: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/artists/:id/comments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(CommentForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(CommentForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(CommentForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['ArtistApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ArtistApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['CommentApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['CommentApi'],
    }),
    validator('param', z.object({ entryType: EntryTypeSchema })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['CommentApi'],
    }),
    validator('param', z.object({ entryType: EntryTypeSchema })),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments/:entryType-comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['CommentApi'] }),
    validator(
      'param',
      z.object({
        entryType: EntryTypeSchema,
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/comments/:entryType-comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['CommentApi'] }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['DiscussionApi'] }),
    validator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/discussions/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['DiscussionApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(DiscussionFolderContractSchema)) },
            'text/json': { schema: resolver(z.array(DiscussionFolderContractSchema)) },
            'text/plain': { schema: resolver(z.array(DiscussionFolderContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator('query', z.object({ fields: DiscussionFolderOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/folders',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DiscussionFolderContractSchema) },
            'text/json': { schema: resolver(DiscussionFolderContractSchema) },
            'text/plain': { schema: resolver(DiscussionFolderContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator('json', DiscussionFolderContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/discussions/folders/:folderId/topics',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(DiscussionTopicContractSchema)) },
            'text/json': { schema: resolver(z.array(DiscussionTopicContractSchema)) },
            'text/plain': { schema: resolver(z.array(DiscussionTopicContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator(
      'param',
      z.object({
        folderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ fields: DiscussionTopicOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/folders/:folderId/topics',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DiscussionTopicContractSchema) },
            'text/json': { schema: resolver(DiscussionTopicContractSchema) },
            'text/plain': { schema: resolver(DiscussionTopicContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator(
      'param',
      z.object({
        folderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', DiscussionTopicContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/discussions/topics',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(DiscussionTopicContractPartialFindResultSchema),
            },
            'text/json': { schema: resolver(DiscussionTopicContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(DiscussionTopicContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DiscussionTopicContractSchema) },
            'text/json': { schema: resolver(DiscussionTopicContractSchema) },
            'text/plain': { schema: resolver(DiscussionTopicContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator(
      'param',
      z.object({
        topicId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ fields: DiscussionTopicOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/topics/:topicId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['DiscussionApi'] }),
    validator(
      'param',
      z.object({
        topicId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', DiscussionTopicContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/discussions/topics/:topicId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['DiscussionApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator(
      'param',
      z.object({
        topicId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/entries',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EntryForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(EntryForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(EntryForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['EntryApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['EntryApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TagForApiContractSchema) },
            'text/json': { schema: resolver(TagForApiContractSchema) },
            'text/plain': { schema: resolver(TagForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['EntryTypesApi'],
    }),
    validator('param', z.object({ entryType: EntryTypeSchema, subType: z.string() })),
    validator('query', z.object({ fields: TagOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvs/for-songs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PVForSongContractPartialFindResultSchema) },
            'text/json': { schema: resolver(PVForSongContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(PVForSongContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['PVApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ReleaseEventSeriesForApiContractPartialFindResultSchema),
            },
            'text/json': {
              schema: resolver(ReleaseEventSeriesForApiContractPartialFindResultSchema),
            },
            'text/plain': {
              schema: resolver(ReleaseEventSeriesForApiContractPartialFindResultSchema),
            },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventSeriesApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ReleaseEventSeriesForApiContractSchema) },
            'text/json': { schema: resolver(ReleaseEventSeriesForApiContractSchema) },
            'text/plain': { schema: resolver(ReleaseEventSeriesForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventSeriesApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: { '200': { description: 'Success' } },
      tags: ['ReleaseEventSeriesApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ReleaseEventSeriesForEditForApiContractSchema) },
            'text/json': { schema: resolver(ReleaseEventSeriesForEditForApiContractSchema) },
            'text/plain': { schema: resolver(ReleaseEventSeriesForEditForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventSeriesApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ReleaseEventForApiContractPartialFindResultSchema),
            },
            'text/json': { schema: resolver(ReleaseEventForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(ReleaseEventForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(AlbumForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(AlbumForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(AlbumForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
      'param',
      z.object({
        eventId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(SongForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
      'param',
      z.object({
        eventId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ReleaseEventApi'] }),
    validator(
      'param',
      z.object({
        eventId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ReleaseEventForApiContractSchema) },
            'text/json': { schema: resolver(ReleaseEventForApiContractSchema) },
            'text/plain': { schema: resolver(ReleaseEventForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ReleaseEventApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.record(z.string(), z.record(z.string(), z.string()))),
            },
            'text/json': {
              schema: resolver(z.record(z.string(), z.record(z.string(), z.string()))),
            },
            'text/plain': {
              schema: resolver(z.record(z.string(), z.record(z.string(), z.string()))),
            },
          },
          description: 'Success',
        },
      },
      tags: ['ResourcesApi'],
    }),
    validator('param', z.object({ cultureCode: z.string() })),
    validator(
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
  .post(
    '/api/songLists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/plain': { schema: resolver(z.int32()) },
          },
          description: 'Success',
        },
      },
      tags: ['SongListApi'],
    }),
    validator('json', SongListForEditForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/songLists/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongListApi'] }),
    validator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songLists/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongListApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SongListForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(SongListForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(SongListForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongListApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['SongListApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongListApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongListApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongListApi'],
    }),
    validator(
      'param',
      z.object({
        listId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songLists/:listId/songs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(SongInListForApiContractPartialFindResultSchema),
            },
            'text/json': { schema: resolver(SongInListForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(SongInListForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongListApi'],
    }),
    validator(
      'param',
      z.object({
        listId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SongForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(SongForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(SongForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SongForApiContractSchema) },
            'text/json': { schema: resolver(SongForApiContractSchema) },
            'text/plain': { schema: resolver(SongForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongApi'] }),
    validator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songs/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(SongForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LyricsForSongContractSchema) },
            'text/json': { schema: resolver(LyricsForSongContractSchema) },
            'text/plain': { schema: resolver(LyricsForSongContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(SongForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SongForApiContractSchema) },
            'text/json': { schema: resolver(SongForApiContractSchema) },
            'text/plain': { schema: resolver(SongForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ notes: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/comments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(CommentForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(CommentForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(CommentForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/derived',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(SongForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(SongForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(RatedSongForUserForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(RatedSongForUserForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(RatedSongForUserForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', SongRatingContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/related',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(RelatedSongsContractSchema) },
            'text/json': { schema: resolver(RelatedSongsContractSchema) },
            'text/plain': { schema: resolver(RelatedSongsContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TagForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(TagForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(TagForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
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
  .post(
    '/api/tags',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TagBaseContractSchema) },
            'text/json': { schema: resolver(TagBaseContractSchema) },
            'text/plain': { schema: resolver(TagBaseContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator('query', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/byName/:name',
    describeRoute({
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TagForApiContractSchema) },
            'text/json': { schema: resolver(TagForApiContractSchema) },
            'text/plain': { schema: resolver(TagForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['TagApi'] }),
    validator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tags/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['TagApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TagBaseContractSchema)) },
            'text/json': { schema: resolver(z.array(TagBaseContractSchema)) },
            'text/plain': { schema: resolver(z.array(TagBaseContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TagForApiContractSchema) },
            'text/json': { schema: resolver(TagForApiContractSchema) },
            'text/plain': { schema: resolver(TagForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['TagApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TagForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(TagForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(TagForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tags/:tagId/reports',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['TagApi'] }),
    validator(
      'param',
      z.object({
        tagId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(UserForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(UserForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserForApiContractSchema) },
            'text/json': { schema: resolver(UserForApiContractSchema) },
            'text/plain': { schema: resolver(UserForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator('query', z.object({ fields: UserOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/current/album-collection-statuses/:albumId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlbumForUserForApiContractSchema) },
            'text/json': { schema: resolver(AlbumForUserForApiContractSchema) },
            'text/plain': { schema: resolver(AlbumForUserForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/plain': { schema: resolver(z.string()) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        albumId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ArtistForUserForApiContractSchema) },
            'text/json': { schema: resolver(ArtistForUserForApiContractSchema) },
            'text/plain': { schema: resolver(ArtistForUserForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SongVoteRatingSchema) },
            'text/json': { schema: resolver(SongVoteRatingSchema) },
            'text/plain': { schema: resolver(SongVoteRatingSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EntryEditDataContractSchema) },
            'text/json': { schema: resolver(EntryEditDataContractSchema) },
            'text/plain': { schema: resolver(EntryEditDataContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserMessageContractSchema) },
            'text/json': { schema: resolver(UserMessageContractSchema) },
            'text/plain': { schema: resolver(UserMessageContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/plain': { schema: resolver(z.array(z.string())) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
      'param',
      z.object({
        commentId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/profileComments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserForApiContractSchema) },
            'text/json': { schema: resolver(UserForApiContractSchema) },
            'text/plain': { schema: resolver(UserForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ fields: UserOptionalFieldsSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/album-collection-statuses/:albumId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AlbumForUserForApiContractSchema) },
            'text/json': { schema: resolver(AlbumForUserForApiContractSchema) },
            'text/plain': { schema: resolver(AlbumForUserForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(AlbumForUserForApiContractPartialFindResultSchema),
            },
            'text/json': { schema: resolver(AlbumForUserForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(AlbumForUserForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ReleaseEventForApiContractSchema)) },
            'text/json': { schema: resolver(z.array(ReleaseEventForApiContractSchema)) },
            'text/plain': { schema: resolver(z.array(ReleaseEventForApiContractSchema)) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ relationshipType: UserEventRelationshipTypeSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/followedArtists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ArtistForUserForApiContractPartialFindResultSchema),
            },
            'text/json': { schema: resolver(ArtistForUserForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(ArtistForUserForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ArtistForUserForApiContractSchema) },
            'text/json': { schema: resolver(ArtistForUserForApiContractSchema) },
            'text/plain': { schema: resolver(ArtistForUserForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserMessageContractPartialFindResultSchema) },
            'text/json': { schema: resolver(UserMessageContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(UserMessageContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(UserMessageContractSchema) },
            'text/json': { schema: resolver(UserMessageContractSchema) },
            'text/plain': { schema: resolver(UserMessageContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', UserMessageContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id/messages',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(CommentForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(CommentForApiContractSchema) },
            'text/json': { schema: resolver(CommentForApiContractSchema) },
            'text/plain': { schema: resolver(CommentForApiContractSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/ratedSongs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(RatedSongForUserForApiContractPartialFindResultSchema),
            },
            'text/json': {
              schema: resolver(RatedSongForUserForApiContractPartialFindResultSchema),
            },
            'text/plain': {
              schema: resolver(RatedSongForUserForApiContractPartialFindResultSchema),
            },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SongVoteRatingSchema) },
            'text/json': { schema: resolver(SongVoteRatingSchema) },
            'text/plain': { schema: resolver(SongVoteRatingSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/plain': { schema: resolver(z.boolean()) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', CreateReportModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:id/settings/:settingName',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        settingName: z.string(),
      }),
    ),
    validator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id/songLists',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SongListForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(SongListForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(SongListForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VenueForApiContractPartialFindResultSchema) },
            'text/json': { schema: resolver(VenueForApiContractPartialFindResultSchema) },
            'text/plain': { schema: resolver(VenueForApiContractPartialFindResultSchema) },
          },
          description: 'Success',
        },
      },
      tags: ['VenueApi'],
    }),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['VenueApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['VenueApi'] }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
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
