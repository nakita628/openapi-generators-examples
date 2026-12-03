import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessTokenDetailsSchema,
  AudioSchema,
  AudioDataListSchema,
  AudioRendersListResultsSchema,
  AudioSearchResultsSchema,
  AudioUrlSchema,
  AuthorizeResponseSchema,
  BulkImageSearchRequestSchema,
  BulkImageSearchResultsSchema,
  CatalogCollectionSchema,
  CatalogCollectionDataListSchema,
  CatalogCollectionItemDataListSchema,
  CategoryDataListSchema,
  CollectionSchema,
  CollectionCreateRequestSchema,
  CollectionCreateResponseSchema,
  CollectionDataListSchema,
  CollectionItemDataListSchema,
  CollectionItemRequestSchema,
  CollectionUpdateRequestSchema,
  ComputerVisionImageCreateResponseSchema,
  ContributorProfileSchema,
  ContributorProfileDataListSchema,
  CreateAudioRendersRequestSchema,
  CreateCatalogCollectionSchema,
  CreateCatalogCollectionItemsSchema,
  DescriptorsListResultSchema,
  DownloadHistoryDataListSchema,
  EditorialCategoryResultsSchema,
  EditorialContentSchema,
  EditorialContentDataListSchema,
  EditorialImageCategoryResultsSchema,
  EditorialImageContentDataListSchema,
  EditorialImageLivefeedSchema,
  EditorialImageLivefeedListSchema,
  EditorialLivefeedSchema,
  EditorialLivefeedListSchema,
  EditorialSearchResultsSchema,
  EditorialUpdatedResultsSchema,
  EditorialVideoCategoryResultsSchema,
  EditorialVideoContentSchema,
  EditorialVideoSearchResultsSchema,
  FeaturedCollectionSchema,
  FeaturedCollectionDataListSchema,
  GenreListSchema,
  ImageSchema,
  ImageCreateRequestSchema,
  ImageCreateResponseSchema,
  ImageDataListSchema,
  ImageSearchResultsSchema,
  InstrumentListSchema,
  InstrumentsListResultSchema,
  KeywordDataListSchema,
  LanguageSchema,
  LicenseAudioRequestSchema,
  LicenseAudioResultDataListSchema,
  LicenseEditorialContentRequestSchema,
  LicenseEditorialContentResultsSchema,
  LicenseEditorialVideoContentRequestSchema,
  LicenseImageRequestSchema,
  LicenseImageResultDataListSchema,
  LicenseSFXRequestSchema,
  LicenseSFXResultDataListSchema,
  LicenseVideoRequestSchema,
  LicenseVideoResultDataListSchema,
  MoodListSchema,
  OauthAccessTokenResponseSchema,
  RecommendationDataListSchema,
  RedownloadImageSchema,
  RedownloadVideoSchema,
  RemoveCatalogCollectionItemsSchema,
  SFXSchema,
  SFXDataListSchema,
  SFXSearchResultsSchema,
  SearchEntitiesRequestSchema,
  SearchEntitiesResponseSchema,
  SfxUrlSchema,
  SubscriptionDataListSchema,
  SuggestionsSchema,
  TestEchoSchema,
  TestValidateSchema,
  UpdateCatalogCollectionSchema,
  UpdatedMediaDataListSchema,
  UrlSchema,
  UserDetailsSchema,
  VideoSchema,
  VideoCollectionItemDataListSchema,
  VideoDataListSchema,
  VideoSearchResultsSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/ai/audio/descriptors',
    describeRoute({
      description:
        'This endpoint lists the descriptors that you can use in the audio regions in an audio render.',
      operationId: 'listCustomDescriptors',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: DescriptorsListResultExampleSchema } },
              schema: resolver(DescriptorsListResultSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List computer audio descriptors',
      tags: ['custom_music'],
    }),
    validator(
      'query',
      type({
        'render_speed_over?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'band_id?': 'string',
        'band_name?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 20')),
        ),
        'instrument_name?': 'string',
        'instrument_id?': 'string',
        'tempo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tempo_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'tempo_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': 'string',
        'tag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ai/audio/instruments',
    describeRoute({
      description:
        'This endpoint lists the instruments that you can include in computer audio. If you specify more than one search parameter, the API uses an AND condition.',
      operationId: 'listCustomInstruments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: InstrumentsListResultExampleSchema } },
              schema: resolver(InstrumentsListResultSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List computer audio instruments',
      tags: ['custom_music'],
    }),
    validator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'name?': 'string',
        'tag?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/ai/audio/renders',
    describeRoute({
      description:
        'This endpoint shows the status of one or more audio renders, including download links for completed audio.',
      operationId: 'fetchRenders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: AudioRendersListResultsExampleSchema } },
              schema: resolver(AudioRendersListResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get details about audio renders',
      tags: ['custom_music'],
    }),
    validator(
      'query',
      type({
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/ai/audio/renders',
    describeRoute({
      description:
        'This endpoint creates rendered audio from timeline data. It returns a render ID that you can use to download the finished audio when it is ready. The render ID is valid for up to 48 hours.',
      operationId: 'createAudioRenders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    audio_renders: [
                      {
                        created_date: '2021-01-26T12:10:22-05:00',
                        files: [],
                        id: 'njlpYoWWmb1AYs2nZyw7EcNWbAkZ',
                        preset: 'MASTER_MP3',
                        progress_percent: 0,
                        status: 'WAITING_COMPOSE',
                        timeline: {},
                        updated_date: '2021-01-26T13:10:22-05:00',
                      },
                    ],
                  },
                },
              },
              schema: resolver(AudioRendersListResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Create rendered audio',
      tags: ['custom_music'],
    }),
    validator('json', CreateAudioRendersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio',
    describeRoute({
      description:
        'This endpoint lists information about one or more audio tracks, including the description and publication date.',
      operationId: 'getTrackList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: AudioDataListExampleSchema } },
              schema: resolver(AudioDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List audio tracks',
      tags: ['audio'],
    }),
    validator(
      'query',
      type({
        id: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[1-9]\d*$/)).array()).and(type('1 <= unknown[] <= 500')),
        ),
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/collections',
    describeRoute({
      description:
        'This endpoint lists your collections of audio tracks and their basic attributes.',
      operationId: 'getTrackCollectionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionDataListExampleSchema } },
              schema: resolver(CollectionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'List audio collections',
      tags: ['audio'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'share_code' | 'share_url'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/collections',
    describeRoute({
      description:
        'This endpoint creates one or more collections (soundboxes). To add tracks, use `POST /v2/audio/collections/{id}/items`.',
      operationId: 'createTrackCollection',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionCreateResponseExampleSchema } },
              schema: resolver(CollectionCreateResponseSchema),
            },
          },
          description: 'Successfully created audio collection',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Create audio collections',
      tags: ['audio'],
    }),
    validator('json', CollectionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/collections/:id',
    describeRoute({
      description:
        'This endpoint gets more detailed information about a collection, including the number of items in it and when it was last updated. To get the tracks in collections, use `GET /v2/audio/collections/{id}/items`.',
      operationId: 'getTrackCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionExampleSchema } },
              schema: resolver(CollectionSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'Get the details of audio collections',
      tags: ['audio'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'share_code' | 'share_url'").array(),
        ),
        'share_code?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/collections/:id',
    describeRoute({
      description: 'This endpoint sets a new name for a collection.',
      operationId: 'renameTrackCollection',
      responses: {
        '204': { description: 'Successfully updated collection' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Rename audio collections',
      tags: ['audio'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/audio/collections/:id',
    describeRoute({
      description: 'This endpoint deletes a collection.',
      operationId: 'deleteTrackCollection',
      responses: {
        '204': { description: 'Successfully deleted collection' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Delete audio collections',
      tags: ['audio'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/collections/:id/items',
    describeRoute({
      description:
        'This endpoint lists the IDs of tracks in a collection and the date that each was added.',
      operationId: 'getTrackCollectionItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        added_time: '2016-08-18T18:52:59-04:00',
                        id: '76688182',
                        media_type: 'audio',
                      },
                      {
                        added_time: '2016-08-18T18:52:59-04:00',
                        id: '40005859',
                        media_type: 'audio',
                      },
                    ],
                    page: 1,
                    per_page: 2,
                  },
                },
              },
              schema: resolver(CollectionItemDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'Get the contents of audio collections',
      tags: ['audio'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
        'share_code?': 'string',
        'sort?': "'newest' | 'oldest'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/collections/:id/items',
    describeRoute({
      description: 'This endpoint adds one or more tracks to a collection by track IDs.',
      operationId: 'addTrackCollectionItems',
      responses: {
        '204': { description: 'Successfully added collection items' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Add audio tracks to collections',
      tags: ['audio'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/audio/collections/:id/items',
    describeRoute({
      description: 'This endpoint removes one or more tracks from a collection.',
      operationId: 'deleteTrackCollectionItems',
      responses: {
        '204': { description: 'Successfully removed collection items' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Remove audio tracks from collections',
      tags: ['audio'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'item_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/genres',
    describeRoute({
      description: 'This endpoint returns a list of all audio genres.',
      operationId: 'listGenres',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: GenreListExampleSchema } },
              schema: resolver(GenreListSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List audio genres',
      tags: ['audio'],
    }),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/instruments',
    describeRoute({
      description: 'This endpoint returns a list of all audio instruments.',
      operationId: 'listInstruments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: InstrumentListExampleSchema } },
              schema: resolver(InstrumentListSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List audio instruments',
      tags: ['audio'],
    }),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/licenses',
    describeRoute({
      description:
        'This endpoint lists existing licenses. You can filter the results according to the track ID to see if you have an existing license for a specific track.',
      operationId: 'getTrackLicenseList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        audio: { format: { size: 'clean_audio' }, id: '420298' },
                        download_time: '2020-11-11T16:15:20.000Z',
                        id: 'a10b7a7a5a02113a928f13e5ba196151d6',
                        is_downloadable: true,
                        license: 'premier_music_extended',
                        metadata: { purchase_order: '123' },
                        user: { username: 'jsmith' },
                      },
                    ],
                    page: 1,
                    per_page: 20,
                    total_count: 1,
                  },
                },
              },
              schema: resolver(DownloadHistoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'List audio licenses',
      tags: ['audio'],
    }),
    validator(
      'query',
      type({
        'audio_id?': 'string',
        'license?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/licenses',
    describeRoute({
      description:
        'This endpoint gets licenses for one or more tracks. The download links in the response are valid for 8 hours.',
      operationId: 'licenseTrack',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: LicenseAudioResultDataListExampleSchema } },
              schema: resolver(LicenseAudioResultDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.create'] }],
      summary: 'License audio tracks',
      tags: ['audio'],
    }),
    validator(
      'query',
      type({
        'license?':
          "'audio_platform' | 'premier_music_basic' | 'premier_music_extended' | 'premier_music_pro' | 'premier_music_comp' | 'asset_all_music'",
        'search_id?': 'string',
      }),
    ),
    validator('json', LicenseAudioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/audio/licenses/:id/downloads',
    describeRoute({
      description:
        'This endpoint redownloads tracks that you have already received a license for. The download links in the response are valid for 8 hours.',
      operationId: 'downloadTracks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    shorts_loops_stems:
                      'http://download2.dev.shutterstock.com/gatekeeper/abc/original.zip',
                    url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav',
                  },
                },
              },
              schema: resolver(AudioUrlSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'Download audio tracks',
      tags: ['audio'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/moods',
    describeRoute({
      description: 'This endpoint returns a list of all audio moods.',
      operationId: 'listMoods',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: MoodListExampleSchema } },
              schema: resolver(MoodListSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List audio moods',
      tags: ['audio'],
    }),
    validator('query', type({ 'language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/search',
    describeRoute({
      description:
        'This endpoint searches for tracks. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter.',
      operationId: 'searchTracks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: AudioSearchResultsExampleSchema } },
              schema: resolver(AudioSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Search for tracks',
      tags: ['audio'],
    }),
    validator(
      'query',
      type({
        'artists?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'bpm?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bpm_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bpm_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'duration_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'duration_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'genre?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'is_instrumental?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'instruments?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'moods?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'query?': 'string',
        'sort?': "'score' | 'ranking_all' | 'artist' | 'title' | 'bpm' | 'freshness' | 'duration'",
        'sort_order?': "'asc' | 'desc'",
        'vocal_description?': 'string',
        'view?': "'minimal' | 'full'",
        'fields?': 'string',
        'library?': "'shutterstock' | 'premier'",
        'language?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/:id',
    describeRoute({
      description:
        'This endpoint shows information about a track, including its genres, instruments, and other attributes.',
      operationId: 'getTrack',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: AudioExampleSchema } },
              schema: resolver(AudioSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get details about audio tracks',
      tags: ['audio'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'view?': "'minimal' | 'full'", 'search_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/bulk_search/images',
    describeRoute({
      description:
        'This endpoint runs up to 5 image searches in a single request and returns up to 20 results per search. You can provide global search parameters in the query parameters and override them for each search in the body parameter. The query and body parameters are the same as in the `GET /v2/images/search` endpoint.',
      operationId: 'bulkSearchImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: BulkImageSearchResultsExampleSchema } },
              schema: resolver(BulkImageSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Run multiple image searches',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        'added_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'aspect_ratio_min?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number > 0'),
        'aspect_ratio_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number > 0'),
        'aspect_ratio?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number > 0'),
        'added_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'category?': 'string',
        'color?': 'string',
        'contributor?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'contributor_country?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': 'string',
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'image_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'photo' | 'illustration' | 'vector'").array(),
        ),
        'keyword_safe_search?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'language?': LanguageSchema,
        'license?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'commercial' | 'editorial' | 'enhanced'").array(),
        ),
        'model?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orientation?': "'horizontal' | 'vertical'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 20'),
        'people_model_released?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'people_age?':
          "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
        'people_ethnicity?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'african',
              'african_american',
              'black',
              'brazilian',
              'chinese',
              'caucasian',
              'east_asian',
              'hispanic',
              'japanese',
              'middle_eastern',
              'native_american',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
              'other',
              'NOT african',
              'NOT african_american',
              'NOT black',
              'NOT brazilian',
              'NOT chinese',
              'NOT caucasian',
              'NOT east_asian',
              'NOT hispanic',
              'NOT japanese',
              'NOT middle_eastern',
              'NOT native_american',
              'NOT pacific_islander',
              'NOT south_asian',
              'NOT southeast_asian',
              'NOT other',
            ),
          ).array(),
        ),
        'people_gender?': "'male' | 'female' | 'both'",
        'people_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4'),
        'region?': 'string | string.ip.v4',
        'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
        'spellcheck_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view?': "'minimal' | 'full'",
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'width_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'width_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', BulkImageSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/collections',
    describeRoute({
      description: 'This endpoint returns a list of catalog collections.',
      operationId: 'getCollections',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CatalogCollectionDataListExampleSchema } },
              schema: resolver(CatalogCollectionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Invalid status value' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'List catalog collections',
      tags: ['catalog'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2 & number.integer <= 50'),
        'sort?': "'newest' | 'oldest'",
        'shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/collections',
    describeRoute({
      description:
        'This endpoint creates a catalog collection and optionally adds assets. To add assets to the collection later, use `PATCH /v2/catalog/collections/{collection_id}/items`.',
      operationId: 'createCollection',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: CatalogCollectionExampleSchema } },
              schema: resolver(CatalogCollectionSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Create catalog collections',
      tags: ['catalog'],
    }),
    validator('json', CreateCatalogCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/collections/:collection_id',
    describeRoute({
      description:
        "This endpoint deletes a catalog collection. It does not remove the assets from the user's account's catalog.",
      operationId: 'deleteCollection',
      responses: { '204': { description: 'OK' }, '404': { description: 'Collection not found' } },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Delete catalog collections',
      tags: ['catalog'],
    }),
    validator('param', type({ collection_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/catalog/collections/:collection_id',
    describeRoute({
      description: 'This endpoint updates the metadata of a catalog collection.',
      operationId: 'updateCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CatalogCollectionExampleSchema } },
              schema: resolver(CatalogCollectionSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Update collection metadata',
      tags: ['catalog'],
    }),
    validator('param', type({ collection_id: 'string' })),
    validator('json', UpdateCatalogCollectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/catalog/collections/:collection_id/items',
    describeRoute({
      description:
        "This endpoint adds assets to a catalog collection. It also automatically adds the assets to the user's account's catalog.",
      operationId: 'addToCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CatalogCollectionExampleSchema } },
              schema: resolver(CatalogCollectionSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Add items to catalog collections',
      tags: ['catalog'],
    }),
    validator('param', type({ collection_id: 'string' })),
    validator('json', CreateCatalogCollectionItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/catalog/collections/:collection_id/items',
    describeRoute({
      description:
        "This endpoint removes assets from a catalog collection. It does not remove the assets from the user's account's catalog.",
      operationId: 'deleteFromCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CatalogCollectionExampleSchema } },
              schema: resolver(CatalogCollectionSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Remove items from catalog collection',
      tags: ['catalog'],
    }),
    validator('param', type({ collection_id: 'string' })),
    validator('json', RemoveCatalogCollectionItemsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/catalog/search',
    describeRoute({
      description:
        "This endpoint searches for assets in the account's catalog. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.",
      operationId: 'searchCatalog',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CatalogCollectionItemDataListExampleSchema } },
              schema: resolver(CatalogCollectionItemDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'Search catalogs for assets',
      tags: ['catalog'],
    }),
    validator(
      'query',
      type({
        'sort?': "'newest' | 'oldest'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'query?': 'string',
        'collection_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 50')),
        ),
        'asset_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'image' | 'video' | 'audio' | 'elements' | 'editorial-image' | 'editorial-video'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors',
    describeRoute({
      description:
        'This endpoint lists information about one or more contributors, including contributor type, equipment they use and other attributes.',
      operationId: 'getContributorList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ContributorProfileDataListExampleSchema } },
              schema: resolver(ContributorProfileDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: [] }, { basic: [] }],
      summary: 'Get details about multiple contributors',
      tags: ['contributors'],
    }),
    validator(
      'query',
      type({
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id',
    describeRoute({
      description:
        'This endpoint shows information about a single contributor, including contributor type, equipment they use, and other attributes.',
      operationId: 'getContributor',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ContributorProfileExampleSchema } },
              schema: resolver(ContributorProfileSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: [] }, { basic: [] }],
      summary: 'Get details about a single contributor',
      tags: ['contributors'],
    }),
    validator('param', type({ contributor_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections',
    describeRoute({
      description: 'This endpoint lists collections based on contributor ID.',
      operationId: 'getContributorCollectionsList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionDataListExampleSchema } },
              schema: resolver(CollectionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Contributor not found' },
      },
      security: [{ customer_accessCode: [] }, { basic: [] }],
      summary: "List contributors' collections",
      tags: ['contributors'],
    }),
    validator('param', type({ contributor_id: 'string' })),
    validator('query', type({ 'sort?': "'newest' | 'last_updated' | 'item_count'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id',
    describeRoute({
      description:
        "This endpoint gets more detailed information about a contributor's collection, including its cover image, timestamps for its creation, and most recent update. To get the items in collections, use GET /v2/contributors/{contributor_id}/collections/{id}/items.",
      operationId: 'getContributorCollections',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionExampleSchema } },
              schema: resolver(CollectionSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Set not found' },
      },
      security: [{ customer_accessCode: [] }, { basic: [] }],
      summary: "Get details about contributors' collections",
      tags: ['contributors'],
    }),
    validator('param', type({ contributor_id: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/contributors/:contributor_id/collections/:id/items',
    describeRoute({
      description:
        "This endpoint lists the IDs of items in a contributor's collection and the date that each was added.",
      operationId: 'getContributorCollectionItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        added_time: '2014-05-01T05:49:46-04:00',
                        id: '168592952',
                        media_type: 'image',
                      },
                      {
                        added_time: '2014-05-01T05:49:59-04:00',
                        id: '88269310',
                        media_type: 'image',
                      },
                      {
                        added_time: '2014-05-01T05:50:21-04:00',
                        id: '94373977',
                        media_type: 'image',
                      },
                    ],
                  },
                },
              },
              schema: resolver(CollectionItemDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Set not found' },
      },
      security: [{ customer_accessCode: [] }, { basic: [] }],
      summary: "Get the items in contributors' collections",
      tags: ['contributors'],
    }),
    validator('param', type({ contributor_id: 'string', id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'sort?': "'newest' | 'oldest'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/cv/images',
    describeRoute({
      description:
        'This endpoint uploads an image for reverse image or video search. Images must be in JPEG or PNG format. To get the search results, pass the upload ID that this endpoint returns to the GET /v2/cv/similar/images or GET /v2/cv/similar/videos endpoints. Contact us for access to this endpoint.',
      operationId: 'uploadImage',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: ComputerVisionImageCreateResponseExampleSchema } },
              schema: resolver(ComputerVisionImageCreateResponseSchema),
            },
          },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '413': { description: 'Payload Too Large' },
        '415': { description: 'Unsupported Media Type' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Upload images',
      tags: ['computer_vision'],
    }),
    validator('json', ImageCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cv/keywords',
    describeRoute({
      description:
        'This endpoint returns a list of suggested keywords for a media item that you specify or upload.',
      operationId: 'getKeywords',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: KeywordDataListExampleSchema } },
              schema: resolver(KeywordDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '415': { description: 'Unsupported Media Type' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List suggested keywords',
      tags: ['computer_vision'],
    }),
    validator('query', type({ asset_id: 'string | string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cv/similar/images',
    describeRoute({
      description:
        'This endpoint returns images that are visually similar to an image that you specify or upload.',
      operationId: 'getSimilarImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ImageSearchResultsExampleSchema } },
              schema: resolver(ImageSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List similar images',
      tags: ['computer_vision'],
    }),
    validator(
      'query',
      type({
        asset_id: 'string',
        'license?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'commercial' | 'editorial'").array(),
        ),
        'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': LanguageSchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'view?': "'minimal' | 'full'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/cv/similar/videos',
    describeRoute({
      description:
        'This endpoint returns videos that are visually similar to an image that you specify or upload.',
      operationId: 'getSimilarVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: VideoSearchResultsExampleSchema } },
              schema: resolver(VideoSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List similar videos',
      tags: ['computer_vision'],
    }),
    validator(
      'query',
      type({
        asset_id: 'string',
        'license?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'commercial' | 'editorial'").array(),
        ),
        'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': LanguageSchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'view?': "'minimal' | 'full'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/categories',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `GET /v2/editorial/images/categories` instead. This endpoint lists the categories that editorial images can belong to, which are separate from the categories that other types of assets can belong to.',
      operationId: 'getEditorialCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialCategoryResultsExampleSchema } },
              schema: resolver(EditorialCategoryResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: '(Deprecated) List editorial categories',
      tags: ['editorial_images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/categories',
    describeRoute({
      description:
        'This endpoint lists the categories that editorial images can belong to, which are separate from the categories that other types of assets can belong to.',
      operationId: 'listEditorialImageCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialImageCategoryResultsExampleSchema } },
              schema: resolver(EditorialImageCategoryResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List editorial categories',
      tags: ['editorial_images'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/licenses',
    describeRoute({
      description: 'This endpoint lists existing editorial image licenses.',
      operationId: 'getEditorialImageLicenseList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: DownloadHistoryDataListExampleSchema } },
              schema: resolver(DownloadHistoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'List editorial image licenses',
      tags: ['editorial_images'],
    }),
    validator(
      'query',
      type({
        'image_id?': 'string',
        'license?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/images/licenses',
    describeRoute({
      description:
        'This endpoint gets licenses for one or more editorial images. You must specify the country and one or more editorial images to license. The download links in the response are valid for 8 hours.',
      operationId: 'licenseEditorialImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: LicenseEditorialContentResultsExampleSchema } },
              schema: resolver(LicenseEditorialContentResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
      summary: 'License editorial content',
      tags: ['editorial_images'],
    }),
    validator('json', LicenseEditorialContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds',
    describeRoute({
      operationId: 'getEditorialImageLivefeedList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialImageLivefeedListExampleSchema } },
              schema: resolver(EditorialImageLivefeedListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get editorial livefeed list',
      tags: ['editorial_images'],
    }),
    validator(
      'query',
      type({
        country: 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds/:id',
    describeRoute({
      operationId: 'getEditorialImageLivefeed',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialImageLivefeedExampleSchema } },
              schema: resolver(EditorialImageLivefeedSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get editorial livefeed',
      tags: ['editorial_images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/livefeeds/:id/items',
    describeRoute({
      operationId: 'getEditorialImageLivefeedItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialImageContentDataListExampleSchema } },
              schema: resolver(EditorialImageContentDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get editorial livefeed items',
      tags: ['editorial_images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/search',
    describeRoute({
      description:
        'This endpoint searches for editorial images. If you specify more than one search parameter, the API uses an AND condition. For example, if you set the `category` parameter to "Alone,Performing" and also specify a `query` parameter, the results include only images that match the query and are in both the Alone and Performing categories. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
      operationId: 'searchEditorialImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialSearchResultsExampleSchema } },
              schema: resolver(EditorialSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Search editorial images',
      tags: ['editorial_images'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'sort?': "'relevant' | 'newest' | 'oldest'",
        'category?': 'string',
        country: 'string',
        'supplier_code?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/updated',
    describeRoute({
      description:
        'This endpoint lists editorial images that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the date_updated_start and date_updated_end parameters to specify a range updates based on when the updates happened. You can also use the date_taken_start and date_taken_end parameters to specify a range of updates based on when the image was taken.',
      operationId: 'getUpdatedEditorialImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialUpdatedResultsExampleSchema } },
              schema: resolver(EditorialUpdatedResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List updated content',
      tags: ['editorial_images'],
    }),
    validator(
      'query',
      type({
        type: "'edit' | 'addition'",
        date_updated_start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        date_updated_end: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_taken_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_taken_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cursor?': 'string',
        'sort?': "'newest' | 'oldest'",
        'supplier_code?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
            ),
          ).array(),
        ),
        country: 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 100 & number.integer <= 500'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/images/:id',
    describeRoute({
      description:
        'This endpoint shows information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
      operationId: 'getEditorialImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialContentExampleSchema } },
              schema: resolver(EditorialContentSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get editorial content details',
      tags: ['editorial_images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/licenses',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `POST /v2/editorial/images/licenses` instead to get licenses for one or more editorial images. You must specify the country and one or more editorial images to license. The download links in the response are valid for 8 hours.',
      operationId: 'licenseEditorialImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        download: {
                          url: 'https://s3-eu-west-1.amazonaws.com/api-downloads.rexfeatures.com/[random-characters].jpg?Expires=1524717323',
                        },
                        editorial_id: '69656358',
                      },
                    ],
                  },
                },
              },
              schema: resolver(LicenseEditorialContentResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ customer_accessCode: ['licenses.create'] }],
      summary: '(Deprecated) License editorial content',
      tags: ['editorial_images'],
    }),
    validator('json', LicenseEditorialContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `GET /v2/editorial/images/livefeeds` instead to get a list of editorial livefeeds.',
      operationId: 'getEditorialLivefeedList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialLivefeedListExampleSchema } },
              schema: resolver(EditorialLivefeedListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: '(Deprecated) Get editorial livefeed list',
      tags: ['editorial_images'],
    }),
    validator(
      'query',
      type({
        country: 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds/:id',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated: use `GET /v2/editorial/images/livefeeds/{id}` instead to get an editorial livefeed.',
      operationId: 'getEditorialLivefeed',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialLivefeedExampleSchema } },
              schema: resolver(EditorialLivefeedSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: '(Deprecated) Get editorial livefeed',
      tags: ['editorial_images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/livefeeds/:id/items',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `GET /v2/editorial/images/livefeeds/{id}/items` instead to get editorial livefeed items.',
      operationId: 'getEditorialLivefeedItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialContentDataListExampleSchema } },
              schema: resolver(EditorialContentDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: '(Deprecated) Get editorial livefeed items',
      tags: ['editorial_images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ country: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/search',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `GET /v2/editorial/images/search` instead to search for editorial images.',
      operationId: 'searchEditorial',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialSearchResultsExampleSchema } },
              schema: resolver(EditorialSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: '(Deprecated) Search editorial content',
      tags: ['editorial_images'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'sort?': "'relevant' | 'newest' | 'oldest'",
        'category?': 'string',
        country: 'string',
        'supplier_code?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/updated',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `GET /v2/editorial/images/updated` instead to get recently updated items.',
      operationId: 'getUpdatedEditorialImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialUpdatedResultsExampleSchema } },
              schema: resolver(EditorialUpdatedResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: '(Deprecated) List updated content',
      tags: ['editorial_images'],
    }),
    validator(
      'query',
      type({
        type: "'edit' | 'addition'",
        date_updated_start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        date_updated_end: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date_taken_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_taken_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cursor?': 'string',
        'sort?': "'newest' | 'oldest'",
        'supplier_code?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
            ),
          ).array(),
        ),
        country: 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 100 & number.integer <= 500'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/categories',
    describeRoute({
      description:
        'This endpoint lists the categories that editorial videos can belong to, which are separate from the categories that other types of assets can belong to.',
      operationId: 'listEditorialVideoCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialVideoCategoryResultsExampleSchema } },
              schema: resolver(EditorialVideoCategoryResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List editorial video categories',
      tags: ['editorial_video'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/licenses',
    describeRoute({
      description: 'This endpoint lists existing editorial video licenses.',
      operationId: 'getEditorialVideoLicenseList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        download_time: '2020-12-18T02:22:56.000Z',
                        id: 'e1dbb15d5384725d292cf64f793ac45062',
                        is_downloadable: false,
                        license: 'premier_editorial_all_digital',
                        metadata: {
                          client: 'Company A',
                          job: 'Important project',
                          other: 'Important media',
                          purchase_order: '457234',
                        },
                        subscription_id: 's12345678',
                        user: { username: 'username1' },
                        video: { format: { size: 'original' }, id: '11231389im' },
                      },
                      {
                        download_time: '2020-12-11T01:24:22.000Z',
                        id: 'e1dbb15d5384725d292cf64f793ac45114',
                        is_downloadable: false,
                        license: 'premier_editorial_all_digital',
                        metadata: {
                          client: 'Company B',
                          job: 'Important project',
                          other: 'Important image',
                          purchase_order: '5583831',
                        },
                        subscription_id: 's12345678',
                        user: { username: 'username2' },
                        video: { format: { size: 'original' }, id: '11231442aa' },
                      },
                    ],
                    page: 1,
                    per_page: 2,
                  },
                },
              },
              schema: resolver(DownloadHistoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'List editorial video licenses',
      tags: ['editorial_video'],
    }),
    validator(
      'query',
      type({
        'video_id?': 'string',
        'license?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 200'),
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/editorial/videos/licenses',
    describeRoute({
      description:
        'This endpoint gets licenses for one or more editorial videos. You must specify the country and one or more editorial videos to license. The download links in the response are valid for 8 hours.',
      operationId: 'licenseEditorialVideo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        download: {
                          url: 'https://s3-eu-west-1.amazonaws.com/api-downloads.rexfeatures.com/[random-characters].mov?Expires=1524717323',
                        },
                        editorial_id: '69656358',
                      },
                    ],
                  },
                },
              },
              schema: resolver(LicenseEditorialContentResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
      summary: 'License editorial video content',
      tags: ['editorial_video'],
    }),
    validator('json', LicenseEditorialVideoContentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/search',
    describeRoute({
      description:
        'This endpoint searches for editorial videos. If you specify more than one search parameter, the API uses an AND condition. For example, if you set the `category` parameter to "Alone,Performing" and also specify a `query` parameter, the results include only videos that match the query and are in both the Alone and Performing categories.  You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
      operationId: 'searchEditorialVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialVideoSearchResultsExampleSchema } },
              schema: resolver(EditorialVideoSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Search editorial video content',
      tags: ['editorial_video'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'sort?': "'relevant' | 'newest' | 'oldest'",
        'category?': 'string',
        country: 'string',
        'supplier_code?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'resolution?': "'4k' | 'high_definition' | 'standard_definition'",
        'fps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/videos/:id',
    describeRoute({
      description:
        'This endpoint shows information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
      operationId: 'getEditorialVideo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialVideoContentExampleSchema } },
              schema: resolver(EditorialVideoContentSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '406': { description: 'Not Acceptable' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get editorial video content details',
      tags: ['editorial_video'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ country: 'string', 'search_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/editorial/:id',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `GET /v2/editorial/images/{id}` instead to show information about an editorial image, including a URL to a preview image and the sizes that it is available in.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: EditorialContentExampleSchema } },
              schema: resolver(EditorialContentSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: '(Deprecated) Get editorial content details',
      tags: ['editorial_images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ country: 'string', 'search_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images',
    describeRoute({
      description:
        'This endpoint lists information about one or more images, including the available sizes.',
      operationId: 'getImageList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ImageDataListExampleSchema } },
              schema: resolver(ImageDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List images',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        id: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 500')),
        ),
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated; use `POST /v2/cv/images` instead. This endpoint uploads an image for reverse image search. The image must be in JPEG or PNG format. To get the search results, pass the ID that this endpoint returns to the `GET /v2/images/{id}/similar` endpoint.',
      operationId: 'uploadEphemeralImage',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: ImageCreateResponseExampleSchema } },
              schema: resolver(ImageCreateResponseSchema),
            },
          },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '413': { description: 'Payload Too Large' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Upload ephemeral images',
      tags: ['computer_vision'],
    }),
    validator('json', ImageCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/categories',
    describeRoute({
      description:
        'This endpoint lists the categories (Shutterstock-assigned genres) that images can belong to.',
      operationId: 'listImageCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CategoryDataListExampleSchema } },
              schema: resolver(CategoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List image categories',
      tags: ['images'],
    }),
    validator('query', type({ 'language?': LanguageSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections',
    describeRoute({
      description: 'This endpoint lists your collections of images and their basic attributes.',
      operationId: 'getImageCollectionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionDataListExampleSchema } },
              schema: resolver(CollectionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'List image collections',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'share_code' | 'share_url'").array(),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/collections',
    describeRoute({
      description:
        'This endpoint creates one or more image collections (lightboxes). To add images to the collections, use `POST /v2/images/collections/{id}/items`.',
      operationId: 'createImageCollection',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionCreateResponseExampleSchema } },
              schema: resolver(CollectionCreateResponseSchema),
            },
          },
          description: 'Successfully created image collection',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Create image collections',
      tags: ['images'],
    }),
    validator('json', CollectionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/featured',
    describeRoute({
      description:
        'This endpoint lists featured collections of specific types and a name and cover image for each collection.',
      operationId: 'getFeaturedImageCollectionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: FeaturedCollectionDataListExampleSchema } },
              schema: resolver(FeaturedCollectionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List featured image collections',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        'embed?': "'share_url'",
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'photo' | 'editorial' | 'vector'").array(),
        ),
        'asset_hint?': "'1x' | '2x'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/featured/:id',
    describeRoute({
      description:
        'This endpoint gets more detailed information about a featured collection, including its cover image and timestamps for its creation and most recent update. To get the images, use `GET /v2/images/collections/featured/{id}/items`.',
      operationId: 'getFeaturedImageCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: FeaturedCollectionExampleSchema } },
              schema: resolver(FeaturedCollectionSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Featured collection not found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get the details of featured image collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'embed?': "'share_url'", 'asset_hint?': "'1x' | '2x'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/featured/:id/items',
    describeRoute({
      description:
        'This endpoint lists the IDs of images in a featured collection and the date that each was added.',
      operationId: 'getFeaturedImageCollectionItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionItemDataListExampleSchema } },
              schema: resolver(CollectionItemDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Featured collection not found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get the contents of featured image collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/:id',
    describeRoute({
      description:
        'This endpoint gets more detailed information about a collection, including its cover image and timestamps for its creation and most recent update. To get the images in collections, use `GET /v2/images/collections/{id}/items`.',
      operationId: 'getImageCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionExampleSchema } },
              schema: resolver(CollectionSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'Get the details of image collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'share_code' | 'share_url'").array(),
        ),
        'share_code?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/collections/:id',
    describeRoute({
      description: 'This endpoint sets a new name for an image collection.',
      operationId: 'renameImageCollection',
      responses: {
        '204': { description: 'Successfully updated collection' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Rename image collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/images/collections/:id',
    describeRoute({
      description: 'This endpoint deletes an image collection.',
      operationId: 'deleteImageCollection',
      responses: {
        '204': { description: 'Successfully deleted collection' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Delete image collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/collections/:id/items',
    describeRoute({
      description:
        'This endpoint lists the IDs of images in a collection and the date that each was added.',
      operationId: 'getImageCollectionItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionItemDataListExampleSchema } },
              schema: resolver(CollectionItemDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'Get the contents of image collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
        'share_code?': 'string',
        'sort?': "'newest' | 'oldest'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/collections/:id/items',
    describeRoute({
      description: 'This endpoint adds one or more images to a collection by image IDs.',
      operationId: 'addImageCollectionItems',
      responses: {
        '204': { description: 'Successfully added collection items' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Add images to collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/images/collections/:id/items',
    describeRoute({
      description: 'This endpoint removes one or more images from a collection.',
      operationId: 'deleteImageCollectionItems',
      responses: {
        '204': { description: 'Successfully removed collection items' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Remove images from collections',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'item_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/licenses',
    describeRoute({
      description: 'This endpoint lists existing licenses.',
      operationId: 'getImageLicenseList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: DownloadHistoryDataListExampleSchema } },
              schema: resolver(DownloadHistoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'List image licenses',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        'image_id?': type('string').and(/^[1-9]\d*$/),
        'license?': type('string').and(/^.+$/),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/licenses',
    describeRoute({
      description:
        'This endpoint gets licenses for one or more images. You must specify the image IDs in the body parameter and other details like the format, size, and subscription ID either in the query parameter or with each image ID in the body parameter. Values in the body parameter override values in the query parameters. The download links in the response are valid for 8 hours.',
      operationId: 'licenseImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: LicenseImageResultDataListExampleSchema } },
              schema: resolver(LicenseImageResultDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
      summary: 'License images',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        'subscription_id?': 'string',
        'format?': "'eps' | 'jpg'",
        'size?': "'small' | 'medium' | 'huge' | 'vector' | 'custom'",
        'search_id?': 'string',
      }),
    ),
    validator('json', LicenseImageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/licenses/:id/downloads',
    describeRoute({
      description:
        'This endpoint redownloads images that you have already received a license for. The download links in the response are valid for 8 hours.',
      operationId: 'downloadImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: UrlExampleSchema } },
              schema: resolver(UrlSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'Download images',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', RedownloadImageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/recommendations',
    describeRoute({
      description:
        'This endpoint returns images that customers put in the same collection as the specified image IDs.',
      operationId: 'getImageRecommendations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: RecommendationDataListExampleSchema } },
              schema: resolver(RecommendationDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List recommended images',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        id: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'max_items?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/search',
    describeRoute({
      description:
        'This endpoint searches for images. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT. Free API accounts show results only from a limited library of media, not the full Shutterstock media library. Also, the number of search fields they can use in a request is limited.',
      operationId: 'searchImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ImageSearchResultsExampleSchema } },
              schema: resolver(ImageSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Search for images',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        'added_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'aspect_ratio_min?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number > 0'),
        'aspect_ratio_max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number > 0'),
        'aspect_ratio?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number > 0'),
        'ai_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ai_labels_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'ai_industry?': "'automotive' | 'cpg' | 'finance' | 'healthcare' | 'retail' | 'technology'",
        'ai_objective?': "'awareness' | 'traffic' | 'conversions'",
        'added_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'category?': 'string',
        'color?': 'string',
        'contributor?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'contributor_country?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': 'string',
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'image_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'photo' | 'illustration' | 'vector'").array(),
        ),
        'keyword_safe_search?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'language?': LanguageSchema,
        'license?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'commercial' | 'editorial' | 'enhanced'").array(),
        ),
        'model?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orientation?': "'horizontal' | 'vertical'",
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'people_model_released?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'people_age?':
          "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
        'people_ethnicity?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'african',
              'african_american',
              'black',
              'brazilian',
              'chinese',
              'caucasian',
              'east_asian',
              'hispanic',
              'japanese',
              'middle_eastern',
              'native_american',
              'pacific_islander',
              'south_asian',
              'southeast_asian',
              'other',
              'NOT african',
              'NOT african_american',
              'NOT black',
              'NOT brazilian',
              'NOT chinese',
              'NOT caucasian',
              'NOT east_asian',
              'NOT hispanic',
              'NOT japanese',
              'NOT middle_eastern',
              'NOT native_american',
              'NOT pacific_islander',
              'NOT south_asian',
              'NOT southeast_asian',
              'NOT other',
            ),
          ).array(),
        ),
        'people_gender?': "'male' | 'female' | 'both'",
        'people_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4'),
        'query?': 'string',
        'region?': 'string | string.ip.v4',
        'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
        'spellcheck_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'view?': "'minimal' | 'full'",
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'width_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'width_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/search/suggestions',
    describeRoute({
      description: 'This endpoint provides autocomplete suggestions for partial search terms.',
      operationId: 'getImageSuggestions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: SuggestionsExampleSchema } },
              schema: resolver(SuggestionsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get suggestions for a search term',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/images/search/suggestions',
    describeRoute({
      description: 'This endpoint returns up to 10 important keywords from a block of plain text.',
      operationId: 'getImageKeywordSuggestions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { data: ['beach', 'place', 'sand', 'ocean'] } } },
              schema: resolver(SearchEntitiesResponseSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get keywords from text',
      tags: ['images'],
    }),
    validator('json', SearchEntitiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/updated',
    describeRoute({
      description:
        'This endpoint lists images that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the `interval` parameter to show images that were updated recently, but you can also use the `start_date` and `end_date` parameters to specify a range of no more than three days. Do not use the `interval` parameter with either `start_date` or `end_date`.',
      operationId: 'getUpdatedImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: UpdatedMediaDataListExampleSchema } },
              schema: resolver(UpdatedMediaDataListSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List updated images',
      tags: ['images'],
    }),
    validator(
      'query',
      type({
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'addition' | 'deletion' | 'edit'").array(),
        ),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'interval?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'sort?': "'newest' | 'oldest'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/:id',
    describeRoute({
      description:
        'This endpoint shows information about an image, including a URL to a preview image and the sizes that it is available in.',
      operationId: 'getImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ImageExampleSchema } },
              schema: resolver(ImageSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get details about images',
      tags: ['images'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({ 'language?': LanguageSchema, 'view?': "'minimal' | 'full'", 'search_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/images/:id/similar',
    describeRoute({
      description:
        'This endpoint returns images that are visually similar to an image that you specify.',
      operationId: 'listSimilarImages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: ImageSearchResultsExampleSchema } },
              schema: resolver(ImageSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List similar images',
      tags: ['images'],
    }),
    validator('param', type({ id: type('string').and(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/) })),
    validator(
      'query',
      type({
        'language?': LanguageSchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'view?': "'minimal' | 'full'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/oauth/access_token',
    describeRoute({
      description:
        'This endpoint returns an access token for the specified user and with the specified scopes. The token does not expire until the user changes their password. The body parameters must be encoded as form data.',
      operationId: 'createAccessToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: OauthAccessTokenResponseExampleSchema } },
              schema: resolver(OauthAccessTokenResponseSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Get access tokens',
      tags: ['oauth'],
    }),
    validator(
      'json',
      type({
        client_id: type('string').describe('Client ID (Consumer Key) of your application'),
        'client_secret?': type('string').describe(
          'Client Secret (Consumer Secret) of your application',
        ),
        'code?': type('string').describe(
          'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
        ),
        'expires?': type('boolean').describe(
          'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
        ),
        grant_type: type("'authorization_code' | 'client_credentials' | 'refresh_token'").describe(
          'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
        ),
        'realm?': type("'customer' | 'contributor'").describe(
          "User type to be authorized (usually 'customer')",
        ),
        'refresh_token?': type('string').describe(
          'Pass this along with grant_type=refresh_token to get a fresh access token',
        ),
      }),
    ),
    validator(
      'form',
      type({
        client_id: type('string').describe('Client ID (Consumer Key) of your application'),
        'client_secret?': type('string').describe(
          'Client Secret (Consumer Secret) of your application',
        ),
        'code?': type('string').describe(
          'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
        ),
        'expires?': type("'true' | 'false'").describe(
          'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
        ),
        grant_type: type("'authorization_code' | 'client_credentials' | 'refresh_token'").describe(
          'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
        ),
        'realm?': type("'customer' | 'contributor'").describe(
          "User type to be authorized (usually 'customer')",
        ),
        'refresh_token?': type('string').describe(
          'Pass this along with grant_type=refresh_token to get a fresh access token',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/oauth/authorize',
    describeRoute({
      description:
        "This endpoint returns a redirect URI (in the 'Location' header) that the customer uses to authorize your application and, together with POST /v2/oauth/access_token, generate an access token that represents that authorization.",
      operationId: 'authorize',
      responses: {
        '302': {
          content: {
            'text/html': {
              examples: { response: { value: AuthorizeResponseExampleSchema } },
              schema: resolver(AuthorizeResponseSchema),
            },
          },
          description: 'Redirect user to authenticate with Shutterstock',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Authorize applications',
      tags: ['oauth'],
    }),
    validator(
      'query',
      type({
        client_id: 'string',
        'realm?': "'customer' | 'contributor'",
        redirect_uri: 'string',
        response_type: "'code'",
        'scope?': 'string',
        state: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx',
    describeRoute({
      description: 'This endpoint shows information about sound effects.',
      operationId: 'getSfxListDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: SFXDataListExampleSchema } },
              schema: resolver(SFXDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List details about sound effects',
      tags: ['sound_effects'],
    }),
    validator(
      'query',
      type({
        id: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 500')),
        ),
        'view?': "'minimal' | 'full'",
        'language?': LanguageSchema,
        'library?': "'shutterstock' | 'premier' | 'premiumbeat'",
        'search_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/licenses',
    describeRoute({
      description: 'This endpoint lists existing licenses.',
      operationId: 'getSfxLicenseList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: DownloadHistoryDataListExampleSchema } },
              schema: resolver(DownloadHistoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'List sound effects licenses',
      tags: ['sound_effects'],
    }),
    validator(
      'query',
      type({
        'sfx_id?': type('string').and(/^[1-9]\d*$/),
        'license?': type('string').and(/^.+$/),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'sort?': "'newest' | 'oldest'",
        'username?': type('string').and(/^.+$/),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'license_id?': type('string').and(/^.+$/),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sfx/licenses',
    describeRoute({
      description: 'This endpoint licenses sounds effect assets.',
      operationId: 'licensesSFX',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: LicenseSFXResultDataListExampleSchema } },
              schema: resolver(LicenseSFXResultDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'License sound effects',
      tags: ['sound_effects'],
    }),
    validator('json', LicenseSFXRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sfx/licenses/:id/downloads',
    describeRoute({
      description:
        'This endpoint redownloads sound effects that you have already received a license for. The download links in the response are valid for 8 hours.',
      operationId: 'downloadSfx',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    url: 'http://download.dev.shutterstock.com/gatekeeper/abc/shutterstock_id.wav',
                  },
                },
              },
              schema: resolver(SfxUrlSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'Download sound effects',
      tags: ['sound_effects'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/search',
    describeRoute({
      description:
        'This endpoint searches for sound effects. If you specify more than one search parameter, the API uses an AND condition.',
      operationId: 'searchSFX',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: SFXSearchResultsSchema } },
              schema: resolver(SFXSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Search for sound effects',
      tags: ['sound_effects'],
    }),
    validator(
      'query',
      type({
        'added_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'duration_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'duration_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'query?': 'string',
        'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'popular' | 'newest' | 'relevance' | 'random' | 'oldest'",
        'view?': "'minimal' | 'full'",
        'language?': LanguageSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sfx/:id',
    describeRoute({
      description: 'This endpoint shows information about a sound effect.',
      operationId: 'getSfxDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: SFXExampleSchema } },
              schema: resolver(SFXSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get details about sound effects',
      tags: ['sound_effects'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'language?': LanguageSchema,
        'view?': "'minimal' | 'full'",
        'library?': "'shutterstock' | 'premier' | 'premiumbeat'",
        'search_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/test',
    describeRoute({
      operationId: 'echo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: TestEchoExampleSchema } },
              schema: resolver(TestEchoSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Echo text',
      tags: ['test'],
    }),
    validator('query', type({ 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/test/validate',
    describeRoute({
      operationId: 'validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: TestValidateExampleSchema } },
              schema: resolver(TestValidateSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Validate input',
      tags: ['test'],
    }),
    validator(
      'query',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tag?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('header', type({ 'user-agent?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user',
    describeRoute({
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: UserDetailsExampleSchema } },
              schema: resolver(UserDetailsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['user.view'] }],
      summary: 'Get user details',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/access_token',
    describeRoute({
      operationId: 'getAccessToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: AccessTokenDetailsExampleSchema } },
              schema: resolver(AccessTokenDetailsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: [] }],
      summary: 'Get access token details',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/user/subscriptions',
    describeRoute({
      operationId: 'getUserSubscriptionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: SubscriptionDataListExampleSchema } },
              schema: resolver(SubscriptionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['purchases.view'] }],
      summary: 'List user subscriptions',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos',
    describeRoute({
      description:
        'This endpoint lists information about one or more videos, including the aspect ratio and URLs to previews.',
      operationId: 'getVideoList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: VideoDataListExampleSchema } },
              schema: resolver(VideoDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List videos',
      tags: ['videos'],
    }),
    validator(
      'query',
      type({
        id: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 500')),
        ),
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/categories',
    describeRoute({
      description:
        'This endpoint lists the categories (Shutterstock-assigned genres) that videos can belong to.',
      operationId: 'listVideoCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CategoryDataListExampleSchema } },
              schema: resolver(CategoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List video categories',
      tags: ['videos'],
    }),
    validator('query', type({ 'language?': LanguageSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections',
    describeRoute({
      description: 'This endpoint lists your collections of videos and their basic attributes.',
      operationId: 'getVideoCollectionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionDataListExampleSchema } },
              schema: resolver(CollectionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'List video collections',
      tags: ['videos'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'share_code' | 'share_url'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/collections',
    describeRoute({
      description:
        'This endpoint creates one or more collections (clipboxes). To add videos to collections, use `POST /v2/videos/collections/{id}/items`.',
      operationId: 'createVideoCollection',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionCreateResponseExampleSchema } },
              schema: resolver(CollectionCreateResponseSchema),
            },
          },
          description: 'Successfully created video collection',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Create video collections',
      tags: ['videos'],
    }),
    validator('json', CollectionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/featured',
    describeRoute({
      description:
        'This endpoint lists featured video collections and a name and cover video for each collection.',
      operationId: 'getFeaturedVideoCollectionList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: FeaturedCollectionDataListExampleSchema } },
              schema: resolver(FeaturedCollectionDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List featured video collections',
      tags: ['videos'],
    }),
    validator('query', type({ 'embed?': "'share_url'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/featured/:id',
    describeRoute({
      description:
        'This endpoint gets more detailed information about a featured video collection, including its cover video and timestamps for its creation and most recent update. To get the videos, use `GET /v2/videos/collections/featured/{id}/items`.',
      operationId: 'getFeaturedVideoCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: FeaturedCollectionExampleSchema } },
              schema: resolver(FeaturedCollectionSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Featured collection not found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get the details of featured video collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'embed?': "'share_url'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/featured/:id/items',
    describeRoute({
      description:
        'This endpoint lists the IDs of videos in a featured collection and the date that each was added.',
      operationId: 'getFeaturedVideoCollectionItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: VideoCollectionItemDataListExampleSchema } },
              schema: resolver(VideoCollectionItemDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Featured collection not found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get the contents of featured video collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/:id',
    describeRoute({
      description:
        'This endpoint gets more detailed information about a collection, including the timestamp for its creation and the number of videos in it. To get the videos in collections, use GET /v2/videos/collections/{id}/items.',
      operationId: 'getVideoCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionExampleSchema } },
              schema: resolver(CollectionSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'Get the details of video collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'share_code' | 'share_url'").array(),
        ),
        'share_code?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/collections/:id',
    describeRoute({
      description: 'This endpoint sets a new name for a collection.',
      operationId: 'renameVideoCollection',
      responses: {
        '204': { description: 'Successfully updated collection' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Rename video collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CollectionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/videos/collections/:id',
    describeRoute({
      description: 'This endpoint deletes a collection.',
      operationId: 'deleteVideoCollection',
      responses: {
        '204': { description: 'Successfully deleted collection' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Delete video collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/collections/:id/items',
    describeRoute({
      description:
        'This endpoint lists the IDs of videos in a collection and the date that each was added.',
      operationId: 'getVideoCollectionItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: CollectionItemDataListExampleSchema } },
              schema: resolver(CollectionItemDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.view'] }],
      summary: 'Get the contents of video collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 150'),
        'share_code?': 'string',
        'sort?': "'newest' | 'oldest'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/collections/:id/items',
    describeRoute({
      description: 'This endpoint adds one or more videos to a collection by video IDs.',
      operationId: 'addVideoCollectionItems',
      responses: {
        '204': { description: 'Successfully added collection items' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Add videos to collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CollectionItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/videos/collections/:id/items',
    describeRoute({
      description: 'This endpoint removes one or more videos from a collection.',
      operationId: 'deleteVideoCollectionItems',
      responses: {
        '204': { description: 'Successfully removed collection items' },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Collection not found' },
      },
      security: [{ customer_accessCode: ['collections.edit'] }],
      summary: 'Remove videos from collections',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'item_id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/licenses',
    describeRoute({
      description: 'This endpoint lists existing licenses.',
      operationId: 'getVideoLicenseList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        download_time: '2018-05-24T14:26:25-04:00',
                        id: 'e121',
                        is_downloadable: true,
                        license: 'footage_premier',
                        metadata: {
                          customer_id: '12345',
                          geo_location: 'US',
                          number_viewed: '15',
                          search_term: 'dog',
                        },
                        subscription_id: 's12345678',
                        user: { username: 'myusername' },
                        video: { format: { size: 'sd' }, id: '2140697' },
                      },
                    ],
                    page: 1,
                    per_page: 20,
                  },
                },
              },
              schema: resolver(DownloadHistoryDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'List video licenses',
      tags: ['videos'],
    }),
    validator(
      'query',
      type({
        'video_id?': type('string').and(/^[1-9]\d*$/),
        'license?': type('string').and(/^.+$/),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/licenses',
    describeRoute({
      description:
        'This endpoint gets licenses for one or more videos. You must specify the video IDs in the body parameter and the size and subscription ID either in the query parameter or with each video ID in the body parameter. Values in the body parameter override values in the query parameters. The download links in the response are valid for 8 hours.',
      operationId: 'licenseVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: LicenseVideoResultDataListExampleSchema } },
              schema: resolver(LicenseVideoResultDataListSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.create', 'purchases.view'] }],
      summary: 'License videos',
      tags: ['videos'],
    }),
    validator(
      'query',
      type({
        'subscription_id?': 'string',
        'size?': "'web' | 'sd' | 'hd' | '4k'",
        'search_id?': 'string',
      }),
    ),
    validator('json', LicenseVideoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/videos/licenses/:id/downloads',
    describeRoute({
      description: 'This endpoint redownloads videos that you have already received a license for.',
      operationId: 'downloadVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    url: 'https://download1.shutterstock.com/gatekeeper/W3siZSI6MTUzMzMzMzUzMCwiayI6InZpZGVvLzM5NjU4ODEvaGQubW92IiwibSI6MSwiZCI6InNodXR0ZXJzdG9jay1tZWRpYSJ9LCJjZ2lvRU14T09hNWZGTHZsN21iTWVPRVQ3MFEiXQ/shutterstock_v3965881.mov',
                  },
                },
              },
              schema: resolver(UrlSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ customer_accessCode: ['licenses.view'] }],
      summary: 'Download videos',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', RedownloadVideoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/search',
    describeRoute({
      description:
        'This endpoint searches for videos. If you specify more than one search parameter, the API uses an AND condition. Array parameters can be specified multiple times; in this case, the API uses an AND or an OR condition with those values, depending on the parameter. You can also filter search terms out in the `query` parameter by prefixing the term with NOT.',
      operationId: 'searchVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: VideoSearchResultsExampleSchema } },
              schema: resolver(VideoSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Search for videos',
      tags: ['videos'],
    }),
    validator(
      'query',
      type({
        'added_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'aspect_ratio?': "'4_3' | '16_9' | 'nonstandard'",
        'category?': 'string',
        'contributor?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'contributor_country?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'duration_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'duration_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fps?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fps_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'fps_to?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'keyword_safe_search?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'language?': LanguageSchema,
        'license?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'commercial' | 'editorial'").array(),
        ),
        'model?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'people_age?':
          "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
        'people_ethnicity?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'african' | 'african_american' | 'black' | 'brazilian' | 'chinese' | 'caucasian' | 'east_asian' | 'hispanic' | 'japanese' | 'middle_eastern' | 'native_american' | 'pacific_islander' | 'south_asian' | 'southeast_asian' | 'other'",
          ).array(),
        ),
        'people_gender?': "'male' | 'female' | 'both'",
        'people_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4'),
        'people_model_released?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'query?': 'string',
        'resolution?': "'4k' | 'standard_definition' | 'high_definition'",
        'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
        'view?': "'minimal' | 'full'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/search/suggestions',
    describeRoute({
      description: 'This endpoint provides autocomplete suggestions for partial search terms.',
      operationId: 'getVideoSuggestions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: SuggestionsExampleSchema } },
              schema: resolver(SuggestionsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get suggestions for a search term',
      tags: ['videos'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/updated',
    describeRoute({
      description:
        'This endpoint lists videos that have been updated in the specified time period to update content management systems (CMS) or digital asset management (DAM) systems. In most cases, use the `interval` parameter to show videos that were updated recently, but you can also use the `start_date` and `end_date` parameters to specify a range of no more than three days. Do not use the `interval` parameter with either `start_date` or `end_date`.',
      operationId: 'getUpdatedVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: UpdatedMediaDataListExampleSchema } },
              schema: resolver(UpdatedMediaDataListSchema),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List updated videos',
      tags: ['videos'],
    }),
    validator(
      'query',
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'interval?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'sort?': "'newest' | 'oldest'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/:id',
    describeRoute({
      description:
        'This endpoint shows information about a video, including URLs to previews and the sizes that it is available in.',
      operationId: 'getVideo',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: VideoExampleSchema } },
              schema: resolver(VideoSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'Get details about videos',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({ 'language?': LanguageSchema, 'view?': "'minimal' | 'full'", 'search_id?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/videos/:id/similar',
    describeRoute({
      description:
        'This endpoint searches for videos that are similar to a video that you specify.',
      operationId: 'findSimilarVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: VideoSearchResultsExampleSchema } },
              schema: resolver(VideoSearchResultsSchema),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List similar videos',
      tags: ['videos'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'language?': LanguageSchema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'view?': "'minimal' | 'full'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
