import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'userId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'editEvent?': EntryEditEventSchema,
        'entryType?': EntryTypeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': ActivityEntryOptionalFieldsSchema,
        'entryFields?': EntryOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortRule?': ActivityEntrySortRuleSchema,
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
      type({
        'query?': 'string',
        'discTypes?': DiscTypeSchema,
        'tagName[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'artistId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
        'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'barcode?': 'string',
        'status?': EntryStatusSchema,
        'releaseDateAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'releaseDateBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'advancedFilters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'filterType?': AdvancedFilterTypeSchema,
              'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'param?': 'string | null',
              '+': 'reject',
            }),
          ).array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': AlbumSortRuleSchema,
        'preferAccurateMatches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': AlbumOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/albums/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['AlbumApi'] }),
    validator(
      'param',
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(AlbumForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(AlbumForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(AlbumForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'query',
      type({
        'languagePreference?': ContentLanguagePreferenceSchema,
        'fields?': AlbumOptionalFieldsSchema,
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
            'application/json': { schema: resolver(type(AlbumForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(AlbumForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(AlbumForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'query',
      type({
        'ignoreIds[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'languagePreference?': ContentLanguagePreferenceSchema,
        'fields?': AlbumOptionalFieldsSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': AlbumOptionalFieldsSchema,
        'songFields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/albums/:id',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['AlbumApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'notes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/comments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CommentForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(CommentForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(CommentForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(AlbumReviewContractSchema).array()) },
            'text/json': { schema: resolver(type(AlbumReviewContractSchema).array()) },
            'text/plain': { schema: resolver(type(AlbumReviewContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'languageCode?': 'string' })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        reviewId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        id: 'string',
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
            'application/json': { schema: resolver(type(SongInAlbumForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(SongInAlbumForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(SongInAlbumForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': SongOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/albums/:id/tracks/fields',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(type({ '[string]': 'string' })).array()) },
            'text/json': { schema: resolver(type(type({ '[string]': 'string' })).array()) },
            'text/plain': { schema: resolver(type(type({ '[string]': 'string' })).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'field[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'discNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'lang?': ContentLanguagePreferenceSchema,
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
            'application/json': {
              schema: resolver(type(AlbumForUserForApiContractSchema).array()),
            },
            'text/json': { schema: resolver(type(AlbumForUserForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(AlbumForUserForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['AlbumApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'languagePreference?': ContentLanguagePreferenceSchema })),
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
      type({
        'query?': 'string',
        'artistTypes?': 'string',
        'allowBaseVoicebanks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tagName[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'followedByUserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': EntryStatusSchema,
        'advancedFilters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'filterType?': AdvancedFilterTypeSchema,
              'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'param?': 'string | null',
              '+': 'reject',
            }),
          ).array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': ArtistSortRuleSchema,
        'preferAccurateMatches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': ArtistOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/artists/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ArtistApi'] }),
    validator(
      'param',
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['ArtistApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': ArtistOptionalFieldsSchema,
        'relations?': ArtistRelationsFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/artists/:id',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ArtistApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'notes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/artists/:id/comments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CommentForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(CommentForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(CommentForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['ArtistApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'userId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'entryType?': EntryTypeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': CommentOptionalFieldsSchema,
        'entryFields?': EntryOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortRule?': CommentSortRuleSchema,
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
    validator('param', type({ entryType: EntryTypeSchema })),
    validator(
      'query',
      type({
        'entryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ entryType: EntryTypeSchema })),
    validator('json', CommentForApiContractSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments/:entryType-comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['CommentApi'] }),
    validator(
      'param',
      type({
        entryType: EntryTypeSchema,
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        entryType: EntryTypeSchema,
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['DiscussionApi'] }),
    validator(
      'param',
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(DiscussionFolderContractSchema).array()) },
            'text/json': { schema: resolver(type(DiscussionFolderContractSchema).array()) },
            'text/plain': { schema: resolver(type(DiscussionFolderContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator('query', type({ 'fields?': DiscussionFolderOptionalFieldsSchema })),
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
            'application/json': { schema: resolver(type(DiscussionTopicContractSchema).array()) },
            'text/json': { schema: resolver(type(DiscussionTopicContractSchema).array()) },
            'text/plain': { schema: resolver(type(DiscussionTopicContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['DiscussionApi'],
    }),
    validator(
      'param',
      type({
        folderId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'fields?': DiscussionTopicOptionalFieldsSchema })),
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
      type({
        folderId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'folderId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': DiscussionTopicSortRuleSchema,
        'fields?': DiscussionTopicOptionalFieldsSchema,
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
      type({
        topicId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'fields?': DiscussionTopicOptionalFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/discussions/topics/:topicId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['DiscussionApi'] }),
    validator(
      'param',
      type({
        topicId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        topicId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        topicId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'query?': 'string',
        'tagName[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'entryTypes?': EntryTypesSchema,
        'status?': EntryStatusSchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': EntrySortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': EntryOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['EntryApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ entryType: EntryTypeSchema, subType: 'string' })),
    validator('query', type({ 'fields?': TagOptionalFieldsSchema })),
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
      type({
        'name?': 'string',
        'author?': 'string',
        'service?': PVServiceSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lang?': ContentLanguagePreferenceSchema,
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
      type({
        'query?': 'string',
        'fields?': ReleaseEventSeriesOptionalFieldsSchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'lang?': ContentLanguagePreferenceSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': ReleaseEventSeriesOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'notes?': 'string',
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'seriesId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'afterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?': EventCategorySchema,
        'userCollectionId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'artistId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': EntryStatusSchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': EventSortRuleSchema,
        'fields?': ReleaseEventOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortDirection?': SortDirectionSchema,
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(AlbumForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(AlbumForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(AlbumForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
      'param',
      type({
        eventId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': AlbumOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/releaseEvents/:eventId/published-songs',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(SongForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['ReleaseEventApi'],
    }),
    validator(
      'param',
      type({
        eventId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': SongOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/releaseEvents/:eventId/reports',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ReleaseEventApi'] }),
    validator(
      'param',
      type({
        eventId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'reportType?': EventReportTypeSchema,
        'notes?': 'string',
        'versionNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'fields?': ReleaseEventOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/releaseEvents/:id',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['ReleaseEventApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'notes?': 'string',
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
              schema: resolver(type({ '[string]': type({ '[string]': 'string' }) })),
            },
            'text/json': { schema: resolver(type({ '[string]': type({ '[string]': 'string' }) })) },
            'text/plain': {
              schema: resolver(type({ '[string]': type({ '[string]': 'string' }) })),
            },
          },
          description: 'Success',
        },
      },
      tags: ['ResourcesApi'],
    }),
    validator('param', type({ cultureCode: 'string' })),
    validator(
      'query',
      type({
        'setNames[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/plain': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'query?': 'string',
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'featuredCategory?': SongListFeaturedCategorySchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': SongListSortRuleSchema,
        'fields?': SongListOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['SongListApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'featuredCategory?': SongListFeaturedCategorySchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songLists/:id',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongListApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'notes?': 'string',
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        listId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        listId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        listId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'query?': 'string',
        'songTypes?': 'string',
        'pvServices?': PVServicesSchema,
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'artistId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'advancedFilters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'filterType?': AdvancedFilterTypeSchema,
              'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'param?': 'string | null',
              '+': 'reject',
            }),
          ).array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': SongSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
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
      type({
        'query?': 'string',
        'songTypes?': 'string',
        'afterDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'beforeDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tagName[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unifyTypesAndTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'artistId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
        'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onlyWithPvs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pvServices?': PVServicesSchema,
        'since?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minScore?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userCollectionId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'releaseEventId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'parentSongId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'status?': EntryStatusSchema,
        'advancedFilters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'filterType?': AdvancedFilterTypeSchema,
              'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'param?': 'string | null',
              '+': 'reject',
            }),
          ).array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': SongSortRuleSchema,
        'preferAccurateMatches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'minMilliBpm?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxMilliBpm?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'minLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'pvService?': PVServiceSchema,
        'pvId?': 'string',
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/songs/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongApi'] }),
    validator(
      'param',
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(SongForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'query',
      type({
        'languagePreference?': ContentLanguagePreferenceSchema,
        'fields?': SongOptionalFieldsSchema,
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
      type({
        lyricsId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(SongForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'query',
      type({
        'durationHours?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'filterBy?': TopSongsDateFilterTypeSchema,
        'vocalist?': SongVocalistSelectionSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': SongOptionalFieldsSchema,
        'languagePreference?': ContentLanguagePreferenceSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': SongOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/songs/:id',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'notes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/comments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CommentForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(CommentForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(CommentForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(SongForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(SongForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': SongOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/songs/:id/ratings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(RatedSongForUserForApiContractSchema).array()),
            },
            'text/json': { schema: resolver(type(RatedSongForUserForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(RatedSongForUserForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['SongApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'userFields?': UserOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/songs/:id/ratings',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['SongApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': SongOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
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
      type({
        'query?': 'string',
        'allowChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'categoryName?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'sort?': TagSortRuleSchema,
        'preferAccurateMatches?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'fields?': TagOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'target?': TagTargetTypesSchema,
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
    validator('query', type({ 'name?': 'string' })),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({ 'fields?': TagOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags/categoryNames',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator('query', type({ 'query?': 'string', 'nameMatchMode?': NameMatchModeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tags/comments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['TagApi'] }),
    validator(
      'param',
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'allowAliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(TagBaseContractSchema).array()) },
            'text/json': { schema: resolver(type(TagBaseContractSchema).array()) },
            'text/plain': { schema: resolver(type(TagBaseContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
      'query',
      type({
        'categoryName?': 'string',
        'entryType?': EntryTypeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'lang?': ContentLanguagePreferenceSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': TagOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tags/:id',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['TagApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'notes?': 'string',
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
            'application/json': { schema: resolver(type(TagForApiContractSchema).array()) },
            'text/json': { schema: resolver(type(TagForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(TagForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['TagApi'],
    }),
    validator(
      'param',
      type({
        tagId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({ 'fields?': TagOptionalFieldsSchema, 'lang?': ContentLanguagePreferenceSchema }),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        tagId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'reportType?': TagReportTypeSchema,
        'notes?': 'string',
        'versionNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'query?': 'string',
        'groups?': UserGroupIdSchema,
        'joinDateAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'joinDateBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': UserSortRuleSchema,
        'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onlyVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'knowsLanguage?': 'string',
        'fields?': UserOptionalFieldsSchema,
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
    validator('query', type({ 'fields?': UserOptionalFieldsSchema })),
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
      type({
        albumId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/plain': { schema: resolver(type('string')) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      type({
        albumId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'collectionStatus?': PurchaseStatusSchema,
        'mediaType?': MediaTypeSchema,
        'rating?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        artistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/current/followedTags/:tagId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
      'param',
      type({
        tagId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/current/followedTags/:tagId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
      'param',
      type({
        tagId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        songId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'entryType?': EntryTypeSchema,
        'entryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/current/songTags/:songId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
      'param',
      type({
        songId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        messageId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/plain': { schema: resolver(type('string[]')) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'nameMatchMode?': NameMatchModeSchema,
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/profileComments/:commentId',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['UserApi'] }),
    validator(
      'param',
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        commentId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'fields?': UserOptionalFieldsSchema })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        albumId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'query?': 'string',
        'tagId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'tag?': 'string',
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'purchaseStatuses?': PurchaseStatusesSchema,
        'releaseEventId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumTypes?': DiscTypeSchema,
        'advancedFilters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'filterType?': AdvancedFilterTypeSchema,
              'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'param?': 'string | null',
              '+': 'reject',
            }),
          ).array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': AlbumSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': AlbumOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'mediaType?': MediaTypeSchema,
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
            'application/json': {
              schema: resolver(type(ReleaseEventForApiContractSchema).array()),
            },
            'text/json': { schema: resolver(type(ReleaseEventForApiContractSchema).array()) },
            'text/plain': { schema: resolver(type(ReleaseEventForApiContractSchema).array()) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('query', type({ 'relationshipType?': UserEventRelationshipTypeSchema })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'query?': 'string',
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'artistType?': ArtistTypeSchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': ArtistSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': ArtistOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        artistId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'inbox?': UserInboxTypeSchema,
        'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'anotherUserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'messageId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'query?': 'string',
        'tagName?': 'string',
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'artistId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'artistGrouping?': LogicalGroupingSchema,
        'rating?': SongVoteRatingSchema,
        'songListId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'groupByRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pvServices?': PVServicesSchema,
        'advancedFilters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'filterType?': AdvancedFilterTypeSchema,
              'negate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'param?': 'string | null',
              '+': 'reject',
            }),
          ).array(),
        ),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': RatedSongForUserSortRuleSchema,
        'nameMatchMode?': NameMatchModeSchema,
        'fields?': SongOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        songId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/plain': { schema: resolver(type('boolean')) },
          },
          description: 'Success',
        },
      },
      tags: ['UserApi'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        settingName: 'string',
      }),
    ),
    validator('json', type('string')),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'query?': 'string',
        'tagId[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': SongListSortRuleSchema,
        'fields?': SongListOptionalFieldsSchema,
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
      type({
        'query?': 'string',
        'fields?': VenueOptionalFieldsSchema,
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nameMatchMode?': NameMatchModeSchema,
        'lang?': ContentLanguagePreferenceSchema,
        'sortRule?': VenueSortRuleSchema,
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'distanceUnit?': DistanceUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/venues/:id',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['VenueApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'notes?': 'string',
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/venues/:id/reports',
    describeRoute({ responses: { '200': { description: 'Success' } }, tags: ['VenueApi'] }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'reportType?': VenueReportTypeSchema,
        'notes?': 'string',
        'versionNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
