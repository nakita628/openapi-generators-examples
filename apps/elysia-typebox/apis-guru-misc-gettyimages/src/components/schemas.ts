import { t } from 'elysia'

export const ExtendedLicensesSchema = t.UnionEnum(
  ['multiseat', 'unlimited', 'resale', 'indemnification'],
  { default: undefined },
)

export const AcquireAssetLicensesRequestSchema = t.Object(
  {
    extended_licenses: t.Array(ExtendedLicensesSchema),
    use_team_credits: t.Optional(t.Boolean({ description: 'Defaults to false.' })),
  },
  { additionalProperties: false },
)

export const BoardAssetSchema = t.Object({ asset_id: t.String() }, { additionalProperties: false })

export const AddBoardAssetsResultSchema = t.Object(
  {
    assets_added: t.Optional(t.Union([t.Array(BoardAssetSchema), t.Null()])),
    assets_not_added: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const AffiliateImageUrlsSchema = t.Object(
  {
    large: t.Optional(t.Union([t.String(), t.Null()])),
    large_height: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    large_width: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    medium: t.Optional(t.Union([t.String(), t.Null()])),
    medium_height: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    medium_width: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    small: t.Optional(t.Union([t.String(), t.Null()])),
    small_height: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    small_width: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AffiliateImageSchema = t.Object(
  {
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    destination_url: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    preview_urls: t.Optional(AffiliateImageUrlsSchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AutoCorrectionsSchema = t.Object(
  { phrase: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const AffiliateImageSearchResponseSchema = t.Object(
  {
    auto_corrections: t.Optional(AutoCorrectionsSchema),
    images: t.Optional(t.Union([t.Array(AffiliateImageSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AffiliateSearchStyleSchema = t.UnionEnum(['photography', 'vector'], {
  description: 'Specifies the graphical style of images desired.',
  default: undefined,
})

export const AffiliateVideoUrlsSchema = t.Object(
  {
    large_motion: t.Optional(t.Union([t.String(), t.Null()])),
    large_still: t.Optional(t.Union([t.String(), t.Null()])),
    medium_still: t.Optional(t.Union([t.String(), t.Null()])),
    small_motion: t.Optional(t.Union([t.String(), t.Null()])),
    small_still: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AffiliateVideoSchema = t.Object(
  {
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    clip_length: t.Optional(t.Union([t.String(), t.Null()])),
    destination_url: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    preview_urls: t.Optional(AffiliateVideoUrlsSchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AffiliateVideoSearchResponseSchema = t.Object(
  {
    auto_corrections: t.Optional(AutoCorrectionsSchema),
    videos: t.Optional(t.Union([t.Array(AffiliateVideoSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AgeOfPeopleFilterTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AllowedUseSchema = t.Object(
  {
    how_can_i_use_it: t.Optional(
      t.Union([t.String({ description: 'Indicates how the asset can be used' }), t.Null()]),
    ),
    release_info: t.Optional(
      t.Union([t.String({ description: 'Indicates release status' }), t.Null()]),
    ),
    usage_restrictions: t.Optional(
      t.Union([
        t.Array(t.String(), { description: 'Indicates asset usage restriction, if any' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ArtistSchema = t.Object(
  { name: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const ArtistsImageSearchFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ArtistsVideoSearchFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DisplaySizeSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AssetSchema = t.Object(
  {
    asset_type: t.Optional(t.Union([t.String(), t.Null()])),
    date_added: t.Optional(t.Date()),
    display_sizes: t.Optional(t.Union([t.Array(DisplaySizeSchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ChangedAssetDetailSchema = t.Object(
  {
    asset_changed_utc_datetime: t.Optional(
      t.Date({ description: 'Contains the date of the asset change.' }),
    ),
    asset_lifecycle: t.Optional(
      t.Union([
        t.String({
          description:
            'Contains the type of change this asset change is. (i.e. "New," "Updated" or "Deleted")',
        }),
        t.Null(),
      ]),
    ),
    asset_type: t.Optional(
      t.Union([
        t.String({
          description: 'Contains the type of asset this asset change is (i.e. "Image").',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.Union([t.String({ description: 'Contains the Id for the asset change.' }), t.Null()]),
    ),
    uri: t.Optional(
      t.Union([
        t.String({
          description:
            'Contains the asset download URL for assets with an AssetLifecycle of "New."',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AssetChangesSchema = t.Object(
  {
    change_set_id: t.Optional(
      t.Union([
        t.String({
          description:
            'Contains the identifier for the change-set resource. Passed into ConfirmAssetChanges requests to confirm receipt of the asset changes in the response.',
        }),
        t.Null(),
      ]),
    ),
    changed_assets: t.Optional(
      t.Union([
        t.Array(ChangedAssetDetailSchema, {
          description: 'Contains a list of ChangedAssetList results for the query.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AssetDownloadHistoryResultsSchema = t.Object(
  { downloads: t.Optional(t.Unknown()), id: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const AssetEventSchema = t.Object(
  {
    asset_id: t.Optional(t.Union([t.String(), t.Null()])),
    email_address: t.Optional(t.Union([t.String(), t.Null()])),
    timestamp: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const AssetFamilySchema = t.UnionEnum(['NotSet', 'Editorial', 'Creative', 'Both'], {
  default: undefined,
})

export const AssetIdFromOrderSchema = t.Object(
  { id: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const AssetLicenseNameSchema = t.UnionEnum(
  ['Standard', 'Multiseat', 'Unlimited', 'Resale', 'Indemnification'],
  { default: undefined },
)

export const AssetLicensingResponseSchema = t.Object(
  {
    acquired_licenses: t.Optional(t.Union([t.Array(ExtendedLicensesSchema), t.Null()])),
    credits_used: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const AssetTypeSchema = t.UnionEnum(['NotSet', 'Image', 'Film', 'Music'], {
  default: undefined,
})

export const AssociatedVideoDetailFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BlendedImageSortOrderSchema = t.UnionEnum(
  ['best_match', 'most_popular', 'newest', 'random'],
  { default: undefined },
)

export const VideoSearchItemDisplaySizeSchema = t.Object(
  {
    aspect_ratio: t.Optional(t.Union([t.String(), t.Null()])),
    is_watermarked: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const IStockLicenseSchema = t.Object(
  {
    credits: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    license_type: t.Optional(AssetLicenseNameSchema),
  },
  { additionalProperties: false },
)

export const KeywordSchema = t.Object(
  {
    entity_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    entity_uris: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    keyword_id: t.Optional(t.Union([t.String(), t.Null()])),
    relevance: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    text: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadSchema = t.Object(
  {
    agreement_name: t.Optional(t.Union([t.String(), t.Null()])),
    product_id: t.Optional(t.Union([t.String(), t.Null()])),
    product_type: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ReferralDestinationSchema = t.Object(
  {
    site_name: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BlendedVideoSearchItemSchema = t.Object(
  {
    allowed_use: t.Optional(AllowedUseSchema),
    artist: t.Optional(t.Union([t.String(), t.Null()])),
    asset_family: t.Optional(t.Union([t.String(), t.Null()])),
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    clip_length: t.Optional(t.Union([t.String(), t.Null()])),
    collection_code: t.Optional(t.Union([t.String(), t.Null()])),
    collection_id: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    collection_name: t.Optional(t.Union([t.String(), t.Null()])),
    color_type: t.Optional(t.Union([t.String(), t.Null()])),
    copyright: t.Optional(t.Union([t.String(), t.Null()])),
    date_created: t.Optional(t.Union([t.Date(), t.Null()])),
    display_sizes: t.Optional(t.Union([t.Array(VideoSearchItemDisplaySizeSchema), t.Null()])),
    download_product: t.Optional(t.Union([t.String(), t.Null()])),
    era: t.Optional(t.Union([t.String(), t.Null()])),
    event_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    istock_licenses: t.Optional(t.Union([t.Array(IStockLicenseSchema), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(KeywordSchema), t.Null()])),
    largest_downloads: t.Optional(t.Union([t.Array(DownloadSchema), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    mastered_to: t.Optional(t.Union([t.String(), t.Null()])),
    originally_shot_on: t.Optional(t.Union([t.String(), t.Null()])),
    product_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    referral_destinations: t.Optional(t.Union([t.Array(ReferralDestinationSchema), t.Null()])),
    shot_speed: t.Optional(t.Union([t.String(), t.Null()])),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EntertainmentSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const FacetEventSchema = t.Object(
  {
    date: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SpecificPeopleSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SearchFacetsResponseSchema = t.Object(
  {
    artists: t.Optional(t.Union([t.Array(ArtistSchema), t.Null()])),
    entertainment: t.Optional(t.Union([t.Array(EntertainmentSchema), t.Null()])),
    events: t.Optional(t.Union([t.Array(FacetEventSchema), t.Null()])),
    locations: t.Optional(t.Union([t.Array(LocationSchema), t.Null()])),
    specific_people: t.Optional(t.Union([t.Array(SpecificPeopleSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RelatedSearchSchema = t.Object(
  {
    phrase: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BlendedVideoSearchResultsSchema = t.Object(
  {
    facets: t.Optional(SearchFacetsResponseSchema),
    related_searches: t.Optional(t.Union([t.Array(RelatedSearchSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videos: t.Optional(t.Union([t.Array(BlendedVideoSearchItemSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BlendedVideosFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BoardCommentPermissionsSchema = t.Object(
  { can_add_comment: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const BoardCreatedSchema = t.Object(
  { id: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const LinksSchema = t.Object(
  {
    invitation: t.Optional(t.Union([t.String(), t.Null()])),
    share: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BoardPermissionsSchema = t.Object(
  {
    can_add_assets: t.Optional(t.Boolean()),
    can_delete_board: t.Optional(t.Boolean()),
    can_invite_to_board: t.Optional(t.Boolean()),
    can_remove_assets: t.Optional(t.Boolean()),
    can_update_description: t.Optional(t.Boolean()),
    can_update_name: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const BoardDetailSchema = t.Object(
  {
    asset_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    assets: t.Optional(t.Union([t.Array(AssetSchema), t.Null()])),
    comment_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    date_created: t.Optional(t.Date()),
    date_last_updated: t.Optional(t.Date()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    links: t.Optional(LinksSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    permissions: t.Optional(BoardPermissionsSchema),
  },
  { additionalProperties: false },
)

export const BoardInfoSchema = t.Object(
  { description: t.Optional(t.Union([t.String(), t.Null()])), name: t.String() },
  { additionalProperties: false },
)

export const BoardListBoardSchema = t.Object(
  {
    asset_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    board_relationship: t.Optional(t.Union([t.String(), t.Null()])),
    date_created: t.Optional(t.Date()),
    date_last_updated: t.Optional(t.Date()),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    hero_asset: t.Optional(AssetSchema),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const BoardListSchema = t.Object(
  {
    board_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    boards: t.Optional(t.Union([t.Array(BoardListBoardSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BoardRelationshipSchema = t.UnionEnum(['owned', 'invited'], { default: undefined })

export const BoardSortOrderSchema = t.UnionEnum(
  [
    'date_last_updated_descending',
    'date_last_updated_ascending',
    'name_ascending',
    'name_decending',
  ],
  { default: undefined },
)

export const ChannelSchema = t.Object(
  {
    AssetChangeType: t.Optional(t.Union([t.String(), t.Null()])),
    AssetFamily: t.Optional(AssetFamilySchema),
    AssetType: t.Optional(AssetTypeSchema),
    ChannelId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    CreateDateUtc: t.Optional(t.Date()),
    Metadata: t.Optional(t.Union([t.String(), t.Null()])),
    NotificationCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    OldestChangeNotificationDateUtc: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const CollaboratorSchema = t.Object(
  {
    first_name: t.Optional(t.Union([t.String(), t.Null()])),
    last_name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CollectionSchema = t.Object(
  {
    asset_family: t.Optional(t.Union([t.String(), t.Null()])),
    code: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    product_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const CollectionsFilterTypeSchema = t.UnionEnum(['include', 'exclude'], {
  default: undefined,
})

export const CollectionsListSchema = t.Object(
  { collections: t.Optional(t.Union([t.Array(CollectionSchema), t.Null()])) },
  { additionalProperties: false },
)

export const CommentPermissionsSchema = t.Object(
  { can_delete_comment: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const CommentSchema = t.Object(
  {
    created_by: t.Optional(CollaboratorSchema),
    date_created: t.Optional(t.Date()),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    permissions: t.Optional(CommentPermissionsSchema),
    text: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CommentCreatedSchema = t.Object(
  { id: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CommentRequestSchema = t.Object(
  { text: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const CommentsListSchema = t.Object(
  {
    comments: t.Optional(t.Union([t.Array(CommentSchema), t.Null()])),
    permissions: t.Optional(BoardCommentPermissionsSchema),
  },
  { additionalProperties: false },
)

export const CompositionsFilterTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ContributorSchema = t.Object(
  {
    display_name: t.Optional(
      t.Union([t.String({ description: "The contributor's display name" }), t.Null()]),
    ),
    member_name: t.Optional(
      t.Union([t.String({ description: "The contributor's member name" }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'Contributor information for an image or video' },
)

export const CountrySchema = t.Object(
  {
    iso_alpha_2: t.Optional(t.Union([t.String(), t.Null()])),
    iso_alpha_3: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CountriesListSchema = t.Object(
  { countries: t.Optional(t.Union([t.Array(CountrySchema), t.Null()])) },
  { additionalProperties: false },
)

export const CreateImageSearchFacetsFieldsSchema = t.UnionEnum(['artists', 'locations'], {
  default: undefined,
})

export const CreateVideoSearchFacetsFieldsSchema = t.UnionEnum(['artists', 'locations'], {
  default: undefined,
})

export const ImageSearchItemDisplaySizeSchema = t.Object(
  {
    is_watermarked: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MaxDimensionsSchema = t.Object(
  {
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const ImageSearchItemCreativeSchema = t.Object(
  {
    allowed_use: t.Optional(AllowedUseSchema),
    alternative_ids: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    artist: t.Optional(t.Union([t.String(), t.Null()])),
    asset_family: t.Optional(t.Union([t.String(), t.Null()])),
    call_for_image: t.Optional(t.Boolean()),
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    collection_code: t.Optional(t.Union([t.String(), t.Null()])),
    collection_id: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    collection_name: t.Optional(t.Union([t.String(), t.Null()])),
    color_type: t.Optional(t.Union([t.String(), t.Null()])),
    copyright: t.Optional(t.Union([t.String(), t.Null()])),
    date_camera_shot: t.Optional(t.Union([t.Date(), t.Null()])),
    date_created: t.Optional(t.Union([t.Date(), t.Null()])),
    display_sizes: t.Optional(t.Union([t.Array(ImageSearchItemDisplaySizeSchema), t.Null()])),
    download_product: t.Optional(t.Union([t.String(), t.Null()])),
    graphical_style: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(KeywordSchema), t.Null()])),
    largest_downloads: t.Optional(t.Union([t.Array(DownloadSchema), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    max_dimensions: t.Optional(MaxDimensionsSchema),
    orientation: t.Optional(t.Union([t.String(), t.Null()])),
    quality_rank: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    referral_destinations: t.Optional(t.Union([t.Array(ReferralDestinationSchema), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    uri_oembed: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CreativeImageSearchResultsSchema = t.Object(
  {
    auto_corrections: t.Optional(AutoCorrectionsSchema),
    images: t.Optional(t.Union([t.Array(ImageSearchItemCreativeSchema), t.Null()])),
    related_searches: t.Optional(t.Union([t.Array(RelatedSearchSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const CreativeImageSortOrderSchema = t.UnionEnum(
  ['best_match', 'most_popular', 'newest', 'random'],
  { default: undefined },
)

export const CreativeImagesFieldValuesSchema = t.UnionEnum(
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
  ],
  { default: undefined },
)

export const CreativeVideoSearchItemSchema = t.Object(
  {
    allowed_use: t.Optional(AllowedUseSchema),
    artist: t.Optional(t.Union([t.String(), t.Null()])),
    asset_family: t.Optional(t.Union([t.String(), t.Null()])),
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    clip_length: t.Optional(t.Union([t.String(), t.Null()])),
    collection_code: t.Optional(t.Union([t.String(), t.Null()])),
    collection_id: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    collection_name: t.Optional(t.Union([t.String(), t.Null()])),
    color_type: t.Optional(t.Union([t.String(), t.Null()])),
    copyright: t.Optional(t.Union([t.String(), t.Null()])),
    date_created: t.Optional(t.Union([t.Date(), t.Null()])),
    display_sizes: t.Optional(t.Union([t.Array(VideoSearchItemDisplaySizeSchema), t.Null()])),
    download_product: t.Optional(t.Union([t.String(), t.Null()])),
    era: t.Optional(t.Union([t.String(), t.Null()])),
    event_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    istock_licenses: t.Optional(t.Union([t.Array(IStockLicenseSchema), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(KeywordSchema), t.Null()])),
    largest_downloads: t.Optional(t.Union([t.Array(DownloadSchema), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    mastered_to: t.Optional(t.Union([t.String(), t.Null()])),
    originally_shot_on: t.Optional(t.Union([t.String(), t.Null()])),
    product_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    referral_destinations: t.Optional(t.Union([t.Array(ReferralDestinationSchema), t.Null()])),
    shot_speed: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CreativeVideoSearchResultsSchema = t.Object(
  {
    auto_corrections: t.Optional(AutoCorrectionsSchema),
    facets: t.Optional(SearchFacetsResponseSchema),
    related_searches: t.Optional(t.Union([t.Array(RelatedSearchSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videos: t.Optional(t.Union([t.Array(CreativeVideoSearchItemSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const CreativeVideoSortOrderSchema = t.UnionEnum(
  ['best_match', 'most_popular', 'newest', 'random'],
  { default: undefined },
)

export const CreativeVideosFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CuratedSetSchema = t.Object(
  {
    assets: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    date_created: t.Optional(t.Union([t.Date(), t.Null()])),
    date_last_updated: t.Optional(t.Union([t.Date(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    hero_image_uri: t.Optional(t.Union([t.String(), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    set_id: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomerInfoResponseSchema = t.Object(
  {
    first_name: t.Optional(t.Union([t.String(), t.Null()])),
    last_name: t.Optional(t.Union([t.String(), t.Null()])),
    middle_name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DimensionsSchema = t.Object(
  {
    dpi: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    height: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    width: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DownloadDetailsSchema = t.Object(
  {
    download_notes: t.Optional(t.Union([t.String(), t.Null()])),
    project_code: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadFileTypeSchema = t.UnionEnum(['eps', 'jpg'], { default: undefined })

export const DownloadRequirementsSchema = t.Object(
  {
    is_note_required: t.Optional(t.Boolean()),
    is_project_code_required: t.Optional(t.Boolean()),
    project_codes: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const EditorialGraphicalStyleSchema = t.UnionEnum(
  ['photography', 'illustration', 'vector'],
  { default: undefined },
)

export const EditorialImageSearchFacetsFieldsSchema = t.UnionEnum(
  ['artists', 'events', 'locations', 'specific_people'],
  { default: undefined },
)

export const EditorialSourceSchema = t.Object(
  { id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })) },
  { additionalProperties: false },
)

export const ImageSearchItemEditorialSchema = t.Object(
  {
    allowed_use: t.Optional(AllowedUseSchema),
    alternative_ids: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    artist: t.Optional(t.Union([t.String(), t.Null()])),
    asset_family: t.Optional(t.Union([t.String(), t.Null()])),
    call_for_image: t.Optional(t.Boolean()),
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    collection_code: t.Optional(t.Union([t.String(), t.Null()])),
    collection_id: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    collection_name: t.Optional(t.Union([t.String(), t.Null()])),
    color_type: t.Optional(t.Union([t.String(), t.Null()])),
    copyright: t.Optional(t.Union([t.String(), t.Null()])),
    date_camera_shot: t.Optional(t.Union([t.Date(), t.Null()])),
    date_created: t.Optional(t.Union([t.Date(), t.Null()])),
    display_sizes: t.Optional(t.Union([t.Array(ImageSearchItemDisplaySizeSchema), t.Null()])),
    download_product: t.Optional(t.Union([t.String(), t.Null()])),
    editorial_segments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    editorial_source: t.Optional(EditorialSourceSchema),
    event_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    graphical_style: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(KeywordSchema), t.Null()])),
    largest_downloads: t.Optional(t.Union([t.Array(DownloadSchema), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    max_dimensions: t.Optional(MaxDimensionsSchema),
    orientation: t.Optional(t.Union([t.String(), t.Null()])),
    people: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    product_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    quality_rank: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    referral_destinations: t.Optional(t.Union([t.Array(ReferralDestinationSchema), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    uri_oembed: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EditorialImageSearchResultsSchema = t.Object(
  {
    images: t.Optional(t.Union([t.Array(ImageSearchItemEditorialSchema), t.Null()])),
    related_searches: t.Optional(t.Union([t.Array(RelatedSearchSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const EditorialImagesFieldValuesSchema = t.UnionEnum(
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
  ],
  { default: undefined },
)

export const EditorialSegmentContractSchema = t.UnionEnum(
  ['archival', 'entertainment', 'news', 'publicity', 'royalty', 'sport'],
  { default: undefined },
)

export const EditorialVideoSearchFacetsFieldsSchema = t.UnionEnum(
  ['artists', 'events', 'locations', 'specific_people'],
  { default: undefined },
)

export const EditorialVideoSearchItemSchema = t.Object(
  {
    allowed_use: t.Optional(AllowedUseSchema),
    artist: t.Optional(t.Union([t.String(), t.Null()])),
    asset_family: t.Optional(t.Union([t.String(), t.Null()])),
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    clip_length: t.Optional(t.Union([t.String(), t.Null()])),
    collection_code: t.Optional(t.Union([t.String(), t.Null()])),
    collection_id: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    collection_name: t.Optional(t.Union([t.String(), t.Null()])),
    color_type: t.Optional(t.Union([t.String(), t.Null()])),
    copyright: t.Optional(t.Union([t.String(), t.Null()])),
    date_created: t.Optional(t.Union([t.Date(), t.Null()])),
    display_sizes: t.Optional(t.Union([t.Array(VideoSearchItemDisplaySizeSchema), t.Null()])),
    download_product: t.Optional(t.Union([t.String(), t.Null()])),
    era: t.Optional(t.Union([t.String(), t.Null()])),
    event_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    istock_licenses: t.Optional(t.Union([t.Array(IStockLicenseSchema), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(KeywordSchema), t.Null()])),
    largest_downloads: t.Optional(t.Union([t.Array(DownloadSchema), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    mastered_to: t.Optional(t.Union([t.String(), t.Null()])),
    originally_shot_on: t.Optional(t.Union([t.String(), t.Null()])),
    product_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    referral_destinations: t.Optional(t.Union([t.Array(ReferralDestinationSchema), t.Null()])),
    shot_speed: t.Optional(t.Union([t.String(), t.Null()])),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EditorialVideoSearchResultsSchema = t.Object(
  {
    facets: t.Optional(SearchFacetsResponseSchema),
    related_searches: t.Optional(t.Union([t.Array(RelatedSearchSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    videos: t.Optional(t.Union([t.Array(EditorialVideoSearchItemSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const EditorialVideoTypeSchema = t.UnionEnum(['raw', 'produced'], { default: undefined })

export const EditorialVideosFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EthnicityFilterTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const HeroImageDisplaySizeSchema = t.Object(
  {
    is_watermarked: t.Optional(t.Boolean()),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HeroImageSchema = t.Object(
  {
    display_sizes: t.Optional(t.Union([t.Array(HeroImageDisplaySizeSchema), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationEventSchema = t.Object(
  {
    city: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    state_province: t.Optional(t.Union([t.String(), t.Null()])),
    venue: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EventSchema = t.Object(
  {
    child_event_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    editorial_segments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    hero_image: t.Optional(HeroImageSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    image_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    location: t.Optional(LocationEventSchema),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    start_date: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const EventDetailFieldValuesSchema = t.UnionEnum(
  [
    'id',
    'child_event_count',
    'editorial_segments',
    'hero_image',
    'image_count',
    'location',
    'name',
    'start_date',
    'type',
  ],
  { default: undefined },
)

export const EventFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EventSearchSortOrderSchema = t.UnionEnum(['newest', 'oldest'], { default: undefined })

export const EventsSearchResultSchema = t.Object(
  {
    events: t.Optional(t.Union([t.Array(EventSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const UserSchema = t.Object(
  {
    first_name: t.Optional(t.Union([t.String(), t.Null()])),
    last_name: t.Optional(t.Union([t.String(), t.Null()])),
    middle_name: t.Optional(t.Union([t.String(), t.Null()])),
    username: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const HistoricalDownloadSchema = t.Object(
  {
    agreement_name: t.Optional(t.Union([t.String(), t.Null()])),
    asset_type: t.Optional(t.Union([t.String(), t.Null()])),
    date_downloaded: t.Optional(t.Date()),
    dimensions: t.Optional(DimensionsSchema),
    download_details: t.Optional(DownloadDetailsSchema),
    download_source: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    product_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    product_type: t.Optional(t.Union([t.String(), t.Null()])),
    size_name: t.Optional(t.Union([t.String(), t.Null()])),
    thumb_uri: t.Optional(t.Union([t.String(), t.Null()])),
    user: t.Optional(UserSchema),
  },
  { additionalProperties: false },
)

export const GetDownloadsResponseSchema = t.Object(
  {
    downloads: t.Optional(t.Union([t.Array(HistoricalDownloadSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const GetSendEventsResponseSchema = t.Object(
  {
    asset_send_events: t.Optional(t.Union([t.Array(AssetEventSchema), t.Null()])),
    last_offset: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const GraphicalStyleSchema = t.UnionEnum(
  ['fine_art', 'illustration', 'photography', 'vector'],
  { default: undefined },
)

export const GraphicalStylesFilterTypeSchema = t.UnionEnum(['include', 'exclude'], {
  default: undefined,
})

export const ImageDetailFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ImageOrientationRequestSchema = t.UnionEnum(
  ['horizontal', 'vertical', 'square', 'panoramic_horizontal', 'panoramic_vertical'],
  { default: undefined },
)

export const ImageSearchItemSchema = t.Object(
  {
    allowed_use: t.Optional(AllowedUseSchema),
    alternative_ids: t.Optional(t.Union([t.Record(t.String(), t.String()), t.Null()])),
    artist: t.Optional(t.Union([t.String(), t.Null()])),
    asset_family: t.Optional(t.Union([t.String(), t.Null()])),
    call_for_image: t.Optional(t.Boolean()),
    caption: t.Optional(t.Union([t.String(), t.Null()])),
    collection_code: t.Optional(t.Union([t.String(), t.Null()])),
    collection_id: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    collection_name: t.Optional(t.Union([t.String(), t.Null()])),
    color_type: t.Optional(t.Union([t.String(), t.Null()])),
    copyright: t.Optional(t.Union([t.String(), t.Null()])),
    date_camera_shot: t.Optional(t.Union([t.Date(), t.Null()])),
    date_created: t.Optional(t.Union([t.Date(), t.Null()])),
    display_sizes: t.Optional(t.Union([t.Array(ImageSearchItemDisplaySizeSchema), t.Null()])),
    download_product: t.Optional(t.Union([t.String(), t.Null()])),
    editorial_segments: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    event_ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    graphical_style: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    istock_licenses: t.Optional(t.Union([t.Array(IStockLicenseSchema), t.Null()])),
    keywords: t.Optional(t.Union([t.Array(KeywordSchema), t.Null()])),
    largest_downloads: t.Optional(t.Union([t.Array(DownloadSchema), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    max_dimensions: t.Optional(MaxDimensionsSchema),
    orientation: t.Optional(t.Union([t.String(), t.Null()])),
    people: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    product_types: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    quality_rank: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    referral_destinations: t.Optional(t.Union([t.Array(ReferralDestinationSchema), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    uri_oembed: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ImageSearchItemSearchResultsSchema = t.Object(
  {
    images: t.Optional(t.Union([t.Array(ImageSearchItemSchema), t.Null()])),
    related_searches: t.Optional(t.Union([t.Array(RelatedSearchSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ImageTechniquesFilterTypeSchema = t.UnionEnum(
  [
    'realtime',
    'time_lapse',
    'slow_motion',
    'color',
    'black_and_white',
    'animation',
    'selective_focus',
  ],
  { default: undefined },
)

export const ImagesDetailResultsSchema = t.Object(
  {
    images: t.Optional(t.Unknown()),
    images_not_found: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const ImagesFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LicenseModelImageRequestSchema = t.UnionEnum(['rightsmanaged', 'royaltyfree'], {
  default: undefined,
})

export const LicenseModelVideoRequestSchema = t.UnionEnum(['rightsready', 'royaltyfree'], {
  default: undefined,
})

export const LogLevelSchema = t.UnionEnum(
  ['Trace', 'Debug', 'Information', 'Warning', 'Error', 'Critical', 'None'],
  { default: undefined },
)

export const MemcachedLogEntrySchema = t.Object(
  {
    ExceptionMessage: t.Optional(t.Union([t.String(), t.Null()])),
    LogLevel: t.Optional(LogLevelSchema),
    Message: t.Optional(t.Union([t.String(), t.Null()])),
    Time: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const NumberOfPeopleFilterTypeSchema = t.UnionEnum(['none', 'one', 'two', 'group'], {
  default: undefined,
})

export const OrderNotesSchema = t.Object(
  {
    licensee_name: t.Optional(t.Union([t.String(), t.Null()])),
    ordered_by: t.Optional(t.Union([t.String(), t.Null()])),
    project_title: t.Optional(t.Union([t.String(), t.Null()])),
    purchase_order_number: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const OrderDetailSchema = t.Object(
  {
    assets: t.Optional(t.Union([t.Array(AssetIdFromOrderSchema), t.Null()])),
    end_client: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    invoice_number: t.Optional(t.Union([t.String(), t.Null()])),
    notes: t.Optional(OrderNotesSchema),
    order_date: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const OverageDetailsSchema = t.Object(
  {
    count: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    limit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    overages_reached: t.Optional(t.Union([t.Boolean(), t.Null()])),
    remaining: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PremiumAccessDownloadDataSchema = t.Object(
  {
    download_notes: t.Optional(t.Union([t.String(), t.Null()])),
    project_code: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PreviousAssetPurchaseSchema = t.Object(
  {
    asset_id: t.Optional(t.Union([t.String(), t.Null()])),
    asset_type: t.Optional(t.Union([t.String(), t.Null()])),
    date_purchased: t.Optional(t.Date()),
    download_uri: t.Optional(t.Union([t.String(), t.Null()])),
    file_size_in_bytes: t.Optional(t.Union([t.String(), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    order_id: t.Optional(t.Union([t.String(), t.Null()])),
    purchased_by: t.Optional(t.Union([t.String(), t.Null()])),
    size_name: t.Optional(t.Union([t.String(), t.Null()])),
    thumb_uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PreviousAssetPurchasesSchema = t.Object(
  {
    previous_purchases: t.Optional(t.Union([t.Array(PreviousAssetPurchaseSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PreviousPurchaseSchema = t.Object(
  {
    date_purchased: t.Optional(t.Date()),
    image_id: t.Optional(t.Union([t.String(), t.Null()])),
    license_model: t.Optional(t.Union([t.String(), t.Null()])),
    order_id: t.Optional(t.Union([t.String(), t.Null()])),
    thumb_uri: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PreviousPurchasesSchema = t.Object(
  {
    previous_purchases: t.Optional(t.Union([t.Array(PreviousPurchaseSchema), t.Null()])),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ProductStatusSchema = t.UnionEnum(['active', 'inactive'], { default: undefined })

export const ProductTypeResponseSchema = t.UnionEnum(
  [
    'easyaccess',
    'editorialsubscription',
    'imagepack',
    'premiumaccess',
    'royaltyfreesubscription',
    'creditpack',
  ],
  { default: undefined },
)

export const ProductSchema = t.Object(
  {
    agreement_name: t.Optional(t.Union([t.String(), t.Null()])),
    application_website: t.Optional(t.Union([t.String(), t.Null()])),
    credits_remaining: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    download_limit: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    download_limit_duration: t.Optional(t.Union([t.String(), t.Null()])),
    download_limit_reset_utc_date: t.Optional(t.Union([t.Date(), t.Null()])),
    download_requirements: t.Optional(DownloadRequirementsSchema),
    downloads_remaining: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    expiration_utc_date: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    imagepack_resolution: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    overage: t.Optional(OverageDetailsSchema),
    status: t.Optional(ProductStatusSchema),
    team_credits: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    type: t.Optional(ProductTypeResponseSchema),
  },
  { additionalProperties: false },
)

export const ProductFieldValuesSchema = t.Literal('download_requirements')

export const ProductStatusRequestSchema = t.UnionEnum(['all', 'active', 'inactive'], {
  default: undefined,
})

export const ProductTypeForDownloadsSchema = t.UnionEnum(
  [
    'easyaccess',
    'editorialsubscription',
    'imagepack',
    'premiumaccess',
    'royaltyfreesubscription',
    'creditpack',
  ],
  { default: undefined },
)

export const ProductsResultSchema = t.Object(
  { products: t.Optional(t.Union([t.Array(ProductSchema), t.Null()])) },
  { additionalProperties: false },
)

export const ReleaseStatusSchema = t.UnionEnum(['release_not_important', 'fully_released'], {
  default: undefined,
})

export const SearchByImageResourceResultsSchema = t.Object(
  {
    auto_corrections: t.Optional(AutoCorrectionsSchema),
    facets: t.Optional(SearchFacetsResponseSchema),
    image_fingerprint: t.Optional(t.Union([t.String(), t.Null()])),
    images: t.Optional(t.Unknown()),
    related_searches: t.Optional(
      t.Union([t.Array(RelatedSearchSchema, { deprecated: true }), t.Null()]),
    ),
    result_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const SearchFileTypeSchema = t.UnionEnum(['eps', 'jpg'], { default: undefined })

export const SelfResultSchema = t.Object(
  {
    email: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SortOrderSchema = t.UnionEnum(
  ['best_match', 'most_popular', 'newest', 'oldest', 'random'],
  { default: undefined },
)

export const TeeShirtSizeSchema = t.UnionEnum(
  ['x_small', 'small', 'medium', 'large', 'x_large', 'xx_large', 'vector'],
  { default: undefined },
)

export const TerritoryRestrictionSchema = t.Object(
  {
    country_code: t.Optional(t.Union([t.String(), t.Null()])),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VideoAspectRatioFilterTypeSchema = t.UnionEnum(
  ['16:9', '9:16', '3:4', '4:3', '4:5', '2:1', '17:9', '9:17'],
  { default: undefined },
)

export const VideoDetailFieldValuesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const VideoFormatsRequestSchema = t.UnionEnum(['sd', 'hd', '4k', 'hd_web'], {
  default: undefined,
})

export const VideoFrameRatesSchema = t.UnionEnum(
  ['23.98', '24', '25', '29.97', '30', '50', '59.94', '60'],
  { default: undefined },
)

export const VideoOrientationRequestSchema = t.UnionEnum(['horizontal', 'vertical'], {
  default: undefined,
})

export const ViewpointsFilterTypeSchema = t.UnionEnum(
  [
    'lockdown',
    'panning',
    'tracking_shot',
    'aerial_view',
    'high_angle_view',
    'low_angle_view',
    'tilt',
    'point_of_view',
  ],
  { default: undefined },
)

export const AssetUsageSchema = t.Object(
  {
    asset_id: t.Optional(
      t.Union([
        t.String({ description: 'Specifies the Id of the asset that was used.' }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Specifies the number of times the asset was used.',
      }),
    ),
    usage_date: t.Optional(
      t.Date({
        description:
          'Identifies the date the asset was used, in ISO 8601 format (e.g., YYYY-MM-DD), time is not needed.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Specifies the id, usage Quantity, and date of when an asset was used.',
  },
)

export const ReportUsageBatchRequestSchema = t.Object(
  {
    asset_usages: t.Optional(
      t.Union([
        t.Array(AssetUsageSchema, {
          description:
            'Identifies the list of asset id, usage count and date of usage combinations to record.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Specifies the request information for the Batch Usages endpoint.',
  },
)

export const ReportUsageBatchResponseSchema = t.Object(
  {
    invalid_assets: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Identifies a list of asset ids submitted that did not match known Getty asset ids.',
        }),
        t.Null(),
      ]),
    ),
    total_asset_usages_processed: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Specifies the number of asset usage records that were successfully recorded.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Specifies the response from the Batch Usages endpoint.',
  },
)
