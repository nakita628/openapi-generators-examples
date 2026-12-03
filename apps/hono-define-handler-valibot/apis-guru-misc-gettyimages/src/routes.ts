import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ExtendedLicensesSchema = v.picklist([
  'multiseat',
  'unlimited',
  'resale',
  'indemnification',
])

export type ExtendedLicenses = v.InferOutput<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = v.strictObject({
  extended_licenses: v.array(ExtendedLicensesSchema),
  use_team_credits: v.optional(v.pipe(v.boolean(), v.description('Defaults to false.'))),
})

export type AcquireAssetLicensesRequest = v.InferOutput<typeof AcquireAssetLicensesRequestSchema>

export const BoardAssetSchema = v.strictObject({ asset_id: v.string() })

export type BoardAsset = v.InferOutput<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = v.partial(
  v.strictObject({
    assets_added: v.nullable(v.array(BoardAssetSchema)),
    assets_not_added: v.nullable(v.array(v.string())),
  }),
)

export type AddBoardAssetsResult = v.InferOutput<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = v.partial(
  v.strictObject({
    large: v.nullable(v.string()),
    large_height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    large_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    medium: v.nullable(v.string()),
    medium_height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    medium_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    small: v.nullable(v.string()),
    small_height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    small_width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AffiliateImageUrls = v.InferOutput<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = v.partial(
  v.strictObject({
    caption: v.nullable(v.string()),
    destination_url: v.nullable(v.string()),
    id: v.nullable(v.string()),
    preview_urls: AffiliateImageUrlsSchema,
    title: v.nullable(v.string()),
  }),
)

export type AffiliateImage = v.InferOutput<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = v.partial(v.strictObject({ phrase: v.nullable(v.string()) }))

export type AutoCorrections = v.InferOutput<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    images: v.nullable(v.array(AffiliateImageSchema)),
  }),
)

export type AffiliateImageSearchResponse = v.InferOutput<typeof AffiliateImageSearchResponseSchema>

export const AffiliateSearchStyleSchema = v.pipe(
  v.picklist(['photography', 'vector']),
  v.description('Specifies the graphical style of images desired.'),
)

export type AffiliateSearchStyle = v.InferOutput<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = v.partial(
  v.strictObject({
    large_motion: v.nullable(v.string()),
    large_still: v.nullable(v.string()),
    medium_still: v.nullable(v.string()),
    small_motion: v.nullable(v.string()),
    small_still: v.nullable(v.string()),
  }),
)

export type AffiliateVideoUrls = v.InferOutput<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = v.partial(
  v.strictObject({
    caption: v.nullable(v.string()),
    clip_length: v.nullable(v.string()),
    destination_url: v.nullable(v.string()),
    id: v.nullable(v.string()),
    preview_urls: AffiliateVideoUrlsSchema,
    title: v.nullable(v.string()),
  }),
)

export type AffiliateVideo = v.InferOutput<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    videos: v.nullable(v.array(AffiliateVideoSchema)),
  }),
)

export type AffiliateVideoSearchResponse = v.InferOutput<typeof AffiliateVideoSearchResponseSchema>

export const AgeOfPeopleFilterTypeSchema = v.picklist([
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

export type AgeOfPeopleFilterType = v.InferOutput<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = v.partial(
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
)

export type AllowedUse = v.InferOutput<typeof AllowedUseSchema>

export const ArtistSchema = v.partial(v.strictObject({ name: v.nullable(v.string()) }))

export type Artist = v.InferOutput<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = v.picklist([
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

export type ArtistsImageSearchFieldValues = v.InferOutput<
  typeof ArtistsImageSearchFieldValuesSchema
>

export const ArtistsVideoSearchFieldValuesSchema = v.picklist([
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

export type ArtistsVideoSearchFieldValues = v.InferOutput<
  typeof ArtistsVideoSearchFieldValuesSchema
>

export const DisplaySizeSchema = v.partial(
  v.strictObject({ name: v.nullable(v.string()), uri: v.nullable(v.string()) }),
)

export type DisplaySize = v.InferOutput<typeof DisplaySizeSchema>

export const AssetSchema = v.partial(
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
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const ChangedAssetDetailSchema = v.partial(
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
      v.description('Contains the asset download URL for assets with an AssetLifecycle of "New."'),
    ),
  }),
)

export type ChangedAssetDetail = v.InferOutput<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = v.partial(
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
)

export type AssetChanges = v.InferOutput<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = v.partial(
  v.strictObject({ downloads: v.nullable(v.any()), id: v.nullable(v.string()) }),
)

export type AssetDownloadHistoryResults = v.InferOutput<typeof AssetDownloadHistoryResultsSchema>

export const AssetEventSchema = v.partial(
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
)

export type AssetEvent = v.InferOutput<typeof AssetEventSchema>

export const AssetFamilySchema = v.picklist(['NotSet', 'Editorial', 'Creative', 'Both'])

export type AssetFamily = v.InferOutput<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = v.partial(v.strictObject({ id: v.nullable(v.string()) }))

export type AssetIdFromOrder = v.InferOutput<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = v.picklist([
  'Standard',
  'Multiseat',
  'Unlimited',
  'Resale',
  'Indemnification',
])

export type AssetLicenseName = v.InferOutput<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = v.partial(
  v.strictObject({
    acquired_licenses: v.nullable(v.array(ExtendedLicensesSchema)),
    credits_used: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AssetLicensingResponse = v.InferOutput<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = v.picklist(['NotSet', 'Image', 'Film', 'Music'])

export type AssetType = v.InferOutput<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = v.picklist([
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

export type AssociatedVideoDetailFieldValues = v.InferOutput<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type BlendedImageSortOrder = v.InferOutput<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = v.partial(
  v.strictObject({
    aspect_ratio: v.nullable(v.string()),
    is_watermarked: v.boolean(),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type VideoSearchItemDisplaySize = v.InferOutput<typeof VideoSearchItemDisplaySizeSchema>

export const IStockLicenseSchema = v.partial(
  v.strictObject({
    credits: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    license_type: AssetLicenseNameSchema,
  }),
)

export type IStockLicense = v.InferOutput<typeof IStockLicenseSchema>

export const KeywordSchema = v.partial(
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
)

export type Keyword = v.InferOutput<typeof KeywordSchema>

export const DownloadSchema = v.partial(
  v.strictObject({
    agreement_name: v.nullable(v.string()),
    product_id: v.nullable(v.string()),
    product_type: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type Download = v.InferOutput<typeof DownloadSchema>

export const ReferralDestinationSchema = v.partial(
  v.strictObject({ site_name: v.nullable(v.string()), uri: v.nullable(v.string()) }),
)

export type ReferralDestination = v.InferOutput<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = v.partial(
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
)

export type BlendedVideoSearchItem = v.InferOutput<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type Entertainment = v.InferOutput<typeof EntertainmentSchema>

export const FacetEventSchema = v.partial(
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
)

export type FacetEvent = v.InferOutput<typeof FacetEventSchema>

export const LocationSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const SpecificPeopleSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type SpecificPeople = v.InferOutput<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = v.partial(
  v.strictObject({
    artists: v.nullable(v.array(ArtistSchema)),
    entertainment: v.nullable(v.array(EntertainmentSchema)),
    events: v.nullable(v.array(FacetEventSchema)),
    locations: v.nullable(v.array(LocationSchema)),
    specific_people: v.nullable(v.array(SpecificPeopleSchema)),
  }),
)

export type SearchFacetsResponse = v.InferOutput<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = v.partial(
  v.strictObject({ phrase: v.nullable(v.string()), url: v.nullable(v.string()) }),
)

export type RelatedSearch = v.InferOutput<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = v.partial(
  v.strictObject({
    facets: SearchFacetsResponseSchema,
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videos: v.nullable(v.array(BlendedVideoSearchItemSchema)),
  }),
)

export type BlendedVideoSearchResults = v.InferOutput<typeof BlendedVideoSearchResultsSchema>

export const BlendedVideosFieldValuesSchema = v.picklist([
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

export type BlendedVideosFieldValues = v.InferOutput<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = v.partial(
  v.strictObject({ can_add_comment: v.boolean() }),
)

export type BoardCommentPermissions = v.InferOutput<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = v.partial(v.strictObject({ id: v.nullable(v.string()) }))

export type BoardCreated = v.InferOutput<typeof BoardCreatedSchema>

export const LinksSchema = v.partial(
  v.strictObject({ invitation: v.nullable(v.string()), share: v.nullable(v.string()) }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const BoardPermissionsSchema = v.partial(
  v.strictObject({
    can_add_assets: v.boolean(),
    can_delete_board: v.boolean(),
    can_invite_to_board: v.boolean(),
    can_remove_assets: v.boolean(),
    can_update_description: v.boolean(),
    can_update_name: v.boolean(),
  }),
)

export type BoardPermissions = v.InferOutput<typeof BoardPermissionsSchema>

export const BoardDetailSchema = v.partial(
  v.strictObject({
    asset_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    assets: v.nullable(v.array(AssetSchema)),
    comment_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
)

export type BoardDetail = v.InferOutput<typeof BoardDetailSchema>

export const BoardInfoSchema = v.strictObject({
  description: v.optional(v.nullable(v.string())),
  name: v.string(),
})

export type BoardInfo = v.InferOutput<typeof BoardInfoSchema>

export const BoardListBoardSchema = v.partial(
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
)

export type BoardListBoard = v.InferOutput<typeof BoardListBoardSchema>

export const BoardListSchema = v.partial(
  v.strictObject({
    board_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    boards: v.nullable(v.array(BoardListBoardSchema)),
  }),
)

export type BoardList = v.InferOutput<typeof BoardListSchema>

export const BoardRelationshipSchema = v.picklist(['owned', 'invited'])

export type BoardRelationship = v.InferOutput<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = v.picklist([
  'date_last_updated_descending',
  'date_last_updated_ascending',
  'name_ascending',
  'name_decending',
])

export type BoardSortOrder = v.InferOutput<typeof BoardSortOrderSchema>

export const ChannelSchema = v.partial(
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
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CollaboratorSchema = v.partial(
  v.strictObject({ first_name: v.nullable(v.string()), last_name: v.nullable(v.string()) }),
)

export type Collaborator = v.InferOutput<typeof CollaboratorSchema>

export const CollectionSchema = v.partial(
  v.strictObject({
    asset_family: v.nullable(v.string()),
    code: v.nullable(v.string()),
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    license_model: v.nullable(v.string()),
    name: v.nullable(v.string()),
    product_types: v.nullable(v.array(v.string())),
  }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = v.picklist(['include', 'exclude'])

export type CollectionsFilterType = v.InferOutput<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = v.partial(
  v.strictObject({ collections: v.nullable(v.array(CollectionSchema)) }),
)

export type CollectionsList = v.InferOutput<typeof CollectionsListSchema>

export const CommentPermissionsSchema = v.partial(
  v.strictObject({ can_delete_comment: v.boolean() }),
)

export type CommentPermissions = v.InferOutput<typeof CommentPermissionsSchema>

export const CommentSchema = v.partial(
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
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommentCreatedSchema = v.partial(v.strictObject({ id: v.nullable(v.string()) }))

export type CommentCreated = v.InferOutput<typeof CommentCreatedSchema>

export const CommentRequestSchema = v.partial(v.strictObject({ text: v.nullable(v.string()) }))

export type CommentRequest = v.InferOutput<typeof CommentRequestSchema>

export const CommentsListSchema = v.partial(
  v.strictObject({
    comments: v.nullable(v.array(CommentSchema)),
    permissions: BoardCommentPermissionsSchema,
  }),
)

export type CommentsList = v.InferOutput<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = v.picklist([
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

export type CompositionsFilterType = v.InferOutput<typeof CompositionsFilterTypeSchema>

export const ContributorSchema = v.pipe(
  v.partial(
    v.strictObject({
      display_name: v.pipe(v.nullable(v.string()), v.description("The contributor's display name")),
      member_name: v.pipe(v.nullable(v.string()), v.description("The contributor's member name")),
    }),
  ),
  v.description('Contributor information for an image or video'),
)

export type Contributor = v.InferOutput<typeof ContributorSchema>

export const CountrySchema = v.partial(
  v.strictObject({
    iso_alpha_2: v.nullable(v.string()),
    iso_alpha_3: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CountriesListSchema = v.partial(
  v.strictObject({ countries: v.nullable(v.array(CountrySchema)) }),
)

export type CountriesList = v.InferOutput<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = v.picklist(['artists', 'locations'])

export type CreateImageSearchFacetsFields = v.InferOutput<
  typeof CreateImageSearchFacetsFieldsSchema
>

export const CreateVideoSearchFacetsFieldsSchema = v.picklist(['artists', 'locations'])

export type CreateVideoSearchFacetsFields = v.InferOutput<
  typeof CreateVideoSearchFacetsFieldsSchema
>

export const ImageSearchItemDisplaySizeSchema = v.partial(
  v.strictObject({
    is_watermarked: v.boolean(),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type ImageSearchItemDisplaySize = v.InferOutput<typeof ImageSearchItemDisplaySizeSchema>

export const MaxDimensionsSchema = v.partial(
  v.strictObject({
    height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type MaxDimensions = v.InferOutput<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = v.partial(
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
    quality_rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    title: v.nullable(v.string()),
    uri_oembed: v.nullable(v.string()),
  }),
)

export type ImageSearchItemCreative = v.InferOutput<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    images: v.nullable(v.array(ImageSearchItemCreativeSchema)),
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CreativeImageSearchResults = v.InferOutput<typeof CreativeImageSearchResultsSchema>

export const CreativeImageSortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeImageSortOrder = v.InferOutput<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = v.picklist([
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

export type CreativeImagesFieldValues = v.InferOutput<typeof CreativeImagesFieldValuesSchema>

export const CreativeVideoSearchItemSchema = v.partial(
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
)

export type CreativeVideoSearchItem = v.InferOutput<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    facets: SearchFacetsResponseSchema,
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videos: v.nullable(v.array(CreativeVideoSearchItemSchema)),
  }),
)

export type CreativeVideoSearchResults = v.InferOutput<typeof CreativeVideoSearchResultsSchema>

export const CreativeVideoSortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeVideoSortOrder = v.InferOutput<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = v.picklist([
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

export type CreativeVideosFieldValues = v.InferOutput<typeof CreativeVideosFieldValuesSchema>

export const CuratedSetSchema = v.partial(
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
)

export type CuratedSet = v.InferOutput<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = v.partial(
  v.strictObject({
    first_name: v.nullable(v.string()),
    last_name: v.nullable(v.string()),
    middle_name: v.nullable(v.string()),
  }),
)

export type CustomerInfoResponse = v.InferOutput<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = v.partial(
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
)

export type Dimensions = v.InferOutput<typeof DimensionsSchema>

export const DownloadDetailsSchema = v.partial(
  v.strictObject({ download_notes: v.nullable(v.string()), project_code: v.nullable(v.string()) }),
)

export type DownloadDetails = v.InferOutput<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = v.picklist(['eps', 'jpg'])

export type DownloadFileType = v.InferOutput<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = v.partial(
  v.strictObject({
    is_note_required: v.boolean(),
    is_project_code_required: v.boolean(),
    project_codes: v.nullable(v.array(v.string())),
  }),
)

export type DownloadRequirements = v.InferOutput<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = v.picklist(['photography', 'illustration', 'vector'])

export type EditorialGraphicalStyle = v.InferOutput<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = v.picklist([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialImageSearchFacetsFields = v.InferOutput<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EditorialSource = v.InferOutput<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = v.partial(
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
    quality_rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    title: v.nullable(v.string()),
    uri_oembed: v.nullable(v.string()),
  }),
)

export type ImageSearchItemEditorial = v.InferOutput<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = v.partial(
  v.strictObject({
    images: v.nullable(v.array(ImageSearchItemEditorialSchema)),
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EditorialImageSearchResults = v.InferOutput<typeof EditorialImageSearchResultsSchema>

export const EditorialImagesFieldValuesSchema = v.picklist([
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

export type EditorialImagesFieldValues = v.InferOutput<typeof EditorialImagesFieldValuesSchema>

export const EditorialSegmentContractSchema = v.picklist([
  'archival',
  'entertainment',
  'news',
  'publicity',
  'royalty',
  'sport',
])

export type EditorialSegmentContract = v.InferOutput<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = v.picklist([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialVideoSearchFacetsFields = v.InferOutput<
  typeof EditorialVideoSearchFacetsFieldsSchema
>

export const EditorialVideoSearchItemSchema = v.partial(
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
)

export type EditorialVideoSearchItem = v.InferOutput<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = v.partial(
  v.strictObject({
    facets: SearchFacetsResponseSchema,
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    videos: v.nullable(v.array(EditorialVideoSearchItemSchema)),
  }),
)

export type EditorialVideoSearchResults = v.InferOutput<typeof EditorialVideoSearchResultsSchema>

export const EditorialVideoTypeSchema = v.picklist(['raw', 'produced'])

export type EditorialVideoType = v.InferOutput<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = v.picklist([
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

export type EditorialVideosFieldValues = v.InferOutput<typeof EditorialVideosFieldValuesSchema>

export const EthnicityFilterTypeSchema = v.picklist([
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

export type EthnicityFilterType = v.InferOutput<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = v.partial(
  v.strictObject({
    is_watermarked: v.boolean(),
    name: v.nullable(v.string()),
    uri: v.nullable(v.string()),
  }),
)

export type HeroImageDisplaySize = v.InferOutput<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = v.partial(
  v.strictObject({
    display_sizes: v.nullable(v.array(HeroImageDisplaySizeSchema)),
    id: v.nullable(v.string()),
  }),
)

export type HeroImage = v.InferOutput<typeof HeroImageSchema>

export const LocationEventSchema = v.partial(
  v.strictObject({
    city: v.nullable(v.string()),
    country: v.nullable(v.string()),
    state_province: v.nullable(v.string()),
    venue: v.nullable(v.string()),
  }),
)

export type LocationEvent = v.InferOutput<typeof LocationEventSchema>

export const EventSchema = v.partial(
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
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventDetailFieldValuesSchema = v.picklist([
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

export type EventDetailFieldValues = v.InferOutput<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = v.picklist([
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

export type EventFieldValues = v.InferOutput<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = v.picklist(['newest', 'oldest'])

export type EventSearchSortOrder = v.InferOutput<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = v.partial(
  v.strictObject({
    events: v.nullable(v.array(EventSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type EventsSearchResult = v.InferOutput<typeof EventsSearchResultSchema>

export const UserSchema = v.partial(
  v.strictObject({
    first_name: v.nullable(v.string()),
    last_name: v.nullable(v.string()),
    middle_name: v.nullable(v.string()),
    username: v.nullable(v.string()),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const HistoricalDownloadSchema = v.partial(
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
)

export type HistoricalDownload = v.InferOutput<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = v.partial(
  v.strictObject({
    downloads: v.nullable(v.array(HistoricalDownloadSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type GetDownloadsResponse = v.InferOutput<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = v.partial(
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
)

export type GetSendEventsResponse = v.InferOutput<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = v.picklist([
  'fine_art',
  'illustration',
  'photography',
  'vector',
])

export type GraphicalStyle = v.InferOutput<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = v.picklist(['include', 'exclude'])

export type GraphicalStylesFilterType = v.InferOutput<typeof GraphicalStylesFilterTypeSchema>

export const ImageDetailFieldValuesSchema = v.picklist([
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

export type ImageDetailFieldValues = v.InferOutput<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = v.picklist([
  'horizontal',
  'vertical',
  'square',
  'panoramic_horizontal',
  'panoramic_vertical',
])

export type ImageOrientationRequest = v.InferOutput<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = v.partial(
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
    quality_rank: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    referral_destinations: v.nullable(v.array(ReferralDestinationSchema)),
    title: v.nullable(v.string()),
    uri_oembed: v.nullable(v.string()),
  }),
)

export type ImageSearchItem = v.InferOutput<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = v.partial(
  v.strictObject({
    images: v.nullable(v.array(ImageSearchItemSchema)),
    related_searches: v.nullable(v.array(RelatedSearchSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ImageSearchItemSearchResults = v.InferOutput<typeof ImageSearchItemSearchResultsSchema>

export const ImageTechniquesFilterTypeSchema = v.picklist([
  'realtime',
  'time_lapse',
  'slow_motion',
  'color',
  'black_and_white',
  'animation',
  'selective_focus',
])

export type ImageTechniquesFilterType = v.InferOutput<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = v.partial(
  v.strictObject({
    images: v.nullable(v.any()),
    images_not_found: v.nullable(v.array(v.string())),
  }),
)

export type ImagesDetailResults = v.InferOutput<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = v.picklist([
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

export type ImagesFieldValues = v.InferOutput<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = v.picklist(['rightsmanaged', 'royaltyfree'])

export type LicenseModelImageRequest = v.InferOutput<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = v.picklist(['rightsready', 'royaltyfree'])

export type LicenseModelVideoRequest = v.InferOutput<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = v.picklist([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
])

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = v.partial(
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
)

export type MemcachedLogEntry = v.InferOutput<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = v.picklist(['none', 'one', 'two', 'group'])

export type NumberOfPeopleFilterType = v.InferOutput<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = v.partial(
  v.strictObject({
    licensee_name: v.nullable(v.string()),
    ordered_by: v.nullable(v.string()),
    project_title: v.nullable(v.string()),
    purchase_order_number: v.nullable(v.string()),
  }),
)

export type OrderNotes = v.InferOutput<typeof OrderNotesSchema>

export const OrderDetailSchema = v.partial(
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
)

export type OrderDetail = v.InferOutput<typeof OrderDetailSchema>

export const OverageDetailsSchema = v.partial(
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
)

export type OverageDetails = v.InferOutput<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = v.partial(
  v.strictObject({ download_notes: v.nullable(v.string()), project_code: v.nullable(v.string()) }),
)

export type PremiumAccessDownloadData = v.InferOutput<typeof PremiumAccessDownloadDataSchema>

export const PreviousAssetPurchaseSchema = v.partial(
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
)

export type PreviousAssetPurchase = v.InferOutput<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = v.partial(
  v.strictObject({
    previous_purchases: v.nullable(v.array(PreviousAssetPurchaseSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PreviousAssetPurchases = v.InferOutput<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = v.partial(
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
)

export type PreviousPurchase = v.InferOutput<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = v.partial(
  v.strictObject({
    previous_purchases: v.nullable(v.array(PreviousPurchaseSchema)),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PreviousPurchases = v.InferOutput<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = v.picklist(['active', 'inactive'])

export type ProductStatus = v.InferOutput<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = v.picklist([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeResponse = v.InferOutput<typeof ProductTypeResponseSchema>

export const ProductSchema = v.partial(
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
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductFieldValuesSchema = v.literal('download_requirements')

export type ProductFieldValues = v.InferOutput<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = v.picklist(['all', 'active', 'inactive'])

export type ProductStatusRequest = v.InferOutput<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = v.picklist([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeForDownloads = v.InferOutput<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = v.partial(
  v.strictObject({ products: v.nullable(v.array(ProductSchema)) }),
)

export type ProductsResult = v.InferOutput<typeof ProductsResultSchema>

export const ReleaseStatusSchema = v.picklist(['release_not_important', 'fully_released'])

export type ReleaseStatus = v.InferOutput<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = v.partial(
  v.strictObject({
    auto_corrections: AutoCorrectionsSchema,
    facets: SearchFacetsResponseSchema,
    image_fingerprint: v.nullable(v.string()),
    images: v.nullable(v.any()),
    related_searches: v.pipe(
      v.nullable(v.array(RelatedSearchSchema)),
      v.metadata({ deprecated: true }),
    ),
    result_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SearchByImageResourceResults = v.InferOutput<typeof SearchByImageResourceResultsSchema>

export const SearchFileTypeSchema = v.picklist(['eps', 'jpg'])

export type SearchFileType = v.InferOutput<typeof SearchFileTypeSchema>

export const SelfResultSchema = v.partial(
  v.strictObject({
    email: v.nullable(v.string()),
    id: v.nullable(v.string()),
    name: v.nullable(v.string()),
  }),
)

export type SelfResult = v.InferOutput<typeof SelfResultSchema>

export const SortOrderSchema = v.picklist([
  'best_match',
  'most_popular',
  'newest',
  'oldest',
  'random',
])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const TeeShirtSizeSchema = v.picklist([
  'x_small',
  'small',
  'medium',
  'large',
  'x_large',
  'xx_large',
  'vector',
])

export type TeeShirtSize = v.InferOutput<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = v.partial(
  v.strictObject({
    country_code: v.nullable(v.string()),
    description: v.nullable(v.string()),
    type: v.nullable(v.string()),
  }),
)

export type TerritoryRestriction = v.InferOutput<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = v.picklist([
  '16:9',
  '9:16',
  '3:4',
  '4:3',
  '4:5',
  '2:1',
  '17:9',
  '9:17',
])

export type VideoAspectRatioFilterType = v.InferOutput<typeof VideoAspectRatioFilterTypeSchema>

export const VideoDetailFieldValuesSchema = v.picklist([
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

export type VideoDetailFieldValues = v.InferOutput<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = v.picklist(['sd', 'hd', '4k', 'hd_web'])

export type VideoFormatsRequest = v.InferOutput<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = v.picklist([
  '23.98',
  '24',
  '25',
  '29.97',
  '30',
  '50',
  '59.94',
  '60',
])

export type VideoFrameRates = v.InferOutput<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = v.picklist(['horizontal', 'vertical'])

export type VideoOrientationRequest = v.InferOutput<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = v.picklist([
  'lockdown',
  'panning',
  'tracking_shot',
  'aerial_view',
  'high_angle_view',
  'low_angle_view',
  'tilt',
  'point_of_view',
])

export type ViewpointsFilterType = v.InferOutput<typeof ViewpointsFilterTypeSchema>

export const AssetUsageSchema = v.pipe(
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
)

export type AssetUsage = v.InferOutput<typeof AssetUsageSchema>

export const ReportUsageBatchRequestSchema = v.pipe(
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
)

export type ReportUsageBatchRequest = v.InferOutput<typeof ReportUsageBatchRequestSchema>

export const ReportUsageBatchResponseSchema = v.pipe(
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

export const getV3AffiliatesSearchImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      phrase: v.pipe(v.nullable(v.string()), v.description('Search images using a search phrase.')),
      style: AffiliateSearchStyleSchema,
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: AffiliateImageSearchResponseSchema,
})

export const getV3AffiliatesSearchVideosHandler = defineHandler({
  query: v.partial(v.object({ phrase: v.nullable(v.string()) })),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: AffiliateVideoSearchResponseSchema,
})

export const getV3ArtistsImagesHandler = defineHandler({
  query: v.object({
    artist_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Name of artist for desired images')),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ArtistsImageSearchFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default page is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.description('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
      v.metadata({ default: 10 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3ArtistsVideosHandler = defineHandler({
  query: v.object({
    artist_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Name of artist for desired images')),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ArtistsVideoSearchFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default page is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.description('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
      v.metadata({ default: 10 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const putV3AssetChangesChangeSetsHandler = defineHandler({
  query: v.partial(
    v.object({
      channel_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
        ),
      ),
      batch_size: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
        ),
      ),
    }),
  ),
  response: AssetChangesSchema,
})

export const deleteV3AssetChangesChangeSetsChangeSetIdHandler = defineHandler({
  param: v.object({
    'change-set-id': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
      ),
    ),
  }),
})

export const getV3AssetChangesChannelsHandler = defineHandler({ response: v.array(ChannelSchema) })

export const postV3AssetLicensingAssetIdHandler = defineHandler({
  param: v.object({
    assetId: v.pipe(
      v.nullable(v.string()),
      v.description('Getty Images assetId - examples 520621493, 112301284'),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  json: AcquireAssetLicensesRequestSchema,
  response: AssetLicensingResponseSchema,
})

export const getV3AssetManagementAssetsSendEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      last_offset: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
        ),
      ),
      event_count: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          'Specifies the number of events to return. Default is 50, maximum value is 100.',
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: GetSendEventsResponseSchema,
})

export const getV3BoardsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Request results starting at a page number (default is 1).'),
      v.metadata({ default: 1 }),
    ),
    board_relationship: v.optional(BoardRelationshipSchema),
    sort_order: v.optional(BoardSortOrderSchema),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Request number of boards to return in each page. (default is 30).'),
      v.metadata({ default: 30 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: BoardListSchema,
})

export const postV3BoardsHandler = defineHandler({
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  json: BoardInfoSchema,
  response: BoardCreatedSchema,
})

export const getV3BoardsBoardIdHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(
      v.nullable(v.string()),
      v.description('Retrieve details for a specific board.'),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: BoardDetailSchema,
})

export const putV3BoardsBoardIdHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(v.nullable(v.string()), v.description('Specify the board to update.')),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  json: BoardInfoSchema,
})

export const deleteV3BoardsBoardIdHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(v.nullable(v.string()), v.description('Specify the board to delete.')),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const putV3BoardsBoardIdAssetsHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(v.nullable(v.string()), v.description('Specify the board to add assets to.')),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  json: v.pipe(
    v.nullable(v.array(BoardAssetSchema)),
    v.description('List assets to add to the board.'),
  ),
  response: AddBoardAssetsResultSchema,
})

export const deleteV3BoardsBoardIdAssetsHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(
      v.nullable(v.string()),
      v.description('Specify the board to remove assets from.'),
    ),
  }),
  query: v.partial(
    v.object({
      asset_ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description('List the assets to be removed from the board.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const putV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(
      v.nullable(v.string()),
      v.description('Specify the board to add an asset to.'),
    ),
    asset_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const deleteV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(
      v.nullable(v.string()),
      v.description('Specify the board to remove an asset from.'),
    ),
    asset_id: v.pipe(
      v.nullable(v.string()),
      v.description('Specify the asset to remove from the board.'),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3BoardsBoardIdCommentsHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(
      v.nullable(v.string()),
      v.description('Specify the board to retrieve comments from.'),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: CommentsListSchema,
})

export const postV3BoardsBoardIdCommentsHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(
      v.nullable(v.string()),
      v.description('Specify the board to add a comment to.'),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  json: CommentRequestSchema,
  response: CommentCreatedSchema,
})

export const deleteV3BoardsBoardIdCommentsCommentIdHandler = defineHandler({
  param: v.object({
    board_id: v.pipe(
      v.nullable(v.string()),
      v.description('Specify the board containing the comment to delete.'),
    ),
    comment_id: v.pipe(v.nullable(v.string()), v.description('Specify the comment to delete.')),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3CollectionsHandler = defineHandler({
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: CollectionsListSchema,
})

export const getV3CountriesHandler = defineHandler({
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: CountriesListSchema,
})

export const getV3CustomersCurrentHandler = defineHandler({
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: CustomerInfoResponseSchema,
})

export const getV3DownloadsHandler = defineHandler({
  query: v.object({
    date_from: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
        ),
      ),
    ),
    date_to: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
        ),
      ),
    ),
    use_time: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
      v.metadata({ default: 30 }),
    ),
    product_type: v.optional(ProductTypeForDownloadsSchema),
    company_downloads: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: GetDownloadsResponseSchema,
})

export const postV3DownloadsImagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
      ),
    ),
  }),
  query: v.object({
    auto_download: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
      ),
    ),
    file_type: v.optional(DownloadFileTypeSchema),
    height: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
        ),
      ),
    ),
    product_id: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
        ),
      ),
    ),
    product_type: v.optional(ProductTypeForDownloadsSchema),
    use_team_credits: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        'false',
      ),
      v.description(
        'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  json: PremiumAccessDownloadDataSchema,
})

export const postV3DownloadsVideosIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
      ),
    ),
  }),
  query: v.object({
    auto_download: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
      ),
    ),
    size: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Specifies the size to be downloaded.')),
    ),
    product_id: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
        ),
      ),
    ),
    product_type: v.optional(ProductTypeForDownloadsSchema),
    use_team_credits: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
        ),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  json: PremiumAccessDownloadDataSchema,
})

export const getV3EventsHandler = defineHandler({
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description('A comma separated list of event ids.'),
      ),
      fields: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EventDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description('A comma separated list of fields to return in the response.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3EventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('An event id.'),
    ),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EventDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description('A comma separated list of fields to return in the response.'),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3ImagesHandler = defineHandler({
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
        ),
      ),
      fields: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImageDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: ImagesDetailResultsSchema,
})

export const getV3ImagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.nullable(v.string()),
      v.description('An image id. For more than one image please use the /v3/images endpoint.'),
    ),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImageDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: ImagesDetailResultsSchema,
})

export const getV3ImagesIdDownloadhistoryHandler = defineHandler({
  param: v.object({ id: v.pipe(v.nullable(v.string()), v.description('An image id.')) }),
  query: v.partial(
    v.object({
      company_downloads: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: AssetDownloadHistoryResultsSchema,
})

export const getV3ImagesIdSameSeriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing image')),
  }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImagesFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
      v.metadata({ default: 30 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: ImageSearchItemSearchResultsSchema,
})

export const getV3ImagesIdSimilarHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing image')),
  }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImagesFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
      v.metadata({ default: 30 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: ImageSearchItemSearchResultsSchema,
})

export const getV3OrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('An order id.'),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: OrderDetailSchema,
})

export const getV3ProductsHandler = defineHandler({
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ProductFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          'Comma separated list of fields. Allows product download requirements to be returned.',
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: ProductsResultSchema,
})

export const getV3PurchasedAssetsHandler = defineHandler({
  query: v.object({
    date_to: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '75',
      ),
      v.description('Specifies page size. Default is 75, maximum page_size is 100.'),
      v.metadata({ default: 75 }),
    ),
    date_from: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        ),
      ),
    ),
    company_purchases: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: PreviousAssetPurchasesSchema,
})

export const putV3SearchByImageUploadsFileNameHandler = defineHandler({
  param: v.object({ 'file-name': v.pipe(v.nullable(v.string()), v.description('')) }),
})

export const getV3SearchEventsHandler = defineHandler({
  query: v.object({
    editorial_segment: v.optional(EditorialSegmentContractSchema),
    date_from: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        ),
      ),
    ),
    date_to: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EventFieldValuesSchema),
            ),
          ),
        ),
        v.description("Specifies fields to return. Default set is 'id','name','start_date'."),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Request results starting at a page number (default is 1, maximum is 50).'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description(
        'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
      ),
      v.metadata({ default: 30 }),
    ),
    phrase: v.pipe(
      v.optional(v.nullable(v.string()), ''),
      v.description('Filters to events related to this phrase'),
    ),
    sort_order: v.optional(EventSearchSortOrderSchema),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: EventsSearchResultSchema,
})

export const getV3SearchImagesHandler = defineHandler({
  query: v.object({
    age_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AgeOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on the age of individuals in an image.'),
      ),
    ),
    artists: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Search for images by specific artists (free-text, comma-separated list of artists).',
        ),
      ),
    ),
    collection_codes: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
        ),
      ),
    ),
    collections_filter_type: v.optional(CollectionsFilterTypeSchema),
    color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
        ),
      ),
    ),
    compositions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CompositionsFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on image composition.'),
      ),
    ),
    download_product: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
      ),
    ),
    embed_content_only: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Restrict search results to embeddable images. The default is false.'),
    ),
    event_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description('Filter based on specific events'),
      ),
    ),
    ethnicity: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EthnicityFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter search results based on the ethnicity of individuals in an image.'),
      ),
    ),
    exclude_nudity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Excludes images containing nudity. The default is false.'),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImagesFieldValuesSchema),
            ),
          ),
        ),
        v.description("Specifies fields to return. Defaults to 'summary_set'."),
      ),
    ),
    file_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(SearchFileTypeSchema),
            ),
          ),
        ),
        v.description('Return only images having a specific file type.'),
      ),
    ),
    graphical_styles: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(GraphicalStyleSchema),
            ),
          ),
        ),
        v.description('Filter based on graphical style of the image.'),
      ),
    ),
    graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
    include_related_searches: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Specifies whether or not to include related searches in the response. The default is false.',
      ),
    ),
    keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    minimum_size: v.optional(TeeShirtSizeSchema),
    number_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(NumberOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on the number of people in the image.'),
      ),
    ),
    orientations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImageOrientationRequestSchema),
            ),
          ),
        ),
        v.description('Return only images with selected aspect ratios.'),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Request results starting at a page number (default is 1).'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description(
        'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      ),
      v.metadata({ default: 30 }),
    ),
    phrase: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Search images using a search phrase.')),
    ),
    sort_order: v.optional(BlendedImageSortOrderSchema),
    specific_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Return only images associated with specific people (using a comma-delimited list).',
        ),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: ImageSearchItemSearchResultsSchema,
})

export const getV3SearchImagesCreativeHandler = defineHandler({
  query: v.object({
    age_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AgeOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on the age of individuals in an image.'),
      ),
    ),
    artists: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Search for images by specific artists (free-text, comma-separated list of artists).',
        ),
      ),
    ),
    collection_codes: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
        ),
      ),
    ),
    collections_filter_type: v.optional(CollectionsFilterTypeSchema),
    color: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
        ),
      ),
    ),
    compositions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CompositionsFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on image composition.'),
      ),
    ),
    download_product: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
      ),
    ),
    embed_content_only: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Restrict search results to embeddable images. The default is false.'),
    ),
    ethnicity: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EthnicityFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter search results based on the ethnicity of individuals in an image.'),
      ),
    ),
    exclude_keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    exclude_nudity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Excludes images containing nudity. The default is false.'),
    ),
    exclude_editorial_use_only: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreativeImagesFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        ),
      ),
    ),
    file_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(SearchFileTypeSchema),
            ),
          ),
        ),
        v.description('Return only images having a specific file type.'),
      ),
    ),
    graphical_styles: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(GraphicalStyleSchema),
            ),
          ),
        ),
        v.description('Filter based on graphical style of the image.'),
      ),
    ),
    graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
    include_related_searches: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Specifies whether or not to include related searches in the response. The default is false.',
      ),
    ),
    keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    minimum_size: v.optional(TeeShirtSizeSchema),
    number_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(NumberOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on the number of people in the image.'),
      ),
    ),
    orientations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImageOrientationRequestSchema),
            ),
          ),
        ),
        v.description('Return only images with selected aspect ratios.'),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Request results starting at a page number (default is 1).'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description(
        'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      ),
      v.metadata({ default: 30 }),
    ),
    phrase: v.pipe(
      v.optional(v.nullable(v.string()), ''),
      v.description('Search images using a search phrase.'),
    ),
    safe_search: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
      ),
    ),
    sort_order: v.optional(CreativeImageSortOrderSchema),
    facet_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreateImageSearchFacetsFieldsSchema),
            ),
          ),
        ),
        v.description(
          'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        ),
      ),
    ),
    include_facets: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Specifies whether or not to include facets in the result set. Default is "false".',
        ),
      ),
    ),
    facet_max_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '300',
      ),
      v.description('Specifies the maximum number of facets to return per type. Default is 300.'),
      v.metadata({ default: 300 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: CreativeImageSearchResultsSchema,
})

export const getV3SearchImagesCreativeByImageHandler = defineHandler({
  query: v.object({
    asset_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Specifies the Getty image id to use in the search.'),
      ),
    ),
    exclude_editorial_use_only: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
        ),
      ),
    ),
    facet_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreateImageSearchFacetsFieldsSchema),
            ),
          ),
        ),
        v.description(
          'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
        ),
      ),
    ),
    facet_max_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '300',
      ),
      v.description('Specifies the maximum number of facets to return per type. Default is 300.'),
      v.metadata({ default: 300 }),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreativeImagesFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        ),
      ),
    ),
    image_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Specifies the location of the image to use in the search.'),
      ),
    ),
    include_facets: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Specifies whether or not to include facets in the result set. Default is "false".',
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Request results starting at a page number (default is 1).'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description(
        'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      ),
      v.metadata({ default: 30 }),
    ),
    product_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: SearchByImageResourceResultsSchema,
})

export const getV3SearchImagesEditorialHandler = defineHandler({
  query: v.object({
    age_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AgeOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on the age of individuals in an image.'),
      ),
    ),
    artists: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Search for images by specific artists (free-text, comma-separated list of artists).',
        ),
      ),
    ),
    collection_codes: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
        ),
      ),
    ),
    collections_filter_type: v.optional(CollectionsFilterTypeSchema),
    compositions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CompositionsFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on image composition.'),
      ),
    ),
    date_from: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
        ),
      ),
    ),
    date_to: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
        ),
      ),
    ),
    download_product: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
      ),
    ),
    editorial_segments: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EditorialSegmentContractSchema),
            ),
          ),
        ),
        v.description('Return only events with a matching editorial segment.'),
      ),
    ),
    embed_content_only: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Restrict search results to embeddable images. The default is false.'),
    ),
    ethnicity: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EthnicityFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter search results based on the ethnicity of individuals in an image.'),
      ),
    ),
    event_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description('Filter based on specific events'),
      ),
    ),
    exclude_keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EditorialImagesFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
        ),
      ),
    ),
    file_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(SearchFileTypeSchema),
            ),
          ),
        ),
        v.description('Return only images having a specific file type.'),
      ),
    ),
    graphical_styles: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EditorialGraphicalStyleSchema),
            ),
          ),
        ),
        v.description('Filter based on graphical style of the image.'),
      ),
    ),
    graphical_styles_filter_type: v.optional(GraphicalStylesFilterTypeSchema),
    include_related_searches: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Specifies whether or not to include related searches in the response. The default is false.',
      ),
    ),
    keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    minimum_size: v.optional(TeeShirtSizeSchema),
    number_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(NumberOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on the number of people in the image.'),
      ),
    ),
    orientations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImageOrientationRequestSchema),
            ),
          ),
        ),
        v.description('Return only images with selected aspect ratios.'),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Request results starting at a page number (default is 1).'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description(
        'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      ),
      v.metadata({ default: 30 }),
    ),
    phrase: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Search images using a search phrase.')),
    ),
    sort_order: v.optional(SortOrderSchema),
    specific_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Return only images associated with specific people (using a comma-delimited list).',
        ),
      ),
    ),
    minimum_quality_rank: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
        ),
      ),
    ),
    facet_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EditorialImageSearchFacetsFieldsSchema),
            ),
          ),
        ),
        v.description(
          'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        ),
      ),
    ),
    include_facets: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Specifies whether or not to include facets in the result set. Default is "false".',
        ),
      ),
    ),
    facet_max_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '300',
      ),
      v.description('Specifies the maximum number of facets to return per type. Default is 300.'),
      v.metadata({ default: 300 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: EditorialImageSearchResultsSchema,
})

export const getV3SearchVideosCreativeHandler = defineHandler({
  query: v.object({
    age_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AgeOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Provides filtering according to the age of individuals in a video.'),
      ),
    ),
    artists: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Search for videos by specific artists (free-text, comma-separated list of artists).',
        ),
      ),
    ),
    aspect_ratios: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoAspectRatioFilterTypeSchema),
            ),
          ),
        ),
        v.description('Search for videos by specific aspect ratios.'),
      ),
    ),
    collection_codes: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description('Provides filtering by collection code.'),
      ),
    ),
    collections_filter_type: v.optional(CollectionsFilterTypeSchema),
    compositions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CompositionsFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on video composition.'),
      ),
    ),
    download_product: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
      ),
    ),
    exclude_nudity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description('Excludes videos containing nudity. The default is false.'),
    ),
    exclude_editorial_use_only: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
        ),
      ),
    ),
    exclude_keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreativeVideosFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        ),
      ),
    ),
    format_available: v.optional(VideoFormatsRequestSchema),
    frame_rates: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoFrameRatesSchema),
            ),
          ),
        ),
        v.description('Provides filtering by video frame rate (frames/second).'),
      ),
    ),
    image_techniques: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImageTechniquesFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on image technique.'),
      ),
    ),
    include_related_searches: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Specifies whether or not to include related searches in the response. The default is false.',
      ),
    ),
    keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    license_models: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(LicenseModelVideoRequestSchema),
            ),
          ),
        ),
        v.description('Specifies the video licensing model(s).'),
      ),
    ),
    orientations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoOrientationRequestSchema),
            ),
          ),
        ),
        v.description('Return only videos with selected orientations.'),
      ),
    ),
    min_clip_length: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.description('Provides filtering by minimum length of video clip, in seconds'),
      v.metadata({ default: 0 }),
    ),
    max_clip_length: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.description('Provides filtering by maximum length of video, in seconds'),
      v.metadata({ default: 0 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
      v.metadata({ default: 30 }),
    ),
    phrase: v.pipe(
      v.optional(v.nullable(v.string()), ''),
      v.description('Free-text search query.'),
    ),
    safe_search: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
      ),
    ),
    sort_order: v.optional(CreativeVideoSortOrderSchema),
    release_status: v.optional(ReleaseStatusSchema),
    facet_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreateVideoSearchFacetsFieldsSchema),
            ),
          ),
        ),
        v.description(
          'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        ),
      ),
    ),
    facet_max_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '300',
      ),
      v.description('Specifies the maximum number of facets to return per type. Default is 300.'),
      v.metadata({ default: 300 }),
    ),
    include_facets: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Specifies whether or not to include facets in the result set. Default is "false".',
        ),
      ),
    ),
    viewpoints: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ViewpointsFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on viewpoint.'),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: CreativeVideoSearchResultsSchema,
})

export const getV3SearchVideosCreativeByImageHandler = defineHandler({
  query: v.object({
    asset_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Specifies the Getty video id to use in the search.'),
      ),
    ),
    exclude_editorial_use_only: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
        ),
      ),
    ),
    facet_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreateVideoSearchFacetsFieldsSchema),
            ),
          ),
        ),
        v.description(
          'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
        ),
      ),
    ),
    facet_max_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '300',
      ),
      v.description('Specifies the maximum number of facets to return per type. Default is 300.'),
      v.metadata({ default: 300 }),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreativeVideosFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        ),
      ),
    ),
    image_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Specifies the location of the image to use in the search.'),
      ),
    ),
    include_facets: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Specifies whether or not to include facets in the result set. Default is "false".',
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Request results starting at a page number (default is 1).'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description(
        'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      ),
      v.metadata({ default: 30 }),
    ),
    product_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: CreativeVideoSearchResultsSchema,
})

export const getV3SearchVideosEditorialHandler = defineHandler({
  query: v.object({
    age_of_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AgeOfPeopleFilterTypeSchema),
            ),
          ),
        ),
        v.description('Provides filtering according to the age of individuals in a video.'),
      ),
    ),
    artists: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Search for videos by specific artists (free-text, comma-separated list of artists).',
        ),
      ),
    ),
    aspect_ratios: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoAspectRatioFilterTypeSchema),
            ),
          ),
        ),
        v.description('Search for videos by specific aspect ratios.'),
      ),
    ),
    collection_codes: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description('Provides filtering by collection code.'),
      ),
    ),
    collections_filter_type: v.optional(CollectionsFilterTypeSchema),
    compositions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CompositionsFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on video composition.'),
      ),
    ),
    download_product: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
        ),
      ),
    ),
    editorial_video_types: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EditorialVideoTypeSchema),
            ),
          ),
        ),
        v.description('Allows filtering by types of video.'),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EditorialVideosFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        ),
      ),
    ),
    format_available: v.optional(VideoFormatsRequestSchema),
    frame_rates: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoFrameRatesSchema),
            ),
          ),
        ),
        v.description('Provides filtering by video frame rate (frames/second).'),
      ),
    ),
    image_techniques: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ImageTechniquesFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on image technique.'),
      ),
    ),
    include_related_searches: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.description(
        'Specifies whether or not to include related searches in the response. The default is false.',
      ),
    ),
    keyword_ids: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
          ),
        ),
        v.description(
          'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
        ),
      ),
    ),
    min_clip_length: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.description('Provides filtering by minimum length of video clip, in seconds'),
      v.metadata({ default: 0 }),
    ),
    max_clip_length: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.description('Provides filtering by maximum length of video clip, in seconds'),
      v.metadata({ default: 0 }),
    ),
    orientations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoOrientationRequestSchema),
            ),
          ),
        ),
        v.description('Return only videos with selected orientations.'),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
      v.metadata({ default: 30 }),
    ),
    phrase: v.pipe(
      v.optional(v.nullable(v.string()), ''),
      v.description('Free-text search query.'),
    ),
    sort_order: v.optional(SortOrderSchema),
    specific_people: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description("Allows filtering by specific peoples' names."),
      ),
    ),
    release_status: v.optional(ReleaseStatusSchema),
    facet_fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(EditorialVideoSearchFacetsFieldsSchema),
            ),
          ),
        ),
        v.description(
          'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
        ),
      ),
    ),
    include_facets: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Specifies whether or not to include facets in the result set. Default is "false".',
        ),
      ),
    ),
    facet_max_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '300',
      ),
      v.description('Specifies the maximum number of facets to return per type. Default is 300.'),
      v.metadata({ default: 300 }),
    ),
    viewpoints: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ViewpointsFilterTypeSchema),
            ),
          ),
        ),
        v.description('Filter based on viewpoint.'),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
      'gi-country-code': v.pipe(
        v.string(),
        v.description(
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
        ),
      ),
    }),
  ),
  response: EditorialVideoSearchResultsSchema,
})

export const putV3UsageBatchesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.nullable(v.string()),
      v.description('Specifies a unique batch transaction id to identify the report.'),
    ),
  }),
  json: ReportUsageBatchRequestSchema,
  response: ReportUsageBatchResponseSchema,
})

export const getV3VideosHandler = defineHandler({
  query: v.partial(
    v.object({
      ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ),
        ),
        v.description(
          'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
        ),
      ),
      fields: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3VideosIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.nullable(v.string()),
      v.description('A video id. For more than one video please use the /v3/video endpoint.'),
    ),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(VideoDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3VideosIdDownloadhistoryHandler = defineHandler({
  param: v.object({ id: v.pipe(v.nullable(v.string()), v.description('A video id.')) }),
  query: v.partial(
    v.object({
      company_downloads: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        ),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
  response: AssetDownloadHistoryResultsSchema,
})

export const getV3VideosIdSameSeriesHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.nullable(v.string()), v.description('Identifies an existing video')),
  }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AssociatedVideoDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
      v.metadata({ default: 30 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})

export const getV3VideosIdSimilarHandler = defineHandler({
  param: v.object({ id: v.pipe(v.nullable(v.string()), v.description('A video id.')) }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(AssociatedVideoDetailFieldValuesSchema),
            ),
          ),
        ),
        v.description(
          "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.description('Identifies page to return. Default is 1.'),
      v.metadata({ default: 1 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '30',
      ),
      v.description('Specifies page size. Default is 30, maximum page_size is 100.'),
      v.metadata({ default: 30 }),
    ),
  }),
  header: v.partial(
    v.object({
      'accept-language': v.pipe(
        v.string(),
        v.description(
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
        ),
      ),
    }),
  ),
})
