import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTokenDetailsSchema,
  AudioDataListSchema,
  AudioRendersListResultsSchema,
  AudioSchema,
  AudioSearchResultsSchema,
  AudioUrlSchema,
  BulkImageSearchRequestSchema,
  BulkImageSearchResultsSchema,
  CatalogCollectionDataListSchema,
  CatalogCollectionItemDataListSchema,
  CatalogCollectionSchema,
  CategoryDataListSchema,
  CollectionCreateRequestSchema,
  CollectionCreateResponseSchema,
  CollectionDataListSchema,
  CollectionItemDataListSchema,
  CollectionItemSchema,
  CollectionSchema,
  ComputerVisionImageCreateResponseSchema,
  ContributorProfileDataListSchema,
  ContributorProfileSchema,
  CookieSchema,
  CreateAudioRendersRequestSchema,
  CreateCatalogCollectionItemSchema,
  CreateCatalogCollectionSchema,
  DescriptorsListResultSchema,
  DownloadHistoryDataListSchema,
  EditorialCategoryResultsSchema,
  EditorialContentDataListSchema,
  EditorialContentSchema,
  EditorialImageCategoryResultsSchema,
  EditorialImageContentDataListSchema,
  EditorialImageLivefeedListSchema,
  EditorialImageLivefeedSchema,
  EditorialLivefeedListSchema,
  EditorialLivefeedSchema,
  EditorialSearchResultsSchema,
  EditorialUpdatedResultsSchema,
  EditorialVideoCategoryResultsSchema,
  EditorialVideoContentSchema,
  EditorialVideoSearchResultsSchema,
  FeaturedCollectionDataListSchema,
  FeaturedCollectionSchema,
  GenreListSchema,
  ImageCreateRequestSchema,
  ImageCreateResponseSchema,
  ImageDataListSchema,
  ImageSchema,
  ImageSearchResultsSchema,
  InstrumentListSchema,
  InstrumentsListResultSchema,
  KeywordDataListSchema,
  LanguageSchema,
  LicenseAudioResultDataListSchema,
  LicenseAudioSchema,
  LicenseEditorialContentRequestSchema,
  LicenseEditorialContentResultsSchema,
  LicenseEditorialVideoContentRequestSchema,
  LicenseImageResultDataListSchema,
  LicenseImageSchema,
  LicenseImageVectorSchema,
  LicenseSFXRequestSchema,
  LicenseSFXResultDataListSchema,
  LicenseVideoResultDataListSchema,
  LicenseVideoSchema,
  MoodListSchema,
  OauthAccessTokenResponseSchema,
  RecommendationDataListSchema,
  RemoveCatalogCollectionItemSchema,
  SFXDataListSchema,
  SFXSchema,
  SFXSearchResultsSchema,
  SearchEntitiesRequestSchema,
  SearchEntitiesResponseSchema,
  SfxUrlSchema,
  SubscriptionDataListSchema,
  SuggestionsSchema,
  TestEchoSchema,
  TestValidateSchema,
  UpdatedMediaDataListSchema,
  UrlSchema,
  UserDetailsSchema,
  VideoCollectionItemDataListSchema,
  VideoDataListSchema,
  VideoSchema,
  VideoSearchResultsSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2AiAudioDescriptors: t.procedure
    .input(
      type({
        'render_speed_over?': 'number',
        'band_id?': 'string',
        'band_name?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'id?': type('string[]').and(type('unknown[] <= 20')),
        'instrument_name?': 'string',
        'instrument_id?': 'string',
        'tempo?': 'number',
        'tempo_to?': 'number',
        'tempo_from?': 'number',
        'name?': 'string',
        'tag?': 'string',
      }),
    )
    .output(DescriptorsListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioInstruments: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1',
        'name?': 'string',
        'tag?': 'string',
      }),
    )
    .output(InstrumentsListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AiAudioRenders: t.procedure
    .input(type({ id: 'string[]' }))
    .output(AudioRendersListResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AiAudioRenders: t.procedure
    .input(CreateAudioRendersRequestSchema)
    .output(AudioRendersListResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Audio: t.procedure
    .input(
      type({
        id: type(type(type('string').and(/^[1-9]\d*$/)).array()).and(type('1 <= unknown[] <= 500')),
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    )
    .output(AudioDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollections: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'embed?': type("'share_code' | 'share_url'").array(),
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollections: t.procedure
    .input(CollectionCreateRequestSchema)
    .output(CollectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioCollectionsId: t.procedure
    .input(
      type({
        id: 'string',
        'embed?': type("'share_code' | 'share_url'").array(),
        'share_code?': 'string',
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsId: t.procedure
    .input(type({ id: 'string', name: type('string').describe('The new name of the collection') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2AudioCollectionsIdItems: t.procedure
    .input(
      type({
        id: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'share_code?': 'string',
        'sort?': "'newest' | 'oldest'",
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioCollectionsIdItems: t.procedure
    .input(
      type({ id: 'string', items: type(CollectionItemSchema).array().describe('List of items') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2AudioCollectionsIdItems: t.procedure
    .input(type({ id: 'string', 'item_id?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioGenres: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(GenreListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioInstruments: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(InstrumentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioLicenses: t.procedure
    .input(
      type({
        'audio_id?': 'string',
        'license?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 200',
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': 'boolean',
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicenses: t.procedure
    .input(
      type({
        'license?':
          "'audio_platform' | 'premier_music_basic' | 'premier_music_extended' | 'premier_music_pro' | 'premier_music_comp' | 'asset_all_music'",
        'search_id?': 'string',
        audio: type(type(LicenseAudioSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('List of audio tracks to license'),
      }),
    )
    .output(LicenseAudioResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AudioLicensesIdDownloads: t.procedure
    .input(type({ id: 'string' }))
    .output(AudioUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioMoods: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(MoodListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioSearch: t.procedure
    .input(
      type({
        'artists?': 'string[]',
        'bpm?': 'number.integer',
        'bpm_from?': 'number.integer',
        'bpm_to?': 'number.integer',
        'duration?': 'number.integer',
        'duration_from?': 'number.integer',
        'duration_to?': 'number.integer',
        'genre?': 'string[]',
        'is_instrumental?': 'boolean',
        'instruments?': 'string[]',
        'moods?': 'string[]',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 500',
        'query?': 'string',
        'sort?': "'score' | 'ranking_all' | 'artist' | 'title' | 'bpm' | 'freshness' | 'duration'",
        'sort_order?': "'asc' | 'desc'",
        'vocal_description?': 'string',
        'view?': "'minimal' | 'full'",
        'fields?': 'string',
        'library?': "'shutterstock' | 'premier'",
        'language?': 'string',
      }),
    )
    .output(AudioSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AudioId: t.procedure
    .input(type({ id: 'number.integer', 'view?': "'minimal' | 'full'", 'search_id?': 'string' }))
    .output(AudioSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BulkSearchImages: t.procedure
    .input(
      type({
        'added_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'aspect_ratio_min?': 'number > 0',
        'aspect_ratio_max?': 'number > 0',
        'aspect_ratio?': 'number > 0',
        'added_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'category?': 'string',
        'color?': 'string',
        'contributor?': 'string[]',
        'contributor_country?': 'string[] | string[]',
        'fields?': 'string',
        'height?': 'number.integer',
        'height_from?': 'number.integer',
        'height_to?': 'number.integer',
        'image_type?': type("'photo' | 'illustration' | 'vector'").array(),
        'keyword_safe_search?': 'boolean',
        'language?': LanguageSchema,
        'license?': type("'commercial' | 'editorial' | 'enhanced'").array(),
        'model?': 'string[]',
        'orientation?': "'horizontal' | 'vertical'",
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 20',
        'people_model_released?': 'boolean',
        'people_age?':
          "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
        'people_ethnicity?': type(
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
        'people_gender?': "'male' | 'female' | 'both'",
        'people_number?': 'number.integer >= 0 & number.integer <= 4',
        'region?': 'string | string.ip.v4',
        'safe?': 'boolean',
        'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
        'spellcheck_query?': 'boolean',
        'view?': "'minimal' | 'full'",
        'width?': 'number.integer',
        'width_from?': 'number.integer',
        'width_to?': 'number.integer',
        body: BulkImageSearchRequestSchema,
      }),
    )
    .output(BulkImageSearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogCollections: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 2 & number.integer <= 50',
        'sort?': "'newest' | 'oldest'",
        'shared?': 'boolean',
      }),
    )
    .output(CatalogCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogCollections: t.procedure
    .input(CreateCatalogCollectionSchema)
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogCollectionsCollectionId: t.procedure
    .input(type({ collection_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2CatalogCollectionsCollectionId: t.procedure
    .input(
      type({
        collection_id: 'string',
        'cover_asset?': type({ id: 'string' }),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          ),
        'visibility?': "'private' | 'public'",
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      type({
        collection_id: 'string',
        items: type(type(CreateCatalogCollectionItemSchema).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogCollectionsCollectionIdItems: t.procedure
    .input(
      type({
        collection_id: 'string',
        items: type(type(RemoveCatalogCollectionItemSchema).array()).and(
          type('1 <= unknown[] <= 50'),
        ),
      }),
    )
    .output(CatalogCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogSearch: t.procedure
    .input(
      type({
        'sort?': "'newest' | 'oldest'",
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 500',
        'query?': 'string',
        'collection_id?': type('string[]').and(type('unknown[] <= 50')),
        'asset_type?': type(
          "'image' | 'video' | 'audio' | 'elements' | 'editorial-image' | 'editorial-video'",
        ).array(),
      }),
    )
    .output(CatalogCollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Contributors: t.procedure
    .input(type({ id: 'string[]' }))
    .output(ContributorProfileDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorId: t.procedure
    .input(type({ contributor_id: 'string' }))
    .output(ContributorProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollections: t.procedure
    .input(type({ contributor_id: 'string', 'sort?': "'newest' | 'last_updated' | 'item_count'" }))
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsId: t.procedure
    .input(type({ contributor_id: 'string', id: 'string' }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ContributorsContributorIdCollectionsIdItems: t.procedure
    .input(
      type({
        contributor_id: 'string',
        id: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'sort?': "'newest' | 'oldest'",
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CvImages: t.procedure
    .input(ImageCreateRequestSchema)
    .output(ComputerVisionImageCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvKeywords: t.procedure
    .input(type({ asset_id: 'string | string' }))
    .output(KeywordDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarImages: t.procedure
    .input(
      type({
        asset_id: 'string',
        'license?': type("'commercial' | 'editorial'").array(),
        'safe?': 'boolean',
        'language?': LanguageSchema,
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 500',
        'view?': "'minimal' | 'full'",
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CvSimilarVideos: t.procedure
    .input(
      type({
        asset_id: 'string',
        'license?': type("'commercial' | 'editorial'").array(),
        'safe?': 'boolean',
        'language?': LanguageSchema,
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 500',
        'view?': "'minimal' | 'full'",
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialCategories: t.procedure.output(EditorialCategoryResultsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2EditorialImagesCategories: t.procedure
    .output(EditorialImageCategoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLicenses: t.procedure
    .input(
      type({
        'image_id?': 'string',
        'license?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 200',
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': 'boolean',
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialImagesLicenses: t.procedure
    .input(LicenseEditorialContentRequestSchema)
    .output(LicenseEditorialContentResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeeds: t.procedure
    .input(
      type({
        country: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(EditorialImageLivefeedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsId: t.procedure
    .input(type({ id: 'string', country: 'string' }))
    .output(EditorialImageLivefeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesLivefeedsIdItems: t.procedure
    .input(type({ id: 'string', country: 'string' }))
    .output(EditorialImageContentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': "'relevant' | 'newest' | 'oldest'",
        'category?': 'string',
        country: 'string',
        'supplier_code?': 'string[]',
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'cursor?': 'string',
      }),
    )
    .output(EditorialSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesUpdated: t.procedure
    .input(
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
        'supplier_code?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).array(),
        country: 'string',
        'per_page?': 'number.integer >= 100 & number.integer <= 500',
      }),
    )
    .output(EditorialUpdatedResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialImagesId: t.procedure
    .input(type({ id: 'string', country: 'string' }))
    .output(EditorialContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialLicenses: t.procedure
    .input(LicenseEditorialContentRequestSchema)
    .output(LicenseEditorialContentResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeeds: t.procedure
    .input(
      type({
        country: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(EditorialLivefeedListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsId: t.procedure
    .input(type({ id: 'string', country: 'string' }))
    .output(EditorialLivefeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialLivefeedsIdItems: t.procedure
    .input(type({ id: 'string', country: 'string' }))
    .output(EditorialContentDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': "'relevant' | 'newest' | 'oldest'",
        'category?': 'string',
        country: 'string',
        'supplier_code?': 'string[]',
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'cursor?': 'string',
      }),
    )
    .output(EditorialSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialUpdated: t.procedure
    .input(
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
        'supplier_code?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).array(),
        country: 'string',
        'per_page?': 'number.integer >= 100 & number.integer <= 500',
      }),
    )
    .output(EditorialUpdatedResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosCategories: t.procedure
    .output(EditorialVideoCategoryResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosLicenses: t.procedure
    .input(
      type({
        'video_id?': 'string',
        'license?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 200',
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': 'boolean',
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2EditorialVideosLicenses: t.procedure
    .input(LicenseEditorialVideoContentRequestSchema)
    .output(LicenseEditorialContentResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'sort?': "'relevant' | 'newest' | 'oldest'",
        'category?': 'string',
        country: 'string',
        'supplier_code?': 'string[]',
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'resolution?': "'4k' | 'high_definition' | 'standard_definition'",
        'fps?': 'number',
        'per_page?': 'number.integer >= 1 & number.integer <= 50',
        'cursor?': 'string',
      }),
    )
    .output(EditorialVideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialVideosId: t.procedure
    .input(type({ id: 'string', country: 'string', 'search_id?': 'string' }))
    .output(EditorialVideoContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EditorialId: t.procedure
    .input(type({ id: 'string', country: 'string', 'search_id?': 'string' }))
    .output(EditorialContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Images: t.procedure
    .input(
      type({
        id: type('string[]').and(type('unknown[] <= 500')),
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    )
    .output(ImageDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Images: t.procedure
    .input(ImageCreateRequestSchema)
    .output(ImageCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCategories: t.procedure
    .input(type({ 'language?': LanguageSchema }))
    .output(CategoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollections: t.procedure
    .input(
      type({
        'embed?': type("'share_code' | 'share_url'").array(),
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollections: t.procedure
    .input(CollectionCreateRequestSchema)
    .output(CollectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeatured: t.procedure
    .input(
      type({
        'embed?': "'share_url'",
        'type?': type("'photo' | 'editorial' | 'vector'").array(),
        'asset_hint?': "'1x' | '2x'",
      }),
    )
    .output(FeaturedCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedId: t.procedure
    .input(type({ id: 'string', 'embed?': "'share_url'", 'asset_hint?': "'1x' | '2x'" }))
    .output(FeaturedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsFeaturedIdItems: t.procedure
    .input(
      type({
        id: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesCollectionsId: t.procedure
    .input(
      type({
        id: 'string',
        'embed?': type("'share_code' | 'share_url'").array(),
        'share_code?': 'string',
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsId: t.procedure
    .input(type({ id: 'string', name: type('string').describe('The new name of the collection') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ImagesCollectionsIdItems: t.procedure
    .input(
      type({
        id: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'share_code?': 'string',
        'sort?': "'newest' | 'oldest'",
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesCollectionsIdItems: t.procedure
    .input(
      type({ id: 'string', items: type(CollectionItemSchema).array().describe('List of items') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ImagesCollectionsIdItems: t.procedure
    .input(type({ id: 'string', 'item_id?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesLicenses: t.procedure
    .input(
      type({
        'image_id?': type('string').and(/^[1-9]\d*$/),
        'license?': type('string').and(/^.+$/),
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 200',
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': 'boolean',
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicenses: t.procedure
    .input(
      type({
        'subscription_id?': 'string',
        'format?': "'eps' | 'jpg'",
        'size?': "'small' | 'medium' | 'huge' | 'vector' | 'custom'",
        'search_id?': 'string',
        images: type(type(type(LicenseImageSchema).or(LicenseImageVectorSchema)).array())
          .and(type('unknown[] <= 50'))
          .describe('Images to create licenses for'),
      }),
    )
    .output(LicenseImageResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesLicensesIdDownloads: t.procedure
    .input(
      type({
        id: 'string',
        'auth_cookie?': CookieSchema.describe('(Deprecated)'),
        'show_modal?': type('boolean').describe('(Deprecated)'),
        'size?': type("'small' | 'medium' | 'huge' | 'supersize' | 'vector'").describe(
          'Size of the image',
        ),
        'verification_code?': type('string').describe('(Deprecated)'),
      }),
    )
    .output(UrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesRecommendations: t.procedure
    .input(
      type({
        id: 'string[]',
        'max_items?': 'number.integer >= 1 & number.integer <= 500',
        'safe?': 'boolean',
      }),
    )
    .output(RecommendationDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearch: t.procedure
    .input(
      type({
        'added_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'added_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'aspect_ratio_min?': 'number > 0',
        'aspect_ratio_max?': 'number > 0',
        'aspect_ratio?': 'number > 0',
        'ai_search?': 'boolean',
        'ai_labels_limit?': 'number.integer >= 0 & number.integer <= 500',
        'ai_industry?': "'automotive' | 'cpg' | 'finance' | 'healthcare' | 'retail' | 'technology'",
        'ai_objective?': "'awareness' | 'traffic' | 'conversions'",
        'added_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'category?': 'string',
        'color?': 'string',
        'contributor?': 'string[]',
        'contributor_country?': 'string[] | string[]',
        'fields?': 'string',
        'height?': 'number.integer',
        'height_from?': 'number.integer',
        'height_to?': 'number.integer',
        'image_type?': type("'photo' | 'illustration' | 'vector'").array(),
        'keyword_safe_search?': 'boolean',
        'language?': LanguageSchema,
        'license?': type("'commercial' | 'editorial' | 'enhanced'").array(),
        'model?': 'string[]',
        'orientation?': "'horizontal' | 'vertical'",
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 500',
        'people_model_released?': 'boolean',
        'people_age?':
          "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
        'people_ethnicity?': type(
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
        'people_gender?': "'male' | 'female' | 'both'",
        'people_number?': 'number.integer >= 0 & number.integer <= 4',
        'query?': 'string',
        'region?': 'string | string.ip.v4',
        'safe?': 'boolean',
        'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
        'spellcheck_query?': 'boolean',
        'view?': "'minimal' | 'full'",
        'width?': 'number.integer',
        'width_from?': 'number.integer',
        'width_to?': 'number.integer',
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesSearchSuggestions: t.procedure
    .input(type({ query: 'string', 'limit?': 'number.integer >= 1 & number.integer <= 25' }))
    .output(SuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ImagesSearchSuggestions: t.procedure
    .input(SearchEntitiesRequestSchema)
    .output(SearchEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesUpdated: t.procedure
    .input(
      type({
        'type?': type("'addition' | 'deletion' | 'edit'").array(),
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'interval?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 2000',
        'sort?': "'newest' | 'oldest'",
      }),
    )
    .output(UpdatedMediaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesId: t.procedure
    .input(
      type({
        id: 'string',
        'language?': LanguageSchema,
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    )
    .output(ImageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ImagesIdSimilar: t.procedure
    .input(
      type({
        id: type('string').and(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/),
        'language?': LanguageSchema,
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 500',
        'view?': "'minimal' | 'full'",
      }),
    )
    .output(ImageSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OauthAccessToken: t.procedure
    .input(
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
    )
    .output(OauthAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OauthAuthorize: t.procedure
    .input(
      type({
        client_id: 'string',
        'realm?': "'customer' | 'contributor'",
        redirect_uri: 'string',
        response_type: "'code'",
        'scope?': 'string',
        state: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sfx: t.procedure
    .input(
      type({
        id: type('string[]').and(type('unknown[] <= 500')),
        'view?': "'minimal' | 'full'",
        'language?': LanguageSchema,
        'library?': "'shutterstock' | 'premier' | 'premiumbeat'",
        'search_id?': 'string',
      }),
    )
    .output(SFXDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxLicenses: t.procedure
    .input(
      type({
        'sfx_id?': type('string').and(/^[1-9]\d*$/),
        'license?': type('string').and(/^.+$/),
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 200',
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
        'team_history?': 'boolean',
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SfxLicenses: t.procedure
    .input(LicenseSFXRequestSchema)
    .output(LicenseSFXResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SfxLicensesIdDownloads: t.procedure
    .input(type({ id: 'string' }))
    .output(SfxUrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxSearch: t.procedure
    .input(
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
        'duration?': 'number.integer',
        'duration_from?': 'number.integer',
        'duration_to?': 'number.integer',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 500',
        'query?': 'string',
        'safe?': 'boolean',
        'sort?': "'popular' | 'newest' | 'relevance' | 'random' | 'oldest'",
        'view?': "'minimal' | 'full'",
        'language?': LanguageSchema,
      }),
    )
    .output(SFXSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SfxId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'language?': LanguageSchema,
        'view?': "'minimal' | 'full'",
        'library?': "'shutterstock' | 'premier' | 'premiumbeat'",
        'search_id?': 'string',
      }),
    )
    .output(SFXSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Test: t.procedure
    .input(type({ 'text?': 'string' }))
    .output(TestEchoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TestValidate: t.procedure
    .input(type({ id: 'number.integer', 'tag?': 'string[]' }))
    .output(TestValidateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2User: t.procedure.output(UserDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserAccessToken: t.procedure.output(AccessTokenDetailsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2UserSubscriptions: t.procedure.output(SubscriptionDataListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Videos: t.procedure
    .input(
      type({
        id: type('string[]').and(type('1 <= unknown[] <= 500')),
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    )
    .output(VideoDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCategories: t.procedure
    .input(type({ 'language?': LanguageSchema }))
    .output(CategoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollections: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'embed?': type("'share_code' | 'share_url'").array(),
      }),
    )
    .output(CollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollections: t.procedure
    .input(CollectionCreateRequestSchema)
    .output(CollectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeatured: t.procedure
    .input(type({ 'embed?': "'share_url'" }))
    .output(FeaturedCollectionDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedId: t.procedure
    .input(type({ id: 'string', 'embed?': "'share_url'" }))
    .output(FeaturedCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsFeaturedIdItems: t.procedure
    .input(
      type({
        id: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
      }),
    )
    .output(VideoCollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosCollectionsId: t.procedure
    .input(
      type({
        id: 'string',
        'embed?': type("'share_code' | 'share_url'").array(),
        'share_code?': 'string',
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsId: t.procedure
    .input(type({ id: 'string', name: type('string').describe('The new name of the collection') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2VideosCollectionsIdItems: t.procedure
    .input(
      type({
        id: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 150',
        'share_code?': 'string',
        'sort?': "'newest' | 'oldest'",
      }),
    )
    .output(CollectionItemDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosCollectionsIdItems: t.procedure
    .input(
      type({ id: 'string', items: type(CollectionItemSchema).array().describe('List of items') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VideosCollectionsIdItems: t.procedure
    .input(type({ id: 'string', 'item_id?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosLicenses: t.procedure
    .input(
      type({
        'video_id?': type('string').and(/^[1-9]\d*$/),
        'license?': type('string').and(/^.+$/),
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 200',
        'sort?': "'newest' | 'oldest'",
        'username?': 'string',
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
        'team_history?': 'boolean',
      }),
    )
    .output(DownloadHistoryDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicenses: t.procedure
    .input(
      type({
        'subscription_id?': 'string',
        'size?': "'web' | 'sd' | 'hd' | '4k'",
        'search_id?': 'string',
        videos: type(type(LicenseVideoSchema).array())
          .and(type('unknown[] <= 50'))
          .describe('Videos to license'),
      }),
    )
    .output(LicenseVideoResultDataListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2VideosLicensesIdDownloads: t.procedure
    .input(
      type({
        id: 'string',
        'auth_cookie?': CookieSchema.describe('(Deprecated)'),
        'show_modal?': type('boolean').describe('(Deprecated)'),
        'size?': type("'web' | 'sd' | 'hd' | '4k'").describe('Size of the video'),
        'verification_code?': type('string').describe('(Deprecated)'),
      }),
    )
    .output(UrlSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearch: t.procedure
    .input(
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
        'contributor?': 'string[]',
        'contributor_country?': 'string[]',
        'duration?': 'number.integer',
        'duration_from?': 'number.integer',
        'duration_to?': 'number.integer',
        'fps?': 'number',
        'fps_from?': 'number',
        'fps_to?': 'number',
        'keyword_safe_search?': 'boolean',
        'language?': LanguageSchema,
        'license?': type("'commercial' | 'editorial'").array(),
        'model?': 'string[]',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 0 & number.integer <= 500',
        'people_age?':
          "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
        'people_ethnicity?': type(
          "'african' | 'african_american' | 'black' | 'brazilian' | 'chinese' | 'caucasian' | 'east_asian' | 'hispanic' | 'japanese' | 'middle_eastern' | 'native_american' | 'pacific_islander' | 'south_asian' | 'southeast_asian' | 'other'",
        ).array(),
        'people_gender?': "'male' | 'female' | 'both'",
        'people_number?': 'number.integer >= 0 & number.integer <= 4',
        'people_model_released?': 'boolean',
        'query?': 'string',
        'resolution?': "'4k' | 'standard_definition' | 'high_definition'",
        'safe?': 'boolean',
        'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
        'view?': "'minimal' | 'full'",
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosSearchSuggestions: t.procedure
    .input(type({ query: 'string', 'limit?': 'number.integer >= 1 & number.integer <= 25' }))
    .output(SuggestionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosUpdated: t.procedure
    .input(
      type({
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'interval?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 2000',
        'sort?': "'newest' | 'oldest'",
      }),
    )
    .output(UpdatedMediaDataListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosId: t.procedure
    .input(
      type({
        id: 'string',
        'language?': LanguageSchema,
        'view?': "'minimal' | 'full'",
        'search_id?': 'string',
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VideosIdSimilar: t.procedure
    .input(
      type({
        id: 'string',
        'language?': LanguageSchema,
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 500',
        'view?': "'minimal' | 'full'",
      }),
    )
    .output(VideoSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
