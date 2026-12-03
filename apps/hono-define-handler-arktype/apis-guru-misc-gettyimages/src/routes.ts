import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ExtendedLicensesSchema = type(
  "'multiseat' | 'unlimited' | 'resale' | 'indemnification'",
)

export type ExtendedLicenses = typeof ExtendedLicensesSchema.infer

export const AcquireAssetLicensesRequestSchema = type({
  extended_licenses: type(ExtendedLicensesSchema).array(),
  'use_team_credits?': type('boolean').describe('Defaults to false.'),
  '+': 'reject',
})

export type AcquireAssetLicensesRequest = typeof AcquireAssetLicensesRequestSchema.infer

export const BoardAssetSchema = type({ asset_id: 'string', '+': 'reject' })

export type BoardAsset = typeof BoardAssetSchema.infer

export const AddBoardAssetsResultSchema = type({
  'assets_added?': type(type(BoardAssetSchema).array()).or('null'),
  'assets_not_added?': 'string[] | null',
  '+': 'reject',
})

export type AddBoardAssetsResult = typeof AddBoardAssetsResultSchema.infer

export const AffiliateImageUrlsSchema = type({
  'large?': 'string | null',
  'large_height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'large_width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'medium?': 'string | null',
  'medium_height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'medium_width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'small?': 'string | null',
  'small_height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'small_width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AffiliateImageUrls = typeof AffiliateImageUrlsSchema.infer

export const AffiliateImageSchema = type({
  'caption?': 'string | null',
  'destination_url?': 'string | null',
  'id?': 'string | null',
  'preview_urls?': AffiliateImageUrlsSchema,
  'title?': 'string | null',
  '+': 'reject',
})

export type AffiliateImage = typeof AffiliateImageSchema.infer

export const AutoCorrectionsSchema = type({ 'phrase?': 'string | null', '+': 'reject' })

export type AutoCorrections = typeof AutoCorrectionsSchema.infer

export const AffiliateImageSearchResponseSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'images?': type(type(AffiliateImageSchema).array()).or('null'),
  '+': 'reject',
})

export type AffiliateImageSearchResponse = typeof AffiliateImageSearchResponseSchema.infer

export const AffiliateSearchStyleSchema = type("'photography' | 'vector'").describe(
  'Specifies the graphical style of images desired.',
)

export type AffiliateSearchStyle = typeof AffiliateSearchStyleSchema.infer

export const AffiliateVideoUrlsSchema = type({
  'large_motion?': 'string | null',
  'large_still?': 'string | null',
  'medium_still?': 'string | null',
  'small_motion?': 'string | null',
  'small_still?': 'string | null',
  '+': 'reject',
})

export type AffiliateVideoUrls = typeof AffiliateVideoUrlsSchema.infer

export const AffiliateVideoSchema = type({
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'destination_url?': 'string | null',
  'id?': 'string | null',
  'preview_urls?': AffiliateVideoUrlsSchema,
  'title?': 'string | null',
  '+': 'reject',
})

export type AffiliateVideo = typeof AffiliateVideoSchema.infer

export const AffiliateVideoSearchResponseSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'videos?': type(type(AffiliateVideoSchema).array()).or('null'),
  '+': 'reject',
})

export type AffiliateVideoSearchResponse = typeof AffiliateVideoSearchResponseSchema.infer

export const AgeOfPeopleFilterTypeSchema = type.enumerated(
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
)

export type AgeOfPeopleFilterType = typeof AgeOfPeopleFilterTypeSchema.infer

export const AllowedUseSchema = type({
  'how_can_i_use_it?': type('string | null').describe('Indicates how the asset can be used'),
  'release_info?': type('string | null').describe('Indicates release status'),
  'usage_restrictions?': type('string[] | null').describe(
    'Indicates asset usage restriction, if any',
  ),
  '+': 'reject',
})

export type AllowedUse = typeof AllowedUseSchema.infer

export const ArtistSchema = type({ 'name?': 'string | null', '+': 'reject' })

export type Artist = typeof ArtistSchema.infer

export const ArtistsImageSearchFieldValuesSchema = type.enumerated(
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
)

export type ArtistsImageSearchFieldValues = typeof ArtistsImageSearchFieldValuesSchema.infer

export const ArtistsVideoSearchFieldValuesSchema = type.enumerated(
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
)

export type ArtistsVideoSearchFieldValues = typeof ArtistsVideoSearchFieldValuesSchema.infer

export const DisplaySizeSchema = type({
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type DisplaySize = typeof DisplaySizeSchema.infer

export const AssetSchema = type({
  'asset_type?': 'string | null',
  'date_added?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display_sizes?': type(type(DisplaySizeSchema).array()).or('null'),
  'id?': 'string | null',
  '+': 'reject',
})

export type Asset = typeof AssetSchema.infer

export const ChangedAssetDetailSchema = type({
  'asset_changed_utc_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Contains the date of the asset change.'),
  'asset_lifecycle?': type('string | null').describe(
    'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
  ),
  'asset_type?': type('string | null').describe(
    'Contains the type of asset this asset change is (i.e. "Image").',
  ),
  'id?': type('string | null').describe('Contains the Id for the asset change.'),
  'uri?': type('string | null').describe(
    'Contains the asset download URL for assets with an AssetLifecycle of "New."',
  ),
  '+': 'reject',
})

export type ChangedAssetDetail = typeof ChangedAssetDetailSchema.infer

export const AssetChangesSchema = type({
  'change_set_id?': type('string | null').describe(
    'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
  ),
  'changed_assets?': type(type(ChangedAssetDetailSchema).array())
    .or('null')
    .describe('Contains a list of ChangedAssetList results for the query.'),
  '+': 'reject',
})

export type AssetChanges = typeof AssetChangesSchema.infer

export const AssetDownloadHistoryResultsSchema = type({
  'downloads?': 'unknown | null',
  'id?': 'string | null',
  '+': 'reject',
})

export type AssetDownloadHistoryResults = typeof AssetDownloadHistoryResultsSchema.infer

export const AssetEventSchema = type({
  'asset_id?': 'string | null',
  'email_address?': 'string | null',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type AssetEvent = typeof AssetEventSchema.infer

export const AssetFamilySchema = type("'NotSet' | 'Editorial' | 'Creative' | 'Both'")

export type AssetFamily = typeof AssetFamilySchema.infer

export const AssetIdFromOrderSchema = type({ 'id?': 'string | null', '+': 'reject' })

export type AssetIdFromOrder = typeof AssetIdFromOrderSchema.infer

export const AssetLicenseNameSchema = type(
  "'Standard' | 'Multiseat' | 'Unlimited' | 'Resale' | 'Indemnification'",
)

export type AssetLicenseName = typeof AssetLicenseNameSchema.infer

export const AssetLicensingResponseSchema = type({
  'acquired_licenses?': type(type(ExtendedLicensesSchema).array()).or('null'),
  'credits_used?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AssetLicensingResponse = typeof AssetLicensingResponseSchema.infer

export const AssetTypeSchema = type("'NotSet' | 'Image' | 'Film' | 'Music'")

export type AssetType = typeof AssetTypeSchema.infer

export const AssociatedVideoDetailFieldValuesSchema = type.enumerated(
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
)

export type AssociatedVideoDetailFieldValues = typeof AssociatedVideoDetailFieldValuesSchema.infer

export const BlendedImageSortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'random'",
)

export type BlendedImageSortOrder = typeof BlendedImageSortOrderSchema.infer

export const VideoSearchItemDisplaySizeSchema = type({
  'aspect_ratio?': 'string | null',
  'is_watermarked?': 'boolean',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type VideoSearchItemDisplaySize = typeof VideoSearchItemDisplaySizeSchema.infer

export const IStockLicenseSchema = type({
  'credits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'license_type?': AssetLicenseNameSchema,
  '+': 'reject',
})

export type IStockLicense = typeof IStockLicenseSchema.infer

export const KeywordSchema = type({
  'entity_types?': 'string[] | null',
  'entity_uris?': 'string[] | null',
  'keyword_id?': 'string | null',
  'relevance?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'text?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type Keyword = typeof KeywordSchema.infer

export const DownloadSchema = type({
  'agreement_name?': 'string | null',
  'product_id?': 'string | null',
  'product_type?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type Download = typeof DownloadSchema.infer

export const ReferralDestinationSchema = type({
  'site_name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type ReferralDestination = typeof ReferralDestinationSchema.infer

export const BlendedVideoSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(VideoSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'era?': 'string | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'mastered_to?': 'string | null',
  'originally_shot_on?': 'string | null',
  'product_types?': 'string[] | null',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'shot_speed?': 'string | null',
  'source?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type BlendedVideoSearchItem = typeof BlendedVideoSearchItemSchema.infer

export const EntertainmentSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type Entertainment = typeof EntertainmentSchema.infer

export const FacetEventSchema = type({
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type FacetEvent = typeof FacetEventSchema.infer

export const LocationSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type Location = typeof LocationSchema.infer

export const SpecificPeopleSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type SpecificPeople = typeof SpecificPeopleSchema.infer

export const SearchFacetsResponseSchema = type({
  'artists?': type(type(ArtistSchema).array()).or('null'),
  'entertainment?': type(type(EntertainmentSchema).array()).or('null'),
  'events?': type(type(FacetEventSchema).array()).or('null'),
  'locations?': type(type(LocationSchema).array()).or('null'),
  'specific_people?': type(type(SpecificPeopleSchema).array()).or('null'),
  '+': 'reject',
})

export type SearchFacetsResponse = typeof SearchFacetsResponseSchema.infer

export const RelatedSearchSchema = type({
  'phrase?': 'string | null',
  'url?': 'string | null',
  '+': 'reject',
})

export type RelatedSearch = typeof RelatedSearchSchema.infer

export const BlendedVideoSearchResultsSchema = type({
  'facets?': SearchFacetsResponseSchema,
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videos?': type(type(BlendedVideoSearchItemSchema).array()).or('null'),
  '+': 'reject',
})

export type BlendedVideoSearchResults = typeof BlendedVideoSearchResultsSchema.infer

export const BlendedVideosFieldValuesSchema = type.enumerated(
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
)

export type BlendedVideosFieldValues = typeof BlendedVideosFieldValuesSchema.infer

export const BoardCommentPermissionsSchema = type({ 'can_add_comment?': 'boolean', '+': 'reject' })

export type BoardCommentPermissions = typeof BoardCommentPermissionsSchema.infer

export const BoardCreatedSchema = type({ 'id?': 'string | null', '+': 'reject' })

export type BoardCreated = typeof BoardCreatedSchema.infer

export const LinksSchema = type({
  'invitation?': 'string | null',
  'share?': 'string | null',
  '+': 'reject',
})

export type Links = typeof LinksSchema.infer

export const BoardPermissionsSchema = type({
  'can_add_assets?': 'boolean',
  'can_delete_board?': 'boolean',
  'can_invite_to_board?': 'boolean',
  'can_remove_assets?': 'boolean',
  'can_update_description?': 'boolean',
  'can_update_name?': 'boolean',
  '+': 'reject',
})

export type BoardPermissions = typeof BoardPermissionsSchema.infer

export const BoardDetailSchema = type({
  'asset_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'assets?': type(type(AssetSchema).array()).or('null'),
  'comment_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'date_last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string | null',
  'id?': 'string | null',
  'links?': LinksSchema,
  'name?': 'string | null',
  'permissions?': BoardPermissionsSchema,
  '+': 'reject',
})

export type BoardDetail = typeof BoardDetailSchema.infer

export const BoardInfoSchema = type({
  'description?': 'string | null',
  name: 'string',
  '+': 'reject',
})

export type BoardInfo = typeof BoardInfoSchema.infer

export const BoardListBoardSchema = type({
  'asset_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'board_relationship?': 'string | null',
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'date_last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string | null',
  'hero_asset?': AssetSchema,
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type BoardListBoard = typeof BoardListBoardSchema.infer

export const BoardListSchema = type({
  'board_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'boards?': type(type(BoardListBoardSchema).array()).or('null'),
  '+': 'reject',
})

export type BoardList = typeof BoardListSchema.infer

export const BoardRelationshipSchema = type("'owned' | 'invited'")

export type BoardRelationship = typeof BoardRelationshipSchema.infer

export const BoardSortOrderSchema = type(
  "'date_last_updated_descending' | 'date_last_updated_ascending' | 'name_ascending' | 'name_decending'",
)

export type BoardSortOrder = typeof BoardSortOrderSchema.infer

export const ChannelSchema = type({
  'AssetChangeType?': 'string | null',
  'AssetFamily?': AssetFamilySchema,
  'AssetType?': AssetTypeSchema,
  'ChannelId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'CreateDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Metadata?': 'string | null',
  'NotificationCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'OldestChangeNotificationDateUtc?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type Channel = typeof ChannelSchema.infer

export const CollaboratorSchema = type({
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  '+': 'reject',
})

export type Collaborator = typeof CollaboratorSchema.infer

export const CollectionSchema = type({
  'asset_family?': 'string | null',
  'code?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'license_model?': 'string | null',
  'name?': 'string | null',
  'product_types?': 'string[] | null',
  '+': 'reject',
})

export type Collection = typeof CollectionSchema.infer

export const CollectionsFilterTypeSchema = type("'include' | 'exclude'")

export type CollectionsFilterType = typeof CollectionsFilterTypeSchema.infer

export const CollectionsListSchema = type({
  'collections?': type(type(CollectionSchema).array()).or('null'),
  '+': 'reject',
})

export type CollectionsList = typeof CollectionsListSchema.infer

export const CommentPermissionsSchema = type({ 'can_delete_comment?': 'boolean', '+': 'reject' })

export type CommentPermissions = typeof CommentPermissionsSchema.infer

export const CommentSchema = type({
  'created_by?': CollaboratorSchema,
  'date_created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string | null',
  'permissions?': CommentPermissionsSchema,
  'text?': 'string | null',
  '+': 'reject',
})

export type Comment = typeof CommentSchema.infer

export const CommentCreatedSchema = type({ 'id?': 'string | null', '+': 'reject' })

export type CommentCreated = typeof CommentCreatedSchema.infer

export const CommentRequestSchema = type({ 'text?': 'string | null', '+': 'reject' })

export type CommentRequest = typeof CommentRequestSchema.infer

export const CommentsListSchema = type({
  'comments?': type(type(CommentSchema).array()).or('null'),
  'permissions?': BoardCommentPermissionsSchema,
  '+': 'reject',
})

export type CommentsList = typeof CommentsListSchema.infer

export const CompositionsFilterTypeSchema = type(
  "'abstract' | 'candid' | 'close_up' | 'copy_space' | 'cut_out' | 'full_frame' | 'full_length' | 'headshot' | 'looking_at_camera' | 'macro' | 'portrait' | 'sparse' | 'still_life' | 'three_quarter_length' | 'waist_up'",
)

export type CompositionsFilterType = typeof CompositionsFilterTypeSchema.infer

export const ContributorSchema = type({
  'display_name?': type('string | null').describe("The contributor's display name"),
  'member_name?': type('string | null').describe("The contributor's member name"),
  '+': 'reject',
}).describe('Contributor information for an image or video')

export type Contributor = typeof ContributorSchema.infer

export const CountrySchema = type({
  'iso_alpha_2?': 'string | null',
  'iso_alpha_3?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type Country = typeof CountrySchema.infer

export const CountriesListSchema = type({
  'countries?': type(type(CountrySchema).array()).or('null'),
  '+': 'reject',
})

export type CountriesList = typeof CountriesListSchema.infer

export const CreateImageSearchFacetsFieldsSchema = type("'artists' | 'locations'")

export type CreateImageSearchFacetsFields = typeof CreateImageSearchFacetsFieldsSchema.infer

export const CreateVideoSearchFacetsFieldsSchema = type("'artists' | 'locations'")

export type CreateVideoSearchFacetsFields = typeof CreateVideoSearchFacetsFieldsSchema.infer

export const ImageSearchItemDisplaySizeSchema = type({
  'is_watermarked?': 'boolean',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItemDisplaySize = typeof ImageSearchItemDisplaySizeSchema.infer

export const MaxDimensionsSchema = type({
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MaxDimensions = typeof MaxDimensionsSchema.infer

export const ImageSearchItemCreativeSchema = type({
  'allowed_use?': AllowedUseSchema,
  'alternative_ids?': type(type({ '[string]': 'string' })).or('null'),
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'call_for_image?': 'boolean',
  'caption?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_camera_shot?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(ImageSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'graphical_style?': 'string | null',
  'id?': 'string | null',
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'max_dimensions?': MaxDimensionsSchema,
  'orientation?': 'string | null',
  'quality_rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'title?': 'string | null',
  'uri_oembed?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItemCreative = typeof ImageSearchItemCreativeSchema.infer

export const CreativeImageSearchResultsSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'images?': type(type(ImageSearchItemCreativeSchema).array()).or('null'),
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type CreativeImageSearchResults = typeof CreativeImageSearchResultsSchema.infer

export const CreativeImageSortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'random'",
)

export type CreativeImageSortOrder = typeof CreativeImageSortOrderSchema.infer

export const CreativeImagesFieldValuesSchema = type.enumerated(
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
)

export type CreativeImagesFieldValues = typeof CreativeImagesFieldValuesSchema.infer

export const CreativeVideoSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(VideoSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'era?': 'string | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'mastered_to?': 'string | null',
  'originally_shot_on?': 'string | null',
  'product_types?': 'string[] | null',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'shot_speed?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type CreativeVideoSearchItem = typeof CreativeVideoSearchItemSchema.infer

export const CreativeVideoSearchResultsSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'facets?': SearchFacetsResponseSchema,
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videos?': type(type(CreativeVideoSearchItemSchema).array()).or('null'),
  '+': 'reject',
})

export type CreativeVideoSearchResults = typeof CreativeVideoSearchResultsSchema.infer

export const CreativeVideoSortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'random'",
)

export type CreativeVideoSortOrder = typeof CreativeVideoSortOrderSchema.infer

export const CreativeVideosFieldValuesSchema = type.enumerated(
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
)

export type CreativeVideosFieldValues = typeof CreativeVideosFieldValuesSchema.infer

export const CuratedSetSchema = type({
  'assets?': 'string[] | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_last_updated?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'description?': 'string | null',
  'hero_image_uri?': 'string | null',
  'keywords?': 'string[] | null',
  'set_id?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type CuratedSet = typeof CuratedSetSchema.infer

export const CustomerInfoResponseSchema = type({
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  'middle_name?': 'string | null',
  '+': 'reject',
})

export type CustomerInfoResponse = typeof CustomerInfoResponseSchema.infer

export const DimensionsSchema = type({
  'dpi?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'height?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'width?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type Dimensions = typeof DimensionsSchema.infer

export const DownloadDetailsSchema = type({
  'download_notes?': 'string | null',
  'project_code?': 'string | null',
  '+': 'reject',
})

export type DownloadDetails = typeof DownloadDetailsSchema.infer

export const DownloadFileTypeSchema = type("'eps' | 'jpg'")

export type DownloadFileType = typeof DownloadFileTypeSchema.infer

export const DownloadRequirementsSchema = type({
  'is_note_required?': 'boolean',
  'is_project_code_required?': 'boolean',
  'project_codes?': 'string[] | null',
  '+': 'reject',
})

export type DownloadRequirements = typeof DownloadRequirementsSchema.infer

export const EditorialGraphicalStyleSchema = type("'photography' | 'illustration' | 'vector'")

export type EditorialGraphicalStyle = typeof EditorialGraphicalStyleSchema.infer

export const EditorialImageSearchFacetsFieldsSchema = type(
  "'artists' | 'events' | 'locations' | 'specific_people'",
)

export type EditorialImageSearchFacetsFields = typeof EditorialImageSearchFacetsFieldsSchema.infer

export const EditorialSourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EditorialSource = typeof EditorialSourceSchema.infer

export const ImageSearchItemEditorialSchema = type({
  'allowed_use?': AllowedUseSchema,
  'alternative_ids?': type(type({ '[string]': 'string' })).or('null'),
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'call_for_image?': 'boolean',
  'caption?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_camera_shot?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(ImageSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'editorial_segments?': 'string[] | null',
  'editorial_source?': EditorialSourceSchema,
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'graphical_style?': 'string | null',
  'id?': 'string | null',
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'max_dimensions?': MaxDimensionsSchema,
  'orientation?': 'string | null',
  'people?': 'string[] | null',
  'product_types?': 'string[] | null',
  'quality_rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'title?': 'string | null',
  'uri_oembed?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItemEditorial = typeof ImageSearchItemEditorialSchema.infer

export const EditorialImageSearchResultsSchema = type({
  'images?': type(type(ImageSearchItemEditorialSchema).array()).or('null'),
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EditorialImageSearchResults = typeof EditorialImageSearchResultsSchema.infer

export const EditorialImagesFieldValuesSchema = type.enumerated(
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
)

export type EditorialImagesFieldValues = typeof EditorialImagesFieldValuesSchema.infer

export const EditorialSegmentContractSchema = type(
  "'archival' | 'entertainment' | 'news' | 'publicity' | 'royalty' | 'sport'",
)

export type EditorialSegmentContract = typeof EditorialSegmentContractSchema.infer

export const EditorialVideoSearchFacetsFieldsSchema = type(
  "'artists' | 'events' | 'locations' | 'specific_people'",
)

export type EditorialVideoSearchFacetsFields = typeof EditorialVideoSearchFacetsFieldsSchema.infer

export const EditorialVideoSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'caption?': 'string | null',
  'clip_length?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(VideoSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'era?': 'string | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'mastered_to?': 'string | null',
  'originally_shot_on?': 'string | null',
  'product_types?': 'string[] | null',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'shot_speed?': 'string | null',
  'source?': 'string | null',
  'title?': 'string | null',
  '+': 'reject',
})

export type EditorialVideoSearchItem = typeof EditorialVideoSearchItemSchema.infer

export const EditorialVideoSearchResultsSchema = type({
  'facets?': SearchFacetsResponseSchema,
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'videos?': type(type(EditorialVideoSearchItemSchema).array()).or('null'),
  '+': 'reject',
})

export type EditorialVideoSearchResults = typeof EditorialVideoSearchResultsSchema.infer

export const EditorialVideoTypeSchema = type("'raw' | 'produced'")

export type EditorialVideoType = typeof EditorialVideoTypeSchema.infer

export const EditorialVideosFieldValuesSchema = type.enumerated(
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
)

export type EditorialVideosFieldValues = typeof EditorialVideosFieldValuesSchema.infer

export const EthnicityFilterTypeSchema = type(
  "'black' | 'caucasian' | 'east_asian' | 'hispanic_latino' | 'japanese' | 'middle_eastern' | 'mixed_race_person' | 'multiethnic_group' | 'native_american_first_nations' | 'pacific_islander' | 'south_asian' | 'southeast_asian'",
)

export type EthnicityFilterType = typeof EthnicityFilterTypeSchema.infer

export const HeroImageDisplaySizeSchema = type({
  'is_watermarked?': 'boolean',
  'name?': 'string | null',
  'uri?': 'string | null',
  '+': 'reject',
})

export type HeroImageDisplaySize = typeof HeroImageDisplaySizeSchema.infer

export const HeroImageSchema = type({
  'display_sizes?': type(type(HeroImageDisplaySizeSchema).array()).or('null'),
  'id?': 'string | null',
  '+': 'reject',
})

export type HeroImage = typeof HeroImageSchema.infer

export const LocationEventSchema = type({
  'city?': 'string | null',
  'country?': 'string | null',
  'state_province?': 'string | null',
  'venue?': 'string | null',
  '+': 'reject',
})

export type LocationEvent = typeof LocationEventSchema.infer

export const EventSchema = type({
  'child_event_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'editorial_segments?': 'string[] | null',
  'hero_image?': HeroImageSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'image_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'location?': LocationEventSchema,
  'name?': 'string | null',
  'start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type Event = typeof EventSchema.infer

export const EventDetailFieldValuesSchema = type(
  "'id' | 'child_event_count' | 'editorial_segments' | 'hero_image' | 'image_count' | 'location' | 'name' | 'start_date' | 'type'",
)

export type EventDetailFieldValues = typeof EventDetailFieldValuesSchema.infer

export const EventFieldValuesSchema = type(
  "'id' | 'child_event_count' | 'editorial_segments' | 'hero_image' | 'image_count' | 'keywords' | 'location' | 'name' | 'start_date' | 'type'",
)

export type EventFieldValues = typeof EventFieldValuesSchema.infer

export const EventSearchSortOrderSchema = type("'newest' | 'oldest'")

export type EventSearchSortOrder = typeof EventSearchSortOrderSchema.infer

export const EventsSearchResultSchema = type({
  'events?': type(type(EventSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type EventsSearchResult = typeof EventsSearchResultSchema.infer

export const UserSchema = type({
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  'middle_name?': 'string | null',
  'username?': 'string | null',
  '+': 'reject',
})

export type User = typeof UserSchema.infer

export const HistoricalDownloadSchema = type({
  'agreement_name?': 'string | null',
  'asset_type?': 'string | null',
  'date_downloaded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dimensions?': DimensionsSchema,
  'download_details?': DownloadDetailsSchema,
  'download_source?': 'string | null',
  'id?': 'string | null',
  'product_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'product_type?': 'string | null',
  'size_name?': 'string | null',
  'thumb_uri?': 'string | null',
  'user?': UserSchema,
  '+': 'reject',
})

export type HistoricalDownload = typeof HistoricalDownloadSchema.infer

export const GetDownloadsResponseSchema = type({
  'downloads?': type(type(HistoricalDownloadSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type GetDownloadsResponse = typeof GetDownloadsResponseSchema.infer

export const GetSendEventsResponseSchema = type({
  'asset_send_events?': type(type(AssetEventSchema).array()).or('null'),
  'last_offset?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type GetSendEventsResponse = typeof GetSendEventsResponseSchema.infer

export const GraphicalStyleSchema = type("'fine_art' | 'illustration' | 'photography' | 'vector'")

export type GraphicalStyle = typeof GraphicalStyleSchema.infer

export const GraphicalStylesFilterTypeSchema = type("'include' | 'exclude'")

export type GraphicalStylesFilterType = typeof GraphicalStylesFilterTypeSchema.infer

export const ImageDetailFieldValuesSchema = type.enumerated(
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
)

export type ImageDetailFieldValues = typeof ImageDetailFieldValuesSchema.infer

export const ImageOrientationRequestSchema = type(
  "'horizontal' | 'vertical' | 'square' | 'panoramic_horizontal' | 'panoramic_vertical'",
)

export type ImageOrientationRequest = typeof ImageOrientationRequestSchema.infer

export const ImageSearchItemSchema = type({
  'allowed_use?': AllowedUseSchema,
  'alternative_ids?': type(type({ '[string]': 'string' })).or('null'),
  'artist?': 'string | null',
  'asset_family?': 'string | null',
  'call_for_image?': 'boolean',
  'caption?': 'string | null',
  'collection_code?': 'string | null',
  'collection_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'collection_name?': 'string | null',
  'color_type?': 'string | null',
  'copyright?': 'string | null',
  'date_camera_shot?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'date_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'display_sizes?': type(type(ImageSearchItemDisplaySizeSchema).array()).or('null'),
  'download_product?': 'string | null',
  'editorial_segments?': 'string[] | null',
  'event_ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'graphical_style?': 'string | null',
  'id?': 'string | null',
  'istock_licenses?': type(type(IStockLicenseSchema).array()).or('null'),
  'keywords?': type(type(KeywordSchema).array()).or('null'),
  'largest_downloads?': type(type(DownloadSchema).array()).or('null'),
  'license_model?': 'string | null',
  'max_dimensions?': MaxDimensionsSchema,
  'orientation?': 'string | null',
  'people?': 'string[] | null',
  'product_types?': 'string[] | null',
  'quality_rank?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'referral_destinations?': type(type(ReferralDestinationSchema).array()).or('null'),
  'title?': 'string | null',
  'uri_oembed?': 'string | null',
  '+': 'reject',
})

export type ImageSearchItem = typeof ImageSearchItemSchema.infer

export const ImageSearchItemSearchResultsSchema = type({
  'images?': type(type(ImageSearchItemSchema).array()).or('null'),
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ImageSearchItemSearchResults = typeof ImageSearchItemSearchResultsSchema.infer

export const ImageTechniquesFilterTypeSchema = type(
  "'realtime' | 'time_lapse' | 'slow_motion' | 'color' | 'black_and_white' | 'animation' | 'selective_focus'",
)

export type ImageTechniquesFilterType = typeof ImageTechniquesFilterTypeSchema.infer

export const ImagesDetailResultsSchema = type({
  'images?': 'unknown | null',
  'images_not_found?': 'string[] | null',
  '+': 'reject',
})

export type ImagesDetailResults = typeof ImagesDetailResultsSchema.infer

export const ImagesFieldValuesSchema = type.enumerated(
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
)

export type ImagesFieldValues = typeof ImagesFieldValuesSchema.infer

export const LicenseModelImageRequestSchema = type("'rightsmanaged' | 'royaltyfree'")

export type LicenseModelImageRequest = typeof LicenseModelImageRequestSchema.infer

export const LicenseModelVideoRequestSchema = type("'rightsready' | 'royaltyfree'")

export type LicenseModelVideoRequest = typeof LicenseModelVideoRequestSchema.infer

export const LogLevelSchema = type(
  "'Trace' | 'Debug' | 'Information' | 'Warning' | 'Error' | 'Critical' | 'None'",
)

export type LogLevel = typeof LogLevelSchema.infer

export const MemcachedLogEntrySchema = type({
  'ExceptionMessage?': 'string | null',
  'LogLevel?': LogLevelSchema,
  'Message?': 'string | null',
  'Time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type MemcachedLogEntry = typeof MemcachedLogEntrySchema.infer

export const NumberOfPeopleFilterTypeSchema = type("'none' | 'one' | 'two' | 'group'")

export type NumberOfPeopleFilterType = typeof NumberOfPeopleFilterTypeSchema.infer

export const OrderNotesSchema = type({
  'licensee_name?': 'string | null',
  'ordered_by?': 'string | null',
  'project_title?': 'string | null',
  'purchase_order_number?': 'string | null',
  '+': 'reject',
})

export type OrderNotes = typeof OrderNotesSchema.infer

export const OrderDetailSchema = type({
  'assets?': type(type(AssetIdFromOrderSchema).array()).or('null'),
  'end_client?': 'string | null',
  'id?': 'string | null',
  'invoice_number?': 'string | null',
  'notes?': OrderNotesSchema,
  'order_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type OrderDetail = typeof OrderDetailSchema.infer

export const OverageDetailsSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'overages_reached?': 'boolean | null',
  'remaining?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type OverageDetails = typeof OverageDetailsSchema.infer

export const PremiumAccessDownloadDataSchema = type({
  'download_notes?': 'string | null',
  'project_code?': 'string | null',
  '+': 'reject',
})

export type PremiumAccessDownloadData = typeof PremiumAccessDownloadDataSchema.infer

export const PreviousAssetPurchaseSchema = type({
  'asset_id?': 'string | null',
  'asset_type?': 'string | null',
  'date_purchased?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'download_uri?': 'string | null',
  'file_size_in_bytes?': 'string | null',
  'license_model?': 'string | null',
  'order_id?': 'string | null',
  'purchased_by?': 'string | null',
  'size_name?': 'string | null',
  'thumb_uri?': 'string | null',
  '+': 'reject',
})

export type PreviousAssetPurchase = typeof PreviousAssetPurchaseSchema.infer

export const PreviousAssetPurchasesSchema = type({
  'previous_purchases?': type(type(PreviousAssetPurchaseSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PreviousAssetPurchases = typeof PreviousAssetPurchasesSchema.infer

export const PreviousPurchaseSchema = type({
  'date_purchased?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'image_id?': 'string | null',
  'license_model?': 'string | null',
  'order_id?': 'string | null',
  'thumb_uri?': 'string | null',
  '+': 'reject',
})

export type PreviousPurchase = typeof PreviousPurchaseSchema.infer

export const PreviousPurchasesSchema = type({
  'previous_purchases?': type(type(PreviousPurchaseSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type PreviousPurchases = typeof PreviousPurchasesSchema.infer

export const ProductStatusSchema = type("'active' | 'inactive'")

export type ProductStatus = typeof ProductStatusSchema.infer

export const ProductTypeResponseSchema = type(
  "'easyaccess' | 'editorialsubscription' | 'imagepack' | 'premiumaccess' | 'royaltyfreesubscription' | 'creditpack'",
)

export type ProductTypeResponse = typeof ProductTypeResponseSchema.infer

export const ProductSchema = type({
  'agreement_name?': 'string | null',
  'application_website?': 'string | null',
  'credits_remaining?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'download_limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'download_limit_duration?': 'string | null',
  'download_limit_reset_utc_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'download_requirements?': DownloadRequirementsSchema,
  'downloads_remaining?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'expiration_utc_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'imagepack_resolution?': 'string | null',
  'name?': 'string | null',
  'overage?': OverageDetailsSchema,
  'status?': ProductStatusSchema,
  'team_credits?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'type?': ProductTypeResponseSchema,
  '+': 'reject',
})

export type Product = typeof ProductSchema.infer

export const ProductFieldValuesSchema = type("'download_requirements'")

export type ProductFieldValues = typeof ProductFieldValuesSchema.infer

export const ProductStatusRequestSchema = type("'all' | 'active' | 'inactive'")

export type ProductStatusRequest = typeof ProductStatusRequestSchema.infer

export const ProductTypeForDownloadsSchema = type(
  "'easyaccess' | 'editorialsubscription' | 'imagepack' | 'premiumaccess' | 'royaltyfreesubscription' | 'creditpack'",
)

export type ProductTypeForDownloads = typeof ProductTypeForDownloadsSchema.infer

export const ProductsResultSchema = type({
  'products?': type(type(ProductSchema).array()).or('null'),
  '+': 'reject',
})

export type ProductsResult = typeof ProductsResultSchema.infer

export const ReleaseStatusSchema = type("'release_not_important' | 'fully_released'")

export type ReleaseStatus = typeof ReleaseStatusSchema.infer

export const SearchByImageResourceResultsSchema = type({
  'auto_corrections?': AutoCorrectionsSchema,
  'facets?': SearchFacetsResponseSchema,
  'image_fingerprint?': 'string | null',
  'images?': 'unknown | null',
  'related_searches?': type(type(RelatedSearchSchema).array()).or('null'),
  'result_count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SearchByImageResourceResults = typeof SearchByImageResourceResultsSchema.infer

export const SearchFileTypeSchema = type("'eps' | 'jpg'")

export type SearchFileType = typeof SearchFileTypeSchema.infer

export const SelfResultSchema = type({
  'email?': 'string | null',
  'id?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type SelfResult = typeof SelfResultSchema.infer

export const SortOrderSchema = type(
  "'best_match' | 'most_popular' | 'newest' | 'oldest' | 'random'",
)

export type SortOrder = typeof SortOrderSchema.infer

export const TeeShirtSizeSchema = type(
  "'x_small' | 'small' | 'medium' | 'large' | 'x_large' | 'xx_large' | 'vector'",
)

export type TeeShirtSize = typeof TeeShirtSizeSchema.infer

export const TerritoryRestrictionSchema = type({
  'country_code?': 'string | null',
  'description?': 'string | null',
  'type?': 'string | null',
  '+': 'reject',
})

export type TerritoryRestriction = typeof TerritoryRestrictionSchema.infer

export const VideoAspectRatioFilterTypeSchema = type(
  "'16:9' | '9:16' | '3:4' | '4:3' | '4:5' | '2:1' | '17:9' | '9:17'",
)

export type VideoAspectRatioFilterType = typeof VideoAspectRatioFilterTypeSchema.infer

export const VideoDetailFieldValuesSchema = type.enumerated(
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
)

export type VideoDetailFieldValues = typeof VideoDetailFieldValuesSchema.infer

export const VideoFormatsRequestSchema = type("'sd' | 'hd' | '4k' | 'hd_web'")

export type VideoFormatsRequest = typeof VideoFormatsRequestSchema.infer

export const VideoFrameRatesSchema = type(
  "'23.98' | '24' | '25' | '29.97' | '30' | '50' | '59.94' | '60'",
)

export type VideoFrameRates = typeof VideoFrameRatesSchema.infer

export const VideoOrientationRequestSchema = type("'horizontal' | 'vertical'")

export type VideoOrientationRequest = typeof VideoOrientationRequestSchema.infer

export const ViewpointsFilterTypeSchema = type(
  "'lockdown' | 'panning' | 'tracking_shot' | 'aerial_view' | 'high_angle_view' | 'low_angle_view' | 'tilt' | 'point_of_view'",
)

export type ViewpointsFilterType = typeof ViewpointsFilterTypeSchema.infer

export const AssetUsageSchema = type({
  'asset_id?': type('string | null').describe('Specifies the Id of the asset that was used.'),
  'quantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies the number of times the asset was used.',
  ),
  'usage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
  ),
  '+': 'reject',
}).describe('Specifies the id, usage Quantity, and date of when an asset was used.')

export type AssetUsage = typeof AssetUsageSchema.infer

export const ReportUsageBatchRequestSchema = type({
  'asset_usages?': type(type(AssetUsageSchema).array())
    .or('null')
    .describe(
      'Identifies the list of asset id, usage count and date of usage combinations to record.',
    ),
  '+': 'reject',
}).describe('Specifies the request information for the Batch Usages endpoint.')

export type ReportUsageBatchRequest = typeof ReportUsageBatchRequestSchema.infer

export const ReportUsageBatchResponseSchema = type({
  'invalid_assets?': type('string[] | null').describe(
    'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
  ),
  'total_asset_usages_processed?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Specifies the number of asset usage records that were successfully recorded.'),
  '+': 'reject',
}).describe('Specifies the response from the Batch Usages endpoint.')

export type ReportUsageBatchResponse = typeof ReportUsageBatchResponseSchema.infer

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
  query: {
    '~standard': type({
      'phrase?': type('string | null').describe('Search images using a search phrase.'),
      'style?': AffiliateSearchStyleSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': AffiliateImageSearchResponseSchema['~standard'] },
})

export const getV3AffiliatesSearchVideosHandler = defineHandler({
  query: { '~standard': type({ 'phrase?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': AffiliateVideoSearchResponseSchema['~standard'] },
})

export const getV3ArtistsImagesHandler = defineHandler({
  query: {
    '~standard': type({
      'artist_name?': type('string | null').describe('Name of artist for desired images'),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ArtistsImageSearchFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default page is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3ArtistsVideosHandler = defineHandler({
  query: {
    '~standard': type({
      'artist_name?': type('string | null').describe('Name of artist for desired images'),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ArtistsVideoSearchFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default page is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default page_size is 10, maximum page_size is 100.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const putV3AssetChangesChangeSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'channel_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
        ),
      'batch_size?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
          ),
      ),
    })['~standard'],
  },
  response: { '~standard': AssetChangesSchema['~standard'] },
})

export const deleteV3AssetChangesChangeSetsChangeSetIdHandler = defineHandler({
  param: {
    '~standard': type({
      'change-set-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
        ),
    })['~standard'],
  },
})

export const getV3AssetChangesChannelsHandler = defineHandler({
  response: { '~standard': type(ChannelSchema).array()['~standard'] },
})

export const postV3AssetLicensingAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      assetId: type('string | null').describe(
        'Getty Images assetId - examples 520621493, 112301284',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  json: { '~standard': AcquireAssetLicensesRequestSchema['~standard'] },
  response: { '~standard': AssetLicensingResponseSchema['~standard'] },
})

export const getV3AssetManagementAssetsSendEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'last_offset?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
        ),
      'event_count?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Specifies the number of events to return. Default is 50, maximum value is 100.',
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': GetSendEventsResponseSchema['~standard'] },
})

export const getV3BoardsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request results starting at a page number (default is 1).'),
      'board_relationship?': BoardRelationshipSchema,
      'sort_order?': BoardSortOrderSchema,
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request number of boards to return in each page. (default is 30).'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': BoardListSchema['~standard'] },
})

export const postV3BoardsHandler = defineHandler({
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  json: { '~standard': BoardInfoSchema['~standard'] },
  response: { '~standard': BoardCreatedSchema['~standard'] },
})

export const getV3BoardsBoardIdHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe('Retrieve details for a specific board.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': BoardDetailSchema['~standard'] },
})

export const putV3BoardsBoardIdHandler = defineHandler({
  param: {
    '~standard': type({ board_id: type('string | null').describe('Specify the board to update.') })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  json: { '~standard': BoardInfoSchema['~standard'] },
})

export const deleteV3BoardsBoardIdHandler = defineHandler({
  param: {
    '~standard': type({ board_id: type('string | null').describe('Specify the board to delete.') })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const putV3BoardsBoardIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe('Specify the board to add assets to.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type(type(BoardAssetSchema).array())
      .or('null')
      .describe('List assets to add to the board.')['~standard'],
  },
  response: { '~standard': AddBoardAssetsResultSchema['~standard'] },
})

export const deleteV3BoardsBoardIdAssetsHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe('Specify the board to remove assets from.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'asset_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('List the assets to be removed from the board.'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const putV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe('Specify the board to add an asset to.'),
      asset_id: type('string | null').describe(
        "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const deleteV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe('Specify the board to remove an asset from.'),
      asset_id: type('string | null').describe('Specify the asset to remove from the board.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3BoardsBoardIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe('Specify the board to retrieve comments from.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': CommentsListSchema['~standard'] },
})

export const postV3BoardsBoardIdCommentsHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe('Specify the board to add a comment to.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  json: { '~standard': CommentRequestSchema['~standard'] },
  response: { '~standard': CommentCreatedSchema['~standard'] },
})

export const deleteV3BoardsBoardIdCommentsCommentIdHandler = defineHandler({
  param: {
    '~standard': type({
      board_id: type('string | null').describe(
        'Specify the board containing the comment to delete.',
      ),
      comment_id: type('string | null').describe('Specify the comment to delete.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3CollectionsHandler = defineHandler({
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionsListSchema['~standard'] },
})

export const getV3CountriesHandler = defineHandler({
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': CountriesListSchema['~standard'] },
})

export const getV3CustomersCurrentHandler = defineHandler({
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': CustomerInfoResponseSchema['~standard'] },
})

export const getV3DownloadsHandler = defineHandler({
  query: {
    '~standard': type({
      'date_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
        ),
      'date_to?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
        ),
      'use_time?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
      'product_type?': ProductTypeForDownloadsSchema,
      'company_downloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': GetDownloadsResponseSchema['~standard'] },
})

export const postV3DownloadsImagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string | null').describe(
        '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'auto_download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
        ),
      'file_type?': DownloadFileTypeSchema,
      'height?': type('string | null').describe(
        '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
      ),
      'product_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
          ),
      ),
      'product_type?': ProductTypeForDownloadsSchema,
      'use_team_credits?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  json: { '~standard': PremiumAccessDownloadDataSchema['~standard'] },
})

export const postV3DownloadsVideosIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string | null').describe(
        '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'auto_download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
        ),
      'size?': type('string | null').describe('Specifies the size to be downloaded.'),
      'product_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
          ),
      ),
      'product_type?': ProductTypeForDownloadsSchema,
      'use_team_credits?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  json: { '~standard': PremiumAccessDownloadDataSchema['~standard'] },
})

export const getV3EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe('A comma separated list of event ids.'),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe('A comma separated list of fields to return in the response.'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3EventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('An event id.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe('A comma separated list of fields to return in the response.'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3ImagesHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
          ),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': ImagesDetailResultsSchema['~standard'] },
})

export const getV3ImagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string | null').describe(
        'An image id. For more than one image please use the /v3/images endpoint.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': ImagesDetailResultsSchema['~standard'] },
})

export const getV3ImagesIdDownloadhistoryHandler = defineHandler({
  param: { '~standard': type({ id: type('string | null').describe('An image id.') })['~standard'] },
  query: {
    '~standard': type({
      'company_downloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': AssetDownloadHistoryResultsSchema['~standard'] },
})

export const getV3ImagesIdSameSeriesHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string | null').describe('Identifies an existing image') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImagesFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': ImageSearchItemSearchResultsSchema['~standard'] },
})

export const getV3ImagesIdSimilarHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string | null').describe('Identifies an existing image') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImagesFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': ImageSearchItemSearchResultsSchema['~standard'] },
})

export const getV3OrdersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('An order id.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': OrderDetailSchema['~standard'] },
})

export const getV3ProductsHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ProductFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Comma separated list of fields. Allows product download requirements to be returned.',
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': ProductsResultSchema['~standard'] },
})

export const getV3PurchasedAssetsHandler = defineHandler({
  query: {
    '~standard': type({
      'date_to?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 75, maximum page_size is 100.'),
      'date_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
        ),
      'company_purchases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': PreviousAssetPurchasesSchema['~standard'] },
})

export const putV3SearchByImageUploadsFileNameHandler = defineHandler({
  param: { '~standard': type({ 'file-name': type('string | null').describe('') })['~standard'] },
})

export const getV3SearchEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'editorial_segment?': EditorialSegmentContractSchema,
      'date_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        ),
      'date_to?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
        ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EventFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe("Specifies fields to return. Default set is 'id','name','start_date'."),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request results starting at a page number (default is 1, maximum is 50).'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
        ),
      'phrase?': type('string | null').describe('Filters to events related to this phrase'),
      'sort_order?': EventSearchSortOrderSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': EventsSearchResultSchema['~standard'] },
})

export const getV3SearchImagesHandler = defineHandler({
  query: {
    '~standard': type({
      'age_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AgeOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on the age of individuals in an image.'),
      ),
      'artists?': type('string | null').describe(
        'Search for images by specific artists (free-text, comma-separated list of artists).',
      ),
      'collection_codes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
          ),
      ),
      'collections_filter_type?': CollectionsFilterTypeSchema,
      'color?': type('string | null').describe(
        'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
      ),
      'compositions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CompositionsFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on image composition.'),
      ),
      'download_product?': type('string | null').describe(
        'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      ),
      'embed_content_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Restrict search results to embeddable images. The default is false.'),
      'event_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe('Filter based on specific events'),
      ),
      'ethnicity?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EthnicityFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter search results based on the ethnicity of individuals in an image.'),
      ),
      'exclude_nudity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Excludes images containing nudity. The default is false.'),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImagesFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe("Specifies fields to return. Defaults to 'summary_set'."),
      ),
      'file_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(SearchFileTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only images having a specific file type.'),
      ),
      'graphical_styles?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(GraphicalStyleSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on graphical style of the image.'),
      ),
      'graphical_styles_filter_type?': GraphicalStylesFilterTypeSchema,
      'include_related_searches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Specifies whether or not to include related searches in the response. The default is false.',
        ),
      'keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          ),
      ),
      'minimum_size?': TeeShirtSizeSchema,
      'number_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NumberOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on the number of people in the image.'),
      ),
      'orientations?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageOrientationRequestSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only images with selected aspect ratios.'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request results starting at a page number (default is 1).'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        ),
      'phrase?': type('string | null').describe('Search images using a search phrase.'),
      'sort_order?': BlendedImageSortOrderSchema,
      'specific_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Return only images associated with specific people (using a comma-delimited list).',
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': ImageSearchItemSearchResultsSchema['~standard'] },
})

export const getV3SearchImagesCreativeHandler = defineHandler({
  query: {
    '~standard': type({
      'age_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AgeOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on the age of individuals in an image.'),
      ),
      'artists?': type('string | null').describe(
        'Search for images by specific artists (free-text, comma-separated list of artists).',
      ),
      'collection_codes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
          ),
      ),
      'collections_filter_type?': CollectionsFilterTypeSchema,
      'color?': type('string | null').describe(
        'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
      ),
      'compositions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CompositionsFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on image composition.'),
      ),
      'download_product?': type('string | null').describe(
        'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      ),
      'embed_content_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Restrict search results to embeddable images. The default is false.'),
      'ethnicity?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EthnicityFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter search results based on the ethnicity of individuals in an image.'),
      ),
      'exclude_keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
          ),
      ),
      'exclude_nudity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Excludes images containing nudity. The default is false.'),
      'exclude_editorial_use_only?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
          ),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreativeImagesFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          ),
      ),
      'file_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(SearchFileTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only images having a specific file type.'),
      ),
      'graphical_styles?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(GraphicalStyleSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on graphical style of the image.'),
      ),
      'graphical_styles_filter_type?': GraphicalStylesFilterTypeSchema,
      'include_related_searches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Specifies whether or not to include related searches in the response. The default is false.',
        ),
      'keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          ),
      ),
      'minimum_size?': TeeShirtSizeSchema,
      'number_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NumberOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on the number of people in the image.'),
      ),
      'orientations?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageOrientationRequestSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only images with selected aspect ratios.'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request results starting at a page number (default is 1).'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        ),
      'phrase?': type('string | null').describe('Search images using a search phrase.'),
      'safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
        ),
      'sort_order?': CreativeImageSortOrderSchema,
      'facet_fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreateImageSearchFacetsFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          ),
      ),
      'include_facets?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether or not to include facets in the result set. Default is "false".',
          ),
      ),
      'facet_max_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreativeImageSearchResultsSchema['~standard'] },
})

export const getV3SearchImagesCreativeByImageHandler = defineHandler({
  query: {
    '~standard': type({
      'asset_id?': type('string | null').describe(
        'Specifies the Getty image id to use in the search.',
      ),
      'exclude_editorial_use_only?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
          ),
      ),
      'facet_fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreateImageSearchFacetsFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
          ),
      ),
      'facet_max_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreativeImagesFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          ),
      ),
      'image_url?': type('string | null').describe(
        'Specifies the location of the image to use in the search.',
      ),
      'include_facets?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether or not to include facets in the result set. Default is "false".',
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request results starting at a page number (default is 1).'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        ),
      'product_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': SearchByImageResourceResultsSchema['~standard'] },
})

export const getV3SearchImagesEditorialHandler = defineHandler({
  query: {
    '~standard': type({
      'age_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AgeOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on the age of individuals in an image.'),
      ),
      'artists?': type('string | null').describe(
        'Search for images by specific artists (free-text, comma-separated list of artists).',
      ),
      'collection_codes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
          ),
      ),
      'collections_filter_type?': CollectionsFilterTypeSchema,
      'compositions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CompositionsFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on image composition.'),
      ),
      'date_from?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
        ),
      'date_to?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
        ),
      'download_product?': type('string | null').describe(
        'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      ),
      'editorial_segments?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EditorialSegmentContractSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only events with a matching editorial segment.'),
      ),
      'embed_content_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Restrict search results to embeddable images. The default is false.'),
      'ethnicity?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EthnicityFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter search results based on the ethnicity of individuals in an image.'),
      ),
      'event_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe('Filter based on specific events'),
      ),
      'exclude_keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
          ),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EditorialImagesFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          ),
      ),
      'file_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(SearchFileTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only images having a specific file type.'),
      ),
      'graphical_styles?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EditorialGraphicalStyleSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on graphical style of the image.'),
      ),
      'graphical_styles_filter_type?': GraphicalStylesFilterTypeSchema,
      'include_related_searches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Specifies whether or not to include related searches in the response. The default is false.',
        ),
      'keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          ),
      ),
      'minimum_size?': TeeShirtSizeSchema,
      'number_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(NumberOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on the number of people in the image.'),
      ),
      'orientations?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageOrientationRequestSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only images with selected aspect ratios.'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request results starting at a page number (default is 1).'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        ),
      'phrase?': type('string | null').describe('Search images using a search phrase.'),
      'sort_order?': SortOrderSchema,
      'specific_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Return only images associated with specific people (using a comma-delimited list).',
          ),
      ),
      'minimum_quality_rank?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
          ),
      ),
      'facet_fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EditorialImageSearchFacetsFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          ),
      ),
      'include_facets?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether or not to include facets in the result set. Default is "false".',
          ),
      ),
      'facet_max_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': EditorialImageSearchResultsSchema['~standard'] },
})

export const getV3SearchVideosCreativeHandler = defineHandler({
  query: {
    '~standard': type({
      'age_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AgeOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Provides filtering according to the age of individuals in a video.'),
      ),
      'artists?': type('string | null').describe(
        'Search for videos by specific artists (free-text, comma-separated list of artists).',
      ),
      'aspect_ratios?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAspectRatioFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Search for videos by specific aspect ratios.'),
      ),
      'collection_codes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Provides filtering by collection code.'),
      ),
      'collections_filter_type?': CollectionsFilterTypeSchema,
      'compositions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CompositionsFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on video composition.'),
      ),
      'download_product?': type('string | null').describe(
        'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      ),
      'exclude_nudity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Excludes videos containing nudity. The default is false.'),
      'exclude_editorial_use_only?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
          ),
      ),
      'exclude_keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
          ),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreativeVideosFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          ),
      ),
      'format_available?': VideoFormatsRequestSchema,
      'frame_rates?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoFrameRatesSchema).array(),
          ),
        )
          .or('null')
          .describe('Provides filtering by video frame rate (frames/second).'),
      ),
      'image_techniques?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTechniquesFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on image technique.'),
      ),
      'include_related_searches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Specifies whether or not to include related searches in the response. The default is false.',
        ),
      'keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
          ),
      ),
      'license_models?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(LicenseModelVideoRequestSchema).array(),
          ),
        )
          .or('null')
          .describe('Specifies the video licensing model(s).'),
      ),
      'orientations?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoOrientationRequestSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only videos with selected orientations.'),
      ),
      'min_clip_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Provides filtering by minimum length of video clip, in seconds'),
      'max_clip_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Provides filtering by maximum length of video, in seconds'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
      'phrase?': type('string | null').describe('Free-text search query.'),
      'safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
        ),
      'sort_order?': CreativeVideoSortOrderSchema,
      'release_status?': ReleaseStatusSchema,
      'facet_fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreateVideoSearchFacetsFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          ),
      ),
      'facet_max_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
      'include_facets?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether or not to include facets in the result set. Default is "false".',
          ),
      ),
      'viewpoints?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ViewpointsFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on viewpoint.'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreativeVideoSearchResultsSchema['~standard'] },
})

export const getV3SearchVideosCreativeByImageHandler = defineHandler({
  query: {
    '~standard': type({
      'asset_id?': type('string | null').describe(
        'Specifies the Getty video id to use in the search.',
      ),
      'exclude_editorial_use_only?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
          ),
      ),
      'facet_fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreateVideoSearchFacetsFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
          ),
      ),
      'facet_max_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreativeVideosFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          ),
      ),
      'image_url?': type('string | null').describe(
        'Specifies the location of the image to use in the search.',
      ),
      'include_facets?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether or not to include facets in the result set. Default is "false".',
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Request results starting at a page number (default is 1).'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
        ),
      'product_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreativeVideoSearchResultsSchema['~standard'] },
})

export const getV3SearchVideosEditorialHandler = defineHandler({
  query: {
    '~standard': type({
      'age_of_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AgeOfPeopleFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Provides filtering according to the age of individuals in a video.'),
      ),
      'artists?': type('string | null').describe(
        'Search for videos by specific artists (free-text, comma-separated list of artists).',
      ),
      'aspect_ratios?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoAspectRatioFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Search for videos by specific aspect ratios.'),
      ),
      'collection_codes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Provides filtering by collection code.'),
      ),
      'collections_filter_type?': CollectionsFilterTypeSchema,
      'compositions?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CompositionsFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on video composition.'),
      ),
      'download_product?': type('string | null').describe(
        'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      ),
      'editorial_video_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EditorialVideoTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Allows filtering by types of video.'),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EditorialVideosFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          ),
      ),
      'format_available?': VideoFormatsRequestSchema,
      'frame_rates?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoFrameRatesSchema).array(),
          ),
        )
          .or('null')
          .describe('Provides filtering by video frame rate (frames/second).'),
      ),
      'image_techniques?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTechniquesFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on image technique.'),
      ),
      'include_related_searches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Specifies whether or not to include related searches in the response. The default is false.',
        ),
      'keyword_ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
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
        )
          .or('null')
          .describe(
            'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
          ),
      ),
      'min_clip_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Provides filtering by minimum length of video clip, in seconds'),
      'max_clip_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Provides filtering by maximum length of video clip, in seconds'),
      'orientations?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoOrientationRequestSchema).array(),
          ),
        )
          .or('null')
          .describe('Return only videos with selected orientations.'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
      'phrase?': type('string | null').describe('Free-text search query.'),
      'sort_order?': SortOrderSchema,
      'specific_people?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe("Allows filtering by specific peoples' names."),
      ),
      'release_status?': ReleaseStatusSchema,
      'facet_fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EditorialVideoSearchFacetsFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe(
            'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          ),
      ),
      'include_facets?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe(
            'Specifies whether or not to include facets in the result set. Default is "false".',
          ),
      ),
      'facet_max_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies the maximum number of facets to return per type. Default is 300.'),
      'viewpoints?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ViewpointsFilterTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Filter based on viewpoint.'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
      'gi-country-code?': type('string').describe(
        'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      ),
    })['~standard'],
  },
  response: { '~standard': EditorialVideoSearchResultsSchema['~standard'] },
})

export const putV3UsageBatchesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string | null').describe(
        'Specifies a unique batch transaction id to identify the report.',
      ),
    })['~standard'],
  },
  json: { '~standard': ReportUsageBatchRequestSchema['~standard'] },
  response: { '~standard': ReportUsageBatchResponseSchema['~standard'] },
})

export const getV3VideosHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe(
            'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
          ),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3VideosIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string | null').describe(
        'A video id. For more than one video please use the /v3/video endpoint.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(VideoDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          ),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3VideosIdDownloadhistoryHandler = defineHandler({
  param: { '~standard': type({ id: type('string | null').describe('A video id.') })['~standard'] },
  query: {
    '~standard': type({
      'company_downloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
  response: { '~standard': AssetDownloadHistoryResultsSchema['~standard'] },
})

export const getV3VideosIdSameSeriesHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string | null').describe('Identifies an existing video') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AssociatedVideoDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})

export const getV3VideosIdSimilarHandler = defineHandler({
  param: { '~standard': type({ id: type('string | null').describe('A video id.') })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AssociatedVideoDetailFieldValuesSchema).array(),
          ),
        )
          .or('null')
          .describe(
            "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          ),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Identifies page to return. Default is 1.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Specifies page size. Default is 30, maximum page_size is 100.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept-language?': type('string').describe(
        'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      ),
    })['~standard'],
  },
})
