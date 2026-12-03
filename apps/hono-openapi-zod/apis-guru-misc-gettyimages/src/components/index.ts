import * as z from 'zod'

export const ExtendedLicensesSchema = z
  .enum(['multiseat', 'unlimited', 'resale', 'indemnification'])
  .meta({ ref: 'ExtendedLicenses' })

export type ExtendedLicenses = z.infer<typeof ExtendedLicensesSchema>

export const AcquireAssetLicensesRequestSchema = z
  .strictObject({
    extended_licenses: z.array(ExtendedLicensesSchema),
    use_team_credits: z.boolean().meta({ description: 'Defaults to false.' }).exactOptional(),
  })
  .meta({ ref: 'AcquireAssetLicensesRequest' })

export type AcquireAssetLicensesRequest = z.infer<typeof AcquireAssetLicensesRequestSchema>

export const BoardAssetSchema = z.strictObject({ asset_id: z.string() }).meta({ ref: 'BoardAsset' })

export type BoardAsset = z.infer<typeof BoardAssetSchema>

export const AddBoardAssetsResultSchema = z
  .strictObject({
    assets_added: z.array(BoardAssetSchema).nullable().exactOptional(),
    assets_not_added: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'AddBoardAssetsResult' })

export type AddBoardAssetsResult = z.infer<typeof AddBoardAssetsResultSchema>

export const AffiliateImageUrlsSchema = z
  .strictObject({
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
  .meta({ ref: 'AffiliateImageUrls' })

export type AffiliateImageUrls = z.infer<typeof AffiliateImageUrlsSchema>

export const AffiliateImageSchema = z
  .strictObject({
    caption: z.string().nullable().exactOptional(),
    destination_url: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    preview_urls: AffiliateImageUrlsSchema.exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AffiliateImage' })

export type AffiliateImage = z.infer<typeof AffiliateImageSchema>

export const AutoCorrectionsSchema = z
  .strictObject({ phrase: z.string().nullable().exactOptional() })
  .meta({ ref: 'AutoCorrections' })

export type AutoCorrections = z.infer<typeof AutoCorrectionsSchema>

export const AffiliateImageSearchResponseSchema = z
  .strictObject({
    auto_corrections: AutoCorrectionsSchema.exactOptional(),
    images: z.array(AffiliateImageSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AffiliateImageSearchResponse' })

export type AffiliateImageSearchResponse = z.infer<typeof AffiliateImageSearchResponseSchema>

export const AffiliateSearchStyleSchema = z
  .enum(['photography', 'vector'])
  .meta({ description: 'Specifies the graphical style of images desired.' })
  .meta({ ref: 'AffiliateSearchStyle' })

export type AffiliateSearchStyle = z.infer<typeof AffiliateSearchStyleSchema>

export const AffiliateVideoUrlsSchema = z
  .strictObject({
    large_motion: z.string().nullable().exactOptional(),
    large_still: z.string().nullable().exactOptional(),
    medium_still: z.string().nullable().exactOptional(),
    small_motion: z.string().nullable().exactOptional(),
    small_still: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AffiliateVideoUrls' })

export type AffiliateVideoUrls = z.infer<typeof AffiliateVideoUrlsSchema>

export const AffiliateVideoSchema = z
  .strictObject({
    caption: z.string().nullable().exactOptional(),
    clip_length: z.string().nullable().exactOptional(),
    destination_url: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    preview_urls: AffiliateVideoUrlsSchema.exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AffiliateVideo' })

export type AffiliateVideo = z.infer<typeof AffiliateVideoSchema>

export const AffiliateVideoSearchResponseSchema = z
  .strictObject({
    auto_corrections: AutoCorrectionsSchema.exactOptional(),
    videos: z.array(AffiliateVideoSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'AffiliateVideoSearchResponse' })

export type AffiliateVideoSearchResponse = z.infer<typeof AffiliateVideoSearchResponseSchema>

export const AgeOfPeopleFilterTypeSchema = z
  .enum([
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
  .meta({ ref: 'AgeOfPeopleFilterType' })

export type AgeOfPeopleFilterType = z.infer<typeof AgeOfPeopleFilterTypeSchema>

export const AllowedUseSchema = z
  .strictObject({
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
  .meta({ ref: 'AllowedUse' })

export type AllowedUse = z.infer<typeof AllowedUseSchema>

export const ArtistSchema = z
  .strictObject({ name: z.string().nullable().exactOptional() })
  .meta({ ref: 'Artist' })

export type Artist = z.infer<typeof ArtistSchema>

export const ArtistsImageSearchFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'ArtistsImageSearchFieldValues' })

export type ArtistsImageSearchFieldValues = z.infer<typeof ArtistsImageSearchFieldValuesSchema>

export const ArtistsVideoSearchFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'ArtistsVideoSearchFieldValues' })

export type ArtistsVideoSearchFieldValues = z.infer<typeof ArtistsVideoSearchFieldValuesSchema>

export const DisplaySizeSchema = z
  .strictObject({
    name: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DisplaySize' })

export type DisplaySize = z.infer<typeof DisplaySizeSchema>

export const AssetSchema = z
  .strictObject({
    asset_type: z.string().nullable().exactOptional(),
    date_added: z.iso.datetime({ offset: true }).exactOptional(),
    display_sizes: z.array(DisplaySizeSchema).nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Asset' })

export type Asset = z.infer<typeof AssetSchema>

export const ChangedAssetDetailSchema = z
  .strictObject({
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
  .meta({ ref: 'ChangedAssetDetail' })

export type ChangedAssetDetail = z.infer<typeof ChangedAssetDetailSchema>

export const AssetChangesSchema = z
  .strictObject({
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
  .meta({ ref: 'AssetChanges' })

export type AssetChanges = z.infer<typeof AssetChangesSchema>

export const AssetDownloadHistoryResultsSchema = z
  .strictObject({
    downloads: z.any().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'AssetDownloadHistoryResults' })

export type AssetDownloadHistoryResults = z.infer<typeof AssetDownloadHistoryResultsSchema>

export const AssetEventSchema = z
  .strictObject({
    asset_id: z.string().nullable().exactOptional(),
    email_address: z.string().nullable().exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'AssetEvent' })

export type AssetEvent = z.infer<typeof AssetEventSchema>

export const AssetFamilySchema = z
  .enum(['NotSet', 'Editorial', 'Creative', 'Both'])
  .meta({ ref: 'AssetFamily' })

export type AssetFamily = z.infer<typeof AssetFamilySchema>

export const AssetIdFromOrderSchema = z
  .strictObject({ id: z.string().nullable().exactOptional() })
  .meta({ ref: 'AssetIdFromOrder' })

export type AssetIdFromOrder = z.infer<typeof AssetIdFromOrderSchema>

export const AssetLicenseNameSchema = z
  .enum(['Standard', 'Multiseat', 'Unlimited', 'Resale', 'Indemnification'])
  .meta({ ref: 'AssetLicenseName' })

export type AssetLicenseName = z.infer<typeof AssetLicenseNameSchema>

export const AssetLicensingResponseSchema = z
  .strictObject({
    acquired_licenses: z.array(ExtendedLicensesSchema).nullable().exactOptional(),
    credits_used: z.int32().exactOptional(),
  })
  .meta({ ref: 'AssetLicensingResponse' })

export type AssetLicensingResponse = z.infer<typeof AssetLicensingResponseSchema>

export const AssetTypeSchema = z
  .enum(['NotSet', 'Image', 'Film', 'Music'])
  .meta({ ref: 'AssetType' })

export type AssetType = z.infer<typeof AssetTypeSchema>

export const AssociatedVideoDetailFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'AssociatedVideoDetailFieldValues' })

export type AssociatedVideoDetailFieldValues = z.infer<
  typeof AssociatedVideoDetailFieldValuesSchema
>

export const BlendedImageSortOrderSchema = z
  .enum(['best_match', 'most_popular', 'newest', 'random'])
  .meta({ ref: 'BlendedImageSortOrder' })

export type BlendedImageSortOrder = z.infer<typeof BlendedImageSortOrderSchema>

export const VideoSearchItemDisplaySizeSchema = z
  .strictObject({
    aspect_ratio: z.string().nullable().exactOptional(),
    is_watermarked: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'VideoSearchItemDisplaySize' })

export type VideoSearchItemDisplaySize = z.infer<typeof VideoSearchItemDisplaySizeSchema>

export const IStockLicenseSchema = z
  .strictObject({
    credits: z.int32().exactOptional(),
    license_type: AssetLicenseNameSchema.exactOptional(),
  })
  .meta({ ref: 'IStockLicense' })

export type IStockLicense = z.infer<typeof IStockLicenseSchema>

export const KeywordSchema = z
  .strictObject({
    entity_types: z.array(z.string()).nullable().exactOptional(),
    entity_uris: z.array(z.string()).nullable().exactOptional(),
    keyword_id: z.string().nullable().exactOptional(),
    relevance: z.int32().nullable().exactOptional(),
    text: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Keyword' })

export type Keyword = z.infer<typeof KeywordSchema>

export const DownloadSchema = z
  .strictObject({
    agreement_name: z.string().nullable().exactOptional(),
    product_id: z.string().nullable().exactOptional(),
    product_type: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Download' })

export type Download = z.infer<typeof DownloadSchema>

export const ReferralDestinationSchema = z
  .strictObject({
    site_name: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ReferralDestination' })

export type ReferralDestination = z.infer<typeof ReferralDestinationSchema>

export const BlendedVideoSearchItemSchema = z
  .strictObject({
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
  .meta({ ref: 'BlendedVideoSearchItem' })

export type BlendedVideoSearchItem = z.infer<typeof BlendedVideoSearchItemSchema>

export const EntertainmentSchema = z
  .strictObject({ id: z.int32().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'Entertainment' })

export type Entertainment = z.infer<typeof EntertainmentSchema>

export const FacetEventSchema = z
  .strictObject({
    date: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'FacetEvent' })

export type FacetEvent = z.infer<typeof FacetEventSchema>

export const LocationSchema = z
  .strictObject({ id: z.int32().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const SpecificPeopleSchema = z
  .strictObject({ id: z.int32().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ ref: 'SpecificPeople' })

export type SpecificPeople = z.infer<typeof SpecificPeopleSchema>

export const SearchFacetsResponseSchema = z
  .strictObject({
    artists: z.array(ArtistSchema).nullable().exactOptional(),
    entertainment: z.array(EntertainmentSchema).nullable().exactOptional(),
    events: z.array(FacetEventSchema).nullable().exactOptional(),
    locations: z.array(LocationSchema).nullable().exactOptional(),
    specific_people: z.array(SpecificPeopleSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'SearchFacetsResponse' })

export type SearchFacetsResponse = z.infer<typeof SearchFacetsResponseSchema>

export const RelatedSearchSchema = z
  .strictObject({
    phrase: z.string().nullable().exactOptional(),
    url: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'RelatedSearch' })

export type RelatedSearch = z.infer<typeof RelatedSearchSchema>

export const BlendedVideoSearchResultsSchema = z
  .strictObject({
    facets: SearchFacetsResponseSchema.exactOptional(),
    related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
    videos: z.array(BlendedVideoSearchItemSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BlendedVideoSearchResults' })

export type BlendedVideoSearchResults = z.infer<typeof BlendedVideoSearchResultsSchema>

export const BlendedVideosFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'BlendedVideosFieldValues' })

export type BlendedVideosFieldValues = z.infer<typeof BlendedVideosFieldValuesSchema>

export const BoardCommentPermissionsSchema = z
  .strictObject({ can_add_comment: z.boolean().exactOptional() })
  .meta({ ref: 'BoardCommentPermissions' })

export type BoardCommentPermissions = z.infer<typeof BoardCommentPermissionsSchema>

export const BoardCreatedSchema = z
  .strictObject({ id: z.string().nullable().exactOptional() })
  .meta({ ref: 'BoardCreated' })

export type BoardCreated = z.infer<typeof BoardCreatedSchema>

export const LinksSchema = z
  .strictObject({
    invitation: z.string().nullable().exactOptional(),
    share: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const BoardPermissionsSchema = z
  .strictObject({
    can_add_assets: z.boolean().exactOptional(),
    can_delete_board: z.boolean().exactOptional(),
    can_invite_to_board: z.boolean().exactOptional(),
    can_remove_assets: z.boolean().exactOptional(),
    can_update_description: z.boolean().exactOptional(),
    can_update_name: z.boolean().exactOptional(),
  })
  .meta({ ref: 'BoardPermissions' })

export type BoardPermissions = z.infer<typeof BoardPermissionsSchema>

export const BoardDetailSchema = z
  .strictObject({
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
  .meta({ ref: 'BoardDetail' })

export type BoardDetail = z.infer<typeof BoardDetailSchema>

export const BoardInfoSchema = z
  .strictObject({ description: z.string().nullable().exactOptional(), name: z.string() })
  .meta({ ref: 'BoardInfo' })

export type BoardInfo = z.infer<typeof BoardInfoSchema>

export const BoardListBoardSchema = z
  .strictObject({
    asset_count: z.int32().exactOptional(),
    board_relationship: z.string().nullable().exactOptional(),
    date_created: z.iso.datetime({ offset: true }).exactOptional(),
    date_last_updated: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().nullable().exactOptional(),
    hero_asset: AssetSchema.exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'BoardListBoard' })

export type BoardListBoard = z.infer<typeof BoardListBoardSchema>

export const BoardListSchema = z
  .strictObject({
    board_count: z.int32().exactOptional(),
    boards: z.array(BoardListBoardSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'BoardList' })

export type BoardList = z.infer<typeof BoardListSchema>

export const BoardRelationshipSchema = z
  .enum(['owned', 'invited'])
  .meta({ ref: 'BoardRelationship' })

export type BoardRelationship = z.infer<typeof BoardRelationshipSchema>

export const BoardSortOrderSchema = z
  .enum([
    'date_last_updated_descending',
    'date_last_updated_ascending',
    'name_ascending',
    'name_decending',
  ])
  .meta({ ref: 'BoardSortOrder' })

export type BoardSortOrder = z.infer<typeof BoardSortOrderSchema>

export const ChannelSchema = z
  .strictObject({
    AssetChangeType: z.string().nullable().exactOptional(),
    AssetFamily: AssetFamilySchema.exactOptional(),
    AssetType: AssetTypeSchema.exactOptional(),
    ChannelId: z.int32().exactOptional(),
    CreateDateUtc: z.iso.datetime({ offset: true }).exactOptional(),
    Metadata: z.string().nullable().exactOptional(),
    NotificationCount: z.int32().exactOptional(),
    OldestChangeNotificationDateUtc: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const CollaboratorSchema = z
  .strictObject({
    first_name: z.string().nullable().exactOptional(),
    last_name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Collaborator' })

export type Collaborator = z.infer<typeof CollaboratorSchema>

export const CollectionSchema = z
  .strictObject({
    asset_family: z.string().nullable().exactOptional(),
    code: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    license_model: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
    product_types: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'Collection' })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionsFilterTypeSchema = z
  .enum(['include', 'exclude'])
  .meta({ ref: 'CollectionsFilterType' })

export type CollectionsFilterType = z.infer<typeof CollectionsFilterTypeSchema>

export const CollectionsListSchema = z
  .strictObject({ collections: z.array(CollectionSchema).nullable().exactOptional() })
  .meta({ ref: 'CollectionsList' })

export type CollectionsList = z.infer<typeof CollectionsListSchema>

export const CommentPermissionsSchema = z
  .strictObject({ can_delete_comment: z.boolean().exactOptional() })
  .meta({ ref: 'CommentPermissions' })

export type CommentPermissions = z.infer<typeof CommentPermissionsSchema>

export const CommentSchema = z
  .strictObject({
    created_by: CollaboratorSchema.exactOptional(),
    date_created: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.string().nullable().exactOptional(),
    permissions: CommentPermissionsSchema.exactOptional(),
    text: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Comment' })

export type Comment = z.infer<typeof CommentSchema>

export const CommentCreatedSchema = z
  .strictObject({ id: z.string().nullable().exactOptional() })
  .meta({ ref: 'CommentCreated' })

export type CommentCreated = z.infer<typeof CommentCreatedSchema>

export const CommentRequestSchema = z
  .strictObject({ text: z.string().nullable().exactOptional() })
  .meta({ ref: 'CommentRequest' })

export type CommentRequest = z.infer<typeof CommentRequestSchema>

export const CommentsListSchema = z
  .strictObject({
    comments: z.array(CommentSchema).nullable().exactOptional(),
    permissions: BoardCommentPermissionsSchema.exactOptional(),
  })
  .meta({ ref: 'CommentsList' })

export type CommentsList = z.infer<typeof CommentsListSchema>

export const CompositionsFilterTypeSchema = z
  .enum([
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
  .meta({ ref: 'CompositionsFilterType' })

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
  .meta({ ref: 'Contributor' })

export type Contributor = z.infer<typeof ContributorSchema>

export const CountrySchema = z
  .strictObject({
    iso_alpha_2: z.string().nullable().exactOptional(),
    iso_alpha_3: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const CountriesListSchema = z
  .strictObject({ countries: z.array(CountrySchema).nullable().exactOptional() })
  .meta({ ref: 'CountriesList' })

export type CountriesList = z.infer<typeof CountriesListSchema>

export const CreateImageSearchFacetsFieldsSchema = z
  .enum(['artists', 'locations'])
  .meta({ ref: 'CreateImageSearchFacetsFields' })

export type CreateImageSearchFacetsFields = z.infer<typeof CreateImageSearchFacetsFieldsSchema>

export const CreateVideoSearchFacetsFieldsSchema = z
  .enum(['artists', 'locations'])
  .meta({ ref: 'CreateVideoSearchFacetsFields' })

export type CreateVideoSearchFacetsFields = z.infer<typeof CreateVideoSearchFacetsFieldsSchema>

export const ImageSearchItemDisplaySizeSchema = z
  .strictObject({
    is_watermarked: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ImageSearchItemDisplaySize' })

export type ImageSearchItemDisplaySize = z.infer<typeof ImageSearchItemDisplaySizeSchema>

export const MaxDimensionsSchema = z
  .strictObject({ height: z.int32().exactOptional(), width: z.int32().exactOptional() })
  .meta({ ref: 'MaxDimensions' })

export type MaxDimensions = z.infer<typeof MaxDimensionsSchema>

export const ImageSearchItemCreativeSchema = z
  .strictObject({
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
  .meta({ ref: 'ImageSearchItemCreative' })

export type ImageSearchItemCreative = z.infer<typeof ImageSearchItemCreativeSchema>

export const CreativeImageSearchResultsSchema = z
  .strictObject({
    auto_corrections: AutoCorrectionsSchema.exactOptional(),
    images: z.array(ImageSearchItemCreativeSchema).nullable().exactOptional(),
    related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
  })
  .meta({ ref: 'CreativeImageSearchResults' })

export type CreativeImageSearchResults = z.infer<typeof CreativeImageSearchResultsSchema>

export const CreativeImageSortOrderSchema = z
  .enum(['best_match', 'most_popular', 'newest', 'random'])
  .meta({ ref: 'CreativeImageSortOrder' })

export type CreativeImageSortOrder = z.infer<typeof CreativeImageSortOrderSchema>

export const CreativeImagesFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'CreativeImagesFieldValues' })

export type CreativeImagesFieldValues = z.infer<typeof CreativeImagesFieldValuesSchema>

export const CreativeVideoSearchItemSchema = z
  .strictObject({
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
  .meta({ ref: 'CreativeVideoSearchItem' })

export type CreativeVideoSearchItem = z.infer<typeof CreativeVideoSearchItemSchema>

export const CreativeVideoSearchResultsSchema = z
  .strictObject({
    auto_corrections: AutoCorrectionsSchema.exactOptional(),
    facets: SearchFacetsResponseSchema.exactOptional(),
    related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
    videos: z.array(CreativeVideoSearchItemSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'CreativeVideoSearchResults' })

export type CreativeVideoSearchResults = z.infer<typeof CreativeVideoSearchResultsSchema>

export const CreativeVideoSortOrderSchema = z
  .enum(['best_match', 'most_popular', 'newest', 'random'])
  .meta({ ref: 'CreativeVideoSortOrder' })

export type CreativeVideoSortOrder = z.infer<typeof CreativeVideoSortOrderSchema>

export const CreativeVideosFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'CreativeVideosFieldValues' })

export type CreativeVideosFieldValues = z.infer<typeof CreativeVideosFieldValuesSchema>

export const CuratedSetSchema = z
  .strictObject({
    assets: z.array(z.string()).nullable().exactOptional(),
    date_created: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    date_last_updated: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    hero_image_uri: z.string().nullable().exactOptional(),
    keywords: z.array(z.string()).nullable().exactOptional(),
    set_id: z.string().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CuratedSet' })

export type CuratedSet = z.infer<typeof CuratedSetSchema>

export const CustomerInfoResponseSchema = z
  .strictObject({
    first_name: z.string().nullable().exactOptional(),
    last_name: z.string().nullable().exactOptional(),
    middle_name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'CustomerInfoResponse' })

export type CustomerInfoResponse = z.infer<typeof CustomerInfoResponseSchema>

export const DimensionsSchema = z
  .strictObject({
    dpi: z.int32().nullable().exactOptional(),
    height: z.int32().nullable().exactOptional(),
    width: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'Dimensions' })

export type Dimensions = z.infer<typeof DimensionsSchema>

export const DownloadDetailsSchema = z
  .strictObject({
    download_notes: z.string().nullable().exactOptional(),
    project_code: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'DownloadDetails' })

export type DownloadDetails = z.infer<typeof DownloadDetailsSchema>

export const DownloadFileTypeSchema = z.enum(['eps', 'jpg']).meta({ ref: 'DownloadFileType' })

export type DownloadFileType = z.infer<typeof DownloadFileTypeSchema>

export const DownloadRequirementsSchema = z
  .strictObject({
    is_note_required: z.boolean().exactOptional(),
    is_project_code_required: z.boolean().exactOptional(),
    project_codes: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'DownloadRequirements' })

export type DownloadRequirements = z.infer<typeof DownloadRequirementsSchema>

export const EditorialGraphicalStyleSchema = z
  .enum(['photography', 'illustration', 'vector'])
  .meta({ ref: 'EditorialGraphicalStyle' })

export type EditorialGraphicalStyle = z.infer<typeof EditorialGraphicalStyleSchema>

export const EditorialImageSearchFacetsFieldsSchema = z
  .enum(['artists', 'events', 'locations', 'specific_people'])
  .meta({ ref: 'EditorialImageSearchFacetsFields' })

export type EditorialImageSearchFacetsFields = z.infer<
  typeof EditorialImageSearchFacetsFieldsSchema
>

export const EditorialSourceSchema = z
  .strictObject({ id: z.int32().exactOptional() })
  .meta({ ref: 'EditorialSource' })

export type EditorialSource = z.infer<typeof EditorialSourceSchema>

export const ImageSearchItemEditorialSchema = z
  .strictObject({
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
  .meta({ ref: 'ImageSearchItemEditorial' })

export type ImageSearchItemEditorial = z.infer<typeof ImageSearchItemEditorialSchema>

export const EditorialImageSearchResultsSchema = z
  .strictObject({
    images: z.array(ImageSearchItemEditorialSchema).nullable().exactOptional(),
    related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
  })
  .meta({ ref: 'EditorialImageSearchResults' })

export type EditorialImageSearchResults = z.infer<typeof EditorialImageSearchResultsSchema>

export const EditorialImagesFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'EditorialImagesFieldValues' })

export type EditorialImagesFieldValues = z.infer<typeof EditorialImagesFieldValuesSchema>

export const EditorialSegmentContractSchema = z
  .enum(['archival', 'entertainment', 'news', 'publicity', 'royalty', 'sport'])
  .meta({ ref: 'EditorialSegmentContract' })

export type EditorialSegmentContract = z.infer<typeof EditorialSegmentContractSchema>

export const EditorialVideoSearchFacetsFieldsSchema = z
  .enum(['artists', 'events', 'locations', 'specific_people'])
  .meta({ ref: 'EditorialVideoSearchFacetsFields' })

export type EditorialVideoSearchFacetsFields = z.infer<
  typeof EditorialVideoSearchFacetsFieldsSchema
>

export const EditorialVideoSearchItemSchema = z
  .strictObject({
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
  .meta({ ref: 'EditorialVideoSearchItem' })

export type EditorialVideoSearchItem = z.infer<typeof EditorialVideoSearchItemSchema>

export const EditorialVideoSearchResultsSchema = z
  .strictObject({
    facets: SearchFacetsResponseSchema.exactOptional(),
    related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
    videos: z.array(EditorialVideoSearchItemSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'EditorialVideoSearchResults' })

export type EditorialVideoSearchResults = z.infer<typeof EditorialVideoSearchResultsSchema>

export const EditorialVideoTypeSchema = z
  .enum(['raw', 'produced'])
  .meta({ ref: 'EditorialVideoType' })

export type EditorialVideoType = z.infer<typeof EditorialVideoTypeSchema>

export const EditorialVideosFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'EditorialVideosFieldValues' })

export type EditorialVideosFieldValues = z.infer<typeof EditorialVideosFieldValuesSchema>

export const EthnicityFilterTypeSchema = z
  .enum([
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
  .meta({ ref: 'EthnicityFilterType' })

export type EthnicityFilterType = z.infer<typeof EthnicityFilterTypeSchema>

export const HeroImageDisplaySizeSchema = z
  .strictObject({
    is_watermarked: z.boolean().exactOptional(),
    name: z.string().nullable().exactOptional(),
    uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'HeroImageDisplaySize' })

export type HeroImageDisplaySize = z.infer<typeof HeroImageDisplaySizeSchema>

export const HeroImageSchema = z
  .strictObject({
    display_sizes: z.array(HeroImageDisplaySizeSchema).nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'HeroImage' })

export type HeroImage = z.infer<typeof HeroImageSchema>

export const LocationEventSchema = z
  .strictObject({
    city: z.string().nullable().exactOptional(),
    country: z.string().nullable().exactOptional(),
    state_province: z.string().nullable().exactOptional(),
    venue: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'LocationEvent' })

export type LocationEvent = z.infer<typeof LocationEventSchema>

export const EventSchema = z
  .strictObject({
    child_event_count: z.int32().exactOptional(),
    editorial_segments: z.array(z.string()).nullable().exactOptional(),
    hero_image: HeroImageSchema.exactOptional(),
    id: z.int32().exactOptional(),
    image_count: z.int32().exactOptional(),
    location: LocationEventSchema.exactOptional(),
    name: z.string().nullable().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const EventDetailFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'EventDetailFieldValues' })

export type EventDetailFieldValues = z.infer<typeof EventDetailFieldValuesSchema>

export const EventFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'EventFieldValues' })

export type EventFieldValues = z.infer<typeof EventFieldValuesSchema>

export const EventSearchSortOrderSchema = z
  .enum(['newest', 'oldest'])
  .meta({ ref: 'EventSearchSortOrder' })

export type EventSearchSortOrder = z.infer<typeof EventSearchSortOrderSchema>

export const EventsSearchResultSchema = z
  .strictObject({
    events: z.array(EventSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
  })
  .meta({ ref: 'EventsSearchResult' })

export type EventsSearchResult = z.infer<typeof EventsSearchResultSchema>

export const UserSchema = z
  .strictObject({
    first_name: z.string().nullable().exactOptional(),
    last_name: z.string().nullable().exactOptional(),
    middle_name: z.string().nullable().exactOptional(),
    username: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const HistoricalDownloadSchema = z
  .strictObject({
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
  .meta({ ref: 'HistoricalDownload' })

export type HistoricalDownload = z.infer<typeof HistoricalDownloadSchema>

export const GetDownloadsResponseSchema = z
  .strictObject({
    downloads: z.array(HistoricalDownloadSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
  })
  .meta({ ref: 'GetDownloadsResponse' })

export type GetDownloadsResponse = z.infer<typeof GetDownloadsResponseSchema>

export const GetSendEventsResponseSchema = z
  .strictObject({
    asset_send_events: z.array(AssetEventSchema).nullable().exactOptional(),
    last_offset: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({ ref: 'GetSendEventsResponse' })

export type GetSendEventsResponse = z.infer<typeof GetSendEventsResponseSchema>

export const GraphicalStyleSchema = z
  .enum(['fine_art', 'illustration', 'photography', 'vector'])
  .meta({ ref: 'GraphicalStyle' })

export type GraphicalStyle = z.infer<typeof GraphicalStyleSchema>

export const GraphicalStylesFilterTypeSchema = z
  .enum(['include', 'exclude'])
  .meta({ ref: 'GraphicalStylesFilterType' })

export type GraphicalStylesFilterType = z.infer<typeof GraphicalStylesFilterTypeSchema>

export const ImageDetailFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'ImageDetailFieldValues' })

export type ImageDetailFieldValues = z.infer<typeof ImageDetailFieldValuesSchema>

export const ImageOrientationRequestSchema = z
  .enum(['horizontal', 'vertical', 'square', 'panoramic_horizontal', 'panoramic_vertical'])
  .meta({ ref: 'ImageOrientationRequest' })

export type ImageOrientationRequest = z.infer<typeof ImageOrientationRequestSchema>

export const ImageSearchItemSchema = z
  .strictObject({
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
  .meta({ ref: 'ImageSearchItem' })

export type ImageSearchItem = z.infer<typeof ImageSearchItemSchema>

export const ImageSearchItemSearchResultsSchema = z
  .strictObject({
    images: z.array(ImageSearchItemSchema).nullable().exactOptional(),
    related_searches: z.array(RelatedSearchSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
  })
  .meta({ ref: 'ImageSearchItemSearchResults' })

export type ImageSearchItemSearchResults = z.infer<typeof ImageSearchItemSearchResultsSchema>

export const ImageTechniquesFilterTypeSchema = z
  .enum([
    'realtime',
    'time_lapse',
    'slow_motion',
    'color',
    'black_and_white',
    'animation',
    'selective_focus',
  ])
  .meta({ ref: 'ImageTechniquesFilterType' })

export type ImageTechniquesFilterType = z.infer<typeof ImageTechniquesFilterTypeSchema>

export const ImagesDetailResultsSchema = z
  .strictObject({
    images: z.any().nullable().exactOptional(),
    images_not_found: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({ ref: 'ImagesDetailResults' })

export type ImagesDetailResults = z.infer<typeof ImagesDetailResultsSchema>

export const ImagesFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'ImagesFieldValues' })

export type ImagesFieldValues = z.infer<typeof ImagesFieldValuesSchema>

export const LicenseModelImageRequestSchema = z
  .enum(['rightsmanaged', 'royaltyfree'])
  .meta({ ref: 'LicenseModelImageRequest' })

export type LicenseModelImageRequest = z.infer<typeof LicenseModelImageRequestSchema>

export const LicenseModelVideoRequestSchema = z
  .enum(['rightsready', 'royaltyfree'])
  .meta({ ref: 'LicenseModelVideoRequest' })

export type LicenseModelVideoRequest = z.infer<typeof LicenseModelVideoRequestSchema>

export const LogLevelSchema = z
  .enum(['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None'])
  .meta({ ref: 'LogLevel' })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const MemcachedLogEntrySchema = z
  .strictObject({
    ExceptionMessage: z.string().nullable().exactOptional(),
    LogLevel: LogLevelSchema.exactOptional(),
    Message: z.string().nullable().exactOptional(),
    Time: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'MemcachedLogEntry' })

export type MemcachedLogEntry = z.infer<typeof MemcachedLogEntrySchema>

export const NumberOfPeopleFilterTypeSchema = z
  .enum(['none', 'one', 'two', 'group'])
  .meta({ ref: 'NumberOfPeopleFilterType' })

export type NumberOfPeopleFilterType = z.infer<typeof NumberOfPeopleFilterTypeSchema>

export const OrderNotesSchema = z
  .strictObject({
    licensee_name: z.string().nullable().exactOptional(),
    ordered_by: z.string().nullable().exactOptional(),
    project_title: z.string().nullable().exactOptional(),
    purchase_order_number: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'OrderNotes' })

export type OrderNotes = z.infer<typeof OrderNotesSchema>

export const OrderDetailSchema = z
  .strictObject({
    assets: z.array(AssetIdFromOrderSchema).nullable().exactOptional(),
    end_client: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    invoice_number: z.string().nullable().exactOptional(),
    notes: OrderNotesSchema.exactOptional(),
    order_date: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'OrderDetail' })

export type OrderDetail = z.infer<typeof OrderDetailSchema>

export const OverageDetailsSchema = z
  .strictObject({
    count: z.int32().nullable().exactOptional(),
    limit: z.int32().nullable().exactOptional(),
    overages_reached: z.boolean().nullable().exactOptional(),
    remaining: z.int32().nullable().exactOptional(),
  })
  .meta({ ref: 'OverageDetails' })

export type OverageDetails = z.infer<typeof OverageDetailsSchema>

export const PremiumAccessDownloadDataSchema = z
  .strictObject({
    download_notes: z.string().nullable().exactOptional(),
    project_code: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PremiumAccessDownloadData' })

export type PremiumAccessDownloadData = z.infer<typeof PremiumAccessDownloadDataSchema>

export const PreviousAssetPurchaseSchema = z
  .strictObject({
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
  .meta({ ref: 'PreviousAssetPurchase' })

export type PreviousAssetPurchase = z.infer<typeof PreviousAssetPurchaseSchema>

export const PreviousAssetPurchasesSchema = z
  .strictObject({
    previous_purchases: z.array(PreviousAssetPurchaseSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
  })
  .meta({ ref: 'PreviousAssetPurchases' })

export type PreviousAssetPurchases = z.infer<typeof PreviousAssetPurchasesSchema>

export const PreviousPurchaseSchema = z
  .strictObject({
    date_purchased: z.iso.datetime({ offset: true }).exactOptional(),
    image_id: z.string().nullable().exactOptional(),
    license_model: z.string().nullable().exactOptional(),
    order_id: z.string().nullable().exactOptional(),
    thumb_uri: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PreviousPurchase' })

export type PreviousPurchase = z.infer<typeof PreviousPurchaseSchema>

export const PreviousPurchasesSchema = z
  .strictObject({
    previous_purchases: z.array(PreviousPurchaseSchema).nullable().exactOptional(),
    result_count: z.int32().exactOptional(),
  })
  .meta({ ref: 'PreviousPurchases' })

export type PreviousPurchases = z.infer<typeof PreviousPurchasesSchema>

export const ProductStatusSchema = z.enum(['active', 'inactive']).meta({ ref: 'ProductStatus' })

export type ProductStatus = z.infer<typeof ProductStatusSchema>

export const ProductTypeResponseSchema = z
  .enum([
    'easyaccess',
    'editorialsubscription',
    'imagepack',
    'premiumaccess',
    'royaltyfreesubscription',
    'creditpack',
  ])
  .meta({ ref: 'ProductTypeResponse' })

export type ProductTypeResponse = z.infer<typeof ProductTypeResponseSchema>

export const ProductSchema = z
  .strictObject({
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
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const ProductFieldValuesSchema = z
  .literal('download_requirements')
  .meta({ ref: 'ProductFieldValues' })

export type ProductFieldValues = z.infer<typeof ProductFieldValuesSchema>

export const ProductStatusRequestSchema = z
  .enum(['all', 'active', 'inactive'])
  .meta({ ref: 'ProductStatusRequest' })

export type ProductStatusRequest = z.infer<typeof ProductStatusRequestSchema>

export const ProductTypeForDownloadsSchema = z
  .enum([
    'easyaccess',
    'editorialsubscription',
    'imagepack',
    'premiumaccess',
    'royaltyfreesubscription',
    'creditpack',
  ])
  .meta({ ref: 'ProductTypeForDownloads' })

export type ProductTypeForDownloads = z.infer<typeof ProductTypeForDownloadsSchema>

export const ProductsResultSchema = z
  .strictObject({ products: z.array(ProductSchema).nullable().exactOptional() })
  .meta({ ref: 'ProductsResult' })

export type ProductsResult = z.infer<typeof ProductsResultSchema>

export const ReleaseStatusSchema = z
  .enum(['release_not_important', 'fully_released'])
  .meta({ ref: 'ReleaseStatus' })

export type ReleaseStatus = z.infer<typeof ReleaseStatusSchema>

export const SearchByImageResourceResultsSchema = z
  .strictObject({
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
  .meta({ ref: 'SearchByImageResourceResults' })

export type SearchByImageResourceResults = z.infer<typeof SearchByImageResourceResultsSchema>

export const SearchFileTypeSchema = z.enum(['eps', 'jpg']).meta({ ref: 'SearchFileType' })

export type SearchFileType = z.infer<typeof SearchFileTypeSchema>

export const SelfResultSchema = z
  .strictObject({
    email: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'SelfResult' })

export type SelfResult = z.infer<typeof SelfResultSchema>

export const SortOrderSchema = z
  .enum(['best_match', 'most_popular', 'newest', 'oldest', 'random'])
  .meta({ ref: 'SortOrder' })

export type SortOrder = z.infer<typeof SortOrderSchema>

export const TeeShirtSizeSchema = z
  .enum(['x_small', 'small', 'medium', 'large', 'x_large', 'xx_large', 'vector'])
  .meta({ ref: 'TeeShirtSize' })

export type TeeShirtSize = z.infer<typeof TeeShirtSizeSchema>

export const TerritoryRestrictionSchema = z
  .strictObject({
    country_code: z.string().nullable().exactOptional(),
    description: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'TerritoryRestriction' })

export type TerritoryRestriction = z.infer<typeof TerritoryRestrictionSchema>

export const VideoAspectRatioFilterTypeSchema = z
  .enum(['16:9', '9:16', '3:4', '4:3', '4:5', '2:1', '17:9', '9:17'])
  .meta({ ref: 'VideoAspectRatioFilterType' })

export type VideoAspectRatioFilterType = z.infer<typeof VideoAspectRatioFilterTypeSchema>

export const VideoDetailFieldValuesSchema = z
  .enum([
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
  .meta({ ref: 'VideoDetailFieldValues' })

export type VideoDetailFieldValues = z.infer<typeof VideoDetailFieldValuesSchema>

export const VideoFormatsRequestSchema = z
  .enum(['sd', 'hd', '4k', 'hd_web'])
  .meta({ ref: 'VideoFormatsRequest' })

export type VideoFormatsRequest = z.infer<typeof VideoFormatsRequestSchema>

export const VideoFrameRatesSchema = z
  .enum(['23.98', '24', '25', '29.97', '30', '50', '59.94', '60'])
  .meta({ ref: 'VideoFrameRates' })

export type VideoFrameRates = z.infer<typeof VideoFrameRatesSchema>

export const VideoOrientationRequestSchema = z
  .enum(['horizontal', 'vertical'])
  .meta({ ref: 'VideoOrientationRequest' })

export type VideoOrientationRequest = z.infer<typeof VideoOrientationRequestSchema>

export const ViewpointsFilterTypeSchema = z
  .enum([
    'lockdown',
    'panning',
    'tracking_shot',
    'aerial_view',
    'high_angle_view',
    'low_angle_view',
    'tilt',
    'point_of_view',
  ])
  .meta({ ref: 'ViewpointsFilterType' })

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
  .meta({ ref: 'asset_usage' })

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
  .meta({ ref: 'report_usage_batch_request' })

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
  .meta({ ref: 'report_usage_batch_response' })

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
