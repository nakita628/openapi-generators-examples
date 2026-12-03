import { Type, type Static } from 'typebox'

export const ExtendedLicensesSchema = Type.Union(
  [
    Type.Literal('multiseat'),
    Type.Literal('unlimited'),
    Type.Literal('resale'),
    Type.Literal('indemnification'),
  ],
  { ref: 'ExtendedLicenses' },
)

export type ExtendedLicenses = Static<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = Type.Object(
  {
    extended_licenses: Type.Array(ExtendedLicensesSchema),
    use_team_credits: Type.Optional(Type.Boolean({ description: 'Defaults to false.' })),
  },
  { ref: 'AcquireAssetLicensesRequest', additionalProperties: false },
)

export type AcquireAssetLicensesRequest = Static<typeof AcquireAssetLicensesRequestSchema>

export const BoardAssetSchema = Type.Object(
  { asset_id: Type.String() },
  { ref: 'BoardAsset', additionalProperties: false },
)

export type BoardAsset = Static<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = Type.Object(
  {
    assets_added: Type.Optional(Type.Union([Type.Array(BoardAssetSchema), Type.Null()])),
    assets_not_added: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'AddBoardAssetsResult', additionalProperties: false },
)

export type AddBoardAssetsResult = Static<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = Type.Object(
  {
    large: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    large_height: Type.Optional(Type.Integer()),
    large_width: Type.Optional(Type.Integer()),
    medium: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    medium_height: Type.Optional(Type.Integer()),
    medium_width: Type.Optional(Type.Integer()),
    small: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    small_height: Type.Optional(Type.Integer()),
    small_width: Type.Optional(Type.Integer()),
  },
  { ref: 'AffiliateImageUrls', additionalProperties: false },
)

export type AffiliateImageUrls = Static<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = Type.Object(
  {
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    destination_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    preview_urls: Type.Optional(AffiliateImageUrlsSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AffiliateImage', additionalProperties: false },
)

export type AffiliateImage = Static<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = Type.Object(
  { phrase: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'AutoCorrections', additionalProperties: false },
)

export type AutoCorrections = Static<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = Type.Object(
  {
    auto_corrections: Type.Optional(AutoCorrectionsSchema),
    images: Type.Optional(Type.Union([Type.Array(AffiliateImageSchema), Type.Null()])),
  },
  { ref: 'AffiliateImageSearchResponse', additionalProperties: false },
)

export type AffiliateImageSearchResponse = Static<typeof AffiliateImageSearchResponseSchema>

export const AffiliateSearchStyleSchema = Type.Union(
  [Type.Literal('photography'), Type.Literal('vector')],
  { ref: 'AffiliateSearchStyle', description: 'Specifies the graphical style of images desired.' },
)

export type AffiliateSearchStyle = Static<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = Type.Object(
  {
    large_motion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    large_still: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    medium_still: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    small_motion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    small_still: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AffiliateVideoUrls', additionalProperties: false },
)

export type AffiliateVideoUrls = Static<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = Type.Object(
  {
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clip_length: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    destination_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    preview_urls: Type.Optional(AffiliateVideoUrlsSchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AffiliateVideo', additionalProperties: false },
)

export type AffiliateVideo = Static<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = Type.Object(
  {
    auto_corrections: Type.Optional(AutoCorrectionsSchema),
    videos: Type.Optional(Type.Union([Type.Array(AffiliateVideoSchema), Type.Null()])),
  },
  { ref: 'AffiliateVideoSearchResponse', additionalProperties: false },
)

export type AffiliateVideoSearchResponse = Static<typeof AffiliateVideoSearchResponseSchema>

export const AgeOfPeopleFilterTypeSchema = Type.Union(
  [
    Type.Literal('newborn'),
    Type.Literal('baby'),
    Type.Literal('child'),
    Type.Literal('teenager'),
    Type.Literal('young_adult'),
    Type.Literal('adult'),
    Type.Literal('adults_only'),
    Type.Literal('mature_adult'),
    Type.Literal('senior_adult'),
    Type.Literal('0-1_months'),
    Type.Literal('2-5_months'),
    Type.Literal('6-11_months'),
    Type.Literal('12-17_months'),
    Type.Literal('18-23_months'),
    Type.Literal('2-3_years'),
    Type.Literal('4-5_years'),
    Type.Literal('6-7_years'),
    Type.Literal('8-9_years'),
    Type.Literal('10-11_years'),
    Type.Literal('12-13_years'),
    Type.Literal('14-15_years'),
    Type.Literal('16-17_years'),
    Type.Literal('18-19_years'),
    Type.Literal('20-24_years'),
    Type.Literal('20-29_years'),
    Type.Literal('25-29_years'),
    Type.Literal('30-34_years'),
    Type.Literal('30-39_years'),
    Type.Literal('35-39_years'),
    Type.Literal('40-44_years'),
    Type.Literal('40-49_years'),
    Type.Literal('45-49_years'),
    Type.Literal('50-54_years'),
    Type.Literal('50-59_years'),
    Type.Literal('55-59_years'),
    Type.Literal('60-64_years'),
    Type.Literal('60-69_years'),
    Type.Literal('65-69_years'),
    Type.Literal('70-79_years'),
    Type.Literal('80-89_years'),
    Type.Literal('90_plus_years'),
    Type.Literal('100_over'),
  ],
  { ref: 'AgeOfPeopleFilterType' },
)

export type AgeOfPeopleFilterType = Static<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = Type.Object(
  {
    how_can_i_use_it: Type.Optional(
      Type.Union([
        Type.String({ description: 'Indicates how the asset can be used' }),
        Type.Null(),
      ]),
    ),
    release_info: Type.Optional(
      Type.Union([Type.String({ description: 'Indicates release status' }), Type.Null()]),
    ),
    usage_restrictions: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Indicates asset usage restriction, if any' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AllowedUse', additionalProperties: false },
)

export type AllowedUse = Static<typeof AllowedUseSchema>

export const ArtistSchema = Type.Object(
  { name: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'Artist', additionalProperties: false },
)

export type Artist = Static<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('allowed_use'),
    Type.Literal('alternative_ids'),
    Type.Literal('artist'),
    Type.Literal('asset_family'),
    Type.Literal('asset_type'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('collection_id'),
    Type.Literal('collection_code'),
    Type.Literal('collection_name'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('editorial_segments'),
    Type.Literal('event_ids'),
    Type.Literal('graphical_style'),
    Type.Literal('keywords'),
    Type.Literal('license_model'),
    Type.Literal('max_dimensions'),
    Type.Literal('orientation'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
  ],
  { ref: 'ArtistsImageSearchFieldValues' },
)

export type ArtistsImageSearchFieldValues = Static<typeof ArtistsImageSearchFieldValuesSchema>

export const ArtistsVideoSearchFieldValuesSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('allowed_use'),
    Type.Literal('alternative_ids'),
    Type.Literal('artist'),
    Type.Literal('asset_family'),
    Type.Literal('asset_type'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('clip_length'),
    Type.Literal('collection_id'),
    Type.Literal('collection_code'),
    Type.Literal('collection_name'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('editorial_segments'),
    Type.Literal('event_ids'),
    Type.Literal('graphical_style'),
    Type.Literal('keywords'),
    Type.Literal('license_model'),
    Type.Literal('max_dimensions'),
    Type.Literal('orientation'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
  ],
  { ref: 'ArtistsVideoSearchFieldValues' },
)

export type ArtistsVideoSearchFieldValues = Static<typeof ArtistsVideoSearchFieldValuesSchema>

export const DisplaySizeSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DisplaySize', additionalProperties: false },
)

export type DisplaySize = Static<typeof DisplaySizeSchema>

export const AssetSchema = Type.Object(
  {
    asset_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_added: Type.Optional(Type.String({ format: 'date-time' })),
    display_sizes: Type.Optional(Type.Union([Type.Array(DisplaySizeSchema), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Asset', additionalProperties: false },
)

export type Asset = Static<typeof AssetSchema>

export const ChangedAssetDetailSchema = Type.Object(
  {
    asset_changed_utc_datetime: Type.Optional(
      Type.String({ format: 'date-time', description: 'Contains the date of the asset change.' }),
    ),
    asset_lifecycle: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
        }),
        Type.Null(),
      ]),
    ),
    asset_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Contains the type of asset this asset change is (i.e. "Image").',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Contains the Id for the asset change.' }),
        Type.Null(),
      ]),
    ),
    uri: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contains the asset download URL for assets with an AssetLifecycle of "New."',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChangedAssetDetail', additionalProperties: false },
)

export type ChangedAssetDetail = Static<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = Type.Object(
  {
    change_set_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
        }),
        Type.Null(),
      ]),
    ),
    changed_assets: Type.Optional(
      Type.Union([
        Type.Array(ChangedAssetDetailSchema, {
          description: 'Contains a list of ChangedAssetList results for the query.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AssetChanges', additionalProperties: false },
)

export type AssetChanges = Static<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = Type.Object(
  {
    downloads: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'AssetDownloadHistoryResults', additionalProperties: false },
)

export type AssetDownloadHistoryResults = Static<typeof AssetDownloadHistoryResultsSchema>

export const AssetEventSchema = Type.Object(
  {
    asset_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email_address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'AssetEvent', additionalProperties: false },
)

export type AssetEvent = Static<typeof AssetEventSchema>

export const AssetFamilySchema = Type.Union(
  [
    Type.Literal('NotSet'),
    Type.Literal('Editorial'),
    Type.Literal('Creative'),
    Type.Literal('Both'),
  ],
  { ref: 'AssetFamily' },
)

export type AssetFamily = Static<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = Type.Object(
  { id: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'AssetIdFromOrder', additionalProperties: false },
)

export type AssetIdFromOrder = Static<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = Type.Union(
  [
    Type.Literal('Standard'),
    Type.Literal('Multiseat'),
    Type.Literal('Unlimited'),
    Type.Literal('Resale'),
    Type.Literal('Indemnification'),
  ],
  { ref: 'AssetLicenseName' },
)

export type AssetLicenseName = Static<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = Type.Object(
  {
    acquired_licenses: Type.Optional(Type.Union([Type.Array(ExtendedLicensesSchema), Type.Null()])),
    credits_used: Type.Optional(Type.Integer()),
  },
  { ref: 'AssetLicensingResponse', additionalProperties: false },
)

export type AssetLicensingResponse = Static<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = Type.Union(
  [Type.Literal('NotSet'), Type.Literal('Image'), Type.Literal('Film'), Type.Literal('Music')],
  { ref: 'AssetType' },
)

export type AssetType = Static<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = Type.Union(
  [
    Type.Literal('allowed_use'),
    Type.Literal('artist'),
    Type.Literal('aspect_ratio'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('clip_length'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_product'),
    Type.Literal('download_sizes'),
    Type.Literal('editorial_segments'),
    Type.Literal('entity_details'),
    Type.Literal('era'),
    Type.Literal('event_ids'),
    Type.Literal('id'),
    Type.Literal('istock_collection'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('mastered_to'),
    Type.Literal('orientation'),
    Type.Literal('originally_shot_on'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('shot_speed'),
    Type.Literal('source'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
    Type.Literal('istock_licenses'),
  ],
  { ref: 'AssociatedVideoDetailFieldValues' },
)

export type AssociatedVideoDetailFieldValues = Static<typeof AssociatedVideoDetailFieldValuesSchema>

export const BlendedImageSortOrderSchema = Type.Union(
  [
    Type.Literal('best_match'),
    Type.Literal('most_popular'),
    Type.Literal('newest'),
    Type.Literal('random'),
  ],
  { ref: 'BlendedImageSortOrder' },
)

export type BlendedImageSortOrder = Static<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = Type.Object(
  {
    aspect_ratio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_watermarked: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'VideoSearchItemDisplaySize', additionalProperties: false },
)

export type VideoSearchItemDisplaySize = Static<typeof VideoSearchItemDisplaySizeSchema>

export const IStockLicenseSchema = Type.Object(
  { credits: Type.Optional(Type.Integer()), license_type: Type.Optional(AssetLicenseNameSchema) },
  { ref: 'IStockLicense', additionalProperties: false },
)

export type IStockLicense = Static<typeof IStockLicenseSchema>

export const KeywordSchema = Type.Object(
  {
    entity_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    entity_uris: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    keyword_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    relevance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Keyword', additionalProperties: false },
)

export type Keyword = Static<typeof KeywordSchema>

export const DownloadSchema = Type.Object(
  {
    agreement_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Download', additionalProperties: false },
)

export type Download = Static<typeof DownloadSchema>

export const ReferralDestinationSchema = Type.Object(
  {
    site_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReferralDestination', additionalProperties: false },
)

export type ReferralDestination = Static<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = Type.Object(
  {
    allowed_use: Type.Optional(AllowedUseSchema),
    artist: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clip_length: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    collection_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    copyright: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_created: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    display_sizes: Type.Optional(
      Type.Union([Type.Array(VideoSearchItemDisplaySizeSchema), Type.Null()]),
    ),
    download_product: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    era: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    istock_licenses: Type.Optional(Type.Union([Type.Array(IStockLicenseSchema), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(KeywordSchema), Type.Null()])),
    largest_downloads: Type.Optional(Type.Union([Type.Array(DownloadSchema), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mastered_to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originally_shot_on: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    referral_destinations: Type.Optional(
      Type.Union([Type.Array(ReferralDestinationSchema), Type.Null()]),
    ),
    shot_speed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BlendedVideoSearchItem', additionalProperties: false },
)

export type BlendedVideoSearchItem = Static<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Entertainment', additionalProperties: false },
)

export type Entertainment = Static<typeof EntertainmentSchema>

export const FacetEventSchema = Type.Object(
  {
    date: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'FacetEvent', additionalProperties: false },
)

export type FacetEvent = Static<typeof FacetEventSchema>

export const LocationSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Location', additionalProperties: false },
)

export type Location = Static<typeof LocationSchema>

export const SpecificPeopleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SpecificPeople', additionalProperties: false },
)

export type SpecificPeople = Static<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = Type.Object(
  {
    artists: Type.Optional(Type.Union([Type.Array(ArtistSchema), Type.Null()])),
    entertainment: Type.Optional(Type.Union([Type.Array(EntertainmentSchema), Type.Null()])),
    events: Type.Optional(Type.Union([Type.Array(FacetEventSchema), Type.Null()])),
    locations: Type.Optional(Type.Union([Type.Array(LocationSchema), Type.Null()])),
    specific_people: Type.Optional(Type.Union([Type.Array(SpecificPeopleSchema), Type.Null()])),
  },
  { ref: 'SearchFacetsResponse', additionalProperties: false },
)

export type SearchFacetsResponse = Static<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = Type.Object(
  {
    phrase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RelatedSearch', additionalProperties: false },
)

export type RelatedSearch = Static<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = Type.Object(
  {
    facets: Type.Optional(SearchFacetsResponseSchema),
    related_searches: Type.Optional(Type.Union([Type.Array(RelatedSearchSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
    videos: Type.Optional(Type.Union([Type.Array(BlendedVideoSearchItemSchema), Type.Null()])),
  },
  { ref: 'BlendedVideoSearchResults', additionalProperties: false },
)

export type BlendedVideoSearchResults = Static<typeof BlendedVideoSearchResultsSchema>

export const BlendedVideosFieldValuesSchema = Type.Union(
  [
    Type.Literal('allowed_use'),
    Type.Literal('artist'),
    Type.Literal('aspect_ratio'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('clip_length'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_product'),
    Type.Literal('download_sizes'),
    Type.Literal('editorial_segments'),
    Type.Literal('entity_details'),
    Type.Literal('era'),
    Type.Literal('event_ids'),
    Type.Literal('id'),
    Type.Literal('istock_collection'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('mastered_to'),
    Type.Literal('object_name'),
    Type.Literal('orientation'),
    Type.Literal('originally_shot_on'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('shot_speed'),
    Type.Literal('source'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
    Type.Literal('istock_licenses'),
  ],
  { ref: 'BlendedVideosFieldValues' },
)

export type BlendedVideosFieldValues = Static<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = Type.Object(
  { can_add_comment: Type.Optional(Type.Boolean()) },
  { ref: 'BoardCommentPermissions', additionalProperties: false },
)

export type BoardCommentPermissions = Static<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = Type.Object(
  { id: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'BoardCreated', additionalProperties: false },
)

export type BoardCreated = Static<typeof BoardCreatedSchema>

export const LinksSchema = Type.Object(
  {
    invitation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    share: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Links', additionalProperties: false },
)

export type Links = Static<typeof LinksSchema>

export const BoardPermissionsSchema = Type.Object(
  {
    can_add_assets: Type.Optional(Type.Boolean()),
    can_delete_board: Type.Optional(Type.Boolean()),
    can_invite_to_board: Type.Optional(Type.Boolean()),
    can_remove_assets: Type.Optional(Type.Boolean()),
    can_update_description: Type.Optional(Type.Boolean()),
    can_update_name: Type.Optional(Type.Boolean()),
  },
  { ref: 'BoardPermissions', additionalProperties: false },
)

export type BoardPermissions = Static<typeof BoardPermissionsSchema>

export const BoardDetailSchema = Type.Object(
  {
    asset_count: Type.Optional(Type.Integer()),
    assets: Type.Optional(Type.Union([Type.Array(AssetSchema), Type.Null()])),
    comment_count: Type.Optional(Type.Integer()),
    date_created: Type.Optional(Type.String({ format: 'date-time' })),
    date_last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    links: Type.Optional(LinksSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    permissions: Type.Optional(BoardPermissionsSchema),
  },
  { ref: 'BoardDetail', additionalProperties: false },
)

export type BoardDetail = Static<typeof BoardDetailSchema>

export const BoardInfoSchema = Type.Object(
  { description: Type.Optional(Type.Union([Type.String(), Type.Null()])), name: Type.String() },
  { ref: 'BoardInfo', additionalProperties: false },
)

export type BoardInfo = Static<typeof BoardInfoSchema>

export const BoardListBoardSchema = Type.Object(
  {
    asset_count: Type.Optional(Type.Integer()),
    board_relationship: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_created: Type.Optional(Type.String({ format: 'date-time' })),
    date_last_updated: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hero_asset: Type.Optional(AssetSchema),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'BoardListBoard', additionalProperties: false },
)

export type BoardListBoard = Static<typeof BoardListBoardSchema>

export const BoardListSchema = Type.Object(
  {
    board_count: Type.Optional(Type.Integer()),
    boards: Type.Optional(Type.Union([Type.Array(BoardListBoardSchema), Type.Null()])),
  },
  { ref: 'BoardList', additionalProperties: false },
)

export type BoardList = Static<typeof BoardListSchema>

export const BoardRelationshipSchema = Type.Union(
  [Type.Literal('owned'), Type.Literal('invited')],
  { ref: 'BoardRelationship' },
)

export type BoardRelationship = Static<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = Type.Union(
  [
    Type.Literal('date_last_updated_descending'),
    Type.Literal('date_last_updated_ascending'),
    Type.Literal('name_ascending'),
    Type.Literal('name_decending'),
  ],
  { ref: 'BoardSortOrder' },
)

export type BoardSortOrder = Static<typeof BoardSortOrderSchema>

export const ChannelSchema = Type.Object(
  {
    AssetChangeType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AssetFamily: Type.Optional(AssetFamilySchema),
    AssetType: Type.Optional(AssetTypeSchema),
    ChannelId: Type.Optional(Type.Integer()),
    CreateDateUtc: Type.Optional(Type.String({ format: 'date-time' })),
    Metadata: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NotificationCount: Type.Optional(Type.Integer()),
    OldestChangeNotificationDateUtc: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Channel', additionalProperties: false },
)

export type Channel = Static<typeof ChannelSchema>

export const CollaboratorSchema = Type.Object(
  {
    first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Collaborator', additionalProperties: false },
)

export type Collaborator = Static<typeof CollaboratorSchema>

export const CollectionSchema = Type.Object(
  {
    asset_family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'Collection', additionalProperties: false },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = Type.Union(
  [Type.Literal('include'), Type.Literal('exclude')],
  { ref: 'CollectionsFilterType' },
)

export type CollectionsFilterType = Static<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = Type.Object(
  { collections: Type.Optional(Type.Union([Type.Array(CollectionSchema), Type.Null()])) },
  { ref: 'CollectionsList', additionalProperties: false },
)

export type CollectionsList = Static<typeof CollectionsListSchema>

export const CommentPermissionsSchema = Type.Object(
  { can_delete_comment: Type.Optional(Type.Boolean()) },
  { ref: 'CommentPermissions', additionalProperties: false },
)

export type CommentPermissions = Static<typeof CommentPermissionsSchema>

export const CommentSchema = Type.Object(
  {
    created_by: Type.Optional(CollaboratorSchema),
    date_created: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    permissions: Type.Optional(CommentPermissionsSchema),
    text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Comment', additionalProperties: false },
)

export type Comment = Static<typeof CommentSchema>

export const CommentCreatedSchema = Type.Object(
  { id: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'CommentCreated', additionalProperties: false },
)

export type CommentCreated = Static<typeof CommentCreatedSchema>

export const CommentRequestSchema = Type.Object(
  { text: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'CommentRequest', additionalProperties: false },
)

export type CommentRequest = Static<typeof CommentRequestSchema>

export const CommentsListSchema = Type.Object(
  {
    comments: Type.Optional(Type.Union([Type.Array(CommentSchema), Type.Null()])),
    permissions: Type.Optional(BoardCommentPermissionsSchema),
  },
  { ref: 'CommentsList', additionalProperties: false },
)

export type CommentsList = Static<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = Type.Union(
  [
    Type.Literal('abstract'),
    Type.Literal('candid'),
    Type.Literal('close_up'),
    Type.Literal('copy_space'),
    Type.Literal('cut_out'),
    Type.Literal('full_frame'),
    Type.Literal('full_length'),
    Type.Literal('headshot'),
    Type.Literal('looking_at_camera'),
    Type.Literal('macro'),
    Type.Literal('portrait'),
    Type.Literal('sparse'),
    Type.Literal('still_life'),
    Type.Literal('three_quarter_length'),
    Type.Literal('waist_up'),
  ],
  { ref: 'CompositionsFilterType' },
)

export type CompositionsFilterType = Static<typeof CompositionsFilterTypeSchema>

export const ContributorSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.Union([Type.String({ description: "The contributor's display name" }), Type.Null()]),
    ),
    member_name: Type.Optional(
      Type.Union([Type.String({ description: "The contributor's member name" }), Type.Null()]),
    ),
  },
  {
    ref: 'Contributor',
    additionalProperties: false,
    description: 'Contributor information for an image or video',
  },
)

export type Contributor = Static<typeof ContributorSchema>

export const CountrySchema = Type.Object(
  {
    iso_alpha_2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    iso_alpha_3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Country', additionalProperties: false },
)

export type Country = Static<typeof CountrySchema>

export const CountriesListSchema = Type.Object(
  { countries: Type.Optional(Type.Union([Type.Array(CountrySchema), Type.Null()])) },
  { ref: 'CountriesList', additionalProperties: false },
)

export type CountriesList = Static<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = Type.Union(
  [Type.Literal('artists'), Type.Literal('locations')],
  { ref: 'CreateImageSearchFacetsFields' },
)

export type CreateImageSearchFacetsFields = Static<typeof CreateImageSearchFacetsFieldsSchema>

export const CreateVideoSearchFacetsFieldsSchema = Type.Union(
  [Type.Literal('artists'), Type.Literal('locations')],
  { ref: 'CreateVideoSearchFacetsFields' },
)

export type CreateVideoSearchFacetsFields = Static<typeof CreateVideoSearchFacetsFieldsSchema>

export const ImageSearchItemDisplaySizeSchema = Type.Object(
  {
    is_watermarked: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImageSearchItemDisplaySize', additionalProperties: false },
)

export type ImageSearchItemDisplaySize = Static<typeof ImageSearchItemDisplaySizeSchema>

export const MaxDimensionsSchema = Type.Object(
  { height: Type.Optional(Type.Integer()), width: Type.Optional(Type.Integer()) },
  { ref: 'MaxDimensions', additionalProperties: false },
)

export type MaxDimensions = Static<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = Type.Object(
  {
    allowed_use: Type.Optional(AllowedUseSchema),
    alternative_ids: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    artist: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    call_for_image: Type.Optional(Type.Boolean()),
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    collection_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    copyright: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_camera_shot: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    date_created: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    display_sizes: Type.Optional(
      Type.Union([Type.Array(ImageSearchItemDisplaySizeSchema), Type.Null()]),
    ),
    download_product: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    graphical_style: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(KeywordSchema), Type.Null()])),
    largest_downloads: Type.Optional(Type.Union([Type.Array(DownloadSchema), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    max_dimensions: Type.Optional(MaxDimensionsSchema),
    orientation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality_rank: Type.Optional(Type.Integer()),
    referral_destinations: Type.Optional(
      Type.Union([Type.Array(ReferralDestinationSchema), Type.Null()]),
    ),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri_oembed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImageSearchItemCreative', additionalProperties: false },
)

export type ImageSearchItemCreative = Static<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = Type.Object(
  {
    auto_corrections: Type.Optional(AutoCorrectionsSchema),
    images: Type.Optional(Type.Union([Type.Array(ImageSearchItemCreativeSchema), Type.Null()])),
    related_searches: Type.Optional(Type.Union([Type.Array(RelatedSearchSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'CreativeImageSearchResults', additionalProperties: false },
)

export type CreativeImageSearchResults = Static<typeof CreativeImageSearchResultsSchema>

export const CreativeImageSortOrderSchema = Type.Union(
  [
    Type.Literal('best_match'),
    Type.Literal('most_popular'),
    Type.Literal('newest'),
    Type.Literal('random'),
  ],
  { ref: 'CreativeImageSortOrder' },
)

export type CreativeImageSortOrder = Static<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = Type.Union(
  [
    Type.Literal('allowed_use'),
    Type.Literal('alternative_ids'),
    Type.Literal('artist'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_camera_shot'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_product'),
    Type.Literal('download_sizes'),
    Type.Literal('graphical_style'),
    Type.Literal('id'),
    Type.Literal('istock_collection'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('max_dimensions'),
    Type.Literal('orientation'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
    Type.Literal('uri_oembed'),
  ],
  { ref: 'CreativeImagesFieldValues' },
)

export type CreativeImagesFieldValues = Static<typeof CreativeImagesFieldValuesSchema>

export const CreativeVideoSearchItemSchema = Type.Object(
  {
    allowed_use: Type.Optional(AllowedUseSchema),
    artist: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clip_length: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    collection_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    copyright: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_created: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    display_sizes: Type.Optional(
      Type.Union([Type.Array(VideoSearchItemDisplaySizeSchema), Type.Null()]),
    ),
    download_product: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    era: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    istock_licenses: Type.Optional(Type.Union([Type.Array(IStockLicenseSchema), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(KeywordSchema), Type.Null()])),
    largest_downloads: Type.Optional(Type.Union([Type.Array(DownloadSchema), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mastered_to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originally_shot_on: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    referral_destinations: Type.Optional(
      Type.Union([Type.Array(ReferralDestinationSchema), Type.Null()]),
    ),
    shot_speed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CreativeVideoSearchItem', additionalProperties: false },
)

export type CreativeVideoSearchItem = Static<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = Type.Object(
  {
    auto_corrections: Type.Optional(AutoCorrectionsSchema),
    facets: Type.Optional(SearchFacetsResponseSchema),
    related_searches: Type.Optional(Type.Union([Type.Array(RelatedSearchSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
    videos: Type.Optional(Type.Union([Type.Array(CreativeVideoSearchItemSchema), Type.Null()])),
  },
  { ref: 'CreativeVideoSearchResults', additionalProperties: false },
)

export type CreativeVideoSearchResults = Static<typeof CreativeVideoSearchResultsSchema>

export const CreativeVideoSortOrderSchema = Type.Union(
  [
    Type.Literal('best_match'),
    Type.Literal('most_popular'),
    Type.Literal('newest'),
    Type.Literal('random'),
  ],
  { ref: 'CreativeVideoSortOrder' },
)

export type CreativeVideoSortOrder = Static<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = Type.Union(
  [
    Type.Literal('allowed_use'),
    Type.Literal('artist'),
    Type.Literal('aspect_ratio'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('clip_length'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_product'),
    Type.Literal('download_sizes'),
    Type.Literal('era'),
    Type.Literal('id'),
    Type.Literal('istock_collection'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('mastered_to'),
    Type.Literal('object_name'),
    Type.Literal('orientation'),
    Type.Literal('originally_shot_on'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('shot_speed'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
  ],
  { ref: 'CreativeVideosFieldValues' },
)

export type CreativeVideosFieldValues = Static<typeof CreativeVideosFieldValuesSchema>

export const CuratedSetSchema = Type.Object(
  {
    assets: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    date_created: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    date_last_updated: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hero_image_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    set_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CuratedSet', additionalProperties: false },
)

export type CuratedSet = Static<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = Type.Object(
  {
    first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CustomerInfoResponse', additionalProperties: false },
)

export type CustomerInfoResponse = Static<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = Type.Object(
  {
    dpi: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    width: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Dimensions', additionalProperties: false },
)

export type Dimensions = Static<typeof DimensionsSchema>

export const DownloadDetailsSchema = Type.Object(
  {
    download_notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    project_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DownloadDetails', additionalProperties: false },
)

export type DownloadDetails = Static<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = Type.Union([Type.Literal('eps'), Type.Literal('jpg')], {
  ref: 'DownloadFileType',
})

export type DownloadFileType = Static<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = Type.Object(
  {
    is_note_required: Type.Optional(Type.Boolean()),
    is_project_code_required: Type.Optional(Type.Boolean()),
    project_codes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'DownloadRequirements', additionalProperties: false },
)

export type DownloadRequirements = Static<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = Type.Union(
  [Type.Literal('photography'), Type.Literal('illustration'), Type.Literal('vector')],
  { ref: 'EditorialGraphicalStyle' },
)

export type EditorialGraphicalStyle = Static<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = Type.Union(
  [
    Type.Literal('artists'),
    Type.Literal('events'),
    Type.Literal('locations'),
    Type.Literal('specific_people'),
  ],
  { ref: 'EditorialImageSearchFacetsFields' },
)

export type EditorialImageSearchFacetsFields = Static<typeof EditorialImageSearchFacetsFieldsSchema>

export const EditorialSourceSchema = Type.Object(
  { id: Type.Optional(Type.Integer()) },
  { ref: 'EditorialSource', additionalProperties: false },
)

export type EditorialSource = Static<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = Type.Object(
  {
    allowed_use: Type.Optional(AllowedUseSchema),
    alternative_ids: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    artist: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    call_for_image: Type.Optional(Type.Boolean()),
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    collection_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    copyright: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_camera_shot: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    date_created: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    display_sizes: Type.Optional(
      Type.Union([Type.Array(ImageSearchItemDisplaySizeSchema), Type.Null()]),
    ),
    download_product: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editorial_segments: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    editorial_source: Type.Optional(EditorialSourceSchema),
    event_ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    graphical_style: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(KeywordSchema), Type.Null()])),
    largest_downloads: Type.Optional(Type.Union([Type.Array(DownloadSchema), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    max_dimensions: Type.Optional(MaxDimensionsSchema),
    orientation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    people: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    product_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    quality_rank: Type.Optional(Type.Integer()),
    referral_destinations: Type.Optional(
      Type.Union([Type.Array(ReferralDestinationSchema), Type.Null()]),
    ),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri_oembed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImageSearchItemEditorial', additionalProperties: false },
)

export type ImageSearchItemEditorial = Static<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = Type.Object(
  {
    images: Type.Optional(Type.Union([Type.Array(ImageSearchItemEditorialSchema), Type.Null()])),
    related_searches: Type.Optional(Type.Union([Type.Array(RelatedSearchSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'EditorialImageSearchResults', additionalProperties: false },
)

export type EditorialImageSearchResults = Static<typeof EditorialImageSearchResultsSchema>

export const EditorialImagesFieldValuesSchema = Type.Union(
  [
    Type.Literal('allowed_use'),
    Type.Literal('alternative_ids'),
    Type.Literal('artist'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_camera_shot'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_product'),
    Type.Literal('download_sizes'),
    Type.Literal('editorial_segments'),
    Type.Literal('editorial_source'),
    Type.Literal('event_ids'),
    Type.Literal('graphical_style'),
    Type.Literal('id'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('max_dimensions'),
    Type.Literal('orientation'),
    Type.Literal('people'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
    Type.Literal('uri_oembed'),
  ],
  { ref: 'EditorialImagesFieldValues' },
)

export type EditorialImagesFieldValues = Static<typeof EditorialImagesFieldValuesSchema>

export const EditorialSegmentContractSchema = Type.Union(
  [
    Type.Literal('archival'),
    Type.Literal('entertainment'),
    Type.Literal('news'),
    Type.Literal('publicity'),
    Type.Literal('royalty'),
    Type.Literal('sport'),
  ],
  { ref: 'EditorialSegmentContract' },
)

export type EditorialSegmentContract = Static<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = Type.Union(
  [
    Type.Literal('artists'),
    Type.Literal('events'),
    Type.Literal('locations'),
    Type.Literal('specific_people'),
  ],
  { ref: 'EditorialVideoSearchFacetsFields' },
)

export type EditorialVideoSearchFacetsFields = Static<typeof EditorialVideoSearchFacetsFieldsSchema>

export const EditorialVideoSearchItemSchema = Type.Object(
  {
    allowed_use: Type.Optional(AllowedUseSchema),
    artist: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    clip_length: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    collection_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    copyright: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_created: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    display_sizes: Type.Optional(
      Type.Union([Type.Array(VideoSearchItemDisplaySizeSchema), Type.Null()]),
    ),
    download_product: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    era: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    event_ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    istock_licenses: Type.Optional(Type.Union([Type.Array(IStockLicenseSchema), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(KeywordSchema), Type.Null()])),
    largest_downloads: Type.Optional(Type.Union([Type.Array(DownloadSchema), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mastered_to: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    originally_shot_on: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    referral_destinations: Type.Optional(
      Type.Union([Type.Array(ReferralDestinationSchema), Type.Null()]),
    ),
    shot_speed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'EditorialVideoSearchItem', additionalProperties: false },
)

export type EditorialVideoSearchItem = Static<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = Type.Object(
  {
    facets: Type.Optional(SearchFacetsResponseSchema),
    related_searches: Type.Optional(Type.Union([Type.Array(RelatedSearchSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
    videos: Type.Optional(Type.Union([Type.Array(EditorialVideoSearchItemSchema), Type.Null()])),
  },
  { ref: 'EditorialVideoSearchResults', additionalProperties: false },
)

export type EditorialVideoSearchResults = Static<typeof EditorialVideoSearchResultsSchema>

export const EditorialVideoTypeSchema = Type.Union(
  [Type.Literal('raw'), Type.Literal('produced')],
  { ref: 'EditorialVideoType' },
)

export type EditorialVideoType = Static<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = Type.Union(
  [
    Type.Literal('allowed_use'),
    Type.Literal('artist'),
    Type.Literal('aspect_ratio'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('clip_length'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_product'),
    Type.Literal('download_sizes'),
    Type.Literal('editorial_segments'),
    Type.Literal('era'),
    Type.Literal('event_ids'),
    Type.Literal('id'),
    Type.Literal('istock_collection'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('mastered_to'),
    Type.Literal('object_name'),
    Type.Literal('orientation'),
    Type.Literal('originally_shot_on'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('shot_speed'),
    Type.Literal('source'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
    Type.Literal('istock_licenses'),
  ],
  { ref: 'EditorialVideosFieldValues' },
)

export type EditorialVideosFieldValues = Static<typeof EditorialVideosFieldValuesSchema>

export const EthnicityFilterTypeSchema = Type.Union(
  [
    Type.Literal('black'),
    Type.Literal('caucasian'),
    Type.Literal('east_asian'),
    Type.Literal('hispanic_latino'),
    Type.Literal('japanese'),
    Type.Literal('middle_eastern'),
    Type.Literal('mixed_race_person'),
    Type.Literal('multiethnic_group'),
    Type.Literal('native_american_first_nations'),
    Type.Literal('pacific_islander'),
    Type.Literal('south_asian'),
    Type.Literal('southeast_asian'),
  ],
  { ref: 'EthnicityFilterType' },
)

export type EthnicityFilterType = Static<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = Type.Object(
  {
    is_watermarked: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'HeroImageDisplaySize', additionalProperties: false },
)

export type HeroImageDisplaySize = Static<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = Type.Object(
  {
    display_sizes: Type.Optional(Type.Union([Type.Array(HeroImageDisplaySizeSchema), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'HeroImage', additionalProperties: false },
)

export type HeroImage = Static<typeof HeroImageSchema>

export const LocationEventSchema = Type.Object(
  {
    city: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    state_province: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    venue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LocationEvent', additionalProperties: false },
)

export type LocationEvent = Static<typeof LocationEventSchema>

export const EventSchema = Type.Object(
  {
    child_event_count: Type.Optional(Type.Integer()),
    editorial_segments: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    hero_image: Type.Optional(HeroImageSchema),
    id: Type.Optional(Type.Integer()),
    image_count: Type.Optional(Type.Integer()),
    location: Type.Optional(LocationEventSchema),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    start_date: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'Event', additionalProperties: false },
)

export type Event = Static<typeof EventSchema>

export const EventDetailFieldValuesSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('child_event_count'),
    Type.Literal('editorial_segments'),
    Type.Literal('hero_image'),
    Type.Literal('image_count'),
    Type.Literal('location'),
    Type.Literal('name'),
    Type.Literal('start_date'),
    Type.Literal('type'),
  ],
  { ref: 'EventDetailFieldValues' },
)

export type EventDetailFieldValues = Static<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('child_event_count'),
    Type.Literal('editorial_segments'),
    Type.Literal('hero_image'),
    Type.Literal('image_count'),
    Type.Literal('keywords'),
    Type.Literal('location'),
    Type.Literal('name'),
    Type.Literal('start_date'),
    Type.Literal('type'),
  ],
  { ref: 'EventFieldValues' },
)

export type EventFieldValues = Static<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = Type.Union(
  [Type.Literal('newest'), Type.Literal('oldest')],
  { ref: 'EventSearchSortOrder' },
)

export type EventSearchSortOrder = Static<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = Type.Object(
  {
    events: Type.Optional(Type.Union([Type.Array(EventSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'EventsSearchResult', additionalProperties: false },
)

export type EventsSearchResult = Static<typeof EventsSearchResultSchema>

export const UserSchema = Type.Object(
  {
    first_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    last_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    middle_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'User', additionalProperties: false },
)

export type User = Static<typeof UserSchema>

export const HistoricalDownloadSchema = Type.Object(
  {
    agreement_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_downloaded: Type.Optional(Type.String({ format: 'date-time' })),
    dimensions: Type.Optional(DimensionsSchema),
    download_details: Type.Optional(DownloadDetailsSchema),
    download_source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    product_id: Type.Optional(Type.Integer()),
    product_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumb_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user: Type.Optional(UserSchema),
  },
  { ref: 'HistoricalDownload', additionalProperties: false },
)

export type HistoricalDownload = Static<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = Type.Object(
  {
    downloads: Type.Optional(Type.Union([Type.Array(HistoricalDownloadSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'GetDownloadsResponse', additionalProperties: false },
)

export type GetDownloadsResponse = Static<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = Type.Object(
  {
    asset_send_events: Type.Optional(Type.Union([Type.Array(AssetEventSchema), Type.Null()])),
    last_offset: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'GetSendEventsResponse', additionalProperties: false },
)

export type GetSendEventsResponse = Static<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = Type.Union(
  [
    Type.Literal('fine_art'),
    Type.Literal('illustration'),
    Type.Literal('photography'),
    Type.Literal('vector'),
  ],
  { ref: 'GraphicalStyle' },
)

export type GraphicalStyle = Static<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = Type.Union(
  [Type.Literal('include'), Type.Literal('exclude')],
  { ref: 'GraphicalStylesFilterType' },
)

export type GraphicalStylesFilterType = Static<typeof GraphicalStylesFilterTypeSchema>

export const ImageDetailFieldValuesSchema = Type.Union(
  [
    Type.Literal('allowed_use'),
    Type.Literal('alternative_ids'),
    Type.Literal('artist'),
    Type.Literal('artist_title'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('city'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('country'),
    Type.Literal('credit_line'),
    Type.Literal('date_camera_shot'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_sizes'),
    Type.Literal('download_product'),
    Type.Literal('downloads'),
    Type.Literal('editorial_segments'),
    Type.Literal('editorial_source'),
    Type.Literal('entity_details'),
    Type.Literal('event_ids'),
    Type.Literal('graphical_style'),
    Type.Literal('id'),
    Type.Literal('istock_collection'),
    Type.Literal('istock_licenses'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('links'),
    Type.Literal('max_dimensions'),
    Type.Literal('object_name'),
    Type.Literal('orientation'),
    Type.Literal('people'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('state_province'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
    Type.Literal('uri_oembed'),
  ],
  { ref: 'ImageDetailFieldValues' },
)

export type ImageDetailFieldValues = Static<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = Type.Union(
  [
    Type.Literal('horizontal'),
    Type.Literal('vertical'),
    Type.Literal('square'),
    Type.Literal('panoramic_horizontal'),
    Type.Literal('panoramic_vertical'),
  ],
  { ref: 'ImageOrientationRequest' },
)

export type ImageOrientationRequest = Static<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = Type.Object(
  {
    allowed_use: Type.Optional(AllowedUseSchema),
    alternative_ids: Type.Optional(
      Type.Union([Type.Record(Type.String(), Type.String()), Type.Null()]),
    ),
    artist: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_family: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    call_for_image: Type.Optional(Type.Boolean()),
    caption: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    collection_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    collection_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    color_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    copyright: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_camera_shot: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    date_created: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    display_sizes: Type.Optional(
      Type.Union([Type.Array(ImageSearchItemDisplaySizeSchema), Type.Null()]),
    ),
    download_product: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    editorial_segments: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    event_ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    graphical_style: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    istock_licenses: Type.Optional(Type.Union([Type.Array(IStockLicenseSchema), Type.Null()])),
    keywords: Type.Optional(Type.Union([Type.Array(KeywordSchema), Type.Null()])),
    largest_downloads: Type.Optional(Type.Union([Type.Array(DownloadSchema), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    max_dimensions: Type.Optional(MaxDimensionsSchema),
    orientation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    people: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    product_types: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    quality_rank: Type.Optional(Type.Integer()),
    referral_destinations: Type.Optional(
      Type.Union([Type.Array(ReferralDestinationSchema), Type.Null()]),
    ),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    uri_oembed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImageSearchItem', additionalProperties: false },
)

export type ImageSearchItem = Static<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = Type.Object(
  {
    images: Type.Optional(Type.Union([Type.Array(ImageSearchItemSchema), Type.Null()])),
    related_searches: Type.Optional(Type.Union([Type.Array(RelatedSearchSchema), Type.Null()])),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'ImageSearchItemSearchResults', additionalProperties: false },
)

export type ImageSearchItemSearchResults = Static<typeof ImageSearchItemSearchResultsSchema>

export const ImageTechniquesFilterTypeSchema = Type.Union(
  [
    Type.Literal('realtime'),
    Type.Literal('time_lapse'),
    Type.Literal('slow_motion'),
    Type.Literal('color'),
    Type.Literal('black_and_white'),
    Type.Literal('animation'),
    Type.Literal('selective_focus'),
  ],
  { ref: 'ImageTechniquesFilterType' },
)

export type ImageTechniquesFilterType = Static<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = Type.Object(
  {
    images: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    images_not_found: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'ImagesDetailResults', additionalProperties: false },
)

export type ImagesDetailResults = Static<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = Type.Union(
  [
    Type.Literal('accessrestriction'),
    Type.Literal('allowed_use'),
    Type.Literal('alternative_ids'),
    Type.Literal('artist'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('date_camera_shot'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_product'),
    Type.Literal('download_sizes'),
    Type.Literal('editorial_segments'),
    Type.Literal('editorial_source'),
    Type.Literal('entity_details'),
    Type.Literal('event_ids'),
    Type.Literal('graphical_style'),
    Type.Literal('id'),
    Type.Literal('istock_collection'),
    Type.Literal('keywords'),
    Type.Literal('largest_downloads'),
    Type.Literal('license_model'),
    Type.Literal('max_dimensions'),
    Type.Literal('orientation'),
    Type.Literal('people'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
    Type.Literal('uri_oembed'),
  ],
  { ref: 'ImagesFieldValues' },
)

export type ImagesFieldValues = Static<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = Type.Union(
  [Type.Literal('rightsmanaged'), Type.Literal('royaltyfree')],
  { ref: 'LicenseModelImageRequest' },
)

export type LicenseModelImageRequest = Static<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = Type.Union(
  [Type.Literal('rightsready'), Type.Literal('royaltyfree')],
  { ref: 'LicenseModelVideoRequest' },
)

export type LicenseModelVideoRequest = Static<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = Type.Union(
  [
    Type.Literal('Trace'),
    Type.Literal('Debug'),
    Type.Literal('Information'),
    Type.Literal('Warning'),
    Type.Literal('Error'),
    Type.Literal('Critical'),
    Type.Literal('None'),
  ],
  { ref: 'LogLevel' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = Type.Object(
  {
    ExceptionMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LogLevel: Type.Optional(LogLevelSchema),
    Message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'MemcachedLogEntry', additionalProperties: false },
)

export type MemcachedLogEntry = Static<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('one'), Type.Literal('two'), Type.Literal('group')],
  { ref: 'NumberOfPeopleFilterType' },
)

export type NumberOfPeopleFilterType = Static<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = Type.Object(
  {
    licensee_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ordered_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    project_title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    purchase_order_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'OrderNotes', additionalProperties: false },
)

export type OrderNotes = Static<typeof OrderNotesSchema>

export const OrderDetailSchema = Type.Object(
  {
    assets: Type.Optional(Type.Union([Type.Array(AssetIdFromOrderSchema), Type.Null()])),
    end_client: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    invoice_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    notes: Type.Optional(OrderNotesSchema),
    order_date: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'OrderDetail', additionalProperties: false },
)

export type OrderDetail = Static<typeof OrderDetailSchema>

export const OverageDetailsSchema = Type.Object(
  {
    count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    overages_reached: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    remaining: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'OverageDetails', additionalProperties: false },
)

export type OverageDetails = Static<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = Type.Object(
  {
    download_notes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    project_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PremiumAccessDownloadData', additionalProperties: false },
)

export type PremiumAccessDownloadData = Static<typeof PremiumAccessDownloadDataSchema>

export const PreviousAssetPurchaseSchema = Type.Object(
  {
    asset_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    asset_type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    date_purchased: Type.Optional(Type.String({ format: 'date-time' })),
    download_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    file_size_in_bytes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    purchased_by: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumb_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PreviousAssetPurchase', additionalProperties: false },
)

export type PreviousAssetPurchase = Static<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = Type.Object(
  {
    previous_purchases: Type.Optional(
      Type.Union([Type.Array(PreviousAssetPurchaseSchema), Type.Null()]),
    ),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'PreviousAssetPurchases', additionalProperties: false },
)

export type PreviousAssetPurchases = Static<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = Type.Object(
  {
    date_purchased: Type.Optional(Type.String({ format: 'date-time' })),
    image_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    license_model: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumb_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PreviousPurchase', additionalProperties: false },
)

export type PreviousPurchase = Static<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = Type.Object(
  {
    previous_purchases: Type.Optional(
      Type.Union([Type.Array(PreviousPurchaseSchema), Type.Null()]),
    ),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'PreviousPurchases', additionalProperties: false },
)

export type PreviousPurchases = Static<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
  ref: 'ProductStatus',
})

export type ProductStatus = Static<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = Type.Union(
  [
    Type.Literal('easyaccess'),
    Type.Literal('editorialsubscription'),
    Type.Literal('imagepack'),
    Type.Literal('premiumaccess'),
    Type.Literal('royaltyfreesubscription'),
    Type.Literal('creditpack'),
  ],
  { ref: 'ProductTypeResponse' },
)

export type ProductTypeResponse = Static<typeof ProductTypeResponseSchema>

export const ProductSchema = Type.Object(
  {
    agreement_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    application_website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    credits_remaining: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    download_limit: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    download_limit_duration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    download_limit_reset_utc_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    download_requirements: Type.Optional(DownloadRequirementsSchema),
    downloads_remaining: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    expiration_utc_date: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    id: Type.Optional(Type.Integer()),
    imagepack_resolution: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    overage: Type.Optional(OverageDetailsSchema),
    status: Type.Optional(ProductStatusSchema),
    team_credits: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    type: Type.Optional(ProductTypeResponseSchema),
  },
  { ref: 'Product', additionalProperties: false },
)

export type Product = Static<typeof ProductSchema>

export const ProductFieldValuesSchema = Type.Literal('download_requirements', {
  ref: 'ProductFieldValues',
})

export type ProductFieldValues = Static<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('active'), Type.Literal('inactive')],
  { ref: 'ProductStatusRequest' },
)

export type ProductStatusRequest = Static<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = Type.Union(
  [
    Type.Literal('easyaccess'),
    Type.Literal('editorialsubscription'),
    Type.Literal('imagepack'),
    Type.Literal('premiumaccess'),
    Type.Literal('royaltyfreesubscription'),
    Type.Literal('creditpack'),
  ],
  { ref: 'ProductTypeForDownloads' },
)

export type ProductTypeForDownloads = Static<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = Type.Object(
  { products: Type.Optional(Type.Union([Type.Array(ProductSchema), Type.Null()])) },
  { ref: 'ProductsResult', additionalProperties: false },
)

export type ProductsResult = Static<typeof ProductsResultSchema>

export const ReleaseStatusSchema = Type.Union(
  [Type.Literal('release_not_important'), Type.Literal('fully_released')],
  { ref: 'ReleaseStatus' },
)

export type ReleaseStatus = Static<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = Type.Object(
  {
    auto_corrections: Type.Optional(AutoCorrectionsSchema),
    facets: Type.Optional(SearchFacetsResponseSchema),
    image_fingerprint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    images: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    related_searches: Type.Optional(
      Type.Union([Type.Array(RelatedSearchSchema, { deprecated: true }), Type.Null()]),
    ),
    result_count: Type.Optional(Type.Integer()),
  },
  { ref: 'SearchByImageResourceResults', additionalProperties: false },
)

export type SearchByImageResourceResults = Static<typeof SearchByImageResourceResultsSchema>

export const SearchFileTypeSchema = Type.Union([Type.Literal('eps'), Type.Literal('jpg')], {
  ref: 'SearchFileType',
})

export type SearchFileType = Static<typeof SearchFileTypeSchema>

export const SelfResultSchema = Type.Object(
  {
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SelfResult', additionalProperties: false },
)

export type SelfResult = Static<typeof SelfResultSchema>

export const SortOrderSchema = Type.Union(
  [
    Type.Literal('best_match'),
    Type.Literal('most_popular'),
    Type.Literal('newest'),
    Type.Literal('oldest'),
    Type.Literal('random'),
  ],
  { ref: 'SortOrder' },
)

export type SortOrder = Static<typeof SortOrderSchema>

export const TeeShirtSizeSchema = Type.Union(
  [
    Type.Literal('x_small'),
    Type.Literal('small'),
    Type.Literal('medium'),
    Type.Literal('large'),
    Type.Literal('x_large'),
    Type.Literal('xx_large'),
    Type.Literal('vector'),
  ],
  { ref: 'TeeShirtSize' },
)

export type TeeShirtSize = Static<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = Type.Object(
  {
    country_code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TerritoryRestriction', additionalProperties: false },
)

export type TerritoryRestriction = Static<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = Type.Union(
  [
    Type.Literal('16:9'),
    Type.Literal('9:16'),
    Type.Literal('3:4'),
    Type.Literal('4:3'),
    Type.Literal('4:5'),
    Type.Literal('2:1'),
    Type.Literal('17:9'),
    Type.Literal('9:17'),
  ],
  { ref: 'VideoAspectRatioFilterType' },
)

export type VideoAspectRatioFilterType = Static<typeof VideoAspectRatioFilterTypeSchema>

export const VideoDetailFieldValuesSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('allowed_use'),
    Type.Literal('artist'),
    Type.Literal('asset_family'),
    Type.Literal('call_for_image'),
    Type.Literal('caption'),
    Type.Literal('city'),
    Type.Literal('clip_length'),
    Type.Literal('collection_code'),
    Type.Literal('collection_id'),
    Type.Literal('collection_name'),
    Type.Literal('color_type'),
    Type.Literal('comp'),
    Type.Literal('copyright'),
    Type.Literal('country'),
    Type.Literal('date_created'),
    Type.Literal('date_submitted'),
    Type.Literal('detail_set'),
    Type.Literal('display_set'),
    Type.Literal('download_sizes'),
    Type.Literal('download_product'),
    Type.Literal('downloads'),
    Type.Literal('editorial_segments'),
    Type.Literal('entity_details'),
    Type.Literal('era'),
    Type.Literal('event_ids'),
    Type.Literal('istock_collection'),
    Type.Literal('istock_licenses'),
    Type.Literal('key_frames'),
    Type.Literal('keywords'),
    Type.Literal('license_model'),
    Type.Literal('mastered_to'),
    Type.Literal('object_name'),
    Type.Literal('orientation'),
    Type.Literal('originally_shot_on'),
    Type.Literal('preview'),
    Type.Literal('product_types'),
    Type.Literal('quality_rank'),
    Type.Literal('referral_destinations'),
    Type.Literal('shot_speed'),
    Type.Literal('source'),
    Type.Literal('state_province'),
    Type.Literal('summary_set'),
    Type.Literal('thumb'),
    Type.Literal('title'),
  ],
  { ref: 'VideoDetailFieldValues' },
)

export type VideoDetailFieldValues = Static<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = Type.Union(
  [Type.Literal('sd'), Type.Literal('hd'), Type.Literal('4k'), Type.Literal('hd_web')],
  { ref: 'VideoFormatsRequest' },
)

export type VideoFormatsRequest = Static<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = Type.Union(
  [
    Type.Literal('23.98'),
    Type.Literal('24'),
    Type.Literal('25'),
    Type.Literal('29.97'),
    Type.Literal('30'),
    Type.Literal('50'),
    Type.Literal('59.94'),
    Type.Literal('60'),
  ],
  { ref: 'VideoFrameRates' },
)

export type VideoFrameRates = Static<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = Type.Union(
  [Type.Literal('horizontal'), Type.Literal('vertical')],
  { ref: 'VideoOrientationRequest' },
)

export type VideoOrientationRequest = Static<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = Type.Union(
  [
    Type.Literal('lockdown'),
    Type.Literal('panning'),
    Type.Literal('tracking_shot'),
    Type.Literal('aerial_view'),
    Type.Literal('high_angle_view'),
    Type.Literal('low_angle_view'),
    Type.Literal('tilt'),
    Type.Literal('point_of_view'),
  ],
  { ref: 'ViewpointsFilterType' },
)

export type ViewpointsFilterType = Static<typeof ViewpointsFilterTypeSchema>

export const AssetUsageSchema = Type.Object(
  {
    asset_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Specifies the Id of the asset that was used.' }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Optional(
      Type.Integer({ description: 'Specifies the number of times the asset was used.' }),
    ),
    usage_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
      }),
    ),
  },
  {
    ref: 'asset_usage',
    additionalProperties: false,
    description: 'Specifies the id, usage Quantity, and date of when an asset was used.',
  },
)

export type AssetUsage = Static<typeof AssetUsageSchema>

export const ReportUsageBatchRequestSchema = Type.Object(
  {
    asset_usages: Type.Optional(
      Type.Union([
        Type.Array(AssetUsageSchema, {
          description:
            'Identifies the list of asset id, usage count and date of usage combinations to record.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'report_usage_batch_request',
    additionalProperties: false,
    description: 'Specifies the request information for the Batch Usages endpoint.',
  },
)

export type ReportUsageBatchRequest = Static<typeof ReportUsageBatchRequestSchema>

export const ReportUsageBatchResponseSchema = Type.Object(
  {
    invalid_assets: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
        }),
        Type.Null(),
      ]),
    ),
    total_asset_usages_processed: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Specifies the number of asset usage records that were successfully recorded.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'report_usage_batch_response',
    additionalProperties: false,
    description: 'Specifies the response from the Batch Usages endpoint.',
  },
)

export type ReportUsageBatchResponse = Static<typeof ReportUsageBatchResponseSchema>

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
