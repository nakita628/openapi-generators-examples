import { Schema } from 'effect'

export const ExtendedLicensesSchema = Schema.Literals([
  'multiseat',
  'unlimited',
  'resale',
  'indemnification',
]).annotate({ identifier: 'ExtendedLicenses' })

export type ExtendedLicenses = Schema.Schema.Type<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    extended_licenses: Schema.Array(ExtendedLicensesSchema),
    use_team_credits: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Defaults to false.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['extended_licenses', 'use_team_credits'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AcquireAssetLicensesRequest' })

export type AcquireAssetLicensesRequest = Schema.Schema.Type<
  typeof AcquireAssetLicensesRequestSchema
>

export const BoardAssetSchema = Schema.StructWithRest(Schema.Struct({ asset_id: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['asset_id'].includes(key))),
  )
  .annotate({ identifier: 'BoardAsset' })

export type BoardAsset = Schema.Schema.Type<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = Schema.StructWithRest(
  Schema.Struct({
    assets_added: Schema.optionalKey(Schema.NullOr(Schema.Array(BoardAssetSchema))),
    assets_not_added: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['assets_added', 'assets_not_added'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AddBoardAssetsResult' })

export type AddBoardAssetsResult = Schema.Schema.Type<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = Schema.StructWithRest(
  Schema.Struct({
    large: Schema.optionalKey(Schema.NullOr(Schema.String)),
    large_height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    large_width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    medium: Schema.optionalKey(Schema.NullOr(Schema.String)),
    medium_height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    medium_width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    small: Schema.optionalKey(Schema.NullOr(Schema.String)),
    small_height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    small_width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'large',
          'large_height',
          'large_width',
          'medium',
          'medium_height',
          'medium_width',
          'small',
          'small_height',
          'small_width',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AffiliateImageUrls' })

export type AffiliateImageUrls = Schema.Schema.Type<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = Schema.StructWithRest(
  Schema.Struct({
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    destination_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preview_urls: Schema.optionalKey(AffiliateImageUrlsSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['caption', 'destination_url', 'id', 'preview_urls', 'title'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AffiliateImage' })

export type AffiliateImage = Schema.Schema.Type<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = Schema.StructWithRest(
  Schema.Struct({ phrase: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['phrase'].includes(key))))
  .annotate({ identifier: 'AutoCorrections' })

export type AutoCorrections = Schema.Schema.Type<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(AffiliateImageSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['auto_corrections', 'images'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AffiliateImageSearchResponse' })

export type AffiliateImageSearchResponse = Schema.Schema.Type<
  typeof AffiliateImageSearchResponseSchema
>

export const AffiliateSearchStyleSchema = Schema.Literals(['photography', 'vector'])
  .annotate({ description: 'Specifies the graphical style of images desired.' })
  .annotate({ identifier: 'AffiliateSearchStyle' })

export type AffiliateSearchStyle = Schema.Schema.Type<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = Schema.StructWithRest(
  Schema.Struct({
    large_motion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    large_still: Schema.optionalKey(Schema.NullOr(Schema.String)),
    medium_still: Schema.optionalKey(Schema.NullOr(Schema.String)),
    small_motion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    small_still: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['large_motion', 'large_still', 'medium_still', 'small_motion', 'small_still'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'AffiliateVideoUrls' })

export type AffiliateVideoUrls = Schema.Schema.Type<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = Schema.StructWithRest(
  Schema.Struct({
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    destination_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    preview_urls: Schema.optionalKey(AffiliateVideoUrlsSchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['caption', 'clip_length', 'destination_url', 'id', 'preview_urls', 'title'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AffiliateVideo' })

export type AffiliateVideo = Schema.Schema.Type<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(AffiliateVideoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['auto_corrections', 'videos'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AffiliateVideoSearchResponse' })

export type AffiliateVideoSearchResponse = Schema.Schema.Type<
  typeof AffiliateVideoSearchResponseSchema
>

export const AgeOfPeopleFilterTypeSchema = Schema.Literals([
  'newborn',
  'baby',
  'child',
  'teenager',
  'young_adult',
  'adult',
  'adults_only',
  'mature_adult',
  'senior_adult',
  '0-1_months',
  '2-5_months',
  '6-11_months',
  '12-17_months',
  '18-23_months',
  '2-3_years',
  '4-5_years',
  '6-7_years',
  '8-9_years',
  '10-11_years',
  '12-13_years',
  '14-15_years',
  '16-17_years',
  '18-19_years',
  '20-24_years',
  '20-29_years',
  '25-29_years',
  '30-34_years',
  '30-39_years',
  '35-39_years',
  '40-44_years',
  '40-49_years',
  '45-49_years',
  '50-54_years',
  '50-59_years',
  '55-59_years',
  '60-64_years',
  '60-69_years',
  '65-69_years',
  '70-79_years',
  '80-89_years',
  '90_plus_years',
  '100_over',
]).annotate({ identifier: 'AgeOfPeopleFilterType' })

export type AgeOfPeopleFilterType = Schema.Schema.Type<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = Schema.StructWithRest(
  Schema.Struct({
    how_can_i_use_it: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Indicates how the asset can be used' }),
    ),
    release_info: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Indicates release status' }),
    ),
    usage_restrictions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'Indicates asset usage restriction, if any',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['how_can_i_use_it', 'release_info', 'usage_restrictions'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AllowedUse' })

export type AllowedUse = Schema.Schema.Type<typeof AllowedUseSchema>

export const ArtistSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ identifier: 'Artist' })

export type Artist = Schema.Schema.Type<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = Schema.Literals([
  'id',
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'asset_type',
  'call_for_image',
  'caption',
  'collection_id',
  'collection_code',
  'collection_name',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'editorial_segments',
  'event_ids',
  'graphical_style',
  'keywords',
  'license_model',
  'max_dimensions',
  'orientation',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
]).annotate({ identifier: 'ArtistsImageSearchFieldValues' })

export type ArtistsImageSearchFieldValues = Schema.Schema.Type<
  typeof ArtistsImageSearchFieldValuesSchema
>

export const ArtistsVideoSearchFieldValuesSchema = Schema.Literals([
  'id',
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'asset_type',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_id',
  'collection_code',
  'collection_name',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'editorial_segments',
  'event_ids',
  'graphical_style',
  'keywords',
  'license_model',
  'max_dimensions',
  'orientation',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
]).annotate({ identifier: 'ArtistsVideoSearchFieldValues' })

export type ArtistsVideoSearchFieldValues = Schema.Schema.Type<
  typeof ArtistsVideoSearchFieldValuesSchema
>

export const DisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'uri'].includes(key))),
  )
  .annotate({ identifier: 'DisplaySize' })

export type DisplaySize = Schema.Schema.Type<typeof DisplaySizeSchema>

export const AssetSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_added: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(Schema.NullOr(Schema.Array(DisplaySizeSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['asset_type', 'date_added', 'display_sizes', 'id'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Asset' })

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const ChangedAssetDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_changed_utc_datetime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Contains the date of the asset change.' }),
    ),
    asset_lifecycle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
      }),
    ),
    asset_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Contains the type of asset this asset change is (i.e. "Image").',
      }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Contains the Id for the asset change.',
      }),
    ),
    uri: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Contains the asset download URL for assets with an AssetLifecycle of "New."',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['asset_changed_utc_datetime', 'asset_lifecycle', 'asset_type', 'id', 'uri'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ChangedAssetDetail' })

export type ChangedAssetDetail = Schema.Schema.Type<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = Schema.StructWithRest(
  Schema.Struct({
    change_set_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
      }),
    ),
    changed_assets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ChangedAssetDetailSchema)).annotate({
        description: 'Contains a list of ChangedAssetList results for the query.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['change_set_id', 'changed_assets'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AssetChanges' })

export type AssetChanges = Schema.Schema.Type<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    downloads: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['downloads', 'id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AssetDownloadHistoryResults' })

export type AssetDownloadHistoryResults = Schema.Schema.Type<
  typeof AssetDownloadHistoryResultsSchema
>

export const AssetEventSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    email_address: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['asset_id', 'email_address', 'timestamp'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AssetEvent' })

export type AssetEvent = Schema.Schema.Type<typeof AssetEventSchema>

export const AssetFamilySchema = Schema.Literals([
  'NotSet',
  'Editorial',
  'Creative',
  'Both',
]).annotate({ identifier: 'AssetFamily' })

export type AssetFamily = Schema.Schema.Type<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'AssetIdFromOrder' })

export type AssetIdFromOrder = Schema.Schema.Type<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = Schema.Literals([
  'Standard',
  'Multiseat',
  'Unlimited',
  'Resale',
  'Indemnification',
]).annotate({ identifier: 'AssetLicenseName' })

export type AssetLicenseName = Schema.Schema.Type<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    acquired_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(ExtendedLicensesSchema))),
    credits_used: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['acquired_licenses', 'credits_used'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AssetLicensingResponse' })

export type AssetLicensingResponse = Schema.Schema.Type<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = Schema.Literals(['NotSet', 'Image', 'Film', 'Music']).annotate({
  identifier: 'AssetType',
})

export type AssetType = Schema.Schema.Type<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'entity_details',
  'era',
  'event_ids',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'summary_set',
  'thumb',
  'title',
  'istock_licenses',
]).annotate({ identifier: 'AssociatedVideoDetailFieldValues' })

export type AssociatedVideoDetailFieldValues = Schema.Schema.Type<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
]).annotate({ identifier: 'BlendedImageSortOrder' })

export type BlendedImageSortOrder = Schema.Schema.Type<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    aspect_ratio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['aspect_ratio', 'is_watermarked', 'name', 'uri'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'VideoSearchItemDisplaySize' })

export type VideoSearchItemDisplaySize = Schema.Schema.Type<typeof VideoSearchItemDisplaySizeSchema>

export const IStockLicenseSchema = Schema.StructWithRest(
  Schema.Struct({
    credits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    license_type: Schema.optionalKey(AssetLicenseNameSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['credits', 'license_type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IStockLicense' })

export type IStockLicense = Schema.Schema.Type<typeof IStockLicenseSchema>

export const KeywordSchema = Schema.StructWithRest(
  Schema.Struct({
    entity_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    entity_uris: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    keyword_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    relevance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['entity_types', 'entity_uris', 'keyword_id', 'relevance', 'text', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Keyword' })

export type Keyword = Schema.Schema.Type<typeof KeywordSchema>

export const DownloadSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['agreement_name', 'product_id', 'product_type', 'uri'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Download' })

export type Download = Schema.Schema.Type<typeof DownloadSchema>

export const ReferralDestinationSchema = Schema.StructWithRest(
  Schema.Struct({
    site_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['site_name', 'uri'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ReferralDestination' })

export type ReferralDestination = Schema.Schema.Type<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VideoSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    era: Schema.optionalKey(Schema.NullOr(Schema.String)),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mastered_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originally_shot_on: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    shot_speed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_use',
          'artist',
          'asset_family',
          'caption',
          'clip_length',
          'collection_code',
          'collection_id',
          'collection_name',
          'color_type',
          'copyright',
          'date_created',
          'display_sizes',
          'download_product',
          'era',
          'event_ids',
          'id',
          'istock_licenses',
          'keywords',
          'largest_downloads',
          'license_model',
          'mastered_to',
          'originally_shot_on',
          'product_types',
          'referral_destinations',
          'shot_speed',
          'source',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BlendedVideoSearchItem' })

export type BlendedVideoSearchItem = Schema.Schema.Type<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Entertainment' })

export type Entertainment = Schema.Schema.Type<typeof EntertainmentSchema>

export const FacetEventSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['date', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'FacetEvent' })

export type FacetEvent = Schema.Schema.Type<typeof FacetEventSchema>

export const LocationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const SpecificPeopleSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'SpecificPeople' })

export type SpecificPeople = Schema.Schema.Type<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    artists: Schema.optionalKey(Schema.NullOr(Schema.Array(ArtistSchema))),
    entertainment: Schema.optionalKey(Schema.NullOr(Schema.Array(EntertainmentSchema))),
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(FacetEventSchema))),
    locations: Schema.optionalKey(Schema.NullOr(Schema.Array(LocationSchema))),
    specific_people: Schema.optionalKey(Schema.NullOr(Schema.Array(SpecificPeopleSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['artists', 'entertainment', 'events', 'locations', 'specific_people'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SearchFacetsResponse' })

export type SearchFacetsResponse = Schema.Schema.Type<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = Schema.StructWithRest(
  Schema.Struct({
    phrase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phrase', 'url'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RelatedSearch' })

export type RelatedSearch = Schema.Schema.Type<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(BlendedVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['facets', 'related_searches', 'result_count', 'videos'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BlendedVideoSearchResults' })

export type BlendedVideoSearchResults = Schema.Schema.Type<typeof BlendedVideoSearchResultsSchema>

export const BlendedVideosFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'entity_details',
  'era',
  'event_ids',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'summary_set',
  'thumb',
  'title',
  'istock_licenses',
]).annotate({ identifier: 'BlendedVideosFieldValues' })

export type BlendedVideosFieldValues = Schema.Schema.Type<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({ can_add_comment: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['can_add_comment'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BoardCommentPermissions' })

export type BoardCommentPermissions = Schema.Schema.Type<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'BoardCreated' })

export type BoardCreated = Schema.Schema.Type<typeof BoardCreatedSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    invitation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    share: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['invitation', 'share'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Links' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const BoardPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({
    can_add_assets: Schema.optionalKey(Schema.Boolean),
    can_delete_board: Schema.optionalKey(Schema.Boolean),
    can_invite_to_board: Schema.optionalKey(Schema.Boolean),
    can_remove_assets: Schema.optionalKey(Schema.Boolean),
    can_update_description: Schema.optionalKey(Schema.Boolean),
    can_update_name: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'can_add_assets',
          'can_delete_board',
          'can_invite_to_board',
          'can_remove_assets',
          'can_update_description',
          'can_update_name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BoardPermissions' })

export type BoardPermissions = Schema.Schema.Type<typeof BoardPermissionsSchema>

export const BoardDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    assets: Schema.optionalKey(Schema.NullOr(Schema.Array(AssetSchema))),
    comment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    date_created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_last_updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    links: Schema.optionalKey(LinksSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    permissions: Schema.optionalKey(BoardPermissionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'asset_count',
          'assets',
          'comment_count',
          'date_created',
          'date_last_updated',
          'description',
          'id',
          'links',
          'name',
          'permissions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BoardDetail' })

export type BoardDetail = Schema.Schema.Type<typeof BoardDetailSchema>

export const BoardInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['description', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BoardInfo' })

export type BoardInfo = Schema.Schema.Type<typeof BoardInfoSchema>

export const BoardListBoardSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    board_relationship: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_last_updated: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hero_asset: Schema.optionalKey(AssetSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'asset_count',
          'board_relationship',
          'date_created',
          'date_last_updated',
          'description',
          'hero_asset',
          'id',
          'name',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BoardListBoard' })

export type BoardListBoard = Schema.Schema.Type<typeof BoardListBoardSchema>

export const BoardListSchema = Schema.StructWithRest(
  Schema.Struct({
    board_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    boards: Schema.optionalKey(Schema.NullOr(Schema.Array(BoardListBoardSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['board_count', 'boards'].includes(key)),
    ),
  )
  .annotate({ identifier: 'BoardList' })

export type BoardList = Schema.Schema.Type<typeof BoardListSchema>

export const BoardRelationshipSchema = Schema.Literals(['owned', 'invited']).annotate({
  identifier: 'BoardRelationship',
})

export type BoardRelationship = Schema.Schema.Type<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = Schema.Literals([
  'date_last_updated_descending',
  'date_last_updated_ascending',
  'name_ascending',
  'name_decending',
]).annotate({ identifier: 'BoardSortOrder' })

export type BoardSortOrder = Schema.Schema.Type<typeof BoardSortOrderSchema>

export const ChannelSchema = Schema.StructWithRest(
  Schema.Struct({
    AssetChangeType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    AssetFamily: Schema.optionalKey(AssetFamilySchema),
    AssetType: Schema.optionalKey(AssetTypeSchema),
    ChannelId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    CreateDateUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    Metadata: Schema.optionalKey(Schema.NullOr(Schema.String)),
    NotificationCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    OldestChangeNotificationDateUtc: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'AssetChangeType',
          'AssetFamily',
          'AssetType',
          'ChannelId',
          'CreateDateUtc',
          'Metadata',
          'NotificationCount',
          'OldestChangeNotificationDateUtc',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Channel' })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const CollaboratorSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['first_name', 'last_name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Collaborator' })

export type Collaborator = Schema.Schema.Type<typeof CollaboratorSchema>

export const CollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['asset_family', 'code', 'id', 'license_model', 'name', 'product_types'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Collection' })

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = Schema.Literals(['include', 'exclude']).annotate({
  identifier: 'CollectionsFilterType',
})

export type CollectionsFilterType = Schema.Schema.Type<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = Schema.StructWithRest(
  Schema.Struct({ collections: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectionSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['collections'].includes(key))),
  )
  .annotate({ identifier: 'CollectionsList' })

export type CollectionsList = Schema.Schema.Type<typeof CollectionsListSchema>

export const CommentPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({ can_delete_comment: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['can_delete_comment'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommentPermissions' })

export type CommentPermissions = Schema.Schema.Type<typeof CommentPermissionsSchema>

export const CommentSchema = Schema.StructWithRest(
  Schema.Struct({
    created_by: Schema.optionalKey(CollaboratorSchema),
    date_created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    permissions: Schema.optionalKey(CommentPermissionsSchema),
    text: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['created_by', 'date_created', 'id', 'permissions', 'text'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Comment' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentCreatedSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'CommentCreated' })

export type CommentCreated = Schema.Schema.Type<typeof CommentCreatedSchema>

export const CommentRequestSchema = Schema.StructWithRest(
  Schema.Struct({ text: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))
  .annotate({ identifier: 'CommentRequest' })

export type CommentRequest = Schema.Schema.Type<typeof CommentRequestSchema>

export const CommentsListSchema = Schema.StructWithRest(
  Schema.Struct({
    comments: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentSchema))),
    permissions: Schema.optionalKey(BoardCommentPermissionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['comments', 'permissions'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CommentsList' })

export type CommentsList = Schema.Schema.Type<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = Schema.Literals([
  'abstract',
  'candid',
  'close_up',
  'copy_space',
  'cut_out',
  'full_frame',
  'full_length',
  'headshot',
  'looking_at_camera',
  'macro',
  'portrait',
  'sparse',
  'still_life',
  'three_quarter_length',
  'waist_up',
]).annotate({ identifier: 'CompositionsFilterType' })

export type CompositionsFilterType = Schema.Schema.Type<typeof CompositionsFilterTypeSchema>

export const ContributorSchema = Schema.StructWithRest(
  Schema.Struct({
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: "The contributor's display name" }),
    ),
    member_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: "The contributor's member name" }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['display_name', 'member_name'].includes(key)),
    ),
  )
  .annotate({ description: 'Contributor information for an image or video' })
  .annotate({ identifier: 'Contributor' })

export type Contributor = Schema.Schema.Type<typeof ContributorSchema>

export const CountrySchema = Schema.StructWithRest(
  Schema.Struct({
    iso_alpha_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    iso_alpha_3: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['iso_alpha_2', 'iso_alpha_3', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CountriesListSchema = Schema.StructWithRest(
  Schema.Struct({ countries: Schema.optionalKey(Schema.NullOr(Schema.Array(CountrySchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['countries'].includes(key))),
  )
  .annotate({ identifier: 'CountriesList' })

export type CountriesList = Schema.Schema.Type<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'locations',
]).annotate({ identifier: 'CreateImageSearchFacetsFields' })

export type CreateImageSearchFacetsFields = Schema.Schema.Type<
  typeof CreateImageSearchFacetsFieldsSchema
>

export const CreateVideoSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'locations',
]).annotate({ identifier: 'CreateVideoSearchFacetsFields' })

export type CreateVideoSearchFacetsFields = Schema.Schema.Type<
  typeof CreateVideoSearchFacetsFieldsSchema
>

export const ImageSearchItemDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_watermarked', 'name', 'uri'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImageSearchItemDisplaySize' })

export type ImageSearchItemDisplaySize = Schema.Schema.Type<typeof ImageSearchItemDisplaySizeSchema>

export const MaxDimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['height', 'width'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MaxDimensions' })

export type MaxDimensions = Schema.Schema.Type<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    alternative_ids: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    call_for_image: Schema.optionalKey(Schema.Boolean),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_camera_shot: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    graphical_style: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_dimensions: Schema.optionalKey(MaxDimensionsSchema),
    orientation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri_oembed: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_use',
          'alternative_ids',
          'artist',
          'asset_family',
          'call_for_image',
          'caption',
          'collection_code',
          'collection_id',
          'collection_name',
          'color_type',
          'copyright',
          'date_camera_shot',
          'date_created',
          'display_sizes',
          'download_product',
          'graphical_style',
          'id',
          'keywords',
          'largest_downloads',
          'license_model',
          'max_dimensions',
          'orientation',
          'quality_rank',
          'referral_destinations',
          'title',
          'uri_oembed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImageSearchItemCreative' })

export type ImageSearchItemCreative = Schema.Schema.Type<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemCreativeSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['auto_corrections', 'images', 'related_searches', 'result_count'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreativeImageSearchResults' })

export type CreativeImageSearchResults = Schema.Schema.Type<typeof CreativeImageSearchResultsSchema>

export const CreativeImageSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
]).annotate({ identifier: 'CreativeImageSortOrder' })

export type CreativeImageSortOrder = Schema.Schema.Type<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'graphical_style',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'max_dimensions',
  'orientation',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
]).annotate({ identifier: 'CreativeImagesFieldValues' })

export type CreativeImagesFieldValues = Schema.Schema.Type<typeof CreativeImagesFieldValuesSchema>

export const CreativeVideoSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VideoSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    era: Schema.optionalKey(Schema.NullOr(Schema.String)),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mastered_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originally_shot_on: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    shot_speed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_use',
          'artist',
          'asset_family',
          'caption',
          'clip_length',
          'collection_code',
          'collection_id',
          'collection_name',
          'color_type',
          'copyright',
          'date_created',
          'display_sizes',
          'download_product',
          'era',
          'event_ids',
          'id',
          'istock_licenses',
          'keywords',
          'largest_downloads',
          'license_model',
          'mastered_to',
          'originally_shot_on',
          'product_types',
          'referral_destinations',
          'shot_speed',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreativeVideoSearchItem' })

export type CreativeVideoSearchItem = Schema.Schema.Type<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(CreativeVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['auto_corrections', 'facets', 'related_searches', 'result_count', 'videos'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CreativeVideoSearchResults' })

export type CreativeVideoSearchResults = Schema.Schema.Type<typeof CreativeVideoSearchResultsSchema>

export const CreativeVideoSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
]).annotate({ identifier: 'CreativeVideoSortOrder' })

export type CreativeVideoSortOrder = Schema.Schema.Type<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'era',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'summary_set',
  'thumb',
  'title',
]).annotate({ identifier: 'CreativeVideosFieldValues' })

export type CreativeVideosFieldValues = Schema.Schema.Type<typeof CreativeVideosFieldValuesSchema>

export const CuratedSetSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_last_updated: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hero_image_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    set_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assets',
          'date_created',
          'date_last_updated',
          'description',
          'hero_image_uri',
          'keywords',
          'set_id',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CuratedSet' })

export type CuratedSet = Schema.Schema.Type<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['first_name', 'last_name', 'middle_name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CustomerInfoResponse' })

export type CustomerInfoResponse = Schema.Schema.Type<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    dpi: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['dpi', 'height', 'width'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Dimensions' })

export type Dimensions = Schema.Schema.Type<typeof DimensionsSchema>

export const DownloadDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['download_notes', 'project_code'].includes(key)),
    ),
  )
  .annotate({ identifier: 'DownloadDetails' })

export type DownloadDetails = Schema.Schema.Type<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = Schema.Literals(['eps', 'jpg']).annotate({
  identifier: 'DownloadFileType',
})

export type DownloadFileType = Schema.Schema.Type<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = Schema.StructWithRest(
  Schema.Struct({
    is_note_required: Schema.optionalKey(Schema.Boolean),
    is_project_code_required: Schema.optionalKey(Schema.Boolean),
    project_codes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['is_note_required', 'is_project_code_required', 'project_codes'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DownloadRequirements' })

export type DownloadRequirements = Schema.Schema.Type<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = Schema.Literals([
  'photography',
  'illustration',
  'vector',
]).annotate({ identifier: 'EditorialGraphicalStyle' })

export type EditorialGraphicalStyle = Schema.Schema.Type<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'events',
  'locations',
  'specific_people',
]).annotate({ identifier: 'EditorialImageSearchFacetsFields' })

export type EditorialImageSearchFacetsFields = Schema.Schema.Type<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ identifier: 'EditorialSource' })

export type EditorialSource = Schema.Schema.Type<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    alternative_ids: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    call_for_image: Schema.optionalKey(Schema.Boolean),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_camera_shot: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    editorial_segments: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    editorial_source: Schema.optionalKey(EditorialSourceSchema),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    graphical_style: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_dimensions: Schema.optionalKey(MaxDimensionsSchema),
    orientation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    people: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    quality_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri_oembed: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_use',
          'alternative_ids',
          'artist',
          'asset_family',
          'call_for_image',
          'caption',
          'collection_code',
          'collection_id',
          'collection_name',
          'color_type',
          'copyright',
          'date_camera_shot',
          'date_created',
          'display_sizes',
          'download_product',
          'editorial_segments',
          'editorial_source',
          'event_ids',
          'graphical_style',
          'id',
          'keywords',
          'largest_downloads',
          'license_model',
          'max_dimensions',
          'orientation',
          'people',
          'product_types',
          'quality_rank',
          'referral_destinations',
          'title',
          'uri_oembed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImageSearchItemEditorial' })

export type ImageSearchItemEditorial = Schema.Schema.Type<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemEditorialSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['images', 'related_searches', 'result_count'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EditorialImageSearchResults' })

export type EditorialImageSearchResults = Schema.Schema.Type<
  typeof EditorialImageSearchResultsSchema
>

export const EditorialImagesFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'editorial_source',
  'event_ids',
  'graphical_style',
  'id',
  'keywords',
  'largest_downloads',
  'license_model',
  'max_dimensions',
  'orientation',
  'people',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
]).annotate({ identifier: 'EditorialImagesFieldValues' })

export type EditorialImagesFieldValues = Schema.Schema.Type<typeof EditorialImagesFieldValuesSchema>

export const EditorialSegmentContractSchema = Schema.Literals([
  'archival',
  'entertainment',
  'news',
  'publicity',
  'royalty',
  'sport',
]).annotate({ identifier: 'EditorialSegmentContract' })

export type EditorialSegmentContract = Schema.Schema.Type<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'events',
  'locations',
  'specific_people',
]).annotate({ identifier: 'EditorialVideoSearchFacetsFields' })

export type EditorialVideoSearchFacetsFields = Schema.Schema.Type<
  typeof EditorialVideoSearchFacetsFieldsSchema
>

export const EditorialVideoSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    clip_length: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VideoSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    era: Schema.optionalKey(Schema.NullOr(Schema.String)),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mastered_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
    originally_shot_on: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    shot_speed: Schema.optionalKey(Schema.NullOr(Schema.String)),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_use',
          'artist',
          'asset_family',
          'caption',
          'clip_length',
          'collection_code',
          'collection_id',
          'collection_name',
          'color_type',
          'copyright',
          'date_created',
          'display_sizes',
          'download_product',
          'era',
          'event_ids',
          'id',
          'istock_licenses',
          'keywords',
          'largest_downloads',
          'license_model',
          'mastered_to',
          'originally_shot_on',
          'product_types',
          'referral_destinations',
          'shot_speed',
          'source',
          'title',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EditorialVideoSearchItem' })

export type EditorialVideoSearchItem = Schema.Schema.Type<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(EditorialVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['facets', 'related_searches', 'result_count', 'videos'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'EditorialVideoSearchResults' })

export type EditorialVideoSearchResults = Schema.Schema.Type<
  typeof EditorialVideoSearchResultsSchema
>

export const EditorialVideoTypeSchema = Schema.Literals(['raw', 'produced']).annotate({
  identifier: 'EditorialVideoType',
})

export type EditorialVideoType = Schema.Schema.Type<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'artist',
  'aspect_ratio',
  'asset_family',
  'call_for_image',
  'caption',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'era',
  'event_ids',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'summary_set',
  'thumb',
  'title',
  'istock_licenses',
]).annotate({ identifier: 'EditorialVideosFieldValues' })

export type EditorialVideosFieldValues = Schema.Schema.Type<typeof EditorialVideosFieldValuesSchema>

export const EthnicityFilterTypeSchema = Schema.Literals([
  'black',
  'caucasian',
  'east_asian',
  'hispanic_latino',
  'japanese',
  'middle_eastern',
  'mixed_race_person',
  'multiethnic_group',
  'native_american_first_nations',
  'pacific_islander',
  'south_asian',
  'southeast_asian',
]).annotate({ identifier: 'EthnicityFilterType' })

export type EthnicityFilterType = Schema.Schema.Type<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['is_watermarked', 'name', 'uri'].includes(key)),
    ),
  )
  .annotate({ identifier: 'HeroImageDisplaySize' })

export type HeroImageDisplaySize = Schema.Schema.Type<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = Schema.StructWithRest(
  Schema.Struct({
    display_sizes: Schema.optionalKey(Schema.NullOr(Schema.Array(HeroImageDisplaySizeSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['display_sizes', 'id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'HeroImage' })

export type HeroImage = Schema.Schema.Type<typeof HeroImageSchema>

export const LocationEventSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state_province: Schema.optionalKey(Schema.NullOr(Schema.String)),
    venue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['city', 'country', 'state_province', 'venue'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LocationEvent' })

export type LocationEvent = Schema.Schema.Type<typeof LocationEventSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    child_event_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    editorial_segments: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    hero_image: Schema.optionalKey(HeroImageSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    image_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    location: Schema.optionalKey(LocationEventSchema),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    start_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'child_event_count',
          'editorial_segments',
          'hero_image',
          'id',
          'image_count',
          'location',
          'name',
          'start_date',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventDetailFieldValuesSchema = Schema.Literals([
  'id',
  'child_event_count',
  'editorial_segments',
  'hero_image',
  'image_count',
  'location',
  'name',
  'start_date',
  'type',
]).annotate({ identifier: 'EventDetailFieldValues' })

export type EventDetailFieldValues = Schema.Schema.Type<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = Schema.Literals([
  'id',
  'child_event_count',
  'editorial_segments',
  'hero_image',
  'image_count',
  'keywords',
  'location',
  'name',
  'start_date',
  'type',
]).annotate({ identifier: 'EventFieldValues' })

export type EventFieldValues = Schema.Schema.Type<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = Schema.Literals(['newest', 'oldest']).annotate({
  identifier: 'EventSearchSortOrder',
})

export type EventSearchSortOrder = Schema.Schema.Type<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(EventSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['events', 'result_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EventsSearchResult' })

export type EventsSearchResult = Schema.Schema.Type<typeof EventsSearchResultSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['first_name', 'last_name', 'middle_name', 'username'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const HistoricalDownloadSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_downloaded: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dimensions: Schema.optionalKey(DimensionsSchema),
    download_details: Schema.optionalKey(DownloadDetailsSchema),
    download_source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    product_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumb_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    user: Schema.optionalKey(UserSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'agreement_name',
          'asset_type',
          'date_downloaded',
          'dimensions',
          'download_details',
          'download_source',
          'id',
          'product_id',
          'product_type',
          'size_name',
          'thumb_uri',
          'user',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HistoricalDownload' })

export type HistoricalDownload = Schema.Schema.Type<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(HistoricalDownloadSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['downloads', 'result_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetDownloadsResponse' })

export type GetDownloadsResponse = Schema.Schema.Type<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_send_events: Schema.optionalKey(Schema.NullOr(Schema.Array(AssetEventSchema))),
    last_offset: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['asset_send_events', 'last_offset'].includes(key)),
    ),
  )
  .annotate({ identifier: 'GetSendEventsResponse' })

export type GetSendEventsResponse = Schema.Schema.Type<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = Schema.Literals([
  'fine_art',
  'illustration',
  'photography',
  'vector',
]).annotate({ identifier: 'GraphicalStyle' })

export type GraphicalStyle = Schema.Schema.Type<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = Schema.Literals(['include', 'exclude']).annotate({
  identifier: 'GraphicalStylesFilterType',
})

export type GraphicalStylesFilterType = Schema.Schema.Type<typeof GraphicalStylesFilterTypeSchema>

export const ImageDetailFieldValuesSchema = Schema.Literals([
  'allowed_use',
  'alternative_ids',
  'artist',
  'artist_title',
  'asset_family',
  'call_for_image',
  'caption',
  'city',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'country',
  'credit_line',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_sizes',
  'download_product',
  'downloads',
  'editorial_segments',
  'editorial_source',
  'entity_details',
  'event_ids',
  'graphical_style',
  'id',
  'istock_collection',
  'istock_licenses',
  'keywords',
  'largest_downloads',
  'license_model',
  'links',
  'max_dimensions',
  'object_name',
  'orientation',
  'people',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'state_province',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
]).annotate({ identifier: 'ImageDetailFieldValues' })

export type ImageDetailFieldValues = Schema.Schema.Type<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = Schema.Literals([
  'horizontal',
  'vertical',
  'square',
  'panoramic_horizontal',
  'panoramic_vertical',
]).annotate({ identifier: 'ImageOrientationRequest' })

export type ImageOrientationRequest = Schema.Schema.Type<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = Schema.StructWithRest(
  Schema.Struct({
    allowed_use: Schema.optionalKey(AllowedUseSchema),
    alternative_ids: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
    artist: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_family: Schema.optionalKey(Schema.NullOr(Schema.String)),
    call_for_image: Schema.optionalKey(Schema.Boolean),
    caption: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    collection_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    collection_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    color_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    copyright: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_camera_shot: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    date_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    display_sizes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ImageSearchItemDisplaySizeSchema)),
    ),
    download_product: Schema.optionalKey(Schema.NullOr(Schema.String)),
    editorial_segments: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    event_ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    graphical_style: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    istock_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(IStockLicenseSchema))),
    keywords: Schema.optionalKey(Schema.NullOr(Schema.Array(KeywordSchema))),
    largest_downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(DownloadSchema))),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    max_dimensions: Schema.optionalKey(MaxDimensionsSchema),
    orientation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    people: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    product_types: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    quality_rank: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    referral_destinations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ReferralDestinationSchema)),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri_oembed: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'allowed_use',
          'alternative_ids',
          'artist',
          'asset_family',
          'call_for_image',
          'caption',
          'collection_code',
          'collection_id',
          'collection_name',
          'color_type',
          'copyright',
          'date_camera_shot',
          'date_created',
          'display_sizes',
          'download_product',
          'editorial_segments',
          'event_ids',
          'graphical_style',
          'id',
          'istock_licenses',
          'keywords',
          'largest_downloads',
          'license_model',
          'max_dimensions',
          'orientation',
          'people',
          'product_types',
          'quality_rank',
          'referral_destinations',
          'title',
          'uri_oembed',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImageSearchItem' })

export type ImageSearchItem = Schema.Schema.Type<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['images', 'related_searches', 'result_count'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ImageSearchItemSearchResults' })

export type ImageSearchItemSearchResults = Schema.Schema.Type<
  typeof ImageSearchItemSearchResultsSchema
>

export const ImageTechniquesFilterTypeSchema = Schema.Literals([
  'realtime',
  'time_lapse',
  'slow_motion',
  'color',
  'black_and_white',
  'animation',
  'selective_focus',
]).annotate({ identifier: 'ImageTechniquesFilterType' })

export type ImageTechniquesFilterType = Schema.Schema.Type<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    images_not_found: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['images', 'images_not_found'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImagesDetailResults' })

export type ImagesDetailResults = Schema.Schema.Type<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = Schema.Literals([
  'accessrestriction',
  'allowed_use',
  'alternative_ids',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'date_camera_shot',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_product',
  'download_sizes',
  'editorial_segments',
  'editorial_source',
  'entity_details',
  'event_ids',
  'graphical_style',
  'id',
  'istock_collection',
  'keywords',
  'largest_downloads',
  'license_model',
  'max_dimensions',
  'orientation',
  'people',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'summary_set',
  'thumb',
  'title',
  'uri_oembed',
]).annotate({ identifier: 'ImagesFieldValues' })

export type ImagesFieldValues = Schema.Schema.Type<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = Schema.Literals([
  'rightsmanaged',
  'royaltyfree',
]).annotate({ identifier: 'LicenseModelImageRequest' })

export type LicenseModelImageRequest = Schema.Schema.Type<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = Schema.Literals([
  'rightsready',
  'royaltyfree',
]).annotate({ identifier: 'LicenseModelVideoRequest' })

export type LicenseModelVideoRequest = Schema.Schema.Type<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = Schema.Literals([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
]).annotate({ identifier: 'LogLevel' })

export type LogLevel = Schema.Schema.Type<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    ExceptionMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    LogLevel: Schema.optionalKey(LogLevelSchema),
    Message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    Time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['ExceptionMessage', 'LogLevel', 'Message', 'Time'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MemcachedLogEntry' })

export type MemcachedLogEntry = Schema.Schema.Type<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = Schema.Literals([
  'none',
  'one',
  'two',
  'group',
]).annotate({ identifier: 'NumberOfPeopleFilterType' })

export type NumberOfPeopleFilterType = Schema.Schema.Type<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = Schema.StructWithRest(
  Schema.Struct({
    licensee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ordered_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    purchase_order_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['licensee_name', 'ordered_by', 'project_title', 'purchase_order_number'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrderNotes' })

export type OrderNotes = Schema.Schema.Type<typeof OrderNotesSchema>

export const OrderDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.optionalKey(Schema.NullOr(Schema.Array(AssetIdFromOrderSchema))),
    end_client: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    invoice_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
    notes: Schema.optionalKey(OrderNotesSchema),
    order_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['assets', 'end_client', 'id', 'invoice_number', 'notes', 'order_date'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OrderDetail' })

export type OrderDetail = Schema.Schema.Type<typeof OrderDetailSchema>

export const OverageDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    overages_reached: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['count', 'limit', 'overages_reached', 'remaining'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'OverageDetails' })

export type OverageDetails = Schema.Schema.Type<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = Schema.StructWithRest(
  Schema.Struct({
    download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['download_notes', 'project_code'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PremiumAccessDownloadData' })

export type PremiumAccessDownloadData = Schema.Schema.Type<typeof PremiumAccessDownloadDataSchema>

export const PreviousAssetPurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asset_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    date_purchased: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
    file_size_in_bytes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    purchased_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
    size_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumb_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'asset_id',
          'asset_type',
          'date_purchased',
          'download_uri',
          'file_size_in_bytes',
          'license_model',
          'order_id',
          'purchased_by',
          'size_name',
          'thumb_uri',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PreviousAssetPurchase' })

export type PreviousAssetPurchase = Schema.Schema.Type<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_purchases: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PreviousAssetPurchaseSchema)),
    ),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['previous_purchases', 'result_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PreviousAssetPurchases' })

export type PreviousAssetPurchases = Schema.Schema.Type<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = Schema.StructWithRest(
  Schema.Struct({
    date_purchased: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    image_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    license_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumb_uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['date_purchased', 'image_id', 'license_model', 'order_id', 'thumb_uri'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'PreviousPurchase' })

export type PreviousPurchase = Schema.Schema.Type<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_purchases: Schema.optionalKey(Schema.NullOr(Schema.Array(PreviousPurchaseSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['previous_purchases', 'result_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PreviousPurchases' })

export type PreviousPurchases = Schema.Schema.Type<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = Schema.Literals(['active', 'inactive']).annotate({
  identifier: 'ProductStatus',
})

export type ProductStatus = Schema.Schema.Type<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = Schema.Literals([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
]).annotate({ identifier: 'ProductTypeResponse' })

export type ProductTypeResponse = Schema.Schema.Type<typeof ProductTypeResponseSchema>

export const ProductSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    application_website: Schema.optionalKey(Schema.NullOr(Schema.String)),
    credits_remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    download_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    download_limit_duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
    download_limit_reset_utc_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    download_requirements: Schema.optionalKey(DownloadRequirementsSchema),
    downloads_remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    expiration_utc_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    imagepack_resolution: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overage: Schema.optionalKey(OverageDetailsSchema),
    status: Schema.optionalKey(ProductStatusSchema),
    team_credits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    type: Schema.optionalKey(ProductTypeResponseSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'agreement_name',
          'application_website',
          'credits_remaining',
          'download_limit',
          'download_limit_duration',
          'download_limit_reset_utc_date',
          'download_requirements',
          'downloads_remaining',
          'expiration_utc_date',
          'id',
          'imagepack_resolution',
          'name',
          'overage',
          'status',
          'team_credits',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductFieldValuesSchema = Schema.Literal('download_requirements').annotate({
  identifier: 'ProductFieldValues',
})

export type ProductFieldValues = Schema.Schema.Type<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = Schema.Literals(['all', 'active', 'inactive']).annotate({
  identifier: 'ProductStatusRequest',
})

export type ProductStatusRequest = Schema.Schema.Type<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = Schema.Literals([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
]).annotate({ identifier: 'ProductTypeForDownloads' })

export type ProductTypeForDownloads = Schema.Schema.Type<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = Schema.StructWithRest(
  Schema.Struct({ products: Schema.optionalKey(Schema.NullOr(Schema.Array(ProductSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['products'].includes(key))),
  )
  .annotate({ identifier: 'ProductsResult' })

export type ProductsResult = Schema.Schema.Type<typeof ProductsResultSchema>

export const ReleaseStatusSchema = Schema.Literals([
  'release_not_important',
  'fully_released',
]).annotate({ identifier: 'ReleaseStatus' })

export type ReleaseStatus = Schema.Schema.Type<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    image_fingerprint: Schema.optionalKey(Schema.NullOr(Schema.String)),
    images: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    related_searches: Schema.optionalKey(
      Schema.NullOr(Schema.Array(RelatedSearchSchema)).annotate({ jsonSchemaDeprecated: true }),
    ),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'auto_corrections',
          'facets',
          'image_fingerprint',
          'images',
          'related_searches',
          'result_count',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'SearchByImageResourceResults' })

export type SearchByImageResourceResults = Schema.Schema.Type<
  typeof SearchByImageResourceResultsSchema
>

export const SearchFileTypeSchema = Schema.Literals(['eps', 'jpg']).annotate({
  identifier: 'SearchFileType',
})

export type SearchFileType = Schema.Schema.Type<typeof SearchFileTypeSchema>

export const SelfResultSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'id', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SelfResult' })

export type SelfResult = Schema.Schema.Type<typeof SelfResultSchema>

export const SortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'oldest',
  'random',
]).annotate({ identifier: 'SortOrder' })

export type SortOrder = Schema.Schema.Type<typeof SortOrderSchema>

export const TeeShirtSizeSchema = Schema.Literals([
  'x_small',
  'small',
  'medium',
  'large',
  'x_large',
  'xx_large',
  'vector',
]).annotate({ identifier: 'TeeShirtSize' })

export type TeeShirtSize = Schema.Schema.Type<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    country_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['country_code', 'description', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TerritoryRestriction' })

export type TerritoryRestriction = Schema.Schema.Type<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = Schema.Literals([
  '16:9',
  '9:16',
  '3:4',
  '4:3',
  '4:5',
  '2:1',
  '17:9',
  '9:17',
]).annotate({ identifier: 'VideoAspectRatioFilterType' })

export type VideoAspectRatioFilterType = Schema.Schema.Type<typeof VideoAspectRatioFilterTypeSchema>

export const VideoDetailFieldValuesSchema = Schema.Literals([
  'id',
  'allowed_use',
  'artist',
  'asset_family',
  'call_for_image',
  'caption',
  'city',
  'clip_length',
  'collection_code',
  'collection_id',
  'collection_name',
  'color_type',
  'comp',
  'copyright',
  'country',
  'date_created',
  'date_submitted',
  'detail_set',
  'display_set',
  'download_sizes',
  'download_product',
  'downloads',
  'editorial_segments',
  'entity_details',
  'era',
  'event_ids',
  'istock_collection',
  'istock_licenses',
  'key_frames',
  'keywords',
  'license_model',
  'mastered_to',
  'object_name',
  'orientation',
  'originally_shot_on',
  'preview',
  'product_types',
  'quality_rank',
  'referral_destinations',
  'shot_speed',
  'source',
  'state_province',
  'summary_set',
  'thumb',
  'title',
]).annotate({ identifier: 'VideoDetailFieldValues' })

export type VideoDetailFieldValues = Schema.Schema.Type<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = Schema.Literals(['sd', 'hd', '4k', 'hd_web']).annotate({
  identifier: 'VideoFormatsRequest',
})

export type VideoFormatsRequest = Schema.Schema.Type<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = Schema.Literals([
  '23.98',
  '24',
  '25',
  '29.97',
  '30',
  '50',
  '59.94',
  '60',
]).annotate({ identifier: 'VideoFrameRates' })

export type VideoFrameRates = Schema.Schema.Type<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = Schema.Literals(['horizontal', 'vertical']).annotate({
  identifier: 'VideoOrientationRequest',
})

export type VideoOrientationRequest = Schema.Schema.Type<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = Schema.Literals([
  'lockdown',
  'panning',
  'tracking_shot',
  'aerial_view',
  'high_angle_view',
  'low_angle_view',
  'tilt',
  'point_of_view',
]).annotate({ identifier: 'ViewpointsFilterType' })

export type ViewpointsFilterType = Schema.Schema.Type<typeof ViewpointsFilterTypeSchema>

export const AssetUsageSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Specifies the Id of the asset that was used.',
      }),
    ),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Specifies the number of times the asset was used.',
      }),
    ),
    usage_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['asset_id', 'quantity', 'usage_date'].includes(key)),
    ),
  )
  .annotate({
    description: 'Specifies the id, usage Quantity, and date of when an asset was used.',
  })
  .annotate({ identifier: 'asset_usage' })

export type AssetUsage = Schema.Schema.Type<typeof AssetUsageSchema>

export const ReportUsageBatchRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    asset_usages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AssetUsageSchema)).annotate({
        description:
          'Identifies the list of asset id, usage count and date of usage combinations to record.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['asset_usages'].includes(key))),
  )
  .annotate({ description: 'Specifies the request information for the Batch Usages endpoint.' })
  .annotate({ identifier: 'report_usage_batch_request' })

export type ReportUsageBatchRequest = Schema.Schema.Type<typeof ReportUsageBatchRequestSchema>

export const ReportUsageBatchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    invalid_assets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
      }),
    ),
    total_asset_usages_processed: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description: 'Specifies the number of asset usage records that were successfully recorded.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['invalid_assets', 'total_asset_usages_processed'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Specifies the response from the Batch Usages endpoint.' })
  .annotate({ identifier: 'report_usage_batch_response' })

export type ReportUsageBatchResponse = Schema.Schema.Type<typeof ReportUsageBatchResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'Api-Key', type: 'apiKey' }
export const OAuth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.gettyimages.com/v4/oauth2/auth',
      refreshUrl: 'https://api.gettyimages.com/v4/oauth2/token',
      scopes: {},
      tokenUrl: 'https://api.gettyimages.com/v4/oauth2/token',
    },
    clientCredentials: { scopes: {}, tokenUrl: 'https://api.gettyimages.com/v4/oauth2/token' },
    implicit: { authorizationUrl: 'https://api.gettyimages.com/v4/oauth2/auth', scopes: {} },
    password: {
      refreshUrl: 'https://api.gettyimages.com/v4/oauth2/token',
      scopes: {},
      tokenUrl: 'https://api.gettyimages.com/v4/oauth2/token',
    },
  },
  type: 'oauth2',
}
