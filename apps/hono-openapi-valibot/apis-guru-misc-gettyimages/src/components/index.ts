import * as v from 'valibot'

export const ExtendedLicensesSchema = v.pipe(
  v.picklist(['multiseat', 'unlimited', 'resale', 'indemnification']),
  v.metadata({ ref: 'ExtendedLicenses' }),
)

export type ExtendedLicenses = v.InferOutput<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = v.pipe(
  v.strictObject({
    extended_licenses: v.array(ExtendedLicensesSchema),
    use_team_credits: v.optional(v.pipe(v.boolean(), v.description('Defaults to false.'))),
  }),
  v.metadata({ ref: 'AcquireAssetLicensesRequest' }),
)

export type AcquireAssetLicensesRequest = v.InferOutput<typeof AcquireAssetLicensesRequestSchema>

export const BoardAssetSchema = v.pipe(
  v.strictObject({ asset_id: v.string() }),
  v.metadata({ ref: 'BoardAsset' }),
)

export type BoardAsset = v.InferOutput<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      assets_added: v.nullable(v.array(BoardAssetSchema)),
      assets_not_added: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'AddBoardAssetsResult' }),
)

export type AddBoardAssetsResult = v.InferOutput<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = v.pipe(
  v.partial(
    v.strictObject({
      large: v.nullable(v.string()),
      large_height: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      large_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      medium: v.nullable(v.string()),
      medium_height: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      medium_width: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      small: v.nullable(v.string()),
      small_height: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      small_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'AffiliateImageUrls' }),
)

export type AffiliateImageUrls = v.InferOutput<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = v.pipe(
  v.partial(
    v.strictObject({
      caption: v.nullable(v.string()),
      destination_url: v.nullable(v.string()),
      id: v.nullable(v.string()),
      preview_urls: AffiliateImageUrlsSchema,
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AffiliateImage' }),
)

export type AffiliateImage = v.InferOutput<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = v.pipe(
  v.partial(v.strictObject({ phrase: v.nullable(v.string()) })),
  v.metadata({ ref: 'AutoCorrections' }),
)

export type AutoCorrections = v.InferOutput<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      auto_corrections: AutoCorrectionsSchema,
      images: v.nullable(v.array(AffiliateImageSchema)),
    }),
  ),
  v.metadata({ ref: 'AffiliateImageSearchResponse' }),
)

export type AffiliateImageSearchResponse = v.InferOutput<typeof AffiliateImageSearchResponseSchema>

export const AffiliateSearchStyleSchema = v.pipe(
  v.pipe(
    v.picklist(['photography', 'vector']),
    v.description('Specifies the graphical style of images desired.'),
  ),
  v.metadata({ ref: 'AffiliateSearchStyle' }),
)

export type AffiliateSearchStyle = v.InferOutput<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = v.pipe(
  v.partial(
    v.strictObject({
      large_motion: v.nullable(v.string()),
      large_still: v.nullable(v.string()),
      medium_still: v.nullable(v.string()),
      small_motion: v.nullable(v.string()),
      small_still: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AffiliateVideoUrls' }),
)

export type AffiliateVideoUrls = v.InferOutput<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = v.pipe(
  v.partial(
    v.strictObject({
      caption: v.nullable(v.string()),
      clip_length: v.nullable(v.string()),
      destination_url: v.nullable(v.string()),
      id: v.nullable(v.string()),
      preview_urls: AffiliateVideoUrlsSchema,
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'AffiliateVideo' }),
)

export type AffiliateVideo = v.InferOutput<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      auto_corrections: AutoCorrectionsSchema,
      videos: v.nullable(v.array(AffiliateVideoSchema)),
    }),
  ),
  v.metadata({ ref: 'AffiliateVideoSearchResponse' }),
)

export type AffiliateVideoSearchResponse = v.InferOutput<typeof AffiliateVideoSearchResponseSchema>

export const AgeOfPeopleFilterTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AgeOfPeopleFilterType' }),
)

export type AgeOfPeopleFilterType = v.InferOutput<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = v.pipe(
  v.partial(
    v.strictObject({
      how_can_i_use_it: v.pipe(
        v.nullable(v.string()),
        v.description('Indicates how the asset can be used'),
      ),
      release_info: v.pipe(v.nullable(v.string()), v.description('Indicates release status')),
      usage_restrictions: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Indicates asset usage restriction, if any'),
      ),
    }),
  ),
  v.metadata({ ref: 'AllowedUse' }),
)

export type AllowedUse = v.InferOutput<typeof AllowedUseSchema>

export const ArtistSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()) })),
  v.metadata({ ref: 'Artist' }),
)

export type Artist = v.InferOutput<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ArtistsImageSearchFieldValues' }),
)

export type ArtistsImageSearchFieldValues = v.InferOutput<
  typeof ArtistsImageSearchFieldValuesSchema
>

export const ArtistsVideoSearchFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ArtistsVideoSearchFieldValues' }),
)

export type ArtistsVideoSearchFieldValues = v.InferOutput<
  typeof ArtistsVideoSearchFieldValuesSchema
>

export const DisplaySizeSchema = v.pipe(
  v.partial(v.strictObject({ name: v.nullable(v.string()), uri: v.nullable(v.string()) })),
  v.metadata({ ref: 'DisplaySize' }),
)

export type DisplaySize = v.InferOutput<typeof DisplaySizeSchema>

export const AssetSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_type: v.nullable(v.string()),
      date_added: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display_sizes: v.nullable(v.array(DisplaySizeSchema)),
      id: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Asset' }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const ChangedAssetDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_changed_utc_datetime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Contains the date of the asset change.'),
      ),
      asset_lifecycle: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
        ),
      ),
      asset_type: v.pipe(
        v.nullable(v.string()),
        v.description('Contains the type of asset this asset change is (i.e. "Image").'),
      ),
      id: v.pipe(v.nullable(v.string()), v.description('Contains the Id for the asset change.')),
      uri: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Contains the asset download URL for assets with an AssetLifecycle of "New."',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ChangedAssetDetail' }),
)

export type ChangedAssetDetail = v.InferOutput<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = v.pipe(
  v.partial(
    v.strictObject({
      change_set_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
        ),
      ),
      changed_assets: v.pipe(
        v.nullable(v.array(ChangedAssetDetailSchema)),
        v.description('Contains a list of ChangedAssetList results for the query.'),
      ),
    }),
  ),
  v.metadata({ ref: 'AssetChanges' }),
)

export type AssetChanges = v.InferOutput<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = v.pipe(
  v.partial(v.strictObject({ downloads: v.nullable(v.any()), id: v.nullable(v.string()) })),
  v.metadata({ ref: 'AssetDownloadHistoryResults' }),
)

export type AssetDownloadHistoryResults = v.InferOutput<typeof AssetDownloadHistoryResultsSchema>

export const AssetEventSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_id: v.nullable(v.string()),
      email_address: v.nullable(v.string()),
      timestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AssetEvent' }),
)

export type AssetEvent = v.InferOutput<typeof AssetEventSchema>

export const AssetFamilySchema = v.pipe(
  v.picklist(['NotSet', 'Editorial', 'Creative', 'Both']),
  v.metadata({ ref: 'AssetFamily' }),
)

export type AssetFamily = v.InferOutput<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = v.pipe(
  v.partial(v.strictObject({ id: v.nullable(v.string()) })),
  v.metadata({ ref: 'AssetIdFromOrder' }),
)

export type AssetIdFromOrder = v.InferOutput<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = v.pipe(
  v.picklist(['Standard', 'Multiseat', 'Unlimited', 'Resale', 'Indemnification']),
  v.metadata({ ref: 'AssetLicenseName' }),
)

export type AssetLicenseName = v.InferOutput<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      acquired_licenses: v.nullable(v.array(ExtendedLicensesSchema)),
      credits_used: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'AssetLicensingResponse' }),
)

export type AssetLicensingResponse = v.InferOutput<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = v.pipe(
  v.picklist(['NotSet', 'Image', 'Film', 'Music']),
  v.metadata({ ref: 'AssetType' }),
)

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AssociatedVideoDetailFieldValues' }),
)

export type AssociatedVideoDetailFieldValues = v.InferOutput<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = v.pipe(
  v.picklist(['best_match', 'most_popular', 'newest', 'random']),
  v.metadata({ ref: 'BlendedImageSortOrder' }),
)

export type BlendedImageSortOrder = v.InferOutput<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = v.pipe(
  v.partial(
    v.strictObject({
      aspect_ratio: v.nullable(v.string()),
      is_watermarked: v.boolean(),
      name: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'VideoSearchItemDisplaySize' }),
)

export type VideoSearchItemDisplaySize = v.InferOutput<typeof VideoSearchItemDisplaySizeSchema>

export const IStockLicenseSchema = v.pipe(
  v.partial(
    v.strictObject({
      credits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      license_type: AssetLicenseNameSchema,
    }),
  ),
  v.metadata({ ref: 'IStockLicense' }),
)

export type IStockLicense = v.InferOutput<typeof IStockLicenseSchema>

export const KeywordSchema = v.pipe(
  v.partial(
    v.strictObject({
      entity_types: v.nullable(v.array(v.string())),
      entity_uris: v.nullable(v.array(v.string())),
      keyword_id: v.nullable(v.string()),
      relevance: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      text: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Keyword' }),
)

export type Keyword = v.InferOutput<typeof KeywordSchema>

export const DownloadSchema = v.pipe(
  v.partial(
    v.strictObject({
      agreement_name: v.nullable(v.string()),
      product_id: v.nullable(v.string()),
      product_type: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Download' }),
)

export type Download = v.InferOutput<typeof DownloadSchema>

export const ReferralDestinationSchema = v.pipe(
  v.partial(v.strictObject({ site_name: v.nullable(v.string()), uri: v.nullable(v.string()) })),
  v.metadata({ ref: 'ReferralDestination' }),
)

export type ReferralDestination = v.InferOutput<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_use: AllowedUseSchema,
      artist: v.nullable(v.string()),
      asset_family: v.nullable(v.string()),
      caption: v.nullable(v.string()),
      clip_length: v.nullable(v.string()),
      collection_code: v.nullable(v.string()),
      collection_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      collection_name: v.nullable(v.string()),
      color_type: v.nullable(v.string()),
      copyright: v.nullable(v.string()),
      date_created: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display_sizes: v.nullable(v.array(VideoSearchItemDisplaySizeSchema)),
      download_product: v.nullable(v.string()),
      era: v.nullable(v.string()),
      event_ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      id: v.nullable(v.string()),
      istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
      keywords: v.nullable(v.array(KeywordSchema)),
      largest_downloads: v.nullable(v.array(DownloadSchema)),
      license_model: v.nullable(v.string()),
      mastered_to: v.nullable(v.string()),
      originally_shot_on: v.nullable(v.string()),
      product_types: v.nullable(v.array(v.string())),
      referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
      shot_speed: v.nullable(v.string()),
      source: v.nullable(v.string()),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BlendedVideoSearchItem' }),
)

export type BlendedVideoSearchItem = v.InferOutput<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Entertainment' }),
)

export type Entertainment = v.InferOutput<typeof EntertainmentSchema>

export const FacetEventSchema = v.pipe(
  v.partial(
    v.strictObject({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'FacetEvent' }),
)

export type FacetEvent = v.InferOutput<typeof FacetEventSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const SpecificPeopleSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SpecificPeople' }),
)

export type SpecificPeople = v.InferOutput<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      artists: v.nullable(v.array(ArtistSchema)),
      entertainment: v.nullable(v.array(EntertainmentSchema)),
      events: v.nullable(v.array(FacetEventSchema)),
      locations: v.nullable(v.array(LocationSchema)),
      specific_people: v.nullable(v.array(SpecificPeopleSchema)),
    }),
  ),
  v.metadata({ ref: 'SearchFacetsResponse' }),
)

export type SearchFacetsResponse = v.InferOutput<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = v.pipe(
  v.partial(v.strictObject({ phrase: v.nullable(v.string()), url: v.nullable(v.string()) })),
  v.metadata({ ref: 'RelatedSearch' }),
)

export type RelatedSearch = v.InferOutput<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      facets: SearchFacetsResponseSchema,
      related_searches: v.nullable(v.array(RelatedSearchSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      videos: v.nullable(v.array(BlendedVideoSearchItemSchema)),
    }),
  ),
  v.metadata({ ref: 'BlendedVideoSearchResults' }),
)

export type BlendedVideoSearchResults = v.InferOutput<typeof BlendedVideoSearchResultsSchema>

export const BlendedVideosFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'BlendedVideosFieldValues' }),
)

export type BlendedVideosFieldValues = v.InferOutput<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = v.pipe(
  v.partial(v.strictObject({ can_add_comment: v.boolean() })),
  v.metadata({ ref: 'BoardCommentPermissions' }),
)

export type BoardCommentPermissions = v.InferOutput<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = v.pipe(
  v.partial(v.strictObject({ id: v.nullable(v.string()) })),
  v.metadata({ ref: 'BoardCreated' }),
)

export type BoardCreated = v.InferOutput<typeof BoardCreatedSchema>

export const LinksSchema = v.pipe(
  v.partial(v.strictObject({ invitation: v.nullable(v.string()), share: v.nullable(v.string()) })),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const BoardPermissionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      can_add_assets: v.boolean(),
      can_delete_board: v.boolean(),
      can_invite_to_board: v.boolean(),
      can_remove_assets: v.boolean(),
      can_update_description: v.boolean(),
      can_update_name: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'BoardPermissions' }),
)

export type BoardPermissions = v.InferOutput<typeof BoardPermissionsSchema>

export const BoardDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      assets: v.nullable(v.array(AssetSchema)),
      comment_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      date_created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_last_updated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      description: v.nullable(v.string()),
      id: v.nullable(v.string()),
      links: LinksSchema,
      name: v.nullable(v.string()),
      permissions: BoardPermissionsSchema,
    }),
  ),
  v.metadata({ ref: 'BoardDetail' }),
)

export type BoardDetail = v.InferOutput<typeof BoardDetailSchema>

export const BoardInfoSchema = v.pipe(
  v.strictObject({ description: v.optional(v.nullable(v.string())), name: v.string() }),
  v.metadata({ ref: 'BoardInfo' }),
)

export type BoardInfo = v.InferOutput<typeof BoardInfoSchema>

export const BoardListBoardSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      board_relationship: v.nullable(v.string()),
      date_created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_last_updated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      description: v.nullable(v.string()),
      hero_asset: AssetSchema,
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'BoardListBoard' }),
)

export type BoardListBoard = v.InferOutput<typeof BoardListBoardSchema>

export const BoardListSchema = v.pipe(
  v.partial(
    v.strictObject({
      board_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      boards: v.nullable(v.array(BoardListBoardSchema)),
    }),
  ),
  v.metadata({ ref: 'BoardList' }),
)

export type BoardList = v.InferOutput<typeof BoardListSchema>

export const BoardRelationshipSchema = v.pipe(
  v.picklist(['owned', 'invited']),
  v.metadata({ ref: 'BoardRelationship' }),
)

export type BoardRelationship = v.InferOutput<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = v.pipe(
  v.picklist([
    'date_last_updated_descending',
    'date_last_updated_ascending',
    'name_ascending',
    'name_decending',
  ]),
  v.metadata({ ref: 'BoardSortOrder' }),
)

export type BoardSortOrder = v.InferOutput<typeof BoardSortOrderSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.strictObject({
      AssetChangeType: v.nullable(v.string()),
      AssetFamily: AssetFamilySchema,
      AssetType: AssetTypeSchema,
      ChannelId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      CreateDateUtc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Metadata: v.nullable(v.string()),
      NotificationCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      OldestChangeNotificationDateUtc: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CollaboratorSchema = v.pipe(
  v.partial(
    v.strictObject({ first_name: v.nullable(v.string()), last_name: v.nullable(v.string()) }),
  ),
  v.metadata({ ref: 'Collaborator' }),
)

export type Collaborator = v.InferOutput<typeof CollaboratorSchema>

export const CollectionSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_family: v.nullable(v.string()),
      code: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      license_model: v.nullable(v.string()),
      name: v.nullable(v.string()),
      product_types: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'Collection' }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = v.pipe(
  v.picklist(['include', 'exclude']),
  v.metadata({ ref: 'CollectionsFilterType' }),
)

export type CollectionsFilterType = v.InferOutput<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = v.pipe(
  v.partial(v.strictObject({ collections: v.nullable(v.array(CollectionSchema)) })),
  v.metadata({ ref: 'CollectionsList' }),
)

export type CollectionsList = v.InferOutput<typeof CollectionsListSchema>

export const CommentPermissionsSchema = v.pipe(
  v.partial(v.strictObject({ can_delete_comment: v.boolean() })),
  v.metadata({ ref: 'CommentPermissions' }),
)

export type CommentPermissions = v.InferOutput<typeof CommentPermissionsSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.strictObject({
      created_by: CollaboratorSchema,
      date_created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.nullable(v.string()),
      permissions: CommentPermissionsSchema,
      text: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentCreatedSchema = v.pipe(
  v.partial(v.strictObject({ id: v.nullable(v.string()) })),
  v.metadata({ ref: 'CommentCreated' }),
)

export type CommentCreated = v.InferOutput<typeof CommentCreatedSchema>

export const CommentRequestSchema = v.pipe(
  v.partial(v.strictObject({ text: v.nullable(v.string()) })),
  v.metadata({ ref: 'CommentRequest' }),
)

export type CommentRequest = v.InferOutput<typeof CommentRequestSchema>

export const CommentsListSchema = v.pipe(
  v.partial(
    v.strictObject({
      comments: v.nullable(v.array(CommentSchema)),
      permissions: BoardCommentPermissionsSchema,
    }),
  ),
  v.metadata({ ref: 'CommentsList' }),
)

export type CommentsList = v.InferOutput<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CompositionsFilterType' }),
)

export type CompositionsFilterType = v.InferOutput<typeof CompositionsFilterTypeSchema>

export const ContributorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        display_name: v.pipe(
          v.nullable(v.string()),
          v.description("The contributor's display name"),
        ),
        member_name: v.pipe(v.nullable(v.string()), v.description("The contributor's member name")),
      }),
    ),
    v.description('Contributor information for an image or video'),
  ),
  v.metadata({ ref: 'Contributor' }),
)

export type Contributor = v.InferOutput<typeof ContributorSchema>

export const CountrySchema = v.pipe(
  v.partial(
    v.strictObject({
      iso_alpha_2: v.nullable(v.string()),
      iso_alpha_3: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CountriesListSchema = v.pipe(
  v.partial(v.strictObject({ countries: v.nullable(v.array(CountrySchema)) })),
  v.metadata({ ref: 'CountriesList' }),
)

export type CountriesList = v.InferOutput<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = v.pipe(
  v.picklist(['artists', 'locations']),
  v.metadata({ ref: 'CreateImageSearchFacetsFields' }),
)

export type CreateImageSearchFacetsFields = v.InferOutput<
  typeof CreateImageSearchFacetsFieldsSchema
>

export const CreateVideoSearchFacetsFieldsSchema = v.pipe(
  v.picklist(['artists', 'locations']),
  v.metadata({ ref: 'CreateVideoSearchFacetsFields' }),
)

export type CreateVideoSearchFacetsFields = v.InferOutput<
  typeof CreateVideoSearchFacetsFieldsSchema
>

export const ImageSearchItemDisplaySizeSchema = v.pipe(
  v.partial(
    v.strictObject({
      is_watermarked: v.boolean(),
      name: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ImageSearchItemDisplaySize' }),
)

export type ImageSearchItemDisplaySize = v.InferOutput<typeof ImageSearchItemDisplaySizeSchema>

export const MaxDimensionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'MaxDimensions' }),
)

export type MaxDimensions = v.InferOutput<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_use: AllowedUseSchema,
      alternative_ids: v.nullable(v.record(v.string(), v.string())),
      artist: v.nullable(v.string()),
      asset_family: v.nullable(v.string()),
      call_for_image: v.boolean(),
      caption: v.nullable(v.string()),
      collection_code: v.nullable(v.string()),
      collection_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      collection_name: v.nullable(v.string()),
      color_type: v.nullable(v.string()),
      copyright: v.nullable(v.string()),
      date_camera_shot: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_created: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display_sizes: v.nullable(v.array(ImageSearchItemDisplaySizeSchema)),
      download_product: v.nullable(v.string()),
      graphical_style: v.nullable(v.string()),
      id: v.nullable(v.string()),
      keywords: v.nullable(v.array(KeywordSchema)),
      largest_downloads: v.nullable(v.array(DownloadSchema)),
      license_model: v.nullable(v.string()),
      max_dimensions: MaxDimensionsSchema,
      orientation: v.nullable(v.string()),
      quality_rank: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
      title: v.nullable(v.string()),
      uri_oembed: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ImageSearchItemCreative' }),
)

export type ImageSearchItemCreative = v.InferOutput<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      auto_corrections: AutoCorrectionsSchema,
      images: v.nullable(v.array(ImageSearchItemCreativeSchema)),
      related_searches: v.nullable(v.array(RelatedSearchSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'CreativeImageSearchResults' }),
)

export type CreativeImageSearchResults = v.InferOutput<typeof CreativeImageSearchResultsSchema>

export const CreativeImageSortOrderSchema = v.pipe(
  v.picklist(['best_match', 'most_popular', 'newest', 'random']),
  v.metadata({ ref: 'CreativeImageSortOrder' }),
)

export type CreativeImageSortOrder = v.InferOutput<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CreativeImagesFieldValues' }),
)

export type CreativeImagesFieldValues = v.InferOutput<typeof CreativeImagesFieldValuesSchema>

export const CreativeVideoSearchItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_use: AllowedUseSchema,
      artist: v.nullable(v.string()),
      asset_family: v.nullable(v.string()),
      caption: v.nullable(v.string()),
      clip_length: v.nullable(v.string()),
      collection_code: v.nullable(v.string()),
      collection_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      collection_name: v.nullable(v.string()),
      color_type: v.nullable(v.string()),
      copyright: v.nullable(v.string()),
      date_created: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display_sizes: v.nullable(v.array(VideoSearchItemDisplaySizeSchema)),
      download_product: v.nullable(v.string()),
      era: v.nullable(v.string()),
      event_ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      id: v.nullable(v.string()),
      istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
      keywords: v.nullable(v.array(KeywordSchema)),
      largest_downloads: v.nullable(v.array(DownloadSchema)),
      license_model: v.nullable(v.string()),
      mastered_to: v.nullable(v.string()),
      originally_shot_on: v.nullable(v.string()),
      product_types: v.nullable(v.array(v.string())),
      referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
      shot_speed: v.nullable(v.string()),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CreativeVideoSearchItem' }),
)

export type CreativeVideoSearchItem = v.InferOutput<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      auto_corrections: AutoCorrectionsSchema,
      facets: SearchFacetsResponseSchema,
      related_searches: v.nullable(v.array(RelatedSearchSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      videos: v.nullable(v.array(CreativeVideoSearchItemSchema)),
    }),
  ),
  v.metadata({ ref: 'CreativeVideoSearchResults' }),
)

export type CreativeVideoSearchResults = v.InferOutput<typeof CreativeVideoSearchResultsSchema>

export const CreativeVideoSortOrderSchema = v.pipe(
  v.picklist(['best_match', 'most_popular', 'newest', 'random']),
  v.metadata({ ref: 'CreativeVideoSortOrder' }),
)

export type CreativeVideoSortOrder = v.InferOutput<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'CreativeVideosFieldValues' }),
)

export type CreativeVideosFieldValues = v.InferOutput<typeof CreativeVideosFieldValuesSchema>

export const CuratedSetSchema = v.pipe(
  v.partial(
    v.strictObject({
      assets: v.nullable(v.array(v.string())),
      date_created: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_last_updated: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      description: v.nullable(v.string()),
      hero_image_uri: v.nullable(v.string()),
      keywords: v.nullable(v.array(v.string())),
      set_id: v.nullable(v.string()),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CuratedSet' }),
)

export type CuratedSet = v.InferOutput<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      first_name: v.nullable(v.string()),
      last_name: v.nullable(v.string()),
      middle_name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CustomerInfoResponse' }),
)

export type CustomerInfoResponse = v.InferOutput<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = v.pipe(
  v.partial(
    v.strictObject({
      dpi: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      height: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      width: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'Dimensions' }),
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const DownloadDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      download_notes: v.nullable(v.string()),
      project_code: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'DownloadDetails' }),
)

export type DownloadDetails = v.InferOutput<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = v.pipe(
  v.picklist(['eps', 'jpg']),
  v.metadata({ ref: 'DownloadFileType' }),
)

export type DownloadFileType = v.InferOutput<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = v.pipe(
  v.partial(
    v.strictObject({
      is_note_required: v.boolean(),
      is_project_code_required: v.boolean(),
      project_codes: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'DownloadRequirements' }),
)

export type DownloadRequirements = v.InferOutput<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = v.pipe(
  v.picklist(['photography', 'illustration', 'vector']),
  v.metadata({ ref: 'EditorialGraphicalStyle' }),
)

export type EditorialGraphicalStyle = v.InferOutput<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = v.pipe(
  v.picklist(['artists', 'events', 'locations', 'specific_people']),
  v.metadata({ ref: 'EditorialImageSearchFacetsFields' }),
)

export type EditorialImageSearchFacetsFields = v.InferOutput<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'EditorialSource' }),
)

export type EditorialSource = v.InferOutput<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_use: AllowedUseSchema,
      alternative_ids: v.nullable(v.record(v.string(), v.string())),
      artist: v.nullable(v.string()),
      asset_family: v.nullable(v.string()),
      call_for_image: v.boolean(),
      caption: v.nullable(v.string()),
      collection_code: v.nullable(v.string()),
      collection_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      collection_name: v.nullable(v.string()),
      color_type: v.nullable(v.string()),
      copyright: v.nullable(v.string()),
      date_camera_shot: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_created: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display_sizes: v.nullable(v.array(ImageSearchItemDisplaySizeSchema)),
      download_product: v.nullable(v.string()),
      editorial_segments: v.nullable(v.array(v.string())),
      editorial_source: EditorialSourceSchema,
      event_ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      graphical_style: v.nullable(v.string()),
      id: v.nullable(v.string()),
      keywords: v.nullable(v.array(KeywordSchema)),
      largest_downloads: v.nullable(v.array(DownloadSchema)),
      license_model: v.nullable(v.string()),
      max_dimensions: MaxDimensionsSchema,
      orientation: v.nullable(v.string()),
      people: v.nullable(v.array(v.string())),
      product_types: v.nullable(v.array(v.string())),
      quality_rank: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
      title: v.nullable(v.string()),
      uri_oembed: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ImageSearchItemEditorial' }),
)

export type ImageSearchItemEditorial = v.InferOutput<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      images: v.nullable(v.array(ImageSearchItemEditorialSchema)),
      related_searches: v.nullable(v.array(RelatedSearchSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'EditorialImageSearchResults' }),
)

export type EditorialImageSearchResults = v.InferOutput<typeof EditorialImageSearchResultsSchema>

export const EditorialImagesFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EditorialImagesFieldValues' }),
)

export type EditorialImagesFieldValues = v.InferOutput<typeof EditorialImagesFieldValuesSchema>

export const EditorialSegmentContractSchema = v.pipe(
  v.picklist(['archival', 'entertainment', 'news', 'publicity', 'royalty', 'sport']),
  v.metadata({ ref: 'EditorialSegmentContract' }),
)

export type EditorialSegmentContract = v.InferOutput<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = v.pipe(
  v.picklist(['artists', 'events', 'locations', 'specific_people']),
  v.metadata({ ref: 'EditorialVideoSearchFacetsFields' }),
)

export type EditorialVideoSearchFacetsFields = v.InferOutput<
  typeof EditorialVideoSearchFacetsFieldsSchema
>

export const EditorialVideoSearchItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_use: AllowedUseSchema,
      artist: v.nullable(v.string()),
      asset_family: v.nullable(v.string()),
      caption: v.nullable(v.string()),
      clip_length: v.nullable(v.string()),
      collection_code: v.nullable(v.string()),
      collection_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      collection_name: v.nullable(v.string()),
      color_type: v.nullable(v.string()),
      copyright: v.nullable(v.string()),
      date_created: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display_sizes: v.nullable(v.array(VideoSearchItemDisplaySizeSchema)),
      download_product: v.nullable(v.string()),
      era: v.nullable(v.string()),
      event_ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      id: v.nullable(v.string()),
      istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
      keywords: v.nullable(v.array(KeywordSchema)),
      largest_downloads: v.nullable(v.array(DownloadSchema)),
      license_model: v.nullable(v.string()),
      mastered_to: v.nullable(v.string()),
      originally_shot_on: v.nullable(v.string()),
      product_types: v.nullable(v.array(v.string())),
      referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
      shot_speed: v.nullable(v.string()),
      source: v.nullable(v.string()),
      title: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'EditorialVideoSearchItem' }),
)

export type EditorialVideoSearchItem = v.InferOutput<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      facets: SearchFacetsResponseSchema,
      related_searches: v.nullable(v.array(RelatedSearchSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      videos: v.nullable(v.array(EditorialVideoSearchItemSchema)),
    }),
  ),
  v.metadata({ ref: 'EditorialVideoSearchResults' }),
)

export type EditorialVideoSearchResults = v.InferOutput<typeof EditorialVideoSearchResultsSchema>

export const EditorialVideoTypeSchema = v.pipe(
  v.picklist(['raw', 'produced']),
  v.metadata({ ref: 'EditorialVideoType' }),
)

export type EditorialVideoType = v.InferOutput<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EditorialVideosFieldValues' }),
)

export type EditorialVideosFieldValues = v.InferOutput<typeof EditorialVideosFieldValuesSchema>

export const EthnicityFilterTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EthnicityFilterType' }),
)

export type EthnicityFilterType = v.InferOutput<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = v.pipe(
  v.partial(
    v.strictObject({
      is_watermarked: v.boolean(),
      name: v.nullable(v.string()),
      uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'HeroImageDisplaySize' }),
)

export type HeroImageDisplaySize = v.InferOutput<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = v.pipe(
  v.partial(
    v.strictObject({
      display_sizes: v.nullable(v.array(HeroImageDisplaySizeSchema)),
      id: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'HeroImage' }),
)

export type HeroImage = v.InferOutput<typeof HeroImageSchema>

export const LocationEventSchema = v.pipe(
  v.partial(
    v.strictObject({
      city: v.nullable(v.string()),
      country: v.nullable(v.string()),
      state_province: v.nullable(v.string()),
      venue: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'LocationEvent' }),
)

export type LocationEvent = v.InferOutput<typeof LocationEventSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.strictObject({
      child_event_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      editorial_segments: v.nullable(v.array(v.string())),
      hero_image: HeroImageSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      image_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      location: LocationEventSchema,
      name: v.nullable(v.string()),
      start_date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventDetailFieldValuesSchema = v.pipe(
  v.picklist([
    'id',
    'child_event_count',
    'editorial_segments',
    'hero_image',
    'image_count',
    'location',
    'name',
    'start_date',
    'type',
  ]),
  v.metadata({ ref: 'EventDetailFieldValues' }),
)

export type EventDetailFieldValues = v.InferOutput<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'EventFieldValues' }),
)

export type EventFieldValues = v.InferOutput<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = v.pipe(
  v.picklist(['newest', 'oldest']),
  v.metadata({ ref: 'EventSearchSortOrder' }),
)

export type EventSearchSortOrder = v.InferOutput<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      events: v.nullable(v.array(EventSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'EventsSearchResult' }),
)

export type EventsSearchResult = v.InferOutput<typeof EventsSearchResultSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.strictObject({
      first_name: v.nullable(v.string()),
      last_name: v.nullable(v.string()),
      middle_name: v.nullable(v.string()),
      username: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const HistoricalDownloadSchema = v.pipe(
  v.partial(
    v.strictObject({
      agreement_name: v.nullable(v.string()),
      asset_type: v.nullable(v.string()),
      date_downloaded: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dimensions: DimensionsSchema,
      download_details: DownloadDetailsSchema,
      download_source: v.nullable(v.string()),
      id: v.nullable(v.string()),
      product_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      product_type: v.nullable(v.string()),
      size_name: v.nullable(v.string()),
      thumb_uri: v.nullable(v.string()),
      user: UserSchema,
    }),
  ),
  v.metadata({ ref: 'HistoricalDownload' }),
)

export type HistoricalDownload = v.InferOutput<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      downloads: v.nullable(v.array(HistoricalDownloadSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'GetDownloadsResponse' }),
)

export type GetDownloadsResponse = v.InferOutput<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_send_events: v.nullable(v.array(AssetEventSchema)),
      last_offset: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GetSendEventsResponse' }),
)

export type GetSendEventsResponse = v.InferOutput<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = v.pipe(
  v.picklist(['fine_art', 'illustration', 'photography', 'vector']),
  v.metadata({ ref: 'GraphicalStyle' }),
)

export type GraphicalStyle = v.InferOutput<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = v.pipe(
  v.picklist(['include', 'exclude']),
  v.metadata({ ref: 'GraphicalStylesFilterType' }),
)

export type GraphicalStylesFilterType = v.InferOutput<typeof GraphicalStylesFilterTypeSchema>

export const ImageDetailFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ImageDetailFieldValues' }),
)

export type ImageDetailFieldValues = v.InferOutput<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = v.pipe(
  v.picklist(['horizontal', 'vertical', 'square', 'panoramic_horizontal', 'panoramic_vertical']),
  v.metadata({ ref: 'ImageOrientationRequest' }),
)

export type ImageOrientationRequest = v.InferOutput<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = v.pipe(
  v.partial(
    v.strictObject({
      allowed_use: AllowedUseSchema,
      alternative_ids: v.nullable(v.record(v.string(), v.string())),
      artist: v.nullable(v.string()),
      asset_family: v.nullable(v.string()),
      call_for_image: v.boolean(),
      caption: v.nullable(v.string()),
      collection_code: v.nullable(v.string()),
      collection_id: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      collection_name: v.nullable(v.string()),
      color_type: v.nullable(v.string()),
      copyright: v.nullable(v.string()),
      date_camera_shot: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_created: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display_sizes: v.nullable(v.array(ImageSearchItemDisplaySizeSchema)),
      download_product: v.nullable(v.string()),
      editorial_segments: v.nullable(v.array(v.string())),
      event_ids: v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      graphical_style: v.nullable(v.string()),
      id: v.nullable(v.string()),
      istock_licenses: v.nullable(v.array(IStockLicenseSchema)),
      keywords: v.nullable(v.array(KeywordSchema)),
      largest_downloads: v.nullable(v.array(DownloadSchema)),
      license_model: v.nullable(v.string()),
      max_dimensions: MaxDimensionsSchema,
      orientation: v.nullable(v.string()),
      people: v.nullable(v.array(v.string())),
      product_types: v.nullable(v.array(v.string())),
      quality_rank: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
      title: v.nullable(v.string()),
      uri_oembed: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'ImageSearchItem' }),
)

export type ImageSearchItem = v.InferOutput<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      images: v.nullable(v.array(ImageSearchItemSchema)),
      related_searches: v.nullable(v.array(RelatedSearchSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'ImageSearchItemSearchResults' }),
)

export type ImageSearchItemSearchResults = v.InferOutput<typeof ImageSearchItemSearchResultsSchema>

export const ImageTechniquesFilterTypeSchema = v.pipe(
  v.picklist([
    'realtime',
    'time_lapse',
    'slow_motion',
    'color',
    'black_and_white',
    'animation',
    'selective_focus',
  ]),
  v.metadata({ ref: 'ImageTechniquesFilterType' }),
)

export type ImageTechniquesFilterType = v.InferOutput<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      images: v.nullable(v.any()),
      images_not_found: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({ ref: 'ImagesDetailResults' }),
)

export type ImagesDetailResults = v.InferOutput<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ImagesFieldValues' }),
)

export type ImagesFieldValues = v.InferOutput<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = v.pipe(
  v.picklist(['rightsmanaged', 'royaltyfree']),
  v.metadata({ ref: 'LicenseModelImageRequest' }),
)

export type LicenseModelImageRequest = v.InferOutput<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = v.pipe(
  v.picklist(['rightsready', 'royaltyfree']),
  v.metadata({ ref: 'LicenseModelVideoRequest' }),
)

export type LicenseModelVideoRequest = v.InferOutput<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = v.pipe(
  v.picklist(['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None']),
  v.metadata({ ref: 'LogLevel' }),
)

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = v.pipe(
  v.partial(
    v.strictObject({
      ExceptionMessage: v.nullable(v.string()),
      LogLevel: LogLevelSchema,
      Message: v.nullable(v.string()),
      Time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'MemcachedLogEntry' }),
)

export type MemcachedLogEntry = v.InferOutput<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = v.pipe(
  v.picklist(['none', 'one', 'two', 'group']),
  v.metadata({ ref: 'NumberOfPeopleFilterType' }),
)

export type NumberOfPeopleFilterType = v.InferOutput<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = v.pipe(
  v.partial(
    v.strictObject({
      licensee_name: v.nullable(v.string()),
      ordered_by: v.nullable(v.string()),
      project_title: v.nullable(v.string()),
      purchase_order_number: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'OrderNotes' }),
)

export type OrderNotes = v.InferOutput<typeof OrderNotesSchema>

export const OrderDetailSchema = v.pipe(
  v.partial(
    v.strictObject({
      assets: v.nullable(v.array(AssetIdFromOrderSchema)),
      end_client: v.nullable(v.string()),
      id: v.nullable(v.string()),
      invoice_number: v.nullable(v.string()),
      notes: OrderNotesSchema,
      order_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OrderDetail' }),
)

export type OrderDetail = v.InferOutput<typeof OrderDetailSchema>

export const OverageDetailsSchema = v.pipe(
  v.partial(
    v.strictObject({
      count: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      limit: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      overages_reached: v.nullable(v.boolean()),
      remaining: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  ),
  v.metadata({ ref: 'OverageDetails' }),
)

export type OverageDetails = v.InferOutput<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = v.pipe(
  v.partial(
    v.strictObject({
      download_notes: v.nullable(v.string()),
      project_code: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PremiumAccessDownloadData' }),
)

export type PremiumAccessDownloadData = v.InferOutput<typeof PremiumAccessDownloadDataSchema>

export const PreviousAssetPurchaseSchema = v.pipe(
  v.partial(
    v.strictObject({
      asset_id: v.nullable(v.string()),
      asset_type: v.nullable(v.string()),
      date_purchased: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      download_uri: v.nullable(v.string()),
      file_size_in_bytes: v.nullable(v.string()),
      license_model: v.nullable(v.string()),
      order_id: v.nullable(v.string()),
      purchased_by: v.nullable(v.string()),
      size_name: v.nullable(v.string()),
      thumb_uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PreviousAssetPurchase' }),
)

export type PreviousAssetPurchase = v.InferOutput<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = v.pipe(
  v.partial(
    v.strictObject({
      previous_purchases: v.nullable(v.array(PreviousAssetPurchaseSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'PreviousAssetPurchases' }),
)

export type PreviousAssetPurchases = v.InferOutput<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = v.pipe(
  v.partial(
    v.strictObject({
      date_purchased: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      image_id: v.nullable(v.string()),
      license_model: v.nullable(v.string()),
      order_id: v.nullable(v.string()),
      thumb_uri: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PreviousPurchase' }),
)

export type PreviousPurchase = v.InferOutput<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = v.pipe(
  v.partial(
    v.strictObject({
      previous_purchases: v.nullable(v.array(PreviousPurchaseSchema)),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'PreviousPurchases' }),
)

export type PreviousPurchases = v.InferOutput<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = v.pipe(
  v.picklist(['active', 'inactive']),
  v.metadata({ ref: 'ProductStatus' }),
)

export type ProductStatus = v.InferOutput<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = v.pipe(
  v.picklist([
    'easyaccess',
    'editorialsubscription',
    'imagepack',
    'premiumaccess',
    'royaltyfreesubscription',
    'creditpack',
  ]),
  v.metadata({ ref: 'ProductTypeResponse' }),
)

export type ProductTypeResponse = v.InferOutput<typeof ProductTypeResponseSchema>

export const ProductSchema = v.pipe(
  v.partial(
    v.strictObject({
      agreement_name: v.nullable(v.string()),
      application_website: v.nullable(v.string()),
      credits_remaining: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      download_limit: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      download_limit_duration: v.nullable(v.string()),
      download_limit_reset_utc_date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      download_requirements: DownloadRequirementsSchema,
      downloads_remaining: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      expiration_utc_date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      imagepack_resolution: v.nullable(v.string()),
      name: v.nullable(v.string()),
      overage: OverageDetailsSchema,
      status: ProductStatusSchema,
      team_credits: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      type: ProductTypeResponseSchema,
    }),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductFieldValuesSchema = v.pipe(
  v.literal('download_requirements'),
  v.metadata({ ref: 'ProductFieldValues' }),
)

export type ProductFieldValues = v.InferOutput<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = v.pipe(
  v.picklist(['all', 'active', 'inactive']),
  v.metadata({ ref: 'ProductStatusRequest' }),
)

export type ProductStatusRequest = v.InferOutput<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = v.pipe(
  v.picklist([
    'easyaccess',
    'editorialsubscription',
    'imagepack',
    'premiumaccess',
    'royaltyfreesubscription',
    'creditpack',
  ]),
  v.metadata({ ref: 'ProductTypeForDownloads' }),
)

export type ProductTypeForDownloads = v.InferOutput<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = v.pipe(
  v.partial(v.strictObject({ products: v.nullable(v.array(ProductSchema)) })),
  v.metadata({ ref: 'ProductsResult' }),
)

export type ProductsResult = v.InferOutput<typeof ProductsResultSchema>

export const ReleaseStatusSchema = v.pipe(
  v.picklist(['release_not_important', 'fully_released']),
  v.metadata({ ref: 'ReleaseStatus' }),
)

export type ReleaseStatus = v.InferOutput<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = v.pipe(
  v.partial(
    v.strictObject({
      auto_corrections: AutoCorrectionsSchema,
      facets: SearchFacetsResponseSchema,
      image_fingerprint: v.nullable(v.string()),
      images: v.nullable(v.any()),
      related_searches: v.pipe(
        v.nullable(v.array(RelatedSearchSchema)),
        v.metadata({ deprecated: true }),
      ),
      result_count: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchByImageResourceResults' }),
)

export type SearchByImageResourceResults = v.InferOutput<typeof SearchByImageResourceResultsSchema>

export const SearchFileTypeSchema = v.pipe(
  v.picklist(['eps', 'jpg']),
  v.metadata({ ref: 'SearchFileType' }),
)

export type SearchFileType = v.InferOutput<typeof SearchFileTypeSchema>

export const SelfResultSchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.nullable(v.string()),
      id: v.nullable(v.string()),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SelfResult' }),
)

export type SelfResult = v.InferOutput<typeof SelfResultSchema>

export const SortOrderSchema = v.pipe(
  v.picklist(['best_match', 'most_popular', 'newest', 'oldest', 'random']),
  v.metadata({ ref: 'SortOrder' }),
)

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const TeeShirtSizeSchema = v.pipe(
  v.picklist(['x_small', 'small', 'medium', 'large', 'x_large', 'xx_large', 'vector']),
  v.metadata({ ref: 'TeeShirtSize' }),
)

export type TeeShirtSize = v.InferOutput<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = v.pipe(
  v.partial(
    v.strictObject({
      country_code: v.nullable(v.string()),
      description: v.nullable(v.string()),
      type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TerritoryRestriction' }),
)

export type TerritoryRestriction = v.InferOutput<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = v.pipe(
  v.picklist(['16:9', '9:16', '3:4', '4:3', '4:5', '2:1', '17:9', '9:17']),
  v.metadata({ ref: 'VideoAspectRatioFilterType' }),
)

export type VideoAspectRatioFilterType = v.InferOutput<typeof VideoAspectRatioFilterTypeSchema>

export const VideoDetailFieldValuesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'VideoDetailFieldValues' }),
)

export type VideoDetailFieldValues = v.InferOutput<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = v.pipe(
  v.picklist(['sd', 'hd', '4k', 'hd_web']),
  v.metadata({ ref: 'VideoFormatsRequest' }),
)

export type VideoFormatsRequest = v.InferOutput<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = v.pipe(
  v.picklist(['23.98', '24', '25', '29.97', '30', '50', '59.94', '60']),
  v.metadata({ ref: 'VideoFrameRates' }),
)

export type VideoFrameRates = v.InferOutput<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = v.pipe(
  v.picklist(['horizontal', 'vertical']),
  v.metadata({ ref: 'VideoOrientationRequest' }),
)

export type VideoOrientationRequest = v.InferOutput<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = v.pipe(
  v.picklist([
    'lockdown',
    'panning',
    'tracking_shot',
    'aerial_view',
    'high_angle_view',
    'low_angle_view',
    'tilt',
    'point_of_view',
  ]),
  v.metadata({ ref: 'ViewpointsFilterType' }),
)

export type ViewpointsFilterType = v.InferOutput<typeof ViewpointsFilterTypeSchema>

export const AssetUsageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        asset_id: v.pipe(
          v.nullable(v.string()),
          v.description('Specifies the Id of the asset that was used.'),
        ),
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the number of times the asset was used.'),
        ),
        usage_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
          ),
        ),
      }),
    ),
    v.description('Specifies the id, usage Quantity, and date of when an asset was used.'),
  ),
  v.metadata({ ref: 'asset_usage' }),
)

export type AssetUsage = v.InferOutput<typeof AssetUsageSchema>

export const ReportUsageBatchRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        asset_usages: v.pipe(
          v.nullable(v.array(AssetUsageSchema)),
          v.description(
            'Identifies the list of asset id, usage count and date of usage combinations to record.',
          ),
        ),
      }),
    ),
    v.description('Specifies the request information for the Batch Usages endpoint.'),
  ),
  v.metadata({ ref: 'report_usage_batch_request' }),
)

export type ReportUsageBatchRequest = v.InferOutput<typeof ReportUsageBatchRequestSchema>

export const ReportUsageBatchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        invalid_assets: v.pipe(
          v.nullable(v.array(v.string())),
          v.description(
            'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
          ),
        ),
        total_asset_usages_processed: v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          v.description(
            'Specifies the number of asset usage records that were successfully recorded.',
          ),
        ),
      }),
    ),
    v.description('Specifies the response from the Batch Usages endpoint.'),
  ),
  v.metadata({ ref: 'report_usage_batch_response' }),
)

export type ReportUsageBatchResponse = v.InferOutput<typeof ReportUsageBatchResponseSchema>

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
