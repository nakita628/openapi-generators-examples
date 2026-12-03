import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ExtendedLicensesSchema = z.enum([
  'multiseat',
  'unlimited',
  'resale',
  'indemnification',
])

export type ExtendedLicenses = z.infer<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = z.strictObject({
  extended_licenses: z.array(ExtendedLicensesSchema),
  use_team_credits: z.boolean().meta({ description: 'Defaults to false.' }).exactOptional(),
})

export type AcquireAssetLicensesRequest = z.infer<typeof AcquireAssetLicensesRequestSchema>

export const BoardAssetSchema = z.strictObject({ asset_id: z.string() })

export type BoardAsset = z.infer<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = z.strictObject({
  assets_added: z.array(BoardAssetSchema).nullable().exactOptional(),
  assets_not_added: z.array(z.string()).nullable().exactOptional(),
})

export type AddBoardAssetsResult = z.infer<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = z.strictObject({
  large: z.string().nullable().exactOptional(),
  large_height: z.int32().exactOptional(),
  large_width: z.int32().exactOptional(),
  medium: z.string().nullable().exactOptional(),
  medium_height: z.int32().exactOptional(),
  medium_width: z.int32().exactOptional(),
  small: z.string().nullable().exactOptional(),
  small_height: z.int32().exactOptional(),
  small_width: z.int32().exactOptional(),
})

export type AffiliateImageUrls = z.infer<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = z.strictObject({
  caption: z.string().nullable().exactOptional(),
  destination_url: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  preview_urls: AffiliateImageUrlsSchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type AffiliateImage = z.infer<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = z.strictObject({
  phrase: z.string().nullable().exactOptional(),
})

export type AutoCorrections = z.infer<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = z.strictObject({
  auto_corrections: AutoCorrectionsSchema.exactOptional(),
  images: z.array(AffiliateImageSchema).nullable().exactOptional(),
})

export type AffiliateImageSearchResponse = z.infer<typeof AffiliateImageSearchResponseSchema>

export const AffiliateSearchStyleSchema = z
  .enum(['photography', 'vector'])
  .meta({ description: 'Specifies the graphical style of images desired.' })

export type AffiliateSearchStyle = z.infer<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = z.strictObject({
  large_motion: z.string().nullable().exactOptional(),
  large_still: z.string().nullable().exactOptional(),
  medium_still: z.string().nullable().exactOptional(),
  small_motion: z.string().nullable().exactOptional(),
  small_still: z.string().nullable().exactOptional(),
})

export type AffiliateVideoUrls = z.infer<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = z.strictObject({
  caption: z.string().nullable().exactOptional(),
  clip_length: z.string().nullable().exactOptional(),
  destination_url: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  preview_urls: AffiliateVideoUrlsSchema.exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type AffiliateVideo = z.infer<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = z.strictObject({
  auto_corrections: AutoCorrectionsSchema.exactOptional(),
  videos: z.array(AffiliateVideoSchema).nullable().exactOptional(),
})

export type AffiliateVideoSearchResponse = z.infer<typeof AffiliateVideoSearchResponseSchema>

export const AgeOfPeopleFilterTypeSchema = z.enum([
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

export type AgeOfPeopleFilterType = z.infer<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = z.strictObject({
  how_can_i_use_it: z
    .string()
    .nullable()
    .meta({ description: 'Indicates how the asset can be used' })
    .exactOptional(),
  release_info: z
    .string()
    .nullable()
    .meta({ description: 'Indicates release status' })
    .exactOptional(),
  usage_restrictions: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Indicates asset usage restriction, if any' })
    .exactOptional(),
})

export type AllowedUse = z.infer<typeof AllowedUseSchema>

export const ArtistSchema = z.strictObject({ name: z.string().nullable().exactOptional() })

export type Artist = z.infer<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = z.enum([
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

export type ArtistsImageSearchFieldValues = z.infer<typeof ArtistsImageSearchFieldValuesSchema>

export const ArtistsVideoSearchFieldValuesSchema = z.enum([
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

export type ArtistsVideoSearchFieldValues = z.infer<typeof ArtistsVideoSearchFieldValuesSchema>

export const DisplaySizeSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type DisplaySize = z.infer<typeof DisplaySizeSchema>

export const AssetSchema = z.strictObject({
  asset_type: z.string().nullable().exactOptional(),
  date_added: z.iso.datetime({ offset: true }).exactOptional(),
  display_sizes: z.array(DisplaySizeSchema).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
})

export type Asset = z.infer<typeof AssetSchema>

export const ChangedAssetDetailSchema = z.strictObject({
  asset_changed_utc_datetime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Contains the date of the asset change.' })
    .exactOptional(),
  asset_lifecycle: z
    .string()
    .nullable()
    .meta({
      description:
        'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
    })
    .exactOptional(),
  asset_type: z
    .string()
    .nullable()
    .meta({ description: 'Contains the type of asset this asset change is (i.e. "Image").' })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ description: 'Contains the Id for the asset change.' })
    .exactOptional(),
  uri: z
    .string()
    .nullable()
    .meta({
      description: 'Contains the asset download URL for assets with an AssetLifecycle of "New."',
    })
    .exactOptional(),
})

export type ChangedAssetDetail = z.infer<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = z.strictObject({
  change_set_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
    })
    .exactOptional(),
  changed_assets: z
    .array(ChangedAssetDetailSchema)
    .nullable()
    .meta({ description: 'Contains a list of ChangedAssetList results for the query.' })
    .exactOptional(),
})

export type AssetChanges = z.infer<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = z.strictObject({
  downloads: z.any().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
})

export type AssetDownloadHistoryResults = z.infer<typeof AssetDownloadHistoryResultsSchema>

export const AssetEventSchema = z.strictObject({
  asset_id: z.string().nullable().exactOptional(),
  email_address: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type AssetEvent = z.infer<typeof AssetEventSchema>

export const AssetFamilySchema = z.enum(['NotSet', 'Editorial', 'Creative', 'Both'])

export type AssetFamily = z.infer<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = z.strictObject({ id: z.string().nullable().exactOptional() })

export type AssetIdFromOrder = z.infer<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = z.enum([
  'Standard',
  'Multiseat',
  'Unlimited',
  'Resale',
  'Indemnification',
])

export type AssetLicenseName = z.infer<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = z.strictObject({
  acquired_licenses: z.array(ExtendedLicensesSchema).nullable().exactOptional(),
  credits_used: z.int32().exactOptional(),
})

export type AssetLicensingResponse = z.infer<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = z.enum(['NotSet', 'Image', 'Film', 'Music'])

export type AssetType = z.infer<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = z.enum([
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

export type AssociatedVideoDetailFieldValues = z.infer<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = z.enum([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type BlendedImageSortOrder = z.infer<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = z.strictObject({
  aspect_ratio: z.string().nullable().exactOptional(),
  is_watermarked: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type VideoSearchItemDisplaySize = z.infer<typeof VideoSearchItemDisplaySizeSchema>

export const IStockLicenseSchema = z.strictObject({
  credits: z.int32().exactOptional(),
  license_type: AssetLicenseNameSchema.exactOptional(),
})

export type IStockLicense = z.infer<typeof IStockLicenseSchema>

export const KeywordSchema = z.strictObject({
  entity_types: z.array(z.string()).nullable().exactOptional(),
  entity_uris: z.array(z.string()).nullable().exactOptional(),
  keyword_id: z.string().nullable().exactOptional(),
  relevance: z.int32().nullable().exactOptional(),
  text: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type Keyword = z.infer<typeof KeywordSchema>

export const DownloadSchema = z.strictObject({
  agreement_name: z.string().nullable().exactOptional(),
  product_id: z.string().nullable().exactOptional(),
  product_type: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type Download = z.infer<typeof DownloadSchema>

export const ReferralDestinationSchema = z.strictObject({
  site_name: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type ReferralDestination = z.infer<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = z.strictObject({
  allowed_use: AllowedUseSchema.exactOptional(),
  artist: z.string().nullable().exactOptional(),
  asset_family: z.string().nullable().exactOptional(),
  caption: z.string().nullable().exactOptional(),
  clip_length: z.string().nullable().exactOptional(),
  collection_code: z.string().nullable().exactOptional(),
  collection_id: z.int32().nullable().exactOptional(),
  collection_name: z.string().nullable().exactOptional(),
  color_type: z.string().nullable().exactOptional(),
  copyright: z.string().nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  display_sizes: z.array(VideoSearchItemDisplaySizeSchema).nullable().exactOptional(),
  download_product: z.string().nullable().exactOptional(),
  era: z.string().nullable().exactOptional(),
  event_ids: z.array(z.int32()).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  istock_licenses: z.array(IStockLicenseSchema).nullable().exactOptional(),
  keywords: z.array(KeywordSchema).nullable().exactOptional(),
  largest_downloads: z.array(DownloadSchema).nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  mastered_to: z.string().nullable().exactOptional(),
  originally_shot_on: z.string().nullable().exactOptional(),
  product_types: z.array(z.string()).nullable().exactOptional(),
  referral_destinations: z.array(ReferralDestinationSchema).nullable().exactOptional(),
  shot_speed: z.string().nullable().exactOptional(),
  source: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type BlendedVideoSearchItem = z.infer<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type Entertainment = z.infer<typeof EntertainmentSchema>

export const FacetEventSchema = z.strictObject({
  date: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type FacetEvent = z.infer<typeof FacetEventSchema>

export const LocationSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const SpecificPeopleSchema = z.strictObject({
  id: z.int32().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type SpecificPeople = z.infer<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = z.strictObject({
  artists: z.array(ArtistSchema).nullable().exactOptional(),
  entertainment: z.array(EntertainmentSchema).nullable().exactOptional(),
  events: z.array(FacetEventSchema).nullable().exactOptional(),
  locations: z.array(LocationSchema).nullable().exactOptional(),
  specific_people: z.array(SpecificPeopleSchema).nullable().exactOptional(),
})

export type SearchFacetsResponse = z.infer<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = z.strictObject({
  phrase: z.string().nullable().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type RelatedSearch = z.infer<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = z.strictObject({
  facets: SearchFacetsResponseSchema.exactOptional(),
  related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
  videos: z.array(BlendedVideoSearchItemSchema).nullable().exactOptional(),
})

export type BlendedVideoSearchResults = z.infer<typeof BlendedVideoSearchResultsSchema>

export const BlendedVideosFieldValuesSchema = z.enum([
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

export type BlendedVideosFieldValues = z.infer<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = z.strictObject({
  can_add_comment: z.boolean().exactOptional(),
})

export type BoardCommentPermissions = z.infer<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = z.strictObject({ id: z.string().nullable().exactOptional() })

export type BoardCreated = z.infer<typeof BoardCreatedSchema>

export const LinksSchema = z.strictObject({
  invitation: z.string().nullable().exactOptional(),
  share: z.string().nullable().exactOptional(),
})

export type Links = z.infer<typeof LinksSchema>

export const BoardPermissionsSchema = z.strictObject({
  can_add_assets: z.boolean().exactOptional(),
  can_delete_board: z.boolean().exactOptional(),
  can_invite_to_board: z.boolean().exactOptional(),
  can_remove_assets: z.boolean().exactOptional(),
  can_update_description: z.boolean().exactOptional(),
  can_update_name: z.boolean().exactOptional(),
})

export type BoardPermissions = z.infer<typeof BoardPermissionsSchema>

export const BoardDetailSchema = z.strictObject({
  asset_count: z.int32().exactOptional(),
  assets: z.array(AssetSchema).nullable().exactOptional(),
  comment_count: z.int32().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).exactOptional(),
  date_last_updated: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  links: LinksSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  permissions: BoardPermissionsSchema.exactOptional(),
})

export type BoardDetail = z.infer<typeof BoardDetailSchema>

export const BoardInfoSchema = z.strictObject({
  description: z.string().nullable().exactOptional(),
  name: z.string(),
})

export type BoardInfo = z.infer<typeof BoardInfoSchema>

export const BoardListBoardSchema = z.strictObject({
  asset_count: z.int32().exactOptional(),
  board_relationship: z.string().nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).exactOptional(),
  date_last_updated: z.iso.datetime({ offset: true }).exactOptional(),
  description: z.string().nullable().exactOptional(),
  hero_asset: AssetSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type BoardListBoard = z.infer<typeof BoardListBoardSchema>

export const BoardListSchema = z.strictObject({
  board_count: z.int32().exactOptional(),
  boards: z.array(BoardListBoardSchema).nullable().exactOptional(),
})

export type BoardList = z.infer<typeof BoardListSchema>

export const BoardRelationshipSchema = z.enum(['owned', 'invited'])

export type BoardRelationship = z.infer<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = z.enum([
  'date_last_updated_descending',
  'date_last_updated_ascending',
  'name_ascending',
  'name_decending',
])

export type BoardSortOrder = z.infer<typeof BoardSortOrderSchema>

export const ChannelSchema = z.strictObject({
  AssetChangeType: z.string().nullable().exactOptional(),
  AssetFamily: AssetFamilySchema.exactOptional(),
  AssetType: AssetTypeSchema.exactOptional(),
  ChannelId: z.int32().exactOptional(),
  CreateDateUtc: z.iso.datetime({ offset: true }).exactOptional(),
  Metadata: z.string().nullable().exactOptional(),
  NotificationCount: z.int32().exactOptional(),
  OldestChangeNotificationDateUtc: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Channel = z.infer<typeof ChannelSchema>

export const CollaboratorSchema = z.strictObject({
  first_name: z.string().nullable().exactOptional(),
  last_name: z.string().nullable().exactOptional(),
})

export type Collaborator = z.infer<typeof CollaboratorSchema>

export const CollectionSchema = z.strictObject({
  asset_family: z.string().nullable().exactOptional(),
  code: z.string().nullable().exactOptional(),
  id: z.int32().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  product_types: z.array(z.string()).nullable().exactOptional(),
})

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = z.enum(['include', 'exclude'])

export type CollectionsFilterType = z.infer<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = z.strictObject({
  collections: z.array(CollectionSchema).nullable().exactOptional(),
})

export type CollectionsList = z.infer<typeof CollectionsListSchema>

export const CommentPermissionsSchema = z.strictObject({
  can_delete_comment: z.boolean().exactOptional(),
})

export type CommentPermissions = z.infer<typeof CommentPermissionsSchema>

export const CommentSchema = z.strictObject({
  created_by: CollaboratorSchema.exactOptional(),
  date_created: z.iso.datetime({ offset: true }).exactOptional(),
  id: z.string().nullable().exactOptional(),
  permissions: CommentPermissionsSchema.exactOptional(),
  text: z.string().nullable().exactOptional(),
})

export type Comment = z.infer<typeof CommentSchema>

export const CommentCreatedSchema = z.strictObject({ id: z.string().nullable().exactOptional() })

export type CommentCreated = z.infer<typeof CommentCreatedSchema>

export const CommentRequestSchema = z.strictObject({ text: z.string().nullable().exactOptional() })

export type CommentRequest = z.infer<typeof CommentRequestSchema>

export const CommentsListSchema = z.strictObject({
  comments: z.array(CommentSchema).nullable().exactOptional(),
  permissions: BoardCommentPermissionsSchema.exactOptional(),
})

export type CommentsList = z.infer<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = z.enum([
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

export type CompositionsFilterType = z.infer<typeof CompositionsFilterTypeSchema>

export const ContributorSchema = z
  .strictObject({
    display_name: z
      .string()
      .nullable()
      .meta({ description: "The contributor's display name" })
      .exactOptional(),
    member_name: z
      .string()
      .nullable()
      .meta({ description: "The contributor's member name" })
      .exactOptional(),
  })
  .meta({ description: 'Contributor information for an image or video' })

export type Contributor = z.infer<typeof ContributorSchema>

export const CountrySchema = z.strictObject({
  iso_alpha_2: z.string().nullable().exactOptional(),
  iso_alpha_3: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type Country = z.infer<typeof CountrySchema>

export const CountriesListSchema = z.strictObject({
  countries: z.array(CountrySchema).nullable().exactOptional(),
})

export type CountriesList = z.infer<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = z.enum(['artists', 'locations'])

export type CreateImageSearchFacetsFields = z.infer<typeof CreateImageSearchFacetsFieldsSchema>

export const CreateVideoSearchFacetsFieldsSchema = z.enum(['artists', 'locations'])

export type CreateVideoSearchFacetsFields = z.infer<typeof CreateVideoSearchFacetsFieldsSchema>

export const ImageSearchItemDisplaySizeSchema = z.strictObject({
  is_watermarked: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type ImageSearchItemDisplaySize = z.infer<typeof ImageSearchItemDisplaySizeSchema>

export const MaxDimensionsSchema = z.strictObject({
  height: z.int32().exactOptional(),
  width: z.int32().exactOptional(),
})

export type MaxDimensions = z.infer<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = z.strictObject({
  allowed_use: AllowedUseSchema.exactOptional(),
  alternative_ids: z.record(z.string(), z.string()).nullable().exactOptional(),
  artist: z.string().nullable().exactOptional(),
  asset_family: z.string().nullable().exactOptional(),
  call_for_image: z.boolean().exactOptional(),
  caption: z.string().nullable().exactOptional(),
  collection_code: z.string().nullable().exactOptional(),
  collection_id: z.int32().nullable().exactOptional(),
  collection_name: z.string().nullable().exactOptional(),
  color_type: z.string().nullable().exactOptional(),
  copyright: z.string().nullable().exactOptional(),
  date_camera_shot: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  display_sizes: z.array(ImageSearchItemDisplaySizeSchema).nullable().exactOptional(),
  download_product: z.string().nullable().exactOptional(),
  graphical_style: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  keywords: z.array(KeywordSchema).nullable().exactOptional(),
  largest_downloads: z.array(DownloadSchema).nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  max_dimensions: MaxDimensionsSchema.exactOptional(),
  orientation: z.string().nullable().exactOptional(),
  quality_rank: z.int32().exactOptional(),
  referral_destinations: z.array(ReferralDestinationSchema).nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  uri_oembed: z.string().nullable().exactOptional(),
})

export type ImageSearchItemCreative = z.infer<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = z.strictObject({
  auto_corrections: AutoCorrectionsSchema.exactOptional(),
  images: z.array(ImageSearchItemCreativeSchema).nullable().exactOptional(),
  related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type CreativeImageSearchResults = z.infer<typeof CreativeImageSearchResultsSchema>

export const CreativeImageSortOrderSchema = z.enum([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeImageSortOrder = z.infer<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = z.enum([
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

export type CreativeImagesFieldValues = z.infer<typeof CreativeImagesFieldValuesSchema>

export const CreativeVideoSearchItemSchema = z.strictObject({
  allowed_use: AllowedUseSchema.exactOptional(),
  artist: z.string().nullable().exactOptional(),
  asset_family: z.string().nullable().exactOptional(),
  caption: z.string().nullable().exactOptional(),
  clip_length: z.string().nullable().exactOptional(),
  collection_code: z.string().nullable().exactOptional(),
  collection_id: z.int32().nullable().exactOptional(),
  collection_name: z.string().nullable().exactOptional(),
  color_type: z.string().nullable().exactOptional(),
  copyright: z.string().nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  display_sizes: z.array(VideoSearchItemDisplaySizeSchema).nullable().exactOptional(),
  download_product: z.string().nullable().exactOptional(),
  era: z.string().nullable().exactOptional(),
  event_ids: z.array(z.int32()).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  istock_licenses: z.array(IStockLicenseSchema).nullable().exactOptional(),
  keywords: z.array(KeywordSchema).nullable().exactOptional(),
  largest_downloads: z.array(DownloadSchema).nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  mastered_to: z.string().nullable().exactOptional(),
  originally_shot_on: z.string().nullable().exactOptional(),
  product_types: z.array(z.string()).nullable().exactOptional(),
  referral_destinations: z.array(ReferralDestinationSchema).nullable().exactOptional(),
  shot_speed: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type CreativeVideoSearchItem = z.infer<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = z.strictObject({
  auto_corrections: AutoCorrectionsSchema.exactOptional(),
  facets: SearchFacetsResponseSchema.exactOptional(),
  related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
  videos: z.array(CreativeVideoSearchItemSchema).nullable().exactOptional(),
})

export type CreativeVideoSearchResults = z.infer<typeof CreativeVideoSearchResultsSchema>

export const CreativeVideoSortOrderSchema = z.enum([
  'best_match',
  'most_popular',
  'newest',
  'random',
])

export type CreativeVideoSortOrder = z.infer<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = z.enum([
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

export type CreativeVideosFieldValues = z.infer<typeof CreativeVideosFieldValuesSchema>

export const CuratedSetSchema = z.strictObject({
  assets: z.array(z.string()).nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  date_last_updated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  hero_image_uri: z.string().nullable().exactOptional(),
  keywords: z.array(z.string()).nullable().exactOptional(),
  set_id: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type CuratedSet = z.infer<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = z.strictObject({
  first_name: z.string().nullable().exactOptional(),
  last_name: z.string().nullable().exactOptional(),
  middle_name: z.string().nullable().exactOptional(),
})

export type CustomerInfoResponse = z.infer<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = z.strictObject({
  dpi: z.int32().nullable().exactOptional(),
  height: z.int32().nullable().exactOptional(),
  width: z.int32().nullable().exactOptional(),
})

export type Dimensions = z.infer<typeof DimensionsSchema>

export const DownloadDetailsSchema = z.strictObject({
  download_notes: z.string().nullable().exactOptional(),
  project_code: z.string().nullable().exactOptional(),
})

export type DownloadDetails = z.infer<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = z.enum(['eps', 'jpg'])

export type DownloadFileType = z.infer<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = z.strictObject({
  is_note_required: z.boolean().exactOptional(),
  is_project_code_required: z.boolean().exactOptional(),
  project_codes: z.array(z.string()).nullable().exactOptional(),
})

export type DownloadRequirements = z.infer<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = z.enum(['photography', 'illustration', 'vector'])

export type EditorialGraphicalStyle = z.infer<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = z.enum([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialImageSearchFacetsFields = z.infer<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = z.strictObject({ id: z.int32().exactOptional() })

export type EditorialSource = z.infer<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = z.strictObject({
  allowed_use: AllowedUseSchema.exactOptional(),
  alternative_ids: z.record(z.string(), z.string()).nullable().exactOptional(),
  artist: z.string().nullable().exactOptional(),
  asset_family: z.string().nullable().exactOptional(),
  call_for_image: z.boolean().exactOptional(),
  caption: z.string().nullable().exactOptional(),
  collection_code: z.string().nullable().exactOptional(),
  collection_id: z.int32().nullable().exactOptional(),
  collection_name: z.string().nullable().exactOptional(),
  color_type: z.string().nullable().exactOptional(),
  copyright: z.string().nullable().exactOptional(),
  date_camera_shot: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  display_sizes: z.array(ImageSearchItemDisplaySizeSchema).nullable().exactOptional(),
  download_product: z.string().nullable().exactOptional(),
  editorial_segments: z.array(z.string()).nullable().exactOptional(),
  editorial_source: EditorialSourceSchema.exactOptional(),
  event_ids: z.array(z.int32()).nullable().exactOptional(),
  graphical_style: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  keywords: z.array(KeywordSchema).nullable().exactOptional(),
  largest_downloads: z.array(DownloadSchema).nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  max_dimensions: MaxDimensionsSchema.exactOptional(),
  orientation: z.string().nullable().exactOptional(),
  people: z.array(z.string()).nullable().exactOptional(),
  product_types: z.array(z.string()).nullable().exactOptional(),
  quality_rank: z.int32().exactOptional(),
  referral_destinations: z.array(ReferralDestinationSchema).nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  uri_oembed: z.string().nullable().exactOptional(),
})

export type ImageSearchItemEditorial = z.infer<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = z.strictObject({
  images: z.array(ImageSearchItemEditorialSchema).nullable().exactOptional(),
  related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type EditorialImageSearchResults = z.infer<typeof EditorialImageSearchResultsSchema>

export const EditorialImagesFieldValuesSchema = z.enum([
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

export type EditorialImagesFieldValues = z.infer<typeof EditorialImagesFieldValuesSchema>

export const EditorialSegmentContractSchema = z.enum([
  'archival',
  'entertainment',
  'news',
  'publicity',
  'royalty',
  'sport',
])

export type EditorialSegmentContract = z.infer<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = z.enum([
  'artists',
  'events',
  'locations',
  'specific_people',
])

export type EditorialVideoSearchFacetsFields = z.infer<
  typeof EditorialVideoSearchFacetsFieldsSchema
>

export const EditorialVideoSearchItemSchema = z.strictObject({
  allowed_use: AllowedUseSchema.exactOptional(),
  artist: z.string().nullable().exactOptional(),
  asset_family: z.string().nullable().exactOptional(),
  caption: z.string().nullable().exactOptional(),
  clip_length: z.string().nullable().exactOptional(),
  collection_code: z.string().nullable().exactOptional(),
  collection_id: z.int32().nullable().exactOptional(),
  collection_name: z.string().nullable().exactOptional(),
  color_type: z.string().nullable().exactOptional(),
  copyright: z.string().nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  display_sizes: z.array(VideoSearchItemDisplaySizeSchema).nullable().exactOptional(),
  download_product: z.string().nullable().exactOptional(),
  era: z.string().nullable().exactOptional(),
  event_ids: z.array(z.int32()).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  istock_licenses: z.array(IStockLicenseSchema).nullable().exactOptional(),
  keywords: z.array(KeywordSchema).nullable().exactOptional(),
  largest_downloads: z.array(DownloadSchema).nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  mastered_to: z.string().nullable().exactOptional(),
  originally_shot_on: z.string().nullable().exactOptional(),
  product_types: z.array(z.string()).nullable().exactOptional(),
  referral_destinations: z.array(ReferralDestinationSchema).nullable().exactOptional(),
  shot_speed: z.string().nullable().exactOptional(),
  source: z.string().nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
})

export type EditorialVideoSearchItem = z.infer<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = z.strictObject({
  facets: SearchFacetsResponseSchema.exactOptional(),
  related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
  videos: z.array(EditorialVideoSearchItemSchema).nullable().exactOptional(),
})

export type EditorialVideoSearchResults = z.infer<typeof EditorialVideoSearchResultsSchema>

export const EditorialVideoTypeSchema = z.enum(['raw', 'produced'])

export type EditorialVideoType = z.infer<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = z.enum([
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

export type EditorialVideosFieldValues = z.infer<typeof EditorialVideosFieldValuesSchema>

export const EthnicityFilterTypeSchema = z.enum([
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

export type EthnicityFilterType = z.infer<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = z.strictObject({
  is_watermarked: z.boolean().exactOptional(),
  name: z.string().nullable().exactOptional(),
  uri: z.string().nullable().exactOptional(),
})

export type HeroImageDisplaySize = z.infer<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = z.strictObject({
  display_sizes: z.array(HeroImageDisplaySizeSchema).nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
})

export type HeroImage = z.infer<typeof HeroImageSchema>

export const LocationEventSchema = z.strictObject({
  city: z.string().nullable().exactOptional(),
  country: z.string().nullable().exactOptional(),
  state_province: z.string().nullable().exactOptional(),
  venue: z.string().nullable().exactOptional(),
})

export type LocationEvent = z.infer<typeof LocationEventSchema>

export const EventSchema = z.strictObject({
  child_event_count: z.int32().exactOptional(),
  editorial_segments: z.array(z.string()).nullable().exactOptional(),
  hero_image: HeroImageSchema.exactOptional(),
  id: z.int32().exactOptional(),
  image_count: z.int32().exactOptional(),
  location: LocationEventSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type Event = z.infer<typeof EventSchema>

export const EventDetailFieldValuesSchema = z.enum([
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

export type EventDetailFieldValues = z.infer<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = z.enum([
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

export type EventFieldValues = z.infer<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = z.enum(['newest', 'oldest'])

export type EventSearchSortOrder = z.infer<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = z.strictObject({
  events: z.array(EventSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type EventsSearchResult = z.infer<typeof EventsSearchResultSchema>

export const UserSchema = z.strictObject({
  first_name: z.string().nullable().exactOptional(),
  last_name: z.string().nullable().exactOptional(),
  middle_name: z.string().nullable().exactOptional(),
  username: z.string().nullable().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const HistoricalDownloadSchema = z.strictObject({
  agreement_name: z.string().nullable().exactOptional(),
  asset_type: z.string().nullable().exactOptional(),
  date_downloaded: z.iso.datetime({ offset: true }).exactOptional(),
  dimensions: DimensionsSchema.exactOptional(),
  download_details: DownloadDetailsSchema.exactOptional(),
  download_source: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  product_id: z.int32().exactOptional(),
  product_type: z.string().nullable().exactOptional(),
  size_name: z.string().nullable().exactOptional(),
  thumb_uri: z.string().nullable().exactOptional(),
  user: UserSchema.exactOptional(),
})

export type HistoricalDownload = z.infer<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = z.strictObject({
  downloads: z.array(HistoricalDownloadSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type GetDownloadsResponse = z.infer<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = z.strictObject({
  asset_send_events: z.array(AssetEventSchema).nullable().exactOptional(),
  last_offset: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type GetSendEventsResponse = z.infer<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = z.enum(['fine_art', 'illustration', 'photography', 'vector'])

export type GraphicalStyle = z.infer<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = z.enum(['include', 'exclude'])

export type GraphicalStylesFilterType = z.infer<typeof GraphicalStylesFilterTypeSchema>

export const ImageDetailFieldValuesSchema = z.enum([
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

export type ImageDetailFieldValues = z.infer<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = z.enum([
  'horizontal',
  'vertical',
  'square',
  'panoramic_horizontal',
  'panoramic_vertical',
])

export type ImageOrientationRequest = z.infer<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = z.strictObject({
  allowed_use: AllowedUseSchema.exactOptional(),
  alternative_ids: z.record(z.string(), z.string()).nullable().exactOptional(),
  artist: z.string().nullable().exactOptional(),
  asset_family: z.string().nullable().exactOptional(),
  call_for_image: z.boolean().exactOptional(),
  caption: z.string().nullable().exactOptional(),
  collection_code: z.string().nullable().exactOptional(),
  collection_id: z.int32().nullable().exactOptional(),
  collection_name: z.string().nullable().exactOptional(),
  color_type: z.string().nullable().exactOptional(),
  copyright: z.string().nullable().exactOptional(),
  date_camera_shot: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  display_sizes: z.array(ImageSearchItemDisplaySizeSchema).nullable().exactOptional(),
  download_product: z.string().nullable().exactOptional(),
  editorial_segments: z.array(z.string()).nullable().exactOptional(),
  event_ids: z.array(z.int32()).nullable().exactOptional(),
  graphical_style: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  istock_licenses: z.array(IStockLicenseSchema).nullable().exactOptional(),
  keywords: z.array(KeywordSchema).nullable().exactOptional(),
  largest_downloads: z.array(DownloadSchema).nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  max_dimensions: MaxDimensionsSchema.exactOptional(),
  orientation: z.string().nullable().exactOptional(),
  people: z.array(z.string()).nullable().exactOptional(),
  product_types: z.array(z.string()).nullable().exactOptional(),
  quality_rank: z.int32().exactOptional(),
  referral_destinations: z.array(ReferralDestinationSchema).nullable().exactOptional(),
  title: z.string().nullable().exactOptional(),
  uri_oembed: z.string().nullable().exactOptional(),
})

export type ImageSearchItem = z.infer<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = z.strictObject({
  images: z.array(ImageSearchItemSchema).nullable().exactOptional(),
  related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type ImageSearchItemSearchResults = z.infer<typeof ImageSearchItemSearchResultsSchema>

export const ImageTechniquesFilterTypeSchema = z.enum([
  'realtime',
  'time_lapse',
  'slow_motion',
  'color',
  'black_and_white',
  'animation',
  'selective_focus',
])

export type ImageTechniquesFilterType = z.infer<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = z.strictObject({
  images: z.any().nullable().exactOptional(),
  images_not_found: z.array(z.string()).nullable().exactOptional(),
})

export type ImagesDetailResults = z.infer<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = z.enum([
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

export type ImagesFieldValues = z.infer<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = z.enum(['rightsmanaged', 'royaltyfree'])

export type LicenseModelImageRequest = z.infer<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = z.enum(['rightsready', 'royaltyfree'])

export type LicenseModelVideoRequest = z.infer<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = z.enum([
  'Trace',
  'Debug',
  'Information',
  'Warning',
  'Error',
  'Critical',
  'None',
])

export type LogLevel = z.infer<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = z.strictObject({
  ExceptionMessage: z.string().nullable().exactOptional(),
  LogLevel: LogLevelSchema.exactOptional(),
  Message: z.string().nullable().exactOptional(),
  Time: z.iso.datetime({ offset: true }).exactOptional(),
})

export type MemcachedLogEntry = z.infer<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = z.enum(['none', 'one', 'two', 'group'])

export type NumberOfPeopleFilterType = z.infer<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = z.strictObject({
  licensee_name: z.string().nullable().exactOptional(),
  ordered_by: z.string().nullable().exactOptional(),
  project_title: z.string().nullable().exactOptional(),
  purchase_order_number: z.string().nullable().exactOptional(),
})

export type OrderNotes = z.infer<typeof OrderNotesSchema>

export const OrderDetailSchema = z.strictObject({
  assets: z.array(AssetIdFromOrderSchema).nullable().exactOptional(),
  end_client: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  invoice_number: z.string().nullable().exactOptional(),
  notes: OrderNotesSchema.exactOptional(),
  order_date: z.iso.datetime({ offset: true }).exactOptional(),
})

export type OrderDetail = z.infer<typeof OrderDetailSchema>

export const OverageDetailsSchema = z.strictObject({
  count: z.int32().nullable().exactOptional(),
  limit: z.int32().nullable().exactOptional(),
  overages_reached: z.boolean().nullable().exactOptional(),
  remaining: z.int32().nullable().exactOptional(),
})

export type OverageDetails = z.infer<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = z.strictObject({
  download_notes: z.string().nullable().exactOptional(),
  project_code: z.string().nullable().exactOptional(),
})

export type PremiumAccessDownloadData = z.infer<typeof PremiumAccessDownloadDataSchema>

export const PreviousAssetPurchaseSchema = z.strictObject({
  asset_id: z.string().nullable().exactOptional(),
  asset_type: z.string().nullable().exactOptional(),
  date_purchased: z.iso.datetime({ offset: true }).exactOptional(),
  download_uri: z.string().nullable().exactOptional(),
  file_size_in_bytes: z.string().nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  order_id: z.string().nullable().exactOptional(),
  purchased_by: z.string().nullable().exactOptional(),
  size_name: z.string().nullable().exactOptional(),
  thumb_uri: z.string().nullable().exactOptional(),
})

export type PreviousAssetPurchase = z.infer<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = z.strictObject({
  previous_purchases: z.array(PreviousAssetPurchaseSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type PreviousAssetPurchases = z.infer<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = z.strictObject({
  date_purchased: z.iso.datetime({ offset: true }).exactOptional(),
  image_id: z.string().nullable().exactOptional(),
  license_model: z.string().nullable().exactOptional(),
  order_id: z.string().nullable().exactOptional(),
  thumb_uri: z.string().nullable().exactOptional(),
})

export type PreviousPurchase = z.infer<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = z.strictObject({
  previous_purchases: z.array(PreviousPurchaseSchema).nullable().exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type PreviousPurchases = z.infer<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = z.enum(['active', 'inactive'])

export type ProductStatus = z.infer<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = z.enum([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeResponse = z.infer<typeof ProductTypeResponseSchema>

export const ProductSchema = z.strictObject({
  agreement_name: z.string().nullable().exactOptional(),
  application_website: z.string().nullable().exactOptional(),
  credits_remaining: z.int32().nullable().exactOptional(),
  download_limit: z.int32().nullable().exactOptional(),
  download_limit_duration: z.string().nullable().exactOptional(),
  download_limit_reset_utc_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  download_requirements: DownloadRequirementsSchema.exactOptional(),
  downloads_remaining: z.int32().nullable().exactOptional(),
  expiration_utc_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  id: z.int32().exactOptional(),
  imagepack_resolution: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  overage: OverageDetailsSchema.exactOptional(),
  status: ProductStatusSchema.exactOptional(),
  team_credits: z.int32().nullable().exactOptional(),
  type: ProductTypeResponseSchema.exactOptional(),
})

export type Product = z.infer<typeof ProductSchema>

export const ProductFieldValuesSchema = z.literal('download_requirements')

export type ProductFieldValues = z.infer<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = z.enum(['all', 'active', 'inactive'])

export type ProductStatusRequest = z.infer<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = z.enum([
  'easyaccess',
  'editorialsubscription',
  'imagepack',
  'premiumaccess',
  'royaltyfreesubscription',
  'creditpack',
])

export type ProductTypeForDownloads = z.infer<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = z.strictObject({
  products: z.array(ProductSchema).nullable().exactOptional(),
})

export type ProductsResult = z.infer<typeof ProductsResultSchema>

export const ReleaseStatusSchema = z.enum(['release_not_important', 'fully_released'])

export type ReleaseStatus = z.infer<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = z.strictObject({
  auto_corrections: AutoCorrectionsSchema.exactOptional(),
  facets: SearchFacetsResponseSchema.exactOptional(),
  image_fingerprint: z.string().nullable().exactOptional(),
  images: z.any().nullable().exactOptional(),
  related_searches: z
    .array(RelatedSearchSchema)
    .nullable()
    .meta({ deprecated: true })
    .exactOptional(),
  result_count: z.int32().exactOptional(),
})

export type SearchByImageResourceResults = z.infer<typeof SearchByImageResourceResultsSchema>

export const SearchFileTypeSchema = z.enum(['eps', 'jpg'])

export type SearchFileType = z.infer<typeof SearchFileTypeSchema>

export const SelfResultSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type SelfResult = z.infer<typeof SelfResultSchema>

export const SortOrderSchema = z.enum(['best_match', 'most_popular', 'newest', 'oldest', 'random'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const TeeShirtSizeSchema = z.enum([
  'x_small',
  'small',
  'medium',
  'large',
  'x_large',
  'xx_large',
  'vector',
])

export type TeeShirtSize = z.infer<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = z.strictObject({
  country_code: z.string().nullable().exactOptional(),
  description: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type TerritoryRestriction = z.infer<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = z.enum([
  '16:9',
  '9:16',
  '3:4',
  '4:3',
  '4:5',
  '2:1',
  '17:9',
  '9:17',
])

export type VideoAspectRatioFilterType = z.infer<typeof VideoAspectRatioFilterTypeSchema>

export const VideoDetailFieldValuesSchema = z.enum([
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

export type VideoDetailFieldValues = z.infer<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = z.enum(['sd', 'hd', '4k', 'hd_web'])

export type VideoFormatsRequest = z.infer<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = z.enum([
  '23.98',
  '24',
  '25',
  '29.97',
  '30',
  '50',
  '59.94',
  '60',
])

export type VideoFrameRates = z.infer<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = z.enum(['horizontal', 'vertical'])

export type VideoOrientationRequest = z.infer<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = z.enum([
  'lockdown',
  'panning',
  'tracking_shot',
  'aerial_view',
  'high_angle_view',
  'low_angle_view',
  'tilt',
  'point_of_view',
])

export type ViewpointsFilterType = z.infer<typeof ViewpointsFilterTypeSchema>

export const AssetUsageSchema = z
  .strictObject({
    asset_id: z
      .string()
      .nullable()
      .meta({ description: 'Specifies the Id of the asset that was used.' })
      .exactOptional(),
    quantity: z
      .int32()
      .meta({ description: 'Specifies the number of times the asset was used.' })
      .exactOptional(),
    usage_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the id, usage Quantity, and date of when an asset was used.' })

export type AssetUsage = z.infer<typeof AssetUsageSchema>

export const ReportUsageBatchRequestSchema = z
  .strictObject({
    asset_usages: z
      .array(AssetUsageSchema)
      .nullable()
      .meta({
        description:
          'Identifies the list of asset id, usage count and date of usage combinations to record.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the request information for the Batch Usages endpoint.' })

export type ReportUsageBatchRequest = z.infer<typeof ReportUsageBatchRequestSchema>

export const ReportUsageBatchResponseSchema = z
  .strictObject({
    invalid_assets: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
      })
      .exactOptional(),
    total_asset_usages_processed: z
      .int32()
      .nullable()
      .meta({
        description: 'Specifies the number of asset usage records that were successfully recorded.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the response from the Batch Usages endpoint.' })

export type ReportUsageBatchResponse = z.infer<typeof ReportUsageBatchResponseSchema>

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
  query: z.object({
    phrase: z
      .string()
      .nullable()
      .meta({ description: 'Search images using a search phrase.' })
      .exactOptional(),
    style: AffiliateSearchStyleSchema.exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: AffiliateImageSearchResponseSchema,
})

export const getV3AffiliatesSearchVideosHandler = defineHandler({
  query: z.object({ phrase: z.string().nullable().exactOptional() }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: AffiliateVideoSearchResponseSchema,
})

export const getV3ArtistsImagesHandler = defineHandler({
  query: z.object({
    artist_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of artist for desired images' })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ArtistsImageSearchFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default page is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .meta({
        description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3ArtistsVideosHandler = defineHandler({
  query: z.object({
    artist_name: z
      .string()
      .nullable()
      .meta({ description: 'Name of artist for desired images' })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ArtistsVideoSearchFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              'Comma separated list of fields. Allows restricting which fields are returned. If no fields are selected, the summary_set of fields are returned.',
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default page is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .meta({
        description: 'Specifies page size. Default page_size is 10, maximum page_size is 100.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const putV3AssetChangesChangeSetsHandler = defineHandler({
  query: z.object({
    channel_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Specifies the id of the channel for the asset data. Valid channel ids can be found in the results of the Get Partner Channel query.',
      })
      .exactOptional(),
    batch_size: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Specifies the number of assets to return. The default is 2200; maximum is 2200.',
          }),
      )
      .exactOptional(),
  }),
  response: AssetChangesSchema,
})

export const deleteV3AssetChangesChangeSetsChangeSetIdHandler = defineHandler({
  param: z.object({
    'change-set-id': z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({
        description:
          'Specify the change-set-id associated with a transaction resource whose receipt you want to confirm.',
      }),
  }),
})

export const getV3AssetChangesChannelsHandler = defineHandler({ response: z.array(ChannelSchema) })

export const postV3AssetLicensingAssetIdHandler = defineHandler({
  param: z.object({
    assetId: z
      .string()
      .nullable()
      .meta({ description: 'Getty Images assetId - examples 520621493, 112301284' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  json: AcquireAssetLicensesRequestSchema,
  response: AssetLicensingResponseSchema,
})

export const getV3AssetManagementAssetsSendEventsHandler = defineHandler({
  query: z.object({
    last_offset: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Specifies a date/time (with timezone information) for continuing retrieval of events.\r\nEvents occuring _after_ the `last_offset` value provided will be returned.',
      })
      .exactOptional(),
    event_count: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Specifies the number of events to return. Default is 50, maximum value is 100.',
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: GetSendEventsResponseSchema,
})

export const getV3BoardsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Request results starting at a page number (default is 1).' })
      .exactOptional(),
    board_relationship: BoardRelationshipSchema.exactOptional(),
    sort_order: BoardSortOrderSchema.exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Request number of boards to return in each page. (default is 30).' })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: BoardListSchema,
})

export const postV3BoardsHandler = defineHandler({
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  json: BoardInfoSchema,
  response: BoardCreatedSchema,
})

export const getV3BoardsBoardIdHandler = defineHandler({
  param: z.object({
    board_id: z.string().nullable().meta({ description: 'Retrieve details for a specific board.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: BoardDetailSchema,
})

export const putV3BoardsBoardIdHandler = defineHandler({
  param: z.object({
    board_id: z.string().nullable().meta({ description: 'Specify the board to update.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  json: BoardInfoSchema,
})

export const deleteV3BoardsBoardIdHandler = defineHandler({
  param: z.object({
    board_id: z.string().nullable().meta({ description: 'Specify the board to delete.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const putV3BoardsBoardIdAssetsHandler = defineHandler({
  param: z.object({
    board_id: z.string().nullable().meta({ description: 'Specify the board to add assets to.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  json: z
    .array(BoardAssetSchema)
    .nullable()
    .meta({ description: 'List assets to add to the board.' }),
  response: AddBoardAssetsResultSchema,
})

export const deleteV3BoardsBoardIdAssetsHandler = defineHandler({
  param: z.object({
    board_id: z
      .string()
      .nullable()
      .meta({ description: 'Specify the board to remove assets from.' }),
  }),
  query: z.object({
    asset_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'List the assets to be removed from the board.' }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const putV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: z.object({
    board_id: z.string().nullable().meta({ description: 'Specify the board to add an asset to.' }),
    asset_id: z
      .string()
      .nullable()
      .meta({
        description:
          "Specify the asset to add to the board. If it is already in the board's asset collection, no action is taken.",
      }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const deleteV3BoardsBoardIdAssetsAssetIdHandler = defineHandler({
  param: z.object({
    board_id: z
      .string()
      .nullable()
      .meta({ description: 'Specify the board to remove an asset from.' }),
    asset_id: z
      .string()
      .nullable()
      .meta({ description: 'Specify the asset to remove from the board.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3BoardsBoardIdCommentsHandler = defineHandler({
  param: z.object({
    board_id: z
      .string()
      .nullable()
      .meta({ description: 'Specify the board to retrieve comments from.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: CommentsListSchema,
})

export const postV3BoardsBoardIdCommentsHandler = defineHandler({
  param: z.object({
    board_id: z.string().nullable().meta({ description: 'Specify the board to add a comment to.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  json: CommentRequestSchema,
  response: CommentCreatedSchema,
})

export const deleteV3BoardsBoardIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    board_id: z
      .string()
      .nullable()
      .meta({ description: 'Specify the board containing the comment to delete.' }),
    comment_id: z.string().nullable().meta({ description: 'Specify the comment to delete.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3CollectionsHandler = defineHandler({
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: CollectionsListSchema,
})

export const getV3CountriesHandler = defineHandler({
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: CountriesListSchema,
})

export const getV3CustomersCurrentHandler = defineHandler({
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: CustomerInfoResponseSchema,
})

export const getV3DownloadsHandler = defineHandler({
  query: z.object({
    date_from: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If specified, selects assets downloaded on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD). \r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is 30 days prior to date_to',
      })
      .exactOptional(),
    date_to: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If specified, selects assets downloaded on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD)\r\nAny hour, minute, second values in the request are not used, unless useTimePart parameter is included.\r\nDate/times in the response are UTC. Default is current date or 30 days after specified start date, whichever one is earlier.',
      })
      .exactOptional(),
    use_time: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'If specified, time values provided with date_to or date_from will be used. Time values should be appended to the date value in ISO 8601 format\r\ni.e.: 2019-09-19T19:30:37 or 2019-09-19 19:30:37.  Time zone can be specified as optional.\r\nDefault value is false',
      })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
      .exactOptional(),
    product_type: ProductTypeForDownloadsSchema.exactOptional(),
    company_downloads: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'If specified, returns the list of previously downloaded images for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: GetDownloadsResponseSchema,
})

export const postV3DownloadsImagesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .nullable()
      .meta({
        description:
          '<remarks>\r\n                    Id of image to download.\r\n                </remarks>',
      }),
  }),
  query: z.object({
    auto_download: z
      .stringbool()
      .default(true)
      .meta({
        description:
          '<remarks>\r\n                    Specifies whether to auto-download the image. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the image.\r\n                    If false is specified, the download URI will be returned in the response message. Default is true.\r\n                </remarks>',
      })
      .exactOptional(),
    file_type: DownloadFileTypeSchema.exactOptional(),
    height: z
      .string()
      .nullable()
      .meta({
        description:
          '<remarks>\r\n                    Specifies the pixel height of the particular image to download.\r\n                    Available heights can be found in the images/{ids} response for the specific image.\r\n                    If left blank, it will return the largest available size.\r\n                </remarks>',
      })
      .exactOptional(),
    product_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
          }),
      )
      .exactOptional(),
    product_type: ProductTypeForDownloadsSchema.exactOptional(),
    use_team_credits: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .default(false)
          .meta({
            description:
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  json: PremiumAccessDownloadDataSchema,
})

export const postV3DownloadsVideosIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .nullable()
      .meta({
        description:
          '<remarks>\r\n                    Id of video to download.\r\n                </remarks>',
      }),
  }),
  query: z.object({
    auto_download: z
      .stringbool()
      .default(false)
      .meta({
        description:
          '<remarks>\r\n                    Specifies whether to auto-download the video. If true is specified, a 303 SeeOther status is returned with a\r\n                    Location header set to the location of the video.\r\n                    If false is specified, the download URI will be returned in the response message. Default is false.\r\n                </remarks>',
      })
      .exactOptional(),
    size: z
      .string()
      .nullable()
      .meta({ description: 'Specifies the size to be downloaded.' })
      .exactOptional(),
    product_id: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              '<remarks>\r\n                    Identifier of the instance for the selected product offering type.\r\n                </remarks>',
          }),
      )
      .exactOptional(),
    product_type: ProductTypeForDownloadsSchema.exactOptional(),
    use_team_credits: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Specifies whether to download the image with iStock Team Credits. Only applicable to iStock API keys authenticated with a user that has Team Credits. Blank is the same as False.',
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  json: PremiumAccessDownloadDataSchema,
})

export const getV3EventsHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({ description: 'A comma separated list of event ids.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventDetailFieldValuesSchema),
          )
          .nullable()
          .meta({ description: 'A comma separated list of fields to return in the response.' }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3EventsIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'An event id.' }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventDetailFieldValuesSchema),
          )
          .nullable()
          .meta({ description: 'A comma separated list of fields to return in the response.' }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3ImagesHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Specifies one or more image ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
          }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageDetailFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: ImagesDetailResultsSchema,
})

export const getV3ImagesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .nullable()
      .meta({
        description: 'An image id. For more than one image please use the /v3/images endpoint.',
      }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageDetailFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: ImagesDetailResultsSchema,
})

export const getV3ImagesIdDownloadhistoryHandler = defineHandler({
  param: z.object({ id: z.string().nullable().meta({ description: 'An image id.' }) }),
  query: z.object({
    company_downloads: z
      .stringbool()
      .meta({
        description:
          'If specified, returns the list of previously downloaded images for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: AssetDownloadHistoryResultsSchema,
})

export const getV3ImagesIdSameSeriesHandler = defineHandler({
  param: z.object({
    id: z.string().nullable().meta({ description: 'Identifies an existing image' }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImagesFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: ImageSearchItemSearchResultsSchema,
})

export const getV3ImagesIdSimilarHandler = defineHandler({
  param: z.object({
    id: z.string().nullable().meta({ description: 'Identifies an existing image' }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImagesFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: ImageSearchItemSearchResultsSchema,
})

export const getV3OrdersIdHandler = defineHandler({
  param: z.object({
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'An order id.' }),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: OrderDetailSchema,
})

export const getV3ProductsHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              'Comma separated list of fields. Allows product download requirements to be returned.',
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: ProductsResultSchema,
})

export const getV3PurchasedAssetsHandler = defineHandler({
  query: z.object({
    date_to: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If specified, retrieves previous purchases on or before this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
      })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(75)
      .meta({ description: 'Specifies page size. Default is 75, maximum page_size is 100.' })
      .exactOptional(),
    date_from: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If specified, retrieves previous purchases on or after this date. Dates should be submitted in ISO 8601 format (i.e., YYYY-MM-DD).',
      })
      .exactOptional(),
    company_purchases: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'If specified, returns the list of previously purchased assets for all users in your company. Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: PreviousAssetPurchasesSchema,
})

export const putV3SearchByImageUploadsFileNameHandler = defineHandler({
  param: z.object({ 'file-name': z.string().nullable().meta({ description: '' }) }),
})

export const getV3SearchEventsHandler = defineHandler({
  query: z.object({
    editorial_segment: EditorialSegmentContractSchema.exactOptional(),
    date_from: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Filters to events that start on or after this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
      })
      .exactOptional(),
    date_to: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Filters to events that start on or before this date. Use ISO 8601 format (e.g., 1999-12-31). Defaults to UTC unless otherwise specified.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventFieldValuesSchema),
          )
          .nullable()
          .meta({
            description: "Specifies fields to return. Default set is 'id','name','start_date'.",
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({
        description: 'Request results starting at a page number (default is 1, maximum is 50).',
      })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({
        description:
          'Request number of events to return in each page. Default is 30, maximum page_size is 100.',
      })
      .exactOptional(),
    phrase: z
      .string()
      .nullable()
      .default('')
      .meta({ description: 'Filters to events related to this phrase' })
      .exactOptional(),
    sort_order: EventSearchSortOrderSchema.exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: EventsSearchResultSchema,
})

export const getV3SearchImagesHandler = defineHandler({
  query: z.object({
    age_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgeOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on the age of individuals in an image.' }),
      )
      .exactOptional(),
    artists: z
      .string()
      .nullable()
      .meta({
        description:
          'Search for images by specific artists (free-text, comma-separated list of artists).',
      })
      .exactOptional(),
    collection_codes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
          }),
      )
      .exactOptional(),
    collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({
        description:
          'Filter based on predominant color in an image. Use 6 character hexidecimal format (e.g., #002244). Note: when specified, results will not contain editorial images.',
      })
      .exactOptional(),
    compositions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CompositionsFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on image composition.' }),
      )
      .exactOptional(),
    download_product: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      })
      .exactOptional(),
    embed_content_only: z
      .stringbool()
      .default(false)
      .meta({ description: 'Restrict search results to embeddable images. The default is false.' })
      .exactOptional(),
    event_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({ description: 'Filter based on specific events' }),
      )
      .exactOptional(),
    ethnicity: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EthnicityFilterTypeSchema),
          )
          .nullable()
          .meta({
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          }),
      )
      .exactOptional(),
    exclude_nudity: z
      .stringbool()
      .default(false)
      .meta({ description: 'Excludes images containing nudity. The default is false.' })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImagesFieldValuesSchema),
          )
          .nullable()
          .meta({ description: "Specifies fields to return. Defaults to 'summary_set'." }),
      )
      .exactOptional(),
    file_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SearchFileTypeSchema),
          )
          .nullable()
          .meta({ description: 'Return only images having a specific file type.' }),
      )
      .exactOptional(),
    graphical_styles: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GraphicalStyleSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on graphical style of the image.' }),
      )
      .exactOptional(),
    graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
    include_related_searches: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
      })
      .exactOptional(),
    keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    minimum_size: TeeShirtSizeSchema.exactOptional(),
    number_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NumberOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on the number of people in the image.' }),
      )
      .exactOptional(),
    orientations: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageOrientationRequestSchema),
          )
          .nullable()
          .meta({ description: 'Return only images with selected aspect ratios.' }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Request results starting at a page number (default is 1).' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      })
      .exactOptional(),
    phrase: z
      .string()
      .nullable()
      .meta({ description: 'Search images using a search phrase.' })
      .exactOptional(),
    sort_order: BlendedImageSortOrderSchema.exactOptional(),
    specific_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Return only images associated with specific people (using a comma-delimited list).',
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: ImageSearchItemSearchResultsSchema,
})

export const getV3SearchImagesCreativeHandler = defineHandler({
  query: z.object({
    age_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgeOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on the age of individuals in an image.' }),
      )
      .exactOptional(),
    artists: z
      .string()
      .nullable()
      .meta({
        description:
          'Search for images by specific artists (free-text, comma-separated list of artists).',
      })
      .exactOptional(),
    collection_codes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Filter by collection codes (comma-separated list). Include or exclude based on collections_filter_type.',
          }),
      )
      .exactOptional(),
    collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
    color: z
      .string()
      .nullable()
      .meta({
        description:
          'Filter based on predominant color in an image. Use 6 character hexadecimal format (e.g., #002244).',
      })
      .exactOptional(),
    compositions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CompositionsFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on image composition.' }),
      )
      .exactOptional(),
    download_product: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      })
      .exactOptional(),
    embed_content_only: z
      .stringbool()
      .default(false)
      .meta({ description: 'Restrict search results to embeddable images. The default is false.' })
      .exactOptional(),
    ethnicity: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EthnicityFilterTypeSchema),
          )
          .nullable()
          .meta({
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          }),
      )
      .exactOptional(),
    exclude_keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    exclude_nudity: z
      .stringbool()
      .default(false)
      .meta({ description: 'Excludes images containing nudity. The default is false.' })
      .exactOptional(),
    exclude_editorial_use_only: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
          }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeImagesFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          }),
      )
      .exactOptional(),
    file_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SearchFileTypeSchema),
          )
          .nullable()
          .meta({ description: 'Return only images having a specific file type.' }),
      )
      .exactOptional(),
    graphical_styles: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GraphicalStyleSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on graphical style of the image.' }),
      )
      .exactOptional(),
    graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
    include_related_searches: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
      })
      .exactOptional(),
    keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    minimum_size: TeeShirtSizeSchema.exactOptional(),
    number_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NumberOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on the number of people in the image.' }),
      )
      .exactOptional(),
    orientations: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageOrientationRequestSchema),
          )
          .nullable()
          .meta({ description: 'Return only images with selected aspect ratios.' }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Request results starting at a page number (default is 1).' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      })
      .exactOptional(),
    phrase: z
      .string()
      .nullable()
      .default('')
      .meta({ description: 'Search images using a search phrase.' })
      .exactOptional(),
    safe_search: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
      })
      .exactOptional(),
    sort_order: CreativeImageSortOrderSchema.exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreateImageSearchFacetsFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          }),
      )
      .exactOptional(),
    include_facets: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          }),
      )
      .exactOptional(),
    facet_max_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(300)
      .meta({
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: CreativeImageSearchResultsSchema,
})

export const getV3SearchImagesCreativeByImageHandler = defineHandler({
  query: z.object({
    asset_id: z
      .string()
      .nullable()
      .meta({ description: 'Specifies the Getty image id to use in the search.' })
      .exactOptional(),
    exclude_editorial_use_only: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Exclude images that are only available for editorial (non-commercial) use. Default value is false.',
          }),
      )
      .exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreateImageSearchFacetsFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
          }),
      )
      .exactOptional(),
    facet_max_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(300)
      .meta({
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeImagesFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          }),
      )
      .exactOptional(),
    image_url: z
      .string()
      .nullable()
      .meta({ description: 'Specifies the location of the image to use in the search.' })
      .exactOptional(),
    include_facets: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Request results starting at a page number (default is 1).' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      })
      .exactOptional(),
    product_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: SearchByImageResourceResultsSchema,
})

export const getV3SearchImagesEditorialHandler = defineHandler({
  query: z.object({
    age_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgeOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on the age of individuals in an image.' }),
      )
      .exactOptional(),
    artists: z
      .string()
      .nullable()
      .meta({
        description:
          'Search for images by specific artists (free-text, comma-separated list of artists).',
      })
      .exactOptional(),
    collection_codes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Filter by collections (comma-separated list of collection codes). Include or exclude based on collections_filter_type.',
          }),
      )
      .exactOptional(),
    collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
    compositions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CompositionsFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on image composition.' }),
      )
      .exactOptional(),
    date_from: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Return only images that are created on or after this date. Use ISO 8601 format (e.g., 1999-12-31).',
      })
      .exactOptional(),
    date_to: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Return only images that are created on or before this date. Use ISO 8601 format (e.g., 1999-12-31).',
      })
      .exactOptional(),
    download_product: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      })
      .exactOptional(),
    editorial_segments: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EditorialSegmentContractSchema),
          )
          .nullable()
          .meta({ description: 'Return only events with a matching editorial segment.' }),
      )
      .exactOptional(),
    embed_content_only: z
      .stringbool()
      .default(false)
      .meta({ description: 'Restrict search results to embeddable images. The default is false.' })
      .exactOptional(),
    ethnicity: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EthnicityFilterTypeSchema),
          )
          .nullable()
          .meta({
            description: 'Filter search results based on the ethnicity of individuals in an image.',
          }),
      )
      .exactOptional(),
    event_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({ description: 'Filter based on specific events' }),
      )
      .exactOptional(),
    exclude_keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only images not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also do not contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EditorialImagesFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes, height, and width returned by 'download_sizes' field are estimates.",
          }),
      )
      .exactOptional(),
    file_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SearchFileTypeSchema),
          )
          .nullable()
          .meta({ description: 'Return only images having a specific file type.' }),
      )
      .exactOptional(),
    graphical_styles: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EditorialGraphicalStyleSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on graphical style of the image.' }),
      )
      .exactOptional(),
    graphical_styles_filter_type: GraphicalStylesFilterTypeSchema.exactOptional(),
    include_related_searches: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
      })
      .exactOptional(),
    keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only images tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those images matching the query phrase which also contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    minimum_size: TeeShirtSizeSchema.exactOptional(),
    number_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NumberOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on the number of people in the image.' }),
      )
      .exactOptional(),
    orientations: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageOrientationRequestSchema),
          )
          .nullable()
          .meta({ description: 'Return only images with selected aspect ratios.' }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Request results starting at a page number (default is 1).' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      })
      .exactOptional(),
    phrase: z
      .string()
      .nullable()
      .meta({ description: 'Search images using a search phrase.' })
      .exactOptional(),
    sort_order: SortOrderSchema.exactOptional(),
    specific_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Return only images associated with specific people (using a comma-delimited list).',
          }),
      )
      .exactOptional(),
    minimum_quality_rank: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .nullable()
          .meta({
            description:
              'Filter search results based on minimum quality ranking. Possible values 1, 2, 3 with 1 being best.',
          }),
      )
      .exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EditorialImageSearchFacetsFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          }),
      )
      .exactOptional(),
    include_facets: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          }),
      )
      .exactOptional(),
    facet_max_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(300)
      .meta({
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: EditorialImageSearchResultsSchema,
})

export const getV3SearchVideosCreativeHandler = defineHandler({
  query: z.object({
    age_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgeOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({
            description: 'Provides filtering according to the age of individuals in a video.',
          }),
      )
      .exactOptional(),
    artists: z
      .string()
      .nullable()
      .meta({
        description:
          'Search for videos by specific artists (free-text, comma-separated list of artists).',
      })
      .exactOptional(),
    aspect_ratios: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoAspectRatioFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Search for videos by specific aspect ratios.' }),
      )
      .exactOptional(),
    collection_codes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Provides filtering by collection code.' }),
      )
      .exactOptional(),
    collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
    compositions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CompositionsFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on video composition.' }),
      )
      .exactOptional(),
    download_product: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      })
      .exactOptional(),
    exclude_nudity: z
      .stringbool()
      .default(false)
      .meta({ description: 'Excludes videos containing nudity. The default is false.' })
      .exactOptional(),
    exclude_editorial_use_only: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
          }),
      )
      .exactOptional(),
    exclude_keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only videos not tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also do not contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeVideosFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          }),
      )
      .exactOptional(),
    format_available: VideoFormatsRequestSchema.exactOptional(),
    frame_rates: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoFrameRatesSchema),
          )
          .nullable()
          .meta({ description: 'Provides filtering by video frame rate (frames/second).' }),
      )
      .exactOptional(),
    image_techniques: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTechniquesFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on image technique.' }),
      )
      .exactOptional(),
    include_related_searches: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
      })
      .exactOptional(),
    keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    license_models: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(LicenseModelVideoRequestSchema),
          )
          .nullable()
          .meta({ description: 'Specifies the video licensing model(s).' }),
      )
      .exactOptional(),
    orientations: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoOrientationRequestSchema),
          )
          .nullable()
          .meta({ description: 'Return only videos with selected orientations.' }),
      )
      .exactOptional(),
    min_clip_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .meta({ description: 'Provides filtering by minimum length of video clip, in seconds' })
      .exactOptional(),
    max_clip_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .meta({ description: 'Provides filtering by maximum length of video, in seconds' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
      .exactOptional(),
    phrase: z
      .string()
      .nullable()
      .default('')
      .meta({ description: 'Free-text search query.' })
      .exactOptional(),
    safe_search: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Setting safe_search to "true" excludes images containing nudity, death, profanity, drugs and alcohol, suggestive content, and graphic content from the result set. The default is false. Because this is a keyword-based filter, it\'s possible that a small number of unsafe images may not be caught by the filter. Please direct feedback to your Getty Images Account or API support representative.',
      })
      .exactOptional(),
    sort_order: CreativeVideoSortOrderSchema.exactOptional(),
    release_status: ReleaseStatusSchema.exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreateVideoSearchFacetsFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          }),
      )
      .exactOptional(),
    facet_max_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(300)
      .meta({
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
      })
      .exactOptional(),
    include_facets: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          }),
      )
      .exactOptional(),
    viewpoints: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ViewpointsFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on viewpoint.' }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: CreativeVideoSearchResultsSchema,
})

export const getV3SearchVideosCreativeByImageHandler = defineHandler({
  query: z.object({
    asset_id: z
      .string()
      .nullable()
      .meta({ description: 'Specifies the Getty video id to use in the search.' })
      .exactOptional(),
    exclude_editorial_use_only: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Exclude videos that are only available for editorial (non-commercial) use. Default value is false.',
          }),
      )
      .exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreateVideoSearchFacetsFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                    The include_facets parameter must be set to "true" for facets to be returned.',
          }),
      )
      .exactOptional(),
    facet_max_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(300)
      .meta({
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
      })
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreativeVideosFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          }),
      )
      .exactOptional(),
    image_url: z
      .string()
      .nullable()
      .meta({ description: 'Specifies the location of the image to use in the search.' })
      .exactOptional(),
    include_facets: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Request results starting at a page number (default is 1).' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({
        description:
          'Request number of images to return in each page. Default is 30, maximum page_size is 100.',
      })
      .exactOptional(),
    product_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Filter images to those from one of your product types. \r\n                    Allowed values are easyaccess, imagepack, premiumaccess and royaltyfreesubscription. \r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the product_types value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: CreativeVideoSearchResultsSchema,
})

export const getV3SearchVideosEditorialHandler = defineHandler({
  query: z.object({
    age_of_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgeOfPeopleFilterTypeSchema),
          )
          .nullable()
          .meta({
            description: 'Provides filtering according to the age of individuals in a video.',
          }),
      )
      .exactOptional(),
    artists: z
      .string()
      .nullable()
      .meta({
        description:
          'Search for videos by specific artists (free-text, comma-separated list of artists).',
      })
      .exactOptional(),
    aspect_ratios: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoAspectRatioFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Search for videos by specific aspect ratios.' }),
      )
      .exactOptional(),
    collection_codes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: 'Provides filtering by collection code.' }),
      )
      .exactOptional(),
    collections_filter_type: CollectionsFilterTypeSchema.exactOptional(),
    compositions: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CompositionsFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on video composition.' }),
      )
      .exactOptional(),
    download_product: z
      .string()
      .nullable()
      .meta({
        description:
          'Filters based on which product the asset will download against.\r\n                    Allowed values are easyaccess, editorialsubscription, imagepack, premiumaccess and royaltyfreesubscription.\r\n                    If you have more than one instance of a product, you may also include the ID of the product instance you wish to filter on. \r\n                    For example, some users may have more than one premiumaccess product, so the download_product value would be premiumaccess:1234. \r\n                    Product ID can be obtained from the GET /products response.',
      })
      .exactOptional(),
    editorial_video_types: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EditorialVideoTypeSchema),
          )
          .nullable()
          .meta({ description: 'Allows filtering by types of video.' }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EditorialVideosFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          }),
      )
      .exactOptional(),
    format_available: VideoFormatsRequestSchema.exactOptional(),
    frame_rates: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoFrameRatesSchema),
          )
          .nullable()
          .meta({ description: 'Provides filtering by video frame rate (frames/second).' }),
      )
      .exactOptional(),
    image_techniques: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTechniquesFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on image technique.' }),
      )
      .exactOptional(),
    include_related_searches: z
      .stringbool()
      .default(false)
      .meta({
        description:
          'Specifies whether or not to include related searches in the response. The default is false.',
      })
      .exactOptional(),
    keyword_ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .nullable()
          .meta({
            description:
              'Return only videos tagged with specific keyword(s). Specify using a comma-separated list of keyword Ids. If keyword Ids and phrase are both specified, only those videos matching the query phrase which also contain the requested keyword(s) are returned.',
          }),
      )
      .exactOptional(),
    min_clip_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .meta({ description: 'Provides filtering by minimum length of video clip, in seconds' })
      .exactOptional(),
    max_clip_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .meta({ description: 'Provides filtering by maximum length of video clip, in seconds' })
      .exactOptional(),
    orientations: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoOrientationRequestSchema),
          )
          .nullable()
          .meta({ description: 'Return only videos with selected orientations.' }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
      .exactOptional(),
    phrase: z
      .string()
      .nullable()
      .default('')
      .meta({ description: 'Free-text search query.' })
      .exactOptional(),
    sort_order: SortOrderSchema.exactOptional(),
    specific_people: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({ description: "Allows filtering by specific peoples' names." }),
      )
      .exactOptional(),
    release_status: ReleaseStatusSchema.exactOptional(),
    facet_fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EditorialVideoSearchFacetsFieldsSchema),
          )
          .nullable()
          .meta({
            description:
              'Specifies the facets to return in the response. Facets provide additional search parameters to refine your results.\r\n                   The include_facets parameter must be set to "true" for facets to be returned.',
          }),
      )
      .exactOptional(),
    include_facets: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description:
              'Specifies whether or not to include facets in the result set. Default is "false".',
          }),
      )
      .exactOptional(),
    facet_max_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(300)
      .meta({
        description: 'Specifies the maximum number of facets to return per type. Default is 300.',
      })
      .exactOptional(),
    viewpoints: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ViewpointsFilterTypeSchema),
          )
          .nullable()
          .meta({ description: 'Filter based on viewpoint.' }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
    'gi-country-code': z
      .string()
      .meta({
        description:
          'Use of this parameter requires configuration changes to your API key. Please contact your sales representative to learn more.',
      })
      .exactOptional(),
  }),
  response: EditorialVideoSearchResultsSchema,
})

export const putV3UsageBatchesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .nullable()
      .meta({ description: 'Specifies a unique batch transaction id to identify the report.' }),
  }),
  json: ReportUsageBatchRequestSchema,
  response: ReportUsageBatchResponseSchema,
})

export const getV3VideosHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .nullable()
          .meta({
            description:
              'Specifies one or more video ids to return. Use comma delimiter when requesting multiple ids.  Maximum of 100 ids.',
          }),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoDetailFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3VideosIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .nullable()
      .meta({
        description: 'A video id. For more than one video please use the /v3/video endpoint.',
      }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VideoDetailFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          }),
      )
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3VideosIdDownloadhistoryHandler = defineHandler({
  param: z.object({ id: z.string().nullable().meta({ description: 'A video id.' }) }),
  query: z.object({
    company_downloads: z
      .stringbool()
      .meta({
        description:
          'If specified, returns the list of previously downloaded videos for all users in your company.\r\n            Your account must be enabled for this functionality. Contact your Getty Images account rep for more information. Default is false.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
  response: AssetDownloadHistoryResultsSchema,
})

export const getV3VideosIdSameSeriesHandler = defineHandler({
  param: z.object({
    id: z.string().nullable().meta({ description: 'Identifies an existing video' }),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AssociatedVideoDetailFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})

export const getV3VideosIdSimilarHandler = defineHandler({
  param: z.object({ id: z.string().nullable().meta({ description: 'A video id.' }) }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AssociatedVideoDetailFieldValuesSchema),
          )
          .nullable()
          .meta({
            description:
              "Specifies fields to return. Defaults to 'summary_set'. NOTE: Bytes returned by 'download_sizes' field is an estimate.",
          }),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .meta({ description: 'Identifies page to return. Default is 1.' })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .meta({ description: 'Specifies page size. Default is 30, maximum page_size is 100.' })
      .exactOptional(),
  }),
  header: z.object({
    'accept-language': z
      .string()
      .meta({
        description:
          'Provide a header to specify the language of result values. Supported values: cs (iStock only), de, en-GB, en-US, es, fi (iStock only), fr, hu (iStock only), id (iStock only), it, ja, ko (creative assets only), nl, pl (creative assets only), pt-BR, pt-PT, ro (iStock only), ru (creative assets only), sv, th (iStock only), tr, uk (iStock only), vi (iStock only), zh-HK (creative assets only).',
      })
      .exactOptional(),
  }),
})
