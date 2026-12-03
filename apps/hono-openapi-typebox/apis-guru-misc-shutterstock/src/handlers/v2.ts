import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(DescriptorsListResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          render_speed_over: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          band_id: Type.Optional(Type.String()),
          band_name: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          id: Type.Optional(Type.Array(Type.String(), { maxItems: 20 })),
          instrument_name: Type.Optional(Type.String()),
          instrument_id: Type.Optional(Type.String()),
          tempo: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tempo_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tempo_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(InstrumentsListResultSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.Array(Type.String())),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(AudioRendersListResultsSchema)),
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
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.Array(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(AudioRendersListResultsSchema)),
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
    validator('json', toStandardSchemaV1(CreateAudioRendersRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(AudioDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Array(Type.String({ pattern: '^[1-9]\\d*$' }), { minItems: 1, maxItems: 500 }),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CollectionDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          embed: Type.Optional(
            Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CollectionCreateResponseSchema)),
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
    validator('json', toStandardSchemaV1(CollectionCreateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(CollectionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          embed: Type.Optional(
            Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
          ),
          share_code: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionUpdateRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CollectionItemDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          share_code: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'oldest' }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionItemRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ item_id: Type.Optional(Type.Array(Type.String())) })),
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
              schema: resolver(toStandardSchemaV1(GenreListSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List audio genres',
      tags: ['audio'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ language: Type.Optional(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(InstrumentListSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List audio instruments',
      tags: ['audio'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ language: Type.Optional(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(DownloadHistoryDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          audio_id: Type.Optional(Type.String()),
          license: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          username: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
          download_availability: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
              { default: 'all' },
            ),
          ),
          team_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(LicenseAudioResultDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          license: Type.Optional(
            Type.Union([
              Type.Literal('audio_platform'),
              Type.Literal('premier_music_basic'),
              Type.Literal('premier_music_extended'),
              Type.Literal('premier_music_pro'),
              Type.Literal('premier_music_comp'),
              Type.Literal('asset_all_music'),
            ]),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseAudioRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(AudioUrlSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(MoodListSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ basic: [] }, { customer_accessCode: [] }],
      summary: 'List audio moods',
      tags: ['audio'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ language: Type.Optional(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(AudioSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          artists: Type.Optional(Type.Array(Type.String())),
          bpm: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bpm_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bpm_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          genre: Type.Optional(Type.Array(Type.String())),
          is_instrumental: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          instruments: Type.Optional(Type.Array(Type.String())),
          moods: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([
              Type.Literal('score'),
              Type.Literal('ranking_all'),
              Type.Literal('artist'),
              Type.Literal('title'),
              Type.Literal('bpm'),
              Type.Literal('freshness'),
              Type.Literal('duration'),
            ]),
          ),
          sort_order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          vocal_description: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          fields: Type.Optional(Type.String()),
          library: Type.Optional(
            Type.Union([Type.Literal('shutterstock'), Type.Literal('premier')], {
              default: 'premier',
            }),
          ),
          language: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(AudioSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'full' }),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(BulkImageSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          added_date: Type.Optional(Type.String({ format: 'date' })),
          added_date_start: Type.Optional(Type.String({ format: 'date' })),
          aspect_ratio_min: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aspect_ratio_max: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aspect_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          added_date_end: Type.Optional(Type.String({ format: 'date' })),
          category: Type.Optional(Type.String()),
          color: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.Array(Type.String())),
          contributor_country: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Array(Type.String())]),
          ),
          fields: Type.Optional(Type.String()),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          image_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('photo'),
                Type.Literal('illustration'),
                Type.Literal('vector'),
              ]),
            ),
          ),
          keyword_safe_search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(LanguageSchema),
          license: Type.Optional(
            Type.Array(
              Type.Optional(
                Type.Union(
                  [Type.Literal('commercial'), Type.Literal('editorial'), Type.Literal('enhanced')],
                  { default: 'commercial' },
                ),
              ),
            ),
          ),
          model: Type.Optional(Type.Array(Type.String())),
          orientation: Type.Optional(
            Type.Union([Type.Literal('horizontal'), Type.Literal('vertical')]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          people_model_released: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          people_age: Type.Optional(
            Type.Union([
              Type.Literal('infants'),
              Type.Literal('children'),
              Type.Literal('teenagers'),
              Type.Literal('20s'),
              Type.Literal('30s'),
              Type.Literal('40s'),
              Type.Literal('50s'),
              Type.Literal('60s'),
              Type.Literal('older'),
            ]),
          ),
          people_ethnicity: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('african'),
                Type.Literal('african_american'),
                Type.Literal('black'),
                Type.Literal('brazilian'),
                Type.Literal('chinese'),
                Type.Literal('caucasian'),
                Type.Literal('east_asian'),
                Type.Literal('hispanic'),
                Type.Literal('japanese'),
                Type.Literal('middle_eastern'),
                Type.Literal('native_american'),
                Type.Literal('pacific_islander'),
                Type.Literal('south_asian'),
                Type.Literal('southeast_asian'),
                Type.Literal('other'),
                Type.Literal('NOT african'),
                Type.Literal('NOT african_american'),
                Type.Literal('NOT black'),
                Type.Literal('NOT brazilian'),
                Type.Literal('NOT chinese'),
                Type.Literal('NOT caucasian'),
                Type.Literal('NOT east_asian'),
                Type.Literal('NOT hispanic'),
                Type.Literal('NOT japanese'),
                Type.Literal('NOT middle_eastern'),
                Type.Literal('NOT native_american'),
                Type.Literal('NOT pacific_islander'),
                Type.Literal('NOT south_asian'),
                Type.Literal('NOT southeast_asian'),
                Type.Literal('NOT other'),
              ]),
            ),
          ),
          people_gender: Type.Optional(
            Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('both')]),
          ),
          people_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 4,
                () => 'must be <= 4',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          region: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'ipv4' })])),
          safe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('newest'),
                Type.Literal('popular'),
                Type.Literal('relevance'),
                Type.Literal('random'),
              ],
              { default: 'popular' },
            ),
          ),
          spellcheck_query: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          width_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          width_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BulkImageSearchRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(CatalogCollectionDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 2,
                  () => 'must be >= 2',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          shared: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CatalogCollectionSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Create catalog collections',
      tags: ['catalog'],
    }),
    validator('json', toStandardSchemaV1(CreateCatalogCollectionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ collection_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CatalogCollectionSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Update collection metadata',
      tags: ['catalog'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateCatalogCollectionSchema)),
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
              schema: resolver(toStandardSchemaV1(CatalogCollectionSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Add items to catalog collections',
      tags: ['catalog'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateCatalogCollectionItemsSchema)),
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
              schema: resolver(toStandardSchemaV1(CatalogCollectionSchema)),
            },
          },
          description: 'OK',
        },
      },
      security: [{ customer_accessCode: ['collections.view', 'collections.edit'] }],
      summary: 'Remove items from catalog collection',
      tags: ['catalog'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ collection_id: Type.String() }))),
    validator('json', toStandardSchemaV1(RemoveCatalogCollectionItemsSchema)),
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
              schema: resolver(toStandardSchemaV1(CatalogCollectionItemDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
          collection_id: Type.Optional(
            Type.Array(Type.String(), { maxItems: 50, examples: [['123456', '456789', '13579']] }),
          ),
          asset_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('image'),
                Type.Literal('video'),
                Type.Literal('audio'),
                Type.Literal('elements'),
                Type.Literal('editorial-image'),
                Type.Literal('editorial-video'),
              ]),
              { examples: [['image', 'editorial-image']] },
            ),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ContributorProfileDataListSchema)),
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
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.Array(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(ContributorProfileSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ contributor_id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CollectionDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ contributor_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.Union([
              Type.Literal('newest'),
              Type.Literal('last_updated'),
              Type.Literal('item_count'),
            ]),
          ),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(CollectionSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ contributor_id: Type.String(), id: Type.String() })),
    ),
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
              schema: resolver(toStandardSchemaV1(CollectionItemDataListSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ contributor_id: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Union([Type.Literal('newest'), Type.Literal('oldest')])),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ComputerVisionImageCreateResponseSchema)),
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
    validator('json', toStandardSchemaV1(ImageCreateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(KeywordDataListSchema)),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ asset_id: Type.Union([Type.String(), Type.String()]) })),
    ),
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
              schema: resolver(toStandardSchemaV1(ImageSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          asset_id: Type.String(),
          license: Type.Optional(
            Type.Array(Type.Union([Type.Literal('commercial'), Type.Literal('editorial')]), {
              default: ['commercial'],
            }),
          ),
          safe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(LanguageSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(VideoSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          asset_id: Type.String(),
          license: Type.Optional(
            Type.Array(Type.Union([Type.Literal('commercial'), Type.Literal('editorial')]), {
              default: ['commercial'],
            }),
          ),
          safe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(LanguageSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialCategoryResultsSchema)),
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
              schema: resolver(toStandardSchemaV1(EditorialImageCategoryResultsSchema)),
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
              schema: resolver(toStandardSchemaV1(DownloadHistoryDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          image_id: Type.Optional(Type.String()),
          license: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          username: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
          download_availability: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
              { default: 'all' },
            ),
          ),
          team_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(LicenseEditorialContentResultsSchema)),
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
    validator('json', toStandardSchemaV1(LicenseEditorialContentRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(EditorialImageLivefeedListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          country: Type.String(),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialImageLivefeedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(EditorialImageContentDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(EditorialSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('relevant'), Type.Literal('newest'), Type.Literal('oldest')], {
              default: 'relevant',
            }),
          ),
          category: Type.Optional(Type.String()),
          country: Type.String(),
          supplier_code: Type.Optional(Type.Array(Type.String())),
          date_start: Type.Optional(Type.String({ format: 'date' })),
          date_end: Type.Optional(Type.String({ format: 'date' })),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialUpdatedResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal('edit'), Type.Literal('addition')]),
          date_updated_start: Type.String({ format: 'date-time' }),
          date_updated_end: Type.String({ format: 'date-time' }),
          date_taken_start: Type.Optional(Type.String({ format: 'date' })),
          date_taken_end: Type.Optional(Type.String({ format: 'date' })),
          cursor: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          supplier_code: Type.Optional(Type.Array(Type.String({ maxLength: 5 }))),
          country: Type.String(),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 100,
                  () => 'must be >= 100',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialContentSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(LicenseEditorialContentResultsSchema)),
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
    validator('json', toStandardSchemaV1(LicenseEditorialContentRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(EditorialLivefeedListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          country: Type.String(),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialLivefeedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(EditorialContentDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(EditorialSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('relevant'), Type.Literal('newest'), Type.Literal('oldest')], {
              default: 'relevant',
            }),
          ),
          category: Type.Optional(Type.String()),
          country: Type.String(),
          supplier_code: Type.Optional(Type.Array(Type.String())),
          date_start: Type.Optional(Type.String({ format: 'date' })),
          date_end: Type.Optional(Type.String({ format: 'date' })),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialUpdatedResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([Type.Literal('edit'), Type.Literal('addition')]),
          date_updated_start: Type.String({ format: 'date-time' }),
          date_updated_end: Type.String({ format: 'date-time' }),
          date_taken_start: Type.Optional(Type.String({ format: 'date' })),
          date_taken_end: Type.Optional(Type.String({ format: 'date' })),
          cursor: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          supplier_code: Type.Optional(Type.Array(Type.String({ maxLength: 5 }))),
          country: Type.String(),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 100,
                  () => 'must be >= 100',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialVideoCategoryResultsSchema)),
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
              schema: resolver(toStandardSchemaV1(DownloadHistoryDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          video_id: Type.Optional(Type.String()),
          license: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          username: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
          download_availability: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
              { default: 'all' },
            ),
          ),
          team_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(LicenseEditorialContentResultsSchema)),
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
    validator('json', toStandardSchemaV1(LicenseEditorialVideoContentRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(EditorialVideoSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('relevant'), Type.Literal('newest'), Type.Literal('oldest')], {
              default: 'relevant',
            }),
          ),
          category: Type.Optional(Type.String()),
          country: Type.String(),
          supplier_code: Type.Optional(Type.Array(Type.String())),
          date_start: Type.Optional(Type.String({ format: 'date' })),
          date_end: Type.Optional(Type.String({ format: 'date' })),
          resolution: Type.Optional(
            Type.Union([
              Type.Literal('4k'),
              Type.Literal('high_definition'),
              Type.Literal('standard_definition'),
            ]),
          ),
          fps: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(EditorialVideoContentSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ country: Type.String(), search_id: Type.Optional(Type.String()) }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(EditorialContentSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ country: Type.String(), search_id: Type.Optional(Type.String()) }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(ImageDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Array(Type.String(), { maxItems: 500 }),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ImageCreateResponseSchema)),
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
    validator('json', toStandardSchemaV1(ImageCreateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(CategoryDataListSchema)),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ language: Type.Optional(LanguageSchema) })),
    ),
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
              schema: resolver(toStandardSchemaV1(CollectionDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          embed: Type.Optional(
            Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CollectionCreateResponseSchema)),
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
    validator('json', toStandardSchemaV1(CollectionCreateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(FeaturedCollectionDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          embed: Type.Optional(Type.Literal('share_url')),
          type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('photo'),
                Type.Literal('editorial'),
                Type.Literal('vector'),
              ]),
            ),
          ),
          asset_hint: Type.Optional(
            Type.Union([Type.Literal('1x'), Type.Literal('2x')], { default: '1x' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(FeaturedCollectionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          embed: Type.Optional(Type.Literal('share_url')),
          asset_hint: Type.Optional(
            Type.Union([Type.Literal('1x'), Type.Literal('2x')], { default: '1x' }),
          ),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(CollectionItemDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CollectionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          embed: Type.Optional(
            Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
          ),
          share_code: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionUpdateRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CollectionItemDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          share_code: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'oldest' }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionItemRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ item_id: Type.Optional(Type.Array(Type.String())) })),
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
              schema: resolver(toStandardSchemaV1(DownloadHistoryDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          image_id: Type.Optional(Type.String({ pattern: '^[1-9]\\d*$' })),
          license: Type.Optional(Type.String({ pattern: '^.+$' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          username: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
          download_availability: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
              { default: 'all' },
            ),
          ),
          team_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(LicenseImageResultDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          subscription_id: Type.Optional(Type.String()),
          format: Type.Optional(Type.Union([Type.Literal('eps'), Type.Literal('jpg')])),
          size: Type.Optional(
            Type.Union(
              [
                Type.Literal('small'),
                Type.Literal('medium'),
                Type.Literal('huge'),
                Type.Literal('vector'),
                Type.Literal('custom'),
              ],
              { default: 'huge' },
            ),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseImageRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(UrlSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(RedownloadImageSchema)),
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
              schema: resolver(toStandardSchemaV1(RecommendationDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Array(Type.String()),
          max_items: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          safe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ImageSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          added_date: Type.Optional(Type.String({ format: 'date' })),
          added_date_start: Type.Optional(Type.String({ format: 'date' })),
          aspect_ratio_min: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aspect_ratio_max: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aspect_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ai_search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ai_labels_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ai_industry: Type.Optional(
            Type.Union([
              Type.Literal('automotive'),
              Type.Literal('cpg'),
              Type.Literal('finance'),
              Type.Literal('healthcare'),
              Type.Literal('retail'),
              Type.Literal('technology'),
            ]),
          ),
          ai_objective: Type.Optional(
            Type.Union([
              Type.Literal('awareness'),
              Type.Literal('traffic'),
              Type.Literal('conversions'),
            ]),
          ),
          added_date_end: Type.Optional(Type.String({ format: 'date' })),
          category: Type.Optional(Type.String()),
          color: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.Array(Type.String())),
          contributor_country: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Array(Type.String())]),
          ),
          fields: Type.Optional(Type.String()),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          image_type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('photo'),
                Type.Literal('illustration'),
                Type.Literal('vector'),
              ]),
            ),
          ),
          keyword_safe_search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(LanguageSchema),
          license: Type.Optional(
            Type.Array(
              Type.Optional(
                Type.Union(
                  [Type.Literal('commercial'), Type.Literal('editorial'), Type.Literal('enhanced')],
                  { default: 'commercial' },
                ),
              ),
            ),
          ),
          model: Type.Optional(Type.Array(Type.String())),
          orientation: Type.Optional(
            Type.Union([Type.Literal('horizontal'), Type.Literal('vertical')]),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          people_model_released: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          people_age: Type.Optional(
            Type.Union([
              Type.Literal('infants'),
              Type.Literal('children'),
              Type.Literal('teenagers'),
              Type.Literal('20s'),
              Type.Literal('30s'),
              Type.Literal('40s'),
              Type.Literal('50s'),
              Type.Literal('60s'),
              Type.Literal('older'),
            ]),
          ),
          people_ethnicity: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('african'),
                Type.Literal('african_american'),
                Type.Literal('black'),
                Type.Literal('brazilian'),
                Type.Literal('chinese'),
                Type.Literal('caucasian'),
                Type.Literal('east_asian'),
                Type.Literal('hispanic'),
                Type.Literal('japanese'),
                Type.Literal('middle_eastern'),
                Type.Literal('native_american'),
                Type.Literal('pacific_islander'),
                Type.Literal('south_asian'),
                Type.Literal('southeast_asian'),
                Type.Literal('other'),
                Type.Literal('NOT african'),
                Type.Literal('NOT african_american'),
                Type.Literal('NOT black'),
                Type.Literal('NOT brazilian'),
                Type.Literal('NOT chinese'),
                Type.Literal('NOT caucasian'),
                Type.Literal('NOT east_asian'),
                Type.Literal('NOT hispanic'),
                Type.Literal('NOT japanese'),
                Type.Literal('NOT middle_eastern'),
                Type.Literal('NOT native_american'),
                Type.Literal('NOT pacific_islander'),
                Type.Literal('NOT south_asian'),
                Type.Literal('NOT southeast_asian'),
                Type.Literal('NOT other'),
              ]),
            ),
          ),
          people_gender: Type.Optional(
            Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('both')]),
          ),
          people_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 4,
                () => 'must be <= 4',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
          region: Type.Optional(Type.Union([Type.String(), Type.String({ format: 'ipv4' })])),
          safe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('newest'),
                Type.Literal('popular'),
                Type.Literal('relevance'),
                Type.Literal('random'),
              ],
              { default: 'popular' },
            ),
          ),
          spellcheck_query: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          width_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          width_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SuggestionsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 25,
                () => 'must be <= 25',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SearchEntitiesResponseSchema)),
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
    validator('json', toStandardSchemaV1(SearchEntitiesRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(UpdatedMediaDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('addition'),
                Type.Literal('deletion'),
                Type.Literal('edit'),
              ]),
            ),
          ),
          start_date: Type.Optional(Type.String({ format: 'date' })),
          end_date: Type.Optional(Type.String({ format: 'date' })),
          interval: Type.Optional(Type.String({ default: '1 HOUR' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 2000,
                () => 'must be <= 2000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ImageSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(LanguageSchema),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'full' }),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ImageSearchResultsSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^([1-9]\\d*)|(U[a-zA-Z0-9]+)$' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(LanguageSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(OauthAccessTokenResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String({ description: 'Client ID (Consumer Key) of your application' }),
          client_secret: Type.Optional(
            Type.String({ description: 'Client Secret (Consumer Secret) of your application' }),
          ),
          code: Type.Optional(
            Type.String({
              description:
                'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
            }),
          ),
          expires: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
              default: false,
            }),
          ),
          grant_type: Type.Union(
            [
              Type.Literal('authorization_code'),
              Type.Literal('client_credentials'),
              Type.Literal('refresh_token'),
            ],
            {
              description:
                'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
            },
          ),
          realm: Type.Optional(
            Type.Union([Type.Literal('customer'), Type.Literal('contributor')], {
              description: "User type to be authorized (usually 'customer')",
              default: 'customer',
            }),
          ),
          refresh_token: Type.Optional(
            Type.String({
              description:
                'Pass this along with grant_type=refresh_token to get a fresh access token',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String({ description: 'Client ID (Consumer Key) of your application' }),
          client_secret: Type.Optional(
            Type.String({ description: 'Client Secret (Consumer Secret) of your application' }),
          ),
          code: Type.Optional(
            Type.String({
              description:
                'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
            }),
          ),
          expires: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description:
                'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
              default: 'false',
            }),
          ),
          grant_type: Type.Union(
            [
              Type.Literal('authorization_code'),
              Type.Literal('client_credentials'),
              Type.Literal('refresh_token'),
            ],
            {
              description:
                'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
            },
          ),
          realm: Type.Optional(
            Type.Union([Type.Literal('customer'), Type.Literal('contributor')], {
              description: "User type to be authorized (usually 'customer')",
              default: 'customer',
            }),
          ),
          refresh_token: Type.Optional(
            Type.String({
              description:
                'Pass this along with grant_type=refresh_token to get a fresh access token',
            }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(AuthorizeResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String(),
          realm: Type.Optional(
            Type.Union([Type.Literal('customer'), Type.Literal('contributor')], {
              default: 'customer',
            }),
          ),
          redirect_uri: Type.String(),
          response_type: Type.Literal('code'),
          scope: Type.Optional(Type.String({ default: 'user.view' })),
          state: Type.String(),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SFXDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Array(Type.String(), { maxItems: 500 }),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          language: Type.Optional(LanguageSchema),
          library: Type.Optional(
            Type.Union([
              Type.Literal('shutterstock'),
              Type.Literal('premier'),
              Type.Literal('premiumbeat'),
            ]),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(DownloadHistoryDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          sfx_id: Type.Optional(Type.String({ pattern: '^[1-9]\\d*$' })),
          license: Type.Optional(Type.String({ pattern: '^.+$' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          username: Type.Optional(Type.String({ pattern: '^.+$' })),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
          license_id: Type.Optional(Type.String({ pattern: '^.+$' })),
          download_availability: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
              { default: 'all' },
            ),
          ),
          team_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(LicenseSFXResultDataListSchema)),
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
    validator('json', toStandardSchemaV1(LicenseSFXRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(SfxUrlSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SFXSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          added_date: Type.Optional(Type.String({ format: 'date' })),
          added_date_start: Type.Optional(Type.String({ format: 'date' })),
          added_date_end: Type.Optional(Type.String({ format: 'date' })),
          duration: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          query: Type.Optional(Type.String()),
          safe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('popular'),
                Type.Literal('newest'),
                Type.Literal('relevance'),
                Type.Literal('random'),
                Type.Literal('oldest'),
              ],
              { default: 'popular' },
            ),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          language: Type.Optional(LanguageSchema),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SFXSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(LanguageSchema),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          library: Type.Optional(
            Type.Union([
              Type.Literal('shutterstock'),
              Type.Literal('premier'),
              Type.Literal('premiumbeat'),
            ]),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(TestEchoSchema)),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ text: Type.Optional(Type.String({ default: 'ok' })) })),
    ),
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
              schema: resolver(toStandardSchemaV1(TestValidateSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          tag: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'user-agent': Type.Optional(Type.String()) })),
    ),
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
              schema: resolver(toStandardSchemaV1(UserDetailsSchema)),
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
              schema: resolver(toStandardSchemaV1(AccessTokenDetailsSchema)),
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
              schema: resolver(toStandardSchemaV1(SubscriptionDataListSchema)),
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
              schema: resolver(toStandardSchemaV1(VideoDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Array(Type.String(), { minItems: 1, maxItems: 500 }),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CategoryDataListSchema)),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ language: Type.Optional(LanguageSchema) })),
    ),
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
              schema: resolver(toStandardSchemaV1(CollectionDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          embed: Type.Optional(
            Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CollectionCreateResponseSchema)),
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
    validator('json', toStandardSchemaV1(CollectionCreateRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(FeaturedCollectionDataListSchema)),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('share_url')) })),
    ),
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
              schema: resolver(toStandardSchemaV1(FeaturedCollectionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.Literal('share_url')) })),
    ),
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
              schema: resolver(toStandardSchemaV1(VideoCollectionItemDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(CollectionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          embed: Type.Optional(
            Type.Array(Type.Union([Type.Literal('share_code'), Type.Literal('share_url')])),
          ),
          share_code: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionUpdateRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CollectionItemDataListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 150,
                () => 'must be <= 150',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          share_code: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'oldest' }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionItemRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ item_id: Type.Optional(Type.Array(Type.String())) })),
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
              schema: resolver(toStandardSchemaV1(DownloadHistoryDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          video_id: Type.Optional(Type.String({ pattern: '^[1-9]\\d*$' })),
          license: Type.Optional(Type.String({ pattern: '^.+$' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
          username: Type.Optional(Type.String()),
          start_date: Type.Optional(Type.String({ format: 'date-time' })),
          end_date: Type.Optional(Type.String({ format: 'date-time' })),
          download_availability: Type.Optional(
            Type.Union(
              [Type.Literal('all'), Type.Literal('downloadable'), Type.Literal('non_downloadable')],
              { default: 'all' },
            ),
          ),
          team_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(LicenseVideoResultDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          subscription_id: Type.Optional(Type.String()),
          size: Type.Optional(
            Type.Union(
              [Type.Literal('web'), Type.Literal('sd'), Type.Literal('hd'), Type.Literal('4k')],
              { default: 'web' },
            ),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseVideoRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(UrlSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(RedownloadVideoSchema)),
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
              schema: resolver(toStandardSchemaV1(VideoSearchResultsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          added_date: Type.Optional(Type.String({ format: 'date' })),
          added_date_start: Type.Optional(Type.String({ format: 'date' })),
          added_date_end: Type.Optional(Type.String({ format: 'date' })),
          aspect_ratio: Type.Optional(
            Type.Union([Type.Literal('4_3'), Type.Literal('16_9'), Type.Literal('nonstandard')]),
          ),
          category: Type.Optional(Type.String()),
          contributor: Type.Optional(Type.Array(Type.String())),
          contributor_country: Type.Optional(Type.Array(Type.String())),
          duration: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          duration_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fps: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fps_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fps_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          keyword_safe_search: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          language: Type.Optional(LanguageSchema),
          license: Type.Optional(
            Type.Array(
              Type.Optional(
                Type.Union([Type.Literal('commercial'), Type.Literal('editorial')], {
                  default: 'commercial',
                }),
              ),
            ),
          ),
          model: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          people_age: Type.Optional(
            Type.Union([
              Type.Literal('infants'),
              Type.Literal('children'),
              Type.Literal('teenagers'),
              Type.Literal('20s'),
              Type.Literal('30s'),
              Type.Literal('40s'),
              Type.Literal('50s'),
              Type.Literal('60s'),
              Type.Literal('older'),
            ]),
          ),
          people_ethnicity: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('african'),
                Type.Literal('african_american'),
                Type.Literal('black'),
                Type.Literal('brazilian'),
                Type.Literal('chinese'),
                Type.Literal('caucasian'),
                Type.Literal('east_asian'),
                Type.Literal('hispanic'),
                Type.Literal('japanese'),
                Type.Literal('middle_eastern'),
                Type.Literal('native_american'),
                Type.Literal('pacific_islander'),
                Type.Literal('south_asian'),
                Type.Literal('southeast_asian'),
                Type.Literal('other'),
              ]),
            ),
          ),
          people_gender: Type.Optional(
            Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('both')]),
          ),
          people_number: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 4,
                () => 'must be <= 4',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          people_model_released: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          query: Type.Optional(Type.String()),
          resolution: Type.Optional(
            Type.Union([
              Type.Literal('4k'),
              Type.Literal('standard_definition'),
              Type.Literal('high_definition'),
            ]),
          ),
          safe: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('newest'),
                Type.Literal('popular'),
                Type.Literal('relevance'),
                Type.Literal('random'),
              ],
              { default: 'popular' },
            ),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(SuggestionsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 25,
                () => 'must be <= 25',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(UpdatedMediaDataListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.Optional(Type.String({ format: 'date' })),
          end_date: Type.Optional(Type.String({ format: 'date' })),
          interval: Type.Optional(Type.String({ default: '1 HOUR' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 2000,
                () => 'must be <= 2000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('newest'), Type.Literal('oldest')], { default: 'newest' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(VideoSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(LanguageSchema),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'full' }),
          ),
          search_id: Type.Optional(Type.String()),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(VideoSearchResultsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          language: Type.Optional(LanguageSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          view: Type.Optional(
            Type.Union([Type.Literal('minimal'), Type.Literal('full')], { default: 'minimal' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
