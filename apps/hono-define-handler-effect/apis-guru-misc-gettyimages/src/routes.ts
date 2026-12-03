import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ExtendedLicensesSchema = Schema.Literals([
  'multiseat',
  'unlimited',
  'resale',
  'indemnification',
])

export type ExtendedLicenses = Schema.Schema.Type<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    extended_licenses: Schema.Array(ExtendedLicensesSchema),
    use_team_credits: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Defaults to false.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['extended_licenses', 'use_team_credits'].includes(key)),
  ),
)

export type AcquireAssetLicensesRequest = Schema.Schema.Type<
  typeof AcquireAssetLicensesRequestSchema
>

export const BoardAssetSchema = Schema.StructWithRest(Schema.Struct({ asset_id: Schema.String }), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['asset_id'].includes(key))),
)

export type BoardAsset = Schema.Schema.Type<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = Schema.StructWithRest(
  Schema.Struct({
    assets_added: Schema.optionalKey(Schema.NullOr(Schema.Array(BoardAssetSchema))),
    assets_not_added: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['assets_added', 'assets_not_added'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['caption', 'destination_url', 'id', 'preview_urls', 'title'].includes(key),
    ),
  ),
)

export type AffiliateImage = Schema.Schema.Type<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = Schema.StructWithRest(
  Schema.Struct({ phrase: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['phrase'].includes(key))))

export type AutoCorrections = Schema.Schema.Type<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(AffiliateImageSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['auto_corrections', 'images'].includes(key)),
  ),
)

export type AffiliateImageSearchResponse = Schema.Schema.Type<
  typeof AffiliateImageSearchResponseSchema
>

export const AffiliateSearchStyleSchema = Schema.Literals(['photography', 'vector']).annotate({
  description: 'Specifies the graphical style of images desired.',
})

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['large_motion', 'large_still', 'medium_still', 'small_motion', 'small_still'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['caption', 'clip_length', 'destination_url', 'id', 'preview_urls', 'title'].includes(key),
    ),
  ),
)

export type AffiliateVideo = Schema.Schema.Type<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(AffiliateVideoSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['auto_corrections', 'videos'].includes(key)),
  ),
)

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
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['how_can_i_use_it', 'release_info', 'usage_restrictions'].includes(key),
    ),
  ),
)

export type AllowedUse = Schema.Schema.Type<typeof AllowedUseSchema>

export const ArtistSchema = Schema.StructWithRest(
  Schema.Struct({ name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))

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
])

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
])

export type ArtistsVideoSearchFieldValues = Schema.Schema.Type<
  typeof ArtistsVideoSearchFieldValuesSchema
>

export const DisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'uri'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['asset_type', 'date_added', 'display_sizes', 'id'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['asset_changed_utc_datetime', 'asset_lifecycle', 'asset_type', 'id', 'uri'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['change_set_id', 'changed_assets'].includes(key)),
  ),
)

export type AssetChanges = Schema.Schema.Type<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    downloads: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['downloads', 'id'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['asset_id', 'email_address', 'timestamp'].includes(key)),
  ),
)

export type AssetEvent = Schema.Schema.Type<typeof AssetEventSchema>

export const AssetFamilySchema = Schema.Literals(['NotSet', 'Editorial', 'Creative', 'Both'])

export type AssetFamily = Schema.Schema.Type<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type AssetIdFromOrder = Schema.Schema.Type<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = Schema.Literals([
  'Standard',
  'Multiseat',
  'Unlimited',
  'Resale',
  'Indemnification',
])

export type AssetLicenseName = Schema.Schema.Type<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    acquired_licenses: Schema.optionalKey(Schema.NullOr(Schema.Array(ExtendedLicensesSchema))),
    credits_used: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['acquired_licenses', 'credits_used'].includes(key)),
  ),
)

export type AssetLicensingResponse = Schema.Schema.Type<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = Schema.Literals(['NotSet', 'Image', 'Film', 'Music'])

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
])

export type AssociatedVideoDetailFieldValues = Schema.Schema.Type<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type BlendedImageSortOrder = Schema.Schema.Type<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    aspect_ratio: Schema.optionalKey(Schema.NullOr(Schema.String)),
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['aspect_ratio', 'is_watermarked', 'name', 'uri'].includes(key),
    ),
  ),
)

export type VideoSearchItemDisplaySize = Schema.Schema.Type<typeof VideoSearchItemDisplaySizeSchema>

export const IStockLicenseSchema = Schema.StructWithRest(
  Schema.Struct({
    credits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    license_type: Schema.optionalKey(AssetLicenseNameSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['credits', 'license_type'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['entity_types', 'entity_uris', 'keyword_id', 'relevance', 'text', 'type'].includes(key),
    ),
  ),
)

export type Keyword = Schema.Schema.Type<typeof KeywordSchema>

export const DownloadSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    product_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['agreement_name', 'product_id', 'product_type', 'uri'].includes(key),
    ),
  ),
)

export type Download = Schema.Schema.Type<typeof DownloadSchema>

export const ReferralDestinationSchema = Schema.StructWithRest(
  Schema.Struct({
    site_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['site_name', 'uri'].includes(key)),
  ),
)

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
).check(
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

export type BlendedVideoSearchItem = Schema.Schema.Type<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['date', 'id', 'name'].includes(key)),
  ),
)

export type FacetEvent = Schema.Schema.Type<typeof FacetEventSchema>

export const LocationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const SpecificPeopleSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['artists', 'entertainment', 'events', 'locations', 'specific_people'].includes(key),
    ),
  ),
)

export type SearchFacetsResponse = Schema.Schema.Type<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = Schema.StructWithRest(
  Schema.Struct({
    phrase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['phrase', 'url'].includes(key))),
)

export type RelatedSearch = Schema.Schema.Type<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(BlendedVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['facets', 'related_searches', 'result_count', 'videos'].includes(key),
    ),
  ),
)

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
])

export type BlendedVideosFieldValues = Schema.Schema.Type<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({ can_add_comment: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['can_add_comment'].includes(key)),
  ),
)

export type BoardCommentPermissions = Schema.Schema.Type<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type BoardCreated = Schema.Schema.Type<typeof BoardCreatedSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    invitation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    share: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['invitation', 'share'].includes(key)),
  ),
)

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
).check(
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
).check(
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

export type BoardDetail = Schema.Schema.Type<typeof BoardDetailSchema>

export const BoardInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'name'].includes(key)),
  ),
)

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
).check(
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

export type BoardListBoard = Schema.Schema.Type<typeof BoardListBoardSchema>

export const BoardListSchema = Schema.StructWithRest(
  Schema.Struct({
    board_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    boards: Schema.optionalKey(Schema.NullOr(Schema.Array(BoardListBoardSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['board_count', 'boards'].includes(key)),
  ),
)

export type BoardList = Schema.Schema.Type<typeof BoardListSchema>

export const BoardRelationshipSchema = Schema.Literals(['owned', 'invited'])

export type BoardRelationship = Schema.Schema.Type<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = Schema.Literals([
  'date_last_updated_descending',
  'date_last_updated_ascending',
  'name_ascending',
  'name_decending',
])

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
).check(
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

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const CollaboratorSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['first_name', 'last_name'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['asset_family', 'code', 'id', 'license_model', 'name', 'product_types'].includes(key),
    ),
  ),
)

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = Schema.Literals(['include', 'exclude'])

export type CollectionsFilterType = Schema.Schema.Type<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = Schema.StructWithRest(
  Schema.Struct({ collections: Schema.optionalKey(Schema.NullOr(Schema.Array(CollectionSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['collections'].includes(key))),
)

export type CollectionsList = Schema.Schema.Type<typeof CollectionsListSchema>

export const CommentPermissionsSchema = Schema.StructWithRest(
  Schema.Struct({ can_delete_comment: Schema.optionalKey(Schema.Boolean) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['can_delete_comment'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['created_by', 'date_created', 'id', 'permissions', 'text'].includes(key),
    ),
  ),
)

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const CommentCreatedSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

export type CommentCreated = Schema.Schema.Type<typeof CommentCreatedSchema>

export const CommentRequestSchema = Schema.StructWithRest(
  Schema.Struct({ text: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))

export type CommentRequest = Schema.Schema.Type<typeof CommentRequestSchema>

export const CommentsListSchema = Schema.StructWithRest(
  Schema.Struct({
    comments: Schema.optionalKey(Schema.NullOr(Schema.Array(CommentSchema))),
    permissions: Schema.optionalKey(BoardCommentPermissionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['comments', 'permissions'].includes(key)),
  ),
)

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
])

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

export type Contributor = Schema.Schema.Type<typeof ContributorSchema>

export const CountrySchema = Schema.StructWithRest(
  Schema.Struct({
    iso_alpha_2: Schema.optionalKey(Schema.NullOr(Schema.String)),
    iso_alpha_3: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['iso_alpha_2', 'iso_alpha_3', 'name'].includes(key)),
  ),
)

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CountriesListSchema = Schema.StructWithRest(
  Schema.Struct({ countries: Schema.optionalKey(Schema.NullOr(Schema.Array(CountrySchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['countries'].includes(key))),
)

export type CountriesList = Schema.Schema.Type<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = Schema.Literals(['artists', 'locations'])

export type CreateImageSearchFacetsFields = Schema.Schema.Type<
  typeof CreateImageSearchFacetsFieldsSchema
>

export const CreateVideoSearchFacetsFieldsSchema = Schema.Literals(['artists', 'locations'])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['is_watermarked', 'name', 'uri'].includes(key)),
  ),
)

export type ImageSearchItemDisplaySize = Schema.Schema.Type<typeof ImageSearchItemDisplaySizeSchema>

export const MaxDimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['height', 'width'].includes(key)),
  ),
)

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
).check(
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

export type ImageSearchItemCreative = Schema.Schema.Type<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    auto_corrections: Schema.optionalKey(AutoCorrectionsSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemCreativeSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['auto_corrections', 'images', 'related_searches', 'result_count'].includes(key),
    ),
  ),
)

export type CreativeImageSearchResults = Schema.Schema.Type<typeof CreativeImageSearchResultsSchema>

export const CreativeImageSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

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
])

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['auto_corrections', 'facets', 'related_searches', 'result_count', 'videos'].includes(key),
    ),
  ),
)

export type CreativeVideoSearchResults = Schema.Schema.Type<typeof CreativeVideoSearchResultsSchema>

export const CreativeVideoSortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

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
])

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
).check(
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

export type CuratedSet = Schema.Schema.Type<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['first_name', 'last_name', 'middle_name'].includes(key)),
  ),
)

export type CustomerInfoResponse = Schema.Schema.Type<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    dpi: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    width: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['dpi', 'height', 'width'].includes(key)),
  ),
)

export type Dimensions = Schema.Schema.Type<typeof DimensionsSchema>

export const DownloadDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['download_notes', 'project_code'].includes(key)),
  ),
)

export type DownloadDetails = Schema.Schema.Type<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = Schema.Literals(['eps', 'jpg'])

export type DownloadFileType = Schema.Schema.Type<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = Schema.StructWithRest(
  Schema.Struct({
    is_note_required: Schema.optionalKey(Schema.Boolean),
    is_project_code_required: Schema.optionalKey(Schema.Boolean),
    project_codes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['is_note_required', 'is_project_code_required', 'project_codes'].includes(key),
    ),
  ),
)

export type DownloadRequirements = Schema.Schema.Type<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = Schema.Literals([
  'photography',
  'illustration',
  'vector',
])

export type EditorialGraphicalStyle = Schema.Schema.Type<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialImageSearchFacetsFields = Schema.Schema.Type<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))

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
).check(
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

export type ImageSearchItemEditorial = Schema.Schema.Type<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemEditorialSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['images', 'related_searches', 'result_count'].includes(key)),
  ),
)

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
])

export type EditorialImagesFieldValues = Schema.Schema.Type<typeof EditorialImagesFieldValuesSchema>

export const EditorialSegmentContractSchema = Schema.Literals([
  'archival',
  'entertainment',
  'news',
  'publicity',
  'royalty',
  'sport',
])

export type EditorialSegmentContract = Schema.Schema.Type<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = Schema.Literals([
  'artists',
  'events',
  'locations',
  'specific_people',
])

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
).check(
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

export type EditorialVideoSearchItem = Schema.Schema.Type<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    facets: Schema.optionalKey(SearchFacetsResponseSchema),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    videos: Schema.optionalKey(Schema.NullOr(Schema.Array(EditorialVideoSearchItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['facets', 'related_searches', 'result_count', 'videos'].includes(key),
    ),
  ),
)

export type EditorialVideoSearchResults = Schema.Schema.Type<
  typeof EditorialVideoSearchResultsSchema
>

export const EditorialVideoTypeSchema = Schema.Literals(['raw', 'produced'])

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
])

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
])

export type EthnicityFilterType = Schema.Schema.Type<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = Schema.StructWithRest(
  Schema.Struct({
    is_watermarked: Schema.optionalKey(Schema.Boolean),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    uri: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['is_watermarked', 'name', 'uri'].includes(key)),
  ),
)

export type HeroImageDisplaySize = Schema.Schema.Type<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = Schema.StructWithRest(
  Schema.Struct({
    display_sizes: Schema.optionalKey(Schema.NullOr(Schema.Array(HeroImageDisplaySizeSchema))),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['display_sizes', 'id'].includes(key)),
  ),
)

export type HeroImage = Schema.Schema.Type<typeof HeroImageSchema>

export const LocationEventSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.String)),
    state_province: Schema.optionalKey(Schema.NullOr(Schema.String)),
    venue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['city', 'country', 'state_province', 'venue'].includes(key)),
  ),
)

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
).check(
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
])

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
])

export type EventFieldValues = Schema.Schema.Type<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = Schema.Literals(['newest', 'oldest'])

export type EventSearchSortOrder = Schema.Schema.Type<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.optionalKey(Schema.NullOr(Schema.Array(EventSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['events', 'result_count'].includes(key)),
  ),
)

export type EventsSearchResult = Schema.Schema.Type<typeof EventsSearchResultSchema>

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    last_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    middle_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['first_name', 'last_name', 'middle_name', 'username'].includes(key),
    ),
  ),
)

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
).check(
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

export type HistoricalDownload = Schema.Schema.Type<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    downloads: Schema.optionalKey(Schema.NullOr(Schema.Array(HistoricalDownloadSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['downloads', 'result_count'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['asset_send_events', 'last_offset'].includes(key)),
  ),
)

export type GetSendEventsResponse = Schema.Schema.Type<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = Schema.Literals([
  'fine_art',
  'illustration',
  'photography',
  'vector',
])

export type GraphicalStyle = Schema.Schema.Type<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = Schema.Literals(['include', 'exclude'])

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
])

export type ImageDetailFieldValues = Schema.Schema.Type<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = Schema.Literals([
  'horizontal',
  'vertical',
  'square',
  'panoramic_horizontal',
  'panoramic_vertical',
])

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
).check(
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

export type ImageSearchItem = Schema.Schema.Type<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(ImageSearchItemSchema))),
    related_searches: Schema.optionalKey(Schema.NullOr(Schema.Array(RelatedSearchSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['images', 'related_searches', 'result_count'].includes(key)),
  ),
)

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
])

export type ImageTechniquesFilterType = Schema.Schema.Type<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = Schema.StructWithRest(
  Schema.Struct({
    images: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    images_not_found: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['images', 'images_not_found'].includes(key)),
  ),
)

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
])

export type ImagesFieldValues = Schema.Schema.Type<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = Schema.Literals(['rightsmanaged', 'royaltyfree'])

export type LicenseModelImageRequest = Schema.Schema.Type<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = Schema.Literals(['rightsready', 'royaltyfree'])

export type LicenseModelVideoRequest = Schema.Schema.Type<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = Schema.Literals([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
])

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['ExceptionMessage', 'LogLevel', 'Message', 'Time'].includes(key),
    ),
  ),
)

export type MemcachedLogEntry = Schema.Schema.Type<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = Schema.Literals(['none', 'one', 'two', 'group'])

export type NumberOfPeopleFilterType = Schema.Schema.Type<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = Schema.StructWithRest(
  Schema.Struct({
    licensee_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    ordered_by: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    purchase_order_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['licensee_name', 'ordered_by', 'project_title', 'purchase_order_number'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['assets', 'end_client', 'id', 'invoice_number', 'notes', 'order_date'].includes(key),
    ),
  ),
)

export type OrderDetail = Schema.Schema.Type<typeof OrderDetailSchema>

export const OverageDetailsSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    overages_reached: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    remaining: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['count', 'limit', 'overages_reached', 'remaining'].includes(key),
    ),
  ),
)

export type OverageDetails = Schema.Schema.Type<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = Schema.StructWithRest(
  Schema.Struct({
    download_notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    project_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['download_notes', 'project_code'].includes(key)),
  ),
)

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
).check(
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

export type PreviousAssetPurchase = Schema.Schema.Type<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_purchases: Schema.optionalKey(
      Schema.NullOr(Schema.Array(PreviousAssetPurchaseSchema)),
    ),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['previous_purchases', 'result_count'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['date_purchased', 'image_id', 'license_model', 'order_id', 'thumb_uri'].includes(key),
    ),
  ),
)

export type PreviousPurchase = Schema.Schema.Type<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = Schema.StructWithRest(
  Schema.Struct({
    previous_purchases: Schema.optionalKey(Schema.NullOr(Schema.Array(PreviousPurchaseSchema))),
    result_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['previous_purchases', 'result_count'].includes(key)),
  ),
)

export type PreviousPurchases = Schema.Schema.Type<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = Schema.Literals(['active', 'inactive'])

export type ProductStatus = Schema.Schema.Type<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = Schema.Literals([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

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
).check(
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

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductFieldValuesSchema = Schema.Literal('download_requirements')

export type ProductFieldValues = Schema.Schema.Type<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = Schema.Literals(['all', 'active', 'inactive'])

export type ProductStatusRequest = Schema.Schema.Type<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = Schema.Literals([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeForDownloads = Schema.Schema.Type<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = Schema.StructWithRest(
  Schema.Struct({ products: Schema.optionalKey(Schema.NullOr(Schema.Array(ProductSchema))) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['products'].includes(key))))

export type ProductsResult = Schema.Schema.Type<typeof ProductsResultSchema>

export const ReleaseStatusSchema = Schema.Literals(['release_not_important', 'fully_released'])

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
).check(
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

export type SearchByImageResourceResults = Schema.Schema.Type<
  typeof SearchByImageResourceResultsSchema
>

export const SearchFileTypeSchema = Schema.Literals(['eps', 'jpg'])

export type SearchFileType = Schema.Schema.Type<typeof SearchFileTypeSchema>

export const SelfResultSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'id', 'name'].includes(key)),
  ),
)

export type SelfResult = Schema.Schema.Type<typeof SelfResultSchema>

export const SortOrderSchema = Schema.Literals([
  'best_match',
  'most_popular',
  'newest',
  'oldest',
  'random',
])

export type SortOrder = Schema.Schema.Type<typeof SortOrderSchema>

export const TeeShirtSizeSchema = Schema.Literals([
  'x_small',
  'small',
  'medium',
  'large',
  'x_large',
  'xx_large',
  'vector',
])

export type TeeShirtSize = Schema.Schema.Type<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = Schema.StructWithRest(
  Schema.Struct({
    country_code: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['country_code', 'description', 'type'].includes(key)),
  ),
)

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
])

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
])

export type VideoDetailFieldValues = Schema.Schema.Type<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = Schema.Literals(['sd', 'hd', '4k', 'hd_web'])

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
])

export type VideoFrameRates = Schema.Schema.Type<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = Schema.Literals(['horizontal', 'vertical'])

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
])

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

export const getV3AffiliatesSearchImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      phrase: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Search images using a search phrase.',
        }),
      ),
      style: Schema.optionalKey(AffiliateSearchStyleSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AffiliateImageSearchResponseSchema),
})

export const getV3AffiliatesSearchVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ phrase: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AffiliateVideoSearchResponseSchema),
})

export const getV3ArtistsImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artist_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Name of artist for desired images' }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ArtistsImageSearchFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default page is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3ArtistsVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artist_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Name of artist for desired images' }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ArtistsVideoSearchFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default page is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
        .annotate({
          description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const putV3AssetChangesChangeSetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
          }),
      ),
      batch_size: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetChangesSchema),
})

export const deleteV3AssetChangesChangeSetsChangeSetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      'change-set-id': Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({
        description:
          'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
      }),
    }),
  ),
})

export const getV3AssetChangesChannelsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)),
})

export const postV3AssetLicensingAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      assetId: Schema.NullOr(Schema.String).annotate({
        description: 'Getty Images assetId - examples 520621493, 112301284',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AcquireAssetLicensesRequestSchema),
  response: Schema.toStandardSchemaV1(AssetLicensingResponseSchema),
})

export const getV3AssetManagementAssetsSendEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      last_offset: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
        }),
      ),
      event_count: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            'Specifies the number of events to return. Default is 50, maximum value is 100.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetSendEventsResponseSchema),
})

export const getV3BoardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Request results starting at a page number (default is 1).' }),
      board_relationship: Schema.optionalKey(BoardRelationshipSchema),
      sort_order: Schema.optionalKey(BoardSortOrderSchema),
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description: 'Request number of boards to return in each page. (default is 30).',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoardListSchema),
})

export const postV3BoardsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BoardInfoSchema),
  response: Schema.toStandardSchemaV1(BoardCreatedSchema),
})

export const getV3BoardsBoardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Retrieve details for a specific board.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoardDetailSchema),
})

export const putV3BoardsBoardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to update.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BoardInfoSchema),
})

export const deleteV3BoardsBoardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to delete.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const putV3BoardsBoardIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to add assets to.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.NullOr(Schema.Array(BoardAssetSchema)).annotate({
      description: 'List assets to add to the board.',
    }),
  ),
  response: Schema.toStandardSchemaV1(AddBoardAssetsResultSchema),
})

export const deleteV3BoardsBoardIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to remove assets from.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({ description: 'List the assets to be removed from the board.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const putV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to add an asset to.',
      }),
      asset_id: Schema.NullOr(Schema.String).annotate({
        description:
          "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const deleteV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to remove an asset from.',
      }),
      asset_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the asset to remove from the board.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3BoardsBoardIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to retrieve comments from.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentsListSchema),
})

export const postV3BoardsBoardIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board to add a comment to.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CommentRequestSchema),
  response: Schema.toStandardSchemaV1(CommentCreatedSchema),
})

export const deleteV3BoardsBoardIdCommentsCommentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      board_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the board containing the comment to delete.',
      }),
      comment_id: Schema.NullOr(Schema.String).annotate({
        description: 'Specify the comment to delete.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3CollectionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionsListSchema),
})

export const getV3CountriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CountriesListSchema),
})

export const getV3CustomersCurrentHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomerInfoResponseSchema),
})

export const getV3DownloadsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_from: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
        }),
      ),
      date_to: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
        }),
      ),
      use_time: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
        }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' }),
      product_type: Schema.optionalKey(ProductTypeForDownloadsSchema),
      company_downloads: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetDownloadsResponseSchema),
})

export const postV3DownloadsImagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({
        description:
          '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      auto_download: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
        }),
      file_type: Schema.optionalKey(DownloadFileTypeSchema),
      height: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
        }),
      ),
      product_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
        }),
      ),
      product_type: Schema.optionalKey(ProductTypeForDownloadsSchema),
      use_team_credits: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === 'null' ? null : input),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        ),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PremiumAccessDownloadDataSchema),
})

export const postV3DownloadsVideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({
        description:
          '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      auto_download: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
        }),
      size: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specifies the size to be downloaded.',
        }),
      ),
      product_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
        }),
      ),
      product_type: Schema.optionalKey(ProductTypeForDownloadsSchema),
      use_team_credits: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PremiumAccessDownloadDataSchema),
})

export const getV3EventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({ description: 'A comma separated list of event ids.' }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EventDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'A comma separated list of fields to return in the response.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3EventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'An event id.' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EventDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'A comma separated list of fields to return in the response.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3ImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImageDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImagesDetailResultsSchema),
})

export const getV3ImagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({
        description: 'An image id. For more than one image please use the /v3/images endpoint.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImageDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImagesDetailResultsSchema),
})

export const getV3ImagesIdDownloadhistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.NullOr(Schema.String).annotate({ description: 'An image id.' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_downloads: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetDownloadHistoryResultsSchema),
})

export const getV3ImagesIdSameSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({ description: 'Identifies an existing image' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImagesFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageSearchItemSearchResultsSchema),
})

export const getV3ImagesIdSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({ description: 'Identifies an existing image' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImagesFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageSearchItemSearchResultsSchema),
})

export const getV3OrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'An order id.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderDetailSchema),
})

export const getV3ProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ProductFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Comma separated list of fields. Allows product download requirements to be returned.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductsResultSchema),
})

export const getV3PurchasedAssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date_to: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(75)))
        .annotate({ description: 'Specifies page size. Default is 75, maximum page_size is 100.' }),
      date_from: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        }),
      ),
      company_purchases: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PreviousAssetPurchasesSchema),
})

export const putV3SearchByImageUploadsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'file-name': Schema.NullOr(Schema.String).annotate({ description: '' }) }),
  ),
})

export const getV3SearchEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      editorial_segment: Schema.optionalKey(EditorialSegmentContractSchema),
      date_from: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        }),
      ),
      date_to: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EventFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description: "Specifies fields to return. Default set is 'id','name','start_date'.",
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({
          description: 'Request results starting at a page number (default is 1, maximum is 50).',
        }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description:
            'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
        }),
      phrase: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({ description: 'Filters to events related to this phrase' }),
      sort_order: Schema.optionalKey(EventSearchSortOrderSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventsSearchResultSchema),
})

export const getV3SearchImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      age_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(AgeOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on the age of individuals in an image.' }),
      ),
      artists: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Search for images by specific artists (free-text, comma-separated list of artists).',
        }),
      ),
      collection_codes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
        }),
      ),
      collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
        }),
      ),
      compositions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CompositionsFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on image composition.' }),
      ),
      download_product: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
      ),
      embed_content_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Restrict search results to embeddable images. The default is false.',
        }),
      event_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on specific events' }),
      ),
      ethnicity: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EthnicityFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({
          description: 'Filter search results based on the ethnicity of individuals in an image.',
        }),
      ),
      exclude_nudity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Excludes images containing nudity. The default is false.' }),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImagesFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({ description: "Specifies fields to return. Defaults to 'summary_set'." }),
      ),
      file_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(SearchFileTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only images having a specific file type.' }),
      ),
      graphical_styles: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(GraphicalStyleSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on graphical style of the image.' }),
      ),
      graphical_styles_filter_type: Schema.optionalKey(GraphicalStylesFilterTypeSchema),
      include_related_searches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Specifies whether or not to include related searches in the response. The default is false.',
        }),
      keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
      ),
      minimum_size: Schema.optionalKey(TeeShirtSizeSchema),
      number_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(NumberOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on the number of people in the image.' }),
      ),
      orientations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImageOrientationRequestSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only images with selected aspect ratios.' }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Request results starting at a page number (default is 1).' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description:
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        }),
      phrase: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Search images using a search phrase.',
        }),
      ),
      sort_order: Schema.optionalKey(BlendedImageSortOrderSchema),
      specific_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only images associated with specific people (using a comma-delimited list).',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageSearchItemSearchResultsSchema),
})

export const getV3SearchImagesCreativeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      age_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(AgeOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on the age of individuals in an image.' }),
      ),
      artists: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Search for images by specific artists (free-text, comma-separated list of artists).',
        }),
      ),
      collection_codes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
        }),
      ),
      collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
        }),
      ),
      compositions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CompositionsFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on image composition.' }),
      ),
      download_product: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
      ),
      embed_content_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Restrict search results to embeddable images. The default is false.',
        }),
      ethnicity: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EthnicityFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({
          description: 'Filter search results based on the ethnicity of individuals in an image.',
        }),
      ),
      exclude_keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
        }),
      ),
      exclude_nudity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Excludes images containing nudity. The default is false.' }),
      exclude_editorial_use_only: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreativeImagesFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        }),
      ),
      file_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(SearchFileTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only images having a specific file type.' }),
      ),
      graphical_styles: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(GraphicalStyleSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on graphical style of the image.' }),
      ),
      graphical_styles_filter_type: Schema.optionalKey(GraphicalStylesFilterTypeSchema),
      include_related_searches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Specifies whether or not to include related searches in the response. The default is false.',
        }),
      keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
      ),
      minimum_size: Schema.optionalKey(TeeShirtSizeSchema),
      number_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(NumberOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on the number of people in the image.' }),
      ),
      orientations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImageOrientationRequestSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only images with selected aspect ratios.' }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Request results starting at a page number (default is 1).' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description:
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        }),
      phrase: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({ description: 'Search images using a search phrase.' }),
      safe_search: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
        }),
      sort_order: Schema.optionalKey(CreativeImageSortOrderSchema),
      facet_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreateImageSearchFacetsFieldsSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        }),
      ),
      include_facets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies whether or not to include facets in the result set. Default is "false".',
        }),
      ),
      facet_max_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeImageSearchResultsSchema),
})

export const getV3SearchImagesCreativeByImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specifies the Getty image id to use in the search.',
        }),
      ),
      exclude_editorial_use_only: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
        }),
      ),
      facet_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreateImageSearchFacetsFieldsSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
        }),
      ),
      facet_max_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        }),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreativeImagesFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        }),
      ),
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specifies the location of the image to use in the search.',
        }),
      ),
      include_facets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies whether or not to include facets in the result set. Default is "false".',
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Request results starting at a page number (default is 1).' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description:
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        }),
      product_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchByImageResourceResultsSchema),
})

export const getV3SearchImagesEditorialHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      age_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(AgeOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on the age of individuals in an image.' }),
      ),
      artists: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Search for images by specific artists (free-text, comma-separated list of artists).',
        }),
      ),
      collection_codes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
        }),
      ),
      collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
      compositions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CompositionsFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on image composition.' }),
      ),
      date_from: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
        }),
      ),
      date_to: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
        }),
      ),
      download_product: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
      ),
      editorial_segments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EditorialSegmentContractSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only events with a matching editorial segment.' }),
      ),
      embed_content_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description: 'Restrict search results to embeddable images. The default is false.',
        }),
      ethnicity: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EthnicityFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({
          description: 'Filter search results based on the ethnicity of individuals in an image.',
        }),
      ),
      event_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on specific events' }),
      ),
      exclude_keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EditorialImagesFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        }),
      ),
      file_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(SearchFileTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only images having a specific file type.' }),
      ),
      graphical_styles: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EditorialGraphicalStyleSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on graphical style of the image.' }),
      ),
      graphical_styles_filter_type: Schema.optionalKey(GraphicalStylesFilterTypeSchema),
      include_related_searches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Specifies whether or not to include related searches in the response. The default is false.',
        }),
      keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
      ),
      minimum_size: Schema.optionalKey(TeeShirtSizeSchema),
      number_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(NumberOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on the number of people in the image.' }),
      ),
      orientations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImageOrientationRequestSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only images with selected aspect ratios.' }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Request results starting at a page number (default is 1).' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description:
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        }),
      phrase: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Search images using a search phrase.',
        }),
      ),
      sort_order: Schema.optionalKey(SortOrderSchema),
      specific_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only images associated with specific people (using a comma-delimited list).',
        }),
      ),
      minimum_quality_rank: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
        }),
      ),
      facet_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EditorialImageSearchFacetsFieldsSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        }),
      ),
      include_facets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies whether or not to include facets in the result set. Default is "false".',
        }),
      ),
      facet_max_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialImageSearchResultsSchema),
})

export const getV3SearchVideosCreativeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      age_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(AgeOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({
          description: 'Provides filtering according to the age of individuals in a video.',
        }),
      ),
      artists: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Search for videos by specific artists (free-text, comma-separated list of artists).',
        }),
      ),
      aspect_ratios: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoAspectRatioFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Search for videos by specific aspect ratios.' }),
      ),
      collection_codes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({ description: 'Provides filtering by collection code.' }),
      ),
      collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
      compositions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CompositionsFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on video composition.' }),
      ),
      download_product: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
      ),
      exclude_nudity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ description: 'Excludes videos containing nudity. The default is false.' }),
      exclude_editorial_use_only: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
        }),
      ),
      exclude_keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreativeVideosFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        }),
      ),
      format_available: Schema.optionalKey(VideoFormatsRequestSchema),
      frame_rates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoFrameRatesSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Provides filtering by video frame rate (frames/second).' }),
      ),
      image_techniques: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImageTechniquesFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on image technique.' }),
      ),
      include_related_searches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Specifies whether or not to include related searches in the response. The default is false.',
        }),
      keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
      ),
      license_models: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(LicenseModelVideoRequestSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Specifies the video licensing model(s).' }),
      ),
      orientations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoOrientationRequestSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only videos with selected orientations.' }),
      ),
      min_clip_length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description: 'Provides filtering by minimum length of video clip, in seconds',
        }),
      max_clip_length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ description: 'Provides filtering by maximum length of video, in seconds' }),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' }),
      phrase: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({ description: 'Free-text search query.' }),
      safe_search: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
        }),
      sort_order: Schema.optionalKey(CreativeVideoSortOrderSchema),
      release_status: Schema.optionalKey(ReleaseStatusSchema),
      facet_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreateVideoSearchFacetsFieldsSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        }),
      ),
      facet_max_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        }),
      include_facets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies whether or not to include facets in the result set. Default is "false".',
        }),
      ),
      viewpoints: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ViewpointsFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on viewpoint.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeVideoSearchResultsSchema),
})

export const getV3SearchVideosCreativeByImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specifies the Getty video id to use in the search.',
        }),
      ),
      exclude_editorial_use_only: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
        }),
      ),
      facet_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreateVideoSearchFacetsFieldsSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
        }),
      ),
      facet_max_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        }),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CreativeVideosFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        }),
      ),
      image_url: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Specifies the location of the image to use in the search.',
        }),
      ),
      include_facets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies whether or not to include facets in the result set. Default is "false".',
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Request results starting at a page number (default is 1).' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({
          description:
            'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        }),
      product_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreativeVideoSearchResultsSchema),
})

export const getV3SearchVideosEditorialHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      age_of_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(AgeOfPeopleFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({
          description: 'Provides filtering according to the age of individuals in a video.',
        }),
      ),
      artists: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Search for videos by specific artists (free-text, comma-separated list of artists).',
        }),
      ),
      aspect_ratios: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoAspectRatioFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Search for videos by specific aspect ratios.' }),
      ),
      collection_codes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({ description: 'Provides filtering by collection code.' }),
      ),
      collections_filter_type: Schema.optionalKey(CollectionsFilterTypeSchema),
      compositions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(CompositionsFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on video composition.' }),
      ),
      download_product: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        }),
      ),
      editorial_video_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EditorialVideoTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Allows filtering by types of video.' }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EditorialVideosFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        }),
      ),
      format_available: Schema.optionalKey(VideoFormatsRequestSchema),
      frame_rates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoFrameRatesSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Provides filtering by video frame rate (frames/second).' }),
      ),
      image_techniques: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ImageTechniquesFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on image technique.' }),
      ),
      include_related_searches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({
          description:
            'Specifies whether or not to include related searches in the response. The default is false.',
        }),
      keyword_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
        }),
      ),
      min_clip_length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description: 'Provides filtering by minimum length of video clip, in seconds',
        }),
      max_clip_length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description: 'Provides filtering by maximum length of video clip, in seconds',
        }),
      orientations: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoOrientationRequestSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Return only videos with selected orientations.' }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' }),
      phrase: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('')))
        .annotate({ description: 'Free-text search query.' }),
      sort_order: Schema.optionalKey(SortOrderSchema),
      specific_people: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({ description: "Allows filtering by specific peoples' names." }),
      ),
      release_status: Schema.optionalKey(ReleaseStatusSchema),
      facet_fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(EditorialVideoSearchFacetsFieldsSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        }),
      ),
      include_facets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies whether or not to include facets in the result set. Default is "false".',
        }),
      ),
      facet_max_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
        .annotate({
          description: 'Specifies the maximum number of facets to return per type. Default is 300.',
        }),
      viewpoints: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ViewpointsFilterTypeSchema)),
              ),
            ),
          ),
        ).annotate({ description: 'Filter based on viewpoint.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
      'gi-country-code': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialVideoSearchResultsSchema),
})

export const putV3UsageBatchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({
        description: 'Specifies a unique batch transaction id to identify the report.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReportUsageBatchRequestSchema),
  response: Schema.toStandardSchemaV1(ReportUsageBatchResponseSchema),
})

export const getV3VideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ),
          ),
        ).annotate({
          description:
            'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3VideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({
        description: 'A video id. For more than one video please use the /v3/video endpoint.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(VideoDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3VideosIdDownloadhistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.NullOr(Schema.String).annotate({ description: 'A video id.' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      company_downloads: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
          }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetDownloadHistoryResultsSchema),
})

export const getV3VideosIdSameSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.NullOr(Schema.String).annotate({ description: 'Identifies an existing video' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(AssociatedVideoDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})

export const getV3VideosIdSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.NullOr(Schema.String).annotate({ description: 'A video id.' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(AssociatedVideoDetailFieldValuesSchema)),
              ),
            ),
          ),
        ).annotate({
          description:
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        }),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ description: 'Identifies page to return. Default is 1.' }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
        .annotate({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'accept-language': Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        }),
      ),
    }),
  ),
})
